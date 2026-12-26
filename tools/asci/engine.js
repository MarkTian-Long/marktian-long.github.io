// ============================================================
// engine.js — ASCI 执行引擎
// 包含：runNode、finishNode、handleNext、handleBack、doBack
//       降级策略、非线性扩展、确认 Modal、日志相关
// ============================================================

// ---- 可调用状态转换（同时写入审计轨迹） ----
function ensureNodeUserData(nodeId) {
  if (!nodeUserData[nodeId] && NODE_REGISTRY[nodeId] && NODE_REGISTRY[nodeId].result) {
    nodeUserData[nodeId] = cloneData(NODE_REGISTRY[nodeId].result);
  }
  return nodeUserData[nodeId];
}

function transitionScreeningDecision(nodeId, paperIndex, decision) {
  var allowed = ['include', 'maybe', 'exclude'];
  var ud = ensureNodeUserData(nodeId);
  var paper = ud && ud.borderline ? ud.borderline[paperIndex] : null;
  if (!paper || allowed.indexOf(decision) < 0) return null;

  paper.decision = decision;
  recordAuditEvent({
    node: nodeId,
    action: 'screening-decision',
    reason: '人工将「' + paper.title + '」标记为' +
      (decision === 'include' ? '纳入' : decision === 'maybe' ? '暂缓' : '排除'),
    impactScope: '摘要筛选中的单篇边界文献'
  });
  return cloneData(paper);
}

function transitionContradictionDecision(nodeId, optId) {
  var ud = ensureNodeUserData(nodeId);
  var contradiction = ud && ud.contradiction;
  var opt = contradiction && contradiction.options
    ? contradiction.options.find(function (item) { return item.id === optId; })
    : null;
  if (!opt) return null;

  contradiction.decision = optId;
  recordAuditEvent({
    node: nodeId,
    action: 'contradiction-decision',
    reason: '人工处置「' + contradiction.metric + '」：' + opt.label,
    impactScope: '冲突主张的综述纳入与表述策略'
  });
  return cloneData(opt);
}

function transitionRollback(targetIdx) {
  var idx = Number(targetIdx);
  if (!Number.isInteger(idx) || idx < -1 || idx >= activePipeline.length) return null;

  var removedNodeIds = activePipeline.slice(idx + 1);
  removedNodeIds.forEach(function (nid) {
    doneSets.delete(nid);
    delete nodeUserData[nid];
    nodeState[nid] = 'pending';
  });
  if (removedNodeIds.indexOf('review-write') >= 0) {
    humanEdited = false;
    originalDraft = '';
    draftSubmitted = false;
    draftContent = '';
    degradeMode = false;
  }
  currentNodeIdx = idx;
  isRunning = false;
  awaitingCheckpoint = false;
  var keepNodeIds = activePipeline.slice(0, idx + 1);
  confHistory = confHistory.filter(function (entry) {
    return keepNodeIds.indexOf(entry.nodeId) >= 0;
  });

  recordAuditEvent({
    node: idx >= 0 ? activePipeline[idx] : 'task',
    action: 'rollback',
    reason: '回退并清除后续节点的失效执行结果',
    impactScope: removedNodeIds.length
      ? '回退点之后的 ' + removedNodeIds.length + ' 个节点'
      : '当前任务位置'
  });
  return { targetIdx: idx, removedNodeIds: removedNodeIds.slice() };
}

function transitionDynamicInsertion(nodeId, afterNodeId) {
  if (!NODE_REGISTRY[nodeId] || activePipeline.indexOf(nodeId) >= 0) return null;
  var afterIdx = activePipeline.indexOf(afterNodeId);
  if (afterIdx < 0) return null;

  activePipeline.splice(afterIdx + 1, 0, nodeId);
  nodeState[nodeId] = 'pending';
  var insertion = { nodeId: nodeId, afterNodeId: afterNodeId };
  dynamicInsertions.push(insertion);
  recordAuditEvent({
    node: nodeId,
    action: 'dynamic-insert',
    reason: '人工选择在「' + afterNodeId + '」之后追加演示节点',
    impactScope: '当前管线顺序与后续待执行节点'
  });
  return cloneData(insertion);
}

function transitionRetry(nodeId) {
  var node = NODE_REGISTRY[nodeId];
  if (!node || !node.retryable) return null;
  var nodeIdx = activePipeline.indexOf(nodeId);
  if (nodeIdx < 0) return null;
  var downstream = computeDownstreamSet(nodeId);
  var resetNodeIds = downstream.filter(function (nid) {
    return activePipeline.indexOf(nid) >= 0;
  });
  var resetSet = [nodeId].concat(resetNodeIds);
  resetSet.forEach(function (nid) {
    doneSets.delete(nid);
    nodeState[nid] = 'pending';
    delete nodeUserData[nid];
  });
  if (resetSet.indexOf('review-write') >= 0) {
    humanEdited = false;
    originalDraft = '';
    draftSubmitted = false;
    draftContent = '';
    degradeMode = false;
  }
  confHistory = confHistory.filter(function (entry) {
    return resetSet.indexOf(entry.nodeId) < 0;
  });
  currentNodeIdx = nodeIdx - 1;
  isRunning = false;
  rerunHistory.push({ nodeId: nodeId, resetNodeIds: resetNodeIds.slice() });
  recordAuditEvent({
    node: nodeId,
    action: 'rerun',
    reason: '人工发起重跑并重新计算依赖节点',
    impactScope: resetNodeIds.length
      ? '当前节点及 ' + resetNodeIds.length + ' 个下游节点'
      : '当前节点'
  });
  return { nodeIdx: nodeIdx, resetNodeIds: resetNodeIds.slice() };
}

function transitionDegrade(choice, nodeId) {
  var allowed = ['retry', 'model', 'human'];
  if (allowed.indexOf(choice) < 0) return null;
  degradeMode = true;
  var decision = { nodeId: nodeId, choice: choice };
  fallbackHistory.push(decision);
  recordAuditEvent({
    node: nodeId,
    action: 'degrade',
    reason: '连续失败后选择降级路径：' + choice,
    impactScope: '当前失败节点及其结果交付方式'
  });
  return cloneData(decision);
}

function transitionHumanDraft(nodeId, draft) {
  var text = String(draft || '').trim();
  if (!text) return null;
  draftContent = draft;
  draftSubmitted = true;
  humanEdited = String(draft) !== originalDraft;
  recordAuditEvent({
    node: nodeId,
    action: 'human-draft',
    reason: humanEdited ? '人工编辑并提交 AI 草稿，接回自动流程' : '原样提交 AI 草稿，未修改内容',
    impactScope: '当前节点的文本交付物'
  });
  return { nodeId: nodeId, characterCount: text.length };
}

// ---- 模拟流程分数计算 ----
function calcConfidence(nodeId) {
  var base = CONF_BY_NODE[nodeId] || 80;
  var delta = 0;

  if (nodeId === 'abstract-screen') {
    var ud = nodeUserData['abstract-screen'];
    if (ud && ud.borderline) {
      var accepted = ud.borderline.filter(function (p) { return p.decision === 'include'; }).length;
      if (accepted < 1) delta -= 5;
    }
  }
  if (nodeId === 'fulltext-read') {
    return 75; // Fix 3：fulltext-read 职责已拆分，固定模拟流程分数 75
  }
  if (nodeId === 'contradiction-detect') {
    var ud2 = nodeUserData[nodeId];
    var decision = ud2 && ud2.contradiction ? ud2.contradiction.decision : null;
    if (decision === 'exclude') delta -= 8;
    else if (decision === 'both') delta -= 3;
    else if (decision === 'A' || decision === 'B') delta += 2;
  }
  if (nodeId === 'review-write' && degradeMode) delta -= 12;

  return Math.max(60, Math.min(99, base + delta));
}

// ---- 日志追加 ----
function appendLog(level, text, nodeId) {
  var d = new Date();
  var ts = d.toTimeString().slice(0, 8);
  var div = document.createElement('div');
  div.className = 'log-line';
  if (nodeId) div.setAttribute('data-nodeid', nodeId);
  div.innerHTML = '<span class="log-ts">[' + ts + ']</span>' +
    '<span class="log-lvl log-lvl-' + level.toLowerCase() + '">' + level + '</span> ' + escHtml(text);
  document.getElementById('logBody').appendChild(div);
  document.getElementById('logPanel').scrollTop = 99999;

  if (level === 'WARN') {
    logWarnCount++;
    var badge = document.getElementById('logWarnBadge');
    if (badge) {
      badge.textContent = '⚠ ' + logWarnCount + ' 条警告';
      badge.classList.remove('hidden');
    }
  }
}

// ---- 决策记录追加 ----
function appendHitlDecisionLog(stepLabel, decisionText) {
  var wrap = document.getElementById('artifactsDecisions');
  if (!wrap) return;
  var empty = wrap.querySelector('.artifacts-empty');
  if (empty) empty.remove();

  var item = document.createElement('div');
  item.className = 'artifacts-decision-item';
  item.innerHTML = '<strong>' + escHtml(stepLabel) + '</strong>：' + escHtml(decisionText);
  wrap.appendChild(item);
}

// ---- 工具标签追加 ----
function appendArtifactTool(toolName) {
  var wrap = document.getElementById('artifactsTools');
  if (!wrap) return;
  var existing = wrap.querySelectorAll('.artifacts-tool-tag');
  for (var i = 0; i < existing.length; i++) {
    if (existing[i].textContent === toolName) return;
  }
  var empty = wrap.querySelector('.artifacts-empty');
  if (empty) empty.remove();

  var tag = document.createElement('span');
  tag.className = 'artifacts-tool-tag';
  tag.textContent = toolName;
  wrap.appendChild(tag);
}

// ---- HITL 状态更新 ----
function updateHitlStatus(nodeId) {
  var node = NODE_REGISTRY[nodeId];
  var box = document.getElementById('hitlStatusBox');
  if (!box || !node) return;

  if (nodeId === 'fulltext-read') {
    box.className = 'hitl-status hitl-status-wait';
    box.textContent = '请核对固定包示例，矛盾在检测节点处置';
  } else if (node.risk === 'high') {
    box.className = 'hitl-status hitl-status-required';
    box.textContent = '⚠ 高风险步骤：必须完成人工处置才能继续';
  } else if (node.risk === 'medium') {
    box.className = 'hitl-status hitl-status-wait';
    box.textContent = '📋 中风险：建议审核结果后再继续';
  } else {
    box.className = 'hitl-status hitl-status-done';
    box.textContent = '✓ 低风险：可直接继续，或选择审核修改';
  }
}

// ---- 下一步按钮状态 ----
function updateNextBtnState() {
  var currentNodeId = activePipeline[currentNodeIdx];

  // 检查当前节点是否有未完成的 HITL
  if (currentNodeId && doneSets.has(currentNodeId)) {
    var node = NODE_REGISTRY[currentNodeId];
    if (node && node.risk === 'high') {
      var ud = nodeUserData[currentNodeId];
      if (ud && ud.contradiction && !ud.contradiction.decision) {
        document.getElementById('nextBtn').disabled = true;
        document.getElementById('ctrlProgress').textContent = '⚠ 请先处置矛盾文献';
        return;
      }
    }
    if (node && node.id === 'abstract-screen') {
      var ud2 = nodeUserData['abstract-screen'];
      if (ud2 && ud2.borderline) {
        var undecided = ud2.borderline.filter(function (p) { return !p.decision; }).length;
        if (undecided > 0) {
          document.getElementById('nextBtn').disabled = true;
          document.getElementById('ctrlProgress').textContent = '还有 ' + undecided + ' 条边界示例记录待判断';
          return;
        }
      }
    }
  }

  var btn = document.getElementById('nextBtn');
  if (currentNodeIdx < activePipeline.length - 1 && !isRunning) {
    btn.disabled = false;
    var ctrlProgress = document.getElementById('ctrlProgress');
    if (currentNodeId && doneSets.has(currentNodeId) && ctrlProgress &&
      /^(还有|⚠ 请先处置)/.test(ctrlProgress.textContent)) {
      ctrlProgress.textContent = '节点完成 · 请确认后继续';
    }
  }
}

function outstandingCheck(id) {
  var ud = nodeUserData[id];
  if (id === 'abstract-screen' && ud && ud.borderline) return ud.borderline.some(function (p) { return !p.decision; });
  return !!(id === 'contradiction-detect' && ud && ud.contradiction && !ud.contradiction.decision);
}

function refreshCheckStatus(id) {
  if (id !== 'abstract-screen' && id !== 'contradiction-detect') return;
  var waiting = outstandingCheck(id);
  nodeState[id] = waiting ? 'waiting' : 'done';
  renderTree();
  updateCustomProgress();
  if (activePipeline[currentNodeIdx] !== id) return;
  var box = document.getElementById('hitlStatusBox');
  var badge = document.getElementById('taskBadge');
  var last = currentNodeIdx === activePipeline.length-1;
  box.className = 'hitl-status hitl-status-' + (waiting ? 'required' : 'done');
  box.textContent = waiting ? '等待人工处置 · ' + NODE_REGISTRY[id].name : '人工处置已记录';
  badge.textContent = waiting ? '等待人工处理' : last ? '执行完成' : '任务执行中';
  badge.className = 'asci-badge asci-badge-' + (last && !waiting ? 'done' : 'running');
  if (!waiting && last) {
    document.getElementById('nextBtn').disabled = false;
    document.getElementById('ctrlProgress').textContent = '处置完成 · 可查看结果';
  }
}

function updateCustomProgress() {
  var skipped = activePipeline.filter(function (id) { return nodeState[id] === 'skipped'; }).length;
  var count = activePipeline.filter(function (id) { return doneSets.has(id) && !outstandingCheck(id); }).length;
  document.getElementById('progressBar').style.width = (100 * count / activePipeline.length) + '%';
  document.getElementById('progressText').textContent = '完成 ' + count + ' / ' + activePipeline.length +
    (skipped ? ' · 跳过 ' + skipped : '');
}

function customStage(id, status, msg) {
  nodeState[id] = status;
  var box = document.getElementById('hitlStatusBox');
  box.className = 'hitl-status hitl-status-' + (status === 'waiting' ? 'required' : 'wait');
  box.textContent = msg;
  document.getElementById('ctrlProgress').textContent = msg;
  var badge = document.getElementById('taskBadge');
  badge.textContent = status === 'waiting' ? '等待人工处理' : '任务执行中';
  badge.className = 'asci-badge asci-badge-running';
  var next = document.getElementById('nextBtn');
  next.disabled = true;
  next.textContent = status === 'waiting' ? '等待人工处理' : '执行中...';
  renderTree();
}

// ---- 面板更新 ----
function updatePanel(nodeId, state) {
  var node = NODE_REGISTRY[nodeId];
  if (!node) return;

  if (state === 'done') {
    var pct = calcConfidence(nodeId);
    confHistory.push({ nodeId: nodeId, val: pct });
    updateConfMiniChart();

    var doneCount = doneSets.size;
    var totalCount = activePipeline.length;
    document.getElementById('progressBar').style.width = (doneCount / totalCount * 100) + '%';
    document.getElementById('progressText').textContent = '节点 ' + doneCount + ' / ' + totalCount;

    node.tools.forEach(function (t) { appendArtifactTool(t); });
  }
}

// ---- 模拟流程分数折线图更新 ----
function updateConfMiniChart() {
  var svg = document.getElementById('confMiniChart');
  var line = document.getElementById('confMiniLine');
  var dots = document.getElementById('confMiniDots');
  var labels = document.getElementById('confMiniLabels');
  if (!svg || !line) return;

  var W = 200, H = 60, pad = 10;
  var vals = confHistory.map(function (c) { return c.val; });
  var minV = Math.min.apply(null, vals.concat([60]));
  var maxV = Math.max.apply(null, vals.concat([100]));
  var range = maxV - minV || 10;

  var pts = vals.map(function (v, i) {
    var x = pad + (vals.length > 1 ? i / (vals.length - 1) * (W - 2 * pad) : (W - 2 * pad) / 2);
    var y = H - pad - ((v - minV) / range * (H - 2 * pad));
    return x.toFixed(1) + ',' + y.toFixed(1);
  });

  line.setAttribute('points', pts.join(' '));

  dots.innerHTML = '';
  vals.forEach(function (v, i) {
    var parts = pts[i].split(',');
    var circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', parts[0]);
    circle.setAttribute('cy', parts[1]);
    circle.setAttribute('r', '3');
    circle.setAttribute('fill', 'var(--asci-blue)');
    var title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    title.textContent = NODE_REGISTRY[confHistory[i].nodeId] ?
      NODE_REGISTRY[confHistory[i].nodeId].name + ': ' + v + '%' :
      confHistory[i].nodeId + ': ' + v + '%';
    circle.appendChild(title);
    dots.appendChild(circle);
  });

  labels.innerHTML = '';
  confHistory.forEach(function (c, i) {
    var span = document.createElement('span');
    span.className = 'conf-mini-label';
    var node = NODE_REGISTRY[c.nodeId];
    // 节点数 > 6 时标签改为序号格式，避免标签拥挤
    var labelText;
    if (confHistory.length > 6) {
      labelText = (i + 1) + '·' + c.val + '%';
    } else {
      var shortName = node ? node.name.slice(0, 4) : c.nodeId.slice(0, 4);
      labelText = shortName + ':' + c.val + '%';
    }
    span.textContent = labelText;
    labels.appendChild(span);
  });
}

// ---- 执行节点 ----
async function runNode(nodeId) {
  var generation = ++customRunId;
  customStage(nodeId,'running','正在执行：' + NODE_REGISTRY[nodeId].name);
  var shortcut = document.getElementById('degradeDemoBtn');
  if (shortcut) shortcut.hidden = true;
  document.getElementById('backBtn').disabled = true;

  var node = NODE_REGISTRY[nodeId];
  if (!node) { console.error('Unknown node:', nodeId); return; }

  document.getElementById('ctrlProgress').textContent =
    '正在执行：' + node.name + ' (' + (currentNodeIdx + 1) + '/' + activePipeline.length + ')';
  updatePanel(nodeId, 'running');
  renderTree();

  var errorCount = 0;
  for (var i = 0; i < node.logs.length; i++) {
    var logEntry = node.logs[i];
    if (logEntry._resume_only) continue;
    await sleep(300 + Math.random() * 500);
    if (generation !== customRunId) return;
    appendLog(logEntry.level, logEntry.text, nodeId);

    if (logEntry._trigger === 'error1') {
      errorCount = 1;
      await sleep(600);
    } else if (logEntry._trigger === 'error2') {
      errorCount = 2;
      await sleep(600);
    } else if (logEntry._trigger === 'error3') {
      errorCount = 3;
      isRunning = false;
      showDegradePanel(nodeId);
      return;
    }
  }

  if (generation === customRunId) finishNode(nodeId);
}

// ---- 完成节点 ----
function finishNode(nodeId) {
  doneSets.add(nodeId);
  nodeState[nodeId] = 'done';
  isRunning = false;
  renderNodeResult(nodeId);
  updatePanel(nodeId, 'done');
  renderTree();
  updateCustomProgress();

  if (nodeId === 'data-source-config') {
    var dsResult = NODE_REGISTRY['data-source-config'].result;
    var selectedNames = dsResult.sources
      .filter(function (s) { return dsResult.selected.indexOf(s.id) >= 0; })
      .map(function (s) { return s.name; });
    appendHitlDecisionLog(
      '数据源配置',
      '已选 ' + selectedNames.join(' / ') + '，共 ' + selectedNames.length + ' 个示例来源'
    );
  }

  syncCompletedNodeControls(nodeId);
  renderNonlinearActions(nodeId);
}

// Appending a node can turn the previously final step into a checkpoint.
function syncCompletedNodeControls(nodeId) {
  var btn = document.getElementById('nextBtn');
  var taskBadge = document.getElementById('taskBadge');
  var isLast = currentNodeIdx >= activePipeline.length - 1;
  var skipped = activePipeline.some(function (nid) { return nodeState[nid] === 'skipped'; });
  btn.disabled = false;
  if (!isLast) {
    btn.onclick = handleNext;
    btn.textContent = '▶ 执行下一步';
    if (taskBadge) {
      taskBadge.textContent = '任务执行中';
      taskBadge.className = 'asci-badge asci-badge-running';
    }
    document.getElementById('ctrlProgress').textContent =
      '节点完成 · 请审核结果后继续';
    updateHitlStatus(nodeId);
  } else {
    btn.textContent = '✓ 查看结果';
    btn.onclick = function () { renderScreen3(); showScreen(3); };
    document.getElementById('ctrlProgress').textContent = skipped ? '仅完成降级演示，前置检查已跳过' : '全部完成 · 点击查看综述结果';
    if (taskBadge) {
      taskBadge.textContent = skipped ? '降级演示结束' : '执行完成';
      taskBadge.className = 'asci-badge asci-badge-done';
    }
    updateHitlStatus(nodeId);
  }

  document.getElementById('backBtn').disabled = currentNodeIdx < 1 || !!skipped;

  updateNextBtnState();
  refreshCheckStatus(nodeId);
}

// ---- 非线性扩展按钮 ----
function renderNonlinearActions(nodeId) {
  var actionsEl = document.getElementById('nonlinearActions');
  if (actionsEl) actionsEl.remove();

  var btnDefs = [];

  if (nodeId === 'db-search' && activePipeline.indexOf('citation-chase') < 0) {
    btnDefs.push({ label: '+ 引文追踪', nodeToInsert: 'citation-chase', afterNode: 'db-search' });
  }
  if (nodeId === 'abstract-screen' && activePipeline.indexOf('expand-search') < 0) {
    btnDefs.push({ label: '+ 焦点扩展搜索', nodeToInsert: 'expand-search', afterNode: 'abstract-screen' });
  }

  if (!btnDefs.length) return;

  var wrap = document.createElement('div');
  wrap.className = 'nonlinear-actions';
  wrap.id = 'nonlinearActions';

  btnDefs.forEach(function (def) {
    var btn = document.createElement('button');
    btn.className = 'nonlinear-btn';
    btn.textContent = def.label;
    btn.onclick = function () { insertNonlinearNode(def.nodeToInsert, def.afterNode); wrap.remove(); };
    wrap.appendChild(btn);
  });

  // 追加到主内容区末尾
  var main = document.getElementById('mainContent');
  if (main) main.appendChild(wrap);
}

// ---- 插入非线性节点 ----
function insertNonlinearNode(nodeId, afterNodeId) {
  if (isRunning || activePipeline[currentNodeIdx] !== afterNodeId || !doneSets.has(afterNodeId)) return;
  var insertion = transitionDynamicInsertion(nodeId, afterNodeId);
  if (!insertion) return;
  syncCompletedNodeControls(afterNodeId);
  updateCustomProgress();
  appendLog('INFO', '已插入节点：' + NODE_REGISTRY[nodeId].name + '（将在当前位置之后执行）');
  renderTree();
  showToast('已添加：' + NODE_REGISTRY[nodeId].name);
}

// ---- 执行下一步 ----
function handleNext() {
  if (isRunning || outstandingCheck(activePipeline[currentNodeIdx])) return;
  if (currentNodeIdx >= activePipeline.length - 1) return;

  isRunning = true;
  var btn = document.getElementById('nextBtn');
  btn.disabled = true;
  btn.textContent = '执行中...';
  btn.classList.remove('checkpoint-mode');

  currentNodeIdx++;
  var nodeId = activePipeline[currentNodeIdx];
  runNode(nodeId);
}

// ---- 显示某步骤结果（点击已完成步骤时）----
function showStepInMain(nodeId) {
  if (isRunning || (nodeState[activePipeline[currentNodeIdx]] === 'waiting' && !doneSets.has(activePipeline[currentNodeIdx]))) return;
  document.querySelectorAll('.tree-step').forEach(function (el) { el.classList.remove('active'); });
  // 高亮该节点
  var allSteps = document.getElementById('taskTree').querySelectorAll('.tree-step');
  var nodeIdx = activePipeline.indexOf(nodeId);
  if (allSteps[nodeIdx]) allSteps[nodeIdx].classList.add('active');
  renderNodeResult(nodeId);
}

// ---- 回退 ----
function handleBack() {
  if (isRunning) return;
  if (currentNodeIdx <= 0) return;

  var targetIdx = currentNodeIdx - 1;
  var currentNodeId = activePipeline[currentNodeIdx];

  if (doneSets.has(currentNodeId)) {
    var targetNode = NODE_REGISTRY[activePipeline[targetIdx]];
    var targetName = targetNode ? targetNode.name : '前一节点';
    var curNode = NODE_REGISTRY[currentNodeId];
    var curName = curNode ? curNode.name : '当前节点';
    showConfirmModal(
      '⚠ 确认回退？',
      '回退到"' + targetName + '"将清除"' + curName + '"及之后所有节点的执行结果。',
      function () { doBack(targetIdx); }
    );
  } else {
    doBack(targetIdx);
  }
}

function doBack(targetIdx) {
  customRunId++;
  var rollback = transitionRollback(targetIdx);
  if (!rollback) return;

  // 裁剪日志：移除 data-nodeid 在 targetIdx+1 之后的行
  var removedNodeIds = rollback.removedNodeIds;
  var logLines = document.getElementById('logBody').querySelectorAll('.log-line[data-nodeid]');
  logLines.forEach(function (line) {
    if (removedNodeIds.indexOf(line.getAttribute('data-nodeid')) >= 0) line.remove();
  });

  updateConfMiniChart();

  if (targetIdx < 0) {
    document.getElementById('backBtn').disabled = true;
    document.getElementById('nextBtn').textContent = '▶ 执行下一步';
    document.getElementById('nextBtn').onclick = handleNext;
    document.getElementById('nextBtn').disabled = false;
    document.getElementById('ctrlProgress').textContent = '准备就绪 · 共 ' + activePipeline.length + ' 个节点';
    document.getElementById('progressBar').style.width = '0%';
    document.getElementById('progressText').textContent = '节点 0 / ' + activePipeline.length;
    document.getElementById('hitlStatusBox').className = 'hitl-status hitl-status-wait';
    document.getElementById('hitlStatusBox').textContent = '等待任务启动...';
    document.getElementById('mainContent').innerHTML =
      '<div class="main-content-empty">' +
      '<div class="main-empty-icon">⏳</div>' +
      '<div class="main-empty-title">等待执行</div>' +
      '<div class="main-empty-sub">点击"执行下一步"开始第一个节点</div>' +
      '</div>';
  } else {
    var targetNodeId = activePipeline[targetIdx];
    document.getElementById('progressBar').style.width = ((targetIdx + 1) / activePipeline.length * 100) + '%';
    document.getElementById('progressText').textContent = '节点 ' + (targetIdx + 1) + ' / ' + activePipeline.length;
    updateHitlStatus(targetNodeId);
    document.getElementById('nextBtn').textContent = '▶ 执行下一步';
    document.getElementById('nextBtn').onclick = handleNext;
    document.getElementById('nextBtn').disabled = false;
    document.getElementById('backBtn').disabled = (targetIdx <= 0);
    document.getElementById('ctrlProgress').textContent = '已回退至"' + NODE_REGISTRY[targetNodeId].name + '"· 准备重新执行下一步';
    renderNodeResult(targetNodeId);
    updateNextBtnState();
  }

  renderTree();
  updateCustomProgress();
  refreshCheckStatus(activePipeline[targetIdx]);
  var prevNode = activePipeline[targetIdx];
  appendLog('INFO', '← 已回退至节点"' + (prevNode && NODE_REGISTRY[prevNode] ? NODE_REGISTRY[prevNode].name : '起始') + '"，后续节点结果已清除');
}

// ---- 降级策略 ----
function appendDegradeWarningBanner() {
  var banner = document.createElement('div');
  banner.className = 'log-degrade-banner';
  banner.textContent = '⛔ 连续 3 次执行失败 · 已进入异常处理模式 · 需人工决策';
  document.getElementById('logBody').appendChild(banner);
  document.getElementById('logPanel').scrollTop = 99999;
}

function showDegradePanel(nodeId) {
  degradeMode = true;
  customStage(nodeId, 'waiting', '等待人工选择恢复方式 · 连续 3 次模拟失败');
  appendDegradeWarningBanner();
  var main = document.getElementById('mainContent');
  main.innerHTML =
    '<div class="degrade-header">' +
    '<div class="degrade-icon">⚠</div>' +
    '<div class="degrade-title">异常处理模式</div>' +
    '<div class="degrade-desc">连续 3 次执行失败，AI 已达能力边界<br>请选择处理路径</div>' +
    '</div>' +
    '<div class="degrade-reason">' +
    '<div class="degrade-reason-label">失败原因分析</div>' +
    '<div class="degrade-reason-text">综述报告生成涉及跨步骤结论综合，当前上下文中存在未完全解决的矛盾，导致模型无法生成一致性输出。</div>' +
    '</div>' +
    '<div class="degrade-options">' +
    '<button class="degrade-btn degrade-btn-a" onclick="handleDegrade(\'retry\',\'' + nodeId + '\')">' +
    '<div class="degrade-btn-title">🔄 调整参数重试</div>' +
    '<div class="degrade-btn-desc">提高采样温度，引入多样性</div>' +
    '</button>' +
    '<button class="degrade-btn degrade-btn-b" onclick="handleDegrade(\'model\',\'' + nodeId + '\')">' +
    '<div class="degrade-btn-title">🔀 切换备用模型</div>' +
    '<div class="degrade-btn-desc">使用更大参数量模型重新生成</div>' +
    '</button>' +
    '<button class="degrade-btn degrade-btn-c" onclick="handleDegrade(\'human\',\'' + nodeId + '\')">' +
    '<div class="degrade-btn-title">👤 人工接管</div>' +
    '<div class="degrade-btn-desc">AI 提供草稿，由你完成编辑</div>' +
    '</button>' +
    '</div>';
}

function handleDegrade(choice, nodeId) {
  if (isRunning || !transitionDegrade(choice, nodeId)) return;
  var label = choice === 'retry' ? '调整参数重试' : choice === 'model' ? '切换备用模型' : '人工接管';
  var nodeName = NODE_REGISTRY[nodeId] ? NODE_REGISTRY[nodeId].name : nodeId;
  appendHitlDecisionLog(nodeName + ' · 异常处理', label);

  if (choice === 'human') {
    showDraftEditor(nodeId);
  } else {
    var msg = choice === 'retry' ? '参数调整完成，重新执行...' : '已切换至备用模型，重新执行...';
    appendLog('INFO', msg, nodeId);
    isRunning = true;
    resumeAfterDelay(nodeId,1500);
  }
}

function showDraftEditor(nodeId) {
  var draft = '# Transformer 架构在药物发现中的应用综述\n\n' +
    '## 1. 引言：Transformer 架构概述\n' +
    '自注意力机制原理；从 NLP 到生物医学的迁移路径。\n\n' +
    '## 2. 分子属性预测应用\n' +
    'ChemBERTa / MolBERT 预训练范式；MoleculeNet 基准对比。\n\n' +
    '## 3. 药物-靶点相互作用识别\n' +
    '双编码器架构；BindingDB / Davis 数据集结果。\n\n' +
    '## 4. 从头分子生成\n' +
    'REINVENT 变体；QED × SA 综合指标；3D 构象局限性。\n\n' +
    '## 5. 局限性与未来方向\n' +
    '可解释性不足；标注数据稀缺；多模态整合趋势。';
  originalDraft = draft;
  draftContent = draft;
  draftSubmitted = false;
  customStage(nodeId, 'waiting', '人工接管 · 等待提交草稿');

  var main = document.getElementById('mainContent');
  main.innerHTML =
    '<div class="draft-header">' +
    '<div class="draft-title">📝 AI 草稿（可编辑）</div>' +
    '<div class="draft-desc">可修改或原样提交，系统将分别记录</div>' +
    '</div>' +
    '<textarea class="draft-textarea" id="draftTextarea">' + escHtml(draft) + '</textarea>' +
    '<button class="draft-submit-btn" onclick="submitDraft(\'' + nodeId + '\')">✓ 确认提交，接回自动流程</button>';
  document.getElementById('nextBtn').disabled = true;
}

function submitDraft(nodeId) {
  if (isRunning || nodeState[nodeId] !== 'waiting') return;
  var ta = document.getElementById('draftTextarea');
  if (!ta || !ta.value.trim()) {
    alert('请输入内容后再提交');
    return;
  }
  if (!transitionHumanDraft(nodeId, ta.value)) return;
  appendLog('INFO', '✓ 人工草稿已提交，接回自动流程', nodeId);
  var nodeName = NODE_REGISTRY[nodeId] ? NODE_REGISTRY[nodeId].name : nodeId;
  appendHitlDecisionLog(nodeName + ' · 草稿提交', humanEdited ? '人工修改完成' : '原样提交，未修改');
  resumeAfterDelay(nodeId,800);
}

function resumeAfterDelay(nodeId, delay) {
  isRunning = true;
  var generation = ++customRunId;
  customStage(nodeId,'running','已选择恢复路径 · 正在继续执行');
  document.getElementById('mainContent').textContent = '正在继续执行…';
  sleep(delay).then(function () { if (generation === customRunId) resumeNode(nodeId); });
}

async function resumeNode(nodeId) {
  var generation = customRunId;
  var node = NODE_REGISTRY[nodeId];
  if (!node) return;
  var startFromNormal = false;
  for (var i = 0; i < node.logs.length; i++) {
    var logEntry = node.logs[i];
    if (logEntry._trigger === 'error3') { startFromNormal = true; continue; }
    if (!startFromNormal) continue;
    await sleep(300 + Math.random() * 500);
    if (generation !== customRunId) return;
    appendLog(logEntry.level, logEntry.text, nodeId);
  }
  if (generation === customRunId) finishNode(nodeId);
}

// ---- 快速演示降级 ----
function jumpToDegradeDemo() {
  if (currentNodeIdx !== -1 || activePipeline[activePipeline.length-1] !== 'review-write') return;
  var demoNodes = activePipeline.slice(0, -1);
  demoNodes.forEach(function (nid) { nodeState[nid] = 'skipped'; });
  currentNodeIdx = demoNodes.length - 1;
  recordAuditEvent({node:'task',action:'skip',reason:'演示异常恢复，跳过前置检查',impactScope:demoNodes.join(', ')});
  var msg = '已跳过 ' + demoNodes.length + ' 步，未执行人工检查 · 下一步模拟撰写失败';
  document.getElementById('ctrlProgress').textContent = msg;
  document.getElementById('hitlStatusBox').textContent = msg;
  document.getElementById('mainContent').textContent = msg;
  var shortcut = document.getElementById('degradeDemoBtn');
  if (shortcut) shortcut.hidden = true;
  updateCustomProgress();
  renderTree();

  var btn = document.getElementById('nextBtn');
  btn.disabled = false;
  btn.textContent = '▶ 执行下一步';
  btn.onclick = handleNext;
  document.getElementById('backBtn').disabled = true;
}

// ---- 确认 Modal ----
function showConfirmModal(title, body, onConfirm) {
  var overlay = document.createElement('div');
  overlay.className = 'confirm-overlay';
  overlay.innerHTML = '<div class="confirm-modal">' +
    '<div class="confirm-modal-title">' + escHtml(title) + '</div>' +
    '<div class="confirm-modal-body">' + escHtml(body) + '</div>' +
    '<div class="confirm-modal-actions">' +
    '<button class="confirm-btn-cancel" onclick="this.closest(\'.confirm-overlay\').remove()">取消</button>' +
    '<button class="confirm-btn-ok" id="confirmOkBtn">确认回退</button>' +
    '</div></div>';
  document.body.appendChild(overlay);
  overlay.querySelector('#confirmOkBtn').onclick = function () {
    overlay.remove();
    onConfirm();
  };
}

// ---- 日志折叠 ----
function toggleLog() {
  var section = document.getElementById('logSection');
  var btn = document.getElementById('logToggleBtn');
  if (!section || !btn) return;
  section.classList.toggle('collapsed');
  btn.textContent = section.classList.contains('collapsed') ? '▲ 展开日志' : '▼ 收起日志';
}

// ---- 依赖图可达集计算 ----
function computeDownstreamSet(startNodeId) {
  var reverseDeps = {};
  Object.keys(NODE_REGISTRY).forEach(function (nid) {
    var deps = NODE_REGISTRY[nid].deps || [];
    deps.forEach(function (depId) {
      if (!reverseDeps[depId]) reverseDeps[depId] = [];
      reverseDeps[depId].push(nid);
    });
  });
  var visited = {}, queue = [startNodeId], result = [];
  while (queue.length) {
    var cur = queue.shift();
    (reverseDeps[cur] || []).forEach(function (child) {
      if (!visited[child]) {
        visited[child] = true;
        result.push(child);
        queue.push(child);
      }
    });
  }
  return result;
}

// ---- 节点重跑 ----
function initiateRetry(nodeId) {
  var node = NODE_REGISTRY[nodeId];
  if (!node) return;

  var overlay = document.createElement('div');
  overlay.className = 'retry-modal-overlay';

  // 按节点差异化参数区
  var paramHtml = '';
  if (nodeId === 'abstract-screen') {
    paramHtml = '<div class="retry-modal-param">' +
      '<label>相关性阈值（当前 0.72，放宽后将纳入更多边界文献）</label>' +
      '<input type="range" id="retrySlider" min="60" max="80" value="72" ' +
      'oninput="document.getElementById(\'retrySliderVal\').textContent=(this.value/100).toFixed(2)" />' +
      '<span id="retrySliderVal">0.72</span>' +
      '</div>';
  } else if (nodeId === 'db-search') {
    paramHtml = '<div class="retry-modal-param">' +
      '<label>检索策略</label>' +
      '<select id="retrySelect">' +
      '<option value="standard" selected>标准示例路径（当前：276 条）</option>' +
      '<option value="expanded">扩展示例路径（含 SMILES/Protein Binding，预计 341 条）</option>' +
      '</select>' +
      '</div>';
  } else if (nodeId === 'keyword-extract') {
    paramHtml = '<div class="retry-modal-param">' +
      '<label>检索关键词策略</label>' +
      '<select id="retrySelect">' +
      '<option value="standard" selected>标准策略（当前：8 个词）</option>' +
      '<option value="expanded">扩展策略（新增 Graph Neural Network、Protein Language Model 等，共 11 个词）</option>' +
      '</select>' +
      '</div>';
  } else if (nodeId === 'outline-gen') {
    paramHtml = '<div class="retry-modal-param">' +
      '<label>大纲结构</label>' +
      '<select id="retrySelect">' +
      '<option value="standard" selected>标准结构（当前：5 节）</option>' +
      '<option value="expanded">扩展结构（新增多组学整合与结论章节，共 6 节）</option>' +
      '</select>' +
      '</div>';
  } else {
    paramHtml = '<div class="retry-modal-body">将使用调整后的上下文重新执行「' + node.name + '」节点。</div>';
  }

  // 影响范围说明
  var downstream = computeDownstreamSet(nodeId);
  var affectedInPipeline = downstream.filter(function (nid) {
    return activePipeline.indexOf(nid) >= 0 && doneSets.has(nid);
  });
  var impactHtml = '<div class="retry-modal-impact">' +
    '<div class="retry-modal-impact-title">⚠ 重跑影响范围</div>' +
    '<div class="retry-modal-impact-desc">重跑「' + escHtml(node.name) + '」后，以下已完成节点将被重置，需重新执行：</div>' +
    '<div class="retry-modal-impact-nodes">' +
    (affectedInPipeline.length
      ? affectedInPipeline.map(function (nid) {
          var n = NODE_REGISTRY[nid];
          return '<span class="impact-node-tag">' + escHtml(n ? n.name : nid) + '</span>';
        }).join('')
      : '<span style="opacity:.6;font-size:12px">无已完成的下游节点</span>'
    ) +
    '</div></div>';

  overlay.innerHTML = '<div class="retry-modal">' +
    '<div class="retry-modal-title">重新执行「' + escHtml(node.name) + '」</div>' +
    paramHtml +
    impactHtml +
    '<div class="retry-modal-footer">' +
    '<button class="retry-modal-cancel" onclick="this.closest(\'.retry-modal-overlay\').remove()">取消</button>' +
    '<button class="retry-modal-confirm" onclick="confirmRetry(\'' + nodeId + '\',this.closest(\'.retry-modal-overlay\'))">确认重跑</button>' +
    '</div></div>';
  document.body.appendChild(overlay);
}

function confirmRetry(nodeId, overlay) {
  if (overlay) overlay.remove();

  customRunId++;
  var retry = transitionRetry(nodeId);
  if (!retry) return;
  var nodeIdx = retry.nodeIdx;
  var toReset = retry.resetNodeIds;

  appendLog('INFO', '重跑影响范围：将被重置的节点：' + toReset.map(function (nid) {
    return NODE_REGISTRY[nid] ? NODE_REGISTRY[nid].name : nid;
  }).join('、'), nodeId);

  // 写入重跑 mock 结果（深拷贝防止引用污染）
  if (MOCK_RETRY_RESULTS[nodeId]) {
    nodeUserData[nodeId] = JSON.parse(JSON.stringify(
      Object.assign({}, NODE_REGISTRY[nodeId].result, MOCK_RETRY_RESULTS[nodeId])
    ));
    // 重跑结果只属于本轮，不修改全局模板。
  }

  updateConfMiniChart();
  renderTree();

  var total = activePipeline.length;
  var doneCount = doneSets.size;
  document.getElementById('progressBar').style.width = (doneCount / total * 100) + '%';
  document.getElementById('progressText').textContent = '节点 ' + doneCount + ' / ' + total;

  var nextBtn = document.getElementById('nextBtn');
  if (nextBtn) {
    nextBtn.textContent = '▶ 执行下一步';
    nextBtn.onclick = handleNext;
    nextBtn.disabled = false;
    nextBtn.classList.remove('checkpoint-mode');
  }
  var backBtn = document.getElementById('backBtn');
  if (backBtn) backBtn.disabled = (currentNodeIdx < 0);

  appendLog('INFO', '用户发起重跑：' + NODE_REGISTRY[nodeId].name + '（后续节点已重置）', nodeId);
  appendChatMsg('agent', '🤖', '已重置「' + NODE_REGISTRY[nodeId].name + '」及后续节点，点击「执行下一步」继续。');
  showToast('已重置，点击「执行下一步」继续');
}

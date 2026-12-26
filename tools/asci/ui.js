// ============================================================
// ui.js — ASCI UI 渲染层
// 包含：renderTree、renderNodeResult、各类型结果渲染
//       renderScreen3、Paper Modal、Export、HITL Summary
// ============================================================

// ---- 左侧树渲染（分组版）----
function renderTree() {
  var tree = document.getElementById('taskTree');
  if (!tree) return;
  tree.innerHTML = '';

  // 按 PIPELINE_GROUPS 分组渲染
  PIPELINE_GROUPS.forEach(function (group) {
    // 过滤出本组中在当前管线里的节点
    var groupNodes = group.nodeIds.filter(function (id) {
      return activePipeline.indexOf(id) >= 0;
    });
    if (!groupNodes.length) return;

    // 判断组是否全部完成
    var allDone = groupNodes.every(function (id) { return doneSets.has(id) && !outstandingCheck(id); });

    var groupDiv = document.createElement('div');
    groupDiv.className = 'tree-group';

    var headerDiv = document.createElement('div');
    headerDiv.className = 'tree-group-header' + (allDone ? ' done' : '');
    headerDiv.textContent = (allDone ? '✓ ' : '') + group.label;
    groupDiv.appendChild(headerDiv);

    groupNodes.forEach(function (nodeId) {
      var idx = activePipeline.indexOf(nodeId);
      var node = NODE_REGISTRY[nodeId];
      if (!node) return;

      var isDone = doneSets.has(nodeId);
      var isRunningNode = (nodeState[nodeId] === 'running');
      var isActive = (idx === currentNodeIdx);
      var statusKey = nodeState[nodeId] === 'waiting' || nodeState[nodeId] === 'skipped' ? nodeState[nodeId] : isDone ? 'done' : isRunningNode ? 'running' : 'pending';
      var statusLabel = { pending: '待执行', running: '执行中', done: '已完成', skipped:'已跳过', waiting:'待人工处理' }[statusKey];

      var div = document.createElement('div');
      div.className = 'tree-step' + (isActive ? ' active' : '');

      var cpMark = node.checkpoint ? ' 👤' : '';
      var retryIconHtml = (isDone && node.retryable)
        ? '<span class="tree-retry-icon" title="参数可调整，重跑不影响平行分支" onclick="event.stopPropagation();initiateRetry(\'' + nodeId + '\')">🔄</span>'
        : '';

      div.innerHTML = '<div class="tree-step-header">' +
        '<span class="status-dot ' + statusKey + '"></span>' +
        '<span class="tree-step-icon">' + node.icon + '</span>' +
        '<span class="tree-step-name">' + node.name + cpMark + '</span>' +
        '<span class="tree-step-status ' + statusKey + '">' + statusLabel + '</span>' +
        retryIconHtml +
        '</div>';

      // 节点摘要（完成后显示）
      if (isDone && NODE_SUMMARIES[nodeId]) {
        var ud = nodeUserData[nodeId];
        var summary = document.createElement('div');
        summary.className = 'tree-step-summary';
        summary.textContent = NODE_SUMMARIES[nodeId](ud);
        div.appendChild(summary);
      }

      // 子步骤（执行中或完成时显示）
      if (isActive || isDone) {
        var subsDiv = document.createElement('div');
        subsDiv.className = 'tree-subs';
        node.subs.forEach(function (sub) {
          subsDiv.innerHTML += '<div class="tree-sub">' + sub + '</div>';
        });
        div.appendChild(subsDiv);
      }

      // 点击已完成步骤可切换主内容
      if (isDone) {
        div.style.cursor = 'pointer';
        div.addEventListener('click', (function (nid) {
          return function () { showStepInMain(nid); };
        })(nodeId));
      }

      groupDiv.appendChild(div);
    });

    // 组完成后显示汇总
    if (allDone && GROUP_SUMMARIES[group.id]) {
      var summaryDiv = document.createElement('div');
      summaryDiv.className = 'tree-group-summary';
      summaryDiv.textContent = group.id === 'filter' && nodeUserData['abstract-screen']
        ? '质量筛选完成 · ' + NODE_SUMMARIES['abstract-screen'](nodeUserData['abstract-screen'])
        : GROUP_SUMMARIES[group.id];
      groupDiv.appendChild(summaryDiv);
    }

    tree.appendChild(groupDiv);
  });

  // 将不在任何分组中的节点（如有）单独渲染在最后
  var groupedIds = PIPELINE_GROUPS.reduce(function (acc, g) { return acc.concat(g.nodeIds); }, []);
  activePipeline.forEach(function (nodeId, idx) {
    if (groupedIds.indexOf(nodeId) >= 0) return;
    var node = NODE_REGISTRY[nodeId];
    if (!node) return;
    var isDone = doneSets.has(nodeId);
    var isRunningNode = (nodeState[nodeId] === 'running');
    var isActive = (idx === currentNodeIdx);
    var statusKey = nodeState[nodeId] === 'waiting' || nodeState[nodeId] === 'skipped' ? nodeState[nodeId] : isDone ? 'done' : isRunningNode ? 'running' : 'pending';
    var statusLabel = { pending: '待执行', running: '执行中', done: '已完成', skipped:'已跳过', waiting:'待人工处理' }[statusKey];
    var div = document.createElement('div');
    div.className = 'tree-step' + (isActive ? ' active' : '');
    div.innerHTML = '<div class="tree-step-header">' +
      '<span class="status-dot ' + statusKey + '"></span>' +
      '<span class="tree-step-icon">' + node.icon + '</span>' +
      '<span class="tree-step-name">' + node.name + '</span>' +
      '<span class="tree-step-status ' + statusKey + '">' + statusLabel + '</span>' +
      '</div>';
    if (isDone) {
      div.style.cursor = 'pointer';
      div.addEventListener('click', (function (nid) {
        return function () { showStepInMain(nid); };
      })(nodeId));
    }
    tree.appendChild(div);
  });
}

// ---- 节点结果渲染入口 ----
function renderNodeResult(nodeId) {
  var node = NODE_REGISTRY[nodeId];
  if (!node || !node.result) return;

  // 初始化用户数据（若已有则保留）
  if (!nodeUserData[nodeId]) {
    nodeUserData[nodeId] = JSON.parse(JSON.stringify(node.result));
  }
  var ud = nodeUserData[nodeId];

  var card = document.createElement('div');
  card.className = 'step-result-card';
  card.id = 'nodeResult_' + nodeId;

  // 重跑按钮（仅对 retryable 节点显示）
  var retryBtnHtml = '';
  if (NODE_REGISTRY[nodeId] && NODE_REGISTRY[nodeId].retryable) {
    retryBtnHtml = '<button class="node-retry-btn" onclick="initiateRetry(\'' + nodeId + '\')">↺ 调整重跑</button>';
  }

  card.innerHTML =
    '<div class="src-header"><span>节点产出 · ' + escHtml(node.name) + '</span>' +
    '<span style="font-weight:400;opacity:.7;display:flex;align-items:center;gap:8px">' + retryBtnHtml + '</span></div>' +
    '<div class="src-body" id="nodeBody_' + nodeId + '"></div>';

  var main = document.getElementById('mainContent');
  main.innerHTML = '';
  main.appendChild(card);

  var body = document.getElementById('nodeBody_' + nodeId);

  if (ud.type === 'datasource') renderDatasourceResult(body, nodeId, ud);
  else if (ud.type === 'keywords') renderKeywordsResult(body, nodeId, ud);
  else if (ud.type === 'search') renderSearchResult(body, nodeId, ud);
  else if (ud.type === 'screening') renderScreeningResult(body, nodeId, ud);
  else if (ud.type === 'fulltext') renderFulltextResult(body, nodeId, ud);
  else if (ud.type === 'contradiction') renderContradictionResult(body, nodeId, ud);
  else if (ud.type === 'outline') renderOutlineResult(body, nodeId, ud);
  else if (ud.type === 'citation') renderCitationResult(body, nodeId, ud);
  else if (ud.type === 'simple') renderSimpleResult(body, nodeId, ud);

  main.scrollTop = 0;
}

// ---- Phase 5.3: 数据源配置结果 ----
function renderDatasourceResult(body, nodeId, ud) {
  var html = '<div class="datasource-grid">';
  ud.sources.forEach(function (src) {
    var isSelected = ud.selected.indexOf(src.id) >= 0;
    html += '<div class="datasource-item' + (isSelected ? ' selected' : '') + '" onclick="toggleDatasource(\'' + nodeId + '\',\'' + src.id + '\')">' +
      '<div class="datasource-checkbox"><span class="datasource-check-mark">' + (isSelected ? '✓' : '') + '</span></div>' +
      '<div><div class="datasource-name">' + escHtml(src.name) +
      (src.recommended ? '<span class="datasource-recommend-badge">推荐</span>' : '') +
      '</div>' +
      '<div class="datasource-note">' + escHtml(src.note) + (src.authorized ? '' : ' · 需授权') + '</div>' +
      '</div></div>';
  });
  html += '</div>';
  html += '<div class="src-hint">' + escHtml(ud.hint) + '</div>';
  body.innerHTML = html;
}

function toggleDatasource(nodeId, srcId) {
  var ud = nodeUserData[nodeId];
  if (!ud) return;
  var idx = ud.selected.indexOf(srcId);
  if (idx >= 0) {
    ud.selected.splice(idx, 1);
  } else {
    ud.selected.push(srcId);
  }
  var body = document.getElementById('nodeBody_' + nodeId);
  renderDatasourceResult(body, nodeId, ud);
}

// ---- 关键词结果 ----
function renderKeywordsResult(body, nodeId, ud) {
  var html = '<div class="kw-tags" id="kwTags_' + nodeId + '">';
  ud.keywords.forEach(function (kw, i) {
    html += '<span class="kw-tag">' +
      escHtml(kw.term) +
      (kw.mesh ? '<span class="kw-tag-mesh">→ ' + escHtml(kw.mesh) + '</span>' : '') +
      '<button class="kw-tag-del" onclick="removeKeyword(\'' + nodeId + '\',' + i + ')">×</button>' +
      '</span>';
  });
  html += '</div>';
  html += '<div class="kw-add-row">' +
    '<input class="kw-add-input" id="kwInput_' + nodeId + '" placeholder="添加关键词..." maxlength="40" />' +
    '<button class="kw-add-btn" onclick="addKeyword(\'' + nodeId + '\')">+ 添加</button>' +
    '</div>';
  html += '<div class="src-hint">' + escHtml(ud.hint) + '</div>';
  body.innerHTML = html;
  var input = document.getElementById('kwInput_' + nodeId);
  if (input) input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') addKeyword(nodeId);
  });
}

function removeKeyword(nodeId, idx) {
  var ud = nodeUserData[nodeId];
  var removed = ud.keywords[idx].term;
  ud.keywords.splice(idx, 1);
  appendLog('INFO', '用户删除关键词：' + removed, nodeId);
  var body = document.getElementById('nodeBody_' + nodeId);
  renderKeywordsResult(body, nodeId, ud);
  document.getElementById('nextBtn').textContent = '✓ 确认并继续';
}

function addKeyword(nodeId) {
  var input = document.getElementById('kwInput_' + nodeId);
  var val = input ? input.value.trim() : '';
  if (!val) return;
  var ud = nodeUserData[nodeId];
  ud.keywords.push({ term: val, mesh: null, editable: true });
  appendLog('INFO', '用户添加关键词：' + val, nodeId);
  var body = document.getElementById('nodeBody_' + nodeId);
  renderKeywordsResult(body, nodeId, ud);
  document.getElementById('nextBtn').textContent = '✓ 确认并继续';
}

// ---- 数据库检索结果 ----
function renderSearchResult(body, nodeId, ud) {
  var maxCount = Math.max.apply(null, ud.sources.map(function (s) { return s.count; }));
  var html = '<div class="search-query-box">🔍 ' + escHtml(ud.query) + '</div>';
  html += '<div class="search-bars">';
  ud.sources.forEach(function (s) {
    var pct = Math.round(s.count / maxCount * 100);
    html += '<div class="search-bar-item">' +
      '<span class="search-bar-label">' + escHtml(s.name) + '</span>' +
      '<div class="search-bar-track"><div class="search-bar-fill" style="width:' + pct + '%;background:' + escHtml(s.color) + '"></div></div>' +
      '<span class="search-bar-count">' + s.count + '</span>' +
      '</div>';
  });
  html += '</div>';
  html += '<div class="year-range-row">' +
    '<span class="year-range-label">时间范围：</span>' +
    '<input class="year-input" id="yearFrom_' + nodeId + '" type="number" value="' + ud.yearRange.current[0] + '" min="2010" max="2024" />' +
    '<span style="color:var(--asci-text-muted);font-size:12px"> — </span>' +
    '<input class="year-input" id="yearTo_' + nodeId + '" type="number" value="' + ud.yearRange.current[1] + '" min="2010" max="2024" />' +
    '<button class="re-search-btn" onclick="reSearch(\'' + nodeId + '\')">重算示例</button>' +
    '</div>';
  if (ud.preview && ud.preview.length > 0) {
    html += '<div class="paper-preview-block">' +
      '<div class="paper-preview-toggle" id="previewToggle_' + nodeId + '" onclick="togglePreview(\'' + nodeId + '\')">' +
      '<span>📄 论文预览（前 ' + ud.preview.length + ' 条）</span>' +
      '<span class="toggle-arrow">▼</span>' +
      '</div>' +
      '<div class="paper-preview-list" id="previewList_' + nodeId + '">';
    ud.preview.forEach(function (p) {
      var clickHandler = p.key ? 'onclick="showPaperModal(\'' + p.key + '\')"' : '';
      html += '<div class="preview-paper-item" ' + clickHandler + '>' +
        '<span class="preview-paper-year">' + p.year + '</span>' +
        '<span class="preview-paper-title">' + escHtml(p.title) + '</span>' +
        (p.key ? '<span class="preview-paper-hint">查看摘要 →</span>' : '') +
        '</div>';
    });
    html += '</div></div>';
  }
  html += '<div class="export-row">' +
    '<button class="export-btn" onclick="exportSearchResults(this,' + ud.sources[2].count + ')">📋 导出检索结果</button>' +
    '</div>';
  html += '<div class="src-hint">' + escHtml(ud.hint) + '</div>';
  body.innerHTML = html;
}

function togglePreview(nodeId) {
  var toggle = document.getElementById('previewToggle_' + nodeId);
  var list = document.getElementById('previewList_' + nodeId);
  if (!toggle || !list) return;
  list.classList.toggle('open');
  toggle.classList.toggle('open');
}

function exportSearchResults(btn, count) {
  showToast('模拟导出 · ' + count + ' 条 BibTeX');
}

function exportIncludedPapers(btn, count) {
  showToast('模拟导出 · ' + screeningTotal(nodeUserData['abstract-screen']) + ' 条纳入示例记录');
}

function reSearch(nodeId) {
  var ud = nodeUserData[nodeId];
  var from = parseInt(document.getElementById('yearFrom_' + nodeId).value);
  var to = parseInt(document.getElementById('yearTo_' + nodeId).value);
  if (from > to) { showToast('起始年份不能大于结束年份'); return; }
  ud.yearRange.current = [from, to];
  var factor = (to - from) / (ud.yearRange.max - ud.yearRange.min);
  ud.sources[0].count = Math.round(142 * factor);
  ud.sources[1].count = Math.round(198 * factor);
  ud.sources[2].count = Math.round(276 * factor);
  ud.query = 'Transformer AND ("Drug Discovery" OR "Molecular Property") [' + from + ':' + to + ']';
  appendLog('INFO', '固定包示例重算：时间范围调整为 ' + from + '–' + to + '，候选示例记录 ' + ud.sources[2].count + ' 条', nodeId);
  var body = document.getElementById('nodeBody_' + nodeId);
  renderSearchResult(body, nodeId, ud);
}

// ---- Phase 5.2: 摘要筛选结果（含阈值说明）----
function screeningTotal(ud) {
  if (!ud || !ud.borderline) return null;
  return ud.included + ud.borderline.filter(function (p) { return p.decision === 'include'; }).length;
}

// Keep fixed source examples separate from excluded and deferred papers.
function activeSourceExamples() {
  var screening = nodeUserData['abstract-screen'];
  if (!screening || !screening.borderline) return [];
  return MOCK_RESULT.sources.filter(function (source) {
    var paper = screening.borderline.find(function (item) {
      return item.title === source.title && item.year === source.year;
    });
    return !paper || paper.decision === 'include';
  });
}

function screeningSummary() {
  var ud = nodeUserData['abstract-screen'];
  var count = screeningTotal(ud);
  return count === null ? '未执行摘要筛选，暂无有效纳入数。' :
    '本次筛选纳入 ' + count + ' 条示例记录，暂缓 ' +
    ud.borderline.filter(function (p) { return p.decision === 'maybe'; }).length + ' 条。';
}

function renderScreeningResult(body, nodeId, ud) {
  var totalInc = screeningTotal(ud);
  var holdCount = ud.borderline.filter(function (p) { return p.decision === 'maybe'; }).length;
  var excCount = ud.borderline.filter(function (p) { return p.decision === 'exclude'; }).length;

  var html = '<div class="decision-count-bar">' +
    '<span class="dc-badge dc-include">✅ 纳入 ' + totalInc + ' 条示例记录</span>' +
    (holdCount > 0 ? '<span class="dc-badge dc-hold">⏸ 暂缓 ' + holdCount + ' 条</span>' : '') +
    (excCount > 0 ? '<span class="dc-badge dc-exclude">❌ 排除 ' + excCount + ' 条</span>' : '') +
    '</div>';

  html += '<div class="batch-actions">' +
    '<button class="batch-btn" onclick="blBatchAction(\'' + nodeId + '\',\'include\')">全选纳入</button>' +
    '<button class="batch-btn" onclick="blBatchAction(\'' + nodeId + '\',\'exclude\')">全选排除</button>' +
    '<button class="batch-btn" onclick="blBatchAction(\'' + nodeId + '\',\'sort\')">按评分排序</button>' +
    '</div>';

  // Phase 5.2：阈值计算说明
  html += '<div class="threshold-row">' +
    '<span class="threshold-label">相关性阈值：</span>' +
    '<input class="threshold-slider" id="threshSlider_' + nodeId + '" type="range" min="60" max="90" value="' + Math.round(ud.threshold * 100) + '" oninput="updateThreshold(\'' + nodeId + '\',this.value)" />' +
    '<span class="threshold-val" id="threshVal_' + nodeId + '">' + ud.threshold.toFixed(2) + '</span>' +
    '<span class="threshold-preview" id="threshPreview_' + nodeId + '"></span>' +
    '<span class="threshold-explain-toggle" onclick="toggleThresholdExplain(\'' + nodeId + '\')">？ 计算说明</span>' +
    '</div>';

  html += '<div class="threshold-explain-box hidden" id="threshExplain_' + nodeId + '">' +
    '使用 <strong>SciBERT</strong> 编码器将摘要和研究主题分别转为 768 维向量，计算余弦相似度。' +
    '阈值 <strong>0.72</strong> = 自动纳入；<strong>0.65–0.72</strong> = 边界文献，需人工判断。' +
    '</div>';

  html += '<div class="included-count" id="includedCount_' + nodeId + '">✓ 高分自动纳入：<strong>' + ud.included + ' 条示例记录</strong>（边界示例记录另行判断）</div>';
  html += '<div style="font-size:11px;font-weight:700;color:var(--asci-text-muted);margin-bottom:6px">边界示例记录（逐条判断）</div>';

  html += '<div class="borderline-list">';
  ud.borderline.forEach(function (p, i) {
    var decided = p.decision;
    var decidedClass = decided ? ' decided-' + decided : '';
    html += '<div class="bl-paper' + decidedClass + '" id="blPaper_' + nodeId + '_' + i + '">' +
      '<div class="bl-paper-top" onclick="toggleBlDetail(\'' + nodeId + '\',' + i + ')">' +
      '<span class="bl-paper-title">' + escHtml(p.title) +
      ' <span style="font-size:10px;color:var(--asci-text-muted);font-weight:400">— ' + escHtml(p.authors) + ', ' + p.year + '</span></span>' +
      '<span class="bl-paper-score">' + p.score + '</span>' +
      '<span class="bl-paper-expand" id="blArrow_' + nodeId + '_' + i + '">▾</span>' +
      '</div>' +
      '<div class="bl-paper-detail" id="blDetail_' + nodeId + '_' + i + '">' +
      '<div class="bl-paper-abstract">' + escHtml(p.abstract) + '</div>' +
      '<div class="bl-decision-row">' +
      '<button class="bl-btn bl-btn-include' + (decided === 'include' ? ' active' : '') + '" onclick="blDecide(\'' + nodeId + '\',' + i + ',\'include\')">✓ 纳入</button>' +
      '<button class="bl-btn bl-btn-maybe' + (decided === 'maybe' ? ' active' : '') + '" onclick="blDecide(\'' + nodeId + '\',' + i + ',\'maybe\')">⏸ 暂缓（需全文确认）</button>' +
      '<button class="bl-btn bl-btn-exclude' + (decided === 'exclude' ? ' active' : '') + '" onclick="blDecide(\'' + nodeId + '\',' + i + ',\'exclude\')">✕ 排除</button>' +
      '</div></div></div>';
  });
  html += '</div>';
  // 已纳入文章折叠清单
  var paperKeys = INCLUDED_PAPER_KEYS;
  var includedCount = Math.min(ud.included, paperKeys.length);
  html += '<details class="included-paper-list">' +
    '<summary>已纳入 ' + totalInc + ' 条示例记录（展示其中 ' + includedCount + ' 条高分样例）</summary>' +
    '<div class="included-papers-inner">';
  for (var k = 0; k < includedCount; k++) {
    var p = PAPER_DATA[paperKeys[k]];
    if (!p) continue;
    html += '<div class="included-paper-row">' +
      '<span class="inc-idx">' + (k + 1) + '.</span>' +
      '<span class="inc-title">' + escHtml(p.title) + '</span>' +
      '<span class="inc-meta">' + escHtml(p.meta) + '</span>' +
      '<button class="inc-abstract-btn" onclick="showPaperModal(\'' + paperKeys[k] + '\')">📄 摘要</button>' +
      '</div>';
  }
  html += '</div>' +
    '<div class="export-row">' +
    '<button class="export-btn" onclick="exportIncludedPapers(this,' + totalInc + ')">📋 导出纳入文献</button>' +
    '</div>' +
    '</details>';

  html += '<div class="src-hint">' + escHtml(ud.hint) + '</div>';
  body.innerHTML = html;
}

function toggleThresholdExplain(nodeId) {
  var box = document.getElementById('threshExplain_' + nodeId);
  if (box) box.classList.toggle('hidden');
}

function toggleBlDetail(nodeId, i) {
  var detail = document.getElementById('blDetail_' + nodeId + '_' + i);
  var arrow = document.getElementById('blArrow_' + nodeId + '_' + i);
  if (!detail) return;
  detail.classList.toggle('open');
  if (arrow) arrow.textContent = detail.classList.contains('open') ? '▴' : '▾';
}

function blDecide(nodeId, i, decision) {
  var paper = transitionScreeningDecision(nodeId, i, decision);
  if (!paper) return;
  var ud = nodeUserData[nodeId];
  var decisionLabel = decision === 'include' ? '纳入' : decision === 'maybe' ? '待定' : '排除';
  appendLog('INFO', '用户决策边界文献 "' + paper.title + '"：' + decisionLabel, nodeId);
  appendHitlDecisionLog(NODE_REGISTRY[nodeId].name + ' 边界文献 ' + (i + 1), decisionLabel);
  var body = document.getElementById('nodeBody_' + nodeId);
  renderScreeningResult(body, nodeId, ud);
  var nextUndecided = ud.borderline.findIndex(function (p, idx) { return idx > i && !p.decision; });
  if (nextUndecided >= 0) toggleBlDetail(nodeId, nextUndecided);
  updateNextBtnState();
  refreshCheckStatus(nodeId);
}

function blBatchAction(nodeId, action) {
  var ud = nodeUserData[nodeId];
  if (action === 'sort') {
    ud.borderline.sort(function (a, b) { return b.score - a.score; });
    appendLog('INFO', '用户操作：边界文献按评分降序排列', nodeId);
    recordAuditEvent({
      node: nodeId,
      action: 'screening-sort',
      reason: '人工按相关性评分重新排列边界文献',
      impactScope: '摘要筛选中的边界文献展示顺序'
    });
  } else {
    ud.borderline.forEach(function (p, i) {
      transitionScreeningDecision(nodeId, i, action);
    });
    ud = nodeUserData[nodeId];
    var label = action === 'include' ? '全部纳入' : '全部排除';
    appendLog('INFO', '用户批量操作：' + label + '所有边界文献', nodeId);
    appendHitlDecisionLog(NODE_REGISTRY[nodeId].name + ' 批量操作', label);
  }
  var body = document.getElementById('nodeBody_' + nodeId);
  renderScreeningResult(body, nodeId, ud);
  updateNextBtnState();
  refreshCheckStatus(nodeId);
}

function updateThreshold(nodeId, val) {
  var ud = nodeUserData[nodeId];
  var newThresh = val / 100;
  var prevIncluded = ud.included;
  ud.threshold = newThresh;
  var threshValEl = document.getElementById('threshVal_' + nodeId);
  if (threshValEl) threshValEl.textContent = ud.threshold.toFixed(2);
  var base = 18;
  var delta = Math.round((0.72 - ud.threshold) * 200);
  ud.included = Math.max(5, base + delta);
  var body = document.getElementById('nodeBody_' + nodeId);
  var total = screeningTotal(ud);
  body.querySelector('.dc-include').textContent = '✅ 纳入 ' + total + ' 条示例记录';
  body.querySelector('.included-paper-list summary').textContent = '已纳入 ' + total + ' 条示例记录（展示高分样例）';
  renderTree();
  var includedCountEl = document.getElementById('includedCount_' + nodeId);
  if (includedCountEl) includedCountEl.innerHTML = '✓ 高分自动纳入：<strong>' + ud.included + ' 条示例记录</strong>（边界示例记录另行判断）';
  var preview = document.getElementById('threshPreview_' + nodeId);
  if (preview) {
    var diff = ud.included - prevIncluded;
    if (diff > 0) preview.textContent = '↑ 纳入 +' + diff + ' 条';
    else if (diff < 0) preview.textContent = '↓ 纳入 ' + diff + ' 条';
    else preview.textContent = '';
  }
}

// ---- 全文精读结果（Fix 3：只显示发现列表，不含矛盾处置）----
function renderFulltextResult(body, nodeId, ud) {
  var html = '<div class="fulltext-boundary-notice">' +
    '<strong>数据边界说明</strong>：当前读取固定演示数据包中的摘要与元数据示例，扩展字段覆盖率约 67%。' +
    '本节点不下载外部 PDF；缺少扩展字段的条目降级为摘要+元数据分析，输出中标注数据完整度。' +
    '</div>';

  html += '<div class="decision-count-bar">' +
    '<span class="dc-badge dc-include">📄 ' + screeningSummary() + '</span>' +
    '<span class="dc-badge dc-hold">📋 ' + ud.findings + ' 条 Findings</span>' +
    '</div>';

  if (ud.findingsList && ud.findingsList.length > 0) {
    html += '<div class="findings-block">' +
      '<div class="findings-block-toggle" id="findingsToggle_' + nodeId + '" onclick="toggleFindings(\'' + nodeId + '\')">' +
      '<span>📋 关键发现（共 ' + ud.findings + ' 条，显示前 ' + ud.findingsList.length + ' 条）</span>' +
      '<span class="toggle-arrow">▼</span>' +
      '</div>' +
      '<div class="findings-list" id="findingsList_' + nodeId + '">';
    ud.findingsList.forEach(function (f) {
      html += '<div class="finding-item">' +
        '<div class="finding-text">' + escHtml(f.text) + '</div>' +
        '<div class="finding-source">出处：' + escHtml(f.source) + '</div>' +
        '</div>';
    });
    html += '</div></div>';
  }

  if (ud.contradictionCount && ud.contradictionCount > 0) {
    html += '<div class="src-hint" style="background:var(--asci-yellow-bg);border-color:var(--asci-yellow);color:var(--asci-yellow)">' +
      '⚠ 检测到 ' + ud.contradictionCount + ' 处矛盾待后续节点处置' +
      '</div>';
  }

  html += '<div class="src-hint">' + escHtml(ud.hint) + '</div>';
  body.innerHTML = html;
}

// ---- Phase 5.1: 矛盾检测（含边界说明，已拆分职责）----
function renderContradictionResult(body, nodeId, ud) {
  var html = '';
  var c = ud.contradiction;
  html += '<div class="contradiction-card">' +
    '<div class="contradiction-header">⚡ 检测到矛盾文献 · 必须人工处置</div>' +
    '<div class="contradiction-metric">矛盾指标：<strong>' + escHtml(c.metric) + '</strong></div>' +
    '<div class="contradiction-papers">' +
    '<div class="contra-paper">' +
    '<div class="contra-paper-title">' + escHtml(c.paperA.title) + '</div>' +
    '<div class="contra-paper-meta">' + escHtml(c.paperA.authors) + ' · ' + escHtml(c.paperA.journal) + '</div>' +
    '<div class="contra-paper-value">' + escHtml(c.paperA.value) + '</div>' +
    '<div class="contra-paper-method">' + escHtml(c.paperA.method) + '</div>' +
    '</div>' +
    '<div class="contra-paper">' +
    '<div class="contra-paper-title">' + escHtml(c.paperB.title) + '</div>' +
    '<div class="contra-paper-meta">' + escHtml(c.paperB.authors) + ' · ' + escHtml(c.paperB.journal) + '</div>' +
    '<div class="contra-paper-value">' + escHtml(c.paperB.value) + '</div>' +
    '<div class="contra-paper-method">' + escHtml(c.paperB.method) + '</div>' +
    '</div>' +
    '</div>' +
    '<div class="contradiction-options">';

  c.options.forEach(function (opt) {
    var selected = c.decision === opt.id;
    html += '<div class="contra-opt' + (selected ? ' selected' : '') + '" onclick="contraDecide(\'' + nodeId + '\',\'' + opt.id + '\')">' +
      '<div class="contra-opt-radio"></div>' +
      '<div><div class="contra-opt-label">' + escHtml(opt.label) + '</div><div class="contra-opt-reason">' + escHtml(opt.reason) + '</div></div>' +
      '</div>';
  });
  html += '</div></div>';

  if (ud.findingsList && ud.findingsList.length > 0) {
    html += '<div class="findings-block">' +
      '<div class="findings-block-toggle" id="findingsToggle_' + nodeId + '" onclick="toggleFindings(\'' + nodeId + '\')">' +
      '<span>📋 全部 Findings（' + ud.findings + ' 条，显示前 ' + ud.findingsList.length + ' 条）</span>' +
      '<span class="toggle-arrow">▼</span>' +
      '</div>' +
      '<div class="findings-list" id="findingsList_' + nodeId + '">';
    ud.findingsList.forEach(function (f) {
      html += '<div class="finding-item">' +
        '<div class="finding-text">' + escHtml(f.text) + '</div>' +
        '<div class="finding-source">出处：' + escHtml(f.source) + '</div>' +
        '</div>';
    });
    html += '</div></div>';
  }

  html += '<div class="export-row">' +
    '<button class="export-btn" onclick="exportFindings(this)">📋 导出 Findings</button>' +
    '</div>';
  html += '<div class="src-hint">' + escHtml(ud.hint) + '</div>';
  body.innerHTML = html;
}

function toggleFindings(nodeId) {
  var toggle = document.getElementById('findingsToggle_' + nodeId);
  var list = document.getElementById('findingsList_' + nodeId);
  if (!toggle || !list) return;
  list.classList.toggle('open');
  toggle.classList.toggle('open');
}

function exportFindings(btn) {
  showToast('模拟导出 · 固定包发现列表');
}

function contraDecide(nodeId, optId) {
  var opt = transitionContradictionDecision(nodeId, optId);
  if (!opt) return;
  var ud = nodeUserData[nodeId];
  var label = opt ? opt.label : optId;
  appendLog('INFO', '用户处置矛盾文献：' + label, nodeId);
  appendHitlDecisionLog(NODE_REGISTRY[nodeId].name + ' 矛盾处置', label);
  var body = document.getElementById('nodeBody_' + nodeId);
  renderContradictionResult(body, nodeId, ud);
  updateNextBtnState();
  refreshCheckStatus(nodeId);
}

// ---- 大纲结果 ----
function renderOutlineResult(body, nodeId, ud) {
  var html = '<div class="outline-list">';
  ud.sections.forEach(function (sec, i) {
    html += '<div class="outline-item">' +
      '<div class="outline-num">' + sec.id + '</div>' +
      '<div class="outline-content">' +
      '<input class="outline-title-input" id="outlineTitle_' + nodeId + '_' + i + '" value="' + escHtml(sec.title) + '" onchange="updateOutlineTitle(\'' + nodeId + '\',' + i + ',this.value)" />' +
      '<div class="outline-points">' + escHtml(sec.points) + '</div>' +
      '</div></div>';
  });
  html += '</div>';
  html += '<div class="src-hint">' + escHtml(ud.hint) + '</div>';
  body.innerHTML = html;
}

function updateOutlineTitle(nodeId, i, val) {
  var ud = nodeUserData[nodeId];
  if (ud) ud.sections[i].title = val;
}

// ---- 简单文字节点结果 ----
function renderSimpleResult(body, nodeId, ud) {
  var html = '<div class="simple-node-result">' +
    '<div class="node-result-icon">' + (ud.icon || '✅') + '</div>' +
    '<p><strong>' + escHtml(ud.summary) + '</strong></p>' +
    '<p>' + escHtml(ud.details) + '</p>' +
    '</div>';
  body.innerHTML = html;
}

// ---- 引文追踪结果 ----
function renderCitationResult(body, nodeId, ud) {
  var html = '<div class="citation-result-wrap">';
  html += '<div class="citation-summary-header"><strong>' + escHtml(ud.summary) + '</strong><p>' + escHtml(ud.details) + '</p></div>';
  html += '<div class="citation-new-papers-label">新增示例记录（' + (ud.newPapers ? ud.newPapers.length : 0) + ' 条）</div>';
  html += '<div class="citation-paper-list">';
  (ud.newPapers || []).forEach(function (p) {
    var tagClass = p.chaseType === 'backward' ? 'chase-backward' : 'chase-forward';
    var tagLabel = p.chaseType === 'backward' ? '反向追踪' : '正向追踪';
    html += '<div class="citation-paper-card">' +
      '<div class="citation-paper-title">' + escHtml(p.title) + '</div>' +
      '<div class="citation-paper-meta">' + escHtml(p.authors) + ' · ' + p.year + '</div>' +
      '<span class="citation-chase-tag ' + tagClass + '">' + tagLabel + '</span>' +
      '</div>';
  });
  html += '</div>';
  html += '<div class="export-row">' +
    '<button class="export-btn" onclick="copyBibtex(\'' + nodeId + '\')">📋 导出 BibTeX</button>' +
    '</div>';
  html += '</div>';
  body.innerHTML = html;
}

function copyBibtex(nodeId) {
  var ud = nodeUserData[nodeId];
  if (!ud || !ud.bibtexMock) return;
  navigator.clipboard.writeText(ud.bibtexMock).then(function () {
    showToast('BibTeX 已复制到剪贴板');
  }).catch(function () {
    showToast('复制失败，请手动复制');
  });
}

// ---- Paper Modal ----
function getPaperDataFromSources(idxKey) {
  var idx = parseInt(idxKey.replace('s3_', ''));
  var s = MOCK_RESULT.sources[idx];
  if (!s) return null;
  return {
    title: s.title,
    meta: s.authors + ' · ' + s.journal + ' · ' + s.year,
    score: '相关性评分 ' + s.score + ' / 10',
    abstract: S3_ABSTRACTS[idx] || '暂无摘要信息。',
    doi: s.doi || null
  };
}

function showPaperModal(key) {
  var data = key.startsWith('s3_') ? getPaperDataFromSources(key) : PAPER_DATA[key];
  if (!data) return;
  var overlay = document.createElement('div');
  overlay.className = 'paper-modal-overlay';
  overlay.onclick = function (e) { if (e.target === overlay) closePaperModal(overlay); };
  var doiLink = data.doi ?
    '<div class="paper-modal-actions"><a class="paper-modal-link" href="' + data.doi + '" target="_blank" rel="noopener">🔗 查看原文（DOI）</a></div>' : '';
  overlay.innerHTML = '<div class="paper-modal">' +
    '<button class="paper-modal-close" onclick="closePaperModal(document.querySelector(\'.paper-modal-overlay\'))">✕</button>' +
    '<div class="paper-modal-title">' + data.title + '</div>' +
    '<div class="paper-modal-meta">' + data.meta + '</div>' +
    '<div class="paper-modal-score">📊 ' + data.score + '</div>' +
    '<div class="paper-modal-abstract">' + data.abstract + '</div>' +
    doiLink +
    '</div>';
  document.body.appendChild(overlay);
  document.addEventListener('keydown', function esc(e) {
    if (e.key === 'Escape') { closePaperModal(overlay); document.removeEventListener('keydown', esc); }
  });
}

function closePaperModal(overlay) {
  if (overlay && overlay.parentNode) overlay.remove();
}

// ---- 可复现过程清单 ----
function buildProcessManifest() {
  var contract = taskContract || createTaskContractSnapshot(researchTopic);
  var audit = getAuditTrailSnapshot();
  var hitlActions = ['screening-decision', 'screening-sort', 'contradiction-decision', 'degrade', 'human-draft'];
  var screening = nodeUserData['abstract-screen'];
  var exclusions = screening && screening.borderline
    ? screening.borderline.filter(function (paper) { return paper.decision === 'exclude'; }).map(function (paper) {
      return { id: paper.id, title: paper.title, decision: paper.decision };
    })
    : [];

  return {
    manifestVersion: 'asci-process-manifest-v1',
    generatedAt: new Date().toISOString(),
    demo: {
      version: DEMO_META.version,
      mode: DEMO_META.mode,
      realRetrieval: false,
      dataPackageId: DEMO_META.dataPackageId,
      boundary: DEMO_META.boundary
    },
    task: {
      requestedTopic: contract.requestedTopic,
      titleTopic: contract.titleTopic,
      topicMode: contract.topicMode,
      templateId: contract.templateId,
      pipeline: activePipeline.slice(),
      protocol: cloneData(contract.protocol),
      dataPackage: cloneData(contract.dataPackage)
    },
    execution: {
      nodes: activePipeline.map(function (nodeId) {
        var node = NODE_REGISTRY[nodeId];
        return {
          id: nodeId,
          name: node ? node.name : nodeId,
          status: outstandingCheck(nodeId) ? 'waiting' : doneSets.has(nodeId) ? 'done' : nodeState[nodeId] || 'pending',
          executed: doneSets.has(nodeId)
        };
      }),
      dynamicInsertions: cloneData(dynamicInsertions),
      hitlDecisions: audit.filter(function (event) { return hitlActions.indexOf(event.action) >= 0; }),
      exclusions: exclusions,
      contradictions: audit.filter(function (event) { return event.action === 'contradiction-decision'; }),
      rollbacks: audit.filter(function (event) { return event.action === 'rollback'; }),
      fallbacks: cloneData(fallbackHistory),
      reruns: cloneData(rerunHistory),
      humanEditing: {
        used: humanEdited,
        submitted: draftSubmitted,
        characterCount: draftSubmitted ? String(draftContent || '').length : 0
      },
      auditTrail: audit
    },
    metrics: {
      label: SIMULATED_PROCESS_METRICS.label,
      items: cloneData(SIMULATED_PROCESS_METRICS.items),
      values: confHistory.map(function (entry) {
        return { nodeId: entry.nodeId, value: entry.val };
      }),
      note: SIMULATED_PROCESS_METRICS.note
    },
    resultSummary: {
      title: MOCK_RESULT.title,
      findingCount: MOCK_RESULT.findings.length,
      sourceCount: activeSourceExamples().length,
      included: screeningTotal(screening),
      humanEdited: humanEdited
    },
    security: {
      contains: ['研究协议快照', '节点状态', '人工决策与降级路径', '结构化结果摘要'],
      excludes: ['原始论文全文与摘要', '生产凭证', '真实外部 API 响应', '论文真实性或科研正确率结论']
    }
  };
}

var processManifestDownloadAdapter = null;

function setProcessManifestDownloadAdapter(adapter) {
  processManifestDownloadAdapter = adapter || null;
}

function createDefaultProcessManifestDownloadAdapter() {
  return {
    createBlob: function (parts, options) { return new Blob(parts, options); },
    download: function (blob, filename) {
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 0);
    }
  };
}

function exportProcessManifest(btn, adapter) {
  var button = btn || document.getElementById('manifestExportBtn');
  var originalText = button ? button.textContent : '';
  if (button) {
    button.disabled = true;
    button.textContent = '生成中…';
  }

  try {
    var manifest = buildProcessManifest();
    var payload = JSON.stringify(manifest, null, 2);
    var downloader = adapter || processManifestDownloadAdapter || createDefaultProcessManifestDownloadAdapter();
    var blob = downloader.createBlob([payload], { type: 'application/json;charset=utf-8' });
    downloader.download(blob, 'asci-process-manifest.json');
    if (button) {
      button.disabled = false;
      button.textContent = '✓ 已导出';
      setTimeout(function () { button.textContent = originalText; }, 2000);
    }
    showToast('过程清单已安全导出');
    return { ok: true, manifest: manifest };
  } catch (error) {
    if (button) {
      button.disabled = false;
      button.textContent = originalText;
    }
    showToast('导出失败，请重试；过程状态已保留');
    return { ok: false, error: String(error && error.message ? error.message : error) };
  }
}

function renderProcessManifestSummary() {
  var summaryEl = document.getElementById('s3ManifestSummary');
  var factsEl = document.getElementById('s3ManifestFacts');
  if (!summaryEl || !factsEl) return;

  var manifest = buildProcessManifest();
  var nodes = manifest.execution.nodes;
  var completedCount = nodes.filter(function (node) { return node.executed; }).length;
  var fallbackLabel = manifest.execution.fallbacks.length
    ? manifest.execution.fallbacks.map(function (item) {
      return item.choice === 'retry' ? '调整参数重试' : item.choice === 'model' ? '切换备用模型' : '人工接管';
    }).join('、')
    : '无';

  summaryEl.textContent = manifest.task.protocol.name + ' · ' + manifest.demo.dataPackageId;
  factsEl.innerHTML = [
    '实际执行节点：' + completedCount + ' / ' + nodes.length + '（当前管线含 ' + nodes.length + ' 个）',
    '跳过：' + nodes.filter(function (n) { return n.status === 'skipped'; }).length + ' 步',
    screeningSummary(),
    '动态插入：' + manifest.execution.dynamicInsertions.length + ' 个',
    'HITL 决策：' + manifest.execution.hitlDecisions.length + ' 条',
    '排除项：' + manifest.execution.exclusions.length + ' 条',
    '矛盾处置：' + manifest.execution.contradictions.length + ' 条',
    '回退：' + manifest.execution.rollbacks.length + ' 次',
    '降级路径：' + fallbackLabel,
    '草稿处理：' + (humanEdited ? '人工修改后提交' : draftSubmitted ? '原样提交' : '未使用')
  ].map(function (fact) {
    return '<span class="s3-manifest-fact">' + escHtml(fact) + '</span>';
  }).join('');
}

// ---- Screen 3 渲染 ----
function renderScreen3() {
  var r = MOCK_RESULT;
  var sources = activeSourceExamples();
  var skipped = activePipeline.some(function (id) { return nodeState[id] === 'skipped'; });
  var resultHeading = document.getElementById('legacyResultHeading');
  if (resultHeading) resultHeading.textContent = skipped ? '降级演示结束 · 已跳过前置检查' : '任务完成 · 固定演示结果';
  var titleEl = document.getElementById('s3Title');
  if (titleEl) {
    titleEl.textContent = r.title;
    if (draftSubmitted) {
      var badge = document.createElement('span');
      badge.className = 'human-edited-badge';
      badge.textContent = humanEdited ? '✓ 草稿已由人工修改' : '草稿原样提交';
      titleEl.appendChild(badge);
    }
  }

  var s3Abstract = document.getElementById('s3Abstract');
  if (s3Abstract) s3Abstract.textContent = screeningSummary() + r.abstract;

  var fl = document.getElementById('s3Findings');
  if (fl) {
    fl.innerHTML = '';
    r.findings.forEach(function (f, i) {
      fl.innerHTML += '<li class="s3-finding"><span class="s3-finding-num">' + (i + 1) + '</span><span>' + f + '</span></li>';
    });
  }

  var tb = document.getElementById('s3TableBody');
  if (tb) {
    tb.innerHTML = '';
    sources.forEach(function (s) {
      var idx = r.sources.indexOf(s);
      tb.innerHTML += '<tr><td><span class="s3-paper-link" onclick="showPaperModal(\'s3_' + idx + '\')">' + s.title + '</span></td>' +
        '<td>' + s.authors + '</td><td>' + s.year + '</td><td>' + s.journal + '</td><td class="s3-score">' + s.score + '</td></tr>';
    });
    var footerEl = document.getElementById('s3TableFooter');
    if (footerEl) {
      footerEl.innerHTML = !sources.length ? '未完成筛选，暂无可复制的引用。' : '共展示 ' + sources.length + ' 条内置示例；相关性分数仅用于流程演示。' +
        '&nbsp;&nbsp;<button class="s3-export-btn" onclick="exportReferences(this)">📋 复制示例引用（BibTeX）</button>';
    }
  }

  var bars = SIMULATED_PROCESS_METRICS.items;
  var credWrap = document.getElementById('s3CredBars');
  if (credWrap) {
    credWrap.innerHTML = '';
    bars.forEach(function (b) {
      var pct = b.score / 10 * 100;
      credWrap.innerHTML += '<div class="cred-bar-item">' +
        '<div class="cred-bar-top"><span class="cred-bar-name">' + escHtml(b.name) + '</span><span class="cred-bar-score">' + b.score + ' / 10</span></div>' +
        '<div class="cred-bar-track"><div class="cred-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="cred-bar-note">' + escHtml(b.note) + '</div>' +
        '</div>';
    });
  }
  var credSummary = document.getElementById('s3CredSummary');
  if (credSummary) {
    credSummary.innerHTML = '<strong>' + escHtml(SIMULATED_PROCESS_METRICS.label) + '</strong> · ' +
      escHtml(SIMULATED_PROCESS_METRICS.note);
  }

  renderScreen3HitlSummary();
  renderProcessManifestSummary();
}

function renderScreen3HitlSummary() {
  var decisions = [];

  // 收集所有节点的 HITL 决策
  var screenNode = nodeUserData['abstract-screen'];
  if (screenNode && screenNode.borderline) {
    var decided = screenNode.borderline.filter(function (p) { return p.decision; });
    if (decided.length > 0) {
      var summary = decided.map(function (p) {
        return p.title.slice(0, 20) + '…→' + (p.decision === 'include' ? '纳入' : p.decision === 'maybe' ? '待定' : '排除');
      }).join('；');
      decisions.push({ step: '摘要筛选', text: '边界文献处置：' + summary });
    }
  }

  ['fulltext-read', 'contradiction-detect'].forEach(function (nid) {
    var ud = nodeUserData[nid];
    if (ud && ud.contradiction && ud.contradiction.decision) {
      var opt = ud.contradiction.options.find(function (o) { return o.id === ud.contradiction.decision; });
      var nodeName = NODE_REGISTRY[nid] ? NODE_REGISTRY[nid].name : nid;
      decisions.push({ step: nodeName, text: '矛盾处置：' + (opt ? opt.label : ud.contradiction.decision) });
    }
  });

  var kwNode = nodeUserData['keyword-extract'];
  if (kwNode && kwNode.keywords) {
    decisions.push({ step: '关键词提取', text: '最终检索词 ' + kwNode.keywords.length + ' 个' });
  }

  var existing = document.getElementById('s3HitlCard');
  if (existing) existing.remove();
  if (!decisions.length) return;

  var grid = document.querySelector('.s3-grid');
  if (!grid) return;

  var card = document.createElement('div');
  card.className = 's3-card s3-full';
  card.id = 's3HitlCard';
  var html = '<div class="s3-card-label">人工决策摘要</div><div class="s3-hitl-card">';
  decisions.forEach(function (d) {
    html += '<div class="s3-hitl-item"><span class="s3-hitl-step">' + escHtml(d.step) + '</span><span class="s3-hitl-decision">' + escHtml(d.text) + '</span></div>';
  });
  html += '</div>';
  card.innerHTML = html;
  grid.appendChild(card);
}

// ---- 接受结果 ----
function acceptResult() {
  showToast('✅ 演示结果已确认（仅当前页面）');
}

// ---- 导出参考文献 ----
function exportReferences(btn) {
  var bibtex = activeSourceExamples().map(function (s, i) {
    return '@article{ref' + (i + 1) + ',\n' +
      '  title={' + s.title + '},\n' +
      '  author={' + s.authors + '},\n' +
      '  journal={' + s.journal + '},\n' +
      '  year={' + s.year + '},\n' +
      '  doi={' + (s.doi || 'N/A') + '}\n}';
  }).join('\n\n');
  navigator.clipboard.writeText(bibtex).then(function () {
    var orig = btn.textContent;
    btn.textContent = '✓ 已复制！';
    setTimeout(function () { btn.textContent = orig; }, 2000);
  }).catch(function () {
    btn.textContent = '复制失败，请手动复制';
  });
}

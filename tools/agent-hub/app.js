(function exposeAgentHubApp(root, factory) {
  const app = factory(root);
  if (root) root.AgentHubApp = app;
  if (typeof module !== 'undefined' && module.exports) module.exports = app;
}(typeof globalThis !== 'undefined' ? globalThis : this, function buildAgentHubApp(root) {
  const doc = root && root.document;
  const state = {
    answers: {},
    preset: null,
    activeTab: 'decision-panel',
  };

  function byId(id) {
    return doc ? doc.getElementById(id) : null;
  }

  function make(tag, className, value) {
    const element = doc.createElement(tag);
    if (className) element.className = className;
    if (value !== undefined && value !== null) element.textContent = String(value);
    return element;
  }

  function clear(element) {
    if (!element) return;
    while (element.firstChild) element.removeChild(element.firstChild);
  }

  function append(parent, child) {
    if (parent && child) parent.appendChild(child);
    return child;
  }

  function addText(parent, tag, className, value) {
    return append(parent, make(tag, className, value));
  }

  function addList(parent, items, className) {
    const list = make('ul', className || '');
    for (const item of items || []) append(list, make('li', '', item));
    append(parent, list);
    return list;
  }

  function getNow() {
    return root.__AGENT_HUB_NOW || new Date();
  }

  function countAnswers() {
    return model.questions.filter((question) => state.answers[question.id]).length;
  }

  function renderQuestions() {
    const target = byId('question-list');
    clear(target);
    for (const question of model.questions) {
      const fieldset = make('fieldset', 'question-card');
      const legend = make('legend');
      append(legend, make('span', 'question-number', question.number));
      append(legend, make('span', '', question.prompt));
      append(fieldset, legend);
      const helper = make('p', 'question-help', question.helper);
      helper.id = 'help-' + question.id;
      fieldset.setAttribute('aria-describedby', helper.id);
      append(fieldset, helper);
      const options = make('div', 'option-list');
      for (const option of question.options) {
        const wrap = make('div', 'option-wrap');
        const input = make('input');
        input.type = 'radio';
        input.name = question.id;
        input.value = option.id;
        input.id = 'answer-' + question.id + '-' + option.id.replace(/[^a-zA-Z0-9-]/g, '-');
        input.checked = state.answers[question.id] === option.id;
        input.addEventListener('focus', function onFocus() {
          // Keep the full label clear of both sticky bars when tabbing backwards.
          if (input.matches(':focus-visible')) wrap.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        });
        input.addEventListener('change', function onChange() {
          state.answers[question.id] = option.id;
          renderDecision();
        });
        const label = make('label', 'option-label', option.label);
        label.htmlFor = input.id;
        append(wrap, input);
        append(wrap, label);
        append(options, wrap);
      }
      append(fieldset, options);
      append(target, fieldset);
    }
  }

  function renderPresets() {
    const target = byId('scene-presets');
    clear(target);
    const list = make('div', 'preset-list');
    for (const scene of model.scenes) {
      const button = make('button', 'preset-button info-choice', scene.shortLabel);
      button.type = 'button';
      button.id = 'preset-' + scene.id;
      button.setAttribute('aria-controls', 'decision-form decision-result');
      button.addEventListener('click', function onPreset() {
        applyScene(scene, true);
      });
      append(list, button);
    }
    append(target, list);
  }

  function renderMetricList(target, metrics) {
    clear(target);
    if (!metrics || !metrics.length) {
      append(target, make('p', '', '暂无可复核指标；先建立人工基线。'));
      return;
    }
    for (const metric of metrics) {
      const row = make('div', 'metric-row');
      const name = make('div');
      append(name, make('strong', '', metric.label));
      append(name, make('span', 'metric-kind', metric.kind));
      const definition = make('div');
      append(definition, make('span', '', metric.definition));
      const evidence = make('div');
      append(evidence, make('span', '', metric.unit || '未指定单位'));
      append(evidence, make('small', '', String(metric.source || '') +
        ' · 口径 ' + String(metric.definitionAsOf || '未注明') +
        ' · 测量 ' + String(metric.measuredAt || '未测量')));
      append(row, name);
      append(row, definition);
      append(row, evidence);
      append(target, row);
    }
  }

  function showResult() {
    byId('decision-mode').focus({ preventScroll: true });
    byId('decision-result').scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function focusQuestion(question) {
    const radios = byId('decision-form').elements.namedItem(question.id);
    const input = Array.from(radios).find((radio) => radio.checked) || radios[0];
    input.focus({ preventScroll: true });
    input.closest('fieldset').scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function renderIssues(result) {
    const conflicts = byId('decision-conflicts');
    const links = byId('review-questions');
    clear(conflicts);
    clear(links);
    byId('decision-issues').hidden = result.status !== 'needs-input';
    if (result.status !== 'needs-input') return;

    const missing = new Set(result.missingQuestions.map((item) => item.id));
    const disputed = new Set(result.contradictions.flatMap((item) => item.questions));
    for (const conflict of result.contradictions) addText(conflicts, 'p', '', conflict.label);
    for (const question of model.questions) {
      if (!missing.has(question.id) && !disputed.has(question.id)) continue;
      const action = !result.answers[question.id] ? '补答' : missing.has(question.id) ? '补充' : '核对';
      const button = make('button', 'review-question');
      button.type = 'button';
      addText(button, 'strong', '', action + ' ' + question.number);
      addText(button, 'span', '', question.prompt);
      button.addEventListener('click', () => focusQuestion(question));
      append(links, button);
    }
  }

  function renderAlternatives(items) {
    const target = byId('excluded-reasons');
    clear(target);
    const groups = new Map();
    for (const item of items) {
      if (!groups.has(item.reason)) groups.set(item.reason, []);
      groups.get(item.reason).push(item.label);
    }
    for (const [reason, labels] of groups) {
      const row = make('p');
      addText(row, 'strong', '', labels.join('、'));
      addText(row, 'span', '', reason);
      append(target, row);
    }
  }

  function renderPoints(id, items) {
    const target = byId(id);
    clear(target);
    addList(target, items);
  }

  function selectedLabel(questionId, answers) {
    const question = model.questions.find((item) => item.id === questionId);
    return question.options.find((item) => item.id === answers[questionId])?.label || '未答';
  }

  function renderDecision() {
    const answered = countAnswers();
    const total = model.questions.length;
    const jump = byId('decision-jump');
    byId('progress-text').textContent = answered + ' / ' + total + ' 已回答';
    byId('progress-bar').style.width = ((answered / total) * 100) + '%';
    const modified = state.preset && model.questions.some((q) => state.answers[q.id] !== state.preset.presetAnswers[q.id]);
    for (const scene of model.scenes) {
      const button = byId('preset-' + scene.id);
      if (scene === state.preset && !modified) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }

    const resultElement = byId('decision-result');
    byId('decision-empty').hidden = !!answered;
    resultElement.hidden = jump.hidden = !answered;
    if (!answered) {
      byId('progress-summary').textContent = '';
      return;
    }

    const result = engine.evaluateDecision(state.answers, { now: getNow() });
    const needsInput = result.status === 'needs-input';
    const mode = result.modeId === 'rag-assistant' ? result.recommendation.shortLabel + '（RAG）' : result.recommendation.label;
    const source = state.preset ? state.preset.shortLabel + '预设' + (modified ? '（已修改）' : '') : '自填六问';
    resultElement.classList.toggle('needs-input', needsInput);
    byId('progress-summary').textContent = needsInput
      ? (answered < total ? '还剩 ' + (total - answered) + ' 题' : '需核对')
      : mode;
    jump.textContent = needsInput ? '查看缺口' : '查看结果';
    byId('decision-mode').textContent = needsInput
      ? '请先进行人工方案评审'
      : '建议采用' + mode + (result.modeId === 'automation' ? '（不需要 Agent）' : '');
    byId('decision-status').textContent = source + ' · 评估日期 ' + result.evaluatedAt;
    byId('decision-summary').textContent = needsInput
      ? '自动建议已撤回。请先和业务责任人核对以下问题，确认后再修改答案。'
      : result.recommendation.description;
    renderIssues(result);
    const steps = byId('decision-steps');
    clear(steps);
    addText(steps, 'strong', '', result.normalPath[0]);
    steps.append(' → ' + result.normalPath.slice(1).join(' → '));
    byId('decision-risk').textContent = selectedLabel('risk', result.answers);
    byId('decision-evaluation').textContent = selectedLabel('evaluation', result.answers);
    const handoff = result.hitl.map((step) => {
      if (result.modeId !== 'single-agent-tools' || step !== '责任人批准或拒绝后继续') return step;
      const condition = result.controls.approval ? '' : '审批按需。若需审批，';
      return condition + '外部写入仅在责任人批准后执行，尚未批准或被拒绝时暂停该写入。';
    });
    renderPoints('decision-handoff', handoff);
    const reasons = result.hitRules.map((rule) => rule.explanation);
    renderPoints('rule-reasons', reasons.length ? reasons : ['当前答案未匹配到自动方案，先由业务责任人评审。']);
    renderAlternatives(result.excludedAlternatives);
    renderPoints('fallback-items', result.failureFallback);
    renderPoints('stop-items', result.stopConditions);

    const chips = byId('control-chips');
    clear(chips);
    for (const [key, label, off] of [
      ['preview', '预览', '按风险开启'],
      ['sampling', '人工抽检', '按需'],
      ['approval', '审批', '按需'],
      ['hitl', 'HITL', '按风险开启'],
      ['audit', '审计', '按风险开启'],
      ['stopConditions', '停止条件', '待定义'],
    ]) {
      const on = result.controls[key];
      const value = on ? (key === 'stopConditions' ? '已定义' : '开启') : off;
      addText(chips, 'span', 'control-chip' + (on ? ' is-on' : ''), label + '：' + value);
    }
    renderMetricList(byId('decision-metrics'), result.metrics);
  }

  function renderFrameworkFacts() {
    const target = byId('framework-facts');
    clear(target);
    for (const fact of model.frameworkFacts) {
      const freshness = engine.getFrameworkFreshness(fact, getNow());
      const card = make('article', 'framework-card');
      card.dataset.freshness = freshness.state;
      const top = make('div', 'card-top');
      const titleGroup = make('div');
      append(titleGroup, make('h3', '', fact.name));
      append(titleGroup, make('p', '', '资料状态：未核验'));
      append(top, titleGroup);
      const statusClass = freshness.state === 'unavailable' ? 'is-error' : 'is-caution';
      append(top, make('span', 'source-status info-badge ' + statusClass, freshness.label));
      append(card, top);
      append(card, make('p', '', fact.claim));
      const facts = make('div', 'card-facts');
      for (const item of [
        ['能力', fact.capabilities.join('、')],
        ['适用信号', fact.selectionSignal],
        ['限制', fact.caveat],
        ['档案整理日期', (freshness.archivedAt || '日期不可用') + ' · ' + freshness.label],
      ]) {
        const line = make('div', 'card-fact');
        append(line, make('strong', '', item[0]));
        append(line, make('span', '', item[1]));
        append(facts, line);
      }
      append(card, facts);
      const sourceLink = make('a', 'source-link', '查看候选官方 URL ↗');
      sourceLink.href = fact.source.url;
      sourceLink.target = '_blank';
      sourceLink.rel = 'noopener noreferrer';
      append(card, sourceLink);
      if (fact.secondarySource) {
        const secondaryLink = make('a', 'source-link', '查看补充候选 URL ↗');
        secondaryLink.href = fact.secondarySource.url;
        secondaryLink.target = '_blank';
        secondaryLink.rel = 'noopener noreferrer';
        append(card, secondaryLink);
      }
      append(target, card);
    }
  }

  const topologyNodes = {
    single: ['输入', '单 Agent', '工具', '预览 / 人工'],
    parallel: ['协调者', '分支 A', '分支 B', '聚合质控'],
    debate: ['候选', '反方', '证据互审', '人工裁决'],
    pipeline: ['状态', '节点 1', '检查点', '恢复 / 退出'],
  };

  function addDetailList(card, title, items) {
    const block = make('div', 'card-detail-list');
    const line = make('div');
    append(line, make('strong', '', title));
    addList(line, items);
    append(block, line);
    append(card, block);
  }

  function addDetailText(card, title, value) {
    const block = make('div', 'card-detail-list');
    const line = make('div');
    append(line, make('strong', '', title));
    append(line, make('span', '', value));
    append(block, line);
    append(card, block);
  }

  function renderArchitectures() {
    const target = byId('topology-grid');
    clear(target);
    for (const architecture of model.architectures) {
      const card = make('article', 'topology-card');
      const top = make('div', 'card-top');
      const titleGroup = make('div');
      append(titleGroup, make('h3', '', architecture.label));
      append(titleGroup, make('p', '', architecture.kicker));
      append(top, titleGroup);
      append(top, make('span', 'source-status', '架构卡'));
      append(card, top);
      const diagram = make('div', 'topology-diagram');
      for (const [index, node] of topologyNodes[architecture.topology].entries()) {
        if (index) append(diagram, make('span', 'topology-arrow', '→'));
        append(diagram, make('span', 'topology-node', node));
      }
      append(card, diagram);
      addDetailList(card, '适合', architecture.suitableWhen);
      addDetailList(card, '不适合', architecture.notSuitableWhen);
      addDetailText(card, '故障传播', architecture.failurePropagation);
      addDetailText(card, '重试边界', architecture.retryBoundary);
      addDetailText(card, '停止边界', architecture.stopBoundary);
      addDetailText(card, 'HITL', architecture.hitl);
      addDetailList(card, '最小可观测性', architecture.minimumObservability);
      addDetailText(card, '正常链路', architecture.path.join(' → '));
      const metricTitle = make('div', 'card-detail-list');
      const metricLine = make('div');
      append(metricLine, make('strong', '', '测量字段'));
      renderMetricList(metricLine, architecture.metrics);
      append(metricTitle, metricLine);
      append(card, metricTitle);
      append(target, card);
    }
  }

  function applyScene(scene, viewResult = false) {
    state.preset = scene;
    state.answers = engine.normalizeAnswers(scene.presetAnswers);
    renderQuestions();
    renderDecision();
    switchTab('decision-panel');
    if (viewResult) return showResult();
    byId('tab-decision').focus({ preventScroll: true });
    byId('decision-panel').scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function renderScenes() {
    const target = byId('scene-grid');
    clear(target);
    for (const scene of model.scenes) {
      const card = make('article', 'scene-card');
      const top = make('div', 'card-top');
      const titleGroup = make('div');
      append(titleGroup, make('h3', '', scene.label));
      append(titleGroup, make('p', '', '六问预设 · 可替换假设'));
      append(top, titleGroup);
      append(top, make('span', 'source-status', '业务场景'));
      append(card, top);
      append(card, make('p', '', scene.problem));
      addDetailList(card, '输入假设', scene.inputAssumptions);
      addDetailList(card, '人的责任', scene.humanResponsibility);
      addDetailText(card, '测量方式', scene.measurementMethod);
      addDetailList(card, '停止条件', scene.stopConditions);
      const metricTitle = make('div', 'card-detail-list');
      const metricLine = make('div');
      append(metricLine, make('strong', '', '指标与证据'));
      renderMetricList(metricLine, scene.metrics);
      append(metricTitle, metricLine);
      append(card, metricTitle);

      const links = make('div', 'related-links');
      for (const link of scene.relatedLinks || []) {
        const anchor = make('a', '', link.label + ' ↗');
        anchor.href = link.href;
        if (link.href.includes('service-agent')) anchor.id = 'scene-link-service-agent';
        if (link.href.includes('esop-extractor')) anchor.id = 'scene-link-esop';
        append(links, anchor);
      }
      if ((scene.relatedLinks || []).length) append(card, links);

      const action = make('div', 'scene-action');
      const button = make('button', '', '用此场景预填六问');
      button.type = 'button';
      button.id = 'scene-use-' + scene.id;
      button.addEventListener('click', function onUseScene() {
        applyScene(scene);
      });
      append(action, button);
      append(card, action);
      append(target, card);
    }
  }

  const judgmentKindLabels = {
    'design-principle': '设计原则',
    hypothesis: '待验证假设',
  };

  function renderJudgments() {
    const target = byId('judgment-grid');
    clear(target);
    for (const judgment of model.judgments) {
      const card = make('article', 'judgment-card');
      const top = make('div', 'card-top');
      const titleGroup = make('div');
      append(titleGroup, make('h3', '', judgment.title));
      append(top, titleGroup);
      append(top, make('span', 'judgment-kind', judgmentKindLabels[judgment.kind] || judgment.kind));
      append(card, top);
      append(card, make('p', 'statement', judgment.statement));
      addDetailText(card, '适用条件', judgment.appliesWhen);
      addDetailText(card, '判断规则', judgment.decisionRule);
      addDetailText(card, '证据', judgment.evidence.text + ' · ' + judgment.evidence.sourceIds.join('、'));
      addDetailText(card, '反例', judgment.counterexample);
      addDetailText(card, '下一条证据', judgment.newEvidenceNeeded);
      append(target, card);
    }
  }

  function switchTab(panelId) {
    const panels = Array.from(doc.querySelectorAll('[role="tabpanel"]'));
    const tabs = Array.from(doc.querySelectorAll('[role="tab"]'));
    for (const panel of panels) panel.hidden = panel.id !== panelId;
    for (const tab of tabs) {
      const selected = tab.getAttribute('aria-controls') === panelId;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
    }
    state.activeTab = panelId;
  }

  function bindTabs() {
    const tabs = Array.from(doc.querySelectorAll('[role="tab"]'));
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', function onTabClick() {
        switchTab(tab.getAttribute('aria-controls'));
      });
      tab.addEventListener('keydown', function onTabKeydown(event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          switchTab(tab.getAttribute('aria-controls'));
          return;
        }
        if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;
        else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
        else nextIndex = (index - 1 + tabs.length) % tabs.length;
        tabs[nextIndex].focus();
        switchTab(tabs[nextIndex].getAttribute('aria-controls'));
      });
    });
  }

  function showDataError() {
    const ready = byId('data-ready');
    const error = byId('data-error');
    if (ready) ready.hidden = true;
    if (error) error.hidden = false;
  }

  function init() {
    if (!doc) return;
    if (!root.AgentHubModel || !root.AgentHubEngine || !root.AgentHubEngine.evaluateDecision) {
      showDataError();
      return;
    }
    model = root.AgentHubModel;
    engine = root.AgentHubEngine;
    state.answers = engine.normalizeAnswers({});
    state.preset = null;
    byId('decision-jump').addEventListener('click', showResult);
    byId('review-answers').addEventListener('click', () => focusQuestion(model.questions[0]));
    renderQuestions();
    renderPresets();
    renderDecision();
    renderFrameworkFacts();
    renderArchitectures();
    renderScenes();
    renderJudgments();
    bindTabs();
    switchTab('decision-panel');
  }

  let model = root.AgentHubModel;
  let engine = root.AgentHubEngine;
  const api = { state, init, renderDecision, switchTab };
  if (doc) {
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
    else init();
  }
  return api;
}));

let isLoading = false;

// =============================================
//  股票代码映射（A股 → Yahoo Finance 格式）
// =============================================
const SYMBOL_MAP = {
  // 指数
  '上证':     '000001.SS', '上证指数': '000001.SS',
  '深证':     '399001.SZ', '深证成指': '399001.SZ',
  '创业板':   '399006.SZ', '创业板指': '399006.SZ',
  '中证500':  '000905.SS', '沪深300':  '000300.SS',
  // 个股
  '茅台':     '600519.SS', '贵州茅台': '600519.SS',
  '宁德时代': '300750.SZ',
  '比亚迪':   '002594.SZ',
  '招商银行': '600036.SS',
  '中国平安': '601318.SS',
  '腾讯':     '0700.HK',
};

// 只允许页面明确展示过的完整映射；未知六位代码不能根据首位猜测交易所。
const SYMBOL_CODE_ALLOWLIST = Object.freeze({
  '000001': '000001.SS',
  '399001': '399001.SZ',
  '399006': '399006.SZ',
  '000905': '000905.SS',
  '000300': '000300.SS',
  '600519': '600519.SS',
  '300750': '300750.SZ',
  '002594': '002594.SZ',
  '600036': '600036.SS',
  '601318': '601318.SS',
});
const ALLOWED_SYMBOLS = new Set(Object.values(SYMBOL_MAP));

function resolveAllowedSymbol(value) {
  const candidate = String(value || '').trim().toUpperCase();
  if (ALLOWED_SYMBOLS.has(candidate)) return candidate;
  if (/^\d{6}$/.test(candidate)) return SYMBOL_CODE_ALLOWLIST[candidate] || null;
  return null;
}

const STOCK_APP_VERSION = 'stock-assistant-v3.1';
const DATA_MODE_DEMO = 'demo';
const DATA_MODE_MARKET = 'market';
const DEMO_SNAPSHOT_TIME = '2026-08-28T07:00:00.000Z';
let currentDataMode = DATA_MODE_DEMO;
let domSequence = 0;
let runSequence = 0;
let privateSequence = 0;
let lastMarketQuery = '';
let sessionSequence = 0;

const YAHOO_PROXY_DEFINITIONS = Object.freeze([
  { name: 'corsproxy.io', make: function(u) { return `https://corsproxy.io/?${encodeURIComponent(u)}`; } },
  { name: 'allorigins.win', make: function(u) { return `https://api.allorigins.win/get?url=${encodeURIComponent(u)}`; } },
  { name: 'codetabs.com', make: function(u) { return `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`; } },
]);
const YAHOO_PROXY_NAMES = Object.freeze(YAHOO_PROXY_DEFINITIONS.map(function(proxy) { return proxy.name; }));

const DIAGNOSIS_RUN = { generation: 0, abortController: null };
const RAG_RUN = { generation: 0, abortController: null };
const AGENT_RUN = { generation: 0, abortController: null };
const CHAT_RUN = { generation: 0, abortController: null };

const DEMO_CLOSES = Object.freeze({
  '000001.SS': [3388.12, 3394.75, 3382.41, 3401.06, 3410.22],
  '000905.SS': [5210.4, 5242.8, 5221.6, 5260.1, 5288.7],
  '399001.SZ': [10822.1, 10848.3, 10790.5, 10876.8, 10902.4],
  '399006.SZ': [2210.4, 2226.8, 2218.2, 2240.1, 2254.3],
  '000300.SS': [3890.6, 3912.2, 3884.1, 3925.7, 3940.8],
  '600519.SS': [1478.2, 1491.4, 1485.6, 1502.8, 1496.3],
  '300750.SZ': [241.6, 244.2, 242.8, 246.1, 248.5],
  '002594.SZ': [278.4, 281.7, 280.2, 283.5, 286.1],
  '600036.SS': [39.1, 39.5, 39.3, 39.8, 40.2],
  '601318.SS': [48.7, 49.1, 48.9, 49.4, 49.8],
  '0700.HK': [382.4, 386.1, 384.8, 389.2, 391.5],
});
const DEMO_DATES = Object.freeze(['2026-08-24', '2026-08-25', '2026-08-26', '2026-08-27', '2026-08-28']);

const SOURCE_REGISTRY = Object.create(null);

function registerSource(sourceId, metadata) {
  if (!sourceId || SOURCE_REGISTRY[sourceId]) return;
  SOURCE_REGISTRY[sourceId] = Object.assign({ sourceId: sourceId }, metadata || {});
}

function getSourceRegistry() {
  return cloneData(SOURCE_REGISTRY);
}

Object.keys(DEMO_CLOSES).forEach(function(symbol) {
  const bareCode = symbol.split('.')[0];
  const metadata = { kind: 'market-snapshot', source: '演示快照', symbol: symbol, evidenceLevel: '固定演示快照' };
  registerSource('demo-price-' + symbol, metadata);
  registerSource('demo-price-' + bareCode, metadata);
  registerSource('yahoo-price-' + symbol, { kind: 'market-snapshot', source: 'Yahoo Finance', symbol: symbol, evidenceLevel: '用户主动联网响应' });
});

const RESEARCH_SESSION = {
  version: STOCK_APP_VERSION,
  sessionId: createSessionId(),
  runs: [],
};

const FEEDBACK_LOG = [];

function createSessionId() {
  const cryptoApi = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
  if (cryptoApi && typeof cryptoApi.randomUUID === 'function') return 'session-local-' + cryptoApi.randomUUID();
  sessionSequence += 1;
  return 'session-local-' + new Date().toISOString().replace(/[^0-9]/g, '') + '-' + sessionSequence;
}

function beginGeneration(state, buttonId, withAbort) {
  state.generation += 1;
  if (state.abortController) state.abortController.abort();
  state.abortController = withAbort && typeof AbortController !== 'undefined' ? new AbortController() : null;
  const button = typeof document !== 'undefined' && document.getElementById ? document.getElementById(buttonId) : null;
  if (button) button.disabled = true;
  return { token: state.generation, signal: state.abortController ? state.abortController.signal : undefined };
}

function isCurrentGeneration(state, token) {
  return state.generation === token;
}

function endGeneration(state, token, buttonId) {
  if (!isCurrentGeneration(state, token)) return;
  state.abortController = null;
  const button = typeof document !== 'undefined' && document.getElementById ? document.getElementById(buttonId) : null;
  if (button) button.disabled = false;
}

function invalidateGeneration(state, buttonId) {
  state.generation += 1;
  if (state.abortController) state.abortController.abort();
  state.abortController = null;
  const button = typeof document !== 'undefined' && document.getElementById ? document.getElementById(buttonId) : null;
  if (button) button.disabled = false;
}

function cancelActiveNetworkGenerations() {
  invalidateGeneration(CHAT_RUN, 'sendBtn');
  invalidateGeneration(DIAGNOSIS_RUN, 'runDiagnosisButton');
  invalidateGeneration(AGENT_RUN, 'runAgentButton');
  isLoading = false;
}

function yahooProxyDisclosure() {
  return YAHOO_PROXY_NAMES.join(' → ');
}

function nextDomId(prefix) {
  domSequence += 1;
  return prefix + '-' + String(domSequence).padStart(3, '0');
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function dataModeLabel(mode) {
  return mode === DATA_MODE_MARKET ? '联网行情' : '演示快照';
}

function sourceLabel(snapshot) {
  if (snapshot && snapshot.source === 'Yahoo Finance') return 'Yahoo Finance via ' + (snapshot.transport || 'unknown proxy');
  return '演示快照';
}

function attemptedTransportLabel(value) {
  const names = value && Array.isArray(value.attemptedTransports) ? value.attemptedTransports : [];
  return names.length ? names.map(function(name) { return 'Yahoo Finance via ' + name; }).join(' → ') : '未发起';
}

function candidateTransportLabel(value) {
  const names = value && Array.isArray(value.candidateTransports) ? value.candidateTransports : YAHOO_PROXY_NAMES;
  return names.join(' → ');
}

function recordResearchRun(input) {
  runSequence += 1;
  const sourceIds = Array.from(new Set(input.sourceIds || []))
    .filter(function(sourceId) { return Boolean(SOURCE_REGISTRY[sourceId]); });
  const run = {
    runId: 'run-' + String(runSequence).padStart(3, '0'),
    scenario: input.scenario || 'unspecified',
    dataMode: input.dataMode || currentDataMode,
    sourceIds: sourceIds,
    status: input.status || 'success',
    version: STOCK_APP_VERSION,
  };
  RESEARCH_SESSION.runs.push(run);
  renderResearchSession();
  return cloneData(run);
}

function updateResearchRun(runId, patch) {
  const run = RESEARCH_SESSION.runs.find(function(item) { return item.runId === runId; });
  if (run) Object.assign(run, patch || {});
  renderResearchSession();
  return run ? cloneData(run) : null;
}

function getResearchSession() {
  return cloneData(RESEARCH_SESSION);
}

function renderResearchSession() {
  const summary = typeof document !== 'undefined' && document.getElementById ? document.getElementById('sessionSummary') : null;
  if (!summary) return;
  const lastRun = RESEARCH_SESSION.runs[RESEARCH_SESSION.runs.length - 1];
  const lastText = lastRun ? ' · 最近 ' + lastRun.runId + ' ' + lastRun.scenario : '';
  summary.textContent = '研究会话 ' + RESEARCH_SESSION.sessionId + ' · ' + RESEARCH_SESSION.runs.length + ' 次运行 · 当前' + dataModeLabel(currentDataMode) + ' · 仅本页内存' + lastText;
}

function setDataMode(mode) {
  if (mode !== DATA_MODE_DEMO && mode !== DATA_MODE_MARKET) return currentDataMode;
  if (mode === DATA_MODE_DEMO && currentDataMode !== DATA_MODE_DEMO) cancelActiveNetworkGenerations();
  currentDataMode = mode;
  const rootDocument = typeof document !== 'undefined' ? document : null;
  if (rootDocument && typeof rootDocument.querySelectorAll === 'function') rootDocument.querySelectorAll('[data-mode-choice]').forEach(function(button) {
    const active = button.getAttribute('data-mode-choice') === mode;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  const status = rootDocument && rootDocument.getElementById ? rootDocument.getElementById('dataModeStatus') : null;
  if (status) status.textContent = mode === DATA_MODE_MARKET
    ? '已选择联网行情，提交查询后才请求 Yahoo；按 ' + yahooProxyDisclosure() + ' 尝试，失败不会替换为演示数据。'
    : '默认不发起行情数据请求，使用固定演示快照；私有资料流程仅在本页内存处理，不发起第三方请求。';
  renderResearchSession();
  return currentDataMode;
}

function getCurrentDataMode() {
  return currentDataMode;
}

// =============================================
//  UI Helpers
// =============================================
function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}
function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
}
function sendQuick(text) {
  document.getElementById('inputBox').value = text;
  handleSend();
}
function hideWelcome() {
  const w = document.getElementById('welcome');
  if (w) w.remove();
}
function scrollBottom() {
  const m = document.getElementById('messages');
  m.scrollTop = m.scrollHeight;
}
function appendUserMsg(text) {
  hideWelcome();
  const div = document.createElement('div');
  div.className = 'msg user';
  div.innerHTML = `<div class="msg-avatar">👤</div><div class="msg-body"><div class="msg-bubble">${escHtml(text)}</div></div>`;
  document.getElementById('messages').appendChild(div);
  scrollBottom();
}
function appendLoadingMsg(stepLabel) {
  const div = document.createElement('div');
  div.className = 'msg ai';
  div.innerHTML = `<div class="msg-avatar">🤖</div><div class="msg-body"><div class="msg-bubble loading"><span class="step-tag step1">${escHtml(stepLabel)}</span><br/>处理中…</div></div>`;
  document.getElementById('messages').appendChild(div);
  scrollBottom();
  return div;
}
function updateMsg(div, content) {
  div.querySelector('.msg-bubble').innerHTML = content;
  scrollBottom();
}
function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function escAttr(str) {
  return escHtml(str).replace(/'/g, '&#39;');
}
function escapeMultiline(text) {
  return escHtml(text).replace(/\n/g,'<br/>');
}

// =============================================
//  Main Flow
// =============================================
function shakeInput(el) {
  el.classList.add('input-shake');
  el.style.borderColor = 'var(--accent-red)';
  setTimeout(function() { el.classList.remove('input-shake'); el.style.borderColor = ''; }, 600);
}

async function handleSend() {
  if (isLoading) return;
  const box = document.getElementById('inputBox');
  const text = box.value.trim();
  if (!text) { shakeInput(box); return; }

  lastMarketQuery = text;
  const requestMode = currentDataMode;
  const generation = beginGeneration(CHAT_RUN, 'sendBtn', true);
  box.value = ''; box.style.height = 'auto';
  isLoading = true;
  appendUserMsg(text);

  const loadingDiv = appendLoadingMsg('Step 1 · 解析任务');
  let run = null;
  let dataLoading = null;
  let marketCompleted = false;

  try {
    const params = await parseIntent(text);
    if (!isCurrentGeneration(CHAT_RUN, generation.token)) return;
    if (params.unresolved) throw new Error('未识别股票代码：请使用股票名称或 6 位代码后重试');
    updateMsg(loadingDiv, `<span class="step-tag step1">Step 1 完成</span><br/>${escHtml(params.name || params.symbol)} · ${escHtml(params.range)} · ${escHtml(params.interval)}`);

    dataLoading = appendLoadingMsg('Step 2 · 获取行情数据');
    const snapshot = await fetchMarketData(params.symbol, params.range, params.interval, { mode: requestMode, signal: generation.signal });
    if (!isCurrentGeneration(CHAT_RUN, generation.token)) return;
    run = recordResearchRun({
      scenario: 'market-query',
      dataMode: requestMode,
      sourceIds: [sourceIdForSnapshot(snapshot, params.symbol)],
    });
    updateMsg(dataLoading, `<span class="step-tag step1">Step 2 完成</span><br/>${escHtml(sourceLabel(snapshot))} · ${snapshot.rows.length} 条记录 · 市场时间 ${escHtml(snapshot.marketAsOf)}`);
    marketCompleted = true;

    const summaryLoading = appendLoadingMsg('Step 3 · 本地规则摘要');
    const answer = await interpretData(text, params, snapshot);
    if (!isCurrentGeneration(CHAT_RUN, generation.token)) return;
    updateMsg(summaryLoading, buildAnswer(answer, snapshot, params, run));
  } catch (err) {
    if (!isCurrentGeneration(CHAT_RUN, generation.token)) return;
    if (run) updateResearchRun(run.runId, { status: 'failed' });
    else run = recordResearchRun({ scenario: 'market-query', dataMode: requestMode, sourceIds: [], status: 'failed' });
    if (dataLoading && !marketCompleted) updateMsg(dataLoading, `<span class="step-tag step1">Step 2 未完成</span><br/>${escHtml(err.message || err)}`);
    updateMsg(loadingDiv, buildMarketFailureState(err, requestMode, run));
  } finally {
    if (isCurrentGeneration(CHAT_RUN, generation.token)) {
      isLoading = false;
      endGeneration(CHAT_RUN, generation.token, 'sendBtn');
    }
  }
}

// =============================================
//  Step 1: 本地规则意图解析（保留 JSON 适配器契约）
// =============================================
async function parseIntent(userQuery) {
  const compactQuery = String(userQuery || '').replace(/\s+/g, '');
  if (/\d{1,2}月\d{1,2}[日号]|\d{4}[-/.]\d{1,2}[-/.]\d{1,2}/.test(compactQuery)) {
    throw new RangeError('暂不支持按指定日期查询，请改用“最近一个交易日”或“近三日”等区间。');
  }
  const daySpan = compactQuery.match(/(?:近|过去)([一二两三四五六七八九十百零]+)(?:个)?(?:交易)?[日天]/);
  if (daySpan && !/^[一两二三四五]$/.test(daySpan[1])) {
    throw new RangeError('请改查最近 1 至 5 个交易日，或选择有数据覆盖的月份区间。');
  }
  const symbolList = Object.entries(SYMBOL_MAP).map(([k,v])=>`${k}=${v}`).join(',');
  const systemPrompt = `解析A股/港股查询意图，只返回JSON，无其他文字。
字段：symbol(Yahoo格式股票代码),range(数据范围:1d/5d/1mo/3mo/6mo/1y),interval(粒度:1d/1wk/1mo)
代码映射：${symbolList}
若用户提到的股票不在映射表，symbol必须为null并将unresolved设为true，不要猜测代码
"今日/最近交易日/最近一个交易日"→range=1d,interval=1d；"近5日/一周"→range=5d,interval=1d；"近3日"→range=3d,interval=1d；"近一月"→range=1mo,interval=1d
示例：{"symbol":"600519.SS","range":"5d","interval":"1d"}`;

  const resp = await callLLM(systemPrompt, userQuery);
  try {
    const cleaned = resp.replace(/```json?\s*/gi,'').replace(/```/g,'').trim();
    const parsed = JSON.parse(cleaned);
    const symbol = resolveAllowedSymbol(parsed.symbol);
    return {
      symbol: symbol,
      name: parsed.name || String(userQuery || '').trim(),
      range: parsed.range || '5d',
      interval: parsed.interval || '1d',
      unresolved: Boolean(parsed.unresolved || !symbol),
    };
  } catch {
    throw new Error('意图解析失败：' + resp.slice(0, 150));
  }
}

// =============================================
//  Yahoo Finance 数据获取（通过用户可见的公开代理处理 CORS）
// =============================================
function toFiniteNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function toIso(value) {
  if (typeof value === 'string') return new Date(value).toISOString();
  if (typeof value === 'number') return new Date(value).toISOString();
  return new Date().toISOString();
}

function buildRowsFromCloses(closes) {
  return closes.map(function(close, index) {
    const previous = closes[index - 1];
    return {
      date: DEMO_DATES[index] || DEMO_DATES[DEMO_DATES.length - 1],
      open: Number((close - 2.4).toFixed(2)),
      high: Number((close + 3.6).toFixed(2)),
      low: Number((close - 4.1).toFixed(2)),
      close: Number(close),
      volume: 1000000 + index * 180000,
      changePct: previous ? Number(((close - previous) / previous * 100).toFixed(2)) : null,
    };
  });
}

function getDemoMarketSnapshot(symbol, range = '5d', interval = '1d') {
  const closes = DEMO_CLOSES[symbol];
  if (!closes) throw new Error('演示快照没有该标的：请确认股票代码后重试');
  const days = /^([1-5])d$/.exec(range);
  if (!days || interval !== '1d') throw new Error('固定样本仅覆盖 8 月 24 至 28 日的日线，请改查最近 1 至 5 个交易日。');
  return {
    kind: 'market-snapshot',
    source: '演示快照',
    transport: 'local',
    marketAsOf: DEMO_SNAPSHOT_TIME,
    fetchedAt: DEMO_SNAPSHOT_TIME,
    rows: buildRowsFromCloses(closes).slice(-Number(days[1])),
  };
}

function createTimeoutSignal(timeoutMs, externalSignal) {
  if (typeof AbortController === 'undefined' || !timeoutMs) return { signal: undefined, cleanup: function() {} };
  const controller = new AbortController();
  const timer = setTimeout(function() { controller.abort(); }, timeoutMs);
  let onExternalAbort = null;
  if (externalSignal) {
    onExternalAbort = function() { controller.abort(); };
    if (externalSignal.aborted) onExternalAbort();
    else if (typeof externalSignal.addEventListener === 'function') externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }
  return {
    signal: controller.signal,
    cleanup: function() {
      clearTimeout(timer);
      if (externalSignal && onExternalAbort && typeof externalSignal.removeEventListener === 'function') externalSignal.removeEventListener('abort', onExternalAbort);
    },
  };
}

function parseChartPayload(text) {
  const outer = JSON.parse(text);
  const payload = outer && outer.contents ? JSON.parse(outer.contents) : outer;
  if (!payload || !payload.chart) throw new Error('响应缺少 chart 数据');
  return payload;
}

function rowsFromChartResult(result) {
  const timestamps = result.timestamp || [];
  const quote = result.indicators && result.indicators.quote && result.indicators.quote[0] || {};
  const rowsByDate = new Map();
  timestamps.forEach(function(timestamp, index) {
    const close = toFiniteNumber(quote.close && quote.close[index]);
    if (close === null) return;
    const date = new Date(timestamp * 1000).toISOString().slice(0, 10);
    rowsByDate.set(date, {
      date: date,
      open: toFiniteNumber(quote.open && quote.open[index]),
      high: toFiniteNumber(quote.high && quote.high[index]),
      low: toFiniteNumber(quote.low && quote.low[index]),
      close: close,
      volume: toFiniteNumber(quote.volume && quote.volume[index]),
      changePct: null,
    });
  });
  const rows = Array.from(rowsByDate.values());
  return rows.map(function(row, index) {
    const previous = rows[index - 1];
    return Object.assign({}, row, {
      changePct: previous ? Number(((row.close - previous.close) / previous.close * 100).toFixed(2)) : null,
    });
  });
}

async function fetchYahoo(symbol, range, interval, options) {
  if (!symbol) throw new Error('未识别股票代码，未发起联网请求');
  const opts = options || {};
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=${interval}&includePrePost=false`;
  const fetchImpl = opts.fetchImpl || fetch;
  let lastErr = '未知网络错误';
  const attemptedTransports = [];
  const candidateTransports = Array.from(YAHOO_PROXY_NAMES);
  function transportError(message) {
    const error = new Error(message);
    error.attemptedTransports = attemptedTransports.slice();
    error.candidateTransports = candidateTransports.slice();
    return error;
  }
  if (opts.signal && opts.signal.aborted) throw transportError('请求已取消');
  for (const proxy of YAHOO_PROXY_DEFINITIONS) {
    attemptedTransports.push(proxy.name);
    const timer = createTimeoutSignal(opts.timeoutMs || 8000, opts.signal);
    try {
      if (opts.signal && opts.signal.aborted) throw transportError('请求已取消');
      const response = await fetchImpl(proxy.make(url), { signal: timer.signal });
      if (!response.ok) {
        lastErr = 'HTTP ' + response.status;
        continue;
      }
      let payload;
      try {
        payload = parseChartPayload(await response.text());
      } catch (error) {
        lastErr = error.message === '响应缺少 chart 数据' ? error.message : '响应解析失败';
        continue;
      }
      const result = payload.chart.result && payload.chart.result[0];
      if (!result) throw new Error(payload.chart.error && payload.chart.error.description || '未找到该股票数据');
      const rows = rowsFromChartResult(result);
      const marketTimestamp = result.meta && result.meta.regularMarketTime || (result.timestamp && result.timestamp[result.timestamp.length - 1]);
      if (!rows.length) throw new Error('行情响应没有可用收盘价');
      return {
        kind: 'market-snapshot',
        source: 'Yahoo Finance',
        transport: proxy.name,
        attemptedTransports: attemptedTransports.slice(),
        candidateTransports: candidateTransports.slice(),
        marketAsOf: marketTimestamp ? toIso(marketTimestamp * 1000) : 'unknown',
        fetchedAt: toIso(opts.now),
        rows: rows,
      };
    } catch (error) {
      if (opts.signal && opts.signal.aborted) throw transportError('请求已取消');
      if (timer.signal && timer.signal.aborted) {
        lastErr = '请求超时';
        break;
      }
      lastErr = error && error.message ? error.message : String(error);
    } finally {
      timer.cleanup();
    }
  }
  throw transportError('数据请求失败：' + lastErr);
}

async function fetchMarketData(symbol, range, interval, options) {
  const opts = options || {};
  const mode = opts.mode || currentDataMode;
  if (mode === DATA_MODE_DEMO) return getDemoMarketSnapshot(symbol, range, interval);
  if (mode === DATA_MODE_MARKET) {
    if (/^[234]d$/.test(range)) {
      const snapshot = await fetchYahoo(symbol, '5d', interval, opts);
      return { ...snapshot, rows: snapshot.rows.slice(-parseInt(range, 10)) };
    }
    return fetchYahoo(symbol, range, interval, opts);
  }
  throw new Error('未知数据模式：' + mode);
}

function sourceIdForSnapshot(snapshot, symbol) {
  const sourceId = snapshot && snapshot.source === 'Yahoo Finance' ? 'yahoo-price-' + symbol : 'demo-price-' + symbol;
  if (!SOURCE_REGISTRY[sourceId]) {
    registerSource(sourceId, {
      kind: 'market-snapshot',
      source: snapshot && snapshot.source || '演示快照',
      symbol: symbol,
      transport: snapshot && snapshot.transport || 'local',
      evidenceLevel: snapshot && snapshot.source === 'Yahoo Finance' ? '用户主动联网响应' : '固定演示快照',
    });
  }
  return sourceId;
}

function buildMarketFailureState(error, mode, run, retryAction) {
  const message = escHtml(String(error && error.message || error));
  const modeText = mode === DATA_MODE_MARKET ? '联网行情' : '演示快照';
  const sourceText = mode === DATA_MODE_MARKET ? attemptedTransportLabel(error) : '演示快照';
  const candidateText = mode === DATA_MODE_MARKET ? candidateTransportLabel(error) : '未发起';
  return '<div class="market-error-state">'
    + '<strong>行情未完成</strong>'
    + '<span>' + message + '</span>'
    + '<span class="state-note">已尝试：' + escHtml(sourceText) + '</span>'
    + '<span class="state-note">候选顺序：' + escHtml(candidateText) + '</span>'
    + '<span class="state-note">当前模式：' + modeText + '。失败结果不会静默替换为另一种数据。</span>'
    + (run ? '<span class="state-note">运行：' + escHtml(run.runId) + ' · 状态：' + escHtml(run.status) + '</span>' : '')
    + '<div class="state-actions">'
    + '<button class="inline-action" type="button" onclick="' + escAttr(retryAction || 'retryLastQuery()') + '">重试</button>'
    + '<button class="inline-action" type="button" onclick="setDataMode(\'demo\')">改用演示快照</button>'
    + '</div></div>';
}

function retryLastQuery() {
  const box = document.getElementById('inputBox');
  if (!box || !lastMarketQuery) return;
  box.value = lastMarketQuery;
  return handleSend();
}

function retryDiagnosis() {
  const input = document.getElementById('diagInput');
  if (!input || !input.value.trim()) return;
  return runDiagnosis();
}

// =============================================
//  Step 2: 本地规则数据解读
// =============================================
async function interpretData(userQuery, params, data) {
  const rows = Array.isArray(data) ? data : data && data.rows || [];
  if (!rows.length) return '没有可用行情记录，无法生成摘要。';
  const first = rows[0];
  const last = rows[rows.length - 1];
  if (rows.length === 1) {
    return last.date + ' 收盘 ' + last.close + (Number.isFinite(last.changePct)
      ? '，较前一交易日变化 ' + last.changePct + '%。'
      : '。缺少前收盘价，不计算涨跌。');
  }
  const change = first.close ? ((last.close - first.close) / first.close * 100).toFixed(2) : '0.00';
  const direction = Number(change) > 0 ? '上行' : Number(change) < 0 ? '下行' : '基本持平';
  return '本地规则摘要：' + params.symbol + ' 在 ' + rows.length + ' 条记录中' + direction + '，区间变化 ' + change + '%。这是对输入数据的机械汇总，不是模型结论，也不提供买卖建议。';
}

// =============================================
//  构建输出
// =============================================
function buildAnswer(answer, rawData, params, run) {
  const safeAnswer = escapeMultiline(answer);
  const snapshot = Array.isArray(rawData) ? null : rawData;
  const rows = Array.isArray(rawData) ? rawData : rawData && rawData.rows || [];
  let html = `<span class="step-tag step2">本地规则摘要</span><br/>${safeAnswer}`;

  if (snapshot) {
    html += '<div class="market-provenance">'
      + '<span class="source-badge">' + escHtml(sourceLabel(snapshot)) + '</span>'
      + '<span>传输：' + escHtml(snapshot.transport) + '</span>'
      + '<span>已尝试：' + escHtml(attemptedTransportLabel(snapshot)) + '</span>'
      + '<span>市场时间：' + escHtml(snapshot.marketAsOf) + '</span>'
      + '<span>抓取时间：' + escHtml(snapshot.fetchedAt) + '</span>'
      + (run ? '<span>运行：' + escHtml(run.runId) + '</span>' : '')
      + '</div>';
  }

  if (rows.length > 0) {
    const collapseId = nextDomId('data');
    const headers = Object.keys(rows[0]);
    html += `
      <div class="data-collapse" id="${collapseId}">
        <div class="data-collapse-header" onclick="toggleCollapse('${collapseId}')" role="button" tabindex="0">
          <span>📋 原始行情（${rows.length} 条）</span>
          <span class="data-collapse-arrow">▼</span>
        </div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr>${headers.map(h=>`<th>${escHtml(h)}</th>`).join('')}</tr></thead>
            <tbody>${rows.slice(0, 50).map(row=>`<tr>${headers.map(h=>`<td>${escHtml(formatRowValue(row[h]))}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
      </div>`;
  }
  if (params) html += buildPromptCard(params);
  return html;
}

function formatRowValue(value) {
  if (value === null || typeof value === 'undefined') return '-';
  if (typeof value === 'number') return value.toFixed(2);
  return String(value);
}

function toggleCollapse(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('open');
  const body = el.querySelector('.prompt-card-body, .data-table-wrap');
  const arrow = el.querySelector('.prompt-card-arrow, .data-collapse-arrow');
  if (body) {
    const isData = body.classList.contains('data-table-wrap');
    const isOpen = el.classList.contains('open');
    body.style.display = isOpen ? (isData ? 'block' : 'flex') : 'none';
    if (arrow) arrow.style.transform = isOpen ? 'rotate(180deg)' : '';
  }
}

function buildPromptCard(params) {
  const id = nextDomId('prompt');
  return '<div class="prompt-card" id="' + id + '">' +
    '<div class="prompt-card-header" onclick="toggleCollapse(\'' + id + '\')">' +
      '<span>🔧 Prompt 设计说明</span>' +
      '<span class="prompt-card-arrow">▼</span>' +
    '</div>' +
    '<div class="prompt-card-body" style="display:none;">' +
      '<div class="prompt-section">' +
        '<div class="prompt-label">Step 1 · 意图识别规则</div>' +
        '<div class="prompt-content">使用固定映射与 JSON 字段约束（symbol/range/interval）；无法识别时保留 unresolved，不猜测代码。</div>' +
      '</div>' +
      '<div class="prompt-section">' +
        '<div class="prompt-label">未来接入边界</div>' +
        '<div class="prompt-content">若未来接入服务端模型，应另行评估响应速度、成本、安全边界和离线回归；本页当前不调用模型。</div>' +
      '</div>' +
      '<div class="prompt-section">' +
        '<div class="prompt-label">解析结果</div>' +
        '<div class="prompt-content">symbol: <b>' + escHtml(params.symbol) + '</b> · range: <b>' + escHtml(params.range) + '</b> · interval: <b>' + escHtml(params.interval) + '</b></div>' +
      '</div>' +
      '<div class="prompt-section">' +
        '<div class="prompt-label">Step 3 · 摘要规则</div>' +
        '<div class="prompt-content">本地规则只计算区间方向与变化百分比，不生成预测，不替代人工研究。</div>' +
      '</div>' +
    '</div>' +
  '</div>';
}

// =============================================
//  Static demo response
// =============================================
function inferMockIntent(userContent) {
  const query = String(userContent || '');
  const matchedName = Object.keys(SYMBOL_MAP)
    .sort(function(a, b) { return b.length - a.length; })
    .find(function(name) { return query.includes(name); });
  const explicitCode = query.match(/\b(\d{6})\b/);
  const hongKongCode = query.match(/\b(\d{4,5})(?:\.HK|港股)\b/i);
  let symbol = matchedName ? SYMBOL_MAP[matchedName] : null;
  if (explicitCode) symbol = resolveAllowedSymbol(explicitCode[1]);
  if (hongKongCode) symbol = resolveAllowedSymbol(hongKongCode[1].padStart(4, '0') + '.HK');

  let range = '5d';
  const dayWords = {一:1, 两:2, 二:2, 三:3, 四:4, 五:5};
  const requestedDays = query.replace(/\s+/g, '').match(/(?:最近|近|过去)?(\d+|[一两二三四五])(?:个)?(?:交易)?[日天]/);
  if (requestedDays) range = (dayWords[requestedDays[1]] || requestedDays[1]) + 'd';
  else if (/今日|今天|最近交易日/.test(query)) range = '1d';
  else if (/一(?:个)?月|1个月/.test(query)) range = '1mo';
  else if (/近?三月|近?3个月/.test(query)) range = '3mo';
  else if (/半年|近?6个月/.test(query)) range = '6mo';
  else if (/一年|近?1年/.test(query)) range = '1y';

  let interval = '1d';
  if (/周线|每周/.test(query)) interval = '1wk';
  else if (/月线|每月/.test(query)) interval = '1mo';
  return {
    symbol: symbol,
    name: matchedName || query.trim(),
    range: range,
    interval: interval,
    unresolved: !symbol,
  };
}

function mockModelResponse(systemPrompt, userContent) {
  if (systemPrompt.includes('解析A股/港股查询意图')) {
    return JSON.stringify(inferMockIntent(userContent));
  }
  if (systemPrompt.includes('诊断结果')) {
    return JSON.stringify({
      summary: '静态演示只汇总已提供的行情、基本面和情绪样本，不替代人工核查。',
      evidenceCompleteness: 2,
      pendingChecks: ['财务期别与来源需核对', '适当性与风险承受能力未评估'],
    });
  }
  if (systemPrompt.includes('严格JSON数组')) {
    const ids = Array.from(String(userContent).matchAll(/^\[(\d+)\]/gm), function(match) { return Number(match[1]); });
    return JSON.stringify(ids.map(function(id, index) {
      return { id: id, score: Math.max(0.5, 0.95 - index * 0.05), reason: '演示相关性' };
    }));
  }
  if (systemPrompt.includes('以JSON格式输出think和plan两段')) {
    return JSON.stringify({
      think: '静态演示先识别问题对象，再按问题选择可用证据工具。',
      plan: '1. 识别对象\n2. 执行选定工具\n3. 标记证据来源\n4. 汇总待核查项'
    });
  }
  return '演示模式：本页未调用外部模型，也不会携带或暴露服务端密钥。请结合页面中的行情、模拟资料和引用状态理解产品链路。';
}

async function callLLM(systemPrompt, userContent) {
  if (typeof STATIC_RUNTIME_MODE !== 'undefined' && STATIC_RUNTIME_MODE !== 'mock') {
    throw new Error('当前静态页面仅支持 mock 运行模式');
  }
  return mockModelResponse(String(systemPrompt || ''), String(userContent || ''));
}

function switchTab(name) {
  document.querySelectorAll('.tab-panel').forEach(function(p) { p.classList.remove('active'); });
  document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
  document.getElementById('tab-' + name).classList.add('active');
  document.querySelector('[data-tab="' + name + '"]').classList.add('active');
  if (name === 'radar') initRadar();
}

// Tab 2: 固定演示证据
const FUNDAMENTAL_MOCK = {
  '600519.SS': { pe: '未核验', pb: '未核验', marketCap: '未核验', roe: '未核验', grossMargin: '未核验' },
  '300750.SZ': { pe: '未核验', pb: '未核验', marketCap: '未核验', roe: '未核验', grossMargin: '未核验' },
  '002594.SZ': { pe: '未核验', pb: '未核验', marketCap: '未核验', roe: '未核验', grossMargin: '未核验' },
  '600036.SS': { pe: '未核验', pb: '未核验', marketCap: '未核验', roe: '未核验', grossMargin: '未核验' },
  '601318.SS': { pe: '未核验', pb: '未核验', marketCap: '未核验', roe: '未核验', grossMargin: '未核验' },
};
const SENTIMENT_MOCK = {
  '600519.SS': { score: null, label: '未核验演示夹具', news: ['示例主题：需求变化（未核验）', '示例主题：行业景气（未核验）', '示例主题：资金关注（未核验）'], trend: 'unknown' },
  '300750.SZ': { score: null, label: '未核验演示夹具', news: ['示例主题：出货变化（未核验）', '示例主题：海外布局（未核验）', '示例主题：原材料波动（未核验）'], trend: 'unknown' },
  '002594.SZ': { score: null, label: '未核验演示夹具', news: ['示例主题：销量变化（未核验）', '示例主题：产能布局（未核验）', '示例主题：行业竞争（未核验）'], trend: 'unknown' },
};
const DEFAULT_MOCK = { pe: '--', pb: '--', marketCap: '--', roe: '--', grossMargin: '--' };
const DEFAULT_SENTIMENT = { score: null, label: '暂无数据', news: [], trend: 'unknown' };

Object.keys(FUNDAMENTAL_MOCK).forEach(function(symbol) {
  registerSource('fundamental-demo-' + symbol, {
    kind: 'fundamental-snapshot',
    source: '未核验演示夹具',
    symbol: symbol,
    evidenceLevel: '未核验演示夹具',
  });
});
Object.keys(SENTIMENT_MOCK).forEach(function(symbol) {
  registerSource('sentiment-demo-' + symbol, {
    kind: 'sentiment-snapshot',
    source: '未核验演示夹具',
    symbol: symbol,
    evidenceLevel: '未核验演示夹具',
  });
});

function missingEvidence(kind, symbol) {
  return {
    kind: 'missing-evidence',
    status: 'missing',
    sourceIds: [],
    data: null,
    reason: '未提供该标的的固定' + kind + '夹具：' + symbol,
  };
}

function availableEvidence(kind, symbol, data, sourceId) {
  return {
    kind: kind + '-evidence',
    status: 'available',
    sourceIds: [sourceId],
    data: cloneData(data),
    evidenceLevel: '未核验演示夹具',
    symbol: symbol,
  };
}

function getFundamentalEvidence(symbol) {
  if (!Object.prototype.hasOwnProperty.call(FUNDAMENTAL_MOCK, symbol)) return missingEvidence('基本面', symbol);
  return availableEvidence('fundamental', symbol, FUNDAMENTAL_MOCK[symbol], 'fundamental-demo-' + symbol);
}

function getSentimentEvidence(symbol) {
  if (!Object.prototype.hasOwnProperty.call(SENTIMENT_MOCK, symbol)) return missingEvidence('情绪', symbol);
  return availableEvidence('sentiment', symbol, SENTIMENT_MOCK[symbol], 'sentiment-demo-' + symbol);
}

async function runDiagnosis() {
  const name = document.getElementById('diagInput').value.trim();
  if (!name) { shakeInput(document.getElementById('diagInput')); return; }
  const generation = beginGeneration(DIAGNOSIS_RUN, 'runDiagnosisButton', true);
  const requestMode = currentDataMode;
  const content = document.getElementById('diagContent');
  content.innerHTML = '<div class="diag-loading">⏳ 正在整理证据…</div>';
  try {
    const params = await parseIntent(name);
    if (!isCurrentGeneration(DIAGNOSIS_RUN, generation.token)) return;
    if (params.unresolved) throw new Error('未识别股票代码：请使用股票名称或 6 位代码后重试');
    const symbol = params.symbol;
    const snapshot = await fetchMarketData(symbol, params.range, params.interval, { mode: requestMode, signal: generation.signal });
    if (!isCurrentGeneration(DIAGNOSIS_RUN, generation.token)) return;
    const latest = snapshot.rows[snapshot.rows.length - 1];
    const first = snapshot.rows[0];
    let pctChange = null;
    if (snapshot.rows.length === 1 && Number.isFinite(latest.changePct)) {
      pctChange = latest.changePct.toFixed(2);
    } else if (snapshot.rows.length > 1 && first.close) {
      pctChange = ((latest.close - first.close) / first.close * 100).toFixed(2);
    }
    const fundamentalEvidence = getFundamentalEvidence(symbol);
    const sentimentEvidence = getSentimentEvidence(symbol);
    const fundamental = fundamentalEvidence.data || DEFAULT_MOCK;
    const sentiment = sentimentEvidence.data || DEFAULT_SENTIMENT;
    const diagResult = getDiagnosisResult(name, symbol, snapshot, fundamental, sentiment);
    if (!isCurrentGeneration(DIAGNOSIS_RUN, generation.token)) return;
    const sourceIds = [sourceIdForSnapshot(snapshot, symbol)]
      .concat(fundamentalEvidence.sourceIds, sentimentEvidence.sourceIds);
    const hasMissingEvidence = fundamentalEvidence.status === 'missing' || sentimentEvidence.status === 'missing';
    const run = recordResearchRun({
      scenario: 'evidence-check',
      dataMode: requestMode,
      sourceIds: sourceIds,
      status: hasMissingEvidence ? 'partial' : 'success',
    });
    content.innerHTML = buildDiagCard(name, symbol, snapshot, pctChange, fundamental, sentiment, diagResult, run);
  } catch(err) {
    if (!isCurrentGeneration(DIAGNOSIS_RUN, generation.token)) return;
    const run = recordResearchRun({ scenario: 'evidence-check', dataMode: requestMode, sourceIds: [], status: 'failed' });
    content.innerHTML = '<div class="diag-error">' + buildMarketFailureState(err, requestMode, run, 'retryDiagnosis()') + '</div>';
  } finally {
    endGeneration(DIAGNOSIS_RUN, generation.token, 'runDiagnosisButton');
  }
}

function getDiagnosisResult(name, symbol, snapshot, fundamental, sentiment) {
  const buckets = [
    snapshot.rows.length ? '行情记录' : null,
    fundamental === DEFAULT_MOCK ? null : '基本面演示样本',
    sentiment === DEFAULT_SENTIMENT ? null : '情绪演示样本',
  ].filter(Boolean);
  const missingChecks = [];
  if (fundamental === DEFAULT_MOCK) missingChecks.push('基本面固定演示夹具缺失，未创建来源编号');
  if (sentiment === DEFAULT_SENTIMENT) missingChecks.push('情绪固定演示夹具缺失，未创建来源编号');
  return {
    summary: name + ' 的本页结果只展示可追溯证据和缺口，不输出买入、持有或回避判断。',
    evidenceCompleteness: buckets.length + '/3',
    evidenceBuckets: buckets,
    pendingChecks: missingChecks.concat([
      '财务数据期别、口径和原始来源待核对',
      '演示情绪样本不代表实时舆情',
      '未进行适当性、风险承受能力或交易授权评估',
    ]),
  };
}

// Tab 3: RAG Mock 数据库

// RAG 升级1: 金融同义词词典（对应简历：系统级金融同义词对齐机制）
const FINANCE_SYNONYMS = {
  '茅台': ['贵州茅台', '600519', 'MOUTAI', '白酒龙头'],
  '贵州茅台': ['茅台', '600519', '白酒', '高端白酒'],
  '宁德时代': ['CATL', '300750', '动力电池', '锂电池'],
  '比亚迪': ['BYD', '002594', '新能源汽车'],
  '招商银行': ['招行', '600036', '零售银行'],
  '新能源': ['新能源汽车', '电动车', 'NEV', '动力电池', '产业链'],
  '白酒': ['白酒行业', '高端白酒', '酱香白酒', '食品饮料'],
  '银行': ['银行股', '金融股', '国有大行', '股份制银行'],
  'ROE': ['净资产收益率', '盈利能力', '股东回报'],
  '净资产收益率': ['ROE', '盈利能力'],
  'PE': ['市盈率', '估值'],
  '市盈率': ['PE', 'P/E', '估值倍数'],
  '北向资金': ['外资', '陆股通', '北上资金', '外资流入'],
};

function expandQuery(query) {
  const expanded = new Set();
  // 原始词
  query.split(/[，、\s]+/).filter(function(k) { return k.length > 0; }).forEach(function(k) {
    expanded.add(k);
  });
  // 同义词扩展
  const synonymExpanded = [];
  expanded.forEach(function(term) {
    if (FINANCE_SYNONYMS[term]) {
      FINANCE_SYNONYMS[term].forEach(function(syn) { expanded.add(syn); synonymExpanded.push(syn); });
    }
    // 模糊匹配：查询词包含在词典 key 中，或词典 key 包含在查询词中
    Object.keys(FINANCE_SYNONYMS).forEach(function(key) {
      if (key !== term && (key.indexOf(term) >= 0 || term.indexOf(key) >= 0)) {
        FINANCE_SYNONYMS[key].forEach(function(syn) { expanded.add(syn); });
      }
    });
  });
  return { terms: Array.from(expanded), expanded: synonymExpanded };
}

const NEWS_DB = [
  { id: 1, date: '2025-11-08', stock: '茅台', symbol: '600519.SS', title: '茅台·未核验主题样本', content: '未核验演示文本：用于展示“业绩、需求与估值”主题的检索链路，不代表任何公司事实。', tags: ['茅台', '白酒', '业绩'], relevance: 0.94, tier: 'demo', source: '未核验演示夹具' },
  { id: 2, date: '2025-11-05', stock: '白酒行业', symbol: null, title: '白酒行业·未核验主题样本', content: '未核验演示文本：用于展示行业主题、引用编号和时间标注，不代表任何行业或公司事实。', tags: ['白酒', '消费', '板块'], relevance: 0.87, tier: 'demo', source: '未核验演示夹具' },
  { id: 3, date: '2025-11-02', stock: '消费板块', symbol: null, title: '消费板块·未核验主题样本', content: '未核验演示文本：用于展示板块关键词召回与冲突提示，不代表真实统计或市场判断。', tags: ['消费', '北向资金', '食品饮料'], relevance: 0.72, tier: 'demo', source: '未核验演示夹具' },
  { id: 4, date: '2025-11-10', stock: '宁德时代', symbol: '300750.SZ', title: '宁德时代·未核验主题样本', content: '未核验演示文本：用于展示产业链主题的来源回溯，不代表任何公司的经营事实。', tags: ['宁德时代', '电池', '新能源'], relevance: 0.96, tier: 'demo', source: '未核验演示夹具' },
  { id: 5, date: '2025-11-07', stock: '新能源', symbol: null, title: '新能源·未核验主题样本', content: '未核验演示文本：用于展示行业风险关键词与证据分级，不代表真实销量、渗透率或收益判断。', tags: ['新能源', '汽车', '产业链'], relevance: 0.81, tier: 'demo', source: '未核验演示夹具' },
  { id: 6, date: '2025-11-09', stock: '比亚迪', symbol: '002594.SZ', title: '比亚迪·未核验主题样本', content: '未核验演示文本：用于展示企业主题检索与 Claim 引用，不代表任何公司的工厂、产能或业绩事实。', tags: ['比亚迪', '汽车', '出海'], relevance: 0.93, tier: 'demo', source: '未核验演示夹具' },
  { id: 7, date: '2025-11-06', stock: '招商银行', symbol: '600036.SS', title: '招商银行·未核验主题样本', content: '未核验演示文本：用于展示金融主题的证据链路，不代表任何公司的客户、资产或财务事实。', tags: ['招商银行', '银行', '零售'], relevance: 0.91, tier: 'demo', source: '未核验演示夹具' },
  { id: 8, date: '2025-11-01', stock: '上证指数', symbol: '000001.SS', title: '上证指数·未核验主题样本', content: '未核验演示文本：用于展示指数主题、时间过期提示和待核查项，不代表真实资金流或点位判断。', tags: ['上证', '北向资金', '市场情绪'], relevance: 0.70, tier: 'demo', source: '未核验演示夹具' },
];

NEWS_DB.forEach(function(news) {
  registerSource('market-news-' + String(news.id).padStart(2, '0'), {
    kind: 'research-note',
    source: news.source,
    symbol: news.symbol,
    asOf: news.date + 'T00:00:00.000Z',
    evidenceLevel: '未核验演示夹具',
  });
});

function searchNews(query, topK) {
  topK = topK || 3;
  const { terms } = expandQuery(query);
  const scored = NEWS_DB.map(function(news) {
    let score = 0;
    terms.forEach(function(kw) {
      if (news.title.indexOf(kw) >= 0 || news.stock.indexOf(kw) >= 0) score += 0.4;
      if (news.content.indexOf(kw) >= 0) score += 0.2;
      if (news.tags.some(function(t) { return t.indexOf(kw) >= 0 || kw.indexOf(t) >= 0; })) score += 0.3;
    });
    const staleNote = news.date < '2026-08-28' ? '固定历史资料，非当前行情' : '';
    const conflictNotes = [staleNote, '内容未经来源核验'].filter(Boolean);
    return Object.assign({}, news, {
      sourceId: 'market-news-' + String(news.id).padStart(2, '0'),
      evidenceLevel: news.tier === 'demo' ? '未核验演示夹具' : '待核查',
      asOf: news.date + 'T00:00:00.000Z',
      unresolvedConflict: conflictNotes.join('；'),
      score: Math.min(news.relevance, score > 0 ? news.relevance * (0.7 + score) : 0.1),
    });
  });
  return scored.sort(function(a, b) { return b.score - a.score; }).slice(0, topK).filter(function(n) { return n.score > 0.1; });
}

function rerankResults(query, candidates) {
  return candidates.map(function(n, index) {
    return Object.assign({}, n, {
      rerankScore: n.score,
      rerankReason: '关键词命中 + 来源层级，规则可复核',
      origRank: index + 1,
    });
  }).sort(function(a, b) { return b.rerankScore - a.rerankScore; });
}

async function runRAG() {
  const query = document.getElementById('ragInput').value.trim();
  if (!query) { shakeInput(document.getElementById('ragInput')); return; }
  const generation = beginGeneration(RAG_RUN, 'runRagButton', false);
  const sourcesEl = document.getElementById('ragSources');
  const reportEl = document.getElementById('ragReport');
  const expansion = expandQuery(query);
  const expandHtml = expansion.expanded.length > 0
    ? '<div class="rag-expansion">🔤 查询扩展：<b>' + escHtml(query) + '</b> → ' + expansion.terms.map(function(t) { return '<span class="expand-tag">' + escHtml(t) + '</span>'; }).join(' ') + '</div>'
    : '';
  sourcesEl.innerHTML = expandHtml + '<div class="rag-searching">🔍 关键词召回中…</div>';
  reportEl.innerHTML = '<div class="rag-searching">⌁ 等待来源完成…</div>';
  try {
    await new Promise(function(r) { setTimeout(r, 120); });
    if (!isCurrentGeneration(RAG_RUN, generation.token)) return;
    const marketResults = searchNews(query, 5);
    const privateResults = searchPrivateKb(query, 2);
    const candidates = marketResults.concat(privateResults).slice(0, 6);
    if (candidates.length === 0) {
      if (!isCurrentGeneration(RAG_RUN, generation.token)) return;
      const run = recordResearchRun({ scenario: 'research-report', dataMode: DATA_MODE_DEMO, sourceIds: [], status: 'partial' });
      sourcesEl.innerHTML = expandHtml + '<div class="rag-placeholder">没有命中固定演示资料，未生成研报。请换一个对象或先加入本页私有资料。</div>';
      reportEl.innerHTML = '<div class="rag-error">检索不完整 · 运行 ' + escHtml(run.runId) + ' · 未使用猜测内容</div>';
      return;
    }
    sourcesEl.innerHTML = expandHtml + '<div class="rag-searching">⌁ 规则重排中…</div>';
    reportEl.innerHTML = '<div class="rag-searching">⌁ 等待规则重排完成…</div>';
    const reranked = rerankResults(query, candidates);
    const results = reranked.slice(0, 3);
    if (!isCurrentGeneration(RAG_RUN, generation.token)) return;
    const run = recordResearchRun({
      scenario: 'research-report',
      dataMode: DATA_MODE_DEMO,
      sourceIds: results.map(function(n) { return n.sourceId; }),
    });
    sourcesEl.innerHTML = expandHtml
      + '<div class="rerank-header">⌁ 关键词召回 → 规则重排 · ' + candidates.length + '→' + results.length + '</div>'
      + results.map(renderRagSource).join('');
    reportEl.innerHTML = buildRagReport(query, results, run);
  } finally {
    endGeneration(RAG_RUN, generation.token, 'runRagButton');
  }
}

function renderRagSource(n, index) {
  const rankChange = n.origRank - (index + 1);
  const rankTag = rankChange > 0
    ? '<span class="rank-up">↑' + rankChange + '</span>'
    : rankChange < 0 ? '<span class="rank-down">↓' + Math.abs(rankChange) + '</span>'
    : '<span class="rank-same">→</span>';
  const tierLabel = n.evidenceLevel || '待核查';
  return '<div class="rag-source-item" id="src-' + escAttr(n.sourceId) + '" data-source-id="' + escAttr(n.sourceId) + '">'
    + '<div class="rag-source-header"><span class="rag-source-idx">[' + (index + 1) + ']</span>' + rankTag
    + '<span class="rag-source-title">' + escHtml(n.title) + '</span></div>'
    + '<div class="rag-source-meta-row"><span class="tier-badge tier-' + escAttr(n.tier) + '">' + escHtml(tierLabel) + '</span>'
    + '<span class="rag-source-meta">' + escHtml(n.source) + ' · asOf ' + escHtml(n.asOf) + '</span></div>'
    + '<div class="rag-source-snippet">' + escHtml(n.content.slice(0, 100)) + '…</div>'
    + '<div class="rag-relevance-bar-wrap"><div class="rag-relevance-bar" style="width:' + Math.round(n.rerankScore * 100) + '%"></div>'
    + '<span class="rag-relevance-val">规则得分 ' + n.rerankScore.toFixed(2) + '</span></div>'
    + '<div class="rag-source-note">' + escHtml(n.rerankReason) + (n.unresolvedConflict ? ' · 冲突：' + escHtml(n.unresolvedConflict) : '') + '</div></div>';
}

function buildCitationLink(number, sourceId) {
  return '<a class="claim-citation" href="#src-' + escAttr(sourceId) + '" onclick="focusSource(\'' + escAttr(sourceId) + '\')">[' + number + ']</a>';
}

function buildClaims(query, results) {
  return results.map(function(n, index) {
    return {
      id: 'claim-' + String(index + 1).padStart(2, '0'),
      text: query + ' 的演示资料记录：' + n.title + '。',
      sourceId: n.sourceId,
      evidenceLevel: n.evidenceLevel,
      asOf: n.asOf,
      unresolvedConflict: n.unresolvedConflict || '未发现样本内冲突；仍需回到来源核查。',
    };
  });
}

function buildRagReport(query, results, run) {
  const claims = buildClaims(query, results);
  const reportText = claims.map(function(claim, index) {
    return '<p>' + escHtml(index === 0 ? '概况：' : index === 1 ? '观察：' : '边界：') + escHtml(claim.text) + ' ' + buildCitationLink(index + 1, claim.sourceId) + '</p>';
  }).join('');
  const claimHtml = claims.map(function(claim, index) {
    return '<div class="claim-card" id="' + escAttr(claim.id) + '">'
      + '<div class="claim-header"><span class="claim-id">' + escHtml(claim.id) + '</span><span class="claim-citation-label">引用 ' + buildCitationLink(index + 1, claim.sourceId) + '</span></div>'
      + '<div class="claim-text">' + escHtml(claim.text) + '</div>'
      + '<div class="claim-meta"><span>证据级别：' + escHtml(claim.evidenceLevel) + '</span><span>数据时间：' + escHtml(claim.asOf) + '</span></div>'
      + '<div class="claim-conflict">未解决冲突：' + escHtml(claim.unresolvedConflict) + '</div></div>';
  }).join('');
  const wordCount = claims.reduce(function(total, claim) { return total + claim.text.replace(/\s+/g, '').length; }, 0);
  return '<div class="rag-report-content">'
    + '<div class="rag-report-title">📋 ' + escHtml(query) + ' 研究草稿 <span class="ai-tag">本地规则</span></div>'
    + '<div class="rag-report-text">' + reportText + '</div>'
    + '<div class="claim-list-title">逐 Claim 证据</div><div class="claim-list">' + claimHtml + '</div>'
    + '<div class="rag-report-sources"><b>引用来源：</b>' + claims.map(function(claim, index) { return buildCitationLink(index + 1, claim.sourceId) + ' ' + escHtml(claim.text); }).join('<br/>') + '</div>'
    + '<div class="diag-disclaimer">⚠️ 固定演示资料 + 本地规则，仅供研究流程演示，不构成投资建议。</div>'
    + buildQualityCard(wordCount, claims.length, results.length, claims)
    + buildFeedbackBar(run.runId)
    + '</div>';
}

function buildQualityCard(wordCount, citationCount, sourceCount, claims) {
  const wordOk = wordCount >= 150 && wordCount <= 250;
  const citationOk = sourceCount > 0 && citationCount >= sourceCount;
  const evidenceBuckets = claims ? new Set(claims.map(function(claim) { return claim.evidenceLevel; })).size : Math.min(citationCount, sourceCount);
  const evidenceOk = sourceCount > 0 && evidenceBuckets >= Math.min(3, sourceCount);
  return '<div class="report-quality-card">'
    + '<div class="quality-card-title">📊 质量检查 <span>只读 proxy，不是生产评估</span></div>'
    + '<div class="quality-metrics">'
    + '<div class="quality-metric"><span class="quality-icon">' + (citationOk ? '✅' : '⚠️') + '</span><span class="quality-label">有效引用编号覆盖</span><span class="quality-value ' + (citationOk ? 'quality-pass' : 'quality-warn') + '">' + citationCount + '/' + sourceCount + ' 个来源出现编号</span></div>'
    + '<div class="quality-metric"><span class="quality-icon">' + (evidenceOk ? '✅' : '⚠️') + '</span><span class="quality-label">证据桶完整度</span><span class="quality-value ' + (evidenceOk ? 'quality-pass' : 'quality-warn') + '">' + evidenceBuckets + '/' + Math.min(3, sourceCount) + ' 个证据级别</span></div>'
    + '<div class="quality-metric"><span class="quality-icon">' + (wordOk ? '✅' : '⚠️') + '</span><span class="quality-label">研报字数</span><span class="quality-value ' + (wordOk ? 'quality-pass' : 'quality-warn') + '">' + wordCount + '字（目标范围 150-250）</span></div>'
    + '<div class="quality-note">反馈后的修复对象与回归结果由人工记录，本页不预估修改次数。</div>'
    + '</div></div>';
}

// 反馈闭环：每个 run 只接受一次最终反馈，数据仅保留在当前页面内存。
function getFbData() {
  return {
    feedback: cloneData(FEEDBACK_LOG),
    adoptCount: FEEDBACK_LOG.filter(function(item) { return item.decision === 'adopt'; }).length,
    reviseCount: FEEDBACK_LOG.filter(function(item) { return item.decision !== 'adopt'; }).length,
  };
}

function submitFeedback(input) {
  const payload = input || {};
  if (!payload.runId) return { accepted: false, reason: '缺少 runId，无法归因反馈' };
  if (!RESEARCH_SESSION.runs.some(function(run) { return run.runId === payload.runId; })) {
    return { accepted: false, reason: 'run 不存在，无法记录反馈' };
  }
  if (FEEDBACK_LOG.some(function(item) { return item.runId === payload.runId; })) {
    return { accepted: false, reason: '每个 run 只能提交一次最终反馈' };
  }
  const entry = {
    runId: payload.runId,
    decision: payload.decision || 'revise',
    issueType: payload.issueType || 'unspecified',
    repairTarget: payload.target || '人工复核',
    regressionResult: payload.regressionResult || '尚未执行自动回归，等待人工复核',
    note: payload.note || '',
  };
  FEEDBACK_LOG.push(entry);
  return { accepted: true, entry: cloneData(entry) };
}

function exportFeedback() {
  const feedbackRunIds = new Set(FEEDBACK_LOG.map(function(entry) { return entry.runId; }));
  return JSON.stringify({
    version: STOCK_APP_VERSION,
    session: {
      sessionId: RESEARCH_SESSION.sessionId,
      version: RESEARCH_SESSION.version,
    },
    runs: RESEARCH_SESSION.runs.filter(function(run) { return feedbackRunIds.has(run.runId); }).map(function(run) {
      return {
        runId: run.runId,
        scenario: run.scenario,
        dataMode: run.dataMode,
        sourceIds: cloneData(run.sourceIds),
        status: run.status,
      };
    }),
    feedback: cloneData(FEEDBACK_LOG),
  }, null, 2);
}

function feedbackBarForElement(element) {
  return element && element.closest ? element.closest('.feedback-bar') : null;
}

function updateFeedbackBar(bar, result) {
  if (!bar || !result || !result.accepted) return;
  bar.querySelectorAll('.fb-btn, .fb-reason-btn, .fb-bad-submit').forEach(function(button) { button.disabled = true; });
  const entry = result.entry;
  const stats = bar.querySelector('.fb-stats');
  if (stats) stats.textContent = '已记录 ' + entry.decision + ' · ' + entry.issueType + ' → ' + entry.repairTarget + ' → ' + entry.regressionResult;
  const note = bar.querySelector('.fb-regression-note');
  if (note) note.textContent = '回归记录：' + entry.issueType + ' → ' + entry.repairTarget + ' → ' + entry.regressionResult;
}

function buildFeedbackBar(runId) {
  const d = getFbData();
  return '<div class="feedback-bar" data-run-id="' + escAttr(runId) + '">'
    + '<span class="feedback-label">这份草稿对你有帮助吗？每个 run 只提交一次最终反馈。</span>'
    + '<button class="fb-btn fb-adopt" onclick="fbAdopt(this)">👍 采用</button>'
    + '<button class="fb-btn fb-revise" onclick="fbRevise(this)">👎 需修改</button>'
    + '<button class="fb-btn fb-bad" onclick="fbBad(this)">🚩 标记问题</button>'
    + '<div class="fb-reasons">'
    + '<span class="feedback-reason-label">问题类型：</span>'
    + '<button class="fb-reason-btn" onclick="fbSelectReason(this)">引用不准</button>'
    + '<button class="fb-reason-btn" onclick="fbSelectReason(this)">分析浅</button>'
    + '<button class="fb-reason-btn" onclick="fbSelectReason(this)">格式问题</button>'
    + '</div>'
    + '<div class="fb-bad-input-wrap">'
    + '<textarea class="fb-bad-textarea" placeholder="补充问题（可选）…"></textarea>'
    + '<button class="fb-bad-submit" onclick="fbSubmitBad(this)">提交问题</button>'
    + '</div>'
    + '<span class="fb-stats">已记录 ' + d.feedback.length + ' 条反馈 · 当前 run 未提交</span>'
    + '<span class="fb-regression-note">问题类型 → 修复对象 → 回归结果</span>'
    + '<button class="fb-export" onclick="exportFeedbackFile(this)">导出 JSON</button>'
    + '</div>';
}

function fbAdopt(btn) {
  const bar = feedbackBarForElement(btn);
  const result = submitFeedback({ runId: bar && bar.dataset.runId, decision: 'adopt', issueType: 'none', target: 'report', regressionResult: '无需修复回归' });
  updateFeedbackBar(bar, result);
  if (result.accepted) { btn.classList.add('fb-active-adopt'); btn.textContent = '👍 已采用'; }
}

function fbRevise(btn) {
  const bar = feedbackBarForElement(btn);
  const reasons = bar && bar.querySelector('.fb-reasons');
  if (reasons) reasons.classList.toggle('show');
}

function fbSelectReason(btn) {
  const bar = feedbackBarForElement(btn);
  const result = submitFeedback({ runId: bar && bar.dataset.runId, decision: 'revise', issueType: btn.textContent, target: '对应 Claim 与引用', regressionResult: '待人工回归' });
  updateFeedbackBar(bar, result);
  if (result.accepted) btn.classList.add('fb-reason-selected');
}

function fbBad(btn) {
  const bar = feedbackBarForElement(btn);
  const wrap = bar && bar.querySelector('.fb-bad-input-wrap');
  if (wrap) wrap.classList.toggle('show');
  btn.classList.toggle('fb-active-bad');
}

function fbSubmitBad(btn) {
  const bar = feedbackBarForElement(btn);
  const textarea = bar && bar.querySelector('.fb-bad-textarea');
  const result = submitFeedback({ runId: bar && bar.dataset.runId, decision: 'bad-case', issueType: '用户补充问题', target: '对应 Claim 与生成规则', regressionResult: '待人工回归', note: textarea ? textarea.value.trim() : '' });
  updateFeedbackBar(bar, result);
  if (result.accepted) btn.textContent = '已记录问题';
}

function exportFeedbackFile(button) {
  let objectUrl = null;
  if (button) button.setAttribute('aria-busy', 'true');
  try {
    const blob = new Blob([exportFeedback()], { type: 'application/json' });
    if (typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') throw new Error('浏览器不支持文件导出');
    objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = 'stock-feedback.json';
    link.click();
    if (button) {
      button.textContent = '已导出 JSON';
      button.dataset.exportStatus = 'success';
    }
    return true;
  } catch (error) {
    if (button) {
      button.textContent = '导出失败';
      button.dataset.exportStatus = 'failed';
      button.title = error && error.message ? error.message : '导出失败';
    }
    return false;
  } finally {
    if (objectUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      try { URL.revokeObjectURL(objectUrl); } catch (_) {}
    }
    if (button) button.removeAttribute('aria-busy');
  }
}

// Tab 5: Agent 工具定义。工具选择是可复核的本地规则，不代表模型自主决策。
const AGENT_TOOLS = [
  {
    name: 'get_price',
    desc: '按任务需要获取近期行情证据',
    status: 'market',
    schema: { symbol: 'string (Yahoo格式)', range: '1d|5d|1mo', interval: '1d|1wk' },
    impl: async function(args) {
      const snapshot = await fetchMarketData(args.symbol, args.range || '5d', args.interval || '1d', { mode: args.mode || currentDataMode, signal: args.signal });
      return {
        data: snapshot.rows.slice(-5),
        snapshot: snapshot,
        sourceIds: [sourceIdForSnapshot(snapshot, args.symbol)],
      };
    }
  },
  {
    name: 'get_valuation',
    desc: '按任务需要读取固定基本面样本（PE/PB/ROE）',
    status: 'demo',
    schema: { symbol: 'string', name: 'string' },
    impl: async function(args) {
      const evidence = getFundamentalEvidence(args.symbol);
      return { data: evidence.data || cloneData(DEFAULT_MOCK), sourceIds: evidence.sourceIds, source: '未核验演示夹具', status: evidence.status };
    }
  },
  {
    name: 'search_news',
    desc: '按任务需要召回带来源编号的固定资料',
    status: 'demo',
    schema: { query: 'string', topK: 'number (默认3)' },
    impl: async function(args) {
      const results = searchNews(args.query, args.topK || 3);
      return {
        news: results.map(function(n) { return { title: n.title, date: n.date, source: n.source, sourceId: n.sourceId }; }),
        sourceIds: results.map(function(n) { return n.sourceId; }),
        source: '未核验演示夹具',
      };
    }
  },
  {
    name: 'get_sentiment',
    desc: '按任务需要读取固定情绪样本',
    status: 'demo',
    schema: { symbol: 'string' },
    impl: async function(args) {
      const evidence = getSentimentEvidence(args.symbol);
      return {
        data: evidence.data || cloneData(DEFAULT_SENTIMENT),
        sourceIds: evidence.sourceIds,
        source: '未核验演示夹具',
        status: evidence.status,
      };
    }
  }
];

function selectAgentTools(question) {
  const query = String(question || '');
  const selected = [];
  function add(name) {
    if (!selected.includes(name)) selected.push(name);
  }
  if (/行情|走势|涨跌|价格|收盘|最近|今日|现在|区间/.test(query)) add('get_price');
  if (/估值|基本面|市盈率|市净率|ROE|财务|盈利|价值|值得/.test(query)) add('get_valuation');
  if (/新闻|消息|公告|政策|行业|原因|风险|出货|销量|舆情/.test(query)) add('search_news');
  if (/情绪|舆情|热度|情感/.test(query)) add('get_sentiment');
  if (!selected.length) add('get_price');
  return selected;
}

function sleep(ms) { return new Promise(function(r) { setTimeout(r, ms); }); }

function addAgentStep(container, type, title, content) {
  const el = document.createElement('div');
  el.className = 'agent-step agent-step-' + type;
  el.innerHTML = '<div class="agent-step-header">' + escHtml(title) + '</div>'
    + '<div class="agent-step-body">' + escHtml(content) + '</div>';
  container.appendChild(el);
  container.scrollTop = container.scrollHeight;
  return el;
}

function updateAgentStep(el, content) {
  el.querySelector('.agent-step-body').innerHTML = escapeMultiline(content);
}

function addToolCall(stepEl, toolName, status, mode) {
  const callEl = document.createElement('div');
  callEl.className = 'tool-call tool-call-pending';
  const label = status === 'market'
    ? ((mode || currentDataMode) === DATA_MODE_MARKET ? 'Yahoo Finance via ' + YAHOO_PROXY_NAMES[0] : '演示行情')
    : '未核验演示夹具';
  callEl.innerHTML = '<span class="tool-status">⏳</span> ' + escHtml(toolName) + '() <span class="tool-badge tool-badge-' + status + '">' + escHtml(label) + '</span>';
  stepEl.querySelector('.agent-step-body').appendChild(callEl);
  return callEl;
}

function markToolCall(el, result, sourceText) {
  el.className = 'tool-call tool-call-' + result;
  el.querySelector('.tool-status').textContent = result === 'success' ? '✅' : '❌';
  if (sourceText) {
    const badge = el.querySelector('.tool-badge');
    if (badge) badge.textContent = sourceText;
  }
}

function renderAgentTools(selectedNames, mode) {
  const selected = selectedNames || [];
  const selectedMode = mode || currentDataMode;
  const target = document.getElementById('agentTools');
  if (!target) return;
  target.innerHTML = AGENT_TOOLS.map(function(t) {
    const isSelected = selected.includes(t.name);
    const badge = t.status === 'market'
      ? (selectedMode === DATA_MODE_MARKET ? 'Yahoo Finance via ' + YAHOO_PROXY_NAMES[0] : '演示行情')
      : '未核验演示夹具';
    return '<div class="agent-tool-card ' + (isSelected ? 'agent-tool-card-selected' : 'agent-tool-card-muted') + '">'
      + '<div class="agent-tool-name">' + escHtml(t.name) + '() <span class="tool-badge tool-badge-' + t.status + '">' + escHtml(badge) + '</span></div>'
      + '<div class="agent-tool-desc">' + escHtml(t.desc) + '</div>'
      + '<div class="agent-tool-selection">' + (isSelected ? '本次任务已选择' : '本次任务未选择') + '</div>'
      + '<div class="agent-tool-schema">' + Object.entries(t.schema).map(function(e) { return escHtml(e[0]) + ': <i>' + escHtml(e[1]) + '</i>'; }).join('<br/>') + '</div>'
      + '</div>';
  }).join('');
}

async function runAgent() {
  const question = document.getElementById('agentInput').value.trim();
  if (!question) {
    const inp = document.getElementById('agentInput');
    inp.classList.add('input-shake');
    inp.style.borderColor = 'var(--accent-red)';
    setTimeout(function() { inp.classList.remove('input-shake'); inp.style.borderColor = ''; }, 600);
    return;
  }
  const generation = beginGeneration(AGENT_RUN, 'runAgentButton', true);
  const el = document.getElementById('agentProcess');
  el.innerHTML = '';
  const agentMode = currentDataMode;
  const selectedNames = selectAgentTools(question);
  renderAgentTools(selectedNames, agentMode);
  try {
    addAgentStep(el, 'think', '🤔 THINK', '本地任务分解：先识别对象，再只取与「' + question + '」相关的证据。');
    addAgentStep(el, 'plan', '📋 PLAN', '执行计划：\n1. 解析研究对象\n2. 调用：' + selectedNames.join('、') + '\n3. 汇总来源编号\n4. 列出待核查项');
    let params;
    try {
      params = await parseIntent(question);
    } catch (error) {
      if (error instanceof RangeError) {
        if (!isCurrentGeneration(AGENT_RUN, generation.token)) return;
        recordResearchRun({ scenario: 'agent-evidence', dataMode: agentMode, sourceIds: [], status: 'partial' });
        addAgentStep(el, 'observe', '范围待确认', error.message);
        return;
      }
      params = { symbol: null, name: question, unresolved: true };
    }
    if (!isCurrentGeneration(AGENT_RUN, generation.token)) return;
    if (params.unresolved) {
      const run = recordResearchRun({ scenario: 'agent-evidence', dataMode: agentMode, sourceIds: [], status: 'partial' });
      addAgentStep(el, 'observe', '👁 OBSERVE', '无法确认研究对象，已停止工具调用。');
      const partialEl = document.createElement('div');
      partialEl.className = 'agent-partial';
      partialEl.innerHTML = '<div class="agent-conclusion-title">⚠️ 部分完成 <span class="ai-tag">' + escHtml(run.runId) + '</span></div>'
        + '<div class="agent-conclusion-body">未识别到映射内股票代码，未猜测标的，也未生成研究结论。请补充股票名称或 6 位代码。</div>'
        + '<div class="agent-chain-note">状态：partial · 原因：研究对象未确认</div>';
      el.appendChild(partialEl);
      return;
    }

    const actEl = addAgentStep(el, 'act', '⚡ ACT', '执行工具调用...');
    const toolResults = {};
    const symbol = params.symbol;
    const found = Object.entries(SYMBOL_MAP).find(function(e) { return e[1] === symbol; });
    const stockName = found ? found[0] : (params.name || symbol);
    const selectedTools = AGENT_TOOLS.filter(function(tool) { return selectedNames.includes(tool.name); });
    const sourceIds = [];
    const failures = [];
    for (let i = 0; i < selectedTools.length; i++) {
      if (!isCurrentGeneration(AGENT_RUN, generation.token)) return;
      const tool = selectedTools[i];
      const callEl = addToolCall(actEl, tool.name, tool.status, agentMode);
      try {
        let args = {};
        if (tool.name === 'get_price') args = { symbol: symbol, range: params.range, interval: params.interval, mode: agentMode, signal: generation.signal };
        else if (tool.name === 'get_valuation') args = { symbol: symbol, name: stockName };
        else if (tool.name === 'search_news') args = { query: stockName, topK: 3 };
        else if (tool.name === 'get_sentiment') args = { symbol: symbol };
        toolResults[tool.name] = await tool.impl(args);
        if (!isCurrentGeneration(AGENT_RUN, generation.token)) return;
        (toolResults[tool.name].sourceIds || []).forEach(function(sourceId) { if (!sourceIds.includes(sourceId)) sourceIds.push(sourceId); });
        const toolSnapshot = toolResults[tool.name].snapshot;
        markToolCall(callEl, 'success', toolSnapshot ? sourceLabel(toolSnapshot) + ' · ' + toolSnapshot.rows.length + ' 条记录' : toolResults[tool.name].source || '未核验演示夹具');
      } catch (e) {
        if (!isCurrentGeneration(AGENT_RUN, generation.token)) return;
        toolResults[tool.name] = { error: e.message };
        const failureSource = tool.status === 'market'
          ? '（已尝试：' + attemptedTransportLabel(e) + '；候选顺序：' + candidateTransportLabel(e) + '）'
          : '';
        failures.push(tool.name + failureSource + '：' + e.message);
        markToolCall(callEl, 'error');
      }
      await sleep(160);
    }
    if (!isCurrentGeneration(AGENT_RUN, generation.token)) return;
    const runStatus = failures.length ? 'partial' : 'success';
    const run = recordResearchRun({ scenario: 'agent-evidence', dataMode: agentMode, sourceIds: sourceIds, status: runStatus });
    addAgentStep(el, 'observe', '👁 OBSERVE', failures.length
      ? '证据链不完整，已保留成功结果并停止总结。'
      : '证据已按来源编号汇总，未生成买卖判断。');
    if (failures.length) {
      const partialEl = document.createElement('div');
      partialEl.className = 'agent-partial';
      partialEl.innerHTML = '<div class="agent-conclusion-title">⚠️ 部分完成 <span class="ai-tag">' + escHtml(run.runId) + '</span></div>'
        + '<div class="agent-conclusion-body">已完成：' + escHtml(Object.keys(toolResults).filter(function(name) { return !toolResults[name].error; }).join('、') || '无') + '。失败：' + escHtml(failures.join('；')) + '。</div>'
        + '<div class="agent-chain-note">状态：partial · 请修复数据源或补充证据后人工回归。</div>';
      el.appendChild(partialEl);
      return;
    }
    const sourceLabels = Array.from(new Set(Object.keys(toolResults).map(function(name) {
      const result = toolResults[name];
      return result && result.snapshot ? sourceLabel(result.snapshot) : result && result.source;
    }).filter(Boolean)));
    const finalEl = document.createElement('div');
    finalEl.className = 'agent-conclusion agent-evidence-summary';
    finalEl.innerHTML = '<div class="agent-conclusion-title">📊 Agent 证据汇总 <span class="ai-tag">本地规则</span></div>'
      + '<div class="agent-conclusion-body">已围绕「' + escHtml(stockName) + '」完成 ' + selectedTools.length + ' 个任务相关工具调用，来源编号：' + escHtml(sourceIds.join('、') || '无') + '；来源：' + escHtml(sourceLabels.join('、') || '未标注') + '。结果仅用于研究流程展示，不输出交易方向。</div>'
      + '<div class="agent-chain-note">本次独立查询已结束 · ' + escHtml(run.runId) + '。切换到「研究任务」后，可用内置案例逐句核对简报。本次查询不会自动带入。</div>';
    el.appendChild(finalEl);
  } finally {
    endGeneration(AGENT_RUN, generation.token, 'runAgentButton');
  }
}

function buildDiagCard(name, symbol, snapshot, pctChange, fundamental, sentiment, diag, run) {
  const trendRows = snapshot.rows.slice(-5).map(function(row) {
    const change = row.changePct === null ? '-' : (row.changePct >= 0 ? '+' : '') + row.changePct + '%';
    return '<tr><td>' + escHtml(row.date) + '</td><td>' + escHtml(formatRowValue(row.close)) + '</td><td class="' + (row.changePct < 0 ? 'value-negative' : 'value-positive') + '">' + escHtml(change) + '</td></tr>';
  }).join('');
  const hasSentimentScore = Number.isFinite(sentiment.score);
  const sentimentBar = hasSentimentScore ? Math.round((sentiment.score / 5) * 100) : 0;
  const sentimentScore = hasSentimentScore ? sentiment.score.toFixed(1) + ' / 5' : '—';
  const fundamentalMissing = fundamental === DEFAULT_MOCK;
  const sentimentMissing = sentiment === DEFAULT_SENTIMENT;
  const fundamentalValue = function(value) { return fundamentalMissing ? '未提供' : String(value); };
  const pending = (diag.pendingChecks || []).map(function(item) { return '<li>' + escHtml(item) + '</li>'; }).join('');
  return '<div class="diag-card">'
    + '<div class="diag-header">'
    + '<div><div class="diag-name">' + escHtml(name) + '</div><div class="diag-symbol">' + escHtml(symbol) + '</div></div>'
    + '<div class="diag-rating-block"><div class="evidence-score">证据完整度 ' + escHtml(diag.evidenceCompleteness) + '</div><div class="diag-confidence-note">仅为来源覆盖计数，不是预测置信度</div></div>'
    + '</div>'
    + '<div class="diag-provenance"><span class="source-badge">' + escHtml(sourceLabel(snapshot)) + '</span><span>已尝试：' + escHtml(attemptedTransportLabel(snapshot)) + '</span><span>市场时间：' + escHtml(snapshot.marketAsOf) + '</span><span>抓取时间：' + escHtml(snapshot.fetchedAt) + '</span>' + (run ? '<span>运行：' + escHtml(run.runId) + '</span>' : '') + '</div>'
    + '<div class="diag-panels">'
    + '<div class="diag-panel"><div class="diag-panel-title">📊 行情证据 <span class="' + (snapshot.source === 'Yahoo Finance' ? 'real-tag' : 'mock-tag') + '">' + escHtml(sourceLabel(snapshot)) + '</span></div>'
    + '<table class="diag-mini-table"><thead><tr><th>日期</th><th>收盘</th><th>涨跌</th></tr></thead><tbody>' + trendRows + '</tbody></table>'
    + (pctChange ? '<div class="diag-pct ' + (parseFloat(pctChange) >= 0 ? 'value-positive' : 'value-negative') + '">' + (snapshot.rows.length === 1 ? '较前收 ' : snapshot.rows.length + ' 条记录首末变化 ') + (pctChange >= 0 ? '+' : '') + escHtml(pctChange) + '%</div>' : '')
    + '</div>'
    + '<div class="diag-panel"><div class="diag-panel-title">🏢 基本面 <span class="mock-tag">' + (fundamentalMissing ? '缺失固定夹具' : '未核验演示夹具') + '</span></div>'
    + '<div class="diag-kv-list">'
    + '<div class="diag-kv"><span>市盈率</span><b>' + escHtml(fundamentalValue(fundamental.pe)) + '</b></div>'
    + '<div class="diag-kv"><span>市净率</span><b>' + escHtml(fundamentalValue(fundamental.pb)) + '</b></div>'
    + '<div class="diag-kv"><span>市值</span><b>' + escHtml(fundamentalValue(fundamental.marketCap)) + '</b></div>'
    + '<div class="diag-kv"><span>ROE</span><b>' + escHtml(fundamentalValue(fundamental.roe)) + '</b></div>'
    + '<div class="diag-kv"><span>毛利率</span><b>' + escHtml(fundamentalValue(fundamental.grossMargin)) + '</b></div>'
    + '</div></div>'
    + '<div class="diag-panel"><div class="diag-panel-title">📰 情绪证据 <span class="mock-tag">' + (sentimentMissing ? '缺失固定夹具' : '未核验演示夹具') + '</span></div>'
    + '<div class="sentiment-score">' + sentimentScore + '</div>'
    + '<div class="sentiment-bar-wrap"><div class="sentiment-bar" style="width:' + sentimentBar + '%"></div></div>'
    + '<div class="sentiment-label">' + escHtml(sentiment.label) + '</div>'
    + '<div class="sentiment-news">' + sentiment.news.map(function(n) { return '<div class="sentiment-news-item">· ' + escHtml(n) + '</div>'; }).join('') + '</div>'
    + '</div>'
    + '</div>'
    + '<div class="diag-summary"><div class="diag-summary-label">🧭 研究边界</div>'
    + '<div class="diag-summary-text">' + escHtml(diag.summary || '') + '</div>'
    + '<div class="pending-title">待核查项</div><ul class="pending-list">' + pending + '</ul>'
    + '<div class="diag-disclaimer">⚠️ 本页不构成投资建议，也不替代人工研究或适当性评估。</div>'
    + '</div>'
    + '<div class="model-choice-note">本页使用本地规则与固定演示数据。任何生产接入都需要独立的数据口径、模型评估、审计和人工确认。</div>'
    + '</div>';
}

// Tab 4: 市场雷达 Mock 数据
const RADAR_DATA = {
  asOf: DEMO_SNAPSHOT_TIME,
  generatedAt: DEMO_SNAPSHOT_TIME,
  hotSectors: [
    { name: '人工智能', change: 4.2, heat: 95 },
    { name: '新能源车', change: 2.8, heat: 82 },
    { name: '白酒', change: 1.9, heat: 71 },
    { name: '半导体', change: -0.8, heat: 65 },
    { name: '医药生物', change: -1.2, heat: 58 },
    { name: '银行', change: 0.5, heat: 44 },
  ],
  movers: [
    { name: '寒武纪', symbol: '688256.SS', change: 8.3, volume: '高', reason: 'AI芯片订单增加' },
     { name: '证券服务样本', symbol: '演示标的-02', change: 5.1, volume: '高', reason: '市场活跃度提升（演示字段）' },
    { name: '药明康德', symbol: '603259.SS', change: -4.2, volume: '中', reason: '海外政策压力' },
  ],
  sentimentTrend: [
    { date: '08-24', score: 2.1 }, { date: '08-25', score: 2.8 },
    { date: '08-26', score: 3.5 }, { date: '08-27', score: 3.2 },
    { date: '08-28', score: 3.8 },
  ]
};

registerSource('demo-radar-v1', {
  kind: 'radar-snapshot',
  source: '演示快照',
  asOf: RADAR_DATA.asOf,
  evidenceLevel: '固定演示快照',
});

function getRadarSnapshot() {
  return cloneData(RADAR_DATA);
}

function refreshRadarData() {
  const icon = document.getElementById('radarRefreshIcon');
  if (icon) { icon.classList.add('spinning'); setTimeout(function() { icon.classList.remove('spinning'); }, 600); }
  const tsEl = document.getElementById('radarTimestamp');
  if (tsEl) tsEl.textContent = '2026-08-28 15:00（演示快照）';
  recordResearchRun({ scenario: 'radar-refresh', dataMode: DATA_MODE_DEMO, sourceIds: ['demo-radar-v1'] });
  initRadar();
}

function initRadar() {
  const heatmap = document.getElementById('sectorHeatmap');
  if (!heatmap) return;
  const radar = getRadarSnapshot();
  heatmap.innerHTML = radar.hotSectors.map(function(s) {
    return '<div class="sector-block ' + (s.change >= 0 ? 'sector-positive' : 'sector-negative') + '">'
      + '<div class="sector-name">' + escHtml(s.name) + '</div>'
      + '<div class="sector-change ' + (s.change >= 0 ? 'value-positive' : 'value-negative') + '">'
      + (s.change >= 0 ? '+' : '') + s.change + '%</div></div>';
  }).join('');
  const moversList = document.getElementById('moversList');
  if (moversList) {
    moversList.innerHTML = radar.movers.map(function(m) {
      return '<div class="mover-item">'
        + '<div class="mover-name">' + escHtml(m.name) + '</div>'
        + '<div class="mover-change ' + (m.change >= 0 ? 'value-positive' : 'value-negative') + '">'
        + (m.change >= 0 ? '+' : '') + m.change + '%</div>'
        + '<div class="mover-reason">' + escHtml(m.reason) + '</div>'
        + '</div>';
    }).join('');
  }
  const trendEl = document.getElementById('sentimentTrend');
  if (trendEl) {
    trendEl.innerHTML = '<div class="trend-chart">' + radar.sentimentTrend.map(function(p) {
      const h = Math.round(((p.score - 0) / (5 - 0)) * 60);
      return '<div class="trend-bar-wrap">'
        + '<div class="trend-bar ' + (p.score >= 3 ? 'trend-positive' : 'trend-neutral') + '" style="height:' + h + 'px"></div>'
        + '<div class="trend-label">' + escHtml(p.date) + '</div>'
        + '</div>';
    }).join('') + '</div>';
  }
}

async function generateBrief() {
  const el = document.getElementById('radarBrief');
  el.innerHTML = '<div class="rag-searching">⌁ 规则摘要整理中…</div>';
  const radar = getRadarSnapshot();
  const sectorSummary = radar.hotSectors.slice(0,3).map(function(s) {
    return s.name + '(' + (s.change > 0 ? '+' : '') + s.change + '%)';
  }).join('、');
  const avgSentiment = (radar.sentimentTrend.reduce(function(s, p) { return s + p.score; }, 0) / radar.sentimentTrend.length).toFixed(1);
  const brief = '本地规则摘要：' + sectorSummary + ' 位于演示快照前列，近5日情绪均值 ' + avgSentiment + '/5。异动原因仅是样本字段，需回到原始来源核查。';
  const run = recordResearchRun({ scenario: 'radar-brief', dataMode: DATA_MODE_DEMO, sourceIds: ['demo-radar-v1'] });
  el.innerHTML = '<div class="radar-brief-text">' + escapeMultiline(brief) + '</div>'
    + '<div class="diag-disclaimer">演示快照 · 本地规则摘要 · 运行 ' + escHtml(run.runId) + '</div>';
}

// 私有知识库（内存存储）
let PRIVATE_KB = [];

function switchKbTab(tab) {
  document.querySelectorAll('.kb-tab-btn').forEach(function(b) { b.classList.remove('active'); });
  document.querySelectorAll('.kb-tab-panel').forEach(function(p) { p.classList.remove('active'); });
  if (tab === 'market') {
    document.getElementById('kbTabMarket').classList.add('active');
    document.getElementById('kbPanelMarket').classList.add('active');
  } else {
    document.getElementById('kbTabPrivate').classList.add('active');
    document.getElementById('kbPanelPrivate').classList.add('active');
  }
}

function addToPrivateKb() {
  const text = document.getElementById('privateKbInput').value.trim();
  if (!text) return;
  const segments = text.split(/\n{2,}/).filter(function(s) { return s.trim().length > 10; });
  segments.forEach(function(seg) {
    privateSequence += 1;
    const sourceId = 'private-doc-' + String(privateSequence).padStart(3, '0');
    registerSource(sourceId, {
      kind: 'private-document',
      source: '私有知识库',
      evidenceLevel: '用户资料',
      asOf: '本页内存',
    });
    PRIVATE_KB.push({
      id: sourceId,
      sourceId: sourceId,
      content: seg.trim(),
      title: seg.trim().slice(0, 30) + (seg.length > 30 ? '...' : ''),
      date: '本页内存',
      asOf: '本页内存',
      source: '私有知识库',
      tier: 'private',
      evidenceLevel: '用户资料',
    });
  });
  document.getElementById('privateKbInput').value = '';
  renderPrivateKbList();
  switchKbTab('private');
}

function renderPrivateKbList() {
  const el = document.getElementById('privateKbList');
  if (!PRIVATE_KB.length) {
    el.innerHTML = '<div class="rag-placeholder">暂无私有文档</div>';
    return;
  }
  el.innerHTML = PRIVATE_KB.map(function(doc) {
    return '<div class="private-doc-item">'
      + '<div class="private-doc-content">'
      + '<div class="private-doc-title">📄 ' + escHtml(doc.title) + '</div>'
      + '<div class="private-doc-meta">' + escHtml(doc.date) + ' · ' + doc.content.length + '字</div>'
      + '</div>'
      + '<button class="private-doc-del" onclick="deletePrivateDoc(\'' + doc.id + '\')" title="删除">✕</button>'
      + '</div>';
  }).join('');
}

function deletePrivateDoc(id) {
  PRIVATE_KB = PRIVATE_KB.filter(function(doc) { return doc.id !== id; });
  renderPrivateKbList();
}

function searchPrivateKb(query, topK) {
  topK = topK || 2;
  if (!PRIVATE_KB.length) return [];
  const { terms } = expandQuery(query);
  return PRIVATE_KB.map(function(doc) {
    let score = 0;
    terms.forEach(function(kw) {
      if (doc.content.indexOf(kw) >= 0) score += 0.3;
      if (doc.title.indexOf(kw) >= 0) score += 0.4;
    });
    return Object.assign({}, doc, {
      score: score > 0 ? Math.min(0.95, score) : 0,
      relevance: 0.9,
      rerankScore: 0,
      rerankReason: '关键词命中 + 用户资料，规则可复核',
      origRank: 0,
      evidenceLevel: '用户资料',
      asOf: '本页内存',
      unresolvedConflict: '用户资料未经外部核验',
    });
  }).filter(function(d) { return d.score > 0; })
  .sort(function(a, b) { return b.score - a.score; })
  .slice(0, topK);
}

function focusSource(sourceId) {
  const source = document.getElementById('src-' + sourceId);
  if (!source) return;
  document.querySelectorAll('.rag-source-item.source-focused').forEach(function(item) { item.classList.remove('source-focused'); });
  source.classList.add('source-focused');
  source.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function initStockApp() {
  setDataMode(DATA_MODE_DEMO);
  initRadar();
  renderAgentTools([]);
  renderPrivateKbList();
  renderResearchSession();
}

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStockApp);
  else initStockApp();
}

if (typeof globalThis !== 'undefined') {
  globalThis.StockResearch = {
    version: STOCK_APP_VERSION,
    fetchMarketData: fetchMarketData,
    fetchYahoo: fetchYahoo,
    parseIntent: parseIntent,
    buildQualityCard: buildQualityCard,
    getDemoMarketSnapshot: getDemoMarketSnapshot,
    getRadarSnapshot: getRadarSnapshot,
    recordResearchRun: recordResearchRun,
    getResearchSession: getResearchSession,
    getSourceRegistry: getSourceRegistry,
    getFundamentalEvidence: getFundamentalEvidence,
    getSentimentEvidence: getSentimentEvidence,
    resolveAllowedSymbol: resolveAllowedSymbol,
    submitFeedback: submitFeedback,
    exportFeedback: exportFeedback,
    selectAgentTools: selectAgentTools,
    setDataMode: setDataMode,
    getCurrentDataMode: getCurrentDataMode,
  };
}

// The six views below share one immutable set of fictional inputs. No path here calls fetch.
StockResearch.desk = (function() {
  const companies = {
    lan: { name: '岚桥制造', sector: '装备制造', prices: [20,20.32,20.2,20.74,20.5,21],
      benchmark: [1000,1006,1014,1009,1018,1020], revised: 1060, units: 12, corrected: 6, prior: 8, capacity: 12 },
    hai: { name: '海棠精工', sector: '精密仪器', prices: [40,39.7,39.8,39.3,38.9,39.2],
      benchmark: [1250,1240,1235,1241,1220,1200], revised: 1260, units: 9, corrected: 8, prior: 10, capacity: 16 }
  };
  const dates = ['08.21','08.24','08.25','08.26','08.27','08.28'];
  const close = '2026-08-28 15:00';
  const announcement = '2026-08-28 18:00';
  const events = {
    index: '行业指数更正', delivery: '交付量更正', missing: '同期交付缺失，仅有销量',
    conflict: '两份同期记录冲突', zero: '同期交付修正为零', valid: '补齐有效同期记录'
  };
  const tools = {price:'个股行情',index:'行业指数',notes:'公告与经营记录'};
  const pct = (a,b)=> b ? Number(((a-b)/b*100).toFixed(2)) : null;
  const trend = value=>value===0 ? '持平' : (value>0?'上涨 ':'下跌 ')+Math.abs(value)+'%';
  function create(id) {
    return { id, asOf:'2026-08-31 07:40', days:5, mode:'prices', collected:[], revisions:{}, prior:'valid',
      decisions:{}, links:{}, history:[], edits:[], log:[], started:false, issue:'', earlier:false };
  }
  function record(t,note) { t.log.push({at:t.asOf, note}); }
  function run(t,method) {
    t.started=true;
    const add=method==='prices'?['price','index']:method==='all'?Object.keys(tools):[method];
    for(const key of add){
      if(!tools[key]) continue;
      if(!t.collected.includes(key)) t.collected.push(key);
      if(key==='notes') t.issue='';
      record(t,'已查 '+tools[key]);
    }
  }
  // A later correction can replace an earlier correction of the same record.
  // Use the latest state available at the requested cutoff, including missing data.
  function atCutoff(t) {
    if (!t.history?.length || !Object.values(t.revisions).some(at=>at>t.asOf)) return t;
    const previous=t.history.findLast(item=>item.asOf<=t.asOf);
    return {...t, revisions:previous?.revisions || {}, prior:previous?.prior || 'valid'};
  }
  function timeline(task) {
    const t=atCutoff(task);
    const c=companies[t.id];
    const start=dates.length-1-t.days;
    const slot=dates[start+1]+' — 08.28';
    const benchmark=c.benchmark.slice();
    if(t.revisions.index && t.revisions.index<=t.asOf) benchmark[benchmark.length-1]=c.revised;
    return {c,slot,prices:c.prices.slice(start),index:benchmark.slice(start),dates:dates.slice(start)};
  }
  function factsFor(t) {
    const {c,slot,prices,index,dates:days}=timeline(t);
    const facts=[];
    function add(id, title, value, unit, period, at, rev, excerpt) {
      if(!t.collected.includes(id==='price'||id==='index'?id:'notes')) return;
      if(at>t.asOf) return;
      const version = rev && rev<=t.asOf ? rev : at;
      facts.push({id, title, value, unit, period, at:version, origin:at,
        ref:[t.id,id,period,version,value].join('/'),
        text:excerpt||period+'，'+title+'为 '+value+' '+unit+'。'});
    }
    function quotes(id, label, points, unit) {
      add(id,label,pct(points.at(-1),points[0]),'%',slot,close,t.revisions[id],
        days[0]+' 前收 '+points[0]+' '+unit+'，08.28 收盘 '+points.at(-1)+' '+unit+'。');
    }
    quotes('price',c.name+'股价',prices,'元');
    quotes('index',c.sector+'指数',index,'点');
    add('delivery','本期交付量',t.revisions.delivery && t.revisions.delivery<=t.asOf?c.corrected:c.units,'万台','2026 年上半年',announcement,t.revisions.delivery);
    add('capacity','年产能',c.capacity,'万台','2026 年度','2026-03-20 10:00');
    const prior=t.revisions.prior;
    const condition=prior && prior<=t.asOf?t.prior:'valid';
    const last='2025 年上半年';
    if(condition!=='missing') add('prior','同期交付量',condition==='zero'?0:c.prior,'万台',last,'2025-08-25 17:00',prior);
    if(condition==='conflict') add('alternate','同期交付量（另一记录）',c.prior+1,'万台',last,prior);
    add('sales','同期销量',c.prior,'万台',last,'2025-08-27 18:00');
    return facts;
  }
  function view(task) {
    const t=atCutoff(task);
    const series=timeline(t);
    const facts=factsFor(t);
    const byId=Object.fromEntries(facts.map(f=>[f.id,f]));
    const {price,index,delivery,prior,alternate,capacity}=byId;
    const lines=[];
    const gap=price&&index&&price.period===index.period?Number((price.value-index.value).toFixed(2)):null;
    const relative=gap===null?'缺少可比行情':gap===0?'与行业持平':(gap>0?'高出 ':'落后 ')+Math.abs(gap)+' 个百分点';
    const period=t.days===5?'上周':'最近 '+t.days+' 个交易日';
    function line(id,text,deps,formula,problem='',reason='') {
      const links=t.links[id]||deps;
      const signature=deps.map(key=>byId[key]?.ref||'').join('|');
      const valid=links.length===deps.length&&deps.every(key=>links.includes(key)&&byId[key]);
      const decision=t.decisions[id];
      const enabled=valid&&(!problem||problem==='计算不适用');
      const approved=enabled&&decision?.signature===signature&&decision.action==='confirm';
      const state=approved?'已确认':decision?.action==='return'?'已退回':(!valid&&!problem?'关联不符':problem||'待确认');
      lines.push({id,text,deps,links,signature,formula,enabled,approved,state,reason});
    }
    if(gap!==null){
      line('market',period+'个股'+trend(price.value)+'，行业指数'+trend(index.value)+'。',['price','index'],
        '（期末收盘 ÷ 前收 − 1）× 100%。个股 '+price.value+'%，行业 '+index.value+'%。');
      line('relative',period+'公司'+(gap>0?'跑赢所属行业':gap<0?'跑输所属行业':'与行业持平')+'。',['price','index'],
        price.value+'% − ('+index.value+'%) = '+gap+' 个百分点。');
    }
    let yoy=null;
    if(delivery){
      line('delivery','2026 年上半年交付量为 '+delivery.value+' 万台。',['delivery'],'按本期有效公告直接引用。');
      let problem='', reason='';
      if(!prior) {problem='待补证'; reason='缺少同期交付记录，销量不能替代交付量。';}
      else if(alternate) {
        problem='来源冲突';
        reason=[prior,alternate].map(f=>f.value+' 万台对应 '+pct(delivery.value,f.value)+'%').join('，')+'。请核定有效记录。';
      } else if(prior.value===0) {problem='计算不适用'; reason='分母为零，仅可确认绝对量表述。';}
      else yoy=pct(delivery.value,prior.value);
      const absolute=problem==='计算不适用';
      const text=absolute?'交付量由零增至 '+delivery.value+' 万台。':yoy===null?'交付量同比暂不可用。':
        '交付量较上年同期'+(yoy===0?'持平':(yoy>0?'增长 ':'下降 ')+Math.abs(yoy)+'%')+'。';
      line('yoy',text,['delivery','prior'],yoy===null?reason:
        '（'+delivery.value+' − '+prior.value+'）÷ '+prior.value+' × 100% = '+yoy+'%',problem,reason);
      line('capacity','公司年产能为 '+capacity.value+' 万台。',['capacity'],'年产能取自独立资料，不随交付量更正。');
    }
    return {...series, facts, lines, byId, gap, relative, period, yoy, afterClose:!!delivery&&delivery.origin>close};
  }
  function checkpoint(t) {
    t.edits.push(cloneData({links:t.links,decisions:t.decisions}));
    if(t.edits.length>50)t.edits.shift();
  }
  function review(t,id,action) {
    const row=view(t).lines.find(r=>r.id===id);
    if(!row||action==='confirm'&&!row.enabled)return;
    checkpoint(t);
    t.decisions[id]={action,signature:row.signature};
    record(t,(action==='confirm'?'确认 · ':'退回 · ')+row.text);
  }
  function bind(t,id,keys) {
    const v=view(t);
    if(!v.lines.some(r=>r.id===id)) return;
    checkpoint(t);
    t.links[id]=Array.from(new Set(keys.filter(k=>v.byId[k])));
    delete t.decisions[id];
    record(t,'调整关联 · '+v.lines.find(r=>r.id===id).text);
  }
  function undo(t) {
    if(!t.edits.length)return false;
    Object.assign(t,t.edits.pop());
    record(t,'撤销上一次编辑');
    return true;
  }
  function update(t,key) {
    if(!Object.hasOwn(events,key)&&!/^days[135]$/.test(key))return;
    const before=view(t);
    const {history,edits,...snapshot}=t;
    history.push(cloneData(snapshot));
    edits.length=0;
    if(key.startsWith('days')) {
      t.days=Number(key.slice(-1));
      record(t,'变更观察区间 · 重新计算行情及行业对照');
    } else {
      const next=Math.max(Date.parse('2026-08-31T07:52:00Z'), Date.parse(t.asOf.replace(' ','T')+':00Z')+60000);
      t.asOf=new Date(next).toISOString().slice(0,16).replace('T',' ');
      if(key==='delivery'||key==='index') t.revisions[key]=t.asOf;
      else {t.revisions.prior=t.asOf; t.prior=key;}
      record(t,events[key]+(key==='index'?' · 重新计算行业指数及相对表现':' · 重新核对相关经营记录'));
    }
    const after=view(t);
    for(const row of after.lines){
      const previous=before.lines.find(r=>r.id===row.id);
      if(previous?.signature!==row.signature || previous?.reason!==row.reason) delete t.decisions[row.id];
    }
  }
  function body(t) {
    const v=view(t);
    const sentences=v.lines.filter(r=>r.approved).map(r=>r.text);
    if(!sentences.length)return '';
    return [v.c.name+' · '+v.slot+'（模拟简报，截至 '+t.asOf+'）',...sentences].join('\n');
  }
  return {create,companies,events,run,view,review,bind,undo,update,body,timeline,close,announcement};
})();

if (typeof document !== 'undefined' && document.querySelector) initResearchDesk(StockResearch.desk);

function initResearchDesk(model) {
  const el = id=>document.getElementById(id);
  const desk = el('desk');
  if (!desk) return;
  const tasks = new Map();
  let task = model.create('lan');
  tasks.set(task.id,task);
  let zone='chat', historical=null, noticeTimer;
  const tabs=Array.from(document.querySelectorAll('.tab-btn'));
  const legacy=()=>!document.body.classList.contains('in-desk');
  const btn=(action,label,kind='',key='',disabled=false)=>`<button type="button" class="d-btn ${kind}" data-do="${action}" data-key="${key}" ${disabled?'disabled':''}>${label}</button>`;
  const opt=(key,label,selected)=>`<option value="${key}" ${selected?'selected':''}>${label}</option>`;
  const optionList=(values,selected)=>Object.entries(values).map(([key,label])=>opt(key,label,String(selected)===key)).join('');
  const names=Object.fromEntries(Object.entries(model.companies).map(([key,c])=>[key,c.name]));
  const toolLabels={price:'个股行情',index:'行业基准',notes:'经营资料'};
  function notify(text) {
    const node=el('deskNotice');
    clearTimeout(noticeTimer);
    node.textContent=text;
    noticeTimer=setTimeout(()=>node.textContent='',3000);
  }
  function quoteChart(data,ids) {
    const series=ids.map(id=>{
      const samples=id==='price'?data.prices:data.index;
      return {label:id==='price'?data.c.name:data.c.sector+'指数',color:id==='price'?'var(--blue)':'var(--clay)',
        points:samples.map(p=>Number(((p/samples[0]-1)*100).toFixed(2)))};
    });
    const values=series.flatMap(s=>s.points);
    const lo=Math.floor(Math.min(...values)/2)*2;
    const hi=Math.max(lo+2,Math.ceil(Math.max(...values)/2)*2);
    const x=i=>48+430*i/(data.dates.length-1);
    const y=v=>202-(v-lo)*174/(hi-lo);
    const grid=Array.from({length:1+(hi-lo)/2},(_,i)=>{
      const n=lo+i*2;
      return `<path d="M48 ${y(n)}H478" stroke="var(--rule)" stroke-dasharray="${n?'4 4':'none'}"/><text x="34" y="${y(n)+5}" text-anchor="end">${n}%</text>`;
    }).join('');
    const paths=series.map(s=>{
      const path=s.points.map((v,i)=>`${i?'L':'M'}${x(i)} ${y(v)}`).join('');
      return `<path d="${path}" fill="none" stroke="${s.color}" stroke-width="3" stroke-linejoin="round"/>`+
        s.points.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="var(--paper)" stroke="${s.color}" stroke-width="2.6"><title>${s.label} · ${data.dates[i]} · ${v}%</title></circle>`).join('');
    }).join('');
    const ticks=data.dates.map((d,i)=>`<text y="232" x="${x(i)}" text-anchor="middle">${d}</text>`).join('');
    return `<figure class="d-chart"><figcaption>${series.map(s=>`<span style="color:${s.color}">${s.label} <strong>${s.points.at(-1)>0?'+':''}${s.points.at(-1)}%</strong></span>`).join('')}</figcaption>
      <svg role="img" aria-label="以 ${data.dates[0]} 收盘为基准的累计涨跌幅" viewBox="0 0 510 246">${grid}${paths}${ticks}</svg>
      <details><summary>查看收盘记录 · 首列为前收基准</summary><table><thead><tr><th>日期</th>${data.dates.map(d=>'<th>'+d+'</th>').join('')}</tr></thead>
      <tbody>${ids.map(id=>`<tr><th>${id==='price'?'元':'点'}</th>${(id==='price'?data.prices:data.index).map(v=>'<td>'+v+'</td>').join('')}</tr>`).join('')}</tbody></table></details></figure>`;
  }
  function toolbar(t) {
    const frozen=historical!==null;
    const versions=task.history.map((h,i)=>opt(i,'历史 V'+(i+1)+' · '+h.asOf.slice(-5),historical===i)).join('');
    return `<div class="d-bar">
      <label>研究对象<select id="deskCompany">${optionList(names,t.id)}</select></label>
      <label>观察区间<select id="deskDays" ${frozen?'disabled':''}>${optionList({'5':'08.24 — 08.28','3':'08.26 — 08.28','1':'08.28 · 最近一日'},t.days)}</select></label>
      <span class="d-date">资料截至 <b>${t.asOf}</b></span>
      ${versions?`<label>版本<select id="deskVersion">${versions}${opt('current','当前 V'+(task.history.length+1),!frozen)}</select></label>`:''}
      ${frozen?btn('current','回到当前稿','primary'):t.started?btn('reset','重置本任务','bare'):''}
    </div>`;
  }
  function intro(t,v) {
    const choices=[['prices','行情与行业表现','先查收盘数据，再按需补查'],['all','行情、行业与公告','同步调取交付记录，核对事件时间'],['manual','手动研究','自行选择工具，逐项加入依据']];
    return `<div class="d-intro">
      <div class="d-plan">
        <h2>${v.c.name}${v.period}的股价表现如何？<br>半年交付公告能解释这次${v.prices.at(-1)>v.prices[0]?'上涨':'下跌'}吗？</h2>
        <p>为周一晨会准备简报。先选调查范围，再核对结论依据。</p>
        <fieldset><legend>本次先调查什么？</legend>${choices.map(([key,label,note])=>`<label><input type="radio" name="plan" value="${key}" ${key===t.mode?'checked':''}><span><b>${label}</b><small>${note}</small></span></label>`).join('')}</fieldset>
        <button class="d-btn primary start" data-do="start" data-demo-start>开始研究 <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 10h15m-6-6 6 6-6 6"/></svg></button>
        <small class="d-limit">虚构公司与固定快照 · 模拟 Agent · 浏览器本地计算</small>
      </div>
      <div class="d-preview">
        <div class="d-heading"><h3>市场快照</h3><span>预览 · 未加入研究</span></div>
        ${quoteChart(v,['price','index'])}
        <p class="d-caption">${v.c.sector}行业 · 以 ${v.dates[0]} 收盘为比较基准</p>
        <div class="d-outline"><h3>本次交付</h3>
        <p>一份带逐句依据的晨会简报。形成初稿后，可以模拟数据更正，检查哪些结论仍然成立。</p></div>
      </div>
    </div>`;
  }

  function registry(t,v,frozen) {
    const rows=v.facts.map(f=>`<details class="d-source" id="d-src-${f.id}"><summary>${f.title} <b>${f.value} ${f.unit}</b></summary>
      <p>${f.text}</p><small>${v.c.name} · ${f.period}<br>${f.at===f.origin?'发布':'更新'} ${f.at}${f.id==='sales'?' · 不可替代交付量':''}</small>
      </details>`).join('');
    const gaps=[];
    for (const key of Object.keys(toolLabels)) if(!t.collected.includes(key)) gaps.push('未查'+toolLabels[key]);
    if(v.afterClose) gaps.push(t.earlier?'补查未命中更早披露，原因仍待核查。':'公告发布晚于收盘，不能确认涨跌原因。');
    for(const r of v.lines) if(!r.enabled) gaps.push(r.state+' · '+(r.reason||'请调整引用'));
    return `<aside class="d-aside">${btn('top','返回任务','bare d-back')}${frozen?'':updates(t)}<h3>已选依据 <span>${v.facts.length}</span></h3>${rows||'<p>尚未选择资料。</p>'}
      <h3>待核查项</h3>${gaps.map(g=>'<p>'+g+'</p>').join('')||'<p>暂无缺项。</p>'}</aside>`;
  }
  function updates(t) {
    const options=Object.entries(model.events).filter(([key])=>{
      if(key==='index')return t.collected.includes('index')&&!t.revisions.index;
      if(!t.collected.includes('notes'))return false;
      if(key==='delivery')return !t.revisions.delivery;
      return key!==t.prior;
    });
    if(!options.length)return '';
    return `<div class="d-updates"><label>模拟资料更新<select id="deskUpdate"><option value="">选择更正或异常…</option>${options.map(([key,label])=>opt(key,label,false)).join('')}</select></label>
      <small>选择后保存历史稿，受影响的句子需重新确认。</small></div>`;
  }
  function inquiry(t,v) {
    const manual=t.mode==='manual';
    const actions=manual?`<div class="d-actions">${[['price','manualPrice'],['index','manualIndex'],['notes','manualNotes']].map(([key,action])=>btn(action, (t.collected.includes(key)?'重查':'查')+toolLabels[key])).join('')}</div>`:'';
    let msg='';
    if(!v.byId.delivery) {
      msg=`<h3>${t.issue==='failure'?'补查失败，请重试':manual?'选择研究工具':t.issue==='skip'?'已保留公告缺口':'建议补查公告与经营数据'}</h3>
      <p>${t.issue==='failure'?'模拟资料读取失败，已保留行情结果。':'仅凭行情无法判断涨跌原因。需要核对公告发布时间、交付量和上年同期记录。'}</p>
      ${manual?'':`<div class="d-actions">${btn('supplement',t.issue==='failure'?'重试补查':'补查公告与经营数据','primary')}${t.issue?'':btn('skip','暂不补查')+btn('fail','模拟补查失败','bare')}</div>`}`;
    } else {
      msg=`<h3>事件时间线</h3>
        <div class="d-times"><p><b>08.28 15:00</b>市场收盘</p><p><b>08.28 18:00</b>半年交付公告发布</p>${t.revisions.delivery?`<p><b>08.31 ${t.revisions.delivery.slice(-5)}</b>交付量更正</p>`:''}</div>
        <p>${v.afterClose?'公告发布时间晚于收盘，现有资料无法证明它推动了此前的股价变化。':''}</p>
        ${t.earlier?'<p>未检索到更早披露，无法排除其他市场预期。</p>':btn('earlier','补查更早资料','bare')}`;
    }
    return `<section class="d-query">${msg}${actions}</section>`;
  }
  function trace(t) {
    return `<ol class="d-log">${t.log.slice().reverse().map(item=>`<li><time>${item.at.slice(-5)}</time>${escHtml(item.note)}</li>`).join('')}</ol>`;
  }
  function report(t,v,frozen) {
    const count=v.lines.filter(r=>r.approved).length;
    const before=!frozen&&t.history.length?model.view(t.history.at(-1)):null;
    const lines=v.lines.map((r,i)=>{
      const prev=before?.lines.find(row=>row.id===r.id);
      const changed=prev && (prev.signature!==r.signature||prev.reason!==r.reason);
      const refs=r.links.map(key=>v.byId[key]).filter(Boolean);
      const controls=frozen?'':`<div class="d-actions">
        ${btn('confirm',r.approved?'已确认':r.state==='计算不适用'?'确认绝对量':'确认',r.approved?'bare':'',r.id,r.approved||!r.enabled)}
        ${btn('return','退回','bare',r.id,r.state==='已退回')}
        </div>`;
      return `<div class="d-line" data-line="${r.id}">
        <div class="d-linehead"><h4>${i+1}. ${r.text}</h4><span class="${r.approved?'ok':''}">${r.state}</span></div>
        ${changed?`<div class="d-diff">上版 · ${prev.text} ${prev.reason}</div>`:''}
        <p>${r.formula}</p>
        <div class="d-actions d-row">${refs.map(f=>btn('source',f.title,'ref',f.id)).join('')}${controls}</div>
        ${frozen?'':`<details class="d-bind"><summary>调整依据 · ${refs.length} 项</summary><p>请选择直接支持这句话的全部资料。取消勾选可解除关联。</p>
          ${v.facts.map(f=>`<label><input type="checkbox" value="${f.id}" ${r.links.includes(f.id)?'checked':''}>${f.title} · ${f.value} ${f.unit}</label>`).join('')}
          ${btn('bind','保存关联','',r.id)}</details>`}</div>`;
    }).join('');
    return `<div class="d-heading"><h3>逐句核对 · ${count} / ${v.lines.length} 已确认</h3>${frozen?'历史只读':btn('undo','撤销编辑','bare','',!t.edits.length)}</div>
      ${lines||'<p>请先调取行情及基准，或查阅经营资料。</p>'}
      <div class="d-output"><div class="d-heading"><h3>${frozen?'历史简报':'已确认正文'}</h3>${frozen?'':btn('copy','复制已确认正文','primary','',!count)}</div>
        <div id="deskBody" tabindex="0">${model.body(t)||'尚未确认任何句子。'}</div>
        <small>${v.afterClose?'发布晚于收盘，公告与行情的因果关系未证实。':'尚未核实公告与行情的关系。'}此项不进入正文。</small></div>
      <a class="d-read" href="../blog/posts/enterprise-ai-wiki.html#section-5" target="_blank" rel="noopener">延伸阅读 · 资料更新后，已有判断还成立吗？</a>`;
  }
  function pane(t,v,frozen) {
    const ids=['price','index'].filter(id=>v.byId[id]);
    const chart=ids.length?quoteChart(v,ids):'';
    const jump=!frozen&&v.lines.length?btn('report','核对研究稿',v.afterClose?'primary':''):'';
    const query=frozen?'':inquiry(t,v);
    switch(zone) {
      case 'report':return report(t,v,frozen)+(!frozen&&t.collected.length<3?query:'');
      case 'agent':return `<h3>${t.mode==='manual'?'手动研究':'模拟 Agent · 调查计划'}</h3><p>${Object.keys(toolLabels).map(k=>toolLabels[k]+'（'+(t.collected.includes(k)?'已查':'待查')+'）').join(' · ')}</p>${query}${jump}<h3>执行记录</h3>${trace(t)}`;
      case 'compliance':return `<h3>本次引用检查</h3><p>${v.lines.filter(r=>r.approved).length} 句确认，${v.lines.filter(r=>!r.enabled).length} 句缺少可用依据。已确认仅代表当前样例的人工判断。</p>
        ${v.lines.map(r=>`<p>${r.text} · ${r.state}<small>${r.links.map(key=>v.byId[key]?.title||'来源缺失').join(' + ')||'未绑定'}</small></p>`).join('')}
        <h3>资料与人工操作</h3>${trace(t)}${jump}`;
      case 'radar':return `<h3>${v.c.sector} · 相对表现线索</h3><p>${v.gap===null?'请补查同一时段的行情与基准。':v.gap>0?'个股表现强于行业，需调查同期事件。':v.gap===0?'与行业持平。':'个股表现弱于行业，不再列为跑赢线索。'}</p>${chart}${query}${jump}`;
      case 'diagnosis':return `<h3>经营与市场证据</h3><p>${v.lines.map(r=>r.text).join(' ')||'等待调取资料。'}</p>
        <p>${v.lines.find(r=>r.id==='yoy')?.formula||'未核实同比口径。'} 情绪及估值缺少同源资料，暂不评级。</p>${query}${jump}`;
      default:return `<div class="d-heading"><h3>区间表现</h3><span>${v.slot} · 前收 ${v.dates[0]}</span></div>${chart}${query}${jump}`;
    }
  }

  function paint(focus='',top=false) {
    task.lastZone=zone;
    const frozen=historical!==null;
    const t=frozen?task.history[historical]:task;
    const v=model.view(t);
    for(const tab of tabs) {
      const active=t.started && tab.dataset.tab===zone;
      tab.classList.toggle('active',active);
      tab.setAttribute('aria-pressed',String(active));
    }
    const heading=frozen?'历史稿 · 仅供复核':(t.mode==='manual'?'手动研究':'模拟 Agent')+' · '+tabs.find(b=>b.dataset.tab===zone).textContent;
    const summary=`<div class="d-summary"><div><small>${heading}</small><h2 tabindex="-1" id="deskTitle">${v.c.name} · ${zone==='report'?'晨会简报':v.period+'研究'}</h2></div>
      <div class="d-relative">${v.gap===null?'等待可比行情':v.c.sector+'指数对照'}<b>${v.relative}</b></div></div>`;
    const quick=t.started?'<div class="d-quick">'+btn('files',frozen?'查阅依据':'依据与更正')+(zone==='report'?btn('body','查看正文','bare'):v.lines.length&&!frozen?btn('report','核对研究稿','primary'):'')+'</div>':'';
    const taskHTML=t.started?summary+`<div class="d-work"><div class="d-content">${pane(t,v,frozen)}</div>${registry(t,v,frozen)}</div>`:intro(t,v);
    desk.innerHTML=toolbar(t)+quick+taskHTML+'<dialog id="deskReader" aria-label="引用依据"></dialog>'+`<footer>虚构资料与固定快照 · 本地检索与计算 · AI 判断及初始关联预设 · 仅本页有效 · 不构成投资建议</footer>`;
    if(top)window.scrollTo(0,0);
    const target=focus?desk.querySelector(focus):null;
    if(target) target.focus({preventScroll:top});
  }
  function switchMode(classic,name='chat'){
    const demo=el('dataModeDemo');
    const wasLegacy=legacy();
    document.body.classList.toggle('in-desk',!classic);
    el('taskMode').setAttribute('aria-pressed',String(!classic));
    el('legacyMode').setAttribute('aria-pressed',String(classic));
    if(classic){
      document.querySelector('.mode-switch').prepend(demo);
      switchTab(name);
      tabs.forEach(tab=>tab.setAttribute('aria-pressed',String(tab.dataset.tab===name)));
    }else{
      if(wasLegacy)setDataMode('demo');
      el('deskBadge').append(demo);
      paint();
    }
    window.scrollTo(0,0);
  }
  el('taskMode').onclick=()=>switchMode(false);
  el('legacyMode').onclick=()=>switchMode(true,zone);
  el('dataModeDemo').addEventListener('click',()=>{
    if(!legacy())notify('固定样本只在本页运行。独立工具的数据与当前研究任务分开。');
  });
  for(const tab of tabs)tab.addEventListener('click',()=>{
    if(legacy()||!task.started){switchMode(true,tab.dataset.tab);return;}
    zone=tab.dataset.tab;
    paint('',true);
  });
  desk.addEventListener('change',event=>{
    const input=event.target;
    if(input.name==='plan'){ task.mode=input.value;return; }
    if(input.type==='checkbox') return;
    if(input.id==='deskCompany'){
      if(!tasks.has(input.value)) tasks.set(input.value,model.create(input.value));
      task=tasks.get(input.value);
      historical=null;
      zone=task.lastZone||'chat';
    }else if(input.id==='deskVersion'){
      historical=input.value==='current'?null:Number(input.value);
    }else if(input.id==='deskDays'){
      if(task.started)model.update(task,'days'+input.value);
      else task.days=Number(input.value);
    }else if(input.id==='deskUpdate'&&input.value){
      model.update(task,input.value);
      notify('已应用'+model.events[input.value]+'，旧稿已保留。');
    }
    paint(input.id==='deskUpdate'?'#deskTitle':'#'+input.id,true);
  });
  desk.addEventListener('click',async event=>{
    const button=event.target.closest('[data-do]');
    if(!button)return;
    const {do:action,key}=button.dataset;
    if(action==='source'){
      const t=historical===null?task:task.history[historical];
      const fact=model.view(t).byId[key];
      const reader=el('deskReader');
      reader.innerHTML='<h3>'+fact.title+'</h3><p>'+fact.text+'</p><p>'+names[t.id]+' · '+fact.period+'</p><small>来源时间 '+fact.at+' · 原始发布 '+fact.origin+'</small>'+btn('closeReader','返回原句','primary');
      reader.showModal();
      return;
    }
    if(action==='closeReader'){el('deskReader').close();return;}
    if(action==='body'){el('deskBody').focus();return;}
    if(action==='files'){
      const dest=desk.querySelector('.d-aside');
      dest.tabIndex=-1;
      dest.focus({preventScroll:true});
      dest.scrollIntoView({block:'start'});
      return;
    }
    if(action==='top'){el('deskTitle').focus();window.scrollTo(0,0);return;}
    if(action==='current'){ historical=null;paint('#deskTitle',true);return; }
    if(historical!==null)return;
    if(action==='copy'){
      try{
        await navigator.clipboard.writeText(model.body(task));
        notify('已复制当前确认的正文');
      }catch{
        const text=el('deskBody');
        if(text){text.focus();window.getSelection().selectAllChildren(text);}
        notify('请使用系统复制功能复制已选正文。');
      }
      return;
    }
    if(action==='reset'){
      task=model.create(task.id);
      tasks.set(task.id,task);
      zone='chat';
      paint('[data-demo-start]',true);
      return;
    }
    const methods={start:task.mode,supplement:'notes',manualPrice:'price',manualIndex:'index',manualNotes:'notes'};
    if(methods[action]){
      model.run(task,methods[action]);
      if(action==='start')zone=task.mode==='manual'?'agent':'chat';
      paint('#deskTitle',true);
      return;
    }
    if(action==='report'){ zone='report';paint('#deskTitle',true);return; }
    if(action==='skip'||action==='fail'){
      task.issue=action==='skip'?'skip':'failure';
      task.log.push({at:task.asOf,note:action==='skip'?'保留缺口':'模拟补查失败 · 未新增依据'});
    }
    if(action==='earlier'){
      const hits=model.view(task).facts.filter(f=>f.id==='delivery'&&f.origin<=model.close);
      task.earlier=!hits.length;
      task.log.push({at:task.asOf,note:'收盘前本期交付披露 · '+hits.length+' 条'});
    }
    if(action==='bind'){
      const ids=Array.from(button.closest('details').querySelectorAll('input:checked'),box=>box.value);
      model.bind(task,key,ids);
      notify('已更新关联，请重新确认。');
    }
    if(action==='confirm'||action==='return')model.review(task,key,action);
    if(action==='undo')model.undo(task);
    paint(key?'[data-line="'+key+'"] summary':action==='undo'?'[data-do=undo]':'[data-do=supplement]');
  });
  switchMode(false);
}

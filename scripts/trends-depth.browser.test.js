'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { chromium } = require('@playwright/test');

const { BLOCKED_BROWSER_PORTS, createStaticServer } = require('./equivalence/servers');

const repoRoot = path.resolve(__dirname, '..');
const dataPath = path.join(repoRoot, 'tools', 'trends', 'data', 'trends.json');
const screenshotDir = process.env.TRENDS_SCREENSHOT_DIR;

async function capture(page, name, options = {}) {
  if (screenshotDir) {
    fs.mkdirSync(screenshotDir, { recursive: true });
    await page.screenshot({ path: path.join(screenshotDir, name), ...options });
  }
}

function startServer() {
  return new Promise((resolve, reject) => {
    const server = createStaticServer({ rootDir: repoRoot, label: 'trends-depth' });
    server.once('error', reject);
    const listen = () => server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') return reject(new Error('server did not receive a TCP address'));
      if (BLOCKED_BROWSER_PORTS.has(address.port)) return server.close(listen);
      resolve({ server, url: `http://127.0.0.1:${address.port}` });
    });
    listen();
  });
}

function stopServer(server) {
  return new Promise(resolve => server.close(resolve));
}

function frozenClock(iso = '2026-08-30T12:00:00.000Z') {
  const fixed = Date.parse(iso);
  const OriginalDate = Date;
  class FrozenDate extends OriginalDate {
    constructor(...args) {
      super(...(args.length ? args : [fixed]));
    }
    static now() { return fixed; }
    static parse(value) { return OriginalDate.parse(value); }
    static UTC(...args) { return OriginalDate.UTC(...args); }
  }
  window.Date = FrozenDate;
}

function resolveBrowserExecutable(env = process.env, fileExists = fs.existsSync) {
  if (env.PLAYWRIGHT_EXECUTABLE_PATH) return env.PLAYWRIGHT_EXECUTABLE_PATH;
  const roots = [env.LOCALAPPDATA, env.PROGRAMFILES, env['PROGRAMFILES(X86)']].filter(Boolean);
  const candidates = roots.map(root => path.join(root, 'Microsoft', 'Edge', 'Application', 'msedge.exe'));
  return candidates.find(candidate => fileExists(candidate)) || null;
}

test('browser launcher honors PLAYWRIGHT_EXECUTABLE_PATH and local Edge fallback', () => {
  assert.equal(
    resolveBrowserExecutable({ PLAYWRIGHT_EXECUTABLE_PATH: 'C:\\custom\\browser.exe' }, () => false),
    'C:\\custom\\browser.exe',
  );
  const fallback = resolveBrowserExecutable(
    { LOCALAPPDATA: 'C:\\Users\\tester\\AppData\\Local' },
    candidate => candidate.endsWith(path.join('Microsoft', 'Edge', 'Application', 'msedge.exe')),
  );
  assert.equal(fallback, path.join('C:\\Users\\tester\\AppData\\Local', 'Microsoft', 'Edge', 'Application', 'msedge.exe'));
});

test('trends v2 page renders research states, keyboard actions and recoverable load errors', { timeout: 45000 }, async () => {
  const { server, url } = await startServer();
  let browser;
  const pageErrors = [];
  const originalData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  const noResultData = structuredClone(originalData);
  noResultData.boards.forEach(board => board.items.forEach(item => { item.actions = ['watch']; }));
  const longTitleData = structuredClone(originalData);
  longTitleData.boards[0].items[0].title = '这是一个很长的信号标题，用来确认窄屏卡片会自然换行而不会把页面撑出横向滚动条';
  const metricData = structuredClone(originalData);
  const metricBoard = metricData.boards[0];
  metricBoard.source.as_of = '2026-05-18';
  metricBoard.items[0].metrics.push({
    ...metricBoard.items[0].metrics[0],
    label: '独立口径示例', value: '42', kind: 'proxy', as_of: '2026-05-17',
    source_url: 'https://example.org/metric/42', definition: '测试口径。', caveat: '仅作回归测试。',
  });
  const factsVerifiedData = structuredClone(originalData);
  factsVerifiedData.collection_mode = 'manual_fact_reviewed';
  factsVerifiedData.verification_level = 'manual_fact_reviewed';
  factsVerifiedData.review_scope = 'facts_verified';
  factsVerifiedData.facts_verified_at = '2026-08-30';
  factsVerifiedData.method.evidence_policy = 'judgment.evidence records fact-checked source support, not causal proof.';
  factsVerifiedData.boards.forEach(board => board.items.forEach(item => {
    item.verification_level = 'manual_fact_reviewed';
  }));
  const freshnessData = structuredClone(originalData);
  freshnessData.reviewed_at = freshnessData.as_of;
  let fixture = 'good';
  try {
    const executablePath = resolveBrowserExecutable();
    browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await context.addInitScript(frozenClock);
    await context.route(requestUrl => requestUrl.origin !== url, route => route.abort());
    await context.route('**/tools/trends/data/trends.json', async route => {
      if (fixture === '404') return route.fulfill({ status: 404, contentType: 'text/plain', body: 'missing' });
      if (fixture === 'invalid') return route.fulfill({ status: 200, contentType: 'application/json', body: '{not-json' });
      if (fixture === 'empty') {
        const empty = structuredClone(originalData);
        empty.boards[0].items = [];
        return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(empty) });
      }
      if (fixture === 'no-result') return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(noResultData) });
      if (fixture === 'long-title') return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(longTitleData) });
      if (fixture === 'metric') return route.fulfill({ json: metricData });
      if (fixture === 'facts-verified') return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(factsVerifiedData) });
      return route.continue();
    });
    const page = await context.newPage();
    page.on('pageerror', error => pageErrors.push(error.message));

    await page.goto(`${url}/tools/trends/index.html`, { waitUntil: 'domcontentloaded' });
    await page.locator('#app[data-state="ready"]').waitFor();
    assert.match(await page.locator('#snapshot-status').textContent(), /历史快照，不代表当前热度/);
    assert.equal(await page.locator('#verification-status').textContent(), '本轮仅结构检查');
    assert.match(await page.locator('#snapshot-dates').textContent(), /快照观察 2026-05-19 · 契约\/结构复核 2026-08-30/);
    assert.match(await page.locator('#historical-caveat').textContent(), /本轮仅结构检查.*事实未重验/);
    assert.doesNotMatch(await page.locator('body').textContent(), /Claude 点评|Codex 点评|最新|manual_reviewed|manual_fact_reviewed|candidate/);
    assert.ok(await page.locator('.signal-meta').first().evaluate(meta => {
      const text = meta.textContent || '';
      return /快照观察 2026-05-19/.test(text) && /本轮仅结构检查.*事实未重验/.test(text) && /仅结构检查/.test(text);
    }));
    assert.doesNotMatch(await page.locator('.signal-meta').first().textContent(), /manual_reviewed|manual_fact_reviewed|candidate/);
    assert.match(await page.locator('.judgment-toggle').first().textContent(), /展开我的判断/);
    const cards = page.locator('.signal-card:visible');
    const signalIds = () => cards.evaluateAll(entries => entries.map(entry => entry.dataset.signalId));
    assert.deepEqual(await signalIds(), originalData.boards[0].items.map(item => item.id));
    assert.equal(await page.locator('.signal-card.featured').getAttribute('data-signal-id'), originalData.featured_id);
    assert.match(await page.locator('.signal-card.featured').innerText(), /核心信号/);
    assert.ok(await page.locator('#action-filter').evaluate(control => control.getBoundingClientRect().bottom <= innerHeight));
    assert.equal(await page.locator('[role="tab"][data-board-id]').count(), 5);
    assert.equal(await page.locator('.info-brand[href="../../index.html#tools"]').count(), 1);
    assert.equal(await page.locator('nav[data-workflow-nav]').count(), 1);
    assert.equal(await page.locator('link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"]').count(), 0);
    assert.ok(await page.evaluate(() => [...document.styleSheets].some(sheet =>
      sheet.href?.endsWith('/assets/css/information-tools.css') && sheet.cssRules.length > 0)));
    assert.equal(await page.locator('#workflow .workflow-step').count(), 4);
    assert.deepEqual(await page.locator('#workflow .workflow-title').allTextContents(), ['信源', '信号', '分析', '方法']);
    assert.deepEqual(await page.locator('#workflow .workflow-step').evaluateAll(links => links.map(link => link.getAttribute('href'))), [
      '../radar/index.html', '../trends/index.html', '../ai-insights/index.html', '../agent-hub/index.html',
    ]);
    assert.equal(await page.locator('[aria-current="step"]').count(), 1);
    assert.equal(await page.locator('[aria-current="step"]').getAttribute('id'), 'workflow-nav-trends');
    assert.equal(await page.locator('#workflow-nav a').count(), 4);
    fixture = 'facts-verified';
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#app[data-state="ready"]').waitFor();
    assert.equal(await page.locator('#verification-status').textContent(), '事实逐条核验');
    assert.match(await page.locator('#historical-caveat').textContent(), /事实核验截至 2026-08-30/);
    assert.doesNotMatch(await page.locator('body').innerText(), /本轮仅结构检查|历史事实未重验/);
    assert.match(await page.locator('.judgment-panel').first().textContent(), /事实核验记录/);
    assert.doesNotMatch(await page.locator('body').textContent(), /manual_reviewed|manual_fact_reviewed|candidate/);
    fixture = 'good';
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#app[data-state="ready"]').waitFor();
    await capture(page, 'desktop-default.png');

    const boardTabs = page.locator('[role="tab"][data-board-id]');
    await boardTabs.first().focus();
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.boardId), await boardTabs.nth(1).getAttribute('data-board-id'));
    await page.keyboard.press('Enter');
    assert.equal(await boardTabs.nth(1).getAttribute('aria-selected'), 'true');
    assert.equal(await page.evaluate(() => document.activeElement.dataset.boardId), 'product-hunt');
    await page.locator('#action-filter').selectOption('adopt');
    assert.deepEqual(await signalIds(), ['signal-product-hunt-03']);
    assert.deepEqual(await boardTabs.locator('.board-count').allTextContents(), ['2', '1', '1', '1', '1']);
    assert.match(await page.locator('#result-count').innerText(), /评估落地.*1.*5/);
    await boardTabs.nth(1).press('Home');
    assert.deepEqual(await signalIds(), ['signal-github-ai-03', 'signal-github-ai-06']);
    await page.keyboard.press('ArrowRight');
    assert.deepEqual(await signalIds(), ['signal-product-hunt-03']);
    assert.equal(await page.evaluate(() => document.activeElement.dataset.boardId), 'product-hunt');

    await page.locator('#action-filter').selectOption('deep_dive');
    assert.deepEqual(await signalIds(), ['signal-product-hunt-01', 'signal-product-hunt-04']);
    await page.locator('.signal-card').first().waitFor();
    assert.ok(await page.locator('.signal-card').evaluateAll(cards => cards.every(card => card.dataset.actions.split(' ').includes('deep_dive'))));

    const judgmentToggle = page.locator('.judgment-toggle').first();
    const judgmentId = await judgmentToggle.getAttribute('aria-controls');
    assert.equal(await judgmentToggle.getAttribute('aria-expanded'), 'false');
    await judgmentToggle.click();
    assert.equal(await judgmentToggle.getAttribute('aria-expanded'), 'true');
    assert.equal(await page.locator(`#${judgmentId}`).isVisible(), true);
    const judgmentText = await page.locator(`#${judgmentId}`).innerText();
    assert.match(judgmentText, /变化[\s\S]*历史观察记录（非独立证据）[\s\S]*影响[\s\S]*不确定性[\s\S]*下一步[\s\S]*下一研究问题/);
    const judgment = originalData.boards[1].items[0].judgment;
    assert.ok(judgmentText.includes(judgment.next_step) && judgmentText.includes(judgment.next_question));
    assert.ok(await page.locator('a[target="_blank"]').evaluateAll(links => links.every(link => /^https:\/\//.test(link.href) && /noopener/.test(link.rel) && /noreferrer/.test(link.rel))));
    await capture(page, 'desktop-filter-expanded.png');

    await page.locator('#view-tab-sources').click();
    assert.equal(await page.locator('#sources-panel').isVisible(), true);
    assert.equal(await page.locator('#signals-panel').isVisible(), false);
    assert.deepEqual(await signalIds(), []);
    assert.equal(await page.locator('.source-card').count(), originalData.boards.length);
    const source = page.locator('.source-card').first();
    assert.equal(await source.locator('.source-link').getAttribute('href'), originalData.boards[1].source.url);
    assert.ok((await source.innerText()).includes(originalData.boards[1].ranking_basis));
    await capture(page, 'desktop-sources.png');
    await page.locator('#view-tab-signals').click();
    assert.equal(await judgmentToggle.getAttribute('aria-expanded'), 'true');
    assert.equal(await page.locator('#action-filter').inputValue(), 'deep_dive');

    fixture = 'metric';
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#app[data-state="ready"]').waitFor();
    const metric = cards.first().locator('.metric').nth(1);
    assert.match(await metric.innerText(), /独立口径示例/);
    assert.match(await metric.innerText(), /2026-05-17/);
    assert.match(await metric.innerText(), /代理指标/);
    assert.equal(await metric.locator('a').getAttribute('href'), 'https://example.org/metric/42');
    assert.match(await metric.innerText(), /测试口径。[\s\S]*仅作回归测试。/);
    await page.locator('#view-tab-signals').press('ArrowRight');
    assert.match(await source.innerText(), /来源记录 2026-05-18\s*快照观察 2026-05-19/);

    fixture = 'no-result';
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#app[data-state="ready"]').waitFor();
    await page.locator('#action-filter').selectOption('adopt');
    await page.locator('#filter-empty').waitFor({ state: 'visible' });
    assert.match(await page.locator('#filter-empty').textContent(), /没有符合|无结果/);
    assert.deepEqual(await signalIds(), []);
    await page.locator('#filter-empty button').press('Enter');
    assert.equal(await page.locator('#filter-empty').isVisible(), false);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'action-filter');
    assert.equal(await page.locator('#action-filter').inputValue(), 'all');
    assert.deepEqual(await signalIds(), originalData.boards[0].items.map(item => item.id));

    for (const mode of ['404', 'invalid', 'empty']) {
      fixture = mode;
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.locator('#app[data-state="error"]').waitFor();
      assert.doesNotMatch(await page.locator('body').innerText(), /加载中|等待数据/);
      assert.equal(await page.locator('#retry-button').isVisible(), true);
      assert.match(await page.locator('#error-state').textContent(), mode === 'empty' ? /空板块|没有可用/ : /加载失败|JSON|不存在/);
      assert.equal(await page.locator('.signal-card').count(), 0);
      if (mode === '404') await capture(page, 'desktop-error.png');
      fixture = 'good';
      await page.locator('#retry-button').click();
      await page.locator('#app[data-state="ready"]').waitFor();
      assert.equal(await page.locator('#snapshot-dates').isVisible(), true);
      assert.match(await page.locator('#snapshot-status').innerText(), /历史快照/);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#app[data-state="ready"]').waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true);
    assert.equal(await page.locator('.judgment-toggle').first().evaluate(button => button.getBoundingClientRect().height >= 44), true);
    assert.ok(await page.locator('.signal-title').evaluateAll(titles => titles.every(title => title.getBoundingClientRect().width <= window.innerWidth)));
    await page.evaluate(() => window.scrollTo(0, 0));
    assert.ok(await page.locator('#action-filter').evaluate(control => control.getBoundingClientRect().bottom <= innerHeight));
    assert.ok(await page.locator('.board-tab, #action-filter, .view-tab').evaluateAll(controls =>
      controls.every(control => control.getBoundingClientRect().height >= 44)));
    await capture(page, 'mobile-default.png');
    await boardTabs.nth(1).click();
    await page.locator('#action-filter').selectOption('adopt');
    assert.deepEqual(await signalIds(), ['signal-product-hunt-03']);
    await capture(page, 'mobile-filter.png');
    await judgmentToggle.click();
    assert.equal(await judgmentToggle.getAttribute('aria-expanded'), 'true');
    await cards.first().evaluate(card => card.scrollIntoView({ behavior: 'instant' }));
    assert.equal(await cards.first().locator('.metric-source').getAttribute('href'), originalData.boards[1].items[2].metrics[0].source_url);
    await capture(page, 'mobile-metric.png');
    await judgmentToggle.evaluate(button => button.scrollIntoView({ behavior: 'instant' }));
    await capture(page, 'mobile-judgment.png');
    await page.locator('#view-tab-sources').click();
    assert.ok((await source.innerText()).includes(originalData.boards[1].ranking_basis));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await capture(page, 'mobile-sources.png');
    await page.locator('#view-tab-signals').click();
    assert.equal(await judgmentToggle.getAttribute('aria-expanded'), 'true');
    fixture = 'no-result';
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#app[data-state="ready"]').waitFor();
    await page.locator('#action-filter').selectOption('adopt');
    await page.locator('#filter-empty').waitFor({ state: 'visible' });
    await capture(page, 'mobile-no-results.png');
    await page.locator('#filter-empty button').click();
    assert.equal(await cards.count(), originalData.boards[0].items.length);
    fixture = 'long-title';
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#app[data-state="ready"]').waitFor();
    await page.locator('.signal-title').first().scrollIntoViewIfNeeded();
    await capture(page, 'mobile-long-title.png');
    await page.locator('.judgment-toggle').first().click();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await capture(page, 'mobile-long-title-expanded.png', { fullPage: true });
    assert.equal(pageErrors.length, 0, pageErrors.join('\n'));
    await context.close();

    const expectedFreshness = [
      ['2026-05-26T12:00:00.000Z', '本期'],
      ['2026-05-27T12:00:00.000Z', '建议复核'],
      ['2026-06-18T12:00:00.000Z', '建议复核'],
      ['2026-06-19T12:00:00.000Z', '历史快照，不代表当前热度'],
    ];
    for (const [clock, label] of expectedFreshness) {
      const freshnessContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      await freshnessContext.addInitScript(frozenClock, clock);
      await freshnessContext.route(requestUrl => requestUrl.origin !== url, route => route.abort());
      await freshnessContext.route('**/tools/trends/data/trends.json', route => route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(freshnessData),
      }));
      const freshnessPage = await freshnessContext.newPage();
      freshnessPage.on('pageerror', error => pageErrors.push(error.message));
      await freshnessPage.goto(`${url}/tools/trends/index.html`, { waitUntil: 'domcontentloaded' });
      await freshnessPage.locator('#app[data-state="ready"]').waitFor();
      assert.equal(await freshnessPage.locator('#snapshot-status').textContent(), label);
      assert.equal(await freshnessPage.locator('#snapshot-status').evaluate(el => el.classList.contains('is-caution')), label !== '本期');
      await freshnessContext.close();
    }
    assert.equal(pageErrors.length, 0, pageErrors.join('\n'));
  } finally {
    if (browser) await browser.close();
    await stopServer(server);
  }
});

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('@playwright/test');

const { BLOCKED_BROWSER_PORTS, createStaticServer } = require('./equivalence/servers');

const repoRoot = path.resolve(__dirname, '..');
const radarFileUrl = pathToFileURL(path.join(repoRoot, 'tools/radar/index.html')).href;
const fallbackBrowserPaths = [
  process.env.RADAR_BROWSER_EXECUTABLE,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean);

async function launchBrowser() {
  const executablePath = process.env.PLAYWRIGHT_EXECUTABLE_PATH;
  if (executablePath) return chromium.launch({ headless: true, executablePath });
  try {
    return await chromium.launch({ headless: true });
  } catch (error) {
    if (!/spawn EPERM/.test(error.message)) throw error;
    const executablePath = fallbackBrowserPaths.find((candidate) => fs.existsSync(candidate));
    if (!executablePath) throw error;
    return chromium.launch({ headless: true, executablePath });
  }
}

function startServer() {
  return new Promise((resolve, reject) => {
    const server = createStaticServer({ rootDir: repoRoot, label: 'radar-depth' });
    server.once('error', reject);
    const listen = () => server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      if (BLOCKED_BROWSER_PORTS.has(port)) return server.close(listen);
      resolve({ server, url: `http://127.0.0.1:${port}` });
    });
    listen();
  });
}

function stopServer(server) {
  return new Promise((resolve) => server.close(resolve));
}

function trackBrowserProblems(page) {
  const problems = { console: [], page: [], requests: [] };
  page.on('console', (message) => {
    if (message.type() === 'error') problems.console.push(message.text());
  });
  page.on('pageerror', (error) => problems.page.push(error.message));
  page.on('request', (request) => problems.requests.push(request.url()));
  return problems;
}

async function waitForRadar(page) {
  await page.locator('#sourceList').waitFor({ state: 'attached' });
  await page.waitForFunction(() => document.body.dataset.radarState === 'ready');
}

test('radar supports intent ordering, combined filters, keyboard controls, and safe source links', { timeout: 30000 }, async () => {
  const { server, url } = await startServer();
  let browser;
  try {
    browser = await launchBrowser();
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' });
    const page = await context.newPage();
    const problems = trackBrowserProblems(page);
    await page.goto(`${url}/tools/radar/index.html`, { waitUntil: 'domcontentloaded' });
    await waitForRadar(page);

    assert.equal(await page.locator('.source-card').count(), 11);
    assert.match(await page.locator('#resultsSummary').textContent(), /11/);
    assert.match(await page.locator('#dataStatus').textContent(), /待逐条复核/);
    assert.equal(await page.locator('.workflow-step').count(), 4);
    assert.equal(await page.locator('.info-header .info-brand[href="../../index.html#tools"]').count(), 1);
    assert.match(await page.locator('.info-meta').innerText(), /11 个信源.*英文 6.*中文 5/);
    assert.match(await page.locator('.info-meta').innerText(), /不实时检测外链/);
    assert.equal(await page.locator('.info-content select.info-control').count(), 4);

    const semanticNav = page.locator('nav[data-radar-nav]');
    assert.equal(await semanticNav.count(), 1);
    const navItems = await semanticNav.locator('a').evaluateAll((links) => links.map((link) => ({
      label: link.textContent.trim(),
      href: link.getAttribute('href'),
      current: link.getAttribute('aria-current'),
    })));
    assert.deepEqual(navItems, [
      { label: '1 信源', href: '../radar/index.html', current: 'step' },
      { label: '2 信号', href: '../trends/index.html', current: null },
      { label: '3 分析', href: '../ai-insights/index.html', current: null },
      { label: '4 方法', href: '../agent-hub/index.html', current: null },
    ]);
    assert.equal(await semanticNav.locator('[aria-current="step"]').count(), 1);

    const sourceLinks = await page.locator('.source-card').evaluateAll((links) => links.map((link) => ({
      href: link.href,
      target: link.target,
      rel: link.rel,
    })));
    sourceLinks.forEach((link) => {
      assert.match(link.href, /^https:/);
      assert.equal(link.target, '_blank');
      assert.match(link.rel, /noopener/);
    });

    const intentButton = page.locator('[data-intent="research-frontier"]');
    await intentButton.focus();
    await page.keyboard.press('Enter');
    assert.equal(await intentButton.getAttribute('aria-pressed'), 'true');
    const intentLayout = await page.locator('.intent-card').evaluateAll((buttons) => buttons.map((button) => {
      const { top, width } = button.getBoundingClientRect();
      return { top, width, background: getComputedStyle(button).backgroundColor };
    }));
    assert.equal(intentLayout.length, 4);
    assert.equal(new Set(intentLayout.map(({ top }) => top)).size, 1);
    assert.ok(intentLayout.every(({ width }) => Math.abs(width - intentLayout[0].width) < 1));
    assert.notEqual(intentLayout[0].background, intentLayout[1].background);
    assert.equal(await page.locator('.source-card').first().getAttribute('data-source-id'), 'import-ai');
    assert.match(await page.locator('#activeIntent').textContent(), /研究前沿/);

    await page.locator('#languageFilter').selectOption('en');
    await page.locator('#typeFilter').selectOption('newsletter');
    await page.locator('#topicFilter').selectOption('research');
    await page.locator('#priorityFilter').selectOption('core');
    assert.equal(await page.locator('.source-card').count(), 2);
    assert.deepEqual(await page.locator('.source-card').evaluateAll((cards) => cards.map((card) => card.dataset.sourceId)), ['import-ai', 'the-batch']);

    await page.locator('#clearFilters').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#languageFilter').inputValue(), '');
    assert.equal(await page.locator('.source-card').count(), 11);

    await page.locator('#languageFilter').selectOption('zh');
    await page.locator('#typeFilter').selectOption('blog');
    await page.locator('#emptyState').waitFor({ state: 'visible' });
    assert.equal(await page.locator('.source-card').count(), 0);
    await page.locator('#resetFilters').press('Enter');
    assert.equal(await page.locator('.source-card').count(), 11);
    assert.equal(await page.locator('#emptyState').isVisible(), false);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'resultsSummary');
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('.source-card:focus').getAttribute('data-source-id'), 'import-ai');

    const workflowLinks = await page.locator('.workflow-step').evaluateAll((steps) => steps.map((step) => {
      const link = step.querySelector('a');
      return { href: link.href, target: link.target, rel: link.rel };
    }));
    workflowLinks.forEach((link) => {
      assert.match(link.href, /^https:/);
      assert.equal(link.target, '_blank');
      assert.match(link.rel, /noopener/);
    });

    const localOrigin = new URL(url).origin;
    assert.deepEqual([...new Set(problems.requests.map((requestUrl) => new URL(requestUrl).origin))], [localOrigin]);
    assert.deepEqual(problems.console, []);
    assert.deepEqual(problems.page, []);
    await context.close();
  } finally {
    if (browser) await browser.close();
    await stopServer(server);
  }
});

test('radar separates recommendations from priority and explains when filters exclude every pick', { timeout: 30000 }, async () => {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, locale: 'zh-CN' });
    await page.goto(radarFileUrl);
    await waitForRadar(page);
    const ids = () => page.locator('.source-card').evaluateAll(cards => cards.map(card => card.dataset.sourceId));
    const picks = () => page.locator('.source-card').filter({ has: page.locator('.intent-match') })
      .evaluateAll(cards => cards.map(card => card.dataset.sourceId));
    const summary = page.locator('#resultsSummary');
    const research = page.locator('[data-intent="research-frontier"]');
    const industry = page.locator('[data-intent="industry-business"]');
    assert.deepEqual(await picks(), []);
    await research.tap();
    assert.deepEqual(await picks(), ['import-ai', 'the-batch', 'simon-willison']);
    await page.locator('#languageFilter').selectOption('zh');
    assert.deepEqual(await ids(), ['sspai-ai', 'latepost', 'geekpark', 'investment-notebook', 'guixingren']);
    assert.deepEqual(await picks(), []);
    assert.match(await summary.innerText(), /研究前沿.*推荐.*均被筛除/);
    assert.match(await research.innerText(), /符合.*0/);
    assert.match(await industry.innerText(), /符合.*3/);
    assert.equal(await page.locator('#emptyState').isVisible(), false);

    await industry.tap();
    assert.equal(await research.getAttribute('aria-pressed'), 'false');
    assert.equal(await page.locator('#languageFilter').inputValue(), 'zh');
    assert.deepEqual(await ids(), ['latepost', 'investment-notebook', 'guixingren', 'sspai-ai', 'geekpark']);
    assert.deepEqual(await picks(), ['latepost', 'investment-notebook', 'guixingren']);
    assert.match(await summary.innerText(), /行业与商业.*推荐.*3/);
    const watch = page.locator('[data-source-id="guixingren"]');
    assert.match(await watch.innerText(), /观察/);
    assert.match(await watch.innerText(), /行业与商业推荐/);
    assert.match(await watch.innerText(), /尚未逐条复核/);
    assert.match(await watch.innerText(), /对照中美 AI 生态叙事/);
    assert.match(await watch.innerText(), /媒体选题不等于完整市场样本/);
    await industry.tap();
    assert.deepEqual(await picks(), []);
    assert.equal((await ids()).at(-1), 'guixingren');
    assert.doesNotMatch(await summary.innerText(), /行业与商业/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  } finally {
    await browser.close();
  }
});

test('radar offers only effective single-filter recovery and keeps the active question', { timeout: 30000 }, async () => {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, locale: 'zh-CN' });
    await page.goto(radarFileUrl);
    await waitForRadar(page);
    await page.locator('[data-intent="product-signals"]').press('Enter');
    await page.locator('#languageFilter').selectOption('zh');
    await page.locator('#typeFilter').selectOption('blog');
    const suggestions = page.locator('#emptyState button:not(#resetFilters)');
    assert.equal(await suggestions.count(), 2);
    await page.locator('#priorityFilter').selectOption('watch');
    assert.equal(await suggestions.count(), 1);
    assert.match(await suggestions.innerText(), /技术博客.*1/);
    await suggestions.press('Enter');
    assert.equal(await page.locator('#languageFilter').inputValue(), 'zh');
    assert.equal(await page.locator('#priorityFilter').inputValue(), 'watch');
    assert.equal(await page.locator('#typeFilter').inputValue(), '');
    assert.equal(await page.locator('.source-card').getAttribute('data-source-id'), 'guixingren');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'resultsSummary');
    await page.locator('#typeFilter').selectOption('blog');
    await page.locator('#topicFilter').selectOption('research');
    assert.equal(await suggestions.count(), 0);
    assert.equal(await page.locator('#resetFilters').isVisible(), true);
    await page.locator('#resetFilters').press('Enter');
    assert.equal(await page.locator('.source-card').count(), 11);
    assert.equal(await page.locator('[aria-pressed="true"]').getAttribute('data-intent'), 'product-signals');
  } finally {
    await browser.close();
  }
});

test('radar offers the historical snapshot before the first source without leaving the selection', { timeout: 30000 }, async () => {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, locale: 'zh-CN' });
    await page.goto(radarFileUrl);
    await waitForRadar(page);
    const first = await page.locator('.intent-card').first().boundingBox();
    assert.ok(first.y + first.height <= 844, 'show the first question on the first screen');
    await page.locator('[data-intent="build-verify"]').click();
    assert.equal(await page.locator('.source-card').first().getAttribute('data-source-id'), 'hacker-news');
    const link = page.locator('.results-heading a');
    assert.equal(await link.count(), 1);
    assert.match(await link.innerText(), /历史.*热点快照/);
    assert.equal(await link.getAttribute('href'), '../trends/index.html');
    assert.equal(await link.getAttribute('target'), '_blank');
    assert.match(await link.getAttribute('rel'), /noopener/);
    assert.equal(await page.locator('#nextStep').getAttribute('href'), '../trends/index.html');
  } finally {
    await browser.close();
  }
});

test('radar remains readable when its local data script is unavailable', { timeout: 30000 }, async () => {
  const { server, url } = await startServer();
  let browser;
  try {
    browser = await launchBrowser();
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'zh-CN' });
    await context.route(`${url}/tools/radar/data.js`, (route) => route.fulfill({
      status: 204,
      contentType: 'text/javascript',
      body: '',
    }));
    const page = await context.newPage();
    const problems = trackBrowserProblems(page);
    await page.goto(`${url}/tools/radar/index.html`, { waitUntil: 'domcontentloaded' });
    await page.locator('#dataError').waitFor({ state: 'visible' });
    assert.match(await page.locator('#dataError').textContent(), /本地数据|暂不可用/);
    assert.equal(await page.locator('#sourceList').isVisible(), false);
    assert.equal(await page.locator('#clearFilters').isVisible(), false);
    assert.equal(await page.locator('.info-meta').isVisible(), false);
    assert.equal(await page.locator('#nextStep').isVisible(), true);
    assert.deepEqual(problems.page, []);
    assert.deepEqual(problems.console, []);
    await context.close();
  } finally {
    if (browser) await browser.close();
    await stopServer(server);
  }
});

test('radar keeps core filtering available from a file URL without a network fetch', { timeout: 30000 }, async () => {
  let browser;
  try {
    browser = await launchBrowser();
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'zh-CN' });
    const page = await context.newPage();
    const problems = trackBrowserProblems(page);
    await page.goto(radarFileUrl, { waitUntil: 'domcontentloaded' });
    await waitForRadar(page);
    assert.equal(await new URL(page.url()).protocol, 'file:');
    await page.locator('#languageFilter').selectOption('zh');
    await page.locator('#topicFilter').selectOption('industry');
    assert.ok(await page.locator('.source-card').count() > 0);
    assert.deepEqual(problems.console, []);
    assert.deepEqual(problems.page, []);
    await context.close();
  } finally {
    if (browser) await browser.close();
  }
});

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('@playwright/test');

const { BLOCKED_BROWSER_PORTS, createStaticServer } = require('./equivalence/servers');

const repoRoot = path.resolve(__dirname, '..');
const fallbackBrowserPaths = [
  process.env.RADAR_BROWSER_EXECUTABLE,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean);

async function launchBrowser() {
  const configured = process.env.PLAYWRIGHT_EXECUTABLE_PATH;
  if (configured) return chromium.launch({ headless: true, executablePath: configured });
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
    const server = createStaticServer({ rootDir: repoRoot, label: 'agent-hub-depth' });
    server.once('error', reject);
    function listen() {
      server.listen(0, '127.0.0.1', () => {
        const { port } = server.address();
        if (BLOCKED_BROWSER_PORTS.has(port)) return server.close(listen);
        resolve({ server, url: `http://127.0.0.1:${port}` });
      });
    }
    listen();
  });
}

function stopServer(server) {
  return new Promise((resolve) => server.close(resolve));
}

async function maybeScreenshot(page, name) {
  const outputDir = process.env.AGENT_HUB_SCREENSHOT_DIR;
  if (!outputDir) return;
  fs.mkdirSync(outputDir, { recursive: true });
  await page.screenshot({ path: path.join(outputDir, `${name}.png`), fullPage: true });
}

async function gotoAgentHub(page, url) {
  await page.goto(`${url}/tools/agent-hub/index.html`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#agentHubApp');
  await page.waitForSelector('#data-ready');
  const header = page.getByRole('banner');
  assert.equal(await header.getByRole('navigation', { name: '信息工具导航' }).getByRole('link').count(), 4);
  assert.equal(await header.getByRole('link', { name: 'Leo Liu · 返回主页工具区' }).getAttribute('href'), '../../index.html#tools');
  assert.equal(await page.locator('.info-tabs > [role="tab"]').count(), 4);
  assert.equal(await page.locator('.info-choice.preset-button').count(), 6);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
}

async function selectPreset(page, id) {
  await page.locator(`#${id}`).click();
  await page.locator('#decision-result').waitFor({ state: 'visible' });
  await assertResultInView(page);
  return page.locator('#decision-mode').textContent();
}

async function assertResultInView(page) {
  const heading = page.locator('#decision-mode');
  const box = await heading.boundingBox();
  const tabs = await page.getByRole('tablist').boundingBox();
  assert.ok(box.y >= tabs.y + tabs.height && box.y + box.height <= page.viewportSize().height,
    'the recommendation should be on screen and clear of the sticky tabs');
  assert.equal(await heading.evaluate((element) => element === document.activeElement), true);
}

test('Agent Hub identifies unanswered and conflicting answers and returns to the right radio on a narrow screen', { timeout: 30000 }, async () => {
  const { server, url } = await startServer();
  let browser;
  try {
    browser = await launchBrowser();
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'zh-CN' });
    await gotoAgentHub(page, url);
    const result = page.locator('#decision-result');
    await page.locator('label[for="answer-taskClarity-clear"]').tap();
    assert.match(await result.innerText(), /这项任务会怎样重复发生/);
    assert.match(await page.locator('#progress-text').innerText(), /1\s*\/\s*6/);
    const bar = await page.locator('#progress-bar').boundingBox();
    assert.ok(bar.width > 0 && bar.height > 0);
    await page.locator('#decision-jump').tap();
    await assertResultInView(page);
    await result.getByRole('button', { name: /这项任务会怎样重复发生/ }).tap();
    assert.equal(await page.evaluate(() => document.activeElement.name), 'repeatability');
    assert.equal(await page.locator('#answer-taskClarity-clear').isChecked(), true);
    assert.equal(await page.locator('input[name="repeatability"]:checked').count(), 0);

    await selectPreset(page, 'preset-legal-documents');
    assert.match(await result.innerText(), /责任人批准后才允许外部写入/);
    assert.match(await result.innerText(), /法务文档/);
    await result.getByRole('button', { name: /核对六问/ }).tap();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'answer-taskClarity-clear');
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'answer-taskClarity-unclear');
    assert.match(await page.locator('#progress-text').innerText(), /6\s*\/\s*6/);
    assert.match(await page.locator('.progress').innerText(), /待核对|需核对/);
    await page.locator('#decision-jump').tap();
    await assertResultInView(page);
    assert.match(await result.innerText(), /已修改/);
    assert.match(await result.innerText(), /验收标准不清晰，却要处理高风险或不可逆动作/);
    assert.doesNotMatch(await result.innerText(), /责任人批准后才允许外部写入|input-incomplete|risk-contradiction/);
    await result.getByRole('button', { name: /人工能否写出/ }).tap();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'answer-taskClarity-unclear');
    const first = await page.locator('.question-card').first().boundingBox();
    const progress = await page.locator('.progress').boundingBox();
    assert.ok(first.y >= progress.y + progress.height, 'the question should clear the progress bar');
    await page.keyboard.press('ArrowLeft');
    assert.match(await result.innerText(), /责任人批准后才允许外部写入/);
    assert.doesNotMatch(await result.innerText(), /已修改|验收标准不清晰/);
    await page.locator('label[for="answer-evaluation-none"]').tap();
    assert.match(await result.innerText(), /任务会持续发生，但没有稳定反馈或责任人/);
    assert.equal(await result.getByRole('button', { name: /持续评估和追责/ }).count(), 1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

    await page.setViewportSize({ width: 320, height: 680 });
    await selectPreset(page, 'preset-it-helpdesk');
    await result.getByRole('button', { name: /核对六问/ }).tap();
    for (const key of [...Array(5).fill('Tab'), ...Array(5).fill('Shift+Tab')]) {
      await page.keyboard.press(key);
      const option = await page.locator('input:focus + label').boundingBox();
      const sticky = await page.locator('.progress').boundingBox();
      assert.ok(option.y >= sticky.y + sticky.height && option.y + option.height <= page.viewportSize().height,
        `${key} should leave the entire focused option visible`);
    }
  } finally {
    if (browser) await browser.close();
    await stopServer(server);
  }
});

test('Agent Hub depth supports six-question keyboard decisions, explainable outcomes and safe failure states', { timeout: 60000 }, async () => {
  const { server, url } = await startServer();
  let browser;
  try {
    browser = await launchBrowser();
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' });
    await context.route(/https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, (route) => route.abort());
    const page = await context.newPage();
    await gotoAgentHub(page, url);

    assert.match(await page.locator('h1').textContent(), /Agent 认知全景/);
    assert.match(await page.locator('#boundary-note').textContent(), /静态/);
    assert.match(await page.locator('#boundary-note').textContent(), /不调用模型/);
    assert.match(await page.locator('#boundary-note').textContent(), /不代表生产数据/);
    assert.equal(await page.locator('.chain-step').count(), 4);
    assert.deepEqual(await page.locator('.chain-step').evaluateAll((links) => links.map((link) => ({
      href: link.getAttribute('href'),
      label: link.querySelector('.chain-index')?.textContent,
    }))), [
      { href: '../radar/index.html', label: '1 信源' },
      { href: '../trends/index.html', label: '2 信号' },
      { href: '../ai-insights/index.html', label: '3 分析' },
      { href: '../agent-hub/index.html', label: '4 方法' },
    ]);
    assert.equal(await page.locator('.chain-step[aria-current="step"]').count(), 1);
    assert.equal(await page.locator('.chain-step[aria-current="step"]').getAttribute('href'), '../agent-hub/index.html');
    assert.equal(await page.locator('.question-card').count(), 6);
    assert.equal(await page.locator('#decision-result').isHidden(), true);
    await maybeScreenshot(page, 'desktop-initial');

    const firstAnswer = page.locator('input[name="taskClarity"][value="clear"]');
    await firstAnswer.focus();
    await page.keyboard.press('Space');
    assert.equal(await firstAnswer.isChecked(), true);
    for (const questionId of ['repeatability', 'knowledge', 'decomposition', 'risk', 'evaluation']) {
      const firstOption = page.locator(`input[name="${questionId}"]`).first();
      await firstOption.focus();
      await page.keyboard.press('Space');
      assert.equal(await firstOption.isChecked(), true, `${questionId} should be keyboard operable`);
    }
    await maybeScreenshot(page, 'desktop-low-risk');
    assert.match(await page.locator('#decision-mode').textContent(), /传统自动化/);
    assert.match(await page.locator('#decision-mode').textContent(), /不需要 Agent/);
    assert.match(await page.locator('#decision-result').innerText(), /异常或权限变化时转人工/);
    assert.doesNotMatch(await page.locator('#decision-rules').innerText(), /deterministic-automation/);
    const alternatives = await page.locator('#decision-exclusions').innerText();
    assert.match(alternatives, /RAG[\s\S]*单 Agent[\s\S]*多 Agent/);
    assert.equal(alternatives.match(/规则可枚举时/g)?.length, 1, 'show the shared exclusion reason once');

    const tabs = page.getByRole('tab');
    const tabPanels = page.getByRole('tabpanel', { includeHidden: true });
    assert.equal(await tabs.count(), 4);
    assert.equal(await tabPanels.count(), 4);
    for (let index = 0; index < 4; index += 1) {
      const tab = tabs.nth(index);
      await tab.focus();
      await page.keyboard.press('Enter');
      assert.equal(await tab.getAttribute('aria-selected'), 'true');
      assert.equal(await tabPanels.nth(index).isVisible(), true);
    }
    await tabs.nth(0).click();
    await page.keyboard.press('ArrowLeft');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'tab-views');
    await page.keyboard.press('Home');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'tab-decision');
    assert.equal(await page.locator('#decision-panel').isVisible(), true);

    assert.match(await selectPreset(page, 'preset-hr-recruiting'), /单 Agent/);
    assert.equal(await page.locator('.info-choice[aria-current="true"]').innerText(), '招聘初筛');
    const handoff = page.locator('#decision-handoff');
    const controls = page.locator('#control-chips');
    const highRisk = await handoff.innerText();
    assert.match(await controls.innerText(), /审批：开启/);
    assert.match(highRisk, /外部写入前展示参数与影响范围/);
    assert.match(highRisk, /仅在责任人批准后执行.*尚未批准或被拒绝时暂停该写入/);
    assert.doesNotMatch(highRisk, /批准或拒绝后继续|审批按需/);

    await page.locator('#answer-risk-low').check();
    assert.equal(await page.locator('.info-choice[aria-current="true"]').count(), 0);
    assert.match(await page.locator('#decision-mode').innerText(), /单 Agent/);
    assert.match(await controls.innerText(), /审批：按需/);
    const lowRisk = await handoff.innerText();
    assert.match(lowRisk, /审批按需.*若需审批.*仅在责任人批准后执行.*尚未批准或被拒绝时暂停该写入/);
    assert.doesNotMatch(lowRisk, /批准或拒绝后继续|审批已开启/);
    await page.locator('#answer-risk-irreversible').check();
    assert.equal(await handoff.innerText(), highRisk);

    const parallelMode = await selectPreset(page, 'preset-bi-reporting');
    const retrievalMode = await selectPreset(page, 'preset-legal-documents');
    assert.notEqual(parallelMode, retrievalMode);
    assert.match(retrievalMode, /RAG|检索|Agent/);
    assert.match(await page.locator('#decision-rules').textContent(), /命中规则/);
    assert.match(await page.locator('#decision-exclusions').textContent(), /排除|替代/);
    assert.match(await page.locator('#decision-normal-path').textContent(), /正常链路/);
    assert.match(await page.locator('#decision-fallback').textContent(), /失败|降级/);
    assert.match(await page.locator('#decision-stop').textContent(), /停止条件/);
    assert.match(await page.locator('#decision-metrics').textContent(), /proxy|代理|指标/);
    assert.match(await page.locator('#decision-metrics').textContent(), /口径/);
    assert.match(await page.locator('#decision-metrics').textContent(), /未测量/);
    assert.equal(await page.locator('#scene-link-service-agent').getAttribute('href'), '../service-agent/index.html');
    assert.equal(await page.locator('#scene-link-esop').getAttribute('href'), '../esop-extractor/index.html');
    assert.match(await page.locator('#decision-controls').textContent(), /预览/);
    assert.match(await page.locator('#decision-controls').textContent(), /HITL/);
    assert.match(await page.locator('#decision-controls').textContent(), /审计/);
    assert.match(await page.locator('#decision-controls').textContent(), /停止/);
    assert.match(await page.locator('#decision-result').innerText(), /下一步[\s\S]*检索受控资料/);
    assert.match(await page.locator('#decision-result').innerText(), /不可逆/);
    await maybeScreenshot(page, 'desktop-high-risk');

    await page.locator('input[name="knowledge"][value="judgment"]').check();
    await page.locator('input[name="risk"][value="medium"]').check();
    await page.locator('input[name="evaluation"][value="partial"]').check();
    assert.match(await page.locator('#decision-controls').textContent(), /预览：开启/);
    assert.match(await page.locator('#decision-controls').textContent(), /HITL：开启/);
    assert.match(await page.locator('#decision-controls').textContent(), /审计：开启/);
    assert.match(await page.locator('#decision-controls').textContent(), /抽检：开启/);
    assert.match(await page.locator('#decision-controls').textContent(), /审批：开启/);
    assert.match(await page.locator('#control-chips').textContent(), /人工抽检/);
    assert.match(await page.locator('#control-chips').textContent(), /审批/);
    assert.match(await page.locator('#decision-result').innerText(), /按预设比例人工抽检工具结果/);
    assert.doesNotMatch(await page.locator('#decision-result').innerText(), /责任人批准后才允许外部写入/);
    await maybeScreenshot(page, 'desktop-medium-partial-controls');

    await page.locator('input[name="taskClarity"][value="unclear"]').check();
    assert.equal(await page.locator('#decision-result.needs-input').count(), 1);
    assert.match(await page.locator('#decision-mode').textContent(), /人工方案评审/);
    assert.match(await page.locator('#decision-result').textContent(), /自动建议已撤回|补齐|人工方案评审/);
    assert.match(await page.locator('#decision-exclusions').textContent(), /传统自动化/);
    await maybeScreenshot(page, 'desktop-failure-path');

    await tabs.nth(1).click();
    assert.equal(await page.locator('#architecture-panel').isVisible(), true);
    assert.equal(await page.locator('.topology-card').count(), 4);
    assert.equal(await page.locator('.topology-card').filter({ hasText: '故障传播' }).count(), 4);
    await maybeScreenshot(page, 'desktop-architecture');

    await tabs.nth(2).click();
    assert.equal(await page.locator('#enterprise-panel').isVisible(), true);
    assert.equal(await page.locator('.scene-card').count(), 6);
    await maybeScreenshot(page, 'desktop-enterprise');
    await page.locator('#scene-use-it-helpdesk').click();
    assert.equal(await page.locator('#tab-decision').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#decision-panel').isVisible(), true);
    assert.equal(await page.evaluate(() => document.activeElement && document.activeElement.id), 'tab-decision');
    assert.equal(await page.locator('#decision-result').isVisible(), true);
    await maybeScreenshot(page, 'desktop-scene-focus');

    await tabs.nth(3).click();
    assert.equal(await page.locator('#judgments-panel').isVisible(), true);
    assert.equal(await page.locator('.judgment-card').count(), 6);
    await maybeScreenshot(page, 'desktop-judgments');
    await context.close();

    const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, locale: 'zh-CN' });
    const mobile = await mobileContext.newPage();
    await gotoAgentHub(mobile, url);
    await selectPreset(mobile, 'preset-it-helpdesk');
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true);
    assert.equal(await mobile.locator('.question-card').count(), 6);
    assert.equal(await mobile.locator('#decision-result').isVisible(), true);
    await maybeScreenshot(mobile, 'mobile-result');
    await mobile.getByRole('tab', { name: /判断/ }).click();
    assert.equal(await mobile.locator('#judgments-panel').isVisible(), true);
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true);
    await maybeScreenshot(mobile, 'mobile-long-content');
    await mobileContext.close();
  } finally {
    if (browser) await browser.close();
    await stopServer(server);
  }
});

test('Agent Hub marks framework references as archive-only until manual fact checking', { timeout: 30000 }, async () => {
  const { server, url } = await startServer();
  let browser;
  try {
    browser = await launchBrowser();
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' });
    await context.addInitScript(() => { window.__AGENT_HUB_NOW = '2026-08-31'; });
    const page = await context.newPage();
    await gotoAgentHub(page, url);
    await page.locator('#tab-decision').click();
    assert.equal(await page.locator('#framework-facts .framework-card[data-freshness="archive-only"]').count(), 6);
    assert.equal(await page.locator('#framework-facts .current-recommendation').count(), 0);
    assert.match(await page.locator('#framework-facts').textContent(), /档案整理日期/);
    assert.match(await page.locator('#framework-facts').textContent(), /待人工事实复核/);
    await maybeScreenshot(page, 'desktop-archive-frameworks');
    await context.close();
  } finally {
    if (browser) await browser.close();
    await stopServer(server);
  }
});

test('Agent Hub shows a readable data-missing state when the model script is unavailable', { timeout: 30000 }, async () => {
  const { server, url } = await startServer();
  let browser;
  try {
    browser = await launchBrowser();
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' });
    await context.route('**/tools/agent-hub/data/decision-model.js', (route) => route.abort());
    const page = await context.newPage();
    await page.goto(`${url}/tools/agent-hub/index.html`, { waitUntil: 'domcontentloaded' });
    await page.locator('#data-error').waitFor({ state: 'visible' });
    assert.match(await page.locator('#data-error').textContent(), /数据|模型|加载/);
    assert.equal(await page.locator('#decision-form').isHidden(), true);
    assert.equal(await page.locator('#data-ready').isHidden(), true);
    await context.close();
  } finally {
    if (browser) await browser.close();
    await stopServer(server);
  }
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { BLOCKED_BROWSER_PORTS } = require('./equivalence/servers');

const root = path.resolve(__dirname, '../tools/asci');
const route = '/tools/asci/';
const sizes = [{ width: 1440, height: 900 }, { width: 390, height: 844 }];
let server, browser, url;
test.before(async () => {
  const paths = new Map(fs.readdirSync(root)
    .filter(file => /\.(css|html|js)$/.test(file))
    .map(file => [route + file, path.join(root, file)]));
  server = http.createServer((req, res) => {
    if (req.url === '/assets/js/analytics.js') return res.writeHead(204).end();
    const file = paths.get(req.url);
    if (!file) return res.writeHead(404).end();
    const mime = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' };
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] + '; charset=utf-8' });
    res.end(fs.readFileSync(file));
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    const listen = () => server.listen(0, '127.0.0.1', () => {
      if (BLOCKED_BROWSER_PORTS.has(server.address().port)) return server.close(listen);
      resolve();
    });
    listen();
  });
  url = 'http://127.0.0.1:' + server.address().port + route + 'index.html';
  assert.equal((await fetch(url)).status, 200);
  browser = await chromium.launch({ headless: true, executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH || undefined });
});
test.after(async () => {
  await browser?.close();
  if (server?.listening) await new Promise(resolve => server.close(resolve));
});

async function open(t, viewport) {
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.setDefaultTimeout(5000);
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
  t.after(async () => { await page.close(); assert.deepEqual(errors, []); });
  await page.goto(url);
  const action = name => page.locator('[data-act="' + name + '"]').click();
  const content = () => page.locator('[data-demo-workspace]').innerText();
  async function layout(stage) {
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), stage);
    if (process.env.ASCI_SCREENSHOTS === '1') {
      const dest = path.resolve(root, '../../.codex-tmp');
      fs.mkdirSync(dest, { recursive: true });
      await page.screenshot({path:path.join(dest, viewport.width + '-' + stage + '.png'),fullPage:true});
    }
  }
  return { page, action, content, layout };
}

for (const size of sizes) {
  test('ASCI research ' + size.width + ': supplement, failure, correction, reproducible report and undo', {timeout:40000}, async t => {
    const { page, action, content, layout } = await open(t, size);
    await layout('home');
    const start = page.locator('[data-demo-start]');
    assert.ok(await start.isVisible());
    assert.ok((await start.boundingBox()).y < size.height);
    await start.focus();
    await page.keyboard.press('Enter');
    await layout('plan');
    await action('start');
    await layout('execute');
    await page.locator('#toggleTips').uncheck();
    assert.equal(await page.locator('.mock-tip').isVisible(), false);
    await action('insert');
    await action('independent');
    await action('fail');
    await layout('failed');
    assert.match(await content(), /补查失败/);
    await action('receive');
    await layout('review');
    await action('approve');
    await action('compose');
    await action('sign');
    assert.match(await content(), /方向相反/);
    await layout('result');
    await page.getByRole('button',{name:'B2 v1', exact:true}).click();
    assert.ok(await page.locator('.notes details[open]').isVisible());
    await action('fail');
    assert.match(await content(), /复查失败/);
    assert.match(await content(), /方向相反/);
    await action('withdraw');
    await action('fail');
    assert.doesNotMatch(await content(), /方向相反/);
    await action('receive');
    await action('approve');
    await action('compose');
    await action('sign');
    assert.match(await content(), /均观察到提高/);
    const download = page.waitForEvent('download');
    await action('export');
    const stream = await (await download).createReadStream();
    let raw = '';
    for await (const part of stream) raw += part;
    const manifest = JSON.parse(raw);
    assert.equal(manifest.nodes.length, 10);
    assert.equal(manifest.effects.B, 10);
    assert.equal(manifest.nodes[5].runs, 5);
    assert.equal(manifest.counts.materials, 4);
    await page.getByText('核验已有复现清单').click();
    await page.locator('#verifyFile').setInputFiles({name:'record.json',mimeType:'application/json',buffer:Buffer.from(raw)});
    await page.getByText(/已按同版材料复算/).waitFor();
    assert.match(await page.locator('#verifyStatus').innerText(), /历史版本 · 已撤回/);
    await action('undo');
    assert.equal(await page.locator('[data-act="sign"]').count(), 0);
    await action('reset');
    await action('reset-ok');
    await page.locator('input[value="local"]').check();
    await start.click();
    await action('start');
    assert.equal(await page.locator('[data-act="insert"]').count(), 0);
    await action('independent');
    await action('compose');
    await action('sign');
    assert.match(await content(), /待补证/);
    assert.doesNotMatch(await content(), /均观察到提高/);
  });
}

test('simulated dispute preserves initial judgment, rejects a false direction and lets the reviewer decide', async t => {
  const {page, action, content, layout} = await open(t, sizes[1]);
  for (const step of ['plan', 'start', 'independent', 'insert', 'receive', 'dispute']) await action(step);
  assert.equal(await page.locator('[data-act="adjudicate"]').count(), 0);
  await action('role');
  await layout('dispute');
  await page.locator('[name=verdict][value=higher]').check();
  await page.locator('textarea[name=reason]').fill('根据材料核对');
  await action('initial');
  await action('adjudicate');
  assert.match(await content(), /不符/);
  await page.locator('[name=verdict][value=opposite]').check();
  await page.locator('textarea[name=reason]').fill('B2 提醒组完播人数比对照组少十人。');
  await action('adjudicate');
  await action('compose');
  assert.match(await content(), /方向相反/);
});

test('extending a finished custom plan reopens execution before the results can be viewed', {timeout:50000}, async t => {
  const { page, action } = await open(t, sizes[0]);
  await action('custom');
  for (const id of ['review-write','outline-gen','abstract-screen']) {
    await page.locator('.s1-node-card[onclick*="' + id + '"]').click();
  }
  await page.click('#startPipelineBtn');
  const next = page.locator('#nextBtn');
  for (let i=0; i<3; i++) await next.click({timeout:12000});
  await page.getByRole('button', {name:/查看结果/}).waitFor({timeout:12000});
  await page.locator('#nonlinearActions button').click();
  assert.match(await page.innerText('#progressText'), /3\s*\/\s*4/);
  assert.match(await next.innerText(), /执行下一步/);
  assert.match(await page.innerText('#taskBadge'), /任务执行中/);
  await next.click();
  await page.getByRole('button', {name:/查看结果/}).waitFor({timeout:12000});
  assert.match(await page.innerText('#progressText'), /4\s*\/\s*4/);
  await next.click();
  assert.match(await page.innerText('#s3ManifestFacts'), /实际执行节点：4 \/ 4/);
});

test('custom quick template preserves screening counts and marks an unchanged handoff correctly', {timeout:70000}, async t => {
  const {page, action, layout} = await open(t, sizes[0]);
  await action('custom');
  await layout('custom');
  await page.click('#startPipelineBtn');
  for (let i=0; i<4; i++) await page.click('#nextBtn', {timeout:12000});
  await page.getByRole('button',{name:'全选排除'}).click({timeout:12000});
  assert.match(await page.innerText('#taskTree'), /18 条/);
  assert.doesNotMatch(await page.innerText('#taskTree'), /21 条/);
  for (let i=0; i<2; i++) await page.click('#nextBtn',{timeout:12000});
  await page.getByRole('button',{name:/人工接管/}).click({timeout:12000});
  assert.match(await page.innerText('#hitlStatusBox'), /待|接管/);
  assert.doesNotMatch(await page.innerText('#ctrlProgress'), /正在执行/);
  await page.click('.draft-submit-btn');
  await page.getByRole('button',{name:/查看结果/}).click({timeout:12000});
  assert.match(await page.innerText('#s3Abstract'), /18 条/);
  assert.match(await page.innerText('#screen3'), /原样提交/);
  assert.doesNotMatch(await page.innerText('#screen3'), /已由人工修改|汇总 21 条/);
});

test('keyboard-only decline and independent JSON check work without sharing a page session', {timeout:25000}, async t => {
  const {page,content,layout} = await open(t, sizes[0]);
  async function press(target) {
    const button = page.locator('[data-act="' + target + '"]');
    for (let i=0; i<30; i++) {
      await page.keyboard.press('Tab');
      if (await button.evaluate(el => el === document.activeElement)) {
        assert.ok(await button.evaluate(el => getComputedStyle(el).outlineStyle !== 'none'));
        return page.keyboard.press('Enter');
      }
    }
    assert.fail('Tab did not reach ' + target);
  }
  for (const step of ['plan','start','decline','independent','compose','sign']) await press(step);
  assert.match(await content(), /待补证/);
  const file = page.waitForEvent('download');
  await press('export');
  let raw = '';
  for await (const part of await (await file).createReadStream()) raw += part;
  const receiver = await open(t, sizes[1]);
  await receiver.page.getByText('核验已有复现清单').click();
  const upload = async body => receiver.page.locator('#verifyFile').setInputFiles({
    name:'check.json', mimeType:'application/json', buffer:Buffer.from(body)
  });
  await upload(raw);
  await receiver.page.getByText(/已按同版材料复算/).waitFor();
  await receiver.layout('verified');
  await upload(JSON.stringify({...JSON.parse(raw), packet:'wrong'}));
  await receiver.page.getByText(/无法复现/).waitFor();
  await layout('limited');
});

test('all 14 registered custom nodes are visible, and a skipped step never claims execution', {timeout:40000}, async t => {
  const {page,action,layout} = await open(t, sizes[1]);
  await action('custom');
  await layout('custom');
  assert.equal(await page.locator('.s1-node-card:visible').count(), 14);
  assert.equal(await page.locator('.s1-template-btn').count(), 3);
  await page.click('#startPipelineBtn');
  await page.click('#degradeDemoBtn');
  assert.equal(await page.locator('#taskTree .tree-step-status.skipped').count(),5);
  await page.click('#nextBtn');
  await page.getByRole('button',{name:/人工接管/}).click({timeout:12000});
  const editor = page.locator('#draftTextarea');
  await editor.fill('本次手动补充了研究限制。');
  await page.click('.draft-submit-btn');
  await page.getByRole('button',{name:/查看结果/}).click({timeout:12000});
  assert.match(await page.innerText('#s3ManifestFacts'), /实际执行节点：1 \/ 6/);
  assert.match(await page.innerText('#s3Title'), /人工修改/);
  assert.match(await page.innerText('#s3Abstract'), /未执行摘要筛选/);
  await page.getByRole('button',{name:/重新开始/}).click();
  await page.click('#backToStudy');
  assert.ok(await page.locator('[data-demo-start]').isVisible());
});

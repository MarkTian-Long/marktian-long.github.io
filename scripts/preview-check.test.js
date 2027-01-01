'use strict';
// Temporary read-only verification of an authorized preview. No HTML payloads.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('@playwright/test');
const sharp = require('sharp');
const { runPreviewSession } = require('./blog-preview-session');
const { sha256 } = require('./check-blog-opening-image');
const { createStaticServer, BLOCKED_BROWSER_PORTS } = require('./equivalence/servers');

const mode = 'candidate';
const slug = 'ai-model-program-division';
const rootDir = path.resolve(__dirname, '..');
const outputDir = 'build/candidate-site/blog-preview/' + slug + '-review';
const evidenceDir = 'build/blog-preview-evidence/' + slug + '-review-' + mode;
const read = (...parts) => fs.readFileSync(path.join(rootDir, ...parts));

function emitImage(name, bytes) {
  console.log(['REVIEW_FILE', mode, name, bytes.length, sha256(bytes)].join('|'));
  const chunks = bytes.toString('base64').match(/.{1,2000}/g);
  chunks.forEach((s, i) => console.log(['REVIEW_BLOB', mode, name, i, chunks.length, s].join('|')));
}

test('Read each chapter conclusion, check review and mobile zoom for the model/program preview', { timeout: 210000 }, async () => {
  const candidate = mode === 'candidate';
  const checked = await require('../tools/blog/build-preview').buildPreview({rootDir, mode:'check', sourcePath:'drafts/blog/' + slug + '.md'});
  assert.equal(checked.reviewSync.action, 'reuse');
  const r = await runPreviewSession({
    rootDir, mode, sourcePath: 'drafts/blog/' + slug + '.md', evidenceDir,
    ...(candidate ? { outputDir } : {}), emitApproved: false,
  });
  assert.deepEqual(r.reviewSync, checked.reviewSync);
  assert.equal(r.previewSha256, sha256(read(r.previewPath)), 'Stored preview differs from build');
  assert.ok(r.automationPassed && r.views.length === 4 && r.views.every(v => v.review));
  const asset = r.images.find(a => a.src === 'assets/images/blog/' + slug + '/model-program-recall.webp');
  assert.ok(asset && r.images.length === 4);
  const screenshots = new Map();
  for (const name of ['mobile-dark-review.jpg', 'mobile-light-opening.jpg', 'mobile-light-table-1.jpg']) {
    assert.ok(r.views.some(v => v.screens.includes(name)));
    screenshots.set(name, read(evidenceDir, name));
  }

  let browser, server, origin = 'https://marktian-long.github.io';
  const measurements = [];
  try {
    if (candidate) {
      server = createStaticServer({ rootDir: path.join(rootDir, outputDir), label: 'review-check' });
      await new Promise((resolve, reject) => {
        server.once('error', reject);
        function listen() {
          server.listen(0, '127.0.0.1', () =>
            BLOCKED_BROWSER_PORTS.has(server.address().port) ? server.close(listen) : resolve());
        }
        listen();
      });
      origin = 'http://127.0.0.1:' + server.address().port;
    }
    const executablePath = process.env.PLAYWRIGHT_EXECUTABLE_PATH || undefined;
    browser = await chromium.launch({ headless: true, executablePath });
    for (const width of [390, 1280]) {
      const mobile = width === 390, height = mobile ? 844 : 900;
      const page = await browser.newPage({ viewport: { width, height }, isMobile: mobile });
      page.setDefaultTimeout(15000);
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      const original = origin + '/' + asset.src;
      let requests = 0;
      await page.route('**/*', route => {
        const url = route.request().url();
        if (new URL(url).origin !== origin) return route.abort();
        if (url === original && ++requests === 1) return route.fulfill({ status: 404, body: '' });
        return route.continue();
      });
      const response = await page.goto(origin + '/' + r.previewPath + '?v=' + r.previewSha256.slice(0, 16));
      assert.equal(response.status(), 200);
      assert.equal(sha256(await response.body()), r.previewSha256);
      const claims = page.locator('.post-body p strong');
      const texts = (await claims.allTextContents()).map(t=>t.trim());
      const sections = await page.locator('.post-body h2').allTextContents();
      assert.ok(sections.filter(t=>/^[一二三四]、/.test(t.trim())).length===4);
      const draft = read('drafts','blog', slug+'.md').toString('utf8').split('## 参考资料')[0];
      const expected = [...draft.matchAll(/\*\*([^*\n]+)\*\*/g)].map(m=>m[1].trim());
      assert.equal(expected.length,8);
      assert.deepEqual(texts,expected);
      assert.equal(await page.locator('.post-body table tbody tr').count(),3);
      assert.ok(texts.at(-1).includes('分开决定'));
      assert.ok(await claims.last().evaluate(node=>parseInt(getComputedStyle(node).fontWeight,10)>=600));
      assert.ok(await claims.last().isVisible());
      for (const j of (mobile ? [0, texts.length-1] : [texts.length-1])) {
        await claims.nth(j).evaluate(el => el.parentElement.scrollIntoView({block:'center',behavior:'instant'}));
        await page.evaluate(()=>document.fonts.ready);
        const shot = await page.screenshot({animations:'disabled'});
        screenshots.set((mobile?'mobile':'desktop')+'-claim-'+(j?'final':'first')+'.jpg',await sharp(shot).jpeg({quality:83}).toBuffer());
      }
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      const open = page.locator('.top-bar .review-map-link[aria-haspopup="dialog"]');
      const dialog = page.locator('.review-map-dialog'), img = dialog.locator('img');
      const zoom = dialog.locator('[data-zoom]'), link = dialog.locator('[data-original]');
      await open.waitFor();
      assert.equal(requests, 0, 'Review loaded before activation');
      await open.click();
      await dialog.getByText('回顾图加载失败，可尝试打开原图。', { exact: true }).waitFor();
      assert.ok(await zoom.isDisabled() && await img.isHidden() && await link.isVisible());
      assert.equal(await link.getAttribute('href'), original);
      await dialog.locator('[data-close]').click();
      await dialog.waitFor({ state: 'hidden' });
      const [retry] = await Promise.all([page.waitForResponse(original), open.click()]);
      assert.equal(retry.status(), 200);
      assert.equal(sha256(await retry.body()), asset.sha256);
      await img.waitFor();
      assert.equal(requests, 2);
      const fit = await img.boundingBox();
      assert.ok(fit.x >= -1 && fit.y >= -1 && fit.x + fit.width <= width + 1 && fit.y + fit.height <= height + 1);
      await zoom.click();
      const full = await img.boundingBox();
      assert.ok(full.width > fit.width && full.width >= asset.width);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      const pan = await dialog.locator('.review-map-frame').evaluate(f => {
        f.scrollTo(f.scrollWidth, f.scrollHeight);
        return [f.scrollLeft, f.scrollTop];
      });
      assert.ok(pan[0] > 0);
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => document.activeElement?.classList.contains('review-map-link'));
      assert.deepEqual(errors, []);
      measurements.push({ width, requests, fit, full, pan });
      await page.close();
    }
  } finally {
    try { if (browser) await browser.close(); }
    finally { if (server?.listening) await new Promise(resolve => server.close(resolve)); }
  }
  const views = r.views.map(v => [v.viewport, v.theme, v.metrics.documentWidth, v.references, v.review]);
  console.log('REVIEW_RESULT|' + JSON.stringify({
    mode, reviewSync: r.reviewSync, url: r.verifiedUrl, source: r.sourceSha256, html: r.previewSha256, files: r.files,
    images: r.images.map(a => [path.basename(a.src), a.width, a.height, a.bytes, a.sha256]),
    runtime: r.shared.map(f => [path.basename(f.relative), f.sha256]), views, measurements,
  }));
  for (const [name, bytes] of screenshots) emitImage(name, bytes);
});

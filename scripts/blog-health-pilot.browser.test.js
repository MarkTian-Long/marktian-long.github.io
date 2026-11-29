'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { chromium } = require('@playwright/test');
const { buildPublicDist } = require('./build-public-dist');
const { createStaticServer, BLOCKED_BROWSER_PORTS } = require('./equivalence/servers');

const routes = [
  { id: 'archive', route: '/tools/blog/', heading: 'h1', ready: '.post-title' },
  { id: 'article', route: '/tools/blog/posts/agent-boundary.html', heading: 'h1', ready: '.post-reading-meta' },
];
const viewports = [{ width: 390, height: 844 }, { width: 1440, height: 900 }];

async function withSite(run) {
  const outputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-health-'));
  let browser, server;
  try {
    buildPublicDist({ outputDir });
    server = createStaticServer({ rootDir: outputDir, label: 'blog-health' });
    const url = await new Promise((resolve, reject) => {
      server.once('error', reject);
      const listen = () => server.listen(0, '127.0.0.1', () => {
        const { port } = server.address();
        if (BLOCKED_BROWSER_PORTS.has(port)) return server.close(listen);
        resolve('http://127.0.0.1:' + port);
      });
      listen();
    });
    browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH } : {}) });
    await run(browser, url);
  } finally {
    if (browser) await browser.close();
    if (server) await new Promise(resolve => server.close(resolve));
    fs.rmSync(outputDir, { recursive: true, force: true });
  }
}

async function blockExternal(page) {
  await page.route('https://**/*', route => route.abort());
}

test('blog health pilot paints readable content while external font CSS is held', { timeout: 60000 }, async () => {
  await withSite(async (browser, url) => {
    for (const spec of routes) {
      const page = await browser.newPage({ viewport: viewports[0] });
      await blockExternal(page);
      let release;
      let requested = false;
      const gate = new Promise(resolve => { release = resolve; });
      await page.route('https://fonts.googleapis.com/**', async route => {
        requested = true;
        await gate;
        await route.fulfill({ contentType: 'text/css', body: '/* delayed stylesheet fixture */' });
      });
      try {
        await page.goto(url + spec.route, { waitUntil: 'domcontentloaded', timeout: 10000 });
        await page.locator(spec.heading).first().waitFor({ state: 'visible' });
        await page.waitForFunction(() => performance.getEntriesByName('first-contentful-paint').length > 0, null, { timeout: 8000 });
        assert.ok(requested, spec.id + ' must actually request font CSS');
        assert.equal(await page.locator('link[data-blog-fonts]').getAttribute('rel'), 'preload');
        release();
        await page.waitForFunction(() => document.querySelector('link[data-blog-fonts]').rel === 'stylesheet');
      } finally {
        release();
        await page.close();
      }

      const noScript = await browser.newPage({ javaScriptEnabled: false, viewport: viewports[0] });
      try {
        await blockExternal(noScript);
        await noScript.route('https://fonts.googleapis.com/**', route => route.fulfill({ contentType: 'text/css', body: '' }));
        await noScript.goto(url + spec.route, { waitUntil: 'domcontentloaded' });
        await noScript.locator(spec.heading).first().waitFor({ state: 'visible' });
        if (spec.id === 'archive') await noScript.locator('a[href*="posts/"]').first().waitFor({ state: 'visible' });
        assert.equal(await noScript.locator('noscript link[rel="stylesheet"]').count(), 1);
      } finally {
        await noScript.close();
      }
    }
  });
});

test('blog health pilot keeps key secondary text readable in both themes and widths', { timeout: 120000 }, async () => {
  await withSite(async (browser, url) => {
    for (const viewport of viewports) {
      for (const dark of [false, true]) {
        for (const spec of routes) {
          const page = await browser.newPage({ viewport, colorScheme: dark ? 'dark' : 'light' });
          try {
            await blockExternal(page);
            await page.addInitScript(value => localStorage.setItem('blog_theme', value), dark ? 'dark' : 'light');
            await page.goto(url + spec.route, { waitUntil: 'domcontentloaded' });
            await page.locator(spec.ready).first().waitFor({ state: 'visible' });
            await page.addStyleTag({ content: '* { transition: none !important; animation: none !important; }' });
            const selectors = spec.id === 'archive'
              ? ['.blog-label', viewport.width < 600 ? '.cat-tab.active' : '.cat-btn.active', viewport.width < 600 ? '#timeLabelMobile' : '#timeLabelDesktop', '.post-tag']
              : ['.post-date', '.post-reading-meta', '#post-tags .tag'];
            for (const selector of selectors) {
              const target = page.locator(selector + ':visible').first();
              await target.waitFor({ state: 'visible' });
              const contrast = await target.evaluate(el => {
                const rgba = s => (s.match(/[\d.]+/g) || []).map(Number);
                const composite = (fg, bg) => bg.map((v, i) => (fg[i] * (fg[3] ?? 1)) + v * (1 - (fg[3] ?? 1)));
                const luminance = c => c.map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
                  .reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
                const chain = [];
                for (let n = el; n; n = n.parentElement) chain.unshift(n);
                const bg = chain.reduce((c, n) => composite(rgba(getComputedStyle(n).backgroundColor), c), [255, 255, 255]);
                const fg = composite(rgba(getComputedStyle(el).color), bg);
                const pair = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
                return (pair[0] + .05) / (pair[1] + .05);
              });
              assert.ok(contrast >= 4.5, spec.id + ' ' + selector + ' contrast ' + contrast.toFixed(2) + ' at ' + viewport.width + '/' + dark);
            }
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
            const screenshots = process.env.BLOG_HEALTH_SCREENSHOT_DIR;
            if (screenshots) {
              fs.mkdirSync(screenshots, { recursive: true });
              await page.screenshot({ path: path.join(screenshots, spec.id + '-' + viewport.width + '-' + (dark ? 'dark' : 'light') + '.png') });
            }
          } finally {
            await page.close();
          }
        }
      }
    }
  });
});


// Opt-in visual review of real external fonts. Regular CI remains network independent.
// BLOG_HEALTH_REAL_FONT_REVIEW=1 node --test scripts/blog-health-pilot.browser.test.js
// Set BLOG_HEALTH_SCREENSHOT_DIR to save images; otherwise emit reviewable JPEG evidence.
if (process.env.BLOG_HEALTH_REAL_FONT_REVIEW === '1') {
  test('capture candidate visual evidence after loading real blog fonts', { timeout: 180000 }, async () => {
    await withSite(async (browser, url) => {
      for (const viewport of viewports) {
        for (const dark of [false, true]) {
          for (const spec of routes) {
            const page = await browser.newPage({ viewport, colorScheme: dark ? 'dark' : 'light' });
            try {
              await page.route('**/*', route => {
                const request = new URL(route.request().url());
                return request.origin === url || ['fonts.googleapis.com', 'fonts.gstatic.com'].includes(request.hostname)
                  ? route.continue() : route.abort();
              });
              await page.addInitScript(value => localStorage.setItem('blog_theme', value), dark ? 'dark' : 'light');
              await page.goto(url + spec.route, { waitUntil: 'domcontentloaded', timeout: 15000 });
              await page.locator(spec.ready).first().waitFor({ state: 'visible' });
              await page.waitForFunction(() => document.querySelector('link[data-blog-fonts]').rel === 'stylesheet', null, { timeout: 15000 });
              const fonts = await page.evaluate(async () => {
                const names = ['Libre Baskerville', 'Source Sans 3'];
                await Promise.all(names.map(name => document.fonts.load('400 20px "' + name + '"', 'Agent AI Builder')));
                await document.fonts.ready;
                return names.map(name => ({ name, loaded: [...document.fonts].some(face => face.family.replace(/["']/g, '') === name && face.status === 'loaded') }));
              });
              assert.ok(fonts.every(font => font.loaded), JSON.stringify(fonts));
              assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), 'no horizontal overflow');
              const id = spec.id + '-' + viewport.width + '-' + (dark ? 'dark' : 'light');
              console.log('BLOG_VISUAL_FONTS ' + id + ' ' + JSON.stringify(fonts));
              const capture = async (label) => {
                const screenshot = await page.screenshot({ type: 'jpeg', quality: 55, animations: 'disabled' });
                const outputDir = process.env.BLOG_HEALTH_SCREENSHOT_DIR;
                if (outputDir) {
                  fs.mkdirSync(outputDir, { recursive: true });
                  fs.writeFileSync(path.join(outputDir, label + '-real-fonts.jpg'), screenshot);
                  return;
                }
                const chunks = screenshot.toString('base64').match(/.{1,3000}/g);
                for (let index = 0; index < chunks.length; index++) {
                  console.log('BLOG_VISUAL_IMAGE ' + label + ' ' + (index + 1) + '/' + chunks.length + ' ' + chunks[index]);
                }
              };
              await capture(id);
              if (spec.id === 'archive' && viewport.width === 390) {
                const tabs = page.locator('.cat-tab:visible');
                if (await tabs.count() > 1) {
                  await tabs.nth(1).click();
                  await page.locator('.cat-tab.active:visible').waitFor({ state: 'visible' });
                  await capture(id + '-filter');
                }
              }
              if (spec.id === 'article' && viewport.width === 1440) {
                const tocLink = page.locator('.toc-list a:visible').first();
                if (await tocLink.count()) {
                  await tocLink.hover();
                  await capture(id + '-toc');
                }
              }
            } finally {
              await page.close();
            }
          }
        }
      }
    });
  });
}

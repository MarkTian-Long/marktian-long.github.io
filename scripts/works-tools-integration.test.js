'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const cheerio = require('cheerio');
const { publicFiles } = require('./public-dist-manifest');
const { toolPages } = require('./site-config');

const repoRoot = path.resolve(__dirname, '..');

function read(relativePath) {
  return fs.readFileSync(path.join(repoRoot, relativePath), 'utf8');
}

function resolveLocalHref(pagePath, href) {
  const cleanHref = href.split(/[?#]/, 1)[0];
  if (cleanHref.startsWith('/')) return cleanHref.slice(1).replace(/\\/g, '/');
  return path.relative(repoRoot, path.resolve(path.dirname(path.join(repoRoot, pagePath)), cleanHref))
    .split(path.sep)
    .join('/');
}

test('homepage exposes eight trustworthy tool links without unverified outcome claims', () => {
  const $ = cheerio.load(read('index.html'));
  const expected = new Map([
    ['tools/esop-extractor/index.html', ['esop-extractor', /提取.*(?:核对|复核|核验).*对标/]],
    ['tools/stock/index.html', ['financial-rag', /(?:行情|异动).*(?:依据|补查|核对).*(?:研究稿|简报|研报)/]],
    ['tools/service-agent/index.html', ['service-agent', /分流.*(?:风险|漏分|接管|人工)/]],
    ['tools/asci/index.html', ['asci-research-system', /(?:编排|计划).*(?:补查|补证).*(?:成果|综述|结论)/]],
    ['tools/ai-insights/index.html', ['ai-insights', /(?:证据账本|参考来源)/]],
    ['tools/radar/index.html', ['radar', /研究(?:意图|问题)/]],
    ['tools/trends/index.html', ['trends', /(?:可追溯|核对来源)/]],
    ['tools/agent-hub/index.html', ['agent-hub', /是否需要 Agent/]],
  ]);
  const items = $('#tools .works-item').toArray();

  assert.equal(items.length, 8);
  assert.equal(new Set(items.map(item => $(item).attr('href'))).size, 8);
  for (const item of items) {
    const href = $(item).attr('href');
    assert.ok(expected.has(href), `unexpected homepage tool href: ${href}`);
    const [portfolioId, taskPattern] = expected.get(href);
    assert.equal($(item).attr('data-portfolio-id'), portfolioId, `${href} should map to its evidence record`);
    assert.equal($(item).attr('target'), '_blank', `${href} should open in a new tab`);
    assert.ok(new Set(($(item).attr('rel') || '').split(/\s+/)).has('noopener'), `${href} needs rel=noopener`);
    assert.match($(item).find('.works-desc').text(), taskPattern, `${href} description should state its task`);
  }

  const sectionText = $('#tools').text();
  assert.doesNotMatch(sectionText, /≥\s*95%/);
  assert.doesNotMatch(sectionText, /5\s*步全链路/);
});

test('each prototype links to a matching page, evidence record and reading', () => {
  const home = cheerio.load(read('index.html'));
  const records = JSON.parse(read('docs/portfolio-evidence.examples.json')).portfolio;
  const prototypes = records.filter(record =>
    record.status === 'published' && ['interactive-demo', 'research-system'].includes(record.type)
  );
  assert.equal(prototypes.length, 4);
  for (const { id, title, links } of prototypes) {
    const card = home('#tools [data-portfolio-id="' + id + '"]');
    const demo = cheerio.load(read(links.demo));
    const route = '/' + path.posix.dirname(links.demo) + '/';
    const config = toolPages.find(tool => tool.path === route);
    assert.equal(card.attr('href'), links.demo);
    assert.equal(card.find('.works-title').text().trim(), title);
    assert.equal(config.title, title);
    assert.equal(demo('title').text().trim(), title);
    assert.equal(demo('meta[property="og:title"]').attr('content'), title);
    assert.equal(demo('meta[name="description"]').attr('content'), config.description);
    assert.match(links.article, /^tools\/blog\/posts\/[a-z0-9-]+\.html$/);
    assert.ok(fs.existsSync(path.join(repoRoot, links.article)), links.article);
  }
});

test('the four information tools expose one consistent workflow navigation contract', () => {
  const pages = [
    ['tools/radar/index.html', '信源'],
    ['tools/trends/index.html', '信号'],
    ['tools/ai-insights/index.html', '分析'],
    ['tools/agent-hub/index.html', '方法'],
  ];
  const expectedTargets = pages.map(([page]) => page);

  for (const [page] of pages) {
    const $ = cheerio.load(read(page));
    const workflow = $('nav[data-workflow-nav]');
    assert.equal(workflow.length, 1, `${page} should expose one semantic workflow navigation`);

    const anchors = workflow.find('a').toArray();
    assert.equal(anchors.length, pages.length, `${page} should expose exactly four workflow steps`);
    const actualTargets = anchors.map((anchor, index) => {
      const href = $(anchor).attr('href');
      assert.ok(href, `${page} workflow step ${index + 1} needs an href`);
      assert.match(
        $(anchor).text().replace(/\s+/g, ' ').trim(),
        new RegExp(`^0?${index + 1}\\s+${pages[index][1]}`),
        `${page} workflow step ${index + 1} needs the canonical label`,
      );
      return resolveLocalHref(page, href);
    });
    assert.deepEqual(actualTargets, expectedTargets, `${page} workflow hrefs must use the canonical order`);

    const current = workflow.find('[aria-current="step"]');
    assert.equal(current.length, 1, `${page} should expose exactly one current workflow step`);
    assert.equal(resolveLocalHref(page, current.attr('href')), page, `${page} should mark only itself as current`);
  }
});

test('information tools use reader-facing authorship language', () => {
  for (const page of ['tools/radar/index.html', 'tools/trends/index.html']) {
    assert.doesNotMatch(read(page), /(?:Claude|Codex) 点评/, `${page} should name the author judgment, not the tool used to draft it`);
  }
});

test('public manifest includes every local runtime asset referenced by the eight tool pages', () => {
  const pages = [
    'tools/esop-extractor/index.html',
    'tools/stock/index.html',
    'tools/service-agent/index.html',
    'tools/asci/index.html',
    'tools/ai-insights/index.html',
    'tools/radar/index.html',
    'tools/trends/index.html',
    'tools/agent-hub/index.html',
  ];
  const manifest = new Set(publicFiles(repoRoot));

  for (const page of pages) {
    assert.ok(manifest.has(page), `${page} must be public`);
    const $ = cheerio.load(read(page));
    $('[src], link[href]').each((_, element) => {
      const reference = $(element).attr('src') || $(element).attr('href');
      if (!reference || /^(?:https?:|data:|mailto:|tel:|\/\/|#)/i.test(reference)) return;
      const target = resolveLocalHref(page, reference);
      assert.ok(fs.existsSync(path.join(repoRoot, target)), `${page} references missing source asset ${target}`);
      assert.ok(manifest.has(target), `${page} references non-public asset ${target}`);
    });
  }
});

test('portfolio evidence covers all eight public tools while retaining the private case', () => {
  const evidence = JSON.parse(read('docs/portfolio-evidence.examples.json'));
  const expectedIds = [
    'esop-extractor',
    'financial-rag',
    'service-agent',
    'asci-research-system',
    'ai-insights',
    'radar',
    'trends',
    'agent-hub',
    'aml-due-diligence',
  ];

  assert.deepEqual(evidence.portfolio.map(record => record.id), expectedIds);
  assert.equal(evidence.portfolio.filter(record => record.status === 'published').length, 8);
  assert.equal(evidence.portfolio.find(record => record.id === 'aml-due-diligence').status, 'private');
});

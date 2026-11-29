const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const { publicFiles, resolvePublicPath, validateManifest } = require('./public-dist-manifest');
const { isLocalReference, referencedPaths, resolveReference, checkPublicDist } = require('./check-public-dist');
const { outputDirFromArgs, buildPublicDist } = require('./build-public-dist');

const repoRoot = path.resolve(__dirname, '..');

test('public dist manifest includes every public entrypoint and excludes dev-only files', () => {
  const files = publicFiles(repoRoot);

  assert.deepEqual(validateManifest(repoRoot, files), []);
  assert.ok(files.includes('index.html'));
  assert.ok(files.includes('tools/blog/article-links.css'));
  assert.ok(files.includes('tools/blog/article-runtime.js'));
  assert.ok(files.includes('tools/blog/share-card.html'));
  assert.ok(files.includes('tools/blog/share-card.css'));
  assert.ok(files.includes('tools/blog/share-card.js'));
  assert.ok(files.includes('tools/blog/vendor/qrcode-generator.js'));
  assert.ok(files.includes('tools/blog/data/share-card-config.json'));
  assert.ok(files.includes('tools/blog/data/featured-posts.json'));
  assert.ok(files.includes('tools/blog/index.html'));
  assert.ok(files.includes('tools/blog/posts/agent-boundary.html'));
  assert.ok(files.includes('tools/service-agent/index.html'));
  assert.ok(files.includes('tools/esop-extractor/app.js'));
  assert.ok(files.includes('tools/stock/app.js'));
  assert.ok(!files.some(file => file.startsWith('tools/dashboard/')));
  assert.ok(!files.some(file => file.startsWith('tools/product-collector/')));
  assert.ok(!files.some(file => /(?:README\.md|config\.example\.js|gen_index\.js|proxy\.py)$/.test(file)));
});

test('public dist derives the exact blog image allowlist from metadata', () => {
  const rootDir = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-public-images-'));
  fs.mkdirSync(path.join(rootDir, 'tools/blog/data'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'tools/blog/posts'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'assets/images/blog/sample-post'), { recursive: true });
  fs.writeFileSync(path.join(rootDir, 'assets/images/blog/sample-post/orphan.webp'), 'orphan');
  fs.writeFileSync(
    path.join(rootDir, 'tools/blog/data/posts-meta.json'),
    JSON.stringify({
      version: 4,
      image_contract: { version: 1, legacy_without_visuals: [] },
      posts: [{
        slug: 'sample-post',
        visuals: {
          cover: {
            src: 'assets/images/blog/sample-post/cover.jpg',
            alt: 'Sample cover',
            width: 1200,
            height: 630,
          },
          inline: [{
            src: 'assets/images/blog/sample-post/context-loop.webp',
            alt: 'Context loop',
            caption: 'One sentence',
            width: 1280,
            height: 720,
          }],
        },
      }],
    }),
    'utf8',
  );

  const files = publicFiles(rootDir);
  assert.ok(files.includes('assets/images/blog/sample-post/cover.jpg'));
  assert.ok(files.includes('assets/images/blog/sample-post/context-loop.webp'));
  assert.ok(!files.includes('assets/images/blog/sample-post/orphan.webp'));
  assert.match(
    validateManifest(rootDir, files).join('\n'),
    /Missing public source file: assets\/images\/blog\/sample-post\/cover\.jpg/,
  );
});

test('Stock and ESOP load their application logic from dedicated files', () => {
  const fixtures = [
    ['tools/esop-extractor/index.html', 'tools/esop-extractor/app.js'],
    ['tools/stock/index.html', 'tools/stock/app.js'],
  ];
  for (const [htmlFile, appFile] of fixtures) {
    const html = require('node:fs').readFileSync(path.join(repoRoot, htmlFile), 'utf8');
    assert.match(html, new RegExp(`<script\\s+src=["']\\./app\\.js["']><\\/script>`));
    assert.doesNotMatch(html, /function\s+(?:startExtraction|handleSend)\s*\(/);
    assert.match(require('node:fs').readFileSync(path.join(repoRoot, appFile), 'utf8'), /function\s+/);
  }
});

test('public dist smoke resolves local asset and data references only', () => {
  assert.equal(isLocalReference('https://example.com'), false);
  assert.equal(isLocalReference('#tools'), false);
  assert.equal(isLocalReference('%23g'), false);
  assert.equal(isLocalReference('assets/js/main.js'), true);
  assert.equal(resolveReference('tools/blog/index.html', '../stock/index.html'), 'tools/stock/index.html');
  assert.deepEqual(
    referencedPaths('index.html', '<script src="assets/js/main.js"></script><script>fetch(\'tools/blog/data/posts-meta.json\')</script>'),
    ['assets/js/main.js', 'tools/blog/data/posts-meta.json'],
  );
});

test('external scripts resolve fetch paths from the document that executes them', () => {
  assert.deepEqual(
    referencedPaths(
      'tools/blog/article-runtime.js',
      "fetch('../data/posts-meta.json')",
      'tools/blog/posts/example.html',
    ),
    ['tools/blog/data/posts-meta.json'],
  );
  assert.deepEqual(
    referencedPaths(
      'tools/blog/share-card.js',
      "fetch('data/share-card-config.json'); fetch('data/posts-meta.json')",
      'tools/blog/share-card.html',
    ),
    ['tools/blog/data/share-card-config.json', 'tools/blog/data/posts-meta.json'],
  );
});


test('public dist contains a static blog archive with one link per article', () => {
  const outputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-public-dist-'));
  try {
    buildPublicDist({ rootDir: repoRoot, outputDir });
    const metadata = JSON.parse(fs.readFileSync(path.join(repoRoot, 'tools/blog/data/posts-meta.json'), 'utf8'));
    const archive = fs.readFileSync(path.join(outputDir, 'tools/blog/index.html'), 'utf8');
    assert.equal(fs.existsSync(path.join(outputDir, 'llms.txt')), true);
    const links = [...archive.matchAll(/href="(posts\/[^"]+\.html)"/g)].map(match => match[1]);

    assert.equal(links.length, metadata.posts.length);
    assert.equal(new Set(links).size, metadata.posts.length);
    assert.match(archive, /<noscript>[\s\S]*?posts\//);
    assert.match(archive, /class="featured-section"/);
    assert.deepEqual(checkPublicDist({ rootDir: repoRoot, outputDir }), []);
  } finally {
    fs.rmSync(outputDir, { recursive: true, force: true });
  }
});

test('public dist output directory cannot escape the repository', () => {
  assert.throws(() => outputDirFromArgs(['--out', '../outside']), /must stay within the repository/);
  assert.match(outputDirFromArgs(['--out', 'dist/smoke']), /[\\/]dist[\\/]smoke$/);
});

test('public source paths cannot escape or use platform-specific separators', () => {
  assert.throws(() => resolvePublicPath(repoRoot, '../outside.html'), /must stay within the public root/i);
  assert.throws(() => resolvePublicPath(repoRoot, 'assets\\images\\cover.jpg'), /forward-slash relative path/i);
  assert.match(resolvePublicPath(repoRoot, 'assets/images/og-cover.png'), /assets[\\/]images[\\/]og-cover\.png$/);
  assert.match(validateManifest(repoRoot, ['../outside.html']).join('\n'), /must stay within the public root/i);
});

test('public smoke covers explicit directory and same-origin absolute routes', () => {
  const { siteUrl } = require('./site-config');
  assert.equal(resolveReference('tools/blog/posts/example.html', '../'), 'tools/blog/index.html');
  assert.equal(resolveReference('tools/blog/index.html', '/'), 'index.html');
  assert.equal(resolveReference('index.html', 'tools/missing/'), 'tools/missing/index.html');
  assert.equal(isLocalReference(siteUrl + '/tools/blog/'), true);
  assert.equal(resolveReference('index.html', siteUrl + '/tools/blog/?a=1#top'), 'tools/blog/index.html');
  assert.equal(resolveReference('index.html', '//' + new URL(siteUrl).host + '/feed.xml'), 'feed.xml');
  assert.equal(isLocalReference('https://' + new URL(siteUrl).host + '.example.net/tools/blog/'), false);
  assert.equal(resolveReference('index.html', 'https://example.com/tools/blog/'), null);
  assert.deepEqual(referencedPaths('index.html', '<a href="tools/missing/">Missing</a>'), ['tools/missing/index.html']);
});

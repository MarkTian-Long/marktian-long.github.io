const test = require('node:test');
const assert = require('node:assert/strict');

const {
  validateImageContract,
  collectPostImagePaths,
  resolvePostCover,
} = require('./blog-image-contract');

function post(slug, visuals) {
  return {
    slug,
    title: slug,
    summary: `${slug} summary`,
    url: `posts/${slug}.html`,
    ...(visuals ? { visuals } : {}),
  };
}

function cover(slug, overrides = {}) {
  return {
    src: `assets/images/blog/${slug}/cover.jpg`,
    alt: `${slug} 的主题概念插画`,
    width: 1200,
    height: 630,
    ...overrides,
  };
}

function inline(slug, name = 'context-loop', overrides = {}) {
  return {
    src: `assets/images/blog/${slug}/${name}.webp`,
    alt: `${slug} 的上下文闭环示意`,
    caption: '上下文、记忆与反馈形成持续闭环。',
    width: 1280,
    height: 720,
    ...overrides,
  };
}

function metadata(posts, exemptions = []) {
  return {
    image_contract: {
      version: 1,
      legacy_without_visuals: exemptions,
    },
    posts,
  };
}

test('posts may omit visuals regardless of legacy history', () => {
  const posts = [post('new-post'), post('legacy-boundary')];
  assert.doesNotThrow(
    () => validateImageContract(metadata(posts, ['legacy-boundary'])),
  );
});

test('legacy posts may omit visuals', () => {
  const posts = [post('legacy-boundary')];
  assert.doesNotThrow(
    () => validateImageContract(metadata(posts, ['legacy-boundary'])),
  );
});

test('posts may register explanatory inline images without a cover', () => {
  const current = post('body-only-post', { inline: [inline('body-only-post')] });
  assert.doesNotThrow(() => validateImageContract(metadata([current])));
});

test('posts may explicitly declare no images', () => {
  const current = post('empty-visual-post', { inline: [] });
  assert.doesNotThrow(() => validateImageContract(metadata([current])));
});

test('the image contract and legacy exemption list are explicit and exact', () => {
  const legacy = post('legacy-boundary');
  assert.throws(
    () => validateImageContract({ posts: [legacy] }),
    /image_contract/i,
  );
  assert.throws(
    () => validateImageContract(metadata([legacy], ['legacy-boundary', 'legacy-boundary'])),
    /duplicate.*legacy-boundary/i,
  );
  assert.throws(
    () => validateImageContract(metadata([legacy], ['unknown-post'])),
    /unknown.*unknown-post/i,
  );
  assert.throws(
    () => validateImageContract(metadata([legacy], [' legacy-boundary '])),
    /trimmed.*legacy/i,
  );
});

test('post slugs must be lowercase kebab-case before they are used in asset paths', () => {
  for (const slug of ['../escape', 'Upper-Post', 'double--dash', 'trailing-']) {
    const current = post(slug, { cover: cover(slug), inline: [] });
    assert.throws(
      () => validateImageContract(metadata([current])),
      /slug.*lowercase kebab-case/i,
      slug,
    );
  }
});

test('a post with visuals cannot remain in the legacy exemption list', () => {
  const current = post('current-post', {
    cover: cover('current-post'),
    inline: [],
  });
  assert.throws(
    () => validateImageContract(metadata([current], ['current-post'])),
    /current-post.*legacy.*visuals/i,
  );
});

test('cover paths, dimensions, and alt text are validated', () => {
  const cases = [
    [cover('new-post', { src: 'assets/images/blog/other/cover.jpg' }), /new-post.*cover.*path/i],
    [cover('new-post', { src: 'assets/images/blog/new-post/cover.png' }), /new-post.*cover.*path/i],
    [cover('new-post', { width: 1199 }), /new-post.*1200.*630/i],
    [cover('new-post', { height: 629 }), /new-post.*1200.*630/i],
    [cover('new-post', { alt: '' }), /new-post.*cover.*alt/i],
    [cover('new-post', { alt: ` ${'a'.repeat(160)}` }), /new-post.*cover.*alt/i],
    [cover('new-post', { alt: 'a'.repeat(161) }), /new-post.*cover.*alt/i],
  ];
  for (const [candidate, expected] of cases) {
    const current = post('new-post', { cover: candidate, inline: [] });
    assert.throws(() => validateImageContract(metadata([current])), expected);
  }
});

test('editorial image counts are not a publishing quota', () => {
  for (const count of [0, 1, 2, 3, 4, 6, 12]) {
    const slug = 'visual-sequence';
    const images = Array.from({ length: count }, (_, index) => inline(slug, `step-${index + 1}`));
    assert.doesNotThrow(() => validateImageContract(metadata([post(slug, { inline: images })])), `count=${count}`);
    assert.equal(collectPostImagePaths([post(slug, { inline: images })]).length, count);
  }
});

test('all later images still receive path, text, and dimension validation', () => {
  const slug = 'later-validation';
  for (const overrides of [
    { src: 'https://example.com/untrusted.webp' },
    { src: `assets/images/blog/${slug}/../other.webp` },
    { width: 1200, height: 500 },
    { alt: '' },
    { caption: '' },
  ]) {
    const images = Array.from({ length: 5 }, (_, index) => inline(slug, `step-${index + 1}`));
    images.push(inline(slug, 'final-step', overrides));
    assert.throws(() => validateImageContract(metadata([post(slug, { inline: images })])));
  }
});

test('larger image groups do not bypass duplicate checks', () => {
  const slug = 'duplicate-sequence';
  const images = Array.from({ length: 5 }, (_, index) => inline(slug, `step-${index + 1}`));
  images.push({ ...images[0] });
  assert.throws(() => validateImageContract(metadata([post(slug, { inline: images })])), /duplicate/i);
});

test('inline images stay local, descriptive, bounded, and fully described', () => {
  const invalid = [
    [[inline('new-post', 'context-loop', { src: 'https://example.com/image.webp' })], /new-post.*inline.*path/i],
    [[inline('new-post', 'context-loop', { src: 'assets/images/blog/other/context-loop.webp' })], /new-post.*inline.*path/i],
    [[inline('new-post', 'context-loop', { src: 'assets/images/blog/new-post/../other.webp' })], /new-post.*inline.*path/i],
    [[inline('new-post', 'context-loop', { src: 'assets/images/blog/new-post/context-loop.jpg' })], /new-post.*inline.*path/i],
    [[inline('new-post', 'image-1')], /new-post.*descriptive.*filename/i],
    [[inline('new-post', 'Context-Loop')], /new-post.*inline.*path/i],
    [[inline('new-post', 'context-loop', { width: 1200, height: 500 })], /new-post.*source-preserving/i],
    [[inline('new-post', 'context-loop', { height: 630 })], /new-post.*source-preserving/i],
    [[inline('new-post', 'context-loop', { alt: ' ' })], /new-post.*inline.*alt/i],
    [[inline('new-post', 'context-loop', { alt: 'Context ] loop' })], /inline.*alt.*Markdown/i],
    [[inline('new-post', 'context-loop', { alt: 'Context\nloop' })], /inline.*alt.*Markdown/i],
    [[inline('new-post', 'context-loop', { caption: '' })], /new-post.*caption/i],
    [[inline('new-post', 'context-loop', { caption: 'The "context" loop.' })], /caption.*Markdown/i],
    [[inline('new-post', 'context-loop', { caption: 'Context\nloop.' })], /caption.*Markdown/i],
    [[inline('new-post', 'context-loop', { caption: 'c'.repeat(161) })], /new-post.*caption/i],
  ];
  for (const [inlineImages, expected] of invalid) {
    const current = post('new-post', { cover: cover('new-post'), inline: inlineImages });
    assert.throws(() => validateImageContract(metadata([current])), expected);
  }
});

test('inline WebP supports standard, 4:3, and source-preserving dimensions', () => {
  const slug = 'source-chart';
  for (const [width, height] of [[1280, 720], [1280, 960], [1080, 815], [1080, 732], [809, 637]]) {
    const image = inline(slug, 'chart-' + width + '-' + height, { width, height });
    assert.doesNotThrow(() => validateImageContract(metadata([post(slug, { inline: [image] })])), `${width}x${height}`);
  }
  for (const [width, height] of [[639, 500], [1280, 1601], [1280, 300], [1280, 2500]]) {
    const image = inline(slug, 'bad-' + width + '-' + height, { width, height });
    assert.throws(() => validateImageContract(metadata([post(slug, { inline: [image] })])), `${width}x${height}`);
  }
});

test('extended-height diagrams allow tall SVG and source-preserving raster within bounds', () => {
  const slug = 'tall-flow';
  const tallSvg = inline(slug, 'decision-flow', {
    src: `assets/images/blog/${slug}/decision-flow.svg`,
    height: 1024,
  });
  assert.doesNotThrow(() => validateImageContract(metadata([post(slug, { inline: [tallSvg] })])));
  assert.throws(
    () => validateImageContract(metadata([post(slug, { inline: [{ ...tallSvg, height: 1200 }] })])),
    /1280.*720.*1024/,
  );
  assert.doesNotThrow(() => validateImageContract(metadata([post(slug, { inline: [inline(slug, 'context-loop', { height: 1024 })] })])));
  assert.throws(() => validateImageContract(metadata([post(slug, { inline: [inline(slug, 'context-loop', { height: 1601 })] })])), /source-preserving/);
});
test('image paths cannot be duplicated within or across posts', () => {
  const repeatedInline = inline('new-post');
  const current = post('new-post', {
    cover: cover('new-post'),
    inline: [repeatedInline, { ...repeatedInline }],
  });
  assert.throws(
    () => validateImageContract(metadata([current])),
    /duplicate.*context-loop\.webp/i,
  );
});

test('collectPostImagePaths returns declared images once in stable order', () => {
  const paths = collectPostImagePaths([
    post('z-post', { cover: cover('z-post'), inline: [inline('z-post', 'z-loop')] }),
    post('a-post', { cover: cover('a-post'), inline: [] }),
    post('legacy-post'),
  ]);
  assert.deepEqual(paths, [
    'assets/images/blog/a-post/cover.jpg',
    'assets/images/blog/z-post/cover.jpg',
    'assets/images/blog/z-post/z-loop.webp',
  ]);
});

test('resolvePostCover uses the article cover or the configured legacy fallback', () => {
  const config = {
    blog: {
      imagePath: '/assets/images/og-cover.png',
      imageAlt: 'Leo · AI Builder',
      imageWidth: 1200,
      imageHeight: 630,
    },
  };
  const currentCover = cover('new-post');
  assert.deepEqual(resolvePostCover(post('new-post', { cover: currentCover, inline: [] }), config), currentCover);
  assert.deepEqual(resolvePostCover(post('legacy-post'), config), {
    src: 'assets/images/og-cover.png',
    alt: 'Leo · AI Builder',
    width: 1200,
    height: 630,
  });
  assert.deepEqual(resolvePostCover(post('body-only-post', { inline: [inline('body-only-post')] }), config), {
    src: 'assets/images/og-cover.png',
    alt: 'Leo · AI Builder',
    width: 1200,
    height: 630,
  });
});

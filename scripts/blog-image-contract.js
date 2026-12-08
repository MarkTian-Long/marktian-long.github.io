'use strict';

const IMAGE_CONTRACT_VERSION = 1;
const COVER_WIDTH = 1200;
const COVER_HEIGHT = 630;
const INLINE_WIDTH = 1280;
const INLINE_HEIGHT = 720;
const INLINE_TALL_SVG_HEIGHT = 1024;
const INLINE_4_3_WEBP_HEIGHT = 960;
const INLINE_SOURCE_MIN_WIDTH = 640;
const INLINE_SOURCE_MIN_HEIGHT = 360;
const INLINE_SOURCE_MAX_HEIGHT = 1600;
const INLINE_SOURCE_MIN_ASPECT = 0.6;
const INLINE_SOURCE_MAX_ASPECT = 1.8;
// Editorial guidance lives in VISUAL_GUIDE.md, not a publishing quota.
// Preserve this export for consumers while removing the numeric hard cap.
const MAX_INLINE_IMAGES = Number.POSITIVE_INFINITY;
const MAX_TEXT_LENGTH = 160;
const SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const GENERIC_INLINE_NAMES = /^(?:asset|cover|figure|final|image|illustration|img|inline|new|photo)(?:-\d+)?$/;

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function assertPlainObject(value, label) {
  if (!isPlainObject(value)) throw new Error(`${label} must be an object`);
}

function assertExactKeys(value, keys, label) {
  const expected = [...keys].sort();
  const actual = Object.keys(value).sort();
  if (actual.length !== expected.length || actual.some((key, index) => key !== expected[index])) {
    throw new Error(`${label} must contain exactly: ${expected.join(', ')}`);
  }
}

function assertVisualKeys(value, label) {
  const keys = Object.keys(value);
  if (!keys.includes('inline') || keys.some(key => !['cover', 'inline', 'review'].includes(key))) {
    throw new Error(`${label} must contain inline and may optionally contain cover and review`);
  }
}

function assertText(value, label) {
  if (typeof value !== 'string' || !value.trim() || value !== value.trim() || value.length > MAX_TEXT_LENGTH) {
    throw new Error(`${label} must be trimmed text between 1 and ${MAX_TEXT_LENGTH} characters`);
  }
}

function assertMarkdownImageText(value, label, unsupportedPattern) {
  if (unsupportedPattern.test(value)) {
    throw new Error(`${label} contains characters unsupported by the standalone Markdown image syntax`);
  }
}

function registerPath(paths, imagePath) {
  if (paths.has(imagePath)) throw new Error(`Duplicate blog image path: ${imagePath}`);
  paths.add(imagePath);
}

function validateCover(post, paths) {
  const label = `Post ${post.slug} cover`;
  assertPlainObject(post.visuals.cover, label);
  assertExactKeys(post.visuals.cover, ['src', 'alt', 'width', 'height'], label);
  const cover = post.visuals.cover;
  const expectedPath = `assets/images/blog/${post.slug}/cover.jpg`;
  if (cover.src !== expectedPath) {
    throw new Error(`${label} path must be ${expectedPath}`);
  }
  if (cover.width !== COVER_WIDTH || cover.height !== COVER_HEIGHT) {
    throw new Error(`${label} dimensions must be ${COVER_WIDTH} x ${COVER_HEIGHT}`);
  }
  assertText(cover.alt, `${label} alt`);
  registerPath(paths, cover.src);
}

function validateImageDescription(slug, image, label) {
  if (!SAFE_SLUG.test(slug) || typeof image.src !== 'string') throw new Error(`${label} requires a local image path`);
  const match = new RegExp(`^assets/images/blog/${slug}/([a-z0-9]+(?:-[a-z0-9]+)*)\\.(?:webp|svg)$`).exec(image.src);
  if (!match) {
    throw new Error(`${label} path must stay under assets/images/blog/${slug}/ and use a kebab-case .webp or .svg filename`);
  }
  if (GENERIC_INLINE_NAMES.test(match[1])) {
    throw new Error(`${label} needs a descriptive filename: ${match[1]}`);
  }
  assertText(image.alt, `${label} alt`);
  assertText(image.caption, `${label} caption`);
  assertMarkdownImageText(image.alt, `${label} alt`, /[\]\r\n]/);
  assertMarkdownImageText(image.caption, `${label} caption`, /["\r\n]/);
}

function validateReviewMap(slug, review) {
  const label = `Post ${slug} review_map`;
  assertPlainObject(review, label);
  assertExactKeys(review, ['src', 'alt', 'caption'], label);
  validateImageDescription(slug, review, label);
}

function isValidSourcePreservingRaster(width, height) {
  const aspect = width / height;
  return width >= INLINE_SOURCE_MIN_WIDTH && width <= INLINE_WIDTH
    && height >= INLINE_SOURCE_MIN_HEIGHT && height <= INLINE_SOURCE_MAX_HEIGHT
    && aspect >= INLINE_SOURCE_MIN_ASPECT && aspect <= INLINE_SOURCE_MAX_ASPECT;
}

function validateInlineImage(post, image, paths, label = `Post ${post.slug} inline image`) {
  assertPlainObject(image, label);
  assertExactKeys(image, ['src', 'alt', 'caption', 'width', 'height'], label);
  validateImageDescription(post.slug, image, label);
  const isSvg = image.src.endsWith('.svg');
  const validSvg = image.width === INLINE_WIDTH && [INLINE_HEIGHT, INLINE_TALL_SVG_HEIGHT].includes(image.height);
  const validRaster = isValidSourcePreservingRaster(image.width, image.height);
  if ((isSvg && !validSvg) || (!isSvg && !validRaster)) {
    const expected = isSvg
      ? `${INLINE_WIDTH} x ${INLINE_HEIGHT} or ${INLINE_WIDTH} x ${INLINE_TALL_SVG_HEIGHT}`
      : `source-preserving WebP between ${INLINE_SOURCE_MIN_WIDTH}-${INLINE_WIDTH} px wide, ${INLINE_SOURCE_MIN_HEIGHT}-${INLINE_SOURCE_MAX_HEIGHT} px high, aspect ${INLINE_SOURCE_MIN_ASPECT}-${INLINE_SOURCE_MAX_ASPECT}`;
    throw new Error(`${label} dimensions must be ${expected}`);
  }
  registerPath(paths, image.src);
}

function validateImageContract(metadata) {
  assertPlainObject(metadata, 'Blog metadata');
  assertPlainObject(metadata.image_contract, 'image_contract');
  if (metadata.image_contract.version !== IMAGE_CONTRACT_VERSION) {
    throw new Error(`image_contract version must be ${IMAGE_CONTRACT_VERSION}`);
  }
  const exemptions = metadata.image_contract.legacy_without_visuals;
  if (!Array.isArray(exemptions)) {
    throw new Error('image_contract legacy_without_visuals must be an array');
  }
  const exemptionSet = new Set();
  for (const slug of exemptions) {
    if (typeof slug !== 'string' || !slug.trim() || slug !== slug.trim()) {
      throw new Error('Trimmed legacy exemption slugs must be non-empty strings');
    }
    if (exemptionSet.has(slug)) throw new Error(`Duplicate legacy exemption: ${slug}`);
    exemptionSet.add(slug);
  }

  if (!Array.isArray(metadata.posts)) throw new Error('Blog metadata posts must be an array');
  const postSlugs = new Set();
  for (const post of metadata.posts) {
    assertPlainObject(post, 'Blog post');
    if (typeof post.slug !== 'string' || !SAFE_SLUG.test(post.slug)) {
      throw new Error('Blog post slug must be lowercase kebab-case');
    }
    if (postSlugs.has(post.slug)) throw new Error(`Duplicate blog post slug: ${post.slug}`);
    postSlugs.add(post.slug);
  }
  for (const slug of exemptionSet) {
    if (!postSlugs.has(slug)) throw new Error(`Unknown legacy exemption: ${slug}`);
  }

  const paths = new Set();
  for (const post of metadata.posts) {
    const exempt = exemptionSet.has(post.slug);
    if (post.visuals === undefined) {
      continue;
    }
    if (exempt) throw new Error(`Post ${post.slug} is still legacy-exempt but already has visuals`);
    assertPlainObject(post.visuals, `Post ${post.slug} visuals`);
    assertVisualKeys(post.visuals, `Post ${post.slug} visuals`);
    if (!Array.isArray(post.visuals.inline)) {
      throw new Error(`Post ${post.slug} inline images must be an array`);
    }
    if (post.visuals.cover !== undefined) validateCover(post, paths);
    for (const image of post.visuals.inline) validateInlineImage(post, image, paths);
    const review = post.visuals.review;
    if (review !== undefined) {
      validateInlineImage(post, review, new Set(), `Post ${post.slug} review image`);
      const reused = post.visuals.inline.find(image => image.src === review.src);
      if (reused) {
        if (Object.keys(reused).some(key => reused[key] !== review[key])) {
          throw new Error(`Reused review image must match inline metadata: ${review.src}`);
        }
      } else {
        registerPath(paths, review.src);
      }
    }
  }
  return true;
}

function collectPostImagePaths(posts) {
  const paths = new Set();
  for (const post of posts || []) {
    if (!post || !post.visuals) continue;
    if (post.visuals.cover && post.visuals.cover.src) paths.add(post.visuals.cover.src);
    if (post.visuals.review) paths.add(post.visuals.review.src);
    for (const image of post.visuals.inline || []) {
      if (image && image.src) paths.add(image.src);
    }
  }
  return [...paths].sort();
}

function resolvePostCover(post, config) {
  if (post && post.visuals && post.visuals.cover) return post.visuals.cover;
  if (!config || !config.blog) throw new Error('Blog image fallback configuration is required');
  return {
    src: String(config.blog.imagePath || '').replace(/^\/+/, ''),
    alt: config.blog.imageAlt,
    width: config.blog.imageWidth,
    height: config.blog.imageHeight,
  };
}

module.exports = {
  IMAGE_CONTRACT_VERSION,
  COVER_WIDTH,
  COVER_HEIGHT,
  INLINE_WIDTH,
  INLINE_HEIGHT,
  INLINE_TALL_SVG_HEIGHT,
  INLINE_4_3_WEBP_HEIGHT,
  MAX_INLINE_IMAGES,
  validateImageContract,
  isValidSourcePreservingRaster,
  validateReviewMap,
  collectPostImagePaths,
  resolvePostCover,
};

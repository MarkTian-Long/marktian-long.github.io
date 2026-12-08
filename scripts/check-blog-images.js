'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const sharp = require('sharp');
const { PUBLIC_FILES, resolvePublicPath } = require('./public-dist-manifest');
const { readReviewMap } = require('../tools/blog/markdown-source');
const { renderReviewLink } = require('../tools/blog/generate-post');

const {
  validateImageContract,
  collectPostImagePaths,
  INLINE_TALL_SVG_HEIGHT,
  INLINE_4_3_WEBP_HEIGHT,
  isValidSourcePreservingRaster,
} = require('./blog-image-contract');

const PROFILE_BY_EXTENSION = Object.freeze({
  '.jpg': Object.freeze({ width: 1200, height: 630, format: 'jpeg', maxBytes: 350 * 1024, label: '350 KB' }),
  '.webp': Object.freeze({ width: 1280, height: 720, extraHeights: Object.freeze([INLINE_4_3_WEBP_HEIGHT]), sourceAspect: true, format: 'webp', maxBytes: 250 * 1024, label: '250 KB' }),
  '.svg': Object.freeze({ width: 1280, height: 720, extraHeights: Object.freeze([INLINE_TALL_SVG_HEIGHT]), format: 'svg', maxBytes: 250 * 1024, label: '250 KB' }),
});

const SOURCED_PHOTO_ALLOWLIST = Object.freeze({
  'fsd-optimus': Object.freeze({
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/StockholmOptimus01.jpg/1280px-StockholmOptimus01.jpg',
    alt: '2024 年 5 月斯德哥尔摩展陈中的两台 Tesla Optimus 样机',
    width: 1280,
    height: 853,
    caption: 'Tesla Optimus 2024 年实物陈列照。摄影：Ulf Klingström（Ulkl），Wikimedia Commons 公有领域；不代表机器人操作能力。',
    sourcePage: 'https://commons.wikimedia.org/wiki/File:StockholmOptimus01.jpg',
  }),
});
// Published SVG diagrams are static and self-contained, including when opened directly.
function validateStaticSvg(source, imagePath) {
  const normalized = String(source).replace(
    /^\uFEFF?\s*<\?xml\s+version=["']1\.[01]["'](?:\s+encoding=["'][^"']+["'])?(?:\s+standalone=["'](?:yes|no)["'])?\s*\?>\s*/i,
    '',
  );
  if (!/^\s*<svg\b/i.test(normalized) || !/<\/svg>\s*$/.test(normalized)
    || /<!DOCTYPE|<!ENTITY|<\?(?:xml|xml-stylesheet)/i.test(normalized)
    || /<(?:script|foreignObject|iframe|image|use|a|animate\w*|set)\b/i.test(normalized)
    || /\son[a-z]+\s*=/i.test(normalized) || /\b(?:href|src)\s*=/i.test(normalized)
    || /@import|@font-face|javascript:|data:|expression\s*\(/i.test(normalized)
    || /url\(\s*["']?(?!#)/i.test(normalized)) {
    throw new Error('SVG must be a static, self-contained diagram: ' + imagePath);
  }
}

function posixPath(value) {
  return value.split(path.sep).join('/');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function occurrenceCount(value, needle) {
  return String(value).split(needle).length - 1;
}

function validateSourcedPhotos(html, post) {
  const marker = '<figure class="post-figure sourced-photo">';
  const expected = SOURCED_PHOTO_ALLOWLIST[post.slug] ? [SOURCED_PHOTO_ALLOWLIST[post.slug]] : [];
  let cursor = 0;
  let count = 0;
  while (true) {
    const start = html.indexOf(marker, cursor);
    if (start === -1) break;
    const close = html.indexOf('</figure>', start);
    if (close === -1) throw new Error(`Post ${post.slug} has an unclosed sourced-photo figure`);
    const figure = html.slice(start, close + '</figure>'.length);
    const spec = expected[count];
    if (!spec) throw new Error(`Post ${post.slug} contains a sourced-photo outside the allowlist`);
    const expectedFigure = marker + '\n'
      + `  <img src="${spec.src}" alt="${escapeHtml(spec.alt)}" width="${spec.width}" height="${spec.height}" loading="lazy" decoding="async" referrerpolicy="no-referrer" />\n`
      + `  <figcaption>${escapeHtml(spec.caption)} <a href="${spec.sourcePage}" target="_blank" rel="noopener noreferrer">查看原图与授权</a></figcaption>\n`
      + '</figure>';
    if (figure !== expectedFigure) {
      throw new Error(`Post ${post.slug} sourced-photo must match the registered source, dimensions, attribution and fallback link`);
    }
    count += 1;
    cursor = close + '</figure>'.length;
  }
  if (count !== expected.length) {
    throw new Error(`Post ${post.slug} sourced-photo count must match the allowlist (${expected.length})`);
  }
}
function validateRenderedPostImages(rootDir, metadata) {
  for (const post of metadata.posts) {
    const postPath = path.join(rootDir, 'tools', 'blog', 'posts', `${post.slug}.html`);
    if (!fs.existsSync(postPath) || !fs.statSync(postPath).isFile()) {
      throw new Error(`Missing rendered blog article: tools/blog/posts/${post.slug}.html`);
    }
    const html = fs.readFileSync(postPath, 'utf8').replace(/\r\n?/g, '\n');
    validateSourcedPhotos(html, post);
    validateRenderedReview(html, post.slug, post.visuals?.review);
    const coverMarker = '<figure class="post-cover">';
    const coverCount = occurrenceCount(html, coverMarker);
    if (!post.visuals) {
      if (coverCount !== 0) throw new Error(`Post ${post.slug} without visuals must not render a post-cover`);
      continue;
    }

    const cover = post.visuals.cover;
    if (!cover) {
      if (coverCount !== 0) throw new Error(`Post ${post.slug} without a cover must not render a post-cover`);
    } else {
      if (coverCount !== 1) {
        throw new Error(`Post ${post.slug} must contain exactly one rendered post-cover`);
      }
      const coverStart = html.indexOf(coverMarker);
      const headerStart = html.indexOf('<header class="post-header"');
      const headerEnd = html.indexOf('</header>', headerStart);
      const dividerStart = html.indexOf('<hr class="divider"', headerEnd);
      if (headerStart === -1 || headerEnd === -1 || dividerStart === -1
        || !(headerEnd < coverStart && coverStart < dividerStart)) {
        throw new Error(`Post ${post.slug} rendered post-cover must sit between the article header and divider`);
      }
      const expectedCoverImage = `<img src="../../../${cover.src}" alt="${escapeHtml(cover.alt)}" width="${cover.width}" height="${cover.height}" loading="eager" decoding="async" fetchpriority="high" />`;
      if (!html.includes(expectedCoverImage)) {
        throw new Error(`Post ${post.slug} rendered post-cover must match metadata`);
      }
    }

    const inlineMarker = '<figure class="post-figure">';
    if (occurrenceCount(html, inlineMarker) !== post.visuals.inline.length) {
      throw new Error(`Post ${post.slug} rendered post-figure count must match metadata`);
    }
    for (const image of post.visuals.inline) {
      const expectedFigure = '<figure class="post-figure">\n'
        + `  <img src="../../../${image.src}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async" />\n`
        + `  <figcaption>${escapeHtml(image.caption)}</figcaption>\n`
        + '</figure>';
      if (!html.includes(expectedFigure)) {
        throw new Error(`Post ${post.slug} is missing the rendered post-figure for ${image.src}`);
      }
    }
  }
}

function validateRenderedReview(html, slug, review) {
  const count = occurrenceCount(html, 'class="review-map-link"');
  const topBar = /<div class="top-bar">([^]*?)<\/div>/.exec(html)?.[1];
  if (review ? count !== 1 || !topBar?.includes(renderReviewLink(slug, review)) : count !== 0) {
    throw new Error(`Post ${slug} rendered review map must match its registration in the top bar`);
  }
}

function listAssetFiles(rootDir) {
  const assetRoot = path.join(rootDir, 'assets', 'images', 'blog');
  if (!fs.existsSync(assetRoot)) return [];
  const files = [];
  function walk(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const absolute = path.join(directory, entry.name);
      if (entry.isSymbolicLink()) {
        throw new Error(`Blog image symlinks are not allowed: ${posixPath(path.relative(rootDir, absolute))}`);
      }
      if (entry.isDirectory()) walk(absolute);
      else if (entry.isFile()) files.push(posixPath(path.relative(rootDir, absolute)));
    }
  }
  walk(assetRoot);
  return files.sort();
}



/**
 * Draft-only images are tracked and validated from the current Markdown source.
 * They are deliberately not added to the public artifact manifest.
 */
function collectDraftSourceImagePaths(rootDir) {
  const draftsDir = path.join(rootDir, 'drafts', 'blog');
  if (!fs.existsSync(draftsDir)) return [];
  const images = new Set();
  const entries = fs.readdirSync(draftsDir, { withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name.endsWith('.md'));

  for (const entry of entries) {
    const slug = entry.name.slice(0, -3);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error('Draft Markdown filename must use lowercase kebab-case: ' + entry.name);
    }
    const sourcePath = 'drafts/blog/' + entry.name;
    const markdown = fs.readFileSync(path.join(draftsDir, entry.name), 'utf8').replace(/\r\n?/g, '\n');
    const review = readReviewMap(markdown, sourcePath);
    if (review) images.add(review.src);
    const imagePattern = /^!\[([^\]\r\n]+)\]\(([^)\s()]+)\s+"([^"\r\n]+)"\)$/gm;

    for (const match of markdown.matchAll(imagePattern)) {
      const alt = match[1];
      const source = match[2];
      const caption = match[3];
      const resolved = path.posix.normalize(path.posix.join('drafts/blog', source));
      const expectedPrefix = 'assets/images/blog/' + slug + '/';
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(source)
        || source.includes('\\')
        || path.posix.isAbsolute(source)
        || source !== '../../' + resolved
        || !resolved.startsWith(expectedPrefix)
        || !/^assets\/images\/blog\/[a-z0-9-]+\/[a-z0-9-]+\.(?:svg|webp)$/.test(resolved)) {
        throw new Error('Draft image must use a local asset from the same article: ' + sourcePath + ' -> ' + source);
      }
      if (!alt.trim() || alt.length > 160 || !caption.trim() || caption.length > 160) {
        throw new Error('Draft image alt and caption must be between 1 and 160 characters: ' + sourcePath);
      }
      images.add(resolved);
    }
  }
  return [...images].sort();
}

/**
 * Draft-only assets are declared jointly by the current Markdown source and a
 * noindex preview included in the public whitelist, not by published posts-meta.
 */
function collectDraftPreviewImagePaths(rootDir, previewPaths = PUBLIC_FILES.filter(
  file => /^tools\/blog\/previews\/[a-z0-9-]+\.html$/.test(file),
)) {
  const images = new Set();
  for (const previewPath of previewPaths) {
    const previewMatch = /^tools\/blog\/previews\/([a-z0-9-]+)\.html$/.exec(previewPath);
    if (!previewMatch) throw new Error('Invalid blog preview path: ' + previewPath);
    const slug = previewMatch[1];
    const draftPath = path.join(rootDir, 'drafts', 'blog', slug + '.md');
    if (!fs.existsSync(draftPath)) continue; // Published previews are redirects.
    const htmlPath = path.join(rootDir, ...previewPath.split('/'));
    if (!fs.existsSync(htmlPath)) throw new Error('Missing blog preview HTML: ' + previewPath);
    const html = fs.readFileSync(htmlPath, 'utf8').replace(/\r\n?/g, '\n');
    if (!/<meta name="robots" content="noindex[^"]*"[^>]*>/.test(html)) {
      throw new Error('Draft preview must be noindex: ' + previewPath);
    }
    const markdown = fs.readFileSync(draftPath, 'utf8').replace(/\r\n?/g, '\n');
    const review = readReviewMap(markdown, 'drafts/blog/' + slug + '.md');
    validateRenderedReview(html, slug, review);
    const imagePattern = /^!\[([^\]\r\n]+)\]\(\.\.\/\.\.\/(assets\/images\/blog\/([a-z0-9-]+)\/[a-z0-9-]+\.(?:svg|webp)) "([^"\r\n]+)"\)$/gm;
    const matches = [...markdown.matchAll(imagePattern)];
    if (occurrenceCount(html, '<figure class="post-figure">') !== matches.length) {
      throw new Error('Draft preview figure count must match Markdown: ' + previewPath);
    }
    const currentImages = new Set();
    for (const match of matches) {
      const [, alt, imagePath, imageSlug, caption] = match;
      if (review?.src === imagePath && (review.alt !== alt || review.caption !== caption)) {
        throw new Error('Reused review image must match inline metadata: ' + imagePath);
      }
      if (imageSlug !== slug || !alt.trim() || !caption.trim() || alt.length > 160 || caption.length > 160) {
        throw new Error('Invalid or cross-article draft preview image: ' + imagePath);
      }
      const figurePrefix = '<figure class="post-figure">\n'
        + '  <img src="../../../' + imagePath + '" alt="' + escapeHtml(alt) + '"';
      const figureStart = html.indexOf(figurePrefix);
      const tagEnd = figureStart < 0 ? -1 : html.indexOf(' />', figureStart);
      const imageTag = tagEnd < 0 ? '' : html.slice(figureStart, tagEnd + 3);
      const dimensions = /width="(\d+)" height="(\d+)"/.exec(imageTag);
      const width = dimensions ? Number(dimensions[1]) : 0;
      const height = dimensions ? Number(dimensions[2]) : 0;
      const validDimensions = imagePath.endsWith('.svg')
        ? width === 1280 && [720, INLINE_TALL_SVG_HEIGHT].includes(height)
        : isValidSourcePreservingRaster(width, height);
      const expectedCaption = '\n  <figcaption>' + escapeHtml(caption) + '</figcaption>\n</figure>';
      const hasFigure = figureStart >= 0 && tagEnd >= 0 && validDimensions
        && html.slice(tagEnd + 3, tagEnd + 3 + expectedCaption.length) === expectedCaption;
      if (!hasFigure) throw new Error('Draft preview image does not match Markdown: ' + imagePath);
      currentImages.add(imagePath);
      images.add(imagePath);
    }
    if (review) images.add(review.src);
    for (const ref of html.matchAll(/src="\.\.\/\.\.\/\.\.\/(assets\/images\/blog\/[^"]+)"/g)) {
      if (!currentImages.has(ref[1])) throw new Error('Unregistered preview image: ' + ref[1]);
    }
  }
  return [...images].sort();
}

async function validateBlogImageAsset({ rootDir, imagePath }) {
  const extension = path.extname(imagePath).toLowerCase();
  const profile = PROFILE_BY_EXTENSION[extension];
  if (!profile) throw new Error(`Unexpected blog image extension: ${imagePath}`);
  const absolutePath = resolvePublicPath(rootDir, imagePath);
  let current = path.resolve(rootDir);
  for (const segment of imagePath.split('/')) {
    current = path.join(current, segment);
    const stat = fs.lstatSync(current);
    if (stat.isSymbolicLink()) throw new Error(`Blog image symlinks are not allowed: ${imagePath}`);
  }
  if (!fs.statSync(absolutePath).isFile()) throw new Error(`Blog image must be a regular file: ${imagePath}`);
  const bytes = fs.readFileSync(absolutePath);
  if (bytes.length > profile.maxBytes) {
    throw new Error(`Blog image must be at most ${profile.label}: ${imagePath} (${bytes.length} bytes)`);
  }
  if (extension === '.svg') validateStaticSvg(bytes.toString('utf8'), imagePath);
  const image = await sharp(bytes).metadata();
  if (image.format !== profile.format) {
    throw new Error(`Blog image format must be ${profile.format}: ${imagePath} (found ${image.format})`);
  }
  const allowedHeights = [profile.height, ...(profile.extraHeights || [])];
  const validDimensions = extension === '.webp' && profile.sourceAspect
    ? isValidSourcePreservingRaster(image.width, image.height)
    : image.width === profile.width && allowedHeights.includes(image.height);
  if (!validDimensions) {
    throw new Error(`Blog image dimensions must be ${profile.width} x ${allowedHeights.join(' or ')}${extension === '.webp' ? ' or a valid source-preserving ratio' : ''}: ${imagePath}`);
  }
  try {
    await sharp(bytes, { failOn: 'warning' }).stats();
  } catch (error) {
    throw new Error(`Blog image failed full decode: ${imagePath} (${error.message})`);
  }
  return {
    width: image.width, height: image.height, format: image.format, bytes: bytes.length,
    sha256: crypto.createHash('sha256').update(bytes).digest('hex'),
  };
}

/**
 * Unpublished draft assets are private working files, not public images yet.
 * Keep static-content and full-decode safety checks, but defer the final public
 * dimension profile until the asset enters a preview or published metadata.
 */
async function validateDraftBlogImageAsset({ rootDir, imagePath }) {
  const extension = path.extname(imagePath).toLowerCase();
  const profile = PROFILE_BY_EXTENSION[extension];
  if (!profile) throw new Error('Unexpected draft blog image extension: ' + imagePath);
  const absolutePath = resolvePublicPath(rootDir, imagePath);
  let current = path.resolve(rootDir);
  for (const segment of imagePath.split('/')) {
    current = path.join(current, segment);
    const stat = fs.lstatSync(current);
    if (stat.isSymbolicLink()) throw new Error('Draft blog image symlinks are not allowed: ' + imagePath);
  }
  if (!fs.statSync(absolutePath).isFile()) throw new Error('Draft blog image must be a regular file: ' + imagePath);
  const bytes = fs.readFileSync(absolutePath);
  if (bytes.length > 2 * 1024 * 1024) throw new Error('Draft blog image must be at most 2 MB: ' + imagePath);
  if (extension === '.svg') validateStaticSvg(bytes.toString('utf8'), imagePath);
  const image = await sharp(bytes).metadata();
  if (image.format !== profile.format) {
    throw new Error('Draft blog image format must be ' + profile.format + ': ' + imagePath);
  }
  if (!Number.isInteger(image.width) || !Number.isInteger(image.height)
    || image.width < 1 || image.height < 1 || image.width > 4096 || image.height > 4096) {
    throw new Error('Draft blog image dimensions must be readable and no larger than 4096 x 4096: ' + imagePath);
  }
  try {
    await sharp(bytes, { failOn: 'warning' }).stats();
  } catch (error) {
    throw new Error('Draft blog image failed full decode: ' + imagePath + ' (' + error.message + ')');
  }
  return {
    width: image.width,
    height: image.height,
    format: image.format,
    bytes: bytes.length,
    sha256: crypto.createHash('sha256').update(bytes).digest('hex'),
  };
}

async function validateBlogImages({ rootDir = path.resolve(__dirname, '..'), previewPaths } = {}) {
  const metadataPath = path.join(rootDir, 'tools', 'blog', 'data', 'posts-meta.json');
  if (!fs.existsSync(metadataPath)) throw new Error(`Missing blog metadata: ${metadataPath}`);
  const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
  validateImageContract(metadata);

  const publishedImages = new Set(collectPostImagePaths(metadata.posts));
  const previewImages = new Set(collectDraftPreviewImagePaths(rootDir, previewPaths));
  const draftImages = collectDraftSourceImagePaths(rootDir);
  const publicImages = new Set([...publishedImages, ...previewImages]);
  const declared = [...new Set([...publicImages, ...draftImages])].sort();
  const actual = listAssetFiles(rootDir);
  const declaredSet = new Set(declared);
  const actualSet = new Set(actual);
  const reviewsByPath = new Map(metadata.posts
    .filter(post => post.visuals?.review)
    .map(post => [post.visuals.review.src, post.visuals.review]));
  for (const imagePath of declared) {
    if (!actualSet.has(imagePath)) throw new Error(`Missing declared blog image: ${imagePath}`);
  }
  for (const imagePath of actual) {
    if (!declaredSet.has(imagePath)) throw new Error(`Orphan blog image: ${imagePath}`);
  }

  let checked = 0;
  for (const imagePath of declared) {
    if (publicImages.has(imagePath)) {
      const asset = await validateBlogImageAsset({ rootDir, imagePath });
      const review = reviewsByPath.get(imagePath);
      if (review && (asset.width !== review.width || asset.height !== review.height)) {
        throw new Error('Review image dimensions must match the file: ' + imagePath);
      }
    } else {
      await validateDraftBlogImageAsset({ rootDir, imagePath });
    }
    checked += 1;
  }
  validateRenderedPostImages(rootDir, metadata);
  return { declared: declared.length, checked };
}

async function main() {
  const result = await validateBlogImages();
  console.log(`PASS blog image assets: ${result.checked}/${result.declared}`);
  return result;
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { PROFILE_BY_EXTENSION, listAssetFiles, collectDraftSourceImagePaths, collectDraftPreviewImagePaths, validateBlogImageAsset, validateDraftBlogImageAsset, validateBlogImages, validateRenderedPostImages, validateStaticSvg, main };

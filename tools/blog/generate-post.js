const fs = require('fs');
const path = require('path');
const config = require('../../scripts/site-config.js');
const { articleUrl, ensureArticleSeo } = require('../../scripts/search-foundation.js');
const { parseSourceMarkdown } = require('./markdown-source.js');
const { parsePublishHandoff } = require('./publish-handoff.js');
const { validateReviewMap } = require('../../scripts/blog-image-contract.js');

function parseGeneratorArgs(generatorArgs) {
  if (generatorArgs.includes('--write') && generatorArgs.includes('--candidate')) throw new Error('Choose exactly one generator mode');
  const mode = generatorArgs[0] === '--write' ? 'write' : generatorArgs[0] === '--candidate' ? 'candidate' : 'check';
  const [sourcePath, outputPath] = generatorArgs.slice(mode === 'check' ? 0 : 1);
  if (!sourcePath || !outputPath) {
    throw new Error('Usage: node tools/blog/generate-post.js [--write|--candidate] <source.md> <output.html>');
  }
  return { mode, sourcePath, outputPath };
}

const escapeHtml = value => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');
const inline = value => escapeHtml(value)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');

function isTableSeparator(line) {
  return /^\s*\|?[\s:|-]+\|[\s:|-]+/.test(line || '');
}

function renderTable(rows) {
  const cells = row => row.trim().replace(/^\||\|$/g, '').split('|').map(cell => inline(cell.trim()));
  const header = cells(rows[0]);
  const body = rows.slice(2).map(cells);
  return '<div class="blog-table"><table><thead><tr>'
    + header.map(cell => '<th>' + cell + '</th>').join('')
    + '</tr></thead><tbody>'
    + body.map(row => '<tr>' + row.map(cell => '<td>' + cell + '</td>').join('') + '</tr>').join('')
    + '</tbody></table></div>';
}

function renderCodeBlock(rows) {
  return '<pre><code>' + escapeHtml(rows.join('\n')) + '</code></pre>';
}

function replaceTocList(html, inner) {
  const openTag = '<ul class="toc-list">';
  const start = html.indexOf(openTag);
  if (start === -1) throw new Error('No toc-list found in template');

  const tagPattern = /<\/?ul\b[^>]*>/g;
  tagPattern.lastIndex = start;
  let depth = 0;
  let match;
  while ((match = tagPattern.exec(html))) {
    depth += match[0].startsWith('</') ? -1 : 1;
    if (depth === 0) {
      return html.slice(0, start) + openTag + inner + '</ul>' + html.slice(tagPattern.lastIndex);
    }
  }
  throw new Error('Unclosed toc-list in template');
}

function isBlockStart(line, next) {
  return !line || /^```/.test(line) || /^#{1,3}\s+/.test(line) || /^---+\s*$/.test(line)
    || /^>\s?/.test(line) || /^!\[/.test(line) || /^\s*(?:[-*]|\d+\.)\s+/.test(line)
    || (line.includes('|') && isTableSeparator(next));
}

function articleAssetUrl(src) {
  if (typeof src !== 'string' || !/^assets\/images\/blog\/[a-z0-9-]+\/[a-z0-9-]+\.(?:jpg|webp|svg)$/.test(src)) {
    throw new Error('Blog image must be a registered local article asset');
  }
  return '../../../' + src;
}

function renderPostCover(metadata) {
  if (!metadata || !metadata.visuals || !metadata.visuals.cover) return '';
  const cover = metadata.visuals.cover;
  if (!cover || cover.src !== `assets/images/blog/${metadata.slug}/cover.jpg`) {
    throw new Error(`Post ${metadata.slug} cover must be a registered local article asset`);
  }
  return '<figure class="post-cover">\n'
    + `  <img src="${articleAssetUrl(cover.src)}" alt="${escapeHtml(cover.alt)}" width="${cover.width}" height="${cover.height}" loading="eager" decoding="async" fetchpriority="high" />\n`
    + '</figure>';
}

function injectPostCover(template, metadata) {
  const marker = '<!-- post-cover -->';
  if ((template.match(/<!-- post-cover -->/g) || []).length !== 1) {
    throw new Error('Article template must contain one post-cover marker');
  }
  const coverHtml = renderPostCover(metadata);
  if (!coverHtml) return template.replace(/^[\t ]*<!-- post-cover -->\r?\n?/m, '');
  return template.replace(marker, () => coverHtml);
}

function resolveMarkdownImagePath(sourceRepoPath, imagePath) {
  if (typeof imagePath !== 'string'
    || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(imagePath)
    || imagePath.includes('\\')
    || path.posix.isAbsolute(imagePath)) {
    throw new Error('Markdown image must use a registered local article path');
  }
  const source = String(sourceRepoPath || '').replace(/\\/g, '/');
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(source), imagePath));
  if (resolved.startsWith('../') || resolved === '..') {
    throw new Error('Markdown image path escapes the repository');
  }
  return resolved;
}

function renderStandaloneImage(line, metadata, sourceRepoPath) {
  const match = /^!\[([^\]\r\n]+)\]\(([^\s()]+)\s+"([^"\r\n]+)"\)\s*$/.exec(line);
  if (!match) throw new Error('Markdown image must use the registered standalone image form');
  const [, alt, source, caption] = match;
  // Narrow editorial exception: only the exact, documented Optimus Commons
  // photograph may remain external while its source bytes are unavailable.
  // All other remote images must use registered local article assets.
  const commonsSource = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/StockholmOptimus01.jpg/1280px-StockholmOptimus01.jpg';
  if (source === commonsSource) {
    if (!caption.includes('Ulf Klingström') || !/(?:公有领域|公共领域|Public Domain)/.test(caption)) {
      throw new Error('Allowlisted sourced photo must include creator and Public Domain attribution');
    }
    if (!alt.trim() || alt.length > 160 || !caption.trim() || caption.length > 160) {
      throw new Error('Sourced photo alt and caption must be between 1 and 160 characters');
    }
    const sourcePage = 'https://commons.wikimedia.org/wiki/File:StockholmOptimus01.jpg';
    return '<figure class="post-figure sourced-photo">\n'
      + `  <img src="${escapeHtml(source)}" alt="${escapeHtml(alt)}" width="1280" height="853" loading="lazy" decoding="async" referrerpolicy="no-referrer" />\n`
      + `  <figcaption>${escapeHtml(caption)} <a href="${escapeHtml(sourcePage)}" target="_blank" rel="noopener noreferrer">查看原图与授权</a></figcaption>\n`
      + '</figure>';
  }
  const resolved = resolveMarkdownImagePath(sourceRepoPath, source);
  const expectedPrefix = `assets/images/blog/${metadata.slug}/`;
  if (!resolved.startsWith(expectedPrefix)) {
    throw new Error(`Markdown image must stay within article ${metadata.slug}`);
  }
  const registered = (metadata.visuals && metadata.visuals.inline || []).find(image => image.src === resolved);
  if (!registered) throw new Error(`Markdown image is not registered in metadata: ${resolved}`);
  if (registered.alt !== alt || registered.caption !== caption) {
    throw new Error(`Markdown image alt and caption must match metadata: ${resolved}`);
  }
  return '<figure class="post-figure">\n'
    + `  <img src="${articleAssetUrl(registered.src)}" alt="${escapeHtml(registered.alt)}" width="${registered.width}" height="${registered.height}" loading="lazy" decoding="async" />\n`
    + `  <figcaption>${escapeHtml(registered.caption)}</figcaption>\n`
    + '</figure>';
}

function renderMarkdown(markdown, metadata, sourceRepoPath) {
  const lines = String(markdown).replace(/\r/g, '').split('\n');
  const blocks = [];
  const sections = [];
  let currentSection = null;
  let index = 0;
  let headingCount = 0;
  const appendBlock = html => blocks.push(html);

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index++; continue; }
    if (/^#\s+/.test(line)) { index++; continue; }
    if (/^>\s?/.test(line)) {
      while (index < lines.length && /^>\s?/.test(lines[index])) index++;
      continue;
    }
    if (/^---+\s*$/.test(line)) { index++; continue; }
    if (/^```/.test(line)) {
      if (/^```\s*mermaid(?:\s|$)/i.test(line)) {
        throw new Error("Mermaid diagrams must be published as registered SVG images, not unrendered code blocks.");
      }
      const rows = [];
      index++;
      while (index < lines.length && !/^```/.test(lines[index])) rows.push(lines[index++]);
      if (index < lines.length) index++;
      appendBlock(renderCodeBlock(rows));
      continue;
    }
    if (/^!\[/.test(line)) {
      appendBlock(renderStandaloneImage(line, metadata, sourceRepoPath));
      index++;
      continue;
    }
    if (/^#{2,3}\s+/.test(line)) {
      const level = line.startsWith('###') ? 3 : 2;
      const title = line.replace(/^#+\s+/, '').trim();
      const id = 'section-' + (++headingCount);
      appendBlock('<h' + level + ' id="' + id + '">' + inline(title) + '</h' + level + '>');
      if (level === 2) {
        currentSection = { id, title, children: [] };
        sections.push(currentSection);
      } else if (currentSection && currentSection.title !== '参考资料') {
        currentSection.children.push({ id, title });
      }
      index++;
      continue;
    }
    if (line.includes('|') && isTableSeparator(lines[index + 1])) {
      const rows = [line, lines[index + 1]];
      index += 2;
      while (index < lines.length && lines[index].trim() && lines[index].includes('|')) rows.push(lines[index++]);
      appendBlock(renderTable(rows));
      continue;
    }
    if (/^\s*(?:[-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const tag = ordered ? 'ol' : 'ul';
      const items = [];
      while (index < lines.length && /^\s*(?:[-*]|\d+\.)\s+/.test(lines[index])) {
        items.push(lines[index++].replace(ordered ? /^\s*\d+\.\s+/ : /^\s*[-*]\s+/, ''));
      }
      appendBlock('<' + tag + '>' + items.map(item => '<li>' + inline(item) + '</li>').join('') + '</' + tag + '>');
      continue;
    }
    const paragraph = [];
    while (index < lines.length && !isBlockStart(lines[index], lines[index + 1])) paragraph.push(lines[index++].trim());
    // Only a standalone credit directly after a local figure may be collapsed.
    const credit = paragraph.length === 1 && blocks.at(-1)?.startsWith('<figure class="post-figure">')
      && /^\*\*图片来源与许可\*\*\s+(.+)$/.exec(paragraph[0]);
    if (credit) {
      appendBlock('<details class="figure-credit"><summary>图片来源与许可</summary>'
        + '<div>' + inline(credit[1]) + '</div></details>');
    } else if (paragraph.length) {
      appendBlock('<p>' + inline(paragraph.join(' ')) + '</p>');
    }
  }

  return { bodyHtml: blocks.join('\n'), sections };
}

function renderToc(sections) {
  return sections.map(section => {
    if (!section.children.length) return '<li><a href="#' + section.id + '">' + inline(section.title) + '</a></li>';
    const sublistId = 'toc-' + section.id;
    return '<li class="toc-group"><div class="toc-group-row"><button class="toc-toggle" type="button" aria-expanded="false" aria-controls="' + sublistId + '"><span class="toc-toggle-icon" aria-hidden="true">▸</span><span class="sr-only">展开子章节</span></button><a href="#' + section.id + '">' + inline(section.title) + '</a></div><ul class="toc-sublist" id="' + sublistId + '" hidden>'
      + section.children.map(child => '<li><a href="#' + child.id + '">' + inline(child.title) + '</a></li>').join('')
      + '</ul></li>';
  }).join('');
}

function renderReviewLink(slug, { src, alt, caption }) {
  validateReviewMap(slug, { src, alt, caption });
  return `<a class="review-map-link" href="../../../${src}" data-review-alt="${escapeHtml(alt)}" data-review-caption="${escapeHtml(caption)}">认知回顾</a>`;
}

// Article-specific sizing is opt-in. Inset is measured on the original canvas
// in pixels [vertical, horizontal]. Never resample or alter a cited figure.
function figureStyles(images, hasCredits) {
  const layouts = require('./data/figure-layouts.json');
  const rules = [];
  for (const { src, width, height } of images || []) {
    if (!Object.hasOwn(layouts, src)) continue;
    const layout = layouts[src];
    const img = 'img[src$="/' + src + '"]';
    const selector = '.post-body figure.post-figure > ' + img;
    if (layout.fit === true && src.endsWith('.svg')) {
      // Override the detail diagram minimum only for verified mobile layouts.
      rules.push(selector + ' { min-width:0; max-width:100%; }');
      continue;
    }
    const inset = layout.inset;
    if (!src.endsWith('.webp') || !Array.isArray(inset) || inset.length !== 2 ||
        !inset.every(v => Number.isInteger(v) && v >= 0) ||
        inset[0] * 2 >= height || inset[1] * 2 >= width) {
      throw new Error('Invalid figure inset: ' + src);
    }
    const [y, x] = inset;
    const visible = width - 2 * x;
    const pct = (n, d) => (100 * n / d).toFixed(6) + '%';
    // Percentage margins use the column width, including on the vertical axis.
    // Clip the bottom padding as well, so it cannot paint over the caption.
    const parent = '.post-body figure.post-figure:has(> ' + img + ')';
    rules.push(parent + ' { display:flow-root; overflow:clip; }',
      parent + ' > img { border:0; border-radius:0; max-width:none; width:' + pct(width, visible)
      + '; margin:' + pct(-y, visible) + ' ' + pct(-x, visible)
      + '; clip-path:inset(' + pct(y, height) + ' ' + pct(x, width) + '); }');
  }
  if (hasCredits) {
    rules.push('.post-body .post-figure:has(+ .figure-credit) { margin-bottom:0; }',
      '.post-body .figure-credit { margin:0 0 20px; color:var(--text-2); font-size:13px; line-height:1.65; overflow-wrap:anywhere; }',
      '.post-body .figure-credit > summary { width:fit-content; padding:5px 0; cursor:pointer; }',
      '.post-body .figure-credit > div { padding:8px 12px; border-left:2px solid var(--border); }');
  }
  if (!rules.length) return '';
  rules.push('.post-body figure.post-figure figcaption { color:var(--text-2); font-size:13px; }');
  return '<style>\n' + rules.join('\n') + '\n</style>\n';
}

function buildPage(template, markdown, metadata, sourceRepoPath, { preview = false } = {}) {
  const rendered = renderMarkdown(markdown, metadata, sourceRepoPath);
  const extraStyles = figureStyles(metadata.visuals?.inline, rendered.bodyHtml.includes('<details class="figure-credit">'));
  let page = extraStyles ? template.replace('</head>', () => extraStyles + '</head>') : template;
  if (!/<script src="\.\.\/article-runtime\.js"><\/script>/.test(page)) {
    page = page.replace(/<body([^>]*)>/, '<body$1>\n  <script src="../article-runtime.js"></script>');
  }
  page = page.replace(/<!--[\s\S]*?-->/, () => '<!--\n' + (preview ? 'status:  unpublished-preview' : 'date:    ' + metadata.date) + '\ntitle:   ' + metadata.title + '\ntags:    [' + metadata.tags.join(', ') + ']\nslug:    ' + metadata.slug + '\nsummary: ' + metadata.summary + '\ncategory: ' + metadata.category + '\n-->');
  page = page.replace(/<title>[\s\S]*?<\/title>/, '<title>' + escapeHtml(metadata.title) + ' — Leo 的思考碎片</title>');
  page = page.replace(/(<meta property="og:title" content=")[^"]*(" \/>)/, '$1' + escapeHtml(metadata.title) + '$2');
  page = page.replace(/(<meta property="og:description" content=")[^"]*(" \/>)/, '$1' + escapeHtml(metadata.summary) + '$2');
  page = page.replace(/(<meta property="og:url" content=")[^"]*(" \/>)/, '$1' + escapeHtml(articleUrl(config, metadata)) + '$2');
  page = page.replace(/(<meta name="twitter:title" content=")[^"]*(" \/>)/, '$1' + escapeHtml(metadata.title) + '$2');
  page = page.replace(/(<meta name="twitter:description" content=")[^"]*(" \/>)/, '$1' + escapeHtml(metadata.summary) + '$2');
  page = ensureArticleSeo(page, metadata, config);
  if (preview) {
    // Keep the formal template and runtime, but remove publication semantics.
    page = page
      .replace(/^[\t ]*<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>\r?\n?/gmi, '')
      .replace(/^[\t ]*<meta\b(?=[^>]*\bproperty=["']og:url["'])[^>]*>\r?\n?/gmi, '')
      .replace(/^[\t ]*<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>\r?\n?/gmi, '')
      .replace(/<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>\r?\n?/gi, '')
      .replace(/<meta\b(?=[^>]*\bproperty=["']og:type["'])[^>]*>/gi, '<meta property="og:type" content="website" />')
      .replace('</head>', '<meta name="robots" content="noindex, nofollow" />\n</head>');
  }
  if (!/\.post-body pre\b/.test(page)) {
    page = page.replace(/(\.post-body code \{[^}]+\})/, '$1 .post-body pre { margin:0 0 18px; padding:14px 16px; overflow:auto; border-radius:8px; background:var(--code-bg); color:var(--text-1); font-size:13px; line-height:1.7; } .post-body pre code { padding:0; background:transparent; font-size:inherit; }');
  }
  page = replaceTocList(page, renderToc(rendered.sections));
  const badges = preview ? [...metadata.tags, ...(metadata.topics || [])].map(tag => '<span class="tag">' + escapeHtml(tag) + '</span>').join('') : '';
  page = page.replace(/<span class="post-date">[^<]*<\/span>[\s\S]*?<h1 class="post-title">[\s\S]*?<\/h1>[\s\S]*?<p class="post-summary">[\s\S]*?<\/p>/, () => '<span class="post-date">' + (preview ? '未发布预览' : metadata.date) + '</span><span id="post-tags">' + badges + '</span></div><h1 class="post-title">' + inline(metadata.title) + '</h1><p class="post-summary">' + inline(metadata.summary) + '</p>');
  page = injectPostCover(page, metadata);
  if (metadata.visuals?.review) {
    const topBar = /(<div class="top-bar">[^]*?)(<\/div>)/;
    if (!topBar.test(page)) throw new Error('Missing article top bar for review map');
    page = page.replace(topBar, (_, start, end) => start + renderReviewLink(metadata.slug, metadata.visuals.review) + end);
  }
  page = page.replace(/<div class="post-body">[\s\S]*?<\/div>\s*<section class="continue-reading"/, () => '<div class="post-body">' + rendered.bodyHtml + '</div>\n        <section class="continue-reading"');
  return page;
}

function generatePost({ mode, sourcePath, outputPath }) {
  if (mode === 'candidate') {
    const candidateRoot = path.resolve(__dirname, '../../build/candidate-site');
    const target = path.resolve(outputPath);
    const relative = path.relative(candidateRoot, target);
    if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Candidate output must stay under build/candidate-site');
  }

  const slug = path.basename(outputPath, '.html');
  const absoluteSourcePath = path.resolve(sourcePath);
  const sourceRepoPath = path.relative(process.cwd(), absoluteSourcePath).replace(/\\/g, '/');
  const markdown = fs.readFileSync(absoluteSourcePath, 'utf8').replace(/\r/g, '');
  if (parsePublishHandoff(markdown, sourcePath).handoff) {
    throw new Error(`Publish handoff must be applied before generating HTML: ${sourcePath}`);
  }
  const parsedSource = parseSourceMarkdown(markdown, sourcePath);
  const metadata = JSON.parse(fs.readFileSync('tools/blog/data/posts-meta.json', 'utf8')).posts
    .find(post => post.slug === slug);
  if (!metadata) {
    if (!parsedSource.frontmatter) throw new Error(`New Markdown sources require strict frontmatter: ${sourcePath}`);
    throw new Error(`No metadata found for slug: ${slug}; run sync-post-metadata before generating HTML`);
  }
  if (typeof metadata.share_quote !== 'string' || !metadata.share_quote.trim()) {
    throw new Error('No share_quote found for slug: ' + slug);
  }

  const { sourceTitle, sourceSummary } = parsedSource;
  if (metadata.title !== sourceTitle) {
    throw new Error(`Metadata title does not match final Markdown H1: ${slug}`);
  }
  if (metadata.summary !== sourceSummary) {
    throw new Error(`Metadata summary does not match final Markdown blockquote: ${slug}`);
  }
  if (parsedSource.frontmatter) {
    for (const field of ['category', 'tags', 'topics', 'concepts', 'share_quote', 'relations']) {
      const metadataValue = field === 'relations' ? (metadata.relations || []) : metadata[field];
      if (JSON.stringify(metadataValue) !== JSON.stringify(parsedSource.frontmatter[field])) {
        throw new Error(`Metadata ${field} does not match final Markdown frontmatter: ${slug}`);
      }
    }
    const review = parsedSource.frontmatter.review_map;
    const registered = metadata.visuals?.review;
    if (Boolean(review) !== Boolean(registered) || (review && Object.keys(review).some(key => review[key] !== registered[key]))) {
      throw new Error(`Metadata review image does not match final Markdown frontmatter: ${slug}`);
    }
  }

  const template = fs.readFileSync('tools/blog/article-template.html', 'utf8');
  const page = buildPage(template, parsedSource.frontmatter ? parsedSource.bodyMarkdown : markdown, metadata, sourceRepoPath);
  const current = fs.existsSync(outputPath) ? fs.readFileSync(outputPath, 'utf8') : '';
  if (mode === 'check') {
    if (current !== page) process.exitCode = 1;
    console.log(current === page ? '✓ check: output is current' : '✗ check: output is stale');
  } else {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, page, 'utf8');
    console.log(`✓ ${mode}: ${outputPath}`);
  }
  return page;
}

function main(argv = process.argv.slice(2)) {
  return generatePost(parseGeneratorArgs(argv));
}

if (require.main === module) main();

module.exports = {
  renderReviewLink,
  buildPage,
  escapeHtml,
  generatePost,
  injectPostCover,
  parseGeneratorArgs,
  renderMarkdown,
  renderPostCover,
  renderStandaloneImage,
};

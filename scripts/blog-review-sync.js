'use strict';

// Editorial judgment lives in the article's existing visual packet. Check that
// its evidence still belongs to the reading copy and the actual image bytes.
const fs = require('node:fs');
const cheerio = require('cheerio');
const { safeRepositoryPath, sha256 } = require('./blog-file-utils');

const compact = value => value.replace(/\s+/g, ' ').trim();

function sourceText(parsed) {
  // Publication freezes taxonomy independently. Neither those fields nor
  // blank lines or prose emphasis should force a new editorial review.
  return [parsed.sourceTitle, parsed.sourceSummary, parsed.bodyMarkdown]
    .map(s => s.replace(/\r\n?/g, '\n').replace(/\*\*([^*\n]+)\*\*/g, '$1')
      .split('\n').map(line => line.trimEnd()).filter(Boolean).join('\n'));
}

function readingText(html) {
  const $ = cheerio.load(html);
  for (const selector of ['.post-title', '.post-summary', '.post-body']) {
    if ($(selector).length !== 1) throw new Error('Missing or duplicate review-sync reading region: ' + selector);
  }
  // Keep block order and cell boundaries. Ignore the shared navigation,
  // theme and template styles, which can change across the entire site.
  return $('.post-title, .post-summary, .post-body > *').toArray().map(node => {
    const block = $(node);
    const items = block.find('li, th, td');
    return [node.name, ...(items.length ? items.toArray() : [node]).map(el => compact($(el).text()))];
  });
}

function assertReviewSync({ rootDir, slug, parsedSource, html, review }) {
  if (!review) return null;
  const packet = 'tools/blog/visual-prompts/' + slug + '.md';
  const file = safeRepositoryPath(rootDir, packet, { allowMissing: true });
  const versions = { image: sha256(fs.readFileSync(safeRepositoryPath(rootDir, review.src))) };
  if (parsedSource) versions.source = sha256(JSON.stringify(sourceText(parsedSource)));
  const reading = html === undefined ? null : readingText(html);
  if (reading) versions.page = sha256(JSON.stringify(reading));
  function fail(reason) {
    const error = new Error(reason + ' in ' + packet
      + '. Recheck the changed reasoning against the map and blind reading before updating the record.\n'
      + 'review-sync versions: ' + JSON.stringify(versions));
    error.versions = versions;
    throw error;
  }

  const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n') : '';
  const markers = text.match(/^```review-sync[ \t]*$/gm) || [];
  if (!markers.length) fail('Missing review-sync');
  if (markers.length > 1) fail('Duplicate review-sync');
  const block = text.match(/^```review-sync[ \t]*\n([\s\S]*?)^```[ \t]*$/m);
  if (!block) fail('Unclosed review-sync');
  let record;
  try { record = JSON.parse(block[1]); } catch { fail('Invalid review-sync JSON'); }
  for (const key of ['source', 'page', 'image']) {
    const value = record?.versions?.[key];
    if (typeof value !== 'string' || !/^[a-f0-9]{64}$/.test(value)) fail('Invalid review-sync ' + key);
    if (versions[key] && value !== versions[key]) fail('Stale review-sync ' + key);
  }
  if (!['create', 'reuse', 'revise'].includes(record.action)) fail('Invalid review-sync action');
  if (typeof record.change !== 'string' || !record.change.trim()) fail('Missing review-sync change');
  if (!Array.isArray(record.links) || !record.links.length) fail('Missing review-sync links');
  for (const link of record.links) {
    for (const field of ['anchor', 'inference', 'where', 'readback']) {
      if (typeof link?.[field] !== 'string' || !link[field].trim()) fail('Missing review-sync ' + field);
    }
    if (reading && !reading.some(([, ...parts]) => parts.some(part => part.includes(compact(link.anchor))))) {
      fail('Unknown review-sync anchor');
    }
  }
  return { packet, action: record.action, relations: record.links.length, versions };
}

module.exports = { assertReviewSync };

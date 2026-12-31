'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const sharp = require('sharp');
const { parseArgs, createProof } = require('./review-map-proof');

const image = 'assets/images/blog/my-article/review.webp';
const reference = 'assets/images/blog/another-article/reference.webp';
const previous = 'build/blog-image-work/my-article/older.png';
const out = 'build/review-map-proof/first';
const blind = { mode: 'blind', image, out };
const compare = { mode: 'compare', image, blind: out, out: out + '-compare' };

async function fixture(t) {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'map-proof-')));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const [name, background, height] of [[image, 'red', 300], [previous, 'blue', 225], [reference, 'green', 300]]) {
    const loc = path.join(root, name);
    fs.mkdirSync(path.dirname(loc), { recursive: true });
    await sharp({ create: { width: 400, height, channels: 3, background } }).toFile(loc);
  }
  return root;
}

test('closed CLI: one candidate, blind with no comparisons, bounded local inputs and outputs', () => {
  const args = ['--mode', 'blind', '--image', image, '--out', out];
  assert.deepEqual(parseArgs(args), blind);
  assert.throws(() => parseArgs([...args, '--image', image]), /Duplicate/);
  assert.throws(() => parseArgs([...args, '--modee', 'blind']), /Unknown/);
  assert.throws(() => parseArgs([...args, '--reference', reference]), /Blind mode/);
  assert.throws(() => parseArgs([...args, '--previous', previous]), /Blind mode/);
  for (const p of ['../image.png', '/foo.webp', 'assets/images/blog/a/../b.webp', 'data/some.png', image + '.md']) {
    assert.throws(() => parseArgs(['--mode', 'blind', '--image', p, '--out', out]), /--image/);
  }
  for (const p of ['../tmp', '/tmp', 'build/elsewhere', out + '/nested', out + '/../next']) {
    assert.throws(() => parseArgs(['--mode', 'blind', '--image', image, '--out', p]), /--out/);
  }
  assert.throws(() => parseArgs(['--mode','compare','--image',image,'--out',out]), /--blind/);
  assert.throws(() => parseArgs(['--mode','compare','--image',image,'--blind',out,'--out',compare.out,
    '--previous', reference]), /same article/);
});

test('blind files disclose no reference or slug, compare renders equal widths and native crops', async t => {
  const root = await fixture(t);
  const before = fs.readFileSync(path.join(root, image));
  const stage = await createProof(blind, root);
  assert.equal(stage.status, 'manual-review-required');
  assert.deepEqual(fs.readdirSync(path.join(root, out)).sort(), ['01-phone.png', '02-original.png', 'report.json']);
  assert.doesNotMatch(JSON.stringify(stage), /my-article|another-article|reference|previous/);
  assert.equal(stage.files['01-phone.png'].width, 364);
  assert.equal(stage.files['02-original.png'].height, 300);
  const second = await createProof({ ...compare, previous, reference }, root);
  assert.equal(second.image.sha256, stage.image.sha256);
  assert.equal(second.status, 'manual-review-required');
  assert.equal(second.reference.path, reference);
  assert.equal(second.previous.path, previous);
  assert.equal(second.files['reference-left-700.png'].width, 1412);
  assert.equal(second.files['previous-left-364.png'].height, 273);
  const detail = second.files['detail-2-2.png'];
  assert.equal(detail.originalRegion.left + detail.width, 400);
  assert.equal(detail.originalRegion.top + detail.height, 300);
  const pair = await sharp(path.join(root, compare.out, 'previous-left-364.png')).removeAlpha().raw().toBuffer();
  assert.ok(pair[2] > 220 && pair[0] < 30); // previous on the left
  assert.ok(pair[400 * 3] > 220 && pair[400 * 3 + 2] < 30); // candidate on the right
  assert.deepEqual(before, fs.readFileSync(path.join(root, image)));
  await assert.rejects(createProof(blind, root), /new output directory/);
});

test('missing, outdated and edited blind evidence cannot be silently reused', async t => {
  const root = await fixture(t);
  await assert.rejects(createProof(compare, root), /Missing/);
  await createProof(blind, root);
  const loc = path.join(root, image);
  const before = fs.readFileSync(loc);
  fs.copyFileSync(path.join(root, reference), loc);
  await assert.rejects(createProof(compare, root), /differs from/);
  fs.writeFileSync(loc, before);
  fs.appendFileSync(path.join(root, out, '01-phone.png'), 'changed');
  await assert.rejects(createProof(compare, root), /Blind proof changed/);
  assert.equal(fs.existsSync(path.join(root, compare.out)), false);
});

test('symlinked inputs, symlinked outputs and active SVGs are forbidden', async t => {
  const root = await fixture(t);
  const svg = 'assets/images/blog/my-article/review.svg';
  fs.writeFileSync(path.join(root, svg), '<svg width="400" height="300"><script>foo</script></svg>');
  await assert.rejects(createProof({ ...blind, image: svg }, root), /static, self-contained/);
  const link = 'assets/images/blog/my-article/linked.webp';
  fs.symlinkSync(path.join(root, image), path.join(root, link));
  await assert.rejects(createProof({ ...blind, image: link }, root), /Symbolic links/);
  fs.symlinkSync(path.join(root, 'assets'), path.join(root, 'build/review-map-proof'), 'dir');
  await assert.rejects(createProof(blind, root), /Symbolic links/);
});

test('static SVG and compare without comparison inputs work independently', async t => {
  const root = await fixture(t);
  const svg = 'assets/images/blog/my-article/review.svg';
  fs.writeFileSync(path.join(root, svg), '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#fff"/></svg>');
  const stage = await createProof({ ...blind, image: svg }, root);
  const result = await createProof({ ...compare, image: svg }, root);
  assert.equal(stage.image.format, 'svg');
  assert.equal(Object.keys(result.files).length, 4);
  assert.ok(result.manualChecks.length);
});

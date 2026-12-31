'use strict';

// Local, non-publishing image proofs. Neither stage evaluates the argument.
// Share only the two blind PNGs, in order. Run compare after independent reading.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { safeRepositoryPath, sha256 } = require('./check-blog-opening-image');
const { validateStaticSvg } = require('./check-blog-images');

const IMAGE = /^(?:assets\/images\/blog|build\/blog-image-work)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/[a-z0-9]+(?:-[a-z0-9]+)*\.(webp|svg|png|jpg)$/;
const OUTPUT = /^build\/review-map-proof\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FLAGS = ['--mode', '--image', '--out', '--blind', '--reference', '--previous'];
const PHONE_WIDTH = 364; // Approximate fit in the 390 px viewer. Verify the actual page separately.
const PIXEL_LIMIT = 16 * 1024 * 1024;

function validate(options) {
  const { mode, image, out, blind, reference, previous } = options;
  if (!['blind', 'compare'].includes(mode)) throw new Error('Use --mode blind or --mode compare');
  const slug = typeof image === 'string' && IMAGE.exec(image)?.[1];
  if (!slug) throw new Error('--image requires a single article image in assets/images/blog or build/blog-image-work');
  if (typeof out !== 'string' || !OUTPUT.test(out)) throw new Error('Use --out build/review-map-proof/<new-name>');
  if (mode === 'blind') {
    if ([blind, reference, previous].some(value => value !== undefined)) {
      throw new Error('Blind mode accepts only --mode, --image and --out');
    }
    return;
  }
  if (typeof blind !== 'string' || !OUTPUT.test(blind) || blind === out) {
    throw new Error('Use --blind build/review-map-proof/<prior-blind-name> distinct from --out');
  }
  if (reference !== undefined && !IMAGE.test(reference)) throw new Error('Invalid --reference article image');
  if (previous !== undefined && IMAGE.exec(previous)?.[1] !== slug) {
    throw new Error('--previous must belong to the same article');
  }
}

function parseArgs(argv) {
  const options = {};
  for (let i = 0; i < argv.length; i += 2) {
    const flag = argv[i];
    if (!FLAGS.includes(flag) || !argv[i + 1] || argv[i + 1].startsWith('--')) {
      throw new Error('Unknown argument or missing value: ' + flag);
    }
    const key = flag.slice(2);
    if (Object.hasOwn(options, key)) throw new Error('Duplicate argument: ' + flag);
    options[key] = argv[i + 1];
  }
  validate(options);
  return options;
}

function readBounded(root, relative, limit) {
  const file = safeRepositoryPath(root, relative);
  const stat = fs.statSync(file);
  if (stat.size > limit) throw new Error('Input too large: ' + relative);
  return fs.readFileSync(file);
}

async function readImage(root, relative) {
  const bytes = readBounded(root, relative, 16 * 1024 * 1024);
  const ext = path.extname(relative);
  if (ext === '.svg') validateStaticSvg(bytes.toString('utf8'), relative);
  else if ((ext === '.webp' && (bytes.toString('latin1', 0, 4) !== 'RIFF' || bytes.toString('latin1', 8, 12) !== 'WEBP'))
    || (ext === '.png' && bytes.toString('hex', 0, 8) !== '89504e470d0a1a0a')
    || (ext === '.jpg' && bytes.toString('hex', 0, 3) !== 'ffd8ff')) {
    throw new Error('Image format does not match filename: ' + relative);
  }
  const decoder = sharp(bytes, { limitInputPixels: PIXEL_LIMIT, failOn: 'warning' });
  const { width, height, format, pages } = await decoder.metadata();
  if (format !== (ext === '.jpg' ? 'jpeg' : ext.slice(1)) || pages > 1 || !height || !width
    || width * height > PIXEL_LIMIT || height > width * 2 || width > height * 4) {
    throw new Error('Expected a static article image with matching extension: ' + relative);
  }
  return { png: await decoder.png().toBuffer(), info: { width, height, format, bytes: bytes.length, sha256: sha256(bytes) } };
}

async function comparePair(left, right, width) {
  const [a, b] = await Promise.all([left, right].map(image =>
    sharp(image.png).resize({ width }).png().toBuffer({ resolveWithObject: true })));
  const gap = 12;
  return sharp({ create: {
    width: width * 2 + gap, height: Math.max(a.info.height, b.info.height), channels: 3, background: '#efefef',
  } }).composite([
    { input: a.data, top: 0, left: 0 },
    { input: b.data, top: 0, left: width + gap },
  ]).png().toBuffer();
}

function checkBlind(root, blind, current) {
  const report = JSON.parse(readBounded(root, blind + '/report.json', 32768).toString('utf8'));
  if (report.mode !== 'blind' || report.image?.sha256 !== current.info.sha256) {
    throw new Error('Candidate differs from the blind-stage image. Repeat blind reading.');
  }
  for (const file of ['01-phone.png', '02-original.png']) {
    const asset = readBounded(root, blind + '/' + file, 80 * 1024 * 1024);
    if (report.files?.[file]?.sha256 !== sha256(asset)) throw new Error('Blind proof changed: ' + file);
  }
}

async function createProof(options, root = path.resolve(__dirname, '..')) {
  validate(options);
  const { mode, image, out, blind, reference, previous } = options;
  const dir = safeRepositoryPath(root, out, { allowMissing: true, directory: true });
  if (fs.existsSync(dir)) throw new Error('A new output directory is required: ' + out);
  const current = await readImage(root, image);
  if (mode === 'compare') checkBlind(root, blind, current);
  const inputs = {};
  for (const [role, relative] of Object.entries({ reference, previous })) {
    if (relative) inputs[role] = await readImage(root, relative);
  }
  fs.mkdirSync(path.dirname(dir), { recursive: true });
  fs.mkdirSync(dir);
  const report = { mode, status: 'manual-review-required', image: current.info, files: {} };
  async function emit(name, png) {
    const { width, height } = await sharp(png).metadata();
    fs.writeFileSync(path.join(dir, name), png, { flag: 'wx' });
    report.files[name] = { width, height, sha256: sha256(png) };
  }
  if (mode === 'blind') {
    await emit('01-phone.png', await sharp(current.png).resize({ width: PHONE_WIDTH }).png().toBuffer());
    await emit('02-original.png', current.png);
  } else {
    report.blind = blind;
    report.image.path = image;
    report.orientation = 'comparison left, candidate right, same display width';
    for (const [role, item] of Object.entries(inputs)) {
      report[role] = { path: options[role], ...item.info };
      for (const width of [PHONE_WIDTH, 700, 1280]) {
        await emit(role + '-left-' + width + '.png', await comparePair(item, current, width));
      }
    }
    // Overlap keeps relationships crossing the two centerlines visible.
    const { width, height } = current.info;
    const dx = Math.ceil(width * 0.56), dy = Math.ceil(height * 0.56);
    for (const row of [0, 1]) {
      for (const col of [0, 1]) {
        const rect = { left: col ? width - dx : 0, top: row ? height - dy : 0, width: dx, height: dy };
        const name = 'detail-' + (row + 1) + '-' + (col + 1) + '.png';
        await emit(name, await sharp(current.png).extract(rect).png().toBuffer());
        report.files[name].originalRegion = rect;
      }
    }
    report.manualChecks = [
      '手机盲读时能复述什么判断和转折？哪些需要猜？',
      '原图的哪组对照或条件能改变判断？与正文证据能否逐项对应？',
      '与参考图同宽比较，分别记录质感与局部图解的证据密度。',
      '对照旧图，哪些理由、反例或适用条件丢失了？有无补回？',
      '换一个场景，读者知道该验证什么吗？',
      '逐区核对文字、数字和单位；在实际页面另验适屏、放大与交互。',
    ];
  }
  fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
  return report;
}

async function main(argv = process.argv.slice(2)) {
  const options = parseArgs(argv);
  const report = await createProof(options);
  console.log(JSON.stringify({ output: options.out, ...report }, null, 2));
}

if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
module.exports = { parseArgs, createProof };

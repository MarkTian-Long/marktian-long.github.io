'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const path = require('node:path');
const sharp = require('sharp');
const layouts = require('../tools/blog/data/figure-layouts.json');
const { existsSync } = require('node:fs');

test('Figure layouts can hide only added white margins of cited images', async () => {
  for (const [src, options] of Object.entries(layouts)) {
    assert.match(src, /^assets\/images\/blog\/[a-z0-9-]+\/[a-z0-9-]+\.(?:webp|svg)$/);
    const file = path.resolve(__dirname, '..', src);
    assert.ok(existsSync(file), src);
    if (src.endsWith('.svg')) {
      assert.deepEqual(options, { fit: true }, src);
      continue;
    }
    assert.deepEqual(Object.keys(options), ['inset'], src);
    assert.ok(Array.isArray(options.inset) && options.inset.length === 2, src);
    const [dy, dx] = options.inset;
    const { data, info: { width, height } } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    assert.ok([dy, dx].every(v => Number.isInteger(v) && v >= 0), src);
    assert.ok(dy * 2 < height && dx * 2 < width, src);
    for (let row = 0; row < height; row++) {
      const side = row < dy || row >= height - dy ? width : dx;
      const start = row * width * 4;
      const end = start + width * 4;
      const white = byte => byte === 255;
      assert.ok(data.subarray(start, start + side * 4).every(white)
        && data.subarray(end - side * 4, end).every(white),
      src + ': would hide non-white pixels on row ' + row);
    }
  }
});

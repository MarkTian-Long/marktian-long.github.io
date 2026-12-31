'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

function sha256(bytes) {
  return crypto.createHash('sha256').update(bytes).digest('hex');
}

// A lexical prefix check alone permits an ancestor symlink to escape the root.
// This is also used for candidate inputs/outputs; no caller may follow a link.
function safeRepositoryPath(rootDir, relativePath, { allowMissing = false, directory = false } = {}) {
  if (typeof relativePath !== 'string' || !relativePath || relativePath.includes('\\')
    || path.posix.isAbsolute(relativePath) || path.posix.normalize(relativePath) !== relativePath
    || relativePath === '..' || relativePath.startsWith('../')) {
    throw new Error(`Path must be a normalized repository-relative path: ${relativePath}`);
  }
  const root = path.resolve(rootDir);
  if (fs.realpathSync(root) !== root) throw new Error(`Repository root must not contain symlinks: ${root}`);
  let current = root;
  const segments = relativePath.split('/');
  for (const [index, segment] of segments.entries()) {
    current = path.join(current, segment);
    let stat;
    try { stat = fs.lstatSync(current); } catch (error) {
      if (allowMissing && error.code === 'ENOENT') continue;
      throw new Error(`Missing local path: ${relativePath} (${error.message})`);
    }
    if (stat.isSymbolicLink()) throw new Error(`Symbolic links are not allowed: ${relativePath}`);
    if (index < segments.length - 1 || directory) {
      if (!stat.isDirectory()) throw new Error(`Path component must be a directory: ${relativePath}`);
    } else if (!stat.isFile()) throw new Error(`Path must be a regular file: ${relativePath}`);
  }
  return current;
}

module.exports = { safeRepositoryPath, sha256 };

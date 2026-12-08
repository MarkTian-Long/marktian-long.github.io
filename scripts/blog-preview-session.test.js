'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {parseArgs}=require('./blog-preview-session');

const source=['--source','drafts/blog/sample.md'];
const evidence=['--evidence','build/blog-preview-evidence/sample'];
const out=['--out','build/candidate-site/sample'];
test('preview verification requires explicit isolated output and evidence locations',()=>{
  assert.deepEqual(parseArgs([...source,...evidence,...out]),{mode:'candidate',emitApproved:false,sourcePath:source[1],evidenceDir:evidence[1],outputDir:out[1]});
  assert.deepEqual(parseArgs(['--mode','online',...source,...evidence]),{mode:'online',emitApproved:false,sourcePath:source[1],evidenceDir:evidence[1]});
  assert.throws(()=>parseArgs([...source,...evidence]),/requires --out/);
  assert.throws(()=>parseArgs(['--mode','online',...source,...evidence,...out]),/does not write/);
  assert.throws(()=>parseArgs(['--source','docs/blog/sample.md',...evidence,...out]),/drafts\/blog/);
  assert.throws(()=>parseArgs([...source,'--evidence','build/blog-preview-evidence/../sample',...out]),/--evidence/);
  assert.throws(()=>parseArgs([...source,...evidence,...out,'--source','drafts/blog/other.md']),/Duplicate/);
  assert.equal(parseArgs([...source,...evidence,...out,'--emit-approved']).emitApproved,true);
});

'use strict';
// Temporary execution on the previously authorized public preview. Do not merge.
const test=require('node:test');
const assert=require('node:assert/strict');
const {main}=require('./blog-preview-session');
test('actual approved B2B article verifies reusable candidate and online commands', {timeout:180000},async()=>{
  const s=['--source','drafts/blog/b2b-new-product-advantage.md'];
  const c=await main([...s,'--out','build/candidate-site/session-actual-b2b','--evidence','build/blog-preview-evidence/actual-b2b-candidate','--emit-approved']);
  assert.equal(c.views.length,4);
  const o=await main(['--mode','online',...s,'--evidence','build/blog-preview-evidence/actual-b2b-online']);
  assert.equal(o.previewSha256,c.previewSha256);
  assert.equal(o.views.length,4);
});

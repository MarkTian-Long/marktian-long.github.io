'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {parseArgs,scanChapters}=require('./blog-preview-session');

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

test('chapter scan flags unmarked chapters for review without requiring a visual or bold text',()=>{
  const html=`<p><strong>导语</strong></p><figure class="post-figure"></figure>
    <h2>背景</h2><nav><li><strong>目录</strong></li></nav><h3><strong>小节</strong></h3><p>说明</p>
    <h2>推理</h2><p><strong>一个<a>判断</a></strong></p><ul><li><strong>前提</strong></li></ul>
    <h2>对照</h2><div><table><tr><th><strong>表头</strong></th></tr></table></div>
    <h2>示意</h2><figure class="post-figure"><figcaption>图注</figcaption></figure>`;
  for(const refs of ['<h2>参考资料</h2>','<h2 class="reference-section">参考资料 展开 1 条来源</h2>']){
    assert.deepEqual(scanChapters(html+refs+'<h3>来源</h3><ul><li><strong>文献</strong></li></ul>'),[
      {title:'背景',emphasis:[],tables:0,figures:0,reviewSuggested:true},
      {title:'推理',emphasis:['一个判断','前提'],tables:0,figures:0,reviewSuggested:false},
      {title:'对照',emphasis:[],tables:1,figures:0,reviewSuggested:false},
      {title:'示意',emphasis:[],tables:0,figures:1,reviewSuggested:false},
    ]);
  }
});

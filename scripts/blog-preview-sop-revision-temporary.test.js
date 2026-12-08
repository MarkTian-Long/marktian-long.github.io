'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {runPreviewSession}=require('./blog-preview-session');
test('revised B2B article candidate builds, passes real browser QA and emits approved HTML/screenshots',{timeout:180000},async()=>{
 const root=path.resolve(__dirname,'..');
 const report=await runPreviewSession({rootDir:root,sourcePath:'drafts/blog/b2b-new-product-advantage.md',
  mode:'candidate',outputDir:'build/candidate-site/blog-preview/b2b-new-product-advantage',
  evidenceDir:'build/blog-preview-evidence/b2b-sop-revision',});
 assert.equal(report.views.length,4);
 assert.equal(report.automationPassed,true);
 assert.equal(report.previewPath,'tools/blog/previews/b2b-new-product-advantage.html');
 const html=fs.readFileSync(path.join(root,'build/candidate-site/blog-preview/b2b-new-product-advantage',report.previewPath));
 assert.equal(require('node:crypto').createHash('sha256').update(html).digest('hex'),report.previewSha256);
 const chunks=html.toString('base64').match(/.{1,2000}/g)||[];
 chunks.forEach((c,i)=>console.log('BLOG_PREVIEW_HTML|'+i+'|'+chunks.length+'|'+c));
 for(const view of report.views)for(const name of view.screens){
  const bytes=fs.readFileSync(path.join(root,'build/blog-preview-evidence/b2b-sop-revision',name));
  const encoded=bytes.toString('base64').match(/.{1,2000}/g)||[];
  encoded.forEach((c,i)=>console.log('BLOG_PREVIEW_SCREEN|'+name+'|'+i+'|'+encoded.length+'|'+c));
 }
 console.log('BLOG_PREVIEW_REVISION '+JSON.stringify(report));
});

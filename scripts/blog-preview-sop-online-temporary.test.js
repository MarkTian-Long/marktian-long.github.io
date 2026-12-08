'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {runPreviewSession}=require('./blog-preview-session');
test('revised B2B noindex preview matches deployed bytes and passes live browser QA',{timeout:180000},async()=>{
 const report=await runPreviewSession({rootDir:require('node:path').resolve(__dirname,'..'),
  sourcePath:'drafts/blog/b2b-new-product-advantage.md',mode:'online',
  evidenceDir:'build/blog-preview-evidence/b2b-sop-revision-online'});
 assert.equal(report.automationPassed,true);
 assert.equal(report.previewSha256,'09eef4dea4286d775ae719967cf9c46c10d04c40a86371e6bef4413ee69d02ad');
 assert.equal(report.views.length,4);
 assert.ok(report.views.every(v=>v.metrics.opening.width<=(v.viewport==='mobile'?390:1280)&&v.errors.length===0));
 assert.ok(report.views.every(v=>v.references===12&&v.review));
 console.log('BLOG_PREVIEW_ONLINE '+JSON.stringify(report));
});

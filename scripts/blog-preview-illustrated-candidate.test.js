'use strict';
const test=require('node:test');
const {runPreviewSession}=require('./blog-preview-session');
test('Check candidate illustrated model and program preview',{timeout:180000},async()=>{
 const r=await runPreviewSession({rootDir:require('node:path').resolve(__dirname,'..'),sourcePath:'drafts/blog/ai-model-program-division.md',mode:'candidate',outputDir:'build/candidate-site/blog-preview/ai-model-program-division',evidenceDir:'build/blog-preview-evidence/illustrated-candidate',emitApproved:true});
 console.log('ILLUSTRATED_RESULT '+JSON.stringify(r));
});

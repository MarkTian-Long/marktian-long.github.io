'use strict';
const test=require('node:test');
const {runPreviewSession}=require('./blog-preview-session');
test('Check online model and program preview',{timeout:180000},async()=>{
 const r=await runPreviewSession({rootDir:require('node:path').resolve(__dirname,'..'),sourcePath:'drafts/blog/ai-model-program-division.md',mode:'online',evidenceDir:'build/blog-preview-evidence/division-online',emitApproved:true});
 console.log('DIVISION_RESULT '+JSON.stringify(r));
});

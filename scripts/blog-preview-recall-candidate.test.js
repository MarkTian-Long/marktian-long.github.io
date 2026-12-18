'use strict';
const test=require('node:test');
const {runPreviewSession}=require('./blog-preview-session');
test('Check candidate model program roles and recall',{timeout:180000},async()=>{
 const r=await runPreviewSession({rootDir:require('node:path').resolve(__dirname,'..'),sourcePath:'drafts/blog/ai-model-program-division.md',mode:'candidate',outputDir:'build/candidate-site/blog-preview/ai-model-program-division',evidenceDir:'build/blog-preview-evidence/recall-candidate',emitApproved:true});
 console.log('ROLES_RESULT '+JSON.stringify(r));
 const {chromium}=require('@playwright/test');
 const sharp=require('sharp');
 let local;
 if(!r.verifiedUrl){
 const rootDir=require('node:path').resolve(__dirname,'../build/candidate-site/blog-preview/ai-model-program-division');
 local=require('./equivalence/servers').createStaticServer({rootDir,label:'figure-fit'});
 await new Promise(resolve=>local.listen(0,'127.0.0.1',resolve));
 r.verifiedUrl='http://127.0.0.1:'+local.address().port+'/'+r.previewPath;
 }
 const browser=await chromium.launch({headless:true});
 try{
 for(const width of [390,1280]){
 const page=await browser.newPage({viewport:{width,height:width===390?844:900},isMobile:width===390});
 await page.route('**/*',route=>new URL(route.request().url()).origin===new URL(r.verifiedUrl).origin?route.continue():route.abort());
 await page.addInitScript(d=>localStorage.setItem('blog_theme',d),width===390?'dark':'');
 await page.goto(r.verifiedUrl+'?v='+r.previewSha256.slice(0,16),{waitUntil:'load'});
 await page.locator('.post-reading-meta').waitFor();
 for (const i of [1,2]){
 const fig=page.locator('.post-body .post-figure').nth(i);
 await fig.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
 await fig.locator('img').evaluate(im=>im.decode());
 const box=await fig.boundingBox();
 require('node:assert/strict').ok(await fig.evaluate(f=>f.scrollWidth<=f.clientWidth+1),'Figure exceeds mobile width');
 require('node:assert/strict').ok(box.width<=width && box.x>=0 && box.x+box.width<=width+1);
 const bytes=await sharp(await page.screenshot({animations:'disabled'})).resize(width===390?390:850).jpeg({quality:77}).toBuffer();
 const chunks=bytes.toString('base64').match(/.{1,2000}/g);
 chunks.forEach((chunk,n)=>console.log('BLOG_PREVIEW_PAYLOAD|fig-'+i+'-'+width+'.jpg|'+n+'|'+chunks.length+'|'+chunk));
 }
 await page.route('**/model-program-recall.webp*',route=>route.abort());
 await page.locator('.review-map-link').click();
 await page.getByText('回顾图加载失败，可尝试打开原图。').waitFor({timeout:5000});
 await page.close();
 }
 }finally{await browser.close();if(local)local.close()}
});

'use strict';
const test=require('node:test'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),root=path.resolve(__dirname,'..');
const {chromium}=require('@playwright/test');
const {runPreviewSession}=require('./blog-preview-session');
const sharp=require('sharp');
const mode='online',slug='ai-model-program-division',site='https://marktian-long.github.io';
test('Check discovery, labels and model roles preview',{timeout:260000},async()=>{
 const outputDir='build/candidate-site/blog-preview/'+slug;
 const r=await runPreviewSession({rootDir:root,sourcePath:'drafts/blog/'+slug+'.md',mode,...(mode==='candidate'?{outputDir}:{}),evidenceDir:'build/blog-preview-evidence/topics-'+mode,emitApproved:true});
 console.log('ROLES_RESULT '+JSON.stringify(r));
 assert.equal(r.previewSha256,'ad63260375b117117be6a371010ae1f2f12a4723611d7ba4e05a4a837c066fb9');
 let local,base=site;
 if(mode==='candidate'){
 local=require('./equivalence/servers').createStaticServer({rootDir:path.join(root,outputDir),label:'topics'});
 await new Promise(resolve=>local.listen(0,'127.0.0.1',resolve));
 base='http://127.0.0.1:'+local.address().port;
 }
 const browser=await chromium.launch({headless:true});
 const posts=require('../tools/blog/data/posts-meta.json').posts;
 const expectedLinks={"4":[29,24,25],"8":[16,11,57],"21":[22,12,13],"26":[51,4,11],"28":[3,4,11],"45":[53,0,9],"51":[26,4,11],"52":[22,5,16],"53":[54,58,45],"54":[53,58,22],"56":[8,57,59],"57":[20,8,31],"58":[53,54,22],"59":[8,60,56],"60":[8,59,56]},changed=Object.keys(expectedLinks).map(Number); const results={};
 try{
 const online=mode==='online';
 if(online)for(const f of ['tools/blog/data/posts-meta.json','llms.txt']){
 const resp=await fetch(base+'/'+f+'?v='+r.previewSha256.slice(0,16),{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
 assert.equal(resp.status,200);assert.ok(Buffer.from(await resp.arrayBuffer()).equals(fs.readFileSync(path.join(root,f))),f+' bytes differ');}
 for(const width of [390,1280]){
 const page=await browser.newPage({viewport:{width,height:width===390?844:900},isMobile:width===390});
 page.setDefaultTimeout(11500);
 await page.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
 const go=u=>page.goto(base+'/tools/blog/'+u+'?v='+r.previewSha256.slice(0,16),{waitUntil:'domcontentloaded'});
 await go('index.html');
 await page.locator('.post-row .post-title').first().waitFor();
 await page.locator('input[placeholder*="搜索"]:visible').first().fill('AI系统设计');
 await page.waitForFunction(()=>document.querySelectorAll('.post-row .post-title').length===5);
 const hits=await page.locator('.post-row .post-title').evaluateAll(els=>els.map(a=>a.getAttribute('href')).sort());
 assert.deepEqual(hits,posts.filter(p=>p.topics.includes('AI系统设计')).map(p=>p.url).sort());
 let picks=[];
 for(const i of changed){
 const p=posts[i];await go(p.url);
 await page.locator('.continue-reading-item').first().waitFor();
 assert.deepEqual(await page.locator('#post-tags .tag').allTextContents(),p.tags.concat(p.topics),p.slug);
 await page.locator('.continue-reading-item').first().waitFor();
 const links=await page.locator('.continue-reading-item').evaluateAll(nodes=>nodes.map(n=>n.href.split('/').pop().replace('.html','')));
 const ids=links.map(s=>posts.findIndex(p=>p.slug===s));assert.deepEqual(ids,expectedLinks[i],p.slug+' links');picks.push([i,...ids]);
 }
 await go('previews/'+slug+'.html');
 assert.deepEqual(await page.locator('#post-tags .tag').allTextContents(),['决策框架','AI系统设计','Agent']);
 const open=page.locator('.review-map-link'),dlg=page.locator('.review-map-dialog'),im=dlg.locator('img');
 await open.click();await im.waitFor();await im.evaluate(i=>i.decode());const fit=await im.boundingBox();await dlg.locator('[data-zoom]').click();
 const full=await im.boundingBox();assert.ok(full.width>fit.width);const frame=dlg.locator('.review-map-frame');await frame.evaluate(f=>f.scrollTo({left:f.scrollWidth,top:f.scrollHeight,behavior:'instant'}));assert.ok(await frame.evaluate(f=>f.scrollLeft>0&&f.scrollTop>0),'can pan');
 const buf=await sharp(await page.screenshot({animations:'disabled'})).resize(width===390?390:840).jpeg({quality:78}).toBuffer();
 const chunks=buf.toString('base64').match(/.{1,2000}/g);chunks.forEach((c,n)=>console.log('BLOG_PREVIEW_PAYLOAD|zoom'+width+'.jpg|'+n+'|'+chunks.length+'|'+c));
 await page.keyboard.press('Escape');await dlg.waitFor({state:'hidden'});
 await page.route('**/model-program-recall.webp*',route=>route.abort());await go('previews/'+slug+'.html');
 await open.click();await page.getByText('回顾图加载失败，可尝试打开原图。').waitFor();
 results[width]={hits,picks,fit,full};await page.close();
 }
 console.log('ROLESTAX '+JSON.stringify(results));
 } finally{await browser.close();if(local)local.close()}
});

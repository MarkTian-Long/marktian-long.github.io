'use strict';
// Temporary post-deployment verification. Never merge this test into main.
const test=require('node:test'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {chromium}=require('@playwright/test');const sharp=require('sharp');
const site='https://marktian-long.github.io';
const slug='b2b-new-product-advantage';
const url=site+'/tools/blog/previews/'+slug+'.html';
const imageUrl=site+'/assets/images/blog/'+slug+'/purchase-boundary.svg';
const expected='209b6baea3b509fd22cb9b6539cb50ab391a33b66730fad72cf62139d33ae94f';
const expectedImage='648b0997ce2373e21bf8094b73baadf91f98f53dadc34db21860fee3c01db346';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function retrieve(address,expectedHash){
 let last='';
 for(let i=0;i<18;i++){
   try{const r=await fetch(address+'?v='+expected.slice(0,12)+'-'+i,{cache:'no-store',signal:AbortSignal.timeout(10000)});
     const bytes=Buffer.from(await r.arrayBuffer());
     last=r.status+' '+sha(bytes);if(r.ok&&sha(bytes)===expectedHash)return bytes;
   }catch(e){last=e.message;}
   if(i<17)await sleep(10000);
 }
 throw new Error('Deployed exact bytes not yet verified: '+address+' '+last);
}
function emit(key,bytes){const c=bytes.toString('base64').match(/.{1,2000}/g);c.forEach((s,i)=>console.log('B2B_LIVE_PAYLOAD|'+key+'|'+i+'|'+c.length+'|'+s))}
test('Online noindex preview is the checked draft with live four-view browser verification',{timeout:300000},async t=>{
 const html=await retrieve(url,expected),svg=await retrieve(imageUrl,expectedImage);
 assert.match(html.toString(),/name="robots"[^>]+noindex/);
 const runtime=await fetch(site+'/tools/blog/article-runtime.js?v='+expected.slice(0,12),{cache:'no-store'});
 assert.ok(runtime.ok);assert.match(await runtime.text(),/post-figure:first-child img/);
 const index=await fetch(site+'/tools/blog/data/posts-meta.json?v='+expected.slice(0,12),{cache:'no-store'});assert.ok(index.ok);
 assert.ok(!(await index.json()).posts.some(p=>p.slug===slug));
 console.log('B2B_LIVE_BYTES '+JSON.stringify({url,status:200,htmlSha256:sha(html),imageSha256:sha(svg),noindex:true,publishedIndexExcluded:true}));
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});t.after(()=>browser.close());
 for(const v of [{name:'desktop',width:1280,height:900},{name:'mobile',width:390,height:844}]){
 for(const theme of ['light','dark']){
  const context=await browser.newContext({viewport:{width:v.width,height:v.height},deviceScaleFactor:1});
  const page=await context.newPage();
  await page.route('**/*',r=>r.request().url().startsWith(site+'/')?r.continue():r.abort());
  await page.addInitScript(theme=>localStorage.setItem('blog_theme',theme==='dark'?'dark':''),theme);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const response=await page.goto(url+'?v='+expected.slice(0,12),{waitUntil:'load'});
  assert.equal(response.status(),200);
  assert.equal(sha(await response.body()),expected);
  await page.waitForSelector('.reference-toggle');
  const image=page.locator('.post-body > .post-figure:first-child img');await image.evaluate(i=>i.decode());
  const metrics=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,imgWidth:document.querySelector('.post-body > .post-figure:first-child img').getBoundingClientRect().width,theme:document.body.dataset.theme,references:document.querySelectorAll('.reference-list a').length,tag:document.querySelector('#post-tags').innerText}));
  assert.equal(metrics.theme,theme);assert.ok(metrics.scrollWidth<=v.width+1&&metrics.imgWidth<=v.width);
  assert.equal(metrics.references,12);assert.equal(metrics.tag,'决策框架');
  if(theme==='light')emit(v.name+'-opening',await sharp(await page.screenshot({type:'png'})).resize({width:800,withoutEnlargement:true}).jpeg({quality:58}).toBuffer());
  const ref=page.locator('.reference-toggle');await ref.click();assert.equal(await ref.getAttribute('aria-expanded'),'true');await ref.click();assert.equal(await ref.getAttribute('aria-expanded'),'false');
  await page.evaluate(()=>window.scrollTo(0,0));const review=page.locator('.review-map-link'),dialog=page.locator('.review-map-dialog');
  await review.click();await dialog.locator('img').waitFor({state:'visible'});assert.equal(await dialog.locator('img').evaluate(i=>i.naturalWidth),1280);
  const z=dialog.locator('[data-zoom]');await z.click();assert.equal(await z.getAttribute('aria-pressed'),'true');await z.click();
  if(theme==='dark'&&v.name==='mobile')emit('mobile-review',await sharp(await page.screenshot({type:'png'})).jpeg({quality:58}).toBuffer());
  await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
  assert.ok(await review.evaluate(e=>e===document.activeElement));
  assert.equal(errors.length,0,errors.join('; '));
  console.log('B2B_LIVE_BROWSER '+JSON.stringify({viewport:v.name,theme,metrics,referenceToggle:true,reviewOpenZoomCloseFocus:true,errors}));
  await context.close();
 }
 }
});

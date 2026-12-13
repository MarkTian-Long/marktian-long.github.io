'use strict';
const test=require('node:test'), assert=require('node:assert/strict'),fs=require('fs'), path=require('path'),sharp=require('sharp');
const {runPreviewSession}=require('./blog-preview-session');
const {chromium}=require('@playwright/test');
const {createStaticServer}=require('./equivalence/servers');
const mode='candidate';
const rootDir=path.resolve(__dirname,'..');
const slugs=['ai-acceleration-outlook'];
const hashes=['06c5b68dfd221bf7b57f4c2540befc75c77dfcf1846c054b1e1d72d931785402'];
const checks={"assets/images/blog/ai-acceleration-outlook/acceleration-conditions.svg":"820f332cc112903732598c8eecaa360d36f7a711002199f3f27782b81e36cf44","assets/images/blog/ai-acceleration-outlook/opening-forecast.svg":"ef0068d212c868948e01f4e35238554765341bfc051bcbf76449d0d4f211811d","assets/images/blog/ai-acceleration-outlook/usage-spend-divergence.svg":"272455b865ced58873f7cc1c74730aac64f2f533d41e347f1a786fffbf3c98fc","assets/images/blog/ai-acceleration-outlook/lab-revenue-fit-source.webp":"42920660965c6467bf9ef3bcb2e13a3d41922a7b234ed48a5f9bf4e09eb967d8","assets/images/blog/ai-acceleration-outlook/rd-automation-source.webp":"d08b49b970f91cdd73cd1f84a138e7d5ddf886736d08b4b9af7534029feb1192","assets/images/blog/ai-acceleration-outlook/progress-2027-source.webp":"bbbebcb299c14ba8da714c042ff33ecb046d91de48fcc3e4c245d91a149f13a0","tools/blog/previews/ai-acceleration-outlook.html":"06c5b68dfd221bf7b57f4c2540befc75c77dfcf1846c054b1e1d72d931785402"};
test('Check six figures in four browser views each',{timeout:300000},async()=>{
for(const [i,slug] of slugs.entries()){
 const evidenceDir='build/blog-preview-evidence/'+slug+'-proof';
 const outputDir=mode==='candidate'?'build/candidate-site/blog-preview/'+slug:undefined;
 const r=await runPreviewSession({rootDir,sourcePath:'drafts/blog/'+slug+'.md',mode,evidenceDir,outputDir});
 assert.ok(r.automationPassed);assert.equal(r.previewSha256,hashes[i]);assert.equal(r.views.length,4);
 assert.ok(r.views.every(v=>v.references===39&&v.review&&v.errors.length===0));
 console.log('RESULTCHECK',slug,r.previewSha256,mode,r.views.map(v=>[v.theme,v.viewport,v.metrics.opening.width,v.review,v.references]));
 assert.equal(require('crypto').createHash('sha256').update(fs.readFileSync(path.join(rootDir,r.previewPath))).digest('hex'),r.previewSha256);
 const pieces=[];
 const local=outputDir?createStaticServer({rootDir:path.resolve(rootDir,outputDir),label:'preview'}):null;
 if(local) await new Promise(res=>local.listen(0,'127.0.0.1',res));
 const url=local?'http://127.0.0.1:'+local.address().port+'/'+r.previewPath:r.verifiedUrl;
 const browser=await chromium.launch({headless:true});
 try {
 const requests=await browser.newContext();
 for(const [asset,expected] of Object.entries(checks).filter(([p])=>p.includes('/'+slug+'/'))){
  const res=await requests.request.get(new URL('/'+asset,url).href);
  assert.equal(res.status(),200,asset);
  assert.equal(require('crypto').createHash('sha256').update(await res.body()).digest('hex'),expected,asset);
 }
 await requests.close();
 for(const w of [390,1280]){
 const page=await browser.newPage({viewport:{width:w,height:844}});
 if(w===1280)await page.addInitScript(()=>localStorage.setItem('blog_theme','dark'));
 await page.route('**/*',route=>new URL(route.request().url()).origin===new URL(url).origin?route.continue():route.abort());
 await page.goto(url+'?v='+r.previewSha256.slice(0,16));
 for(const figure of await page.locator('.post-figure').all()){
  const img=figure.locator('img');
  const file=(await img.getAttribute('src')).replace(/^(\.\.\/)+/,'');
  const cfg=require('../tools/blog/data/figure-layouts.json')[file];
  if(!cfg)continue;
  await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());
  const [width,height,imgWidth,captionTop,overflow]=await figure.evaluate(el=>{
    const f=el.getBoundingClientRect(),img=el.querySelector('img').getBoundingClientRect(),cap=el.querySelector('figcaption').getBoundingClientRect();
    return [f.width,f.height,img.width,cap.top-f.top,getComputedStyle(el).overflowX]
  });
  const [y,x]=cfg.inset||[0,0];
  const target=width*((y?960:720)-2*y)/(1280-2*x);
  console.log('GEOMETRY',file,w,width,height,imgWidth,captionTop,overflow);
  assert.ok(Math.abs(captionTop-8-target)<2,file+' caption misaligned');
  assert.ok(Math.abs(imgWidth-width*1280/(1280-2*x))<1,file+' width');
  if(y)assert.equal(overflow,'clip');
  else assert.ok(await figure.evaluate(el=>el.scrollWidth<=el.clientWidth+1),'figure overflow');
  const shot=await figure.screenshot();
  pieces.push(await sharp(shot).resize(410,452,{fit:'inside'}).png().toBuffer());
 }
 await page.close();
 }
 const rows=pieces.length/2;assert.equal(rows,6);
 const canvas=await sharp({create:{width:820,height:rows*460,channels:3,background:'#ffffff'}}).composite(pieces.map((input,k)=>({input,left:410*Math.floor(k/rows),top:k%rows*460}))).jpeg({quality:74}).toBuffer();
 const split=canvas.toString('base64').match(/.{1,1800}/g);
 split.forEach((v,k)=>console.log('BLOGSHOT'+i+'_'+k+'_'+split.length+'_'+v+'|'));
 }finally{await browser.close();if(local)local.close();}
}
});

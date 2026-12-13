'use strict';
const test=require('node:test'), assert=require('node:assert/strict'),fs=require('fs'), path=require('path'),sharp=require('sharp');
const {runPreviewSession}=require('./blog-preview-session');
const {chromium}=require('@playwright/test');
const {createStaticServer}=require('./equivalence/servers');
const mode='online';
const rootDir=path.resolve(__dirname,'..');
const slugs=["b2b-new-product-advantage","ai-acceleration-outlook"];
const hashes=["205635ab96622f555d9fc4fb946fbd6358db76a19d02b42b3971bbc9b658bc1b","ec1ac0a2ee3f3a611b57c019bd0520d789db4de1069023be3eef17ad3fb93b82"];
const checks={"assets/images/blog/b2b-new-product-advantage/cognitive-recall.webp":"f6d03492e539658cc07db376de1167fc98f0556fd1cc6e8a0a5edfd249869993","assets/images/blog/ai-acceleration-outlook/knowledge-review.webp":"dbcc383f9990ea3a07d9270f5c9c23130de34bdea26873f70906031464d30af5","assets/images/blog/b2b-new-product-advantage/purchase-boundary.webp":"aa447a70ab350ca4eaf7f4f1cd1fd57bf9e2c5e8e2bf871e72eaf443f1e08bbf","assets/images/blog/ai-acceleration-outlook/supply-opening.webp":"4f3f8e475489bc3c549226ade1d3e51df65ac5e536ee9d9d0c8b3229cf872ca3","assets/images/blog/b2b-new-product-advantage/buyer-access.webp":"4ab1f3ef4a2e81cb792ab50dde4bf2ef696c942c300653dcad78bdfc19d88bdf","assets/images/blog/b2b-new-product-advantage/evidence-pair.webp":"2641b3111cc48f00a1c210c44c49a17cb42d9844e864d8f3ebdafa557d23669a","assets/images/blog/ai-acceleration-outlook/rd-feedback-loops.webp":"dd27a949a82ee3e0e52a8e215f4e4759435f5c173ca67519cf175e4d2e9001fd","assets/images/blog/ai-acceleration-outlook/parallel-work.webp":"18fc8ba0256623a2745f88460c52cc018d75eed91dedee734973ea881b596f50","assets/images/blog/ai-acceleration-outlook/inspection-value.webp":"ab89a893bc81be745696a8eabfe899b1119312debeb51dedb671196b1c31cc6e"};
test('Check two authorized article previews in four browser views each',{timeout:300000},async()=>{
for(const [i,slug] of slugs.entries()){
 const evidenceDir='build/blog-preview-evidence/'+slug+'-proof';
 const outputDir=mode==='candidate'?'build/candidate-site/blog-preview/'+slug:undefined;
 const r=await runPreviewSession({rootDir,sourcePath:'drafts/blog/'+slug+'.md',mode,evidenceDir,outputDir});
 assert.ok(r.automationPassed);assert.equal(r.previewSha256,hashes[i]);assert.equal(r.views.length,4);
 assert.ok(r.views.every(v=>v.references===[12,39][i]&&v.review&&v.errors.length===0));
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
  if(!/parallel-work|buyer-access|evidence-pair|inspection-value|rd-feedback-loops|supply-opening|purchase-boundary/.test(await img.getAttribute('src')))continue;
  await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());
  assert.ok(await figure.evaluate(el=>el.scrollWidth<=el.clientWidth+1),'figure overflow');
  const shot=await figure.screenshot();
  pieces.push(await sharp(shot).resize(330,365,{fit:'inside'}).png().toBuffer());
 }
 await page.locator('.review-map-link').click();
 const dialog=page.locator('.review-map-dialog');await dialog.locator('img').evaluate(el=>el.decode());
 pieces.push(await sharp(await dialog.locator('img').screenshot()).resize(330,310,{fit:'inside'}).png().toBuffer());
 await page.close();
 }
 const rows=pieces.length/2;assert.equal(rows,i?5:4);
 const canvas=await sharp({create:{width:660,height:rows*370,channels:3,background:'#ffffff'}}).composite(pieces.map((input,k)=>({input,left:330*Math.floor(k/rows),top:k%rows*370}))).jpeg({quality:65}).toBuffer();
 const split=canvas.toString('base64').match(/.{1,1800}/g);
 split.forEach((v,k)=>console.log('BLOGSHOT'+i+'_'+k+'_'+split.length+'_'+v+'|'));
 }finally{await browser.close();if(local)local.close();}
}
});

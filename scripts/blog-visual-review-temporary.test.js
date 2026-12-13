'use strict';
const test=require('node:test'), assert=require('node:assert/strict'),fs=require('fs'), path=require('path'),sharp=require('sharp');
const {runPreviewSession}=require('./blog-preview-session');
const {chromium}=require('@playwright/test');
const {createStaticServer}=require('./equivalence/servers');
const mode='online';
const rootDir=path.resolve(__dirname,'..');
const slugs=["b2b-new-product-advantage","ai-acceleration-outlook"];
const hashes=["066e48068a3e0afac07923b1b62095c90d56a78546dbb498890f3b6e657bccfb","91dad9dff320bdcf2ae58ac7ae33574bcb1b916f728b42132c222101ff364b48"];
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
 for(const w of [390,1280]){
 const page=await browser.newPage({viewport:{width:w,height:844}});
 if(w===1280)await page.addInitScript(()=>localStorage.setItem('blog_theme','dark'));
 await page.route('**/*',route=>new URL(route.request().url()).origin===new URL(url).origin?route.continue():route.abort());
 await page.goto(url+'?v='+r.previewSha256.slice(0,16));
 for(const figure of await page.locator('.post-figure').all()){
  const img=figure.locator('img');
  if(!/parallel-work|buyer-access|evidence-pair|knowledge-review/.test(await img.getAttribute('src')))continue;
  await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());
  if(w===390&&(await img.getAttribute('src')).endsWith('.svg')){
   assert.ok(await figure.evaluate(el=>{el.scrollLeft=el.scrollWidth;const ok=el.scrollLeft>0&&el.scrollLeft+el.clientWidth>=el.scrollWidth-1;el.scrollLeft=0;return ok}),'detail SVG must scroll to the right edge inside the figure');
  }else assert.ok(await figure.evaluate(el=>el.scrollWidth<=el.clientWidth+1),'figure overflow');
  if(w===390&&(await img.getAttribute('src')).endsWith('.svg'))await figure.evaluate(el=>el.scrollLeft=el.scrollWidth);
  const shot=await figure.screenshot();
  pieces.push(await sharp(shot).resize(330,530,{fit:'inside'}).png().toBuffer());
 }
 await page.locator('.review-map-link').click();
 const dialog=page.locator('.review-map-dialog');await dialog.locator('img').evaluate(el=>el.decode());
 pieces.push(await sharp(await dialog.screenshot()).resize(330,540,{fit:'inside'}).png().toBuffer());
 await page.close();
 }
 const canvas=await sharp({create:{width:660,height:1650,channels:3,background:'#ffffff'}}).composite(pieces.map((input,k)=>({input,left:330*Math.floor(k/3),top:k%3*550}))).jpeg({quality:65}).toBuffer();
 const split=canvas.toString('base64').match(/.{1,1800}/g);
 split.forEach((v,k)=>console.log('BLOGSHOT'+i+'_'+k+'_'+split.length+'_'+v+'|'));
 }finally{await browser.close();if(local)local.close();}
}
});

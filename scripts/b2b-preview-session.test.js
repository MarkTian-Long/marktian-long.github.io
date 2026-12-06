'use strict';
// Temporary isolated preview verification, never merged into main.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const {chromium} = require('@playwright/test');
const sharp = require('sharp');
const cheerio = require('cheerio');
const {buildPreview} = require('../tools/blog/build-preview');
const root = path.resolve(__dirname,'..');
const slug = 'b2b-new-product-advantage';
const source = 'drafts/blog/'+slug+'.md';
const out = 'build/candidate-site/blog-preview/'+slug;
const pagePath = 'tools/blog/previews/'+slug+'.html';
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const emit = (key, bytes) => {
  const encoded = Buffer.from(bytes).toString('base64');
  const chunks = encoded.match(/.{1,2000}/g) || [];
  chunks.forEach((c,i)=>console.log('B2B_PAYLOAD|'+key+'|'+i+'|'+chunks.length+'|'+c));
};
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg'};
async function shot(page,label) {
  const bytes = await page.screenshot({type:'png',animations:'disabled'});
  const jpg=await sharp(bytes).resize({width:800,withoutEnlargement:true}).jpeg({quality:58}).toBuffer();
  emit(label,jpg);
}
test('Actual draft: exact isolated preview plus desktop/mobile light/dark QA', {timeout:120000}, async(t)=>{
  const check=await buildPreview({rootDir:root,mode:'check',sourcePath:source});
  const report=await buildPreview({rootDir:root,mode:'write',sourcePath:source,outputDir:out});
  assert.equal(check.previewSha256,report.previewSha256);
  const site=path.join(root,out), bytes=fs.readFileSync(path.join(site,pagePath));
  assert.equal(hash(bytes),report.previewSha256);
  const $=cheerio.load(bytes.toString('utf8'));
  assert.match($('meta[name=robots]').attr('content'),/noindex/i);
  assert.equal($('.post-body').children().first().get(0).tagName,'figure');
  assert.equal($('.post-body figure img').length,1);
  assert.equal($('#post-tags .tag').text(),'决策框架');
  assert.equal($('.top-bar .review-map-link').length,1);
  assert.equal($('script[src="../article-runtime.js"]').length,1);
  assert.deepEqual(fs.readFileSync(path.join(site,'tools/blog/data/posts-meta.json')),fs.readFileSync(path.join(root,'tools/blog/data/posts-meta.json')));
  assert.ok(!fs.existsSync(path.join(site,'drafts')));
  assert.ok(!fs.existsSync(path.join(site,'tools/blog/posts/'+slug+'.html')));
  assert.ok(!JSON.parse(fs.readFileSync(path.join(site,'tools/blog/data/posts-meta.json'),'utf8')).posts.some(p=>p.slug===slug));
  console.log('B2B_BUILD_EVIDENCE '+JSON.stringify({sourceSha256:report.sourceSha256,previewSha256:report.previewSha256,images:report.images,visuals:report.metadata.visuals,files:report.files.length,htmlBytes:bytes.length,sourceShaGit:crypto.createHash('sha1').update('blob '+fs.statSync(path.join(root,source)).size+'\0').update(fs.readFileSync(path.join(root,source))).digest('hex')}));
  emit('HTML',bytes);
  const server=http.createServer((req,res)=>{
    try{const p=path.resolve(site,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
      if(!p.startsWith(site+path.sep)||!fs.statSync(p).isFile()){res.writeHead(404);res.end();return;}
      res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(res);
    }catch(e){res.writeHead(404);res.end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+'/'+pagePath;
  const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  t.after(async()=>{await browser.close();await new Promise(resolve=>server.close(resolve));});
  for(const v of [{name:'desktop',width:1280,height:900},{name:'mobile',width:390,height:844}]){
    for(const theme of ['light','dark']){
      const context=await browser.newContext({viewport:{width:v.width,height:v.height},deviceScaleFactor:1});
      const page=await context.newPage();
      await page.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:')?r.continue():r.abort());
      await page.addInitScript(theme=>localStorage.setItem('blog_theme',theme==='dark'?'dark':''),theme);
      const errs=[];page.on('pageerror',e=>errs.push(e.message));
      await page.goto(url,{waitUntil:'load'});
      await page.waitForSelector('.reference-toggle');
      await page.waitForSelector('.review-map-dialog',{state:'attached'});
      await page.locator('.post-body figure img').evaluate(img=>img.decode());
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('body').getAttribute('data-theme'),theme);
      const metrics=await page.evaluate(()=>{
        const img=document.querySelector('.post-body figure img'), b=img.getBoundingClientRect(), f=img.closest('figure').getBoundingClientRect();
        const tables=[...document.querySelectorAll('.post-body table')].map(t=>({width:t.clientWidth,wrapper:t.parentElement.clientWidth,scroll:t.parentElement.scrollWidth}));
        return {viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,imgNatural:[img.naturalWidth,img.naturalHeight],imgBox:[b.width,b.height],figureBox:[f.width,f.height],tables,refCount:document.querySelectorAll('.reference-list a').length,tag:document.querySelector('#post-tags').innerText};
      });
      console.log('B2B_LAYOUT '+JSON.stringify({viewport:v.name,theme,metrics}));
      await shot(page,v.name+'-'+theme+'-opening');
      assert.equal(metrics.imgNatural[0],1280);
      assert.ok(metrics.imgBox[0]<=v.width);
      assert.ok(metrics.scrollWidth<=v.width+1,'page horizontal overflow');
      assert.equal(metrics.refCount,12);
      assert.equal(errs.length,0,errs.join('; '));
      const reference=page.locator('.reference-toggle');
      assert.equal(await reference.getAttribute('aria-expanded'),'false');
      await reference.scrollIntoViewIfNeeded();await reference.focus();await page.keyboard.press('Enter');
      assert.equal(await reference.getAttribute('aria-expanded'),'true');
      if(theme==='light')await shot(page,v.name+'-references');
      await reference.click();
      assert.equal(await reference.getAttribute('aria-expanded'),'false');
      const heading=await reference.evaluate(b=>b.closest('h2').id);
      await page.evaluate(id=>{location.hash=id},heading);
      await page.waitForFunction(()=>document.querySelector('.reference-toggle').getAttribute('aria-expanded')==='true');
      await page.evaluate(()=>window.scrollTo(0,0));
      const review=page.locator('.review-map-link'), dialog=page.locator('.review-map-dialog');
      assert.equal(await dialog.locator('img').getAttribute('src'),null);
      await review.click();
      await dialog.waitFor({state:'visible'});
      await dialog.locator('img').waitFor({state:'visible'});
      assert.ok(await dialog.locator('img').evaluate(i=>i.naturalWidth===1280));
      assert.ok((await dialog.locator('[data-original]').getAttribute('href')).endsWith('/assets/images/blog/'+slug+'/purchase-boundary.svg'));
      if(theme==='dark')await shot(page,v.name+'-review');
      const zoom=dialog.locator('[data-zoom]');
      await zoom.click();assert.equal(await zoom.getAttribute('aria-pressed'),'true');
      await zoom.click();assert.equal(await zoom.getAttribute('aria-pressed'),'false');
      await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
      assert.ok(await review.evaluate(x=>x===document.activeElement));
      console.log('B2B_BROWSER_EVIDENCE '+JSON.stringify({viewport:v.name,theme,metrics,referenceToggle:true,referenceHash:true,reviewOpenZoomCloseFocus:true,errors:errs}));
      await context.close();
    }
  }
});

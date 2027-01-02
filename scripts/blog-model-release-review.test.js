'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),test=require('node:test'),cp=require('node:child_process'),z=require('node:zlib'),crypto=require('node:crypto');
const {chromium}=require('@playwright/test'),sharp=require('sharp');
const {createStaticServer}=require('./equivalence/servers');
const APPROVED='ce9ed0f07a78436e1172a536b124a204270c14ce', slugs=['ai-model-program-division'];
const root=path.resolve(__dirname,'..'),site='https://marktian-long.github.io';
const online=false;
const env={...process.env};delete env.NODE_TEST_CONTEXT;
function run(cwd,cmd,args){
 const result=cp.spawnSync(cmd,args,{cwd,encoding:'utf8',maxBuffer:32*1024*1024,env});
 const out=(result.stdout||'')+'\n'+(result.stderr||'');
 if(result.status!==0){console.log('MLFAIL',cmd,args, out.split('\n').filter(x=>/error|fail|not ok|✖|exception/i.test(x)).slice(-25).join('\n').slice(-2800),out.slice(-2400));throw Error(String(result.error||cmd+' '+args.join(' ')))}
 return result.stdout.trim();
}
function emit(name,b){const arr=b.toString('base64').match(/.{1,1600}/g);arr.forEach((v,i)=>console.log('MLDATA_'+name+'_'+i+'_'+arr.length+'_'+v+'|'))}
async function prepare(){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'blog-candidate-'));
 const git=(...args)=>run(tmp,'git',args);
 git('init','-q');
 const local=cp.spawnSync('git',['cat-file','-e',APPROVED+'^{commit}'],{cwd:root}).status===0;
 git('fetch','--no-tags','--depth=1',local?root:'https://github.com/MarkTian-Long/marktian-long.github.io.git',APPROVED);
 git('checkout','--detach','-q',APPROVED);
 fs.cpSync(path.join(root,'scripts/node_modules'),path.join(tmp,'scripts/node_modules'),{recursive:true,verbatimSymlinks:true});
 console.log('MLBASE',git('rev-parse','HEAD'),git('status','--short','--branch'));

 const slug=slugs[0],src='drafts/blog/'+slug+'.md';
 assert.equal(git('rev-parse','HEAD'),APPROVED);
 git('diff','--name-only');git('diff','--cached','--name-only');
 const preview=await require(path.join(tmp,'scripts/blog-preview-session.js')).runPreviewSession({rootDir:tmp,mode:'candidate',sourcePath:src,outputDir:'build/candidate-site/blog-preview/model-check',evidenceDir:'build/blog-preview-evidence/model-check',emitApproved:false});
 assert.equal(preview.sourceSha256,'ffe1b1015a3ef5dc8325bb91c71932a8321f55531b869bba1a5fb179f9eeefbe');
 assert.equal(preview.previewSha256,'ace54a2fa34d5df1b543b06e361cf34b582710612f4f50823c948c65bbd60582');
 assert.equal(digest(fs.readFileSync(path.join(tmp,preview.previewPath))),preview.previewSha256);
 assert.ok(preview.automationPassed && preview.views.length===4);
 console.log('MLPREVIEW',preview.sourceSha256,preview.previewSha256,preview.reviewSync.relations,preview.images.length);
 const args=['tools/blog/publish.js','--slug',slug,'--approved-ref',APPROVED,'--date','2027.01','--prepare'];
 run(tmp,process.execPath,[...args,'--dry-run']);
 const report=run(tmp,process.execPath,args);
 console.log('MLREPORT',report.slice(-760));
 const manifest='scripts/public-dist-manifest.js';
 const paths=[src,'docs/blog/'+slug+'.md','tools/blog/posts/'+slug+'.html','tools/blog/previews/'+slug+'.html','tools/blog/data/posts-meta.json','sitemap.xml','feed.xml','llms.txt',manifest];
 git('add','-A','--',...paths);
 git('diff','--cached','--check');
 console.log('MLSTAT',git('diff','--cached','--stat'));
 assert.equal(git('diff','--name-only'),'');
 const files=git('diff','--cached','--no-renames','--name-only').split('\n');
 const pack={};
 for(const name of files){
  assert.ok(paths.includes(name),name);
  const file=path.join(tmp,name);
  pack[name]=fs.existsSync(file)?fs.readFileSync(file,'utf8'):null;
 }
 assert.equal(pack[src],null);
 assert.equal(pack['docs/blog/'+slug+'.md'],fs.readFileSync(path.join(root,src),'utf8'));
 const data=z.gzipSync(JSON.stringify(pack));console.log('MLPACK',data.length,digest(data));
 emit('ARTIFACTS',data);
 return {tmp,folder:path.join(tmp,'build/public-dist-'+slug)};
}
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
test('Verify authorized release for model/program article in isolated browser sessions',{timeout:550000},async()=>{
 const {tmp,folder}=online?{tmp:root,folder:root}:await prepare();
 const server=online?null:createStaticServer({rootDir:folder,label:'article-check'});
 if(server)await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const origin=online?site:'http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({headless:true});
 try{
 const page=await browser.newPage({viewport:{width:1280,height:900}});page.setDefaultTimeout(8000);
 await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const get=async p=>{
   const res=await page.request.get(origin+'/'+p+'?v='+APPROVED.slice(0,12));
   assert.equal(res.status(),200,p);const bytes=await res.body();
   assert.equal(digest(bytes),digest(fs.readFileSync(path.join(tmp,p))),p);
   return bytes.toString('utf8');
 };
 const meta=JSON.parse(await get('tools/blog/data/posts-meta.json')).posts;
 assert.ok(meta.some(p=>p.slug===slugs[0]));
 const rss=await get('feed.xml'),map=await get('sitemap.xml');
 await get('llms.txt');assert.deepEqual(Array.from(rss.matchAll(/<item>\s*<title>[^<]+<\/title>\s*<link>([^<]+)<\/link>/g),m=>m[1]),meta.slice(0,20).map(p=>site+'/tools/blog/'+p.url));console.log('MLRSS',meta.findIndex(p=>p.slug===slugs[0])+1);
 const archive=origin+'/tools/blog/index.html';
 await page.goto(archive);
 const pieces=[],maps=[];
 for(const [i,slug] of slugs.entries()){
   const p=meta.find(it=>it.slug===slug),url=origin+'/tools/blog/'+p.url;
   assert.equal(p.date,'2027.01');assert.ok(map.includes('/tools/blog/'+p.url));assert.ok(rss.includes('/tools/blog/'+p.url));
   const link=page.locator('#archiveRoot .post-title[href="'+p.url+'"]');
   await link.waitFor({state:'visible'});assert.equal((await link.innerText()).trim(),p.title);
   assert.equal((await link.locator('xpath=ancestor::div[contains(@class,"year-group")]/div[@class="year-label"]').innerText()).trim(),'2027 · 01');
   assert.equal((await link.locator('xpath=ancestor::article').locator('.post-category').innerText()).trim(),p.category);
   const [popup]=await Promise.all([page.waitForEvent('popup'),link.click()]);
   await popup.waitForLoadState('domcontentloaded');assert.equal(popup.url(),url);
   assert.equal((await popup.locator('h1.post-title').innerText()).trim(),p.title);await popup.close();
   console.log('MLARCHIVE',slug,p.date,p.category,p.title);
 }
 pieces.push(await sharp(await page.locator('#archiveRoot .year-group').first().screenshot()).resize({width:400,height:290,fit:'inside'}).png().toBuffer());
 for(const slug of slugs){
   const p=meta.find(it=>it.slug===slug);
   await page.locator('#searchInput').fill(p.title);
   await page.waitForFunction(s=>document.querySelectorAll('#archiveRoot .post-row').length===1&&document.querySelector('#archiveRoot .post-title').textContent===s,p.title);
   console.log('MLSEARCH',slug);
   await page.goto(archive);
 }
 for(const [i,slug] of slugs.entries()){
   const p=meta.find(it=>it.slug===slug),url=origin+'/tools/blog/'+p.url;
   const body=await get('tools/blog/'+p.url);
   assert.ok(body.includes('application/ld+json')&&!body.includes('unpublished-preview'));
   const before=await get('tools/blog/previews/'+slug+'.html');assert.ok(before.includes('noindex,follow'));
   await page.goto(origin+'/tools/blog/previews/'+slug+'.html#test');await page.waitForURL(url+'#test');
   for(const entry of [...p.visuals.inline,p.visuals.review])await get(entry.src);
   for(const width of [1280,390])for(const theme of ['light','dark']){
    const v=await browser.newPage({viewport:{width,height:850},isMobile:width===390});v.setDefaultTimeout(13000);
    await v.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
    await v.addInitScript(t=>localStorage.setItem('blog_theme',t==='dark'?'dark':''),theme);
    const errors=[];v.on('pageerror',e=>errors.push(e.message));
    const res=await v.goto(url);assert.equal(res.status(),200);assert.equal(digest(await res.body()),digest(Buffer.from(body)));
    await v.locator('.post-reading-meta').waitFor({state:'visible'});
    assert.equal(await v.locator('body').getAttribute('data-theme'),theme);
    assert.equal((await v.locator('h1.post-title').innerText()).trim(),p.title);
    assert.equal(await v.locator('link[rel=canonical]').getAttribute('href'),site+'/tools/blog/'+p.url);
    assert.ok(await v.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&Array.from(document.querySelectorAll('.toc-list a[href^="#"]')).every(a=>document.getElementById(decodeURIComponent(a.hash.slice(1))))));
    if(width===1280&&theme==='light'||width===390&&theme==='dark'){
     pieces.push(await sharp(await v.screenshot()).resize({width:400,height:430,fit:'inside'}).png().toBuffer());
    }
    const imgs=v.locator('.post-body .post-figure img');assert.equal(await imgs.count(),p.visuals.inline.length);
    for(const [ix,it] of p.visuals.inline.entries()){
     const im=imgs.nth(ix);await im.scrollIntoViewIfNeeded();
     assert.deepEqual(await im.evaluate(async el=>{await el.decode();return [el.naturalWidth,el.naturalHeight,el.alt]}),[it.width,it.height,it.alt]);
    }
    const conclusion=v.locator('.post-body p strong').last();
    assert.equal(await v.locator('.post-body p strong').count(),8);
    assert.ok((await conclusion.innerText()).includes(p.share_quote));
    assert.ok(await conclusion.evaluate(el=>parseInt(getComputedStyle(el).fontWeight)>=600));
    assert.equal(await v.locator('.post-body table tbody tr').count(),3);
    assert.equal((await v.locator('.post-summary').innerText()).trim(),p.summary);
    await conclusion.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    if(width===390&&theme==='light')emit('END',await sharp(await v.screenshot({animations:'disabled'})).jpeg({quality:80}).toBuffer());
    if(width===1280&&theme==='light')emit('WIDE',await sharp(await v.screenshot({animations:'disabled'})).resize(900).jpeg({quality:78}).toBuffer());
    await v.locator('.reference-toggle').click();assert.equal(await v.locator('.reference-list a').count(),12);
    await v.evaluate(()=>window.scrollTo(0,0));await v.locator('.review-map-link').click();
    const diag=v.locator('.review-map-dialog');await diag.locator('img').evaluate(e=>e.decode());if(theme==='light'&&width===1280){
      const mapImg=diag.locator('img');
      assert.deepEqual(await mapImg.evaluate(e=>[e.naturalWidth,e.naturalHeight]),[p.visuals.review.width,p.visuals.review.height]);
      maps.push(await sharp(await mapImg.screenshot()).resize({width:660,height:550,fit:'inside'}).png().toBuffer());
     }
     await diag.locator('[data-zoom]').click();await v.keyboard.press('Escape');await diag.waitFor({state:'hidden'});
    assert.equal(errors.length,0);
    if(width===390&&theme==='light'){
      await v.route('**/'+p.visuals.inline[0].src,r=>r.abort());await v.reload();
      const im=imgs.first();await im.waitFor({state:'attached'});assert.equal(await im.getAttribute('alt'),p.visuals.inline[0].alt);
      assert.ok(await im.evaluate(e=>e.complete&&e.naturalWidth===0&&document.documentElement.scrollWidth<=innerWidth+1));
      pieces.push(await sharp(await im.locator('..').screenshot()).resize({width:400,height:410,fit:'inside'}).png().toBuffer());
    }
    console.log('MLBROWSER',slug,width,theme,'pass');await v.close();
   }
 }
 emit('MAPS',await sharp({create:{width:660,height:550,channels:3,background:'#ffffff'}}).composite(maps.map((input,k)=>({input,left:k*660,top:0}))).jpeg({quality:82}).toBuffer());
 emit('SHOTS',await sharp({create:{width:1200,height:726,channels:3,background:'#ffffff'}}).composite(pieces.map((input,k)=>({input,left:k===0?0:((k-1)%3)*400,top:k===0?0:296+Math.floor((k-1)/3)*430}))).jpeg({quality:78}).toBuffer());
 }finally{await browser.close();if(server)server.close()}
});

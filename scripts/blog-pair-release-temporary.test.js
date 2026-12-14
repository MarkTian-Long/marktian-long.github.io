'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),test=require('node:test'),cp=require('node:child_process'),z=require('node:zlib'),crypto=require('node:crypto');
const {chromium}=require('@playwright/test'),sharp=require('sharp');
const {createStaticServer}=require('./equivalence/servers');
const APPROVED='ef8014880b7d93c3d09825a32ec39fd14e0f9bfc', slugs=["b2b-new-product-advantage","ai-acceleration-outlook"];
const root=path.resolve(__dirname,'..'),site='https://marktian-long.github.io';
const online=false;
const env={...process.env};delete env.NODE_TEST_CONTEXT;
function run(cwd,cmd,args){
 const result=cp.spawnSync(cmd,args,{cwd,encoding:'utf8',maxBuffer:32*1024*1024,env});
 const out=(result.stdout||'')+'\n'+(result.stderr||'');
 if(result.status!==0){console.log('PAIRFAIL',cmd,args, out.split('\n').filter(x=>/error|fail|not ok|✖|exception/i.test(x)).slice(-25).join('\n').slice(-2800),out.slice(-2400));throw Error(String(result.error||cmd+' '+args.join(' ')))}
 return result.stdout.trim();
}
function emit(name,b){const arr=b.toString('base64').match(/.{1,1600}/g);arr.forEach((v,i)=>console.log('PAIRDATA_'+name+'_'+i+'_'+arr.length+'_'+v+'|'))}
function prepare(){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'blog-candidate-'));
 const git=(...args)=>run(tmp,'git',args);
 git('init','-q');
 const local=cp.spawnSync('git',['cat-file','-e',APPROVED+'^{commit}'],{cwd:root}).status===0;
 git('fetch','--no-tags','--depth=1',local?root:'https://github.com/MarkTian-Long/marktian-long.github.io.git',APPROVED);
 git('checkout','--detach','-q',APPROVED);
 fs.cpSync(path.join(root,'scripts/node_modules'),path.join(tmp,'scripts/node_modules'),{recursive:true,verbatimSymlinks:true});
 console.log('PAIRBASE',git('rev-parse','HEAD'),git('status','--short','--branch'));
 for(const slug of slugs){
   const args=['tools/blog/publish.js','--slug',slug,'--approved-ref',APPROVED,'--prepare','--date','2026.12'];
   run(tmp,process.execPath,[...args,'--dry-run']);
   const prep=cp.spawnSync(process.execPath,args,{cwd:tmp,env,encoding:'utf8',maxBuffer:32*1024*1024});
   let report=prep.stdout+'\n'+prep.stderr;
   if(prep.status!==0){
     assert.ok(report.includes('未分类或未暂存的新文件: docs/blog/'+slug+'.md')&&report.includes('未分类或未暂存的新文件: tools/blog/posts/'+slug+'.html')&&report.includes('Repository policy check failed: 2 error(s).'),report.slice(-1200));
     git('add','--','docs/blog/'+slug+'.md','tools/blog/posts/'+slug+'.html');
     run(tmp,process.execPath,['scripts/check-blog-release-equivalence.js','--approved-ref',APPROVED,'--slug',slug]);
     run(tmp,process.execPath,['scripts/check-blog-release.js','--release']);
     const out='build/public-dist-'+slug;
     run(tmp,process.execPath,['scripts/build-public-dist.js','--out',out]);
     report=run(tmp,process.execPath,['scripts/check-public-dist.js','--out',out]);
   }
   console.log('PAIRRELEASE',slug,report.slice(-700));
   git('add','-A','--','drafts/blog/'+slug+'.md','docs/blog/'+slug+'.md','tools/blog/posts/'+slug+'.html','tools/blog/previews/'+slug+'.html','tools/blog/data/posts-meta.json','sitemap.xml','feed.xml','llms.txt');
   git('diff','--cached','--check');
   console.log('PAIRSTAT',git('diff','--cached','--stat'));
   git('-c','user.name=Local release check','-c','user.email=local@invalid.example','commit','-qm','Test '+slug+' in isolated checkout');
   assert.equal(git('status','--porcelain'),'');
 }
 const manifest='scripts/public-dist-manifest.js', mf=path.join(tmp,manifest);
 const original=fs.readFileSync(mf,'utf8');
 const updated=original.split('\n').filter(l=>!slugs.some(s=>l.includes('assets/images/blog/'+s+'/'))).join('\n');
 assert.equal(original.split('\n').length-updated.split('\n').length,15);
 fs.writeFileSync(mf,updated);
 const registry=require(mf),published=registry.listBlogImages(tmp);
 const before=original.split('\n').filter(l=>slugs.some(s=>l.includes('assets/images/blog/'+s+'/'))).map(x=>x.split("'")[1]);
 for(const asset of before)assert.ok(published.includes(asset),asset);
 run(tmp,process.execPath,['scripts/build-public-dist.js','--out','build/public-dist-pair']);
 run(tmp,process.execPath,['scripts/check-public-dist.js','--out','build/public-dist-pair']);
 git('add',manifest);git('diff','--cached','--check');
 const files=git('diff','--no-renames','--name-only',APPROVED).split('\n');
 const pack={};
 for(const name of files){
  assert.ok(slugs.some(s=>['drafts/blog/'+s+'.md','docs/blog/'+s+'.md','tools/blog/posts/'+s+'.html','tools/blog/previews/'+s+'.html'].includes(name))||['tools/blog/data/posts-meta.json','feed.xml','sitemap.xml','llms.txt',manifest].includes(name),name);
  const file=path.join(tmp,name);
  pack[name]=fs.existsSync(file)?fs.readFileSync(file,'utf8'):null;
 }
 for(const slug of slugs){
  assert.equal(pack['drafts/blog/'+slug+'.md'],null);
  assert.equal(pack['docs/blog/'+slug+'.md'],fs.readFileSync(path.join(root,'drafts/blog/'+slug+'.md'),'utf8'));
 }
 emit('ARTIFACTS',z.gzipSync(JSON.stringify(pack)));
 return {tmp,folder:path.join(tmp,'build/public-dist-pair')}
}
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
test('Verify both authorized releases in isolated browser sessions',{timeout:550000},async()=>{
 const {tmp,folder}=online?{tmp:root,folder:root}:prepare();
 const server=online?null:createStaticServer({rootDir:folder,label:'pair'});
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
 assert.deepEqual(meta.slice(0,2).map(p=>p.slug),slugs.slice().reverse());
 const rss=await get('feed.xml'),map=await get('sitemap.xml');
 assert.ok(rss.indexOf(slugs[1])<rss.indexOf(slugs[0]));
 const archive=origin+'/tools/blog/index.html';
 await page.goto(archive);
 const pieces=[];
 for(const [i,slug] of slugs.entries()){
   const p=meta.find(it=>it.slug===slug),url=origin+'/tools/blog/'+p.url;
   assert.equal(p.date,'2026.12');assert.ok(map.includes('/tools/blog/'+p.url));assert.ok(rss.includes('/tools/blog/'+p.url));
   const link=page.locator('#archiveRoot .post-title[href="'+p.url+'"]');
   await link.waitFor({state:'visible'});assert.equal((await link.innerText()).trim(),p.title);
   assert.equal((await link.locator('xpath=ancestor::div[contains(@class,"year-group")]/div[@class="year-label"]').innerText()).trim(),'2026 · 12');
   assert.equal((await link.locator('xpath=ancestor::article').locator('.post-category').innerText()).trim(),p.category);
   console.log('PAIRARCHIVE',slug,p.date,p.category,p.title);
 }
 pieces.push(await sharp(await page.locator('#archiveRoot .year-group').first().screenshot()).resize({width:400,height:290,fit:'inside'}).png().toBuffer());
 for(const slug of slugs){
   const p=meta.find(it=>it.slug===slug);
   await page.locator('#searchInput').fill(p.title);
   await page.waitForFunction(s=>document.querySelectorAll('#archiveRoot .post-row').length===1&&document.querySelector('#archiveRoot .post-title').textContent===s,p.title);
   console.log('PAIRSEARCH',slug);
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
    await v.locator('.reference-toggle').click();assert.equal(await v.locator('.reference-list a').count(),[12,39][i]);
    await v.evaluate(()=>window.scrollTo(0,0));await v.locator('.review-map-link').click();
    const diag=v.locator('.review-map-dialog');await diag.locator('img').evaluate(e=>e.decode());await diag.locator('[data-zoom]').click();await v.keyboard.press('Escape');await diag.waitFor({state:'hidden'});
    assert.equal(errors.length,0);
    if(width===390&&theme==='light'){
      await v.route('**/'+p.visuals.inline[0].src,r=>r.abort());await v.reload();
      const im=imgs.first();await im.waitFor({state:'attached'});assert.equal(await im.getAttribute('alt'),p.visuals.inline[0].alt);
      assert.ok(await im.evaluate(e=>e.complete&&e.naturalWidth===0&&document.documentElement.scrollWidth<=innerWidth+1));
      pieces.push(await sharp(await im.locator('..').screenshot()).resize({width:400,height:410,fit:'inside'}).png().toBuffer());
    }
    console.log('PAIRBROWSER',slug,width,theme,'pass');await v.close();
   }
 }
 emit('SHOTS',await sharp({create:{width:1200,height:1160,channels:3,background:'#ffffff'}}).composite(pieces.map((input,k)=>({input,left:k===0?0:((k-1)%3)*400,top:k===0?0:296+Math.floor((k-1)/3)*430}))).jpeg({quality:78}).toBuffer());
 }finally{await browser.close();if(server)server.close()}
});

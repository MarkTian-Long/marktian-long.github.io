'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),test=require('node:test'),cp=require('node:child_process'),z=require('node:zlib'),crypto=require('node:crypto');
const {chromium}=require('@playwright/test'),sharp=require('sharp');
const {createStaticServer}=require('./equivalence/servers');
const APPROVED='a3f94c88cfe3bd94a0705e6a45264a2d63c015ce', slugs=['ai-model-program-division'];
const root=path.resolve(__dirname,'..'),site='https://marktian-long.github.io';
const online=true;
const env={...process.env};delete env.NODE_TEST_CONTEXT;
function run(cwd,cmd,args){
 const result=cp.spawnSync(cmd,args,{cwd,encoding:'utf8',maxBuffer:32*1024*1024,env});
 const out=(result.stdout||'')+'\n'+(result.stderr||'');
 if(result.status!==0){console.log('MLFAIL',cmd,args, out.split('\n').filter(x=>/error|fail|not ok|✖|exception/i.test(x)).slice(-25).join('\n').slice(-2800),out.slice(-2400));throw Error(String(result.error||cmd+' '+args.join(' ')))}
 return result.stdout.trim();
}
function emit(name,b){const arr=b.toString('base64').match(/.{1,1600}/g);arr.forEach((v,i)=>console.log('MLDATA_'+name+'_'+i+'_'+arr.length+'_'+v+'|'))}
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
test('Verify authorized release for model/program article in isolated browser sessions',{timeout:550000},async()=>{
 const tmp=root,folder=root;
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
 const articlePath='tools/blog/posts/'+slugs[0]+'.html';
 const latest=digest(fs.readFileSync(path.join(tmp,articlePath)));
 for(let i=0;i<19;i++){
   const check=await page.request.get(origin+'/'+articlePath+'?release='+APPROVED.slice(0,12)+'&check='+i,{timeout:16000});
   if(check.status()===200 && digest(await check.body())===latest)break;
   if(i===18)throw Error('Release is not yet live');
   await new Promise(res=>setTimeout(res,11000));
 }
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
   console.log('MLBASE',APPROVED,'public article SHA256',latest);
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

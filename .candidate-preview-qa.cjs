const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const {chromium}=require('./scripts/node_modules/playwright');
const root=path.resolve('build/candidate-site/blog-preview/multi-agent-work-organization'),out=path.resolve('build/candidate-qa');
fs.mkdirSync(out,{recursive:true});
const report=JSON.parse(fs.readFileSync('build/candidate-report.json','utf8')), payload=fs.readFileSync(path.join(root,report.previewPath));
const hash=crypto.createHash('sha256').update(payload).digest('hex');if(hash!==report.previewSha256)throw Error('Preview digest mismatch');
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.json':'application/json; charset=utf-8','.xml':'application/xml; charset=utf-8'};
const server=http.createServer((req,res)=>{try{const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname));if(!p.startsWith(root+path.sep)||!fs.statSync(p).isFile())throw Error('missing');res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'});res.end(fs.readFileSync(p))}catch(e){res.writeHead(404);res.end('missing')}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const host='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({headless:true}),results=[];
try{for(const [w,h,theme] of [[1280,920,'light'],[1280,920,'dark'],[390,844,'light'],[390,844,'dark']]){
const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,colorScheme:theme});
const errors=[],localErrors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().startsWith(host)&&r.status()>=400)localErrors.push([r.status(),r.url()])});
await page.goto(host+'/'+report.previewPath,{waitUntil:'domcontentloaded'});await page.evaluate(async t=>{document.body.dataset.theme=t;await Promise.all([...document.querySelectorAll('.post-body img')].map(i=>{i.loading='eager';return i.decode().catch(()=>{})}));await document.fonts.ready},theme);await page.waitForTimeout(400);
const data=await page.evaluate(()=>({theme:document.body.dataset.theme,bg:getComputedStyle(document.body).backgroundColor,viewport:innerWidth,scroll:document.documentElement.scrollWidth,title:document.querySelector('h1').textContent,tags:[...document.querySelectorAll('#post-tags .tag')].map(x=>x.textContent),images:[...document.querySelectorAll('.post-body img')].map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0,width:i.clientWidth,height:i.clientHeight,naturalWidth:i.naturalWidth,naturalHeight:i.naturalHeight})),tables:[...document.querySelectorAll('.blog-table')].map(t=>({w:t.clientWidth,scroll:t.scrollWidth,rows:t.querySelectorAll('tr').length})),robots:document.querySelector('meta[name=robots]')?.content,toc:[...document.querySelectorAll('.toc-list a')].every(a=>document.querySelector(a.getAttribute('href'))),references:document.querySelectorAll('.post-body h2.reference-section .reference-toggle').length,details:[...document.querySelectorAll('details')].map(d=>({summary:d.querySelector('summary')?.textContent})),styles:[...document.styleSheets].map(s=>s.href).filter(Boolean)}));
data.errors=errors;data.localErrors=localErrors;results.push(data);
await page.screenshot({path:path.join(out,w+'-'+theme+'-top.png'),animations:'disabled'});
for(const [i,fig] of (await page.locator('.post-body figure').all()).entries()){await fig.scrollIntoViewIfNeeded();await fig.screenshot({path:path.join(out,w+'-'+theme+'-figure'+(i+1)+'.png'),animations:'disabled'})}
await page.locator('.blog-table').first().screenshot({path:path.join(out,w+'-'+theme+'-table.png'),animations:'disabled'});
await page.locator('.post-body h2.reference-section').scrollIntoViewIfNeeded();await page.locator('.reference-toggle').click();await page.screenshot({path:path.join(out,w+'-'+theme+'-references.png'),animations:'disabled'});
await page.close();
if(data.scroll>data.viewport||data.images.length!==3||data.images.some(i=>!i.loaded||i.width<=0||i.width>data.viewport-18)||data.tables.some(t=>t.scroll>t.w+2)||!data.toc||data.references!==1||!data.robots?.includes('noindex')||errors.length||localErrors.length)throw Error('Browser check failed: '+JSON.stringify(data));
}
fs.writeFileSync(path.join(out,'qa-report.json'),JSON.stringify(results,null,2));
console.log('QA_RESULT '+JSON.stringify(results));
const hex=crypto.createHash('sha1').update('blob '+payload.length+'\0').update(payload).digest('hex');
console.log('PREVIEW_HASH '+hash+' '+hex+' '+payload.length);
for(const name of ['opening-work-organization','role-capability-map','opportunity-handoff']){
 const bytes=fs.readFileSync(path.join(root,'assets/images/blog/multi-agent-work-organization/'+name+'.webp'));
 const digest=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 console.log('ASSET_HASH '+name+' '+digest+' '+bytes.length);
 const encoded=bytes.toString('base64');for(let n=0;n<encoded.length;n+=3000)console.log('ASSET_B64 '+name+' '+String(n/3000).padStart(4,'0')+' '+encoded.slice(n,n+3000));
}
const src=fs.readFileSync('drafts/blog/multi-agent-work-organization.md');console.log('DRAFT_HASH '+crypto.createHash('sha1').update('blob '+src.length+'\0').update(src).digest('hex'));
const encoded=payload.toString('base64');for(let n=0;n<encoded.length;n+=3000)console.log('PREVIEW_B64 '+String(n/3000).padStart(4,'0')+' '+encoded.slice(n,n+3000));
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1;server.close()});

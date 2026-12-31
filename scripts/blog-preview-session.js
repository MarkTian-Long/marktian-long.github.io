'use strict';

// Read-only candidate/online verification. Publication and Git writes are deliberately
// outside this command; exported bytes may be transferred only with author authorization.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('@playwright/test');
const cheerio = require('cheerio');
const sharp = require('sharp');
const { buildPreview } = require('../tools/blog/build-preview');
const { safeRepositoryPath, sha256 } = require('./check-blog-opening-image');
const { assertEmptyOutput } = require('./candidate-site');
const { createStaticServer, BLOCKED_BROWSER_PORTS } = require('./equivalence/servers');

const SITE = 'https://marktian-long.github.io';
const SOURCE = /^drafts\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/;
const EVIDENCE = /^build\/blog-preview-evidence\/[a-z0-9]+(?:[-/][a-z0-9]+)*$/;
const RUNTIME = 'tools/blog/article-runtime.js';
const LINKS = 'tools/blog/article-links.css';
const INDEX = 'tools/blog/data/posts-meta.json';

function parseArgs(argv) {
  const args = { mode: 'candidate', emitApproved: false };
  const values = {
    '--mode': 'mode', '--source': 'sourcePath', '--out': 'outputDir',
    '--evidence': 'evidenceDir', '--opening-image-exception': 'openingImageException',
    '--opening-image-evidence': 'openingImageEvidence',
  };
  const seen = new Set();
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    if (seen.has(flag)) throw new Error('Duplicate argument: ' + flag);
    seen.add(flag);
    if (flag === '--emit-approved') { args.emitApproved = true; continue; }
    if (!Object.hasOwn(values, flag) || !argv[i+1] || argv[i+1].startsWith('--')) throw new Error('Unknown argument or missing value: ' + flag);
    args[values[flag]] = argv[++i];
  }
  validateOptions(args);
  return args;
}
function validateOptions(options) {
  if (!SOURCE.test(options.sourcePath || '')) throw new Error('--source drafts/blog/<slug>.md is required');
  if (!EVIDENCE.test(options.evidenceDir || '')) throw new Error('--evidence build/blog-preview-evidence/<name> is required');
  if (!['candidate','online'].includes(options.mode)) throw new Error('--mode must be candidate or online');
  if ((options.mode === 'candidate') !== Boolean(options.outputDir)) throw new Error('Candidate mode requires --out; online mode does not write a candidate site');
}
function startServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = createStaticServer({rootDir,label:'blog-preview-session'});
    server.once('error', reject);
    function listen() {
      server.listen(0,'127.0.0.1',()=>{
        const port=server.address().port;
        if(BLOCKED_BROWSER_PORTS.has(port)) return server.close(listen);
        resolve({server, origin:'http://127.0.0.1:'+port});
      });
    }
    listen();
  });
}
async function exactOnlineFile(relative, expected) {
  const response = await fetch(SITE+'/'+relative+'?v='+expected.slice(0,16), {cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
  const bytes=Buffer.from(await response.arrayBuffer());
  assert.equal(response.status,200,'Online HTTP status: '+relative);
  assert.equal(sha256(bytes),expected,'Online bytes differ from candidate: '+relative);
  return bytes;
}
async function checkOnlineExclusions(slug) {
  for (const relative of [INDEX,'feed.xml','sitemap.xml']) {
    const response=await fetch(SITE+'/'+relative,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
    assert.equal(response.status,200,'Online HTTP status: '+relative);
    const text=await response.text();
    if(relative===INDEX) assert.ok(!JSON.parse(text).posts.some(p=>p.slug===slug),'Draft is in published metadata');
    else for(const route of ['/posts/','/previews/']) assert.ok(!text.includes(route+slug+'.html'),'Draft entered '+relative);
  }
}
async function saveScreenshot(page, dir, name) {
  const p=path.join(dir,name+'.jpg');
  const bytes=await sharp(await page.screenshot({type:'png',animations:'disabled'})).jpeg({quality:78}).toBuffer();
  fs.writeFileSync(p,bytes,{flag:'wx'});
  return name+'.jpg';
}
function emit(key, bytes) {
  const chunks=Buffer.from(bytes).toString('base64').match(/.{1,2000}/g)||[];
  chunks.forEach((chunk,i)=>console.log('BLOG_PREVIEW_PAYLOAD|'+key+'|'+i+'|'+chunks.length+'|'+chunk));
}

// A reading aid only. The editor decides whether a transition needs emphasis or a visual.
function scanChapters(bodyHtml) {
  const $=cheerio.load(bodyHtml,null,false);
  $('nav,.toc-list,.continue-reading,.refs').remove();
  const chapters=[];
  for(const heading of $.root().children('h2').toArray()){
    const title=$(heading).text().trim();
    if(title==='参考资料'||$(heading).hasClass('reference-section'))break;
    const blocks=$(heading).nextUntil('h2');
    const tables=blocks.filter('table').length+blocks.find('table').length;
    const figures=blocks.filter('figure.post-figure').length+blocks.find('figure.post-figure').length;
    const emphasis=blocks.find('p strong,li strong').filter((_,el)=>!$(el).closest('table,figure,h3').length)
      .map((_,el)=>$(el).text().trim()).get().filter(Boolean);
    chapters.push({title,emphasis,tables,figures,reviewSuggested:!emphasis.length&&!tables&&!figures});
  }
  return chapters;
}

async function verifyView(browser, {origin, report, dir, viewport, theme}) {
  const context=await browser.newContext({
    viewport:{width:viewport.width,height:viewport.height},isMobile:viewport.width===390,deviceScaleFactor:1,
  });
  try {
    const page=await context.newPage();
    const url=origin+'/'+report.previewPath+'?v='+report.previewSha256.slice(0,16);
    await page.route('**/*',route=>new URL(route.request().url()).origin===origin ? route.continue():route.abort());
    await page.addInitScript(value=>localStorage.setItem('blog_theme',value==='dark'?'dark':''),theme);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const response=await page.goto(url,{waitUntil:'load',timeout:30000});
    assert.equal(response.status(),200);
    assert.equal(sha256(await response.body()),report.previewSha256,'Browser received unexpected HTML bytes');
    await page.locator('.post-reading-meta').waitFor({state:'visible'});
    assert.match(await page.locator('meta[name="robots"]').getAttribute('content'),/\bnoindex\b/);
    assert.equal(await page.locator('.post-date').textContent(),'未发布预览');
    assert.equal(await page.locator('link[rel="canonical"], meta[property="og:url"], script[type="application/ld+json"]').count(),0);
    assert.equal(await page.locator('#shareCardLink').count(),0);
    assert.deepEqual(await page.locator('#post-tags .tag').allTextContents(),[...report.metadata.tags,...report.metadata.topics]);
    assert.equal(await page.locator('body').getAttribute('data-theme'),theme);
    const images=page.locator('.post-body .post-figure img');
    assert.equal(await images.count(),report.metadata.visuals.inline.length);
    for(let i=0;i<await images.count();i++){
      const img=images.nth(i),spec=report.metadata.visuals.inline[i];
      await img.scrollIntoViewIfNeeded();
      const info=await img.evaluate(async i=>{await i.decode();return {src:new URL(i.currentSrc).pathname,size:[i.naturalWidth,i.naturalHeight],alt:i.alt};});
      assert.equal(info.src,'/'+spec.src);
      assert.deepEqual(info.size,[spec.width,spec.height]);
      assert.equal(info.alt,spec.alt);
    }
    await page.evaluate(()=>{window.scrollTo(0,0);});
    await page.evaluate(()=>document.fonts.ready);
    const prefix=viewport.name+'-'+theme;
    const screens=[await saveScreenshot(page,dir,prefix+'-opening')];
    const metrics=await page.evaluate(()=>{
      const img=document.querySelector('.post-body > .post-figure:first-child img');
      const bounds=img?img.getBoundingClientRect():null;
      const figure=img?img.closest('figure'):null;
      const f=figure?figure.getBoundingClientRect():null;
      return {viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,
        opening:img?{width:bounds.width,height:bounds.height,figureWidth:f.width,left:bounds.left,right:bounds.right,figureLeft:f.left,figureRight:f.right,scrollWidth:figure.scrollWidth,clientWidth:figure.clientWidth}:null,
        tables:[...document.querySelectorAll('.post-body table')].map(t=>({width:t.clientWidth,container:t.parentElement.clientWidth,scrollWidth:t.parentElement.scrollWidth})),
        headings:[...document.querySelectorAll('.post-body h2')].map(h=>h.textContent.trim()),
        missingTocTargets:[...document.querySelectorAll('.toc-list a[href^="#"]')].map(a=>a.hash.slice(1)).filter(id=>!document.getElementById(decodeURIComponent(id)))};
    });
    metrics.chapterScan=scanChapters(await page.locator('.post-body').innerHTML());
    assert.ok(metrics.documentWidth<=metrics.viewport+1&&metrics.bodyWidth<=metrics.viewport+1,'Whole-page overflow: '+JSON.stringify(metrics));
    assert.deepEqual(metrics.missingTocTargets,[],'Broken TOC targets');
    if(report.openingImage.present){
      const o=metrics.opening;
      assert.ok(o&&o.width>0&&o.width<=o.figureWidth+1&&o.left>=o.figureLeft-1&&o.right<=o.figureRight+1&&o.scrollWidth<=o.clientWidth+1,'Opening image clipped: '+JSON.stringify(o));
    }
    // Tables are supplementary comparisons. Their own scroll container is permitted,
    // but whole-page overflow is not. Capture actual mobile reading evidence.
    if(viewport.name==='mobile'&&theme==='light'){
      const tables=page.locator('.post-body table');
      for(let i=0;i<await tables.count();i++){
        await tables.nth(i).scrollIntoViewIfNeeded();
        screens.push(await saveScreenshot(page,dir,prefix+'-table-'+(i+1)));
      }
    }
    let references=null;
    if(await page.locator('.post-body h2').filter({hasText:/^参考资料/}).count()){
      const entry=page.locator('.reference-toggle');
      await entry.waitFor({state:'visible'});
      assert.equal(await entry.getAttribute('aria-expanded'),'false');
      await entry.scrollIntoViewIfNeeded();
      await entry.focus();await page.keyboard.press('Enter');
      assert.equal(await entry.getAttribute('aria-expanded'),'true');
      references=await page.locator('.reference-list a').count();
      assert.ok(references>0);
      if(theme==='light')screens.push(await saveScreenshot(page,dir,prefix+'-references'));
      await entry.click();assert.equal(await entry.getAttribute('aria-expanded'),'false');
      const headingId=await entry.evaluate(e=>e.closest('h2').id);
      assert.ok(headingId,'Reference heading must have an anchor');
      await page.evaluate(id=>{location.hash=id;},headingId);
      await page.waitForFunction(()=>document.querySelector('.reference-toggle')?.getAttribute('aria-expanded')==='true');
    }
    let review=false;
    const entry=page.locator('.review-map-link');
    if(report.metadata.visuals.review){
      await page.evaluate(()=>window.scrollTo(0,0));
      await entry.waitFor({state:'visible'});
      const dialog=page.locator('.review-map-dialog'), img=dialog.locator('img');
      assert.equal(await img.getAttribute('src'),null);
      await entry.click();await dialog.waitFor({state:'visible'});await img.waitFor({state:'visible'});
      await img.evaluate(i=>i.decode());
      const spec=report.metadata.visuals.review;
      assert.deepEqual(await img.evaluate(i=>[i.naturalWidth,i.naturalHeight]),[spec.width,spec.height]);
      assert.equal(new URL(await dialog.locator('[data-original]').getAttribute('href')).pathname,'/'+spec.src);
      if(theme==='dark')screens.push(await saveScreenshot(page,dir,prefix+'-review'));
      const zoom=dialog.locator('[data-zoom]');
      await zoom.click();assert.equal(await zoom.getAttribute('aria-pressed'),'true');
      await zoom.click();assert.equal(await zoom.getAttribute('aria-pressed'),'false');
      await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
      await page.waitForFunction(()=>document.activeElement?.classList.contains('review-map-link'));
      review=true;
    }else assert.equal(await entry.count(),0);
    assert.deepEqual(errors,[],'Browser JS errors');
    return {viewport:viewport.name,theme,metrics,references,review,errors,screens};
  }finally{await context.close();}
}

async function runPreviewSession(options) {
  validateOptions(options);
  const rootDir=path.resolve(options.rootDir||path.join(__dirname,'..'));
  const dir=safeRepositoryPath(rootDir,options.evidenceDir,{allowMissing:true,directory:true});
  assertEmptyOutput(dir);
  const report=await buildPreview({rootDir,sourcePath:options.sourcePath,mode:options.mode==='candidate'?'write':'check',
    outputDir:options.outputDir,openingImageException:options.openingImageException,openingImageEvidence:options.openingImageEvidence});
  fs.mkdirSync(dir,{recursive:true});
  let browser,local,bytes;
  try{
    const shared=[RUNTIME,LINKS].map(relative=>({relative,sha256:sha256(fs.readFileSync(safeRepositoryPath(rootDir,relative)))}));
    let origin=SITE;
    if(options.mode==='candidate'){
      const site=safeRepositoryPath(rootDir,options.outputDir,{directory:true});
      bytes=fs.readFileSync(safeRepositoryPath(site,report.previewPath));
      assert.equal(sha256(bytes),report.previewSha256);
      local=await startServer(site);origin=local.origin;
    }else{
      bytes=await exactOnlineFile(report.previewPath,report.previewSha256);
      for(const asset of report.images)await exactOnlineFile(asset.src,asset.sha256);
      for(const file of shared)await exactOnlineFile(file.relative,file.sha256);
      await checkOnlineExclusions(report.slug);
    }
    browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH}:{})});
    const views=[];
    for(const viewport of [{name:'desktop',width:1280,height:900},{name:'mobile',width:390,height:844}])
      for(const theme of ['light','dark'])views.push(await verifyView(browser,{origin,report,dir,viewport,theme}));
    const result={mode:options.mode,sourcePath:report.sourcePath,sourceSha256:report.sourceSha256,previewPath:report.previewPath,
      previewSha256:report.previewSha256,htmlBytes:bytes.length,reviewSync:report.reviewSync,images:report.images,openingImage:report.openingImage,shared,
      files:report.files.length,views,verifiedUrl:options.mode==='online'?SITE+'/'+report.previewPath:null,
      automationPassed:true,manualVisualReviewRequired:true};
    fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
    if(options.emitApproved){
      // This explicit switch is for already-approved public preview bytes only.
      emit('HTML',bytes);
      for(const name of views.flatMap(v=>v.screens))emit(name,fs.readFileSync(path.join(dir,name)));
    }
    return result;
  }catch(error){
    fs.writeFileSync(path.join(dir,'failure.json'),JSON.stringify({message:error.message,previewPath:report.previewPath,previewSha256:report.previewSha256},null,2)+'\n',{flag:'wx'});
    throw error;
  }finally{
    if(browser)await browser.close();
    if(local)await new Promise(resolve=>local.server.close(resolve));
  }
}

async function main(argv=process.argv.slice(2)){
  const result=await runPreviewSession(parseArgs(argv));
  console.log('BLOG_PREVIEW_REPORT '+JSON.stringify(result));
  return result;
}
if(require.main===module)main().catch(e=>{console.error(e.stack||e.message);process.exitCode=1;});
module.exports={parseArgs,runPreviewSession,scanChapters,main};

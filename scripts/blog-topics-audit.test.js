'use strict';
const test=require('node:test'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),exec=require('node:child_process').execFileSync,root=path.resolve(__dirname,'..');
const run=(...a)=>exec(a[0],a.slice(1),{cwd:root,encoding:'utf8',maxBuffer:10*1024*1024});
test('Run original blog taxonomy impact and relation checks',{timeout:110000},async()=>{
 const base='f293980b7e74b491634786d2052cc1273a4296e4';
 try{run('git','cat-file','-e',base+'^{commit}')}catch{run('git','fetch','--no-tags','--depth=1','https://github.com/MarkTian-Long/marktian-long.github.io.git',base)}
 const check=run('node','tools/blog/check-blog-taxonomy.js'),health=JSON.parse(run('node','tools/blog/check-taxonomy-health.js','--json'));
 const impact=JSON.parse(run('node','tools/blog/audit-taxonomy-impact.js','--base-ref',base,'--json'));
 const suite=run('node','--test','scripts/taxonomy-health.test.js').split('\n').slice(-8);
 console.log('TAXRUN '+JSON.stringify({check,valid:health.valid,review:health.reviewSignals.map(i=>[i.subject,i.fingerprint]),changes:impact.changes,screen:impact.candidates.length,writes:impact.mutationCount,suite}));
 const $load=require('cheerio').load,{selectContinueReading}=require('../tools/blog/article-runtime.js');
 const file='tools/blog/data/posts-meta.json';
 const prev=JSON.parse(run('git','show',base+':'+file)).posts,after=JSON.parse(fs.readFileSync(path.join(root,file))).posts;
 const four=after.map((p,i)=>[52,53,54,58].includes(i)?p:prev[i]);
 const links=new Map(after.map(p=>[p.url,p.slug])),bySlug=after.map(p=>p.slug);
 let changed=[];
 for(const [i,p] of after.entries()){
  const $=$load(fs.readFileSync(path.join(root,'tools/blog',p.url),'utf8')),omit=new Set();
  $('.post-body a[href]').each((_,a)=>{const target=new URL($(a).attr('href'),'https://marktian-long.github.io/tools/blog/'+p.url).pathname.match(/\/tools\/blog\/(posts\/[^/]+\.html)$/);if(target&&links.has(target[1]))omit.add(links.get(target[1]))});
  const choices=[prev,four,after].map(list=>selectContinueReading(list,p.slug,omit).map(item=>bySlug.indexOf(item.post.slug)));
  if(new Set(choices.map(x=>x.join())).size>1||[4,8,21,52,53,54,58].includes(i))changed.push([i,...choices]);
 }
 console.log('TAXREPLAY '+JSON.stringify(changed));
 assert.equal(impact.candidates.length,after.length);
 assert.equal(impact.mutationCount,0);
});
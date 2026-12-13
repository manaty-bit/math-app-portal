'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),catalog=JSON.parse(fs.readFileSync(path.join(root,'apps.json')));
const baseline=require('./qa/catalog-release-baseline.json'),evidence=require('./qa/twin-release-evidence.json');
assert.deepEqual(catalog.apps.map(a=>Object.fromEntries(Object.keys(baseline[0]).map(k=>[k,a[k]??null]))),baseline,'Phase 4 must preserve order, launch URL, status, priority and languages');
assert.equal(catalog.apps.find(a=>a.id==='twin-cipher').version,evidence.version);
const {generate}=require('./generate-seo.cjs');
const before=JSON.stringify(catalog),files=generate(catalog);
assert.equal(JSON.stringify(catalog),before,'generator is pure');
const rootApp=catalog.apps.find(a=>a.id==='root-lab');assert.equal(rootApp.releaseTier,'beta');
assert.ok(files['resources/root-lab/index.html'].includes('β版・試用教材'));
assert.ok(files['sitemap.xml'].includes('/resources/root-lab/'));
for(const state of ['development','coming','unlisted']){
 const c=structuredClone(catalog),a=c.apps.find(a=>a.id==='root-lab');
 if(state==='coming')a.status='coming';else if(state==='unlisted')c.apps=c.apps.filter(a=>a.id!=='root-lab');else a.releaseTier=state;
 const f=generate(c);assert.ok(!f['resources/root-lab/index.html']);assert.ok(!f['sitemap.xml'].includes('/resources/root-lab/'));
 assert.ok(!f['resources/index.html'].includes(rootApp.url),'URL existence never authorizes listing');
}
// Every generated local href must resolve to an existing file or another generated page.
for(const [name,body] of Object.entries(files)){
 if(!name.endsWith('.html'))continue;
 for(const match of body.matchAll(/href="([^"#]+)(?:#[^"]*)?"/g)){
  const url=new URL(match[1],'https://manaty-bit.github.io/math-app-portal/'+name);
  if(url.origin!=='https://manaty-bit.github.io'||!url.pathname.startsWith('/math-app-portal/'))continue;
  let rel=url.pathname.slice('/math-app-portal/'.length);if(rel.endsWith('/'))rel+='index.html';
  assert.ok(files[rel]||fs.existsSync(path.join(root,rel)),name+' -> '+rel);
 }
}
console.log('Release contract PASS: unchanged listing, version, SEO eligibility, local links');

'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const viewports=[[375,667],[390,844],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]];
async function measure(page,{content=[],controls=[]}={}) {
 return page.evaluate(({content,controls})=>{
  const shown=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};
  const clipped=[];
  for(const selector of content)for(const e of document.querySelectorAll(selector)){
   if(!shown(e))continue;
   const r=e.getBoundingClientRect();
   let bad=r.left<-.5||r.right>innerWidth+.5;
   if(e.scrollWidth>e.clientWidth+1)bad=true;
   for(let a=e.parentElement;a;a=a.parentElement){
    const s=getComputedStyle(a),b=a.getBoundingClientRect();
    if(/hidden|clip/.test(s.overflowX)&&(r.left<b.left-1||r.right>b.right+1))bad=true;
    if(/hidden|clip/.test(s.overflowY)&&(r.top<b.top-1||r.bottom>b.bottom+1))bad=true;
   }
   if(bad)clipped.push({selector,text:e.textContent?.slice(0,80),left:r.left,right:r.right,width:r.width});
  }
  const es=[...new Set(controls.flatMap(s=>[...document.querySelectorAll(s)]))].filter(shown),overlap=[];
  for(let i=0;i<es.length;i++)for(let j=i+1;j<es.length;j++){
   if(es[i].contains(es[j])||es[j].contains(es[i]))continue;
   const a=es[i].getBoundingClientRect(),b=es[j].getBoundingClientRect();
   if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)
    overlap.push([es[i].textContent.slice(0,30),es[j].textContent.slice(0,30)]);
  }
  return {width:innerWidth,height:innerHeight,overflow:document.documentElement.scrollWidth-innerWidth,clipped,overlap};
 },{content,controls});
}
async function check(page,label,options={}) {
 const result=await measure(page,options),dir=process.env.QA_ARTIFACTS;
 if(dir){fs.mkdirSync(dir,{recursive:true});const name=label.replace(/[^a-zA-Z0-9_-]/g,'_');fs.writeFileSync(path.join(dir,name+'.json'),JSON.stringify(result,null,2));await page.screenshot({path:path.join(dir,name+'.png'),fullPage:true});}
 assert.ok(result.overflow<=1,label+' horizontal overflow '+JSON.stringify(result));
 assert.deepEqual(result.clipped,[],label+' clipped content');assert.deepEqual(result.overlap,[],label+' overlapping controls');
 return result;
}
module.exports={viewports,measure,check};

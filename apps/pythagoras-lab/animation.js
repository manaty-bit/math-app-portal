/* Phase 04 deterministic animation timeline; no browser dependencies in reducer. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PythagorasAnimation=api;})(globalThis,function animationFactory(){
'use strict';
const speeds=[.5,1,1.5,2];
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
function config(durations){if(!Array.isArray(durations)||!durations.length||!durations.every(d=>Number.isFinite(d)&&d>0))throw new RangeError('positive step durations required');return Object.freeze(durations.slice())}
function initial(speed=1,reduced=false){return {cursor:0,target:0,status:'idle',mode:'manual',speed:speeds.includes(speed)?speed:1,reduced:!!reduced}}
function boundary(cursor,direction,max){return clamp(direction>0?Math.floor(cursor+1e-9)+1:Math.ceil(cursor-1e-9)-1,0,max)}
function reduce(s,a,durations){const end=durations.length;
 switch(a.type){
 case 'next':case 'prev':{const target=boundary(s.cursor,a.type==='next'?1:-1,end);if(s.reduced||target===s.cursor)return {...s,cursor:target,target,status:'idle',mode:'manual'};return {...s,target,status:'playing',mode:'manual'}}
 case 'play':{if(s.status==='playing')return s;if(s.status==='paused'&&s.cursor!==s.target)return {...s,status:'playing'};const limit=Number.isInteger(a.until)?clamp(a.until,0,end):end;if(s.cursor>=limit)return s;return {...s,target:limit,status:'playing',mode:'auto'}}
 case 'pause':return s.status==='playing'?{...s,status:'paused'}:s;
 case 'reset':return initial(s.speed,s.reduced);
 case 'seek':return Number.isInteger(a.step)&&a.step>=0&&a.step<=end?{...s,cursor:a.step,target:a.step,status:'idle',mode:'manual'}:s;
 case 'speed':return speeds.includes(a.value)&&a.value!==s.speed?{...s,speed:a.value}:s;
 case 'reduced':{if(!!a.value===s.reduced)return s;if(a.value&&s.mode==='manual'&&s.status!=='idle')return {...s,reduced:true,cursor:s.target,status:'idle'};return {...s,reduced:!!a.value}}
 case 'tick':{
   if(s.status!=='playing'||!Number.isFinite(a.ms)||a.ms<=0)return s;
   let remaining=a.ms*s.speed,c=s.cursor;const dir=Math.sign(s.target-c);
   while(remaining>1e-9&&dir!==0&&Math.abs(s.target-c)>1e-9){
     const edge=dir>0?Math.floor(c+1e-9)+1:Math.ceil(c-1e-9)-1;
     const stop=dir>0?Math.min(edge,s.target):Math.max(edge,s.target);
     const index=clamp(dir>0?Math.floor(c+1e-9):Math.ceil(c-1e-9)-1,0,end-1);
     const duration=s.reduced?Math.max(800,durations[index]):durations[index];
     const needed=Math.abs(stop-c)*duration;
     if(remaining+1e-9>=needed){c=stop;remaining-=needed}else{c+=dir*remaining/duration;remaining=0}
   }
   if(Math.abs(c-s.target)<=1e-9)return {...s,cursor:s.target,status:'idle'};
   return {...s,cursor:clamp(c,0,end)};
 }
 default:return s;
 }}
function frame(s,count){const cursor=s.reduced?Math.floor(s.cursor+1e-9):s.cursor;const from=Math.min(Math.floor(cursor),count),to=Math.min(from+1,count);return {from,to,t:from===to?0:cursor-from,step:from,cursor}}
const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const mix=(a,b,t)=>a+(b-a)*t;
function rigidFrame(points,from,to,t){const e=ease(t),theta=mix(from.angle,to.angle,e),x=mix(from.x,to.x,e),y=mix(from.y,to.y,e),cos=Math.cos(theta),sin=Math.sin(theta);return points.map(([a,b])=>[a*cos-b*sin+x,a*sin+b*cos+y])}
function createPlayer(durations,options){const ds=config(durations);let s=initial(options.speed,options.reduced),handle=null,last=null,disposed=false,generation=0;
 const emit=()=>options.onChange(s,frame(s,ds.length));
 function cancel(){generation++;if(handle!==null)options.cancel(handle);handle=null;last=null}
 function schedule(){if(disposed||handle!==null||s.status!=='playing')return;const token=generation;handle=options.request(now=>{if(disposed||token!==generation)return;handle=null;const ms=last===null?0:clamp(now-last,0,100);last=now;s=reduce(s,{type:'tick',ms},ds);emit();if(s.status==='playing')schedule();else last=null})}
 function dispatch(a){if(disposed)return s;const old=s;s=reduce(s,a,ds);if(s!==old){if(s.status!=='playing')cancel();else if(a.type==='next'||a.type==='prev'){cancel()}emit();schedule()}return s}
 return {dispatch,getState:()=>s,render:emit,dispose(){disposed=true;cancel()}}
}
return {speeds,config,initial,reduce,frame,ease,mix,rigidFrame,createPlayer};
});

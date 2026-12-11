/* MANATY LAB: local QR encoder, QR Model 2 version 5-L, byte mode, mask 0.
 * 106 ASCII bytes maximum. No network calls or external QR service.
 * Version 5-L: 108 data codewords, 26 Reed-Solomon parity codewords, one block. */
(function(root){
 'use strict';
 function multiply(a,b){let z=0;while(b){if(b&1)z^=a;b>>>=1;a<<=1;if(a&256)a^=0x11d;}return z;}
 function parity(data){
  const degree=26,g=Array(degree).fill(0);g[degree-1]=1;let root=1;
  for(let i=0;i<degree;i++){for(let j=0;j<degree;j++){g[j]=multiply(g[j],root);if(j+1<degree)g[j]^=g[j+1];}root=multiply(root,2);}
  const r=Array(degree).fill(0);
  for(const d of data){const f=d^r.shift();r.push(0);for(let i=0;i<degree;i++)r[i]^=multiply(g[i],f);}
  return r;
 }
 function matrix(value){
  if(typeof value!=='string'||!value.length||value.length>106||/[^\x20-\x7e]/.test(value))throw new Error('QR capacity exceeded');
  const bits=[];const push=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push((v>>>i)&1);};
  push(4,4);push(value.length,8);for(const c of value)push(c.charCodeAt(0),8);
  push(0,Math.min(4,864-bits.length));while(bits.length%8)bits.push(0);
  const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b,0));
  for(let p=0;data.length<108;p++)data.push(p%2?17:236);
  const cw=data.concat(parity(data)),n=37,m=Array.from({length:n},()=>Array(n).fill(false)),f=Array.from({length:n},()=>Array(n).fill(false));
  function set(x,y,v){if(x>=0&&y>=0&&x<n&&y<n){m[y][x]=!!v;f[y][x]=true;}}
  for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
  for(const [cx,cy] of [[3,3],[n-4,3],[3,n-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!==2&&d!==4);}
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(30+dx,30+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
  const fmt=0x77c4,b=i=>(fmt>>>i)&1;
  for(let i=0;i<=5;i++)set(8,i,b(i));set(8,7,b(6));set(8,8,b(7));set(7,8,b(8));
  for(let i=9;i<15;i++)set(14-i,8,b(i));
  for(let i=0;i<8;i++)set(n-1-i,8,b(i));for(let i=8;i<15;i++)set(8,n-15+i,b(i));set(8,n-8,true);
  let k=0;
  for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<n;v++){const y=((right+1)&2)===0?n-1-v:v;for(let j=0;j<2;j++){const x=right-j;if(!f[y][x]){const bit=k<cw.length*8?((cw[k>>>3]>>>(7-(k&7)))&1):0;k++;m[y][x]=!!(bit^((x+y)%2===0?1:0));}}}}
  if(k!==1079)throw new Error('QR matrix size mismatch');
  return m;
 }
 function svg(value){const m=matrix(value),n=m.length+8;let path='';m.forEach((row,y)=>row.forEach((v,x)=>{if(v)path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';}));return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+n+' '+n+'" width="450" height="450" shape-rendering="crispEdges"><rect width="'+n+'" height="'+n+'" fill="#fff"/><path d="'+path+'" fill="#000"/></svg>';}
 const api={matrix,svg};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.ManatyQR=api;
})(typeof globalThis!=='undefined'?globalThis:this);

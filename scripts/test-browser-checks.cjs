'use strict';
const{chromium}=require('playwright'),assert=require('node:assert/strict');const {measure}=require('./qa/browser-checks.cjs');
(async()=>{const browser=await chromium.launch();try{const p=await browser.newPage({viewport:{width:375,height:667}});
await p.setContent('<div style="width:80px;overflow:hidden"><span class="math" style="display:inline-block;width:160px">long formula</span></div><button style="position:absolute;left:5px;top:80px">A</button><button style="position:absolute;left:10px;top:80px">B</button>');
let r=await measure(p,{content:['.math'],controls:['button']});assert.equal(r.clipped.length,1);assert.equal(r.overlap.length,1);
await p.setContent('<div class="math">√3</div><button>A</button><button>B</button>');r=await measure(p,{content:['.math'],controls:['button']});assert.equal(r.clipped.length,0);assert.equal(r.overlap.length,0);assert.equal(r.overflow,0);
console.log('Browser measurement positive and negative fixtures PASS');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});

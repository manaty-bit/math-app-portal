const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const forbidden=[String.fromCodePoint(0x2194),'\\leftrightarrow'];
for(const f of fs.readdirSync(__dirname).filter(f=>f.endsWith('.js')||f==='index.html')){const text=fs.readFileSync(path.join(__dirname,f),'utf8');for(const token of forbidden)assert.ok(!text.includes(token),f+' contains a prohibited comparison symbol')}
const e01=require('./e01.js');assert.equal(e01.durations.length,6);
console.log('notation and general proof stage checks passed');
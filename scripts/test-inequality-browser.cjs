const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 for(const viewport of [{width:1366,height:768},{width:390,height:844},{width:844,height:390}]){
 const page=await browser.newPage({viewport});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://**/*',route=>route.abort());
 await page.goto(pathToFileURL(path.resolve('apps/inequality-lab/index.html')).href);
 await page.locator('#stage').waitFor();
 assert.equal(await page.locator('#stage').textContent(),'STAGE 00');
 assert.equal(await page.locator('#choices button').count(),2);
 const small=(await page.locator('#prompt').textContent()).includes('小さい');
 await page.locator('#choices button').nth(small?0:1).click();
 await page.locator('#next').click();
 await page.waitForTimeout(700);
 await page.locator('#choices button').nth(small?1:0).click();
 assert.match(await page.locator('#message').textContent(),/正解/);
 assert.equal(await page.locator('#conclusion .result-explain').textContent(),'−1倍すると大小逆転！');
 assert.deepEqual(await page.locator('#conclusion .result-line').allTextContents(),['1<3','−1>−3']);
 assert.ok(!(await page.locator('#conclusion').textContent()).includes('→'));
 await page.locator('#s1').click();
 assert.equal(await page.locator('#question').textContent(),'x>3');
 await page.locator('#choices button').nth(0).click();
 await page.locator('#tickbuttons button').last().click();
 await page.locator('#choices button').nth(1).click();
 assert.match(await page.locator('#prompt').textContent(),/完成/);
 assert.equal(await page.locator('#axis circle').count(),1);
 const paths=await page.locator('#axis path').evaluateAll(nodes=>nodes.map(n=>({d:n.getAttribute('d'),stroke:n.getAttribute('stroke')})));
 assert.ok(paths.some(p=>p.stroke==='currentColor'&&p.d.includes('M608 105 L618 112 L608 119')));
 assert.deepEqual(paths.filter(p=>p.stroke==='var(--accent)').map(p=>p.d),['M560 112 L582 44 H618']);
 assert.match(await page.locator('#stats').textContent(),/COMBO 1/);
 // Math spacing: relation spans use 5/18 em without adding spaces to textContent.
 assert.equal(await page.locator('#question .math-rel').count(),1);
 const relSpacing=await page.locator('#question .math-rel').evaluate(el=>{const s=getComputedStyle(el);return parseFloat(s.marginLeft)/parseFloat(s.fontSize);});
 assert.ok(Math.abs(relSpacing-5/18)<.002);
 const runStage=async(stage,expected,actions,answer)=>{
  await page.locator('#s'+stage).click();
  assert.equal(await page.locator('#question').textContent(),expected);
  for(const action of actions){await page.locator('#choices').getByRole('button',{name:action,exact:true}).click();}
  assert.match(await page.locator('#prompt').textContent(),/解けた/);
  assert.equal(await page.locator('#conclusion').textContent(),answer);
  assert.equal(await page.locator('#axis circle').count(),1);
  assert.match(await page.locator('#stats').textContent(),/COMBO 1/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 };
 await runStage(2,'3x>12',['わる','3','>','4'],'x>4');
 await runStage(3,'−3x<12',['わる','−3','>','−4'],'x>−4');
 await runStage(4,'2x+3>7',['ひく','3','4','わる','2','>','2'],'x>2');
 assert.equal(await page.locator('#work .workline').allTextContents().then(x=>x.join('|')),'2x+3>7|2x>4|x>2');
 assert.equal(await page.locator('#question .math-bin').count(),1);
 const binSpacing=await page.locator('#question .math-bin').evaluate(el=>{const s=getComputedStyle(el);return parseFloat(s.marginLeft)/parseFloat(s.fontSize);});
 assert.ok(Math.abs(binSpacing-4/18)<.002);
 assert.deepEqual(errors,[]);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.close();
 console.log('PASS',viewport);
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});

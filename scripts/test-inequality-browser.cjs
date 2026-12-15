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
  assert.equal(await page.locator('#leftPanel #work').count(),1);
  assert.equal(await page.locator('#rightPanel #keypad').count(),1);
  assert.equal(await page.locator('#rightPanel #opRow button').count(),4);
  assert.equal(await page.locator('#leftPanel #visualBlock').isVisible(),false);
  for(const action of actions){
   if(['たす','ひく','かける','わる'].includes(action))await page.locator('#opRow').getByRole('button',{name:action,exact:true}).click();
   else if(['<','>','≦','≧'].includes(action))await page.locator('#relationRow').getByRole('button',{name:action,exact:true}).click();
   else{
    if(action.startsWith('−'))await page.locator('#keypad [data-key="sign"]').click();
    for(const digit of action.replace('−',''))await page.locator('#keypad [data-key="'+digit+'"]').click();
    assert.equal(await page.locator('#calcInput').inputValue(),action);
    await page.locator('#applyNumber').click();
   }
  }
  assert.match(await page.locator('#prompt').textContent(),/解けた/);
  assert.equal(await page.locator('#conclusion').textContent(),answer);
  assert.equal(await page.locator('#axis circle').count(),1);
  assert.equal(await page.locator('#leftPanel #visualBlock').isVisible(),true);
  assert.match(await page.locator('#stats').textContent(),/COMBO 1/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 };
 await runStage(2,'3x>12',['わる','3','>','4'],'x>4');
 await runStage(3,'−3x<12',['わる','−3','>','−4'],'x>−4');
 assert.equal(await page.locator('#work .reverse').textContent(),'大小逆転！');
 await runStage(4,'2x+3>7',['ひく','3','4','わる','2','>','2'],'x>2');
 assert.deepEqual(await page.locator('#work .workline').allTextContents(),['2x+3−3>7−3','2x>4','2x÷2>4÷2','x>2']);
 assert.equal(await page.locator('#question .math-bin').count(),1);
 const binSpacing=await page.locator('#question .math-bin').evaluate(el=>{const s=getComputedStyle(el);return parseFloat(s.marginLeft)/parseFloat(s.fontSize);});
 assert.ok(Math.abs(binSpacing-4/18)<.002);
 await page.locator('#s3').click();
 await page.locator('#opRow').getByRole('button',{name:'わる',exact:true}).click();
 await page.locator('#calcInput').fill('3');
 await page.locator('#calcInput').press('Enter');
 assert.match(await page.locator('#message').textContent(),/もう一度/);
 await page.locator('#calcInput').fill('-3');
 await page.locator('#calcInput').press('Enter');
 await page.locator('#relationRow').getByRole('button',{name:'>',exact:true}).click();
 await page.locator('#calcInput').fill('-4');
 await page.locator('#calcInput').press('Enter');
 assert.match(await page.locator('#stats').textContent(),/COMBO 0/);
 await page.locator('#s1').click();
 assert.equal(await page.locator('#leftPanel #controlBlock').count(),1);
 assert.equal(await page.locator('#rightPanel #axis').count(),1);
 assert.equal(await page.locator('#calcControls').isVisible(),false);
 assert.deepEqual(errors,[]);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.close();
 console.log('PASS',viewport);
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});

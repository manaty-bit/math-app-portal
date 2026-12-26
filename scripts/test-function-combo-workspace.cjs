'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const url=(process.env.QA_PORTAL_ORIGIN||'http://127.0.0.1:8767')+'/apps/function-combo/';

(async()=>{
  const browser=await chromium.launch();
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const tap=selector=>page.locator(selector).tap({timeout:4000});
    const visit=async suffix=>{
      await page.goto(url+suffix);
      await page.locator('.answer').first().waitFor();
      await page.evaluate(()=>document.fonts.ready);
    };
    const state=()=>page.evaluate(()=>JSON.stringify([mode,scope,q.key,q.opts,q.chosen,[...q.wrongChoices],hinted,answered,combo,attempts]));
    for(const [unit,id] of [['trig','tr'],['exp','ex'],['log','lo']]){
      await visit('?unit='+unit);
      assert.ok(await page.evaluate(id=>scope.length>0&&ST[q.stage][0]===id&&scope.every(i=>ST[i][0]===id),id));
    }
    const before=await state();
    await tap('#focusMenu');
    await page.keyboard.press('1');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#focusDrawer').isVisible(),false);
    await tap('#choiceToggle');
    assert.ok(await page.locator('#answers').isHidden());
    await page.keyboard.press('2');
    await tap('#focusHeader');
    assert.ok(await page.locator('#focusAppHeader').isHidden());
    await tap('#focusHeader');
    await tap('#choiceToggle');
    assert.equal(await state(),before);
    await tap('#hint');
    const wrong=await page.evaluate(()=>q.opts.findIndex(x=>x!==q.ans));
    await tap('[data-i="'+wrong+'"]');
    const tried=await state();
    await tap('#fcSettingsLabel');
    await tap('#fcDark');
    for(const lang of ['en','zh','ja']) {
      await page.locator('#fcLanguage').selectOption(lang);
      assert.equal(await state(),tried);
    }
    await tap('#fcSettingsLabel');
    await tap('#focusHeader');
    await tap('#focusMenu');
    await tap('#focusClose');
    await tap('#focusHeader');
    assert.equal(await state(),tried);
    const correct=await page.evaluate(()=>q.opts.indexOf(q.ans));
    await page.keyboard.press(String(correct+1));
    assert.equal(await page.locator('#combo').innerText(),'0');
    assert.ok(await page.locator('#solutionMore').isVisible());
    await tap('#solutionMore');
    await page.keyboard.press('Enter');
    assert.notEqual(await state(),tried);
    assert.equal(await page.evaluate(()=>answered),false);
    assert.ok(await page.evaluate(()=>!localStorage.getItem('manaty-function-combo-settings')));
    page.on('dialog',d=>d.accept());
    await tap('#focusMenu');
    await tap('[data-g="tr"]');
    await tap('[data-only="tr"]');
    await tap('#applyScope');
    assert.ok(await page.evaluate(()=>scope.join()===eligible().filter(i=>ST[i][0]==='tr').join()));
    await page.setViewportSize({width:1366,height:768});
    const current=await state();
    for(const id of ['#focusMenu','#focusHeader','#focusHeader','#focusMenu']) await tap(id);
    assert.equal(await state(),current);
    // Resizing from mobile starts with the desktop panel closed.
    assert.ok(await page.locator('#focusBar #rangeOpen').isVisible());
    await tap('#focusMenu');
    assert.ok(await page.locator('#focusNavigation #rangeOpen').isVisible());
    await tap('#focusHeader');
    assert.ok(await page.locator('#focusNavigation').isHidden());
    await tap('#focusBar #rangeOpen');
    await tap('#close');
    await tap('#focusHeader');
    assert.ok(await page.locator('#focusNavigation #rangeOpen').isVisible());
    assert.equal(await state(),current);
    // Select a long typeset example for each stage, using real problem and option markup.
    const count=await page.evaluate(()=>{
      const probe=document.createElement('div');
      probe.style.cssText='position:fixed;visibility:hidden;white-space:nowrap;left:0;top:0';
      document.body.append(probe);
      window.examples=[];
      for(const m of ['rapid','normal']) for(const i of eligible(m)){
        const rows=banks[m][i].slice().sort((a,b)=>b.f.length-a.f.length).slice(0,14);
        probe.innerHTML=rows.map(r=>'<div style="width:max-content">'+math(r.f)+'</div>').join('');
        const widths=[...probe.children].map(node=>node.offsetWidth);
        examples.push([m,rows[widths.indexOf(Math.max(...widths))]]);
      }
      probe.remove();
      return examples.length;
    });
    for(const [width,height] of [[320,568],[375,667],[390,844],[844,390],[768,1024],[1366,768]]){
      await page.setViewportSize({width,height});
      const report=await page.evaluate(()=>{
        const failures=[];
        let outside=0;
        for(const [m,r] of examples){
          mode=m;
          q={...r,opts:[r.ans,...r.wrong.slice(0,3)],chosen:null,wrongChoices:new Set(),status:null};
          answered=hinted=ended=false;
          render();
          if(document.documentElement.scrollWidth>innerWidth+2) failures.push([m,q.stage,'page width']);
          const formulae=document.querySelectorAll('#formula>.math,.answer>.math');
          for(const el of formulae){
            if(el.scrollWidth>el.clientWidth+2) failures.push([m,q.stage,'math overflow']);
            const rect=el.getBoundingClientRect();
            const cropped=[...el.querySelectorAll('span,i,svg')].some(c=>{
              const r=c.getBoundingClientRect();
              return r.width>0&&(r.left<rect.left-3||r.right>rect.right+3);
            });
            if(cropped)failures.push([m,q.stage,'nested math']);
          }
          if(document.querySelector('#answers').getBoundingClientRect().bottom+scrollY>innerHeight+1) outside++;
        }
        return {failures,outside};
      });
      assert.deepEqual(report.failures,[],'width '+width+' '+JSON.stringify(report.failures));
      console.log(width+' × '+height, count+' questions, '+report.outside+' need vertical scrolling for choices');
      if(width>=375)assert.equal(report.outside,0);
    }
    await visit('?teacher=1');
    assert.equal(await page.locator('#fcLesson').isVisible(),true);
    assert.equal(await page.locator('#achievementRules').isVisible(),false);
    assert.deepEqual(errors,[]);
    console.log('FUNCTION COMBO workspace PASS');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

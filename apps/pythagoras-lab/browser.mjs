// Run from repository root after starting a local HTTP server:
 // PYTHAGORAS_URL=http://127.0.0.1:8000/apps/pythagoras-lab/ node apps/pythagoras-lab/browser.mjs
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
const url=process.env.PYTHAGORAS_URL || 'http://127.0.0.1:8000/apps/pythagoras-lab/';
const sizes=[[320,568],[375,667],[390,844],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]];
const expected=['E04','J04','H03','U03','X02'];
const report=[];
for(const [name,engine] of [['Chromium',chromium],['WebKit',webkit]]){
  const browser=await engine.launch();
  try {
    for(const [width,height] of sizes){
      const page=await browser.newPage({viewport:{width,height}});
      const errors=[]; page.on('pageerror',e=>errors.push(e.message));
      try {
        await page.goto(url); await page.locator('#position').waitFor();
        const measure=async context=>{
          const m=await page.evaluate(()=>{
            const b=document.querySelector('#diagram').getBoundingClientRect();
            return {documentWidth:document.documentElement.scrollWidth,viewport:innerWidth,diagramWidth:Math.round(b.width),diagramHeight:Math.round(b.height),navBottom:Math.round(document.querySelector('.bottom').getBoundingClientRect().bottom)};
          });
          assert.ok(m.documentWidth<=m.viewport,context+' horizontal overflow');
          assert.ok(m.diagramWidth>0&&m.diagramHeight>0,context+' missing diagram');
          report.push({name,width,height,context,...m});
        };
        for(const locale of ['ja','en']){
          await page.locator('#locale').selectOption(locale);
          for(const [i,id] of ['E','J','H','U','X'].entries()){
            await page.locator('#levels button[data-id="'+id+'"]').click();
            const picker=page.locator('#stagePicker');
            if(await picker.isVisible()) await picker.selectOption(expected[i]);
            else await page.locator('#stageList button').last().click();
            assert.ok((await page.locator('#stageId').innerText()).endsWith(expected[i]));
            await page.locator('#theme').click();
            await measure(locale+' '+id+' normal');
            await page.locator('#present').click();
            if(await page.locator('#flip').isVisible()) await page.locator('#flip').click();
            assert.ok((await page.locator('#stageId').innerText()).endsWith(expected[i]));
            await measure(locale+' '+id+' presentation');
            await page.keyboard.press('Escape');
            assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('presentation')),false);
          }
          await page.locator('#home').click();
          assert.equal(await page.locator('#prev').isDisabled(),true);
          for(let i=2;i<=16;i++){
            await page.locator('#next').click();
            assert.equal(await page.locator('#position').innerText(),i+' / 16');
          }
          assert.equal(await page.locator('#next').isDisabled(),true);
          for(let i=15;i>=1;i--){
            await page.locator('#prev').click();
            assert.equal(await page.locator('#position').innerText(),i+' / 16');
          }
        }
        assert.deepEqual(errors,[]);
      }finally{await page.close();}
    }
  }finally{await browser.close();}
}
console.log(JSON.stringify(report,null,2));

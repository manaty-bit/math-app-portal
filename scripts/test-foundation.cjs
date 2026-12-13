'use strict';
// All gates run, failure is retained. Existing suites are not marked as expected failures.
const {spawnSync}=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),dir=process.env.QA_ARTIFACTS||path.join(root,'qa-artifacts');fs.mkdirSync(dir,{recursive:true});
const gates=[['catalog','python3',['scripts/validate.py']],['release','node',['scripts/test-release-contract.cjs']],['seo','node',['scripts/generate-seo.cjs','--check']],['engine','node',['tools/manaty-engine/test.cjs']],['session','node',['tools/manaty-engine/test-practice-session.cjs']],['root-math','node',['apps/square-root-lab/test.cjs']],['measurements','node',['scripts/test-browser-checks.cjs']],['portal','node',['scripts/test-portal-browser.cjs']],['recent','node',['scripts/test-recent-browser.cjs']],['root-browser','node',['tools/manaty-engine/root-browser.cjs']]];
const results=[];
for(const [id,command,args] of gates){const r=spawnSync(command,args,{cwd:root,encoding:'utf8',timeout:300000,env:{...process.env,QA_ARTIFACTS:dir,ROOT_SCREENSHOTS:path.join(dir,'root')}});fs.writeFileSync(path.join(dir,id+'.log'),(r.stdout||'')+(r.stderr||'')+(r.error?.message||''));results.push({id,status:r.status===0?'pass':'fail',exit:r.status,signal:r.signal});console.log(id,results.at(-1).status);}
fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(results,null,2));if(results.some(r=>r.status!=='pass'))process.exitCode=1;

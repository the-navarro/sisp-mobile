const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>typeof trFinMaybe==='function'&&typeof startCase==='function');await p.waitForTimeout(1500);
await p.evaluate(()=>{META.onb=1;META.pl={n:'T',g:'f'};META.ams=1;META.am='solo';
 ['c0','c3','e1'].forEach(i=>META.done[i]=1);['r1','r2'].forEach(i=>RQM().done[i]=3);TLM().done.t1=3;
 delete META.trfin;ARQ=1;RQT=6;MENU=1;render()});
async function st(l){console.log(l,JSON.stringify(await p.evaluate(()=>({trfin:!!document.getElementById('trfin'),parent:(document.getElementById('trfin')||{parentNode:{}}).parentNode.id,btns:[...document.querySelectorAll('#trfin button')].map(b=>b.textContent.trim().slice(0,30)),lb:(document.getElementById('trflb')||{}).textContent,txt:[...document.querySelectorAll('#trfin .trfs')].map(e=>e.textContent.length)}))),errs.length?errs.slice(-2):'')}
await p.evaluate(()=>trCity(0));await p.waitForTimeout(900);await st('open');
await p.evaluate(()=>trFinAtender());await p.waitForTimeout(600);await st('atendeu');
await p.evaluate(()=>{render()});await st('apos render()');
await p.evaluate(()=>{const a=document.getElementById('app');console.log;});
// simula app reconstruido: remove o no sem trFinX
await p.evaluate(()=>{document.getElementById('trfin').remove()});await st('no removido');
await p.evaluate(()=>{trCity(0)});await p.waitForTimeout(1000);await st('reabriu');
await p.evaluate(()=>trFinAtender());await p.waitForTimeout(1000);await st('atendeu de novo');
await p.waitForTimeout(45000);await st('apos 45s');
await b.close()})()

/* uso: node filmar.js <tipo r|t|e|c> <pasta de saída> <início> <fim> <quadros por segundo> [escala] */
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const[,,k,out,a,b,fps,esc='2']=process.argv,P=path.resolve(__dirname,'..');fs.mkdirSync(out,{recursive:true});
const br=await chromium.launch(),p=await br.newPage({viewport:{width:390,height:844},deviceScaleFactor:+esc});p.on('pageerror',e=>console.log('ERRO',e.message));
await p.addInitScript(()=>{window.MV_TESTE={}});
await p.route('http://t.test/**',r=>{const f=P+'/'+(new URL(r.request().url()).pathname.slice(1)||'index.html');fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404,body:''})});
await p.goto('http://t.test/index.html');await p.waitForTimeout(900);
await p.evaluate(s=>window.MV_TESTE.ev(s),fs.readFileSync(__dirname+'/sim.js','utf8'));await p.evaluate(()=>SIM.ini());
const i0=Math.round(a*fps),i1=Math.round(b*fps);for(let i=i0;i<i1;i++){await p.evaluate(([k,t])=>SIM.q(k,t),[k,i/fps]);await p.screenshot({path:`${out}/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92})}
await br.close()})();

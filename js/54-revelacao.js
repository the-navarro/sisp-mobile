/* Revelação da informante (dados em casos/revelacao.js).
   Etapas: ligação da Corregedora (lig1) → caderno de pagamentos (cad) → acusação (acu) → ligação da Regina (lig2) → fim.
   Por enquanto abre pelo botão provisório "Revelação (teste)" no Dossiê, considerando todos os vazamentos.
   Quando A Noite do Farol Branco existir, chamar revAbrir() ao fim dela (e tirar o botão de teste). */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tit=()=>{const g=(typeof plv==='function'&&plv().g)||'f';return g==='f'?'Delegada':g==='n'?'Delegade':'Delegado'};
const fmt=s=>E(s).replace(/\{T\}/g,tit());
/* retrato da Corregedora Leonor Bittencourt */
PDX.leonor={e:'hooded',n:'pointed',b:'arch',bt:.9,lp:1,mw:.95,sp:7.8,sk:'#c99a76',sh:'#a87a56',hc:'#d8d4ce',hs:'short',bg:['#1f2a3a','#080c14'],deco:'',out:'suit',oc:'#23262e',oc2:'#7a2a3a',ic:'#3a2a1c',age:58,g:'rect',ex:['earr','lipstick:#8a3a44'],ms:.4};
try{VFEM.add('leonor')}catch(e){}
const face=(k,s,cl)=>`<span class="dsfc ${cl||''}" style="width:${s}px;height:${s}px">${k==='marcos'||k==='beatriz'?ptAv(k,s,'n'):av(k,s,0)}</span>`;
const nodes=()=>{try{return trNodes()}catch(e){return []}};
const feito=id=>{const n=nodes().find(x=>x.id===id);return !!(n&&n.done)};
const nomeCaso=id=>{const n=nodes().find(x=>x.id===id);return n?n.t:''};
let R=null; // {st, on, sel, att:[], msg, teste}
const vz=()=>R&&R.teste?DOS.vz:DOS.vz.filter(v=>feito(v.caso));
const fora=k=>vz().some(v=>v.quem[k]&&!v.quem[k][0]);
const susN=k=>{const s=DOS.sus.find(x=>x.k===k);return s?s.n:k};

window.revAbrir=teste=>{R={st:'lig1',on:0,sel:null,att:[],msg:'',teste:!!teste};try{AU.fx('chime')}catch(e){}draw()};
window.revAtender=()=>{if(!R)return;R.on=1;try{AU.fx('tick')}catch(e){}draw()};
window.revIr=st=>{if(!R)return;R.st=st;R.on=st==='lig2'?0:R.on;R.msg='';if(st==='lig2'){try{AU.fx('chime')}catch(e){}}draw();const b=document.querySelector('#revov .rvbd');if(b)b.scrollTop=0};
window.revSel=k=>{if(!R||fora(k))return;R.sel=k;R.msg='';draw()};
window.revAnexo=id=>{if(!R)return;const i=R.att.indexOf(id);if(i>=0)R.att.splice(i,1);else if(R.att.length<3)R.att.push(id);R.msg='';draw()};
window.revAcusar=()=>{if(!R)return;const A=REV.acu;setTimeout(()=>{const b=document.querySelector('#revov .rvbd');if(b)b.scrollTop=0},0);
 if(!R.sel){R.msg='Escolha quem avisava a Boreal.';draw();return}
 if(R.att.length<3){R.msg='Anexe 3 provas do seu dossiê.';draw();return}
 if(R.sel!==A.certo){R.msg=A.errado[R.sel]||A.errado._;draw();return}
 if(!R.att.includes('cad')){R.msg=A.semCaderno;draw();return}
 META.rev={fim:Date.now()};try{msave()}catch(e){}revIr('lig2')};
window.revFechar=()=>{R=null;draw()};

function ligacao(id,nome,cargo,txt,prox,rot){
 if(!R.on)return `<div class=rvcall><div class=mut>CHAMADA RECEBIDA</div><div class=rvring>${av(id,110,0)}</div><h2>${E(nome)}</h2><p class=mut>${E(cargo)}</p><button class=rvatn onclick="revAtender()">Atender</button></div>`;
 return `<div class=ponwrap><div class=pontop><span class=ponav>${av(id,44,0)}</span><div><b>${E(nome)}</b><small>${E(cargo)} · chamada em andamento</small></div></div>
 <div class=ponth>${txt.map((t,i)=>`<div class=ponb style="animation-delay:${.3+i*1.1}s">${fmt(t)}</div>`).join('')}</div>
 <div class=ponbt style="animation-delay:${.5+txt.length*1.1}s"><button class=ponbtn onclick="${prox}">${rot}</button></div></div>`}
function caderno(){const C=REV.cad,ids=DOS.vz.map(v=>v.caso);
 return `<div class=dsw><div class=dshd><b>${E(C.tit)}<small>${E(C.sub)}</small></b></div><div class="dsbd rvbd"><div class=rvpap>
 ${C.linhas.map(l=>{const i=ids.indexOf(l.caso),v=DOS.vz[i];return `<div class=rvln><div class=rvdt>${v?'aviso: '+E(v.tl[1]):''}</div><div class=rvtx>${E(l.txt)}<small>Vazamento ${i+1} · ${E(nomeCaso(l.caso))}</small></div><div class=rvvl>${E(l.val)}<b>${E(l.a)}</b></div></div>`}).join('')}
 <p class=rvnota>${E(C.nota)}</p></div><button class=ponbtn style="width:100%;margin-top:14px" onclick="revIr('acu')">Fazer a acusação</button></div></div>`}
function acusacao(){const dz=(META.dos&&META.dos.dz)||{},cids=(typeof trCities==='function'?trCities():[]);
 const pal=cids.filter(c=>dz[c.id]).map(c=>`${E(c.n)}: ${E(susN(dz[c.id]))}`);
 const prov=[{id:'cad',ic:'📒',t:'Caderno de pagamentos',s:'Farol Branco · pagamentos a "R.V."'}].concat(vz().map(v=>{const i=DOS.vz.indexOf(v);return {id:v.caso,ic:'📄',t:`Vazamento ${i+1} · ${v.tit}`,s:`Relatório ${v.tl[0]} → aviso ${v.tl[1]}`}}));
 return `<div class=dsw><span class=dsst>CONFIDENCIAL<br>CORREGEDORIA</span><div class=dshd><b>Quem avisava a Boreal?<small>Santos · acusação final</small></b></div><div class="dsbd rvbd">
 <p class=ponint>Escolha o suspeito e anexe 3 provas do seu dossiê (${R.att.length} de 3).</p>
 ${R.msg?`<div class=rvmsg style="margin:0 0 12px">${E(R.msg)}</div>`:''}
 <div class=rvsus>${DOS.sus.map(s=>{const f=fora(s.k);return `<button class="${f?'off':''}${R.sel===s.k?' sel':''}" onclick="revSel('${s.k}')" ${f?'disabled':''}>${face(s.k,54,f?'off':'')}<span>${E(s.n.startsWith('Dr.')?s.n:s.n.split(' ')[0])}</span></button>`}).join('')}</div>
 ${prov.map(p=>`<button class="rvslot${R.att.includes(p.id)?' on':''}" onclick="revAnexo('${p.id}')"><span>${p.ic}</span><span><b>${E(p.t)}</b><small>${E(p.s)}</small></span><i>${R.att.includes(p.id)?'✓':'+'}</i></button>`).join('')}
 ${pal.length?`<div class=rvhist><b>Os seus palpites</b><br>${pal.join(' · ')}</div>`:''}
 <button class=rvacu onclick="revAcusar()">ACUSAR</button></div></div>`}
function fim(){return `<div class=ponwrap><div class=pontop><span class=ponav>${av('leonor',44,0)}</span><div><b>${E(REV.corr.n)}</b><small>${E(REV.corr.c)}</small></div></div>
 <div class=ponth>${REV.fim.map((t,i)=>`<div class=ponb style="animation-delay:${.3+i*1}s">${fmt(t)}</div>`).join('')}<div class=rvfim style="animation-delay:${.4+REV.fim.length}s">CASO BOREAL<br>ENCERRADO</div></div>
 <div class=ponbt style="animation-delay:${.8+REV.fim.length}s"><button class=ponbtn onclick="revFechar()">Fechar</button></div></div>`}
function draw(){let el=document.getElementById('revov');
 if(!R||(typeof MENU!=='undefined'&&!MENU)){if(el)el.remove();R=null;return}
 if(!el){el=document.createElement('div');el.id='revov';el.setAttribute('role','dialog');document.body.appendChild(el)}
 const C=REV.corr;
 el.innerHTML=R.st==='lig1'?ligacao(C.id,C.n,C.c,REV.lig1,"revIr('cad')",'Abrir o caderno'):R.st==='cad'?caderno():R.st==='acu'?acusacao():R.st==='lig2'?ligacao('chefe','Regina Vaz','Superintendente',REV.lig2,"revIr('fim')",'Encerrar a ligação'):fim()}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(R)draw()}catch(e){}return r}}
/* botão provisório no Dossiê, enquanto A Noite do Farol Branco não existe */
window.revBtn=()=>`<button class=ponx style="color:#f0c75e" onclick="dosFechar();revAbrir(1)">▶ Teste</button>`;

document.head.insertAdjacentHTML('beforeend',`<style>
#revov{position:fixed;inset:0;z-index:1900;background:rgba(5,7,11,.86);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);display:flex;justify-content:center;align-items:center;padding:14px;color:#e8edf5}
.rvcall{text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px}.rvcall h2{margin:8px 0 0}
.rvring{border-radius:50%;overflow:hidden;width:110px;height:110px;margin:14px 0;box-shadow:0 0 0 6px #f0c75e33;animation:rvpul 1.4s ease-in-out infinite}
@keyframes rvpul{50%{box-shadow:0 0 0 14px #f0c75e11}}
.rvatn{margin-top:18px;border:0;border-radius:40px;padding:14px 40px;font:700 16px var(--ty,system-ui);background:#3fbf72;color:#06200f;cursor:pointer}
.rvpap{background:#efe8da;color:#2a241a;border-radius:6px;padding:14px 12px;box-shadow:0 8px 20px #0008;font-family:Georgia,serif;background-image:repeating-linear-gradient(#efe8da 0 27px,#d9cfbd 27px 28px)}
.rvln{display:grid;grid-template-columns:70px 1fr auto;gap:8px;padding:7px 0;border-bottom:1px dashed #b9ab8c;font-size:13px;align-items:start}
.rvdt{font-size:10.5px;color:#7a6a4a;font-style:italic}.rvtx small{display:block;font:600 10.5px system-ui;color:#8a6a3a;margin-top:2px}
.rvvl{text-align:right;font-weight:700;white-space:nowrap}.rvvl b{display:block;color:#a0302a;font-size:14px}
.rvnota{margin:12px 0 0;font-style:italic;color:#5a4a2a;font-size:13px}
.rvsus{display:flex;justify-content:space-between;gap:4px;margin-bottom:12px}
.rvsus button{flex:1;border:0;background:none;color:#cfd8e0;font:600 11px system-ui;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;padding:0}
.rvsus button.sel{color:#f0c75e}.rvsus button.sel .dsfc{outline:3px solid #f0c75e;outline-offset:2px}.rvsus button.off{opacity:.45;cursor:default}
.rvslot{display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:#ffffff08;border:1px dashed #ffffff30;color:inherit;border-radius:12px;padding:9px 11px;margin-bottom:7px;font:inherit;cursor:pointer}
.rvslot.on{background:#1c1a12;border:1px solid #f0c75e88}.rvslot>span:first-child{font-size:20px}.rvslot span:nth-child(2){flex:1}.rvslot b{display:block;font-size:13.5px}.rvslot small{color:#b9a77a;font-size:11.5px}.rvslot i{font-style:normal;font-weight:800;color:#f0c75e}
.rvhist{background:#121a22;border-radius:12px;padding:10px 12px;font-size:12.5px;line-height:1.6;margin-top:6px}.rvhist b{color:#f0c75e}
.rvmsg{margin-top:10px;background:#2a1a1a;border:1px solid #e2645f66;border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.45}
.rvacu{display:block;width:100%;margin-top:12px;border:0;border-radius:12px;padding:14px;font:800 15px system-ui;letter-spacing:.06em;background:#c0392b;color:#fff;cursor:pointer}
.rvfim{align-self:center;margin:14px 0 6px;transform:rotate(-6deg);border:3px solid #3fbf72;color:#3fbf72;font:900 16px/1.2 system-ui;letter-spacing:.14em;padding:8px 14px;border-radius:6px;text-align:center;animation:dscar .6s cubic-bezier(.2,1.6,.4,1) both}
</style>`);
})();

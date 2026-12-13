/* Revelação da informante (dados em casos/revelacao.js).
   Etapas: ligação da Corregedora (lig1) → caderno de pagamentos (cad) → acusação (acu) → ligação da Regina (lig2) → fim.
   Abre no fim de A Noite do Farol Branco: depois do epílogo, o delegado desce ao túnel e, ao pegar o caderno, casos/reservado-e5.js chama revAbrir(). */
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
/* apagado na acusação: quem o jogador riscou no dossiê (continua podendo ser escolhido) */
const fora=k=>!!(META.dos&&META.dos.risc&&META.dos.risc[k]);
const susN=k=>{const s=DOS.sus.find(x=>x.k===k);return s?s.n:k};

/* voz das ligações: parte 1 (com Delegado/Delegada) e parte 2, com o mesmo filtro de telefone das ligações de fim de cidade */
let AUD=null,TM=[];
function vozA(src){const a=new Audio(src);a.preload='auto';a.volume=.9;try{AU.init();const x=AU.x;if(x&&x.state==='suspended')x.resume();if(!x||!AU.mg)throw 0;const sc=x.createMediaElementSource(a),hp=x.createBiquadFilter(),lp=x.createBiquadFilter();hp.type='highpass';hp.frequency.value=260;lp.type='lowpass';lp.frequency.value=3600;sc.connect(hp);hp.connect(lp);lp.connect(AU.mg)}catch(e){a.volume=.9}return a}
function pararVoz(){TM.forEach(clearTimeout);TM=[];if(AUD){try{AUD.pause();AUD.removeAttribute('src');AUD.load()}catch(e){}AUD=null}}
function mostrar(i){if(!R)return;R.show=Math.max(R.show,i);const el=document.getElementById('rvb'+i);if(el)el.style.display='block';const th=document.querySelector('#revov .ponth');if(th)th.scrollTop=th.scrollHeight}
function pronto(){if(!R)return;pararVoz();R.done=1;R.show=99;draw()}
function semVoz(n){for(let i=0;i<n;i++)TM.push(setTimeout(()=>mostrar(i),300+i*1100));TM.push(setTimeout(pronto,300+n*1100))}
function tocar(src,meta,fim,falha){const a=vozA(src);AUD=a;let ok=0;const fb=setTimeout(()=>{if(!ok){ok=1;falha()}},3000);
 a.addEventListener('loadedmetadata',()=>{if(ok)return;ok=1;clearTimeout(fb);meta(a.duration)});
 a.addEventListener('error',()=>{clearTimeout(fb);if(AUD===a)falha()});a.addEventListener('ended',()=>{if(AUD===a)fim()});
 const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{clearTimeout(fb);if(AUD===a)falha()})}
function iniciarVoz(pref,n){pararVoz();const fem=(typeof plv==='function'&&plv().g)==='f';let caiu=0;const falha=()=>{if(caiu)return;caiu=1;pararVoz();semVoz(n)};
 mostrar(0);
 tocar(`assets/voz/rev_${pref}_1${fem?'_a':''}.mp3`,()=>{},()=>tocar(`assets/voz/rev_${pref}_2.mp3`,d=>{const st=(isFinite(d)&&d>1?d:6)/Math.max(1,n-1);for(let i=1;i<n;i++)TM.push(setTimeout(()=>mostrar(i),(i-1)*st*1000))},()=>TM.push(setTimeout(pronto,600)),falha),falha)}
window.revPular=()=>pronto();
/* provas a anexar: 3, ou menos se o dossiê ainda não tem tantas (o caderno + os vazamentos de casos concluídos) */
const nec=()=>Math.max(1,Math.min(3,1+vz().length));
/* progresso gravado: META.rev={ini,st,end,fim}. Quem fechou o jogo no meio retoma pelo botão do Dossiê */
const rsv=st=>{if(R&&R.teste)return;try{META.rev=META.rev||{};if(!META.rev.ini)META.rev.ini=Date.now();if(st)META.rev.st=st;if(st==='fim')META.rev.end=1;msave()}catch(e){}};
window.revPend=()=>{const r=META.rev;return !!(r&&r.ini&&!r.end)};
window.revAbrir=teste=>{R={st:'lig1',on:0,sel:null,att:[],msg:'',teste:!!teste};rsv('lig1');try{AU.fx('chime')}catch(e){}draw()};
window.revRetomar=()=>{if(!revPend()||R)return;const r=META.rev;R={st:r.fim&&(!r.st||r.st==='lig1'||r.st==='cad'||r.st==='acu')?'lig2':(r.st||'lig1'),on:0,sel:null,att:[],msg:'',teste:false};try{AU.fx('chime')}catch(e){}draw()};
window.revAtender=()=>{if(!R)return;R.on=1;R.show=-1;R.done=0;try{AU.fx('tick')}catch(e){}draw();const l=R.st==='lig1';iniciarVoz(l?'leonor':'regina',(l?REV.lig1:REV.lig2).length)};
window.revIr=st=>{if(!R)return;pararVoz();R.done=0;R.show=-1;R.st=st;R.on=st==='lig2'?0:R.on;R.msg='';rsv(st);if(st==='lig2'){try{AU.fx('chime')}catch(e){}}draw();const b=document.querySelector('#revov .rvbd');if(b)b.scrollTop=0};
window.revSel=k=>{if(!R)return;R.sel=k;R.msg='';draw()};
window.revAnexo=id=>{if(!R)return;const i=R.att.indexOf(id);if(i>=0)R.att.splice(i,1);else if(R.att.length<nec())R.att.push(id);R.msg='';draw()};
window.revAcusar=()=>{if(!R)return;const A=REV.acu;setTimeout(()=>{const b=document.querySelector('#revov .rvbd');if(b)b.scrollTop=0},0);
 if(!R.sel){R.msg='Escolha quem avisava a Boreal.';draw();return}
 if(R.att.length<nec()){R.msg='Anexe '+(nec()===1?'a prova':nec()+' provas')+' do seu dossiê.';draw();return}
 if(R.sel!==A.certo){R.msg=A.errado[R.sel]||A.errado._;draw();return}
 if(!R.att.includes('cad')){R.msg=A.semCaderno;draw();return}
 META.rev=Object.assign(META.rev||{},{fim:Date.now()});try{msave()}catch(e){}revIr('lig2')};
window.revFechar=()=>{pararVoz();R=null;draw()};

function ligacao(id,nome,cargo,txt,prox,rot){
 if(!R.on)return `<div class=rvcall><div class=mut>CHAMADA RECEBIDA</div><div class=rvring>${av(id,110,0)}</div><h2>${E(nome)}</h2><p class=mut>${E(cargo)}</p><button class=rvatn onclick="revAtender()">Atender</button></div>`;
 return `<div class=ponwrap><div class=pontop><span class=ponav>${av(id,44,0)}</span><div><b>${E(nome)}</b><small>${E(cargo)} · chamada em andamento</small></div></div>
 <div class=ponth>${txt.map((t,i)=>`<div class=ponb id=rvb${i} style="display:${i<=R.show?'block':'none'}${i<=R.show?';animation:none':''}">${fmt(t)}</div>`).join('')}</div>
 <div class=ponbt>${R.done?`<button class=ponbtn onclick="${prox}">${rot}</button>`:`<button class="ponbtn gh" onclick="revPular()">Pular ›</button>`}</div></div>`}
function caderno(){const C=REV.cad,ids=DOS.vz.map(v=>v.caso);
 return `<div class=dsw><div class=dshd><b>${E(C.tit)}<small>${E(C.sub)}</small></b></div><div class="dsbd rvbd"><div class=rvpap><img class=rvlogo src="assets/boreal/boreal_mono.webp" alt="" onerror="this.remove()">
 ${C.linhas.map(l=>{const i=ids.indexOf(l.caso),v=DOS.vz[i];return `<div class=rvln><div class=rvdt>${v?'aviso: '+E(v.tl[1]):''}</div><div class=rvtx>${E(l.txt)}<small>Vazamento ${i+1} · ${E(nomeCaso(l.caso))}</small></div><div class=rvvl>${E(l.val)}<b>${E(l.a)}</b></div></div>`}).join('')}
 <p class=rvnota>${E(C.nota)}</p></div><button class=ponbtn style="width:100%;margin-top:14px" onclick="revIr('acu')">Fazer a acusação</button></div></div>`}
function acusacao(){const dz=(META.dos&&META.dos.dz)||{},cids=(typeof trCities==='function'?trCities():[]);
 const pal=cids.filter(c=>dz[c.id]).map(c=>`${E(c.n)}: ${E(susN(dz[c.id]))}`);
 const prov=[{id:'cad',ic:'📒',t:'Caderno de pagamentos',s:'Farol Branco · pagamentos a "R.V."'}].concat(vz().map(v=>{const i=DOS.vz.indexOf(v);return {id:v.caso,ic:'📄',t:`Vazamento ${i+1} · ${v.tit}`,s:`Relatório ${v.tl[0]} → aviso ${v.tl[1]}`}}));
 return `<div class=dsw><span class=dsst>CONFIDENCIAL<br>CORREGEDORIA</span><div class=dshd><b>Quem avisava a Boreal?<small>Santos · acusação final</small></b></div><div class="dsbd rvbd">
 <p class=ponint>Escolha o suspeito e anexe ${nec()===1?'a prova':nec()+' provas'} do seu dossiê (${R.att.length} de ${nec()}).</p>
 ${R.msg?`<div class=rvmsg style="margin:0 0 12px">${E(R.msg)}</div>`:''}
 <div class=rvsus>${DOS.sus.map(s=>{const f=fora(s.k);return `<button class="${f?'off':''}${R.sel===s.k?' sel':''}" onclick="revSel('${s.k}')">${face(s.k,54,f?'off':'')}<span>${E(s.n.startsWith('Dr.')?s.n:s.n.split(' ')[0])}</span></button>`}).join('')}</div>
 ${prov.map(p=>`<button class="rvslot${R.att.includes(p.id)?' on':''}" onclick="revAnexo('${p.id}')"><span>${p.ic}</span><span><b>${E(p.t)}</b><small>${E(p.s)}</small></span><i>${R.att.includes(p.id)?'✓':'+'}</i></button>`).join('')}
 ${pal.length?`<div class=rvhist><b>Os seus palpites</b><br>${pal.join(' · ')}</div>`:''}
 <button class=rvacu onclick="revAcusar()">ACUSAR</button></div></div>`}
function fim(){return `<div class=ponwrap><div class=pontop><span class=ponav>${av('leonor',44,0)}</span><div><b>${E(REV.corr.n)}</b><small>${E(REV.corr.c)}</small></div></div>
 <div class=ponth>${REV.fim.map((t,i)=>`<div class=ponb style="animation-delay:${.3+i*1}s">${fmt(t)}</div>`).join('')}<div class=rvfim style="animation-delay:${.4+REV.fim.length}s">CASO BOREAL<br>ENCERRADO</div></div>
 <div class=ponbt style="animation-delay:${.8+REV.fim.length}s"><button class=ponbtn onclick="revFechar()">Fechar</button></div></div>`}
function draw(){let el=document.getElementById('revov');
 if(!R||(typeof MENU!=='undefined'&&!MENU)){if(el)el.remove();if(R||AUD)pararVoz();R=null;return}
 if(!el){el=document.createElement('div');el.id='revov';el.setAttribute('role','dialog');document.body.appendChild(el)}
 const C=REV.corr;
 el.innerHTML=R.st==='lig1'?ligacao(C.id,C.n,C.c,REV.lig1,"revIr('cad')",'Abrir o caderno'):R.st==='cad'?caderno():R.st==='acu'?acusacao():R.st==='lig2'?ligacao('chefe','Regina Vaz','Superintendente',REV.lig2,"revIr('fim')",'Encerrar a ligação'):fim()}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(R)draw()}catch(e){}return r}}

document.head.insertAdjacentHTML('beforeend',`<style>
#revov{position:fixed;inset:0;z-index:1900;background:rgba(5,7,11,.86);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);display:flex;justify-content:center;align-items:center;padding:14px;color:#e8edf5}
.rvcall{text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px}.rvcall h2{margin:8px 0 0}
.rvring{border-radius:50%;overflow:hidden;width:110px;height:110px;margin:14px 0;box-shadow:0 0 0 6px #f0c75e33;animation:rvpul 1.4s ease-in-out infinite}
@keyframes rvpul{50%{box-shadow:0 0 0 14px #f0c75e11}}
.rvatn{margin-top:18px;border:0;border-radius:40px;padding:14px 40px;font:700 16px var(--ty,system-ui);background:#3fbf72;color:#06200f;cursor:pointer}
.rvlogo{display:block;width:110px;margin:-4px auto 6px;opacity:.75}.rvpap{background:#efe8da;color:#2a241a;border-radius:6px;padding:14px 12px;box-shadow:0 8px 20px #0008;font-family:Georgia,serif;background-image:repeating-linear-gradient(#efe8da 0 27px,#d9cfbd 27px 28px)}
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

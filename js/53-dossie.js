/* Dossiê dos Vazamentos (dados em casos/dossie.js).
   - Depois da ligação de fim de Tiradentes, a Corregedoria (número desconhecido) manda uma mensagem e abre o dossiê.
   - Cada caso concluído com vazamento entra no dossiê com o carimbo NOVO.
   - Abas: Vazamentos (ficha com linha do tempo e quem sabia; tocar num rosto explica), Suspeitos (polaroides,
     "Desconfio" uma vez por cidade), A rede (por onde as peças passaram) e Contato (mensagens da Corregedoria).
   Estado em META.dos: ini (dossiê aberto), vis (vazamentos já vistos), ct (mensagens da Corregedoria recebidas),
   ctl (quantas já lidas), dz (palpite "Desconfio" por cidade), risc (suspeitos que o jogador riscou: k → vazamento).
   Quem risca é o jogador: ele escolhe o vazamento que prova que a pessoa não sabia. */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const st=()=>{META.dos=META.dos||{};const d=META.dos;d.vis=d.vis||{};d.ct=d.ct||{};d.dz=d.dz||{};d.risc=d.risc||{};d.ctl=d.ctl||0;return d};
const sv=()=>{try{msave()}catch(e){}};
const tit=()=>{const g=(typeof plv==='function'&&plv().g)||'f';return g==='f'?'Delegada':g==='n'?'Delegade':'Delegado'};
const fmt=s=>E(s).replace(/\{T\}/g,tit());
/* retrato da escrivã júnior Malu Rangel (25 anos): coque duplo castanho, sardas, fones com fio, jaqueta jeans e camiseta branca */
PDX.malu={e:'almond',n:'button',b:'arch',bt:.7,lp:1,mw:.85,sp:7.8,sk:'#d9b496',sh:'#b69273',hc:'#5a3622',hs:'coques',bg:['#2a1f3a','#0c0814'],deco:'ledger',out:'jjeansb',oc:'#4f74a8',oc2:'#f2c14e',ic:'#3a2a1c',age:22,g:'',ex:['earbuds','blushs','frecklesc','sorriso','lipstick:#d8648a'],ms:0};
try{VFEM.add('malu')}catch(e){}
const nodes=()=>{try{return trNodes()}catch(e){return []}};
const feito=id=>{const n=nodes().find(x=>x.id===id);return !!(n&&n.done)};
const noCaso=id=>nodes().find(x=>x.id===id)||null;
const aberto=()=>!!st().ini;
/* vazamentos registrados, na ordem da trilha */
const regs=()=>aberto()?DOS.vz.filter(v=>feito(v.caso)):[];
/* quem o jogador riscou da lista, e por qual vazamento */
const excl=k=>{const c=st().risc[k];return c?DOS.vz.find(v=>v.caso===c)||null:null};
const novos=()=>regs().filter(v=>!st().vis[v.caso]).length;
const ctNaoLidas=()=>{const L=ctLista();return Math.max(0,L.length-st().ctl)};
const ctLista=()=>{const d=st(),L=[];['tir','nf','pir','bh'].forEach(c=>{if(d.ct[c]&&DOS.contato[c])L.push(c)});return L};
const cidN=id=>{try{const c=trCities().find(x=>x.id===id);return c?c.n:id}catch(e){return id}};
const cidAtual=()=>{const n=(typeof trNext==='function'&&trNext())||nodes()[nodes().length-1];return n&&n.city?n.city:null};

/* rostos: parceiros pelos retratos dos parceiros, os outros pelos retratos do jogo */
function face(k,s,cl){let h;
 if(k==='marcos'||k==='beatriz'){try{h=ptAv(k,s,'n')}catch(e){h=''}}
 else h=av(k,s,0);
 return `<span class="dsfc ${cl||''}" style="width:${s}px;height:${s}px">${h}</span>`}
const susN=k=>{const s=DOS.sus.find(x=>x.k===k);return s?fmt(s.n):k};
const susC=k=>{const s=DOS.sus.find(x=>x.k===k);return s?s.c:''};
/* na ficha de abertura dos casos comuns da trilha: quem autuou o inquérito (a Malu, ou o plantão durante a ausência dela) */
const FERIAS=['r2']; // curso de dois dias da Malu em BH (só o caso rápido O Relógio da Praça, que não tem ficha de abertura)
window.odAut=()=>{try{if(!C||!nodes().some(n=>n.id===C.id))return '';const f=FERIAS.includes(C.id);
 return `<div class=odaut>${face('malu',30,f?'dim':'')}<span>${f?'Autuado pelo plantão<small>A escrivã Malu Rangel está num curso</small>':'Autuado por Malu Rangel<small>Escrivã júnior da Superintendência</small>'}</span></div>`}catch(e){return ''}};

let D=null; // {tab, sh:{v,k}} dossiê aberto | {msg:cidade} mensagem da Corregedoria
window.dosAberto=aberto;
window.dosAbrir=tab=>{if(!aberto())return;D={tab:tab||'vz'};draw()};
window.dosTab=t=>{if(!D)return;D.tab=t;D.sh=null;D.vm=null;if(t==='ct'){st().ctl=ctLista().length;sv()}draw()};
window.dosFace=(i,k)=>{if(!D)return;D.sh={v:i,k};draw()};
window.dosSh=()=>{if(D){D.sh=null;draw()}};
window.dosDz=k=>{const c=cidAtual();if(!c)return;const d=st();if(d.dz[c.id]===k)delete d.dz[c.id];else d.dz[c.id]=k;sv();draw()};
window.dosRisc=k=>{if(!D)return;D.rk={k,msg:''};draw()};
window.dosRiscX=()=>{if(D){D.rk=null;draw()}};
window.dosRiscar=(k,caso)=>{if(!D)return;const v=DOS.vz.find(x=>x.caso===caso),q=v&&v.quem[k];
 if(q&&!q[0]){st().risc[k]=caso;const d=st();Object.keys(d.dz).forEach(c=>{if(d.dz[c]===k)delete d.dz[c]});sv();D.rk=null;D.sh=null;D.ok=k;try{AU.fx('chime')}catch(e){}}
 else{if(D.rk)D.rk.msg=`No vazamento "${v?v.tit:''}", ${susN(k).split(' ')[0]} sabia: ${q?q[1]:''}`;else{D.sh=null}}
 draw()};
window.dosVolta=k=>{delete st().risc[k];sv();draw()};
/* toque num contato da rede: a ficha do vazamento abre numa janela por cima da rede */
window.dosVerVz=caso=>{if(!D)return;D.vm=caso;D.sh=null;st().vis[caso]=1;sv();draw()};
window.dosVmX=()=>{if(D){D.vm=null;D.sh=null;draw()}};
/* Contato: abre e recolhe as mensagens de cada cidade */
window.dosCtT=c=>{if(!D)return;D.cx=D.cx||{};D.cx[c]=!ctAb(c);draw()};
window.dosFechar=()=>{if(D&&!D.msg){regs().forEach(v=>st().vis[v.caso]=1);sv()}D=null;draw();try{render()}catch(e){}};
/* aviso no fim da mensagem do Dr. José: o vazamento do caso entrou no dossiê */
window.dosChip=id=>{if(!aberto())return '';const i=DOS.vz.findIndex(v=>v.caso===id);if(i<0)return '';
 return `<div class=dschip>📁 <span><b>Vazamento registrado no Dossiê</b>${E(DOS.vz[i].tit)}</span></div>`};
/* mensagem da Corregedoria depois da ligação de fim de cidade */
window.dosCidade=cid=>{if(!DOS.contato[cid])return false;const d=st();if(d.ct[cid])return false;if(cid!=='tir'&&!d.ini)return false;
 if(cid==='tir'){d.ini=Date.now();const f=META.trfin||{};['nf','pir','bh'].forEach(c=>{if(f[c]&&!d.ct[c])d.ct[c]=Date.now()})}d.ct[cid]=Date.now();sv();D={msg:cid,novo:1};draw();try{AU.fx('chime')}catch(e){}return true};
window.dosMsgAbrir=()=>{const c=D&&D.msg;D={tab:c==='tir'?'vz':'ct'};st().ctl=ctLista().length;sv();draw()};

function telaMsg(){const c=D.msg,L=DOS.contato[c],n=L.length;
 return `<div class=ponwrap><div class=pontop><span class=dsini style="width:40px;height:40px;background:#2a2f36;font-size:18px">?</span><div><b>Número desconhecido</b><small>agora</small></div></div>
 <div class=ponth><div class=pondia>Depois da ligação de fim de ${E(cidN(c))}</div>${L.map((t,i)=>`<div class=ponb style="animation-delay:${.35+i*.8}s">${fmt(t)}</div>`).join('')}
 ${c==='tir'?`<div class=ponbx style="animation-delay:${.35+n*.8}s"><div class=dschip>📁 <span><b>Dossiê dos Vazamentos</b>${regs().length} vazamentos registrados em Tiradentes.</span></div></div>`:''}</div>
 <div class=ponbt style="animation-delay:${.6+n*.8}s"><button class=ponbtn onclick="dosMsgAbrir()">Abrir o dossiê</button></div></div>`}

function linha(v){const lb=v.lb||['Relatório enviado','Aviso à Boreal','Polícia chega'];return `<div class=dstl><div class=a><b>${E(v.tl[0])}</b>${E(lb[0])}</div><div class=b><b>${E(v.tl[1])}</b>${E(lb[1])}</div><div class=c><b>${E(v.tl[2])}</b>${E(lb[2])}</div></div>`}
function ficha(v){const i=DOS.vz.indexOf(v),n=noCaso(v.caso),nv=!st().vis[v.caso];
 const rost=DOS.sus.map(s=>{const q=v.quem[s.k],off=q&&!q[0],sel=D.sh&&D.sh.v===i&&D.sh.k===s.k;return `<button class=dsbf onclick="dosFace(${i},'${s.k}')" aria-label="${E(susN(s.k))}">${face(s.k,30,(off?'dim ':'')+(sel?'sel':''))}</button>`}).join('');
 return `<div class=dslk id=dsv_${v.caso}>${nv?'<span class=dsnovo>NOVO</span>':''}<b class=dst>${i+1} · ${E(v.tit)}</b><em class=dsc>${E(n?n.t:'')}</em>${linha(v)}
 <div class=dsrw><i>O que vazou</i><span>${E(v.o)}</span><i>Quem sabia</i><span class=dsfs>${rost}</span><i>Resultado</i><span>${E(v.r)}</span></div></div>`}
function abaVz(){const R=regs();if(!R.length)return '<p class=ponvz>Nenhum vazamento registrado ainda.</p>';
 const g=[];R.slice().reverse().forEach(v=>{const n=noCaso(v.caso),c=n&&n.city?n.city:{id:'?',n:'?'};let x=g.find(y=>y.id===c.id);if(!x){x={id:c.id,n:c.n,L:[]};g.push(x)}x.L.push(v)});
 return `<p class=ponint>Toque num rosto para ver por que a pessoa sabia, ou não sabia, daquele vazamento.</p>`+g.map(x=>`<div class=dsct><span>${E(x.n.toUpperCase())}</span><span>${x.L.length} ${x.L.length>1?'vazamentos':'vazamento'}</span></div>${x.L.map(ficha).join('')}`).join('')}
function sheet(){if(!D.sh)return '';const v=DOS.vz[D.sh.v],k=D.sh.k,q=v.quem[k]||[1,''],ok=!!q[0];
 return `<div class=dsshbg onclick="dosSh()"></div><div class=dssh><div class=dsg></div><div class=dsshp>${face(k,52)}<div><b>${E(susN(k))}</b><small>${E(susC(k))} · ${E(v.tit)}</small></div></div>
 <div class="dsok ${ok?'':'no'}"><em>${ok?'SABIA':'NÃO SABIA'}</em>${E(q[1])}</div>
 ${!ok&&!st().risc[k]?`<button class=ponbtn style="width:100%;margin-top:12px;background:#c0392b;color:#fff" onclick="dosRiscar('${k}','${v.caso}')">Riscar ${E(susN(k).split(' ')[0])} da lista</button>`:''}<button class="ponbtn gh" style="width:100%;margin-top:8px" onclick="dosSh()">Fechar</button></div>`}
function abaSu(){const R=regs(),c=cidAtual(),dz=c&&st().dz[c.id];
 const po=s=>{const x=excl(s.k),k=R.filter(v=>v.quem[s.k]&&v.quem[s.k][0]).length;
  return `<div class="dspo${x?' out':''}"><span class=dspin></span><span class=dsph>${face(s.k,150)}</span><b>${E(susN(s.k))}</b><small>${E(susC(s.k))}</small>
  <div class=dsn>${x?`<span class=dswhy>Fora: ${E(x.quem[s.k][2]||x.quem[s.k][1])}</span>`:`Sabia de ${k} de ${R.length}`}</div>
  ${x?`<button class=dsvolta onclick="dosVolta('${s.k}')">↺ Voltar à lista</button>`:`<div class=dsbts><button class="dsdz${dz===s.k?' on':''}" onclick="dosDz('${s.k}')">${dz===s.k?'● Desconfio':'○ Desconfio'}</button><button class=dsrs onclick="dosRisc('${s.k}')">✕ Riscar</button></div>`}</div>`};
 const rk=D.rk,ok=D.ok;D.ok=null;
 const pick=rk?`<div class=dsshbg onclick="dosRiscX()"></div><div class=dssh><div class=dsg></div><div class=dsshp>${face(rk.k,52)}<div><b>Riscar ${E(susN(rk.k))}?</b><small>Escolha o vazamento que prova que essa pessoa não sabia.</small></div></div>
  ${rk.msg?`<div class="dsok" style="margin-top:12px;background:#2a2414;border-color:#f0c75e66"><em style="color:#f0c75e">NÃO É ESSE</em>${E(rk.msg)}</div>`:''}
  <div class=dsrl>${R.map(v=>`<button onclick="dosRiscar('${rk.k}','${v.caso}')"><b>${DOS.vz.indexOf(v)+1} · ${E(v.tit)}</b><small>${E(v.tl[0])} · ${E((noCaso(v.caso)||{}).t||'')}</small></button>`).join('')}</div>
  <button class="ponbtn gh" style="width:100%;margin-top:10px" onclick="dosRiscX()">Cancelar</button></div>`:'';
 return `<p class=ponint>Quem lê os relatórios antes de cada operação. Se um vazamento prova que alguém não sabia, risque essa pessoa.${c?` Em "Desconfio", marque quem você acha que é, uma vez por cidade.`:''}</p>${ok?`<div class="dsok no" style="margin:0 0 12px"><em>RISCADO DA LISTA</em>${E(susN(ok))} não sabia de um dos vazamentos.</div>`:''}<div class=dspg>${DOS.sus.map(po).join('')}</div>${pick}`}
/* A rede: ficha criminal da Boreal (grafite com dourado) com os contatos conhecidos */
function abaRede(){const R=aberto()?DOS.rede.filter(r=>feito(r.caso)):[];
 if(!R.length)return '<p class=ponvz>Nenhum contato da Boreal ainda.</p>';
 const cids=[];R.forEach(r=>{const n=noCaso(r.caso),c=n&&n.city?n.city.n:r.c;if(!cids.includes(c))cids.push(c)});
 const ativ=[...new Set(R.map(r=>r.tipo).filter(Boolean))];
 const nx=cidAtual(),prox=nx&&!cids.includes(nx.n)?nx.n:null;
 const temVz=c=>DOS.vz.some(v=>v.caso===c);
 const rot=[-1.4,1.2,-.6,.9,-1.1,.5,1.3,-.8,.7,-1,1.1,-.4];
 return `<div class=bfx><span class=bfst>EM INVESTIGAÇÃO</span>
 <div class=bfh><span class=bfph><img src="assets/boreal/boreal_simbolo.webp" alt="Símbolo da Boreal" onerror="this.replaceWith('?')"></span><div><small>FICHA Nº 001</small><b>BOREAL</b><em>Rede de receptação · contato: "Boreal · compras"</em></div></div>
 <div class=bfi>${ativ.length?`<b>Atividades:</b> ${E(ativ.join(', '))}<br>`:''}<b>Cidades:</b> ${E(cids.join(', '))}<br><b>Peças desviadas:</b> ${R.length}<br><b>Destino suspeito:</b> ${META.rev&&META.rev.fim?'Porto de Santos':'?'}</div>
 <div class=bfl>CONTATOS CONHECIDOS</div>
 <div class=bfg>${R.map((r,i)=>`<button class=bfc style="transform:rotate(${rot[i%rot.length]}deg)" ${temVz(r.caso)?`onclick="dosVerVz('${r.caso}')"`:''}><i>${r.ic||'📍'}</i><b>${E(r.n)}</b><small>${E(r.c)}</small><em>${E(r.o)}</em></button>`).join('')}
 ${prox?`<div class="bfc vz"><i>?</i><b>${E(prox)}</b><small>próxima parada</small></div>`:''}</div>
 <p class=bfn>Toque num contato para ver o vazamento ligado a ele.</p></div>`}
function abaCt(){const L=ctLista();if(!L.length)return '<p class=ponvz>Nenhuma mensagem.</p>';
 return `<div class=dsctt><span class=dsini style="width:34px;height:34px;background:#2a2f36;font-size:15px">?</span><div><b>Número desconhecido</b><small>Só escreve depois do fim de cada cidade</small></div></div>`+
  L.map(c=>{const ab=ctAb(c),n=DOS.contato[c].length;return `<button class="dscx${ab?' on':''}" onclick="dosCtT('${c}')" aria-expanded="${ab}"><span>Depois de ${E(cidN(c))}</span><small>${n} ${n>1?'mensagens':'mensagem'}</small><i>${ab?'▾':'▸'}</i></button>${ab?DOS.contato[c].map(t=>`<div class=ponb style="animation:none;margin-bottom:6px">${fmt(t)}</div>`).join(''):''}`}).join('')}
/* a cidade mais recente começa aberta; as anteriores, recolhidas */
function ctAb(c){const L=ctLista();if(D&&D.cx&&c in D.cx)return !!D.cx[c];return c===L[L.length-1]}
function vzModal(){const v=D.vm&&DOS.vz.find(x=>x.caso===D.vm);if(!v)return '';
 return `<div class=dsvmbg onclick="dosVmX()"></div><div class=dsvm role=dialog aria-label="${E(v.tit)}"><div class=dsvmh><small>VAZAMENTO LIGADO A ESTE CONTATO</small><button class=ponx onclick="dosVmX()">Fechar</button></div>${ficha(v)}<p class=ponint style="margin:2px 0 0">Toque num rosto para ver por que a pessoa sabia, ou não sabia.</p></div>`}
function telaDos(){const R=regs(),c=cidAtual(),ct=ctNaoLidas(),nv=novos();
 const tabs=[['vz','Vazamentos',nv],['su','Suspeitos',0],['rede','A rede',0],['ct','Contato',ct]];
 const body=D.tab==='su'?abaSu():D.tab==='rede'?abaRede():D.tab==='ct'?abaCt():abaVz();
 return `<div class=dsw><span class=dsst>CONFIDENCIAL<br>CORREGEDORIA</span><div class=dshd><b>Dossiê dos Vazamentos<small>${c?E(c.n)+' · ':''}${R.length} ${R.length===1?'vazamento':'vazamentos'}</small></b><button class=ponx onclick="dosFechar()">Fechar</button></div>
 <div class=dstb>${tabs.map(([k,t,d])=>`<button class="${D.tab===k?'on':''}" onclick="dosTab('${k}')">${t}${d?'<i></i>':''}</button>`).join('')}</div>
 <div class=dsbd>${window.revPend&&revPend()?`<button class=ponbtn style="width:100%;margin:0 0 12px" onclick="dosFechar();revRetomar()">Retomar: o caderno da Boreal</button>`:''}${body}</div>${D.tab==='rede'?vzModal():''}${D.tab==='vz'||(D.tab==='rede'&&D.vm)?sheet():''}</div>`}
function draw(){let el=document.getElementById('dosov');
 if(!D||(typeof MENU!=='undefined'&&!MENU)){if(el)el.remove();D=null;return}
 if(!el){el=document.createElement('div');el.id='dosov';el.setAttribute('role','dialog');document.body.appendChild(el)}
 const sc=el.querySelector('.dsbd'),top=sc?sc.scrollTop:0;
 el.innerHTML=D.msg?telaMsg():telaDos();const nb=el.querySelector('.dsbd');if(nb&&D.keep===D.tab)nb.scrollTop=top;D.keep=D.tab}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(D)draw()}catch(e){}return r}}

/* depois da ligação de fim de cidade */
const cidDe=ci=>{try{return trCities()[ci].id}catch(e){return null}};
{const g=window.trFinGo,s=window.trFinStay;
 window.trFinGo=function(ci){const r=g.apply(this,arguments);const c=cidDe(ci);setTimeout(()=>{try{dosCidade(c)}catch(e){}},500);return r};
 window.trFinStay=function(ci){const r=s.apply(this,arguments);const c=cidDe(ci);setTimeout(()=>{try{dosCidade(c)}catch(e){}},500);return r}}
/* quem já tinha passado do fim de Tiradentes: recebe a mensagem da Corregedoria na próxima vez que estiver no menu;
   as mensagens das cidades seguintes já concluídas entram direto na aba Contato */
let PEND=0;
window.addEventListener('load',()=>{try{if((META.trfin||{}).tir&&!st().ini)PEND=1}catch(e){}});
setInterval(()=>{if(!PEND)return;try{if(typeof MENU!=='undefined'&&MENU&&(typeof ONS==='undefined'||!ONS)&&!D&&!document.getElementById('ponov')&&!document.getElementById('trfin')&&document.querySelector('.hcard,#trc,#trsvg')){
 PEND=0;const f=META.trfin||{},d=st();dosCidade('tir');['nf','pir','bh'].forEach(c=>{if(f[c]&&!d.ct[c])d.ct[c]=Date.now()});sv()}}catch(e){}},1500);

/* botão do dossiê na barra da tela inicial, com um ponto quando há novidade */
{const _h=window.trHomeTop;window.trHomeTop=function(){const h=_h.apply(this,arguments);if(!aberto())return h;const dot=novos()||ctNaoLidas();
 const ic='<svg viewBox="0 0 24 24"><path d="M3 6h7l2 2h9v11H3z"/></svg>';return h.replace('<div class=hic>',`<div class=hic><button onclick="dosAbrir()" aria-label="Dossiê dos Vazamentos" style="position:relative">${ic}${dot?'<i class=dsdot></i>':''}</button>`)}}

document.head.insertAdjacentHTML('beforeend',`<style>
#dosov{position:fixed;inset:0;z-index:1850;background:rgba(5,7,11,.8);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);display:flex;justify-content:center;align-items:center;padding:14px;color:#e8edf5}
.dsw{position:relative;width:100%;max-width:420px;height:100%;display:flex;flex-direction:column;background:#0b1016;border:1px solid #ffffff1a;border-radius:20px;overflow:hidden;box-shadow:0 20px 50px #000a}
.dshd{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(180deg,#2a2114,#17130c);border-bottom:1px solid #f0c75e33}
.dshd b{flex:1;font-size:16px;color:#fff3d0}.dshd small{display:block;color:#b9a77a;font-size:11.5px;font-weight:400}
.dsst{position:absolute;right:16px;bottom:18px;z-index:3;transform:rotate(-8deg);border:2px solid #d9534f;color:#e2645f;font:800 12px/1.15 system-ui;letter-spacing:.12em;padding:3px 7px;border-radius:4px;text-align:center;opacity:.28;pointer-events:none}
.dstb{display:flex;gap:5px;padding:8px;background:#101820}
.dstb button{position:relative;flex:1;border:0;border-radius:10px;padding:9px 2px;font:600 12.5px var(--ty,system-ui);background:#ffffff0c;color:#bcd0dc;cursor:pointer}
.dstb button.on{background:#f0c75e;color:#1a1408}.dstb i,.dsdot{position:absolute;top:4px;right:6px;width:8px;height:8px;border-radius:50%;background:#e2645f}
.dsbd{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 70px}
.dsct{display:flex;justify-content:space-between;font-size:11px;letter-spacing:.14em;color:#9fb3c0;font-weight:700;margin:6px 2px 8px}
.dslk{position:relative;background:linear-gradient(160deg,#1c1a12,#12110c);border:1px solid #f0c75e40;border-radius:14px;padding:11px 12px;margin-bottom:10px}
.dst{display:block;font-size:15px;color:#fff3d0;padding-right:66px}.dsc{display:block;font-style:normal;font-size:11.5px;color:#b9a77a}
.dsnovo{position:absolute;right:10px;top:9px;transform:rotate(8deg);border:2px solid #e2645f;color:#e2645f;font:900 11.5px system-ui;letter-spacing:.15em;padding:2px 7px;border-radius:4px;animation:dscar .5s cubic-bezier(.2,1.6,.4,1) both}
@keyframes dscar{from{transform:rotate(8deg) scale(2.2);opacity:0}to{transform:rotate(8deg) scale(1);opacity:1}}
.dstl{position:relative;margin:12px 2px 4px;height:46px}
.dstl:before{content:'';position:absolute;left:8px;right:8px;top:7px;height:3px;background:linear-gradient(90deg,#5a8fd6,#e2645f,#f0c75e);border-radius:2px}
.dstl div{position:absolute;top:0;width:33%;font-size:10.5px;line-height:1.25;color:#cfd8e0}.dstl div:before{content:'';display:block;width:14px;height:14px;border-radius:50%;margin-bottom:4px;border:2px solid #0b1016}
.dstl .a{left:0}.dstl .a:before{background:#5a8fd6}.dstl .b{left:33.5%;text-align:center}.dstl .b:before{background:#e2645f;margin:0 auto 4px}.dstl .c{right:0;text-align:right}.dstl .c:before{background:#f0c75e;margin-left:auto}
.dstl b{display:block;color:#fff;font-size:11.5px}
.dsrw{display:grid;grid-template-columns:78px 1fr;gap:6px;font-size:13px;margin-top:8px;line-height:1.35;background:#ffffff08;border-radius:10px;padding:8px 9px}
.dsrw i{font-style:normal;color:#b9a77a;font-size:10.5px;text-transform:uppercase;letter-spacing:.05em;padding-top:3px}
.dsfs{display:flex;gap:4px;align-items:center;flex-wrap:wrap}
.dsbf{border:0;padding:0;background:none;cursor:pointer;border-radius:50%}
.dsfc{position:relative;display:inline-flex;border-radius:50%;overflow:hidden;flex:none}.dsfc>*{width:100%!important;height:100%!important}
.dsfc.off{opacity:.3;filter:grayscale(1)}.dsfc.off:after{content:'';position:absolute;left:-4px;right:-4px;top:50%;height:2px;background:#ff6b5a;transform:rotate(-35deg)}
.dsfc.dim{opacity:.45;filter:grayscale(1)}.dsfc.sel{outline:3px solid #f0c75e;outline-offset:1px;opacity:1}
.dsini{display:grid;place-items:center;background:#5a6b7a;color:#fff;font-weight:800;border-radius:50%;flex:none}
.dsshbg{position:absolute;inset:0;background:#0007;z-index:4}
.dsvmbg{position:absolute;inset:0;background:#000a;z-index:2;animation:ponin .2s ease both}
.dsvm{position:absolute;left:12px;right:12px;top:50%;transform:translateY(-50%);max-height:82%;overflow:auto;z-index:3;background:#141c24;border:1px solid #f0c75e55;border-radius:16px;padding:12px;box-shadow:0 18px 40px #000c}
.dsvmh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
.dsvmh small{color:#f0c75e;font-size:10px;letter-spacing:.12em;font-weight:700}
.dsvm .dslk{margin-bottom:6px}
.dscx{display:flex;align-items:center;gap:8px;width:100%;margin:10px 0 6px;padding:9px 12px;background:#1b232c;border:1px solid #ffffff1a;border-radius:10px;color:#dfe7ee;font:inherit;text-align:left;cursor:pointer}
.dscx span{flex:1;font-weight:700;font-size:13px}
.dscx small{color:#9fb3c0;font-size:11px}
.dscx i{font-style:normal;color:#f0c75e;width:12px;text-align:center}
.dscx.on{border-color:#f0c75e55}
.dssh{position:absolute;left:0;right:0;bottom:0;z-index:5;background:#141c24;border-top:1px solid #f0c75e55;border-radius:18px 18px 0 0;padding:14px 16px 16px;box-shadow:0 -14px 30px #000b;animation:ponin .25s ease both}
.dsg{width:40px;height:4px;border-radius:2px;background:#ffffff30;margin:-4px auto 12px}
.dsshp{display:flex;gap:12px;align-items:center}.dsshp b{display:block;font-size:16px}.dsshp small{color:#9fb3c0;font-size:12px}
.dsok{margin-top:12px;background:#1d2a1e;border:1px solid #4caf5066;border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.45}
.dsok em{display:block;font-style:normal;color:#7fd18a;font-size:11px;font-weight:800;letter-spacing:.1em;margin-bottom:3px}
.dsok.no{background:#2a1a1a;border-color:#e2645f66}.dsok.no em{color:#ff8a7a}
.dspg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px 12px;padding:6px 4px}
.dspo{position:relative;min-width:0;background:#efe8da;color:#2a241a;padding:7px 7px 9px;border-radius:3px;box-shadow:0 6px 14px #0009}
.dspo:nth-child(odd){transform:rotate(-1.6deg)}.dspo:nth-child(even){transform:rotate(1.4deg)}
.dsph{display:block;height:96px;overflow:hidden;background:#333}.dsph .dsfc{width:100%!important;height:100%!important;border-radius:0}
.dspo b{display:block;font:700 14px Georgia,serif;margin-top:6px}.dspo small{display:block;font-size:11px;color:#6b604c}
.dsn{font-size:11px;color:#4a4232;margin-top:3px;line-height:1.3}
.dspo.out .dsph{filter:grayscale(1) brightness(.6)}.dspo.out:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(35deg,transparent 47%,#d9534fcc 48%,#d9534fcc 52%,transparent 53%)}
.dswhy{color:#b03a35;font-weight:700}
.dsdz{margin-top:6px;font:700 11px system-ui;border:1.5px solid #8a7a5a;color:#6b5a3a;background:none;border-radius:20px;padding:4px 9px;cursor:pointer}
.dsdz.on{background:#c0392b;border-color:#c0392b;color:#fff}
.dspin{position:absolute;top:-6px;left:50%;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#c0392b;box-shadow:0 2px 3px #0008;z-index:1}
.dschip{display:flex;gap:10px;align-items:center;background:linear-gradient(160deg,#2a2412,#15130c);border:1px solid #f0c75e66;border-radius:12px;padding:10px 12px;font-size:20px}
.dschip span{font-size:13px;color:#e9dfc4}.dschip b{display:block;color:#f0c75e;font-size:13.5px}
.odaut{display:flex;align-items:center;gap:10px;margin-top:12px;padding:8px 10px;border-radius:12px;background:#ffffff08;font-size:13px}.odaut small{display:block;font-size:11.5px;opacity:.7}
.dsbts{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px}.dsbts .dsdz{margin-top:0}
.dsrs{font:700 11px system-ui;border:1.5px solid #b03a35;color:#b03a35;background:none;border-radius:20px;padding:4px 9px;cursor:pointer}
.dsvolta{margin-top:6px;font:700 11px system-ui;border:0;background:#0001;color:#4a4232;border-radius:20px;padding:4px 9px;cursor:pointer;position:relative;z-index:2}
.dsrl{display:flex;flex-direction:column;gap:6px;margin-top:12px;max-height:40vh;overflow:auto}
.dsrl button{text-align:left;border:1px solid #ffffff1a;background:#ffffff08;color:inherit;border-radius:12px;padding:9px 11px;font:inherit;cursor:pointer}.dsrl b{display:block;font-size:14px}.dsrl small{color:#9fb3c0;font-size:12px}
.dslk.dspulse{box-shadow:0 0 0 3px #f0c75e;transition:box-shadow .3s}
.dsrhub{display:flex;gap:12px;align-items:center;background:linear-gradient(135deg,#f0c75e,#b88a2a);color:#1a1408;border-radius:16px;padding:12px 14px;margin:2px 0 4px}
.dsrhub b{display:block;font-size:17px}.dsrhub small{font-size:12px;opacity:.8}.dsrph{font-size:26px}
.dsrd{position:relative;padding-left:26px;margin-left:8px}
.dsrd:before{content:'';position:absolute;left:8px;top:0;bottom:16px;border-left:2px dashed #f0c75e88}
.dsrcid{position:relative;margin:16px 0 8px}.dsrcid span{display:inline-block;font:800 11px system-ui;letter-spacing:.14em;text-transform:uppercase;color:#1a1408;background:#f0c75e;border-radius:20px;padding:4px 10px}
.dsrcid:before{content:'';position:absolute;left:-24px;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:#f0c75e;box-shadow:0 0 0 4px #0b1016}
.dsrcid.prox span{background:#2a2f36;color:#9fb3c0}.dsrcid.prox:before{background:#2a2f36}
.dsrno{position:relative;display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:#1c1a12;border:1px solid #f0c75e44;border-radius:12px;padding:9px 11px;margin-bottom:7px;color:inherit;font:inherit;cursor:pointer}
.dsrno:before{content:'';position:absolute;left:-18px;top:50%;width:17px;border-top:2px dashed #f0c75e66}
.dsrno i{font-style:normal;font-size:22px;width:30px;text-align:center}.dsrno span{flex:1;min-width:0}.dsrno b{display:block;font-size:14.5px;color:#fff3d0}
.dsrno small{display:block;color:#b9a77a;font-size:12px}.dsrno em{display:block;font-style:normal;color:#9fb3c0;font-size:11px;margin-top:2px}
.dsrno u{text-decoration:none;font-size:11px;color:#f0c75e;white-space:nowrap}
.dsrno.vz{background:none;border-style:dashed;border-color:#ffffff33;cursor:default}.dsrno.vz i{color:#ffffff55}
.bfx{position:relative;background:#17191e;color:#f2eee4;border:1px solid #f0c75e44;border-radius:8px;padding:14px;box-shadow:0 10px 24px #000a;margin-bottom:10px}
.bfst{position:absolute;right:12px;top:12px;transform:rotate(8deg);border:2px solid #e2645f;color:#e2645f;font:900 10.5px system-ui;letter-spacing:.14em;padding:3px 7px}
.bfh{display:flex;gap:12px;align-items:center}.bfph{width:66px;height:80px;flex:none;background:#0b0c0f;color:#a8a297;display:grid;place-items:center;font:800 32px system-ui;border-radius:3px;border:1px solid #f0c75e33}.bfph img{width:58px;height:58px;display:block}
.bfh small{display:block;font:700 10px system-ui;letter-spacing:.14em;color:#f0c75e}.bfh b{display:block;font:700 23px Georgia,serif}.bfh em{display:block;font-style:normal;color:#a8a297;font-size:12px;padding-right:40px}
.bfi{margin-top:12px;font-size:12.5px;line-height:1.7}.bfi b{color:#f0c75e}
.bfl{margin-top:10px;font:700 10px system-ui;letter-spacing:.14em;color:#f0c75e}
.bfg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:6px}
.bfc{background:#22252c;color:#f2eee4;border:1px solid #f0c75e22;padding:7px 4px;text-align:center;box-shadow:0 2px 6px #0006;border-radius:4px;font:inherit;cursor:pointer;min-width:0}
.bfc i{display:block;font-style:normal;font-size:20px}.bfc b{display:block;font:700 11px Georgia,serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bfc small{display:block;font-size:9px;color:#a8a297}.bfc em{display:block;font-style:normal;font-size:9px;color:#f0c75e;opacity:.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bfc.vz{background:none;border:1px dashed #ffffff33;cursor:default}.bfc.vz i{color:#ffffff55}
.bfn{margin:10px 0 0;font-size:11.5px;color:#a8a297;text-align:center}
.dsctt{display:flex;gap:10px;align-items:center;padding:4px 2px 6px}.dsctt b{display:block;font-size:15px}.dsctt small{color:#9fb3c0;font-size:12px}
</style>`);
})();

/* Trilha por cidades: cada capítulo acontece numa cidade do Brasil.
   Aba "Trilha" = mapa do Brasil, que aparece inteiro e logo guia o zoom até a cidade onde o jogador parou.
   Tocar numa cidade aberta mostra o capítulo: capas em carrossel em cima e a curva da trilha embaixo.
   O progresso é o dos próprios casos: concluir um caso por qualquer aba também avança a trilha. */
(function(){
/* cidades (capítulos), na ordem da trilha; x/y estão no quadro do mapa (435x440) */
const CT=[
{id:'tir',n:'Tiradentes',uf:'MG',reg:'Serra de Minas',x:324.8,y:298.0,side:'r',pin:'e1',cs:[['c','c0'],['r','r1'],['t','t1'],['r','r2'],['c','c3'],['e','e1']]},
{id:'nf',n:'Nova Friburgo',uf:'RJ',reg:'Região Serrana',x:342.6,y:311.1,side:'r',pin:'e2',cs:[['c','c1'],['r','r3'],['c','c2'],['t','t2'],['e','e2']]},
{id:'pir',n:'Piracicaba',uf:'SP',reg:'Interior paulista',x:287.2,y:316.2,side:'l',pin:'e3',cs:[['r','r4'],['c','c5'],['t','t3'],['c','c7'],['e','e3']]},
{id:'bh',n:'Belo Horizonte',uf:'MG',reg:'Capital mineira',x:327.4,y:284.7,side:'l',pin:'e4',cs:[['c','c6'],['r','r5'],['t','t4'],['c','c8'],['e','e4']]},
{id:'san',n:'Santos',uf:'SP',reg:'Litoral paulista',x:301.5,y:329.9,side:'l',pin:'e5',cs:[['c','c4'],['r','r6'],['t','t5'],['c','c9'],['e','e5']]}];
/* os casos comuns passam a mostrar a cidade onde acontecem (os premium já mostram) */
/* casos rápidos e de linha do tempo também mostram a cidade no local (Local, Cidade (UF), contexto) */
CT.forEach(ct=>ct.cs.forEach(([k,id])=>{if(k!=='r'&&k!=='t')return;const c=(k==='r'?RQC:TLC).find(x=>x.id===id);if(!c||!c.cenario||c.cenario._cid)return;const cid=ct.n+' ('+ct.uf+')',p=String(c.cenario.local).split(','),f=p.shift();c.cenario._cid=cid;c.cenario.local=f+', '+cid+(p.length?','+p.join(','):'')}));
CT.forEach(ct=>ct.cs.forEach(([k,id])=>{if(k!=='c')return;const c=CASES.find(x=>x.id===id);if(c&&c.place&&c.place.indexOf('(')<0)c.place=c.place.replace(/, Centro$/,'')+', '+ct.n+' ('+ct.uf+')'}));
const TR=[];CT.forEach((c,ci)=>c.cs.forEach(([k,id])=>TR.push([k,id,ci])));
const LB={c:'CASO COMUM',r:'CASO RÁPIDO',t:'LINHA DO TEMPO',e:'ARQUIVO RESERVADO'};
const COL={c:'#e0a63a',r:'#3fd0c0',t:'#a78bfa',e:'#f0c75e'};
const solo=()=>typeof amMode==='function'?amMode()==='solo':true;
const capa=id=>'assets/casos/capa_'+id+'.webp'+IMV(id);
function info(k,id){
 if(k==='c'||k==='e'){const c=k==='c'?CASES.find(x=>x.id===id):(window.ESP||[]).find(x=>x.id===id);if(!c)return null;const d=META.done[id],p=META.p[id]||0;return{k,id,t:c.n,sub:c.place,done:!!d,p,nota:META.rk&&META.rk[id],lab:k==='c'&&c.tut?'TREINAMENTO':LB[k]}}
 if(k==='r'){const c=RQC.find(x=>x.id===id);if(!c)return null;const d=RQM().done[id],p=RQM().prog[id];return{k,id,t:c.titulo,sub:lcl(c),done:!!d,p:p&&(p.asked.length||p.seen)?1:0,stars:d,lab:LB.r}}
 if(k==='t'){const c=TLC.find(x=>x.id===id);if(!c)return null;const d=TLM().done[id],p=TLM().prog[id];return{k,id,t:c.titulo,sub:lcl(c),done:!!d,p:p&&(p.conf||p.hints)?1:0,stars:d,lab:LB.t}}
 return null}
window.trCities=()=>CT;
window.trNodes=()=>{const L=[];TR.forEach(([k,id,ci])=>{const n=info(k,id);if(n){n.ci=ci;n.city=CT[ci];L.push(n)}});const cur=L.findIndex(n=>!n.done);L.forEach((n,i)=>{n.i=i;n.cur=i===cur;n.open=true});return L};
window.trNext=()=>trNodes().find(n=>n.cur)||null;
/* estado de cada cidade: aberta (primeiro caso liberado), concluída, etapas feitas, caso atual */
function cities(){const L=trNodes();return CT.map((c,ci)=>{const ns=L.filter(n=>n.ci===ci),dn=ns.filter(n=>n.done).length;return Object.assign({ci,ns,dn,open:!!(ns[0]&&ns[0].open),full:ns.length&&dn===ns.length&&!c.soon,cur:ns.find(n=>n.cur)||null},c)})}
window.trStart=i=>{const L=trNodes(),n=L[i];if(!n)return;if(!n.open){const pv=L[i-1];try{tst('🔒 Conclua "'+(pv?pv.t:'a etapa anterior')+'" para liberar este caso.')}catch(e){}return}
 trClose();if(n.k==='c')ptmStart(n.id);else if(n.k==='r')rqOpen(n.id);else if(n.k==='t')tlOpen(n.id);else espSel(n.id)};
const stTxt=n=>n.soon?'Em breve':n.done?('✓ Concluído'+(n.nota?' · nota '+n.nota:n.stars?' · '+n.stars+(n.stars>1?' estrelas':' estrela'):'')):n.cur?(n.p?'Em andamento':'Próximo da trilha'):n.open?'Disponível':'🔒 Bloqueado';

/* ============ mapa ============ */
let Z=1,CX=217.5,CY=220,TOK=0,SY=280;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const LOCK='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
function camApply(g,z,cx,cy,sy){g=g||document.getElementById('trg');if(!g)return false;z=z||Z;cx=cx==null?CX:cx;cy=cy==null?CY:cy;sy=sy||SY;g.setAttribute('transform','translate('+(217.5-z*cx)+','+(sy-z*cy)+') scale('+z+')');
 const d=.5+.8*Math.min(1,(z-1)/3);g.querySelectorAll('.tp').forEach(p=>{p.setAttribute('transform','translate('+p.dataset.x+','+p.dataset.y+') scale('+(d/z)+')');p.style.setProperty('--lo',z>2.4?1:0)});return true}
function camTo(z,x,y,ms){const my=++TOK;return new Promise(res=>{const z0=Z,x0=CX,y0=CY,t0=performance.now();const e=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;(function f(now){if(my!==TOK||!camApply()){res();return}const t=Math.min(1,(now-t0)/ms),k=e(t);Z=z0+(z-z0)*k;CX=x0+(x-x0)*k;CY=y0+(y-y0)*k;camApply();t<1?requestAnimationFrame(f):res()})(t0)})}
function pinHTML(c,st){const k='#'+(st==='lk'?'3a3a42':st==='dn'?'3fbf72':'f0c75e');const lab=(c.side==='l'?-17:17),an=c.side==='l'?'end':'start';
 return `<g class="tp ${st}" id="trp${c.ci}" data-x="${c.x}" data-y="${c.y}" onclick="trPin(${c.ci})" style="--k:${k}"><circle class=pls r=13 /><clipPath id="trcp${c.ci}"><circle r="11"/></clipPath><circle class=pr r=13 /><image href="${capa(c.pin)}" x=-11 y=-11 width=22 height=22 clip-path="url(#trcp${c.ci})" preserveAspectRatio="xMidYMid slice"/><text class=pk y=4 text-anchor=middle font-size=12>${st==='lk'?'🔒':st==='dn'?'✓':''}</text><text class="tl s" x=${lab} y=-3 text-anchor=${an}>CAP. ${c.ci+1}</text><text class=tl x=${lab} y=8 text-anchor=${an}>${esc(c.n)}</text></g>`}
function stOf(c,ci,seen){return ci>=seen?'lk':c.full?'dn':c.cur?'op cur':'op'}
let MP=null;
function mapHTML(CS,seen){const used=new Set(CT.map(c=>c.uf));
 const sts=(window.BRS||[]).map(([s,d])=>`<path class="st${used.has(s)?' se':''}" d="${d}"/>`).join('');
 const rts=CT.slice(1).map((c,i)=>{const a=CT[i];return ''}).join('');
 return `<svg id=trsvg viewBox="0 0 435 560" role="img" aria-label="Mapa do Brasil com as cidades da trilha"><g id=trg>${sts}${CS.map(c=>pinHTML(c,stOf(c,c.ci,seen))).join('')}</g></svg>`}
window.trPin=ci=>{const c=cities()[ci];if(!c)return;if(!c.open){const pv=cities()[ci-1];try{tst('🔒 Conclua '+(pv?pv.n+' ('+pv.uf+')':'a cidade anterior')+' para liberar '+c.n+'.')}catch(e){}return}trCity(ci)};
/* mapa: arrastar com o dedo, pinça para aproximar/afastar e roda do mouse */
const clz=(v,a,b)=>Math.max(a,Math.min(b,v));
function mapGest(svg){if(svg._g)return;svg._g=1;const P=new Map();let pd=0,mv=false;svg.style.touchAction='none';
 const kx=()=>435/Math.max(1,svg.getBoundingClientRect().width);
 svg.addEventListener('pointerdown',e=>{TOK++;P.set(e.pointerId,{x:e.clientX,y:e.clientY});mv=false;if(P.size===2){const[a,b]=[...P.values()];pd=Math.hypot(a.x-b.x,a.y-b.y)}});
 svg.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;
  if(P.size===1){if(!mv&&Math.hypot(dx,dy)<6)return;mv=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}p.x=e.clientX;p.y=e.clientY;CX=clz(CX-dx*kx()/Z,0,435);CY=clz(CY-dy*kx()/Z,0,440);camApply()}
  else if(P.size===2){p.x=e.clientX;p.y=e.clientY;const[a,b]=[...P.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pd)Z=clz(Z*d/pd,1,8);pd=d;mv=true;camApply()}});
 const up=e=>{P.delete(e.pointerId);pd=0;if(mv)svg._nc=Date.now()};
 svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 svg.addEventListener('wheel',e=>{e.preventDefault();TOK++;Z=clz(Z*(e.deltaY<0?1.15:1/1.15),1,8);camApply()},{passive:false});
 svg.addEventListener('click',e=>{if(svg._nc&&Date.now()-svg._nc<300){e.stopPropagation();e.preventDefault()}},true)}
window.trZoom=f=>{TOK++;Z=clz(Z*f,1,8);camApply()};
window.trFocus=()=>{const CS=cities(),nx=trNext(),t=(nx&&CS[nx.ci])||CS[0];camTo(3.6,(t.x+312)/2,(t.y+308)/2,900)};
async function trMapRun(my){SY=280;{const sv=document.getElementById('trsvg');if(sv)mapGest(sv)}const CS=cities(),nx=trNext(),target=(nx&&CS[nx.ci])||CS[0];
 const alive=()=>my===MP&&document.getElementById('trg');
 Z=1;CX=217.5;CY=220;camApply();await sleep(650);if(!alive())return;
 await camTo(3.6,(target.x+312)/2,(target.y+308)/2,2300)}
window.trList=()=>{const L=trNodes(),dn=L.filter(n=>n.done).length,CS=cities();
 const nx=trNext(),t=(nx&&CS[nx.ci])||CS[0],seen=CS.length,nc=CS[t.ci+1]||null;
 const my=MP=Date.now()+Math.random();setTimeout(()=>trMapRun(my),30);
 return `<div class=trh><div><b>${dn} de ${L.length}</b><small>etapas concluídas</small></div><button class=trinfo onclick="trInfo()" aria-label="Como funciona a trilha">i</button></div>
<div class=trmw>${mapHTML(CS,seen)}<div class=trzc><button onclick="trZoom(1.4)" aria-label="Aproximar">+</button><button onclick="trZoom(1/1.4)" aria-label="Afastar">−</button><button onclick="trFocus()" aria-label="Voltar ao meu caso"><svg viewBox="0 0 24 24"><circle cx=12 cy=12 r=3 /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /></svg></button></div><div class=trbn id=trbn><small>CIDADE DESBLOQUEADA</small><b></b></div></div>
<button class=trgo onclick="trCity(${t.ci})"><span><small>${nx?'VOCÊ PAROU EM':'JORNADA CONCLUÍDA EM'}</small><b>${esc(t.n)} (${t.uf})</b></span><em>${t.dn}/${t.ns.length+(t.soon?1:0)} · Entrar</em></button>
${nc?`<button class="trgo nx" onclick="trCity(${nc.ci})"><span><small>PRÓXIMA CIDADE</small><b>${esc(nc.n)} (${nc.uf})</b></span><em>${nc.dn}/${nc.ns.length+(nc.soon?1:0)}</em></button>`:''}`};
/* miniatura do mapa para o passo a passo da chefe (tela inicial): mesma aparência, sem animação nem toque */
window.trMock=()=>{const L=trNodes(),dn=L.filter(n=>n.done).length,CS=cities(),nx=trNext(),t=(nx&&CS[nx.ci])||CS[0],nc=CS[t.ci+1]||CS[0];
 const map=mapHTML(CS,CS.length).replace('viewBox="0 0 435 560"','viewBox="0 0 435 330"');
 return `<div class="tmk tma"><div class=trh><div><b>${dn} de ${L.length}</b><small>etapas concluídas</small></div><span class=trinfo>i</span></div><div class=trmw>${map}</div><div class=trgo><span><small>VOCÊ PAROU EM</small><b>${esc(t.n)} (${t.uf})</b></span><em>${t.dn}/${t.ns.length+(t.soon?1:0)} · Entrar</em></div><div class="trgo nx"><span><small>PRÓXIMA CIDADE</small><b>${esc(nc.n)} (${nc.uf})</b></span><em>${nc.dn}/${nc.ns.length+(nc.soon?1:0)}</em></div></div>`};
window.trMockCam=()=>{const CS=cities(),nx=trNext(),t=(nx&&CS[nx.ci])||CS[0];
 document.querySelectorAll('.tma .trmw g[id=trg]').forEach(g=>camApply(g,3.6,(t.x+312)/2,(t.y+308)/2,165));
 document.querySelectorAll('.hth g.trg').forEach(g=>camApply(g,3,(t.x+312)/2,(t.y+308)/2,165))};
/* texto de ajuda: fica escondido atrás do botão "i" e abre num modal com fundo desfocado */
window.trInfo=()=>{if(document.getElementById('trim'))return;const o=document.createElement('div');o.id='trim';o.setAttribute('role','dialog');o.setAttribute('aria-label','Como funciona a trilha');o.onclick=e=>{if(e.target===o)trInfoX()};
 o.innerHTML='<div class=trimc><small>TRILHA DE CASOS</small><h3>Como funciona</h3><p>Cada capítulo acontece numa <b>cidade do Brasil</b>. Toque numa cidade do mapa para ver os casos dela: casos comuns, rápidos, linha do tempo e o <b>Arquivo Reservado</b>, que fecha o capítulo.</p><p>Todas as cidades e casos estão abertos: escolha por onde começar. Qualquer caso concluído por outra via também conta na trilha.</p><button class=trplay onclick="trInfoX()">Entendi</button></div>';
 (document.getElementById('app')||document.body).appendChild(o)};
window.trInfoX=()=>{const o=document.getElementById('trim');if(o)o.remove()};

/* ============ capítulo (cidade): capas em cima, curva da trilha embaixo ============ */
let TRS={ci:0,sel:0};
const pad=(c)=>{const ns=cities()[c].ns.slice();if(CT[c].soon)ns.push({k:'e',soon:1,t:'Arquivo Reservado',sub:'Novo caso premium em breve',lab:LB.e,open:0,done:0});return ns};
function curvePts(n){const A=15;return [...Array(n)].map((_,i)=>{const t=n>1?i/(n-1):.5;return[n>1?34+t*362:215,66+Math.sin(t*Math.PI*2)*A]})}
function curveHTML(ns,sel){const n=ns.length,P=curvePts(n);const f=t=>[n>1?34+t*362:215,66+Math.sin(t*Math.PI*2)*15];
 const dense=[...Array(81)].map((_,k)=>f(k/80).map(v=>v.toFixed(1)).join(',')).join(' ');
 const ci=ns.findIndex(x=>x.cur),last=ns.reduce((a,x,i)=>x.done?i:a,-1),upto=Math.max(last,ci>=0?ci:last);
 const part=[...Array(81)].map((_,k)=>f(k/80)).filter((_,k)=>n>1&&k/80<=upto/(n-1)+1e-6).map(v=>v.map(q=>q.toFixed(1)).join(',')).join(' ');
 let h=`<svg id=trcv viewBox="0 0 430 128" role="group" aria-label="Trilha da cidade"><polyline points="${dense}" fill=none stroke="#0b0b0e" stroke-width=9 stroke-linecap=round /><polyline points="${dense}" fill=none stroke="#d9a44166" stroke-width=2.4 stroke-dasharray="2 7" stroke-linecap=round />${part?`<polyline points="${part}" fill=none stroke="#d9a441" stroke-width=3 stroke-linecap=round />`:''}`;
 ns.forEach((x,i)=>{const[px,py]=P[i],st=x.done?'dn':x.cur?'cu':x.open?'op':'lk',e=x.k==='e';
  h+=`<g class="tcd ${st} ${e?'pe':''}" style="--k:${COL[x.k]}" onclick="trSel(${i})" tabindex=0 role=button aria-label="${esc(x.t)}. ${stTxt(x)}" onkeydown="if(event.key==='Enter')trSel(${i})"><circle cx=${px} cy=${py} r=22 fill=transparent /><circle class=tcdc cx=${px} cy=${py} r=${e?15:10.5} />${x.done?`<path d="M${px-4.5},${py+.5}l3.2,3.2l6-6.4" fill=none stroke="#07130b" stroke-width=2.4 stroke-linecap=round stroke-linejoin=round />`:e?`<text x=${px} y=${py+4.4} text-anchor=middle font-size=12 class=tcds>${x.soon||!x.open?'★':'★'}</text>`:!x.open?`<text x=${px} y=${py+3.4} text-anchor=middle font-size=9>🔒</text>`:''}</g>`});
 const[tx,ty]=P[sel],sx=ns[sel];
 h+=`<g id=trth style="transform:translate(${tx}px,${ty-34}px)"><circle r=19 fill="#0b0b0e" stroke="#fff" stroke-width=2.5 /><clipPath id=trthc><circle r=17 /></clipPath>${sx.soon?`<text y=6 text-anchor=middle font-size=17 fill="#f0c75e">★</text>`:`<image href="${capa(sx.id)}" x=-17 y=-17 width=34 height=34 clip-path="url(#trthc)" preserveAspectRatio="xMidYMid slice"/>`}<path d="M-5,18 L0,26 L5,18z" fill="#fff"/></g></svg>`;
 return h}
function covHTML(ns,sel){return ns.map((x,j)=>{const d=j-sel,p=Math.max(-3,Math.min(3,d));return `<button class="tcv ${x.k==='e'?'gold':''}" data-i="${j}" data-p="${p}" onclick="trSel(${j})" aria-label="${esc(x.t)}">${x.soon?'<span class=tcvs><i>★</i><small>EM BREVE</small></span>':`<img src="${capa(x.id)}" alt="" draggable=false>`}</button>`}).join('')}
function infHTML(x){const g=x.k==='e'?' ★ PREMIUM':'';
 let act;if(x.soon)act=`<button class=trplay disabled>Em breve</button>`;
 else if(x.done)act=`<button class=trplay onclick="trRestart(${x.i})">↻ Jogar de novo</button>`;
 else if(x.p)act=`<button class=trplay onclick="trStart(${x.i})">▶ Continuar</button><button class="trplay gh" onclick="trRestart(${x.i})">↻ Reiniciar</button>`;
 else act=`<button class=trplay onclick="trStart(${x.i})">▶ Jogar</button>`;
 return `<small style="color:${COL[x.k]}">${x.lab}${g} · ${stTxt(x).toUpperCase().replace('✓ ','')}</small><b>${esc(x.t)}</b><span>${esc(x.sub||'')}</span><div class=tract>${act}</div>`}
/* reiniciar um caso (a partir da tela da cidade); se já estiver em andamento, pergunta antes */
window.trRestart=(i,ok)=>{const n=trNodes()[i];if(!n)return;
 if(!ok&&!n.done&&n.p){const o=document.getElementById('trc');if(!o)return;trRsX();const m=document.createElement('div');m.id='trrs';m.innerHTML=`<div class=trrsc><b>Reiniciar este caso?</b><p>O progresso de "${esc(n.t)}" será apagado e você começa do zero.</p><button class=trplay onclick="trRestart(${i},1)">Reiniciar</button><button class="trplay gh" onclick="trRsX()">Cancelar</button></div>`;o.appendChild(m);return}
 trRsX();trClose();
 if(n.k==='r'){delete RQM().prog[n.id];msave();rqOpen(n.id)}
 else if(n.k==='t'){delete TLM().prog[n.id];msave();tlOpen(n.id)}
 else ptmStart(n.id,1)};
window.trRsX=()=>{const m=document.getElementById('trrs');if(m)m.remove()};
function chHTML(){const c=cities()[TRS.ci],ns=pad(TRS.ci),sel=Math.max(0,Math.min(TRS.sel,ns.length-1)),prem=ns.find(x=>x.k==='e'&&!x.soon);
 return `<div class=trhd><button class=trbk onclick="trClose()" aria-label="Voltar ao mapa"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div><small>CAPÍTULO ${c.ci+1} · ${esc(c.n.toUpperCase())} · ${c.uf}</small><h2>Escolha o caso</h2></div></div>
<div class=tcf id=trcf>${covHTML(ns,sel)}</div><div class=tin id=trinf>${infHTML(ns[sel])}</div>
<div class=trmt><h4>SUA TRILHA EM ${esc(c.n.toUpperCase())} · TOQUE EM UM PONTO PARA VER A CAPA</h4><div class=tcw id=trcw>${curveHTML(ns,sel)}</div>
<div class=tcz id=trcz>${ns.map((x,i)=>`<button class="${x.done?'d':''} ${i===sel?'cur':''} ${x.k==='e'?'e':''}" onclick="trSel(${i})">${x.done?'✓ ':x.k==='e'?'★ ':''}${esc(x.t)}</button>`).join('')}</div>
<p class=trnote>${prem?'O capítulo termina no premium <b>'+esc(prem.t)+'</b>. ':c.soon?'Mais casos de Santos estão sendo preparados. Quando o premium chegar, ele fecha este capítulo.':''}</p>${c.full&&TRFIM[c.id]&&(META.trfin||{})[c.id]?`<button class=trbtn2 onclick="trFinReplay(${c.ci})" style="display:block;margin:6px auto 14px;background:none;border:1px solid #eaa73c88;color:#eaa73c;border-radius:999px;padding:9px 16px;font:600 13px var(--ui,Arial)">☎ Ouvir de novo a ligação da Regina</button>`:''}</div>`}
window.trFinReplay=ci=>{const c=CT[ci];if(!c)return;META.trfin=META.trfin||{};delete META.trfin[c.id];try{msave()}catch(e){}trFinMaybe(ci)};
window.trCity=(ci,sel)=>{const CS=cities();if(!CS[ci]||!CS[ci].open)return;TRS.ci=ci;const ns=pad(ci);let s=sel;if(s==null){s=ns.findIndex(x=>x.cur);if(s<0)s=ns.length-1}TRS.sel=s;
 let o=document.getElementById('trc');if(!o){o=document.createElement('div');o.id='trc';o.setAttribute('role','dialog');o.setAttribute('aria-label','Capítulo da trilha');(document.getElementById('app')||document.body).appendChild(o)}
 o.innerHTML=chHTML();o.scrollTop=0;wire(o);try{AU&&AU.sfx&&AU.sfx('tap')}catch(e){}setTimeout(()=>{try{trFinMaybe(ci)}catch(e){}},450)};
function wire(o){const cf=o.querySelector('#trcf');if(!cf||cf._w)return;cf._w=1;let x0=null;cf.addEventListener('pointerdown',e=>{x0=e.clientX});cf.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40)trSel(TRS.sel+(dx<0?1:-1))});cf.addEventListener('pointercancel',()=>x0=null)}
window.trSel=i=>{const ns=pad(TRS.ci);if(i<0||i>=ns.length||i===TRS.sel)return;TRS.sel=i;const o=document.getElementById('trc');if(!o)return;const cf=o.querySelector('#trcf');
 /* os pôsteres deslizam de um lugar para o outro (a posição vem do data-p), em vez de serem redesenhados */
 const els=cf.querySelectorAll('.tcv');if(els.length!==ns.length)cf.innerHTML=covHTML(ns,i);else els.forEach((e,j)=>{e.dataset.p=Math.max(-3,Math.min(3,j-i))});
 const inf=o.querySelector('#trinf');inf.innerHTML=infHTML(ns[i]);inf.classList.remove('fx');void inf.offsetWidth;inf.classList.add('fx');
 o.querySelector('#trcw').innerHTML=curveHTML(ns,i);
 o.querySelectorAll('#trcz button').forEach((b,j)=>b.classList.toggle('cur',j===i))};
const ctOf=id=>CT.find(c=>c.cs.some(x=>x[1]===id))||null;
/* ao terminar (ou sair de) um caso rápido ou de linha do tempo: volta para a tela da cidade daquele caso */
window.trBack=id=>{const ct=ctOf(id);if(!ct||!solo())return false;const ci=CT.indexOf(ct);ARQ=1;RQT=6;MENU=1;render();const s=pad(ci).findIndex(x=>x.id===id);trCity(ci,s<0?undefined:s);return true};
window.trBackLbl=(id,def)=>{const ct=ctOf(id);return ct&&solo()?'Voltar aos casos de '+ct.n:def};
window.trClose=()=>{const o=document.getElementById('trc');if(o)o.remove()};

/* ============ fim de capítulo: a chefe avisa que a cidade terminou e apresenta a próxima ============ */
const TRFIM={
tir:{t:'Tiradentes concluída',b:'o convento de Santa Clara voltou a ter paz e Tiradentes pode dormir em silêncio. Do clube de xadrez à vinícola, cada prova e cada depoimento foram bem trabalhados.',n:'Sua próxima parada é Nova Friburgo, no Rio de Janeiro. Na Região Serrana, entre montanhas, neblina e casarões de herança suíça e alemã, o clima é fresco e os segredos são antigos. A mansão, o teatro e o museu do tempo esperam por você.'},
nf:{t:'Nova Friburgo concluída',b:'a mansão, o teatro e o museu do tempo voltaram à rotina. A Região Serrana agradece e a neblina já começa a abrir.',n:'Sua próxima parada é Piracicaba, no interior de São Paulo. Banhada pelo rio, entre canaviais, engenhos e uma tradição de circo e de feira, a cidade tem sotaque caipira e muito segredo guardado atrás do balcão.'},
pir:{t:'Piracicaba concluída',b:'a joalheria, a estação e o circo estão em ordem, e o rio segue seu caminho sem sobressaltos.',n:'Sua próxima parada é Belo Horizonte, a capital de Minas Gerais. A cidade tem avenidas largas, montanhas ao redor, bares onde todo mundo se conhece, galerias de arte e rádios que nunca dormem. Prepare o ouvido: lá, o som também guarda pistas.'},
bh:{t:'Belo Horizonte concluída',b:'a galeria, o edifício e a rádio voltaram à calma. A capital mineira respira aliviada.',n:'Sua próxima parada é Santos, no litoral de São Paulo. Entre navios, guindastes e maresia, fica o maior porto da América Latina. Os casos de lá chegam em breve: assim que a delegacia estiver pronta, eu aviso.'}};
const trTit=()=>{const g=(typeof plv==='function'&&plv().g)||'f';return g==='f'?'Delegada':g==='n'?'Delegade':'Delegado'};
/* ids de cidade com áudio gravado da chefe (assets/voz/fim_<id>_1.mp3, fim_<id>_1_a.mp3 para delegada e fim_<id>_2.mp3). Sem áudio, a fala só aparece digitada. */
const TRFV={tir:1,nf:1,pir:1,bh:1};
let TRF=null;
window.trFinX=()=>{if(TRF){clearInterval(TRF.iv);clearTimeout(TRF.to);try{if(TRF.au){TRF.au.pause();TRF.au.removeAttribute('src');TRF.au.load()}}catch(e){}}TRF=null;const o=document.getElementById('trfin');if(o)o.remove()};
window.trFinGo=ci=>{const c=CT[ci];META.trfin=META.trfin||{};if(c)META.trfin[c.id]=1;try{msave()}catch(e){}trFinX();const nx=cities()[ci+1];if(nx&&nx.open&&!nx.soon)trCity(ci+1)};
window.trFinStay=ci=>{const c=CT[ci];META.trfin=META.trfin||{};if(c)META.trfin[c.id]=1;try{msave()}catch(e){}trFinX()};
function trVoz(src){const a=new Audio(src);a.preload='auto';a.volume=.9;try{AU.init();const x=AU.x;if(x&&x.state==='suspended')x.resume();if(!x||!AU.mg)throw 0;const sc=x.createMediaElementSource(a),hp=x.createBiquadFilter(),lp=x.createBiquadFilter();hp.type='highpass';hp.frequency.value=260;lp.type='lowpass';lp.frequency.value=3600;sc.connect(hp);hp.connect(lp);lp.connect(AU.mg)}catch(e){a.volume=.9}return a}
function trFinDone(){if(!TRF||TRF.fin)return;const o=document.getElementById('trfin');if(!o){trFinX();return}TRF.fin=1;clearInterval(TRF.iv);clearTimeout(TRF.to);try{if(TRF.au)TRF.au.pause()}catch(e){}const ci=TRF.ci,c=CT[ci],nx=cities()[ci+1],go=nx&&nx.open&&!nx.soon;
 o.querySelectorAll('.trfs').forEach((e,k)=>{e.textContent=TRF.tx[k]});const pl=o.querySelector('#trfpl');if(pl)pl.remove();const sp=o.querySelector('.avl');if(sp)sp.classList.remove('talk');o.querySelector('#trflb').textContent='CHAMADA ENCERRADA';
 const b=o.querySelector('#trfbt');b.innerHTML=(nx?`<div class=trfp><span>PRÓXIMA CIDADE</span><b>${esc(nx.n)} · ${esc(nx.uf)}</b><i>${esc(nx.reg)}</i></div>`:'')+`<button class=trplay onclick="trFinGo(${ci})">${go?'Seguir para '+esc(nx.n):'Entendido'}</button>${go?`<button class="trplay trgh" onclick="trFinStay(${ci})">Ficar em ${esc(c.n)}</button>`:''}`;b.classList.add('on')}
window.trFinDone=trFinDone; /* o botão 'Pular' chama pelo HTML, então precisa ser global */
function trFinTipo(k){if(!TRF||TRF.fin)return;const o=document.getElementById('trfin');if(!o)return;if(k>=TRF.tx.length){TRF.to=setTimeout(trFinDone,500);return}
 const el=o.querySelectorAll('.trfs')[k];el.parentNode.style.display='block';const tx=TRF.tx[k];let i=0,ms=28,step=()=>{clearInterval(TRF.iv);TRF.iv=setInterval(()=>{i++;el.textContent=tx.slice(0,i);const sc=o.querySelector('#trfbx');if(sc)sc.scrollTop=sc.scrollHeight;if(i>=tx.length){clearInterval(TRF.iv);const nx=()=>{TRF.to=setTimeout(()=>trFinTipo(k+1),k===0?700:200)},au=TRF.au;if(src&&au&&!au.ended&&isFinite(au.duration)&&au.duration>0){let d=0;const g=()=>{if(d)return;d=1;nx()};au.addEventListener('ended',g,{once:true});TRF.to=setTimeout(g,Math.max(0,au.duration-au.currentTime)*1000+1500)}else nx()}},ms)};
 const src=TRF.src[k];if(!src){step();return}
 const a=trVoz(src);TRF.au=a;let ok=0;const fb=setTimeout(()=>{if(!ok){ok=1;step()}},1200);
 a.addEventListener('loadedmetadata',()=>{if(ok)return;ok=1;clearTimeout(fb);if(isFinite(a.duration)&&a.duration>1)ms=Math.max(14,Math.min(140,a.duration*1000*.96/tx.length));step()});
 a.addEventListener('error',()=>{if(ok)return;ok=1;clearTimeout(fb);TRF.au=null;step()});
 a.addEventListener('ended',()=>{});const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{if(!ok){ok=1;clearTimeout(fb);step()}})}
window.trFinAtender=()=>{if(!TRF)return;const o=document.getElementById('trfin');if(!o)return;TRF.on=1;try{AU.fx('tick')}catch(e){}
 o.querySelector('#trflb').textContent='CHAMADA EM ANDAMENTO';const rg=o.querySelector('#trfav');rg.classList.remove('ring');rg.innerHTML=`<span class="avl talk">${av('chefe',96,0)}</span>`;
 o.querySelector('#trfst').innerHTML=`<div id=trfbx class=trfbx>${TRF.tx.map(()=>'<div class="bub a" style="display:none"><span class=trfs></span></div>').join('')}</div><button id=trfpl class=trfsk onclick="trFinDone()">Pular ›</button><div id=trfbt class=trfbt></div>`;trFinTipo(0)};
window.trFinMaybe=ci=>{const c=CT[ci],cs=cities()[ci],f=TRFIM[c&&c.id];if(!f||!cs||!cs.full)return false;META.trfin=META.trfin||{};if(META.trfin[c.id])return false;if(document.getElementById('trfin'))return true;
 trFinX(); /* limpa uma chamada antiga sem tela, para o relógio dela não encerrar a nova */
 const q=(typeof plv==='function'&&plv())||{},nm=esc((q.n||'').slice(0,14)),fem=q.g==='f',has=TRFV[c.id];
 TRF={ci,tx:[`${trTit()}${nm?' '+nm:''}, ${f.b}`,f.n],src:has?[`assets/voz/fim_${c.id}_1${fem?'_a':''}.mp3`,`assets/voz/fim_${c.id}_2.mp3`]:[null,null]};
 const o=document.createElement('div');o.id='trfin';o.setAttribute('role','dialog');o.setAttribute('aria-label',f.t);
 o.innerHTML=`<div class=trfcl><div id=trflb class=mut>CHAMADA RECEBIDA</div><div id=trfav class=ring style="margin:16px auto">${av('chefe',96,0)}</div><h2>Regina Vaz</h2><div id=trfst><p class=mut>Chefe da delegacia está ligando para você...</p><button class=trfat onclick="trFinAtender()">Atender</button></div></div>`;
 (document.getElementById('app')||document.body).appendChild(o);try{AU.fx('chime')}catch(e){}return true};
window.trFinCheck=id=>{const ct=ctOf(id);if(!ct||!solo())return false;const ci=CT.indexOf(ct),cs=cities()[ci];if(!cs||!cs.full||!TRFIM[ct.id])return false;META.trfin=META.trfin||{};if(META.trfin[ct.id])return false;return trBack(id)};
{const _tm=toMenu;toMenu=function(){const cid=C&&C.id;const r=_tm.apply(this,arguments);try{if(cid)trFinCheck(cid)}catch(e){}return r}}
/* o capítulo some quando a tela do Arquivo/Trilha deixa de estar aberta (ex.: ao começar um caso) */
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{trMockCam()}catch(e){}const o=document.getElementById('trc');if(o&&!(MENU&&ARQ&&RQT===6))o.remove();const m=document.getElementById('trim');if(m&&!(MENU&&ARQ&&RQT===6))m.remove();if(document.getElementById('trfin')&&!(MENU&&ARQ&&RQT===6))trFinX();return r}}

/* tela inicial: barra no topo (investigador e atalhos) e cartão do mapa embaixo */
const GALS='<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg>';
window.trHomeTop=()=>{const nm=esc(((META.pl&&META.pl.n)||'Investigador').slice(0,14)),du=window.amMode&&amMode()!=='solo';
 return `<div class=htop><button class=hinv onclick="plOpen()" aria-label="Investigador"><span class=hav>${av('det',30)}</span><span>${nm}</span></button><div class=hic><button class="${du?'on':''}" onclick="amDupla()" aria-label="Modo dupla">${eic('👥')}</button><button onclick="GAL=1;render()" aria-label="Galeria">${GALS}</button><button onclick="SET=1;render()" aria-label="Ajustes">${eic('⚙')}</button></div></div>`};
window.trHomeCard=()=>{if(!solo()){const m=window.amMode?amMode():'rev',nme=(window.AMN&&AMN[m]&&AMN[m][1])||'Dupla';
  return `<div class=hcard><span class="hth hdu">${eic('👥')}</span><div class=hct><small>MODO DUPLA</small><b>${esc(nme)}</b><span>Casos principais, rápidos e linha do tempo</span><button class=hgo onclick="ARQ=1;render()">ACESSAR CASOS</button></div></div>`}
 const L=trNodes(),dn=L.filter(n=>n.done).length,CS=cities(),nx=trNext(),t=(nx&&CS[nx.ci])||CS[CS.length-1];
 const map=mapHTML(CS,CS.length).replace('<svg id=trsvg viewBox="0 0 435 560"','<svg viewBox="0 0 435 330" preserveAspectRatio="xMidYMid slice"').replace('<g id=trg>','<g class=trg>');
 return `<div class=hcard><span class=hth>${map}</span><div class=hct><small>${dn?'SEU MAPA':'COMECE POR AQUI'}</small><b>${esc(t.n)} (${t.uf})</b><span>${t.dn} de ${t.ns.length+(t.soon?1:0)} casos · ${dn} de ${L.length} no total</span><button class=hgo onclick="ARQ=1;RQT=6;render()">ACESSAR MAPA</button></div></div>`};
window.trPlay=()=>trHomeCard();
/* a primeira tela pode ser desenhada antes deste arquivo carregar (sem barra e sem cartão): redesenha a tela inicial uma vez, para a tela de "toque para começar" já nascer igual à tela inicial */
window.addEventListener('load',()=>{try{if(document.querySelector('.hmh')&&!document.querySelector('.hcard'))render()}catch(e){}});
})();

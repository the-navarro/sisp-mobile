/* ===== Celular apreendido =====
   Prova interativa: o jogador mexe no celular de uma vítima ou de um suspeito
   (conversas, galeria, notas, banco e áudios). Cada caso descreve o aparelho com
   cela('<caso>','<id da prova>',{dono, tela, apps:{...}}).
   - Apps podem ter senha: {pin:'1403', dica:'...'}; a senha certa fica salva no caso.
   - Qualquer mensagem, foto, nota, lançamento ou áudio pode ter:
       nota:'texto'  -> botão "Anotar no Caderno"
       prova:'id'    -> botão "Registrar como prova" (a prova precisa existir em CL)
       se:'c:id' | 'q:id' | 'i:id' -> só aparece depois dessa prova analisada, pergunta feita ou prova coletada
   O celular fica numa camada própria, fora da tela do jogo, para não perder o lugar a cada atualização. */
(function(){
window.CELA=window.CELA||{};
window.cela=(cs,id,o)=>{CELA[cs+':'+id]=o};
let CV=null;
const E=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const key=()=>C.id+':'+CV.id;
const dat=()=>CV&&typeof C!=='undefined'&&C&&CELA[key()];
const vis=x=>!x.se||(typeof cnd==='function'&&cnd(x.se));
const APPS={conversas:['💬','Conversas','#2fbf71'],galeria:['🖼️','Galeria','#e8577a'],notas:['📝','Notas','#e8b23a'],banco:['🏦','Banco','#6a4ae0'],audios:['🎙️','Gravações','#3a8ee8'],contatos:['👤','Contatos','#3aa89a']};
const st=()=>{S.cel=S.cel||{};return S.cel};
const aberto=a=>!!st()[key()+':'+a];
const anotado=k=>!!(S.sd||{})['cel:'+key()+':'+k];

window.celBtn=id=>typeof C!=='undefined'&&C&&CELA[C.id+':'+id]?`<button class=btn style="width:100%;margin-top:10px;background:#2a3446;color:#e8edf5" onclick="celOpen('${id}')">📱 Abrir o celular</button>`:'';
window.celOpen=id=>{CV={id,app:null,th:null,ft:null,nt:null,lock:null,pin:'',err:''};try{if(typeof insx==='function')insx()}catch(e){}draw()};
window.celClose=()=>{celStop();CV=null;draw()};
window.celBack=()=>{celStop();if(CV.th!=null||CV.ft!=null||CV.nt!=null){CV.th=CV.ft=CV.nt=null}else if(CV.lock){CV.lock=null}else if(CV.app){CV.app=null}else{celClose();return}draw()};
window.celApp=a=>{const d=dat(),ap=d.apps[a];if(ap&&ap.pin&&!aberto(a)){CV.lock=a;CV.pin='';CV.err=''}else{CV.app=a;CV.th=CV.ft=CV.nt=null}draw()};
window.celKey=n=>{const d=dat(),ap=d.apps[CV.lock];if(n==='x'){CV.pin=CV.pin.slice(0,-1);CV.err='';draw();return}
 if(CV.pin.length>=ap.pin.length)return;CV.pin+=n;CV.err='';
 if(CV.pin.length===ap.pin.length){if(CV.pin===ap.pin){st()[key()+':'+CV.lock]=1;save();AU.fx&&AU.fx('chime');CV.app=CV.lock;CV.lock=null;CV.pin='';tst('🔓 '+(APPS[CV.app]||['',CV.app])[1]+' desbloqueado.')}else{CV.err='Senha incorreta.';CV.pin='';AU.fx&&AU.fx('tick')}}
 draw()};
window.celOpenTh=i=>{CV.th=i;draw();const m=document.getElementById('celmsgs');if(m)m.scrollTop=m.scrollHeight};
window.celOpenFt=i=>{CV.ft=i;draw()};
window.celOpenNt=i=>{CV.nt=i;draw()};
window.celNote=(k,t)=>{if(anotado(k))return;S.sd=S.sd||{};S.sd['cel:'+key()+':'+k]=1;S.nb=S.nb||[];S.nb.unshift({id:Date.now(),t:'Celular ('+((CL[CV.id]||{}).n||'apreendido')+'): '+t,c:hm(S.clock)});save();AU.fx&&AU.fx('grab');tst('📌 Anotado no Caderno.');draw()};
window.celProva=p=>{if(!CL[p]||S.inv.includes(p))return;grab(p);draw()};
let AUD=null;
function celStop(){try{if(AUD){AUD.pause();AUD=null}}catch(e){}}
window.celPlay=(src)=>{celStop();try{AUD=new Audio(src);AUD.play().catch(()=>{})}catch(e){}};

/* botões de anotar e registrar, usados em todos os apps */
const acts=(x,k)=>{let h='';
 if(x.nota)h+=anotado(k)?`<span class=celok>✓ Anotado</span>`:`<button class=celact onclick="event.stopPropagation();celNote('${k}','${E(x.nota).replace(/'/g,'&#39;')}')">📌 Anotar no Caderno</button>`;
 if(x.prova&&CL[x.prova])h+=S.inv.includes(x.prova)?`<span class=celok>✓ Prova registrada</span>`:`<button class=celact onclick="event.stopPropagation();celProva('${x.prova}')">🧾 Registrar como prova</button>`;
 return h?`<div class=celacts>${h}</div>`:''};

function telaInicio(d){const ap=Object.keys(d.apps).filter(a=>vis(d.apps[a]));
 return `<div class=celhome style="${d.fundo?`background-image:linear-gradient(#0008,#000a),url('${d.fundo}')`:''}"><div class=celclk>${hm(S.clock)}</div><div class=celdono>${E(d.tela||('Celular de '+d.dono))}</div>
 <div class=celgrid>${ap.map(a=>{const m=APPS[a]||['📱',a,'#556'],ap2=d.apps[a],tr=ap2.pin&&!aberto(a);return `<button class=celico onclick="celApp('${a}')"><i style="background:${m[2]}">${m[0]}${tr?'<b>🔒</b>':''}</i><span>${E(ap2.nome||m[1])}</span></button>`}).join('')}</div>
 ${d.aviso?`<div class=celaviso>${E(d.aviso)}</div>`:''}</div>`}

function telaSenha(d){const ap=d.apps[CV.lock],n=ap.pin.length;
 return `<div class=cellock><div style="font-size:34px">🔒</div><b>${E((APPS[CV.lock]||['',CV.lock])[1])} protegido</b><p class=mut>${E(ap.dica||'Digite a senha.')}</p>
 <div class=celdots>${Array.from({length:n},(_,i)=>`<i class="${i<CV.pin.length?'on':''}"></i>`).join('')}</div><div class=celerr>${E(CV.err)}</div>
 <div class=celkp>${['1','2','3','4','5','6','7','8','9','','0','x'].map(k=>k?`<button onclick="celKey('${k}')">${k==='x'?'⌫':k}</button>`:'<span></span>').join('')}</div></div>`}

function telaConversas(d){const L=(d.apps.conversas.lista||[]).filter(vis);
 if(CV.th!=null){const t=L[CV.th];const ms=(t.msgs||[]).filter(vis);
  return `<div class=celth id=celmsgs>${ms.map((m,i)=>m.dia?`<div class=celdia>${E(m.dia)}</div>`:`<div class="celb ${m.eu?'eu':''}"><span>${E(m.t)}</span>${m.img?`<img src="${m.img}" alt="" onclick="this.classList.toggle('zm')">`:''}<em>${E(m.h||'')}</em>${acts(m,'c'+CV.th+'_'+i)}</div>`).join('')}</div>`}
 return `<div class=cellist>${L.map((t,i)=>{const ms=(t.msgs||[]).filter(x=>vis(x)&&!x.dia),u=ms[ms.length-1]||{};return `<button class=celrow onclick="celOpenTh(${i})"><i class=celav style="background:${t.cor||'#4a5a6a'}">${E(t.av||(t.n||'?')[0])}</i><span><b>${E(t.n)}</b><small>${E(u.t||'')}</small></span><em>${E(u.h||'')}</em></button>`}).join('')}</div>`}

function telaGaleria(d){const L=(d.apps.galeria.fotos||[]).filter(vis);
 if(CV.ft!=null){const f=L[CV.ft];return `<div class=celfoto><img src="${f.src}" alt="" onclick="this.classList.toggle('zm')"><p>${E(f.leg||'')}</p><small class=mut>${E(f.h||'')}</small>${acts(f,'g'+CV.ft)}<p class=mut style="font-size:12px">Toque na foto para ampliar.</p></div>`}
 return `<div class=celgal>${L.map((f,i)=>`<button onclick="celOpenFt(${i})"><img src="${f.src}" alt="" loading=lazy></button>`).join('')}</div>`}

function telaNotas(d){const L=(d.apps.notas.lista||[]).filter(vis);
 if(CV.nt!=null){const n=L[CV.nt];return `<div class=celpap><small>${E(n.h||'')}</small><h3>${E(n.tit)}</h3><p>${E(n.txt)}</p>${acts(n,'n'+CV.nt)}</div>`}
 return `<div class=cellist>${L.map((n,i)=>`<button class=celrow onclick="celOpenNt(${i})"><span><b>${E(n.tit)}</b><small>${E(n.txt).slice(0,60)}</small></span><em>${E(n.h||'')}</em></button>`).join('')}</div>`}

function telaBanco(d){const b=d.apps.banco,L=(b.extrato||[]).filter(vis);
 return `<div class=celbk><div class=celbkh><small>${E(b.titular||d.dono)}</small><b>${E(b.saldo||'')}</b><span>${E(b.banco||'Banco')}</span></div>${L.map((x,i)=>`<div class=celbkr><span><b>${E(x.desc)}</b><small>${E(x.d||'')}</small></span><em class="${(x.v||'').trim().startsWith('+')?'in':''}">${E(x.v||'')}</em>${acts(x,'b'+i)}</div>`).join('')}</div>`}

function telaAudios(d){const L=(d.apps.audios.lista||[]).filter(vis);
 return `<div class=cellist>${L.map((a,i)=>`<div class=celaud><button class=celpl onclick="celPlay('${a.src}')">▶</button><span><b>${E(a.n)}</b><small>${E(a.h||'')}${a.dur?' · '+E(a.dur):''}</small>${a.transc?`<i>${E(a.transc)}</i>`:''}</span>${acts(a,'a'+i)}</div>`).join('')}</div>`}

function telaContatos(d){const L=(d.apps.contatos.lista||[]).filter(vis);
 return `<div class=cellist>${L.map((c,i)=>`<div class=celrow style="cursor:default"><i class=celav style="background:${c.cor||'#4a5a6a'}">${E((c.n||'?')[0])}</i><span><b>${E(c.n)}</b><small>${E(c.num||'')}${c.obs?' · '+E(c.obs):''}</small></span>${acts(c,'k'+i)}</div>`).join('')}</div>`}

const TELAS={conversas:telaConversas,galeria:telaGaleria,notas:telaNotas,banco:telaBanco,audios:telaAudios,contatos:telaContatos};
function draw(){let el=document.getElementById('celov');
 const d=dat();if(!CV||!d||(typeof MENU!=='undefined'&&MENU)){if(el)el.remove();if(CV&&(!d||MENU))CV=null;return}
 if(!el){el=document.createElement('div');el.id='celov';document.body.appendChild(el)}
 let tit='Celular de '+d.dono,body;
 if(CV.lock){body=telaSenha(d);tit='Senha'}
 else if(CV.app){const ap=d.apps[CV.app],L=ap.lista||ap.fotos||[];tit=ap.nome||(APPS[CV.app]||['',CV.app])[1];if(CV.app==='conversas'&&CV.th!=null)tit=(L.filter(vis)[CV.th]||{}).n||tit;body=(TELAS[CV.app]||(()=>''))(d)}
 else body=telaInicio(d);
 el.innerHTML=`<div class=celwrap><div class=celtop><button onclick="celBack()">‹</button><b>${E(tit)}</b><button onclick="celClose()">Fechar</button></div><div class=celbody>${body}</div></div>`}
window.celDraw=draw;
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(CV)draw()}catch(e){}return r}}

document.head.insertAdjacentHTML('beforeend',`<style>
#celov{position:fixed;inset:0;z-index:75;background:#05070b;display:flex;justify-content:center;color:#e8edf5}
.celwrap{width:100%;max-width:440px;height:100%;display:flex;flex-direction:column;background:#0b1016}
.celtop{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid #ffffff1a;background:#101820}
.celtop b{flex:1;text-align:center;font:700 16px var(--ty,system-ui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.celtop button{background:#ffffff12;border:0;color:inherit;border-radius:10px;padding:8px 12px;font:inherit;cursor:pointer}
.celbody{flex:1;overflow:auto;-webkit-overflow-scrolling:touch}
.celhome{min-height:100%;padding:26px 18px;background:radial-gradient(120% 80% at 50% 0,#1f3a4a,#0b1016 70%);background-size:cover;background-position:center}
.celclk{font-size:56px;font-weight:300;text-align:center;letter-spacing:-.02em}.celdono{text-align:center;color:#bcd0dc;font-size:13px;margin-bottom:30px}
.celgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px 8px}
.celico{background:none;border:0;color:inherit;font:inherit;font-size:11.5px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer}
.celico i{position:relative;width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:26px;font-style:normal;box-shadow:0 6px 16px #0008}
.celico i b{position:absolute;right:-4px;top:-6px;font-size:14px}
.celaviso{margin-top:26px;background:#ffffff10;border-radius:12px;padding:10px 12px;font-size:13px;color:#cfe0ea}
.cellock{padding:26px 18px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px}.cellock p{max-width:300px;font-size:13.5px}
.celdots{display:flex;gap:12px;margin:12px 0 2px}.celdots i{width:14px;height:14px;border-radius:50%;border:2px solid #8fb3c8}.celdots i.on{background:#8fb3c8}
.celerr{min-height:18px;color:#ff8a7a;font-size:13px}
.celkp{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;max-width:260px;margin-top:6px}.celkp button{height:58px;border-radius:50%;border:0;background:#ffffff14;color:inherit;font:400 22px system-ui;cursor:pointer}
.cellist{display:flex;flex-direction:column}
.celrow{display:flex;align-items:center;gap:12px;padding:12px 14px;border:0;border-bottom:1px solid #ffffff10;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;flex-wrap:wrap}
.celrow span{flex:1;min-width:0}.celrow b{display:block;font-size:15px}.celrow small{display:block;color:#9fb3c0;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.celrow em{font-style:normal;font-size:11.5px;color:#9fb3c0}
.celav{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;flex:none}
.celth{padding:12px;display:flex;flex-direction:column;gap:6px;background:#0d1419}
.celdia{align-self:center;font-size:11.5px;color:#9fb3c0;background:#ffffff0d;border-radius:8px;padding:3px 10px;margin:6px 0}
.celb{max-width:82%;align-self:flex-start;background:#1e2a33;border-radius:16px 16px 16px 5px;padding:8px 11px;font-size:15px;line-height:1.38}
.celb.eu{align-self:flex-end;background:#1f6a4a;border-radius:16px 16px 5px 16px}
.celb em{display:block;text-align:right;font-style:normal;font-size:10.5px;color:#ffffff80;margin-top:2px}
.celb img,.celfoto img{display:block;max-width:100%;border-radius:10px;margin-top:6px;cursor:zoom-in;transition:transform .2s}
img.zm{transform:scale(1.9);transform-origin:center;position:relative;z-index:2;cursor:zoom-out}
.celacts{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;width:100%}
.celact{background:#e8a83a;color:#1a1205;border:0;border-radius:10px;padding:6px 10px;font:700 12px inherit;cursor:pointer}
.celok{font-size:12px;color:#4be08a;font-weight:700}
.celgal{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;padding:3px}.celgal button{border:0;padding:0;background:#000;cursor:pointer}.celgal img{width:100%;aspect-ratio:1;object-fit:cover;display:block}
.celfoto{padding:14px;overflow:hidden}.celfoto p{margin:10px 0 4px;font-size:14.5px}
.celpap{margin:14px;background:#fff8dc;color:#2b2618;border-radius:6px;padding:16px 18px 22px;background-image:repeating-linear-gradient(#fff8dc 0 27px,#e8dcb0 27px 28px)}.celpap small{color:#8a7a50}.celpap h3{margin:4px 0 8px}.celpap p{white-space:pre-line;line-height:28px;font-size:15.5px;margin:0}
.celbk{background:#f3f1f8;color:#1d1530;min-height:100%}.celbkh{background:#5b2bd6;color:#fff;padding:18px 18px 22px;display:flex;flex-direction:column;gap:2px}.celbkh b{font-size:26px}.celbkh small,.celbkh span{opacity:.85;font-size:13px}
.celbkr{display:flex;align-items:center;gap:10px;background:#fff;margin:8px 12px;border-radius:12px;padding:11px 13px;flex-wrap:wrap}.celbkr span{flex:1;min-width:0}.celbkr small{display:block;color:#776f8a;font-size:12px}.celbkr em{font-style:normal;font-weight:800}.celbkr em.in{color:#1a9b5c}
.celaud{display:flex;align-items:flex-start;gap:12px;padding:12px 14px;border-bottom:1px solid #ffffff10;flex-wrap:wrap}.celaud span{flex:1;min-width:0}.celaud b{display:block}.celaud small{color:#9fb3c0;font-size:12px}.celaud i{display:block;margin-top:6px;font-size:13.5px;color:#cfe0ea}
.celpl{width:40px;height:40px;border-radius:50%;border:0;background:#3a8ee8;color:#fff;font-size:16px;cursor:pointer;flex:none}
</style>`);
})();

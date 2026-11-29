/* Pontes entre os casos e Arquivo Boreal.
   Ao concluir um caso da trilha e voltar para ela, chega uma mensagem no celular do delegado (casos/pontes.js).
   Algumas trazem um cartão novo para o Arquivo Boreal. Tudo fica guardado em META.pon (mensagens já recebidas)
   e pode ser relido pelo botão de mensagens na tela inicial. */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const QUEM={chefe:['Regina Vaz','Superintendente'],jose:['Dr. José','Perito criminal']};
const tit=()=>{const g=(typeof plv==='function'&&plv().g)||'f';return g==='f'?'Delegada':g==='n'?'Delegade':'Delegado'};
const fmt=s=>E(s).replace(/\{T\}/g,tit());
const rec=()=>{META.pon=META.pon||{};return META.pon};
const ordem=()=>{try{return trNodes().map(n=>n.id)}catch(e){return Object.keys(PONTES)}};
const feito=id=>{try{const n=trNodes().find(x=>x.id===id);return !!(n&&n.done)}catch(e){return false}};
const lista=()=>ordem().filter(id=>rec()[id]&&PONTES[id]);
const cartoes=()=>lista().filter(id=>PONTES[id].b);
let P=null; // {id} mensagem nova aberta | {arq:1,tab} arquivo aberto

window.ponTem=()=>lista().length>0;
let ULT=null; // caso cuja mensagem nova está aberta (para a chamada de fim de cidade vir depois)
/* quando a mensagem é da Regina e há cartão, o cartão chega numa segunda mensagem, do Dr. José (a Regina nunca fala da Boreal) */
const dupla=p=>p.de!=='jose'&&!!p.b;
const fase=(p,f)=>dupla(p)?(f?{de:'jose',msgs:[p.bi||'{T}, olhe isto.'],b:p.b}:{de:p.de,msgs:p.msgs}):{de:p.de,msgs:p.msgs,b:p.b};
window.ponMaybe=id=>{const p=PONTES[id];if(!p||rec()[id]||!feito(id))return false;if(typeof amMode==='function'&&amMode()!=='solo')return false;
 rec()[id]=Date.now();try{msave()}catch(e){}ULT=id;P={id,f:0,novo:1};draw();try{AU.fx('chime')}catch(e){}return true};
window.ponArq=tab=>{P={arq:1,tab:tab||'msg'};draw()};
window.ponTab=t=>{if(P)P.tab=t;draw()};
window.ponLer=id=>{P={id,f:0,volta:P&&P.arq?P.tab:null};draw()};
window.ponProx=()=>{if(!P)return;P.f=1;P.novo=1;draw();try{AU.fx('chime')}catch(e){}};
window.ponFechar=()=>{const v=P&&P.volta;if(v){P={arq:1,tab:v};draw();return}P=null;draw();
 /* a chamada de fim de cidade espera a mensagem ser lida */
 const id=ULT;ULT=null;try{const ci=trCities().findIndex(c=>c.cs.some(x=>x[1]===id));if(ci>=0)trFinMaybe(ci)}catch(e){}};

function bolhas(m){return m.msgs.map((t,i)=>`<div class=ponb style="animation-delay:${P.novo?(.35+i*.7):0}s">${fmt(t)}</div>`).join('')}
function cartao(id,b,novo){return `<div class="poncard${novo?' novo':''}"><small>${novo?'NOVO CARTÃO · ':''}ARQUIVO BOREAL</small><b>${E(b.tit)}</b><p>${E(b.txt)}</p><em>${E(nomeCaso(id))}</em></div>`}
function nomeCaso(id){try{const n=trNodes().find(x=>x.id===id);return n?n.t+' · '+n.city.n:''}catch(e){return ''}}
function telaMsg(){const p=PONTES[P.id],m=fase(p,P.f),q=QUEM[m.de]||QUEM.chefe,n=m.msgs.length,mais=dupla(p)&&!P.f;
 const bt=mais?`<button class=ponbtn onclick="ponProx()">Próxima mensagem</button>`:`${m.b&&!P.volta?`<button class="ponbtn gh" onclick="ponArq('bor')">Ver o Arquivo Boreal</button>`:''}<button class=ponbtn onclick="ponFechar()">${P.volta?'Voltar':'Fechar'}</button>`;
 return `<div class=ponwrap><div class=pontop><span class=ponav>${av(m.de,40,0)}</span><div><b>${q[0]}</b><small>${q[1]}${P.novo?' · agora':''}</small></div></div>
 <div class=ponth><div class=pondia>Depois de ${E(nomeCaso(P.id).split(' · ')[0])}</div>${bolhas(m)}
 ${m.b?`<div class=ponbx style="animation-delay:${P.novo?(.35+n*.7):0}s">${cartao(P.id,m.b,P.novo)}</div>`:''}</div>
 <div class=ponbt style="animation-delay:${P.novo?(.5+n*.7+(m.b?.6:0)):0}s">${bt}</div></div>`}
function telaArq(){const L=lista().slice().reverse(),C=cartoes();
 const msg=L.length?L.map(id=>{const p=PONTES[id],q=QUEM[p.de]||QUEM.chefe;return `<button class=ponrow onclick="ponLer('${id}')"><span class=ponav>${av(p.de,38,0)}</span><span><b>${q[0]}</b><small>${fmt(p.msgs[p.msgs.length-1])}</small></span><em>${E(nomeCaso(id).split(' · ')[0])}</em></button>`}).join(''):'<p class=ponvz>Nenhuma mensagem ainda. Conclua um caso da trilha.</p>';
 const bor=C.length?`<p class=ponint>Cartões reunidos depois de cada caso. Nem tudo o que aparece aqui fecha. Compare as datas, os nomes e quem sabia o quê.</p>`+C.map(id=>cartao(id,PONTES[id].b)).join(''):'<p class=ponvz>Nenhum cartão ainda.</p>';
 return `<div class=ponwrap><div class=pontop><b style="flex:1;text-align:center">Mensagens</b><button class=ponx onclick="ponFechar()">Fechar</button></div>
 <div class=pontabs><button class="${P.tab!=='bor'?'on':''}" onclick="ponTab('msg')">Mensagens</button><button class="${P.tab==='bor'?'on':''}" onclick="ponTab('bor')">Arquivo Boreal${C.length?' · '+C.length:''}</button></div>
 <div class=ponlist>${P.tab==='bor'?bor:msg}</div></div>`}
function draw(){let el=document.getElementById('ponov');
 if(!P||(typeof MENU!=='undefined'&&!MENU)){if(el)el.remove();P=null;fin(1);return}
 if(!el){el=document.createElement('div');el.id='ponov';el.setAttribute('role','dialog');document.body.appendChild(el)}
 el.innerHTML=P.arq?telaArq():telaMsg();if(P.novo)P.novo=0;fin(0)}
/* esconde a chamada de fim de cidade enquanto a mensagem estiver aberta */
function fin(mostra){const f=document.getElementById('trfin');if(f)f.style.visibility=mostra?'':'hidden'}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(P)draw()}catch(e){}return r}}
{const _f=window.trFinMaybe;window.trFinMaybe=function(ci){if(P)return false;return _f.apply(this,arguments)}}
/* ao voltar de um caso para a trilha */
{const _b=window.trBack;window.trBack=function(id){const r=_b.apply(this,arguments);if(r)setTimeout(()=>{try{ponMaybe(id)}catch(e){}},300);return r}}
/* quem já tinha casos concluídos antes das pontes recebe essas mensagens direto no arquivo, sem aviso */
window.addEventListener('load',()=>{try{if(META.ponIni)return;META.ponIni=1;ordem().forEach(id=>{if(PONTES[id]&&feito(id)&&!rec()[id])rec()[id]=1});msave()}catch(e){}});
/* botão de mensagens na barra da tela inicial */
{const _h=window.trHomeTop;window.trHomeTop=function(){const h=_h.apply(this,arguments);if(!ponTem())return h;
 const ic='<svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z"/></svg>';return h.replace('<div class=hic>',`<div class=hic><button onclick="ponArq()" aria-label="Mensagens">${ic}</button>`)}}

document.head.insertAdjacentHTML('beforeend',`<style>
#ponov{position:fixed;inset:0;z-index:1800;background:rgba(5,7,11,.72);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);display:flex;justify-content:center;align-items:center;padding:16px;color:#e8edf5}
.ponwrap{width:100%;max-width:420px;max-height:100%;display:flex;flex-direction:column;background:#0b1016;border:1px solid #ffffff1a;border-radius:20px;overflow:hidden;box-shadow:0 20px 50px #000a}
.pontop{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#101820;border-bottom:1px solid #ffffff14}
.pontop b{display:block;font-size:16px}.pontop small{display:block;color:#9fb3c0;font-size:12px}
.ponav{flex:none;display:inline-flex;border-radius:50%;overflow:hidden}
.ponx{background:#ffffff12;border:0;color:inherit;border-radius:10px;padding:8px 12px;font:inherit;cursor:pointer}
.ponth{flex:1;overflow:auto;padding:14px 12px;display:flex;flex-direction:column;gap:7px;background:#0d1419}
.pondia{align-self:center;font-size:11.5px;color:#9fb3c0;background:#ffffff0d;border-radius:8px;padding:3px 10px;margin-bottom:4px}
.ponb{max-width:86%;align-self:flex-start;background:#1e2a33;border-radius:16px 16px 16px 5px;padding:9px 12px;font-size:15px;line-height:1.4;animation:ponin .35s ease both}
.ponbx{animation:ponin .4s ease both;margin-top:6px}
.poncard{background:linear-gradient(160deg,#2a2412,#15130c);border:1px solid #f0c75e55;border-radius:14px;padding:12px 13px;margin-bottom:10px}
.poncard.novo{box-shadow:0 0 0 2px #f0c75e44,0 8px 22px #0007}
.poncard small{display:block;color:#f0c75e;font-size:10.5px;letter-spacing:.12em;font-weight:700}
.poncard b{display:block;font-size:16px;margin:4px 0 6px;color:#fff3d0}.poncard p{margin:0;font-size:14px;line-height:1.45;color:#e9dfc4}
.poncard em{display:block;margin-top:8px;font-style:normal;font-size:11.5px;color:#b9a77a}
.ponbt{display:flex;flex-direction:column;gap:8px;padding:12px;border-top:1px solid #ffffff12;animation:ponin .3s ease both}
.ponbtn{border:0;border-radius:12px;padding:13px;font:700 15px var(--ty,system-ui);background:#f0c75e;color:#1a1408;cursor:pointer}
.ponbtn.gh{background:#ffffff12;color:#f0c75e}
.pontabs{display:flex;gap:6px;padding:8px 10px;background:#101820}
.pontabs button{flex:1;border:0;border-radius:10px;padding:9px;font:600 13.5px var(--ty,system-ui);background:#ffffff0c;color:#bcd0dc;cursor:pointer}
.pontabs button.on{background:#f0c75e;color:#1a1408}
.ponlist{flex:1;overflow:auto;padding:10px 12px;min-height:200px}
.ponrow{display:flex;align-items:center;gap:11px;width:100%;padding:10px 4px;border:0;border-bottom:1px solid #ffffff10;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.ponrow span:nth-child(2){flex:1;min-width:0}.ponrow b{display:block;font-size:15px}
.ponrow small{display:block;color:#9fb3c0;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ponrow em{font-style:normal;font-size:11px;color:#9fb3c0;max-width:34%;text-align:right}
.ponint{font-size:13px;color:#bcd0dc;margin:2px 0 12px;line-height:1.45}
.ponvz{color:#9fb3c0;text-align:center;padding:30px 10px}
@keyframes ponin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
</style>`);
})();

/* Pontes entre os casos.
   Ao concluir um caso da trilha e voltar para ela, chega uma mensagem no celular do delegado (casos/pontes.js).
   Quando há achado da Boreal, chega uma segunda mensagem, do Dr. José (a Regina nunca fala da Boreal).
   O vazamento em si vai para o Dossiê (js/53-dossie.js). Tudo fica guardado em META.pon e pode ser relido
   pelo botão de mensagens na tela inicial. */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const QUEM={chefe:['Regina Vaz','Superintendente'],jose:['Dr. José','Perito criminal'],malu:['Malu Rangel','Escrivã júnior da Superintendência']};
const tit=()=>{const g=(typeof plv==='function'&&plv().g)||'f';return g==='f'?'Delegada':g==='n'?'Delegade':'Delegado'};
const fmt=s=>E(s).replace(/\{T\}/g,tit());
const rec=()=>{META.pon=META.pon||{};return META.pon};
const ordem=()=>{try{return trNodes().map(n=>n.id)}catch(e){return Object.keys(PONTES)}};
const feito=id=>{try{const n=trNodes().find(x=>x.id===id);return !!(n&&n.done)}catch(e){return false}};
const lista=()=>ordem().filter(id=>rec()[id]&&PONTES[id]);
let P=null; // {id,f} mensagem aberta | {arq:1} lista de mensagens aberta
let ULT=null; // caso cuja mensagem nova está aberta (para a chamada de fim de cidade vir depois)

window.ponTem=()=>lista().length>0;
/* mensagens em sequência: quem manda a ponte, depois o Dr. José (achado da Boreal) e depois a Malu (escrivã júnior) */
const fases=p=>[{de:p.de,msgs:p.msgs}].concat(p.jm&&p.jm.length?[{de:'jose',msgs:p.jm}]:[],p.om&&p.om.length?[{de:'malu',msgs:p.om}]:[]);
const dupla=p=>fases(p).length>1;
window.ponMaybe=id=>{const p=PONTES[id];if(!p||rec()[id]||!feito(id))return false;if(typeof amMode==='function'&&amMode()!=='solo')return false;
 rec()[id]=Date.now();try{msave()}catch(e){}ULT=id;P={id,f:0,novo:1};draw();try{AU.fx('chime')}catch(e){}return true};
window.ponArq=()=>{P={arq:1};draw()};
window.ponLer=id=>{P={id,f:0,volta:P&&P.arq?1:0};draw()};
window.ponProx=()=>{if(!P)return;P.f=(P.f||0)+1;P.novo=1;draw();try{AU.fx('chime')}catch(e){}};
window.ponFechar=()=>{if(P&&P.volta){P={arq:1};draw();return}P=null;draw();
 /* a chamada de fim de cidade espera a mensagem ser lida */
 const id=ULT;ULT=null;try{const ci=trCities().findIndex(c=>c.cs.some(x=>x[1]===id));if(ci>=0)trFinMaybe(ci)}catch(e){}};
window.ponAbrirDossie=()=>{P=null;ULT=null;draw();try{dosAbrir()}catch(e){}};

function bolhas(m){return m.msgs.map((t,i)=>`<div class=ponb style="animation-delay:${P.novo?(.35+i*.7):0}s">${fmt(t)}</div>`).join('')}
function nomeCaso(id){try{const n=trNodes().find(x=>x.id===id);return n?n.t:''}catch(e){return ''}}
function telaMsg(){const p=PONTES[P.id],F=fases(p),m=F[Math.min(P.f,F.length-1)],q=QUEM[m.de]||QUEM.chefe,n=m.msgs.length,mais=P.f<F.length-1;
 /* aviso de vazamento registrado, na mensagem do Dr. José, quando o Dossiê já está aberto */
 const ch=m.de==='jose'&&typeof dosChip==='function'?dosChip(P.id):'',temDos=typeof dosChip==='function'&&!!dosChip(P.id);
 const bt=mais?`<button class=ponbtn onclick="ponProx()">Próxima mensagem</button>`:`${temDos&&!P.volta?`<button class="ponbtn gh" onclick="ponAbrirDossie()">Abrir o Dossiê</button>`:''}<button class=ponbtn onclick="ponFechar()">${P.volta?'Voltar':'Fechar'}</button>`;
 return `<div class=ponwrap><div class=pontop><span class=ponav>${av(m.de,40,0)}</span><div><b>${q[0]}</b><small>${q[1]}${P.novo?' · agora':''}</small></div></div>
 <div class=ponth><div class=pondia>Depois de ${E(nomeCaso(P.id))}</div>${bolhas(m)}
 ${ch?`<div class=ponbx style="animation-delay:${P.novo?(.35+n*.7):0}s">${ch}</div>`:''}</div>
 <div class=ponbt style="animation-delay:${P.novo?(.5+n*.7+(ch?.5:0)):0}s">${bt}</div></div>`}
function telaArq(){const L=lista().slice().reverse();
 const msg=L.length?L.map(id=>{const p=PONTES[id],q=QUEM[p.de]||QUEM.chefe;return `<button class=ponrow onclick="ponLer('${id}')"><span class=ponav>${av(p.de,38,0)}</span><span><b>${q[0]}${dupla(p)?' e mais':''}</b><small>${fmt(p.msgs[p.msgs.length-1])}</small></span><em>${E(nomeCaso(id))}</em></button>`}).join(''):'<p class=ponvz>Nenhuma mensagem ainda. Conclua um caso da trilha.</p>';
 return `<div class=ponwrap><div class=pontop><b style="flex:1;text-align:center">Mensagens</b><button class=ponx onclick="ponFechar()">Fechar</button></div>
 <div class=ponlist>${msg}</div></div>`}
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
.ponbt{display:flex;flex-direction:column;gap:8px;padding:12px;border-top:1px solid #ffffff12;animation:ponin .3s ease both}
.ponbtn{border:0;border-radius:12px;padding:13px;font:700 15px var(--ty,system-ui);background:#f0c75e;color:#1a1408;cursor:pointer}
.ponbtn.gh{background:#ffffff12;color:#f0c75e}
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

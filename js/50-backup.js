/* ===== Backup do progresso na nuvem =====
   O jogador salva o progresso deste aparelho no Firebase e recebe um código curto (ex.: K7MQ-2XR9).
   Em outro aparelho (ou depois de reinstalar o app), digita o código e recupera tudo.
   Guarda as chaves do jogo no localStorage (começam com "sisp"), menos registros de erro e a sala da Dupla.
   Só usa a internet quando o jogador toca nos botões. */
(function(){
const FORA=['sisp_errlog','sisp_lasterr','sisp-dc','sisp-bk'];
const ALF='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const BK={msg:'',ok:0,busy:0,inp:''};
const meu=()=>{try{return JSON.parse(localStorage.getItem('sisp-bk')||'null')}catch(e){return null}};
const fmt=c=>c?c.slice(0,4)+'-'+c.slice(4):'';
const limpa=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const novo=()=>{let c='';const r=new Uint32Array(8);crypto.getRandomValues(r);for(let i=0;i<8;i++)c+=ALF[r[i]%ALF.length];return c};
const junta=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('sisp')&&!FORA.includes(k))o[k]=localStorage.getItem(k)}return o};
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
const deb64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function empacota(o){const t=JSON.stringify(o);if(typeof CompressionStream==='function'){const z=await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();return 'g:'+b64(new Uint8Array(z))}return 'j:'+t}
async function desempacota(d){if(d.startsWith('j:'))return JSON.parse(d.slice(2));if(d.startsWith('g:')&&typeof DecompressionStream==='function'){const t=await new Response(new Blob([deb64(d.slice(2))]).stream().pipeThrough(new DecompressionStream('gzip'))).text();return JSON.parse(t)}throw new Error('Este aparelho não consegue abrir o backup.')}
/* acesso ao banco (Firebase de verdade, ou o modo local de teste da Dupla) */
const mock=()=>!!window.NETMOCK;
async function grava(c,v){if(mock()){const k='netmock-bk-'+c,a=localStorage.getItem(k);if(a&&JSON.parse(a).u!==v.u)throw new Error('PERMISSION_DENIED');localStorage.setItem(k,JSON.stringify(v));return}await firebase.database().ref('backups/'+c).set(v)}
async function le(c){if(mock()){const a=localStorage.getItem('netmock-bk-'+c);return a?JSON.parse(a):null}const s=await firebase.database().ref('backups/'+c).once('value');return s.val()}
const aviso=(m,ok)=>{BK.msg=m;BK.ok=ok?1:0;BK.busy=0;render()};
window.bkSave=async()=>{if(BK.busy)return;BK.busy=1;BK.msg='Salvando...';BK.ok=0;render();
 try{await NET.init();const d=await empacota(junta());const v={u:NET.uid(),t:Date.now(),d,v:1};let m=meu(),c=m&&m.c;
  if(c){try{await grava(c,v)}catch(e){c=null}}
  if(!c){for(let i=0;i<4&&!c;i++){const t=novo();try{await grava(t,v);c=t}catch(e){}}}
  if(!c)throw new Error('Não foi possível criar o código agora.');
  localStorage.setItem('sisp-bk',JSON.stringify({c,t:v.t}));aviso('Progresso salvo. Guarde o código: com ele, você recupera tudo em outro aparelho.',1)}
 catch(e){aviso('Não deu para salvar: '+(/internet|conex/i.test(e.message)?'sem internet.':e.message)+' Tente de novo mais tarde.')}};
window.bkCopy=()=>{const m=meu();if(!m)return;const t=fmt(m.c);try{navigator.clipboard.writeText(t).then(()=>tst('Código copiado: '+t),()=>tst('Seu código: '+t))}catch(e){tst('Seu código: '+t)}};
window.bkInp=v=>{BK.inp=v};
window.bkLoad=async()=>{if(BK.busy)return;const c=limpa(BK.inp);if(c.length!==8){aviso('Digite o código de 8 letras e números, como K7MQ-2XR9.');return}
 BK.busy=1;BK.msg='Procurando o backup...';BK.ok=0;render();
 try{await NET.init();const v=await le(c);if(!v||!v.d)throw new Error('Nenhum backup com esse código.');const o=await desempacota(v.d);
  const q=new Date(v.t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});BK.busy=0;
  if(!confirm('Backup de '+q+' encontrado. Ele vai substituir o progresso deste aparelho. Continuar?')){aviso('Nada foi alterado.');return}
  Object.keys(o).forEach(k=>{if(k.startsWith('sisp')&&!FORA.includes(k))localStorage.setItem(k,o[k])});
  localStorage.setItem('sisp-bk',JSON.stringify({c,t:v.t}));location.reload()}
 catch(e){aviso((/PERMISSION|internet|conex/i.test(e.message)?'Não deu para buscar o backup agora. Confira a internet.':e.message))}};
window.bkPanel=()=>{const m=meu();return `<div class=pan><h3>☁️ Backup do progresso</h3><div class=mut style="font-size:12px;margin-bottom:8px">Salve o progresso na nuvem e recupere em outro aparelho, ou depois de reinstalar o app, com um código. Quem tiver o código pode recuperar este progresso.</div>
<div class=row style="gap:10px"><div style="flex:1"><b>${m?'Seu código: <span style="white-space:nowrap">'+fmt(m.c)+'</span>':'Ainda sem backup'}</b><div class=mut style="font-size:12px">${m?'Último backup: '+new Date(m.t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'Toque em salvar para criar o código.'}</div></div>${m?`<button class=chip onclick="bkCopy()">Copiar</button>`:''}<button class=btn style="padding:8px 14px" ${BK.busy?'disabled':''} onclick="bkSave()">${m?'Atualizar':'Salvar'}</button></div>
<div class=row style="gap:10px"><input id=bkin placeholder="Código de outro aparelho" value="${BK.inp.replace(/"/g,'')}" oninput="bkInp(this.value)" autocapitalize=characters autocomplete=off style="flex:1;min-width:0;padding:10px;border-radius:10px;border:1px solid #ffffff33;background:#0003;color:inherit;font:inherit;letter-spacing:.08em"><button class=btn style="padding:8px 14px" ${BK.busy?'disabled':''} onclick="bkLoad()">Recuperar</button></div>
${BK.msg?`<div style="font-size:13px;margin-top:8px;color:${BK.ok?'#4be08a':'var(--amb)'}">${BK.msg}</div>`:''}</div>`};
})();

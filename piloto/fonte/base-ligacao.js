/* ---------- ligações ----------
   Uma tela só, no centro, para quem liga para o detetive e para quem o detetive chama. */
const LG_VULTO='<svg viewBox="0 0 108 108" aria-hidden="true"><rect width="108" height="108" fill="#1a262c"/><circle cx="54" cy="42" r="20" fill="#3d4f57"/><path d="M14 108c2-28 18-40 40-40s38 12 40 40z" fill="#3d4f57"/></svg>';
const LG_FONE='<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" fill="#1a262c"/><path d="M8 6c.2 5.400 4.600 9.800 10 10l.5-3-3-1.200-1.400 1.400c-1.600-.8-2.500-1.700-3.300-3.300L12.200 8.500 11 5.500z" fill="#e6b659"/></svg>';
const telaLiga=(ini,pronto)=>modal(`<div class="lgc"><small class="lge" id="lge">${ini.etq}</small><div class="lgq toca" id="lgq">${ini.img}</div><h2 id="lgn">${ini.nome}</h2><p class="lgp" id="lgp">${ini.sub||''}</p><div id="lgd" aria-live="polite"></div><div class="lgb" id="lgb"></div></div>`,d=>{d.classList.add('chamada');const t0=Date.now(),toca=()=>{if(!d.isConnected||!$('#lgq',d).classList.contains('toca'))return;Som.fx('fone');setTimeout(toca,1500)};toca();
 pronto({d,atende(x){const q=$('#lgq',d),t1=Date.now();q.classList.remove('toca');if(x.img)q.innerHTML=x.img;$('#lgn',d).textContent=x.nome;$('#lgp',d).textContent=x.sub||'';
   $('#lgd',d).innerHTML=`${x.perg?`<p class="lgv"><b>Você</b>${x.perg}</p>`:''}<div class="lgf ${x.erro?'erro':''}">${x.erro?x.fala:`“${x.fala}”`}</div>`;
   const e=$('#lge',d);if(x.erro){e.textContent='Sem resposta';return}
   const rel=()=>{if(!e.isConnected)return;const s=(Date.now()-t1)/1000|0;e.textContent=`Na linha · ${s/60|0}:${String(s%60).padStart(2,'0')}`;setTimeout(rel,1000)};rel();
   if(Som.fala(x.voz,()=>q.classList.remove("vz")))q.classList.add("vz")},
  botoes(l){const c=$('#lgb',d);c.innerHTML=l.map(([t,,k])=>`<button class="bt ${k}"${k==='p'||k==='at'?' id="at"':''}>${t}</button>`).join('');$$('button',c).forEach((b,i)=>b.onclick=l[i][1])}})},{semFechar:1});
/* a pessoa liga. Cada item de CASO4.ligacoes: {de, cap, req:[...], marca, pergunta, expr, fala, ir}.
   Só toca em Locais ou Pessoas, com a tela parada e ninguém falando: nunca no meio de uma conversa ou de uma busca.
   Quem o jogador ainda não conhece aparece como número desconhecido e se apresenta ao telefone. */
let calmaT=0,calmaV=null;
setInterval(()=>{if(!S||S.fase!=='jogo'||!vista||!['locais','pessoas'].includes(vista.n)||Som.voz||document.hidden||document.querySelector('.modal,.cine')){calmaV=null;return}
 if(calmaV!==vista){calmaV=vista;calmaT=Date.now();return}if(Date.now()-calmaT<1600)return;
 const g=(K.ligacoes||[]).find(g=>S.cap===g.cap&&pode(g.req)&&!has(g.marca)&&!has('q_'+g.de+'_'+g.pergunta));if(!g)return;
 const x=K.pessoas[g.de],novo=!pode(x.req),cara=rosto({...x.fig,expr:g.expr},150,150);
 telaLiga({etq:'Ligação recebida',img:novo?LG_VULTO:cara,nome:novo?'Número desconhecido':x.n,sub:novo?'Alguém liga para a delegacia':x.p},L=>L.botoes([['Atender',()=>{
  L.atende({img:cara,nome:x.n,sub:x.p,fala:g.fala,voz:'lig/'+g.de});
  L.botoes([[g.ir,()=>{const prim=!p('int/'+g.de);marca(g.marca);fechaModal();abre('conversa',g.de);
    /* quem fala pela primeira vez se apresenta; quem já é conhecido conta direto o que lembrou */
    if(!prim)setTimeout(()=>{const q=document.querySelector(`[data-q="q/${g.pergunta}"]`);q&&q.click()},500)},'p'],
   ['Ir mais tarde',()=>{marca(g.marca);fechaModal();toast(x.n+' espera por você em Pessoas.')},'s']])},'at']]))},400);

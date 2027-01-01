/* ---------- ligações ----------
   Um celular só, para quem liga para o detetive e para quem o detetive chama (opção B, escolhida em 01/01). */
const LG_FONE='<svg class="fn" viewBox="0 0 24 24" width="150" height="150" aria-hidden="true"><circle cx="12" cy="12" r="11.600" fill="#1a262c" stroke="#e6b659" stroke-width=".4"/><path d="M8 6c.2 5.400 4.600 9.800 10 10l.5-3-3-1.200-1.400 1.400c-1.600-.8-2.500-1.700-3.300-3.300L12.200 8.500 11 5.500z" fill="#e6b659"/></svg>';
/* toque de celular (quem recebe) e sinal de chamada (quem liga) */
const lgSom=rec=>{const a=Som.ac;if(!cfg.sons||!a)return;const t0=a.currentTime;(rec?[[988,0,.13],[1319,.14,.13],[988,.28,.13],[1319,.42,.3]]:[[425,0,.9]]).forEach(([h,t,d])=>{const o=a.createOscillator(),g=a.createGain(),x=t0+t;o.type=rec?'triangle':'sine';o.frequency.value=h;g.gain.setValueAtTime(0,x);g.gain.linearRampToValueAtTime(.1,x+.02);g.gain.setValueAtTime(.1,x+d*.7);g.gain.linearRampToValueAtTime(0,x+d);o.connect(g).connect(a.destination);o.start(x);o.stop(x+d+.02)})};
const telaLiga=(ini,pronto)=>modal(`<div class="cel toca ${ini.rec?'rec':''}" id="cel"><i class="celn"></i><div class="celq ${ini.escuro?'escuro':''}" id="lgq">${ini.img}</div><small class="lge" id="lge">${ini.etq}</small><h2 id="lgn">${ini.nome}</h2><p class="lgp" id="lgp">${ini.sub||''}</p><div class="lgd" id="lgd" aria-live="polite"></div><div class="lgb" id="lgb"></div></div>`,d=>{d.classList.add('chamada');const c=$('#cel',d),toca=()=>{if(!d.isConnected||!c.classList.contains('toca'))return;lgSom(ini.rec);if(ini.rec&&cfg.sons&&navigator.vibrate)try{navigator.vibrate([140,90,140])}catch{}setTimeout(toca,ini.rec?1700:1900)};toca();
 pronto({d,atende(x){const q=$('#lgq',d),t1=Date.now();c.classList.remove('toca');q.classList.remove('escuro');$('#lgn',d).textContent=x.nome;$('#lgp',d).textContent=x.sub||'';
   $('#lgd',d).innerHTML=`${x.perg?`<p class="lgv"><b>Você</b>${x.perg}</p>`:''}<div class="lgf ${x.erro?'erro':''}">${x.erro?x.fala:`“${x.fala}”`}</div>`;
   const e=$('#lge',d);if(x.erro){e.textContent='Sem resposta';return}
   const rel=()=>{if(!e.isConnected)return;const s=(Date.now()-t1)/1000|0;e.textContent=`Na linha · ${s/60|0}:${String(s%60).padStart(2,'0')}`;setTimeout(rel,1000)};rel();
   if(Som.fala(x.voz,()=>c.classList.remove('vz')))c.classList.add('vz')},
  /* arrastar o botão verde até o fim; um toque simples (ou o teclado) também atende */
  arrasta(f){const b=$('#lgb',d);b.innerHTML='<div class="arr"><span>Arraste para atender</span><button id="at" aria-label="Atender">'+ic('fone',26)+'</button></div>';
   const k=$('#at',b),t=k.parentNode,fim=()=>t.clientWidth-k.offsetWidth-12;let x0=null,x=0,andou=0,ja=0;
   const poe=v=>{x=Math.max(0,Math.min(fim(),v));k.style.transform=`translateX(${x}px)`;$('span',t).style.opacity=1-x/fim()};
   const vai=()=>{if(ja)return;ja=1;k.style.transition='transform .18s';poe(fim());setTimeout(f,200)};
   k.onpointerdown=e=>{x0=e.clientX-x;andou=0;k.style.transition='';k.setPointerCapture(e.pointerId)};
   k.onpointermove=e=>{if(x0===null||ja)return;const v=e.clientX-x0;if(Math.abs(v)>6)andou=1;poe(v)};
   k.onpointerup=k.onpointercancel=()=>{if(x0===null)return;x0=null;if(andou){if(x>fim()*.7)vai();else{k.style.transition='transform .2s';poe(0)}}};
   k.onclick=()=>{if(!andou)vai();andou=0}},
  botoes(l){const c=$('#lgb',d);c.innerHTML=l.map(([t,,k])=>`<button class="bt ${k}"${k==='p'?' id="at"':''}>${t}</button>`).join('');$$('button',c).forEach((b,i)=>b.onclick=l[i][1])}})},{semFechar:1});
/* a pessoa liga. Cada item de CASO4.ligacoes: {de, cap, req:[...], marca, pergunta, expr, fala, ir}.
   Só toca em Locais ou Pessoas, com a tela parada e ninguém falando: nunca no meio de uma conversa ou de uma busca.
   Quem o jogador ainda não conhece aparece como número desconhecido, em sombra, e se apresenta ao telefone. */
let calmaT=0,calmaV=null;
setInterval(()=>{if(!S||S.fase!=='jogo'||!vista||!['locais','pessoas'].includes(vista.n)||Som.voz||document.hidden||document.querySelector('.modal,.cine')){calmaV=null;return}
 if(calmaV!==vista){calmaV=vista;calmaT=Date.now();return}if(Date.now()-calmaT<1600)return;
 const g=(K.ligacoes||[]).find(g=>S.cap===g.cap&&pode(g.req)&&!has(g.marca)&&!has('q_'+g.de+'_'+g.pergunta));if(!g)return;
 const x=K.pessoas[g.de],novo=!pode(x.req);
 telaLiga({rec:1,etq:'Chamada recebida',img:rosto({...x.fig,expr:g.expr},210,210),escuro:novo,nome:novo?'Número desconhecido':x.n,sub:novo?'Alguém liga para a delegacia':x.p},L=>L.arrasta(()=>{
  L.atende({nome:x.n,sub:x.p,fala:g.fala,voz:'lig/'+g.de});
  L.botoes([[g.ir,()=>{const prim=!p('int/'+g.de);marca(g.marca);fechaModal();abre('conversa',g.de);
    /* quem fala pela primeira vez se apresenta; quem já é conhecido conta direto o que lembrou */
    if(!prim)setTimeout(()=>{const q=document.querySelector(`[data-q="q/${g.pergunta}"]`);q&&q.click()},500)},'p'],
   ['Ir mais tarde',()=>{marca(g.marca);fechaModal();toast(x.n+' espera por você em Pessoas.')},'s']])}))},400);

/* ---------- provas que se examinam com a mão ----------
   Em cada prova do caso, `mexe` diz o que o jogador faz com ela:
   'lupa'    passar a lente no desenho;  acha:[[x,y,texto],...] nas medidas do desenho (280 x 208)
   papéis    ver base-papel.js; no h, cada trecho é <u>...</u>, e acha:[texto,...] vem na mesma ordem
   'video'   rever a gravação;           quadro:t=>svg, de, ate, acha:[[início,fim,texto],...]
   `verso` (html) dá um outro lado ao papel. O que foi achado fica anotado na própria prova. */
/* cada prova é examinada uma vez só. Fica pronta quando o jogador fecha a tela dela, quando resolve o enigma que a revela
   ou, com `nota:1`, quando só repete o que ele acabou de ouvir. Depois disso, abrir a prova é só consultar. */
const veioDeEnigma=k=>Object.values(PZ).some(q=>q&&q.ev===k&&has('z_'+q.z));
const pronta=k=>!!(K.provas[k].nota||p(`ex/${k}/t`)||veioDeEnigma(k));
const achou=(k,i)=>pronta(k)||!!p(`ex/${k}/${i}`),quantos=k=>(K.provas[k].acha||[]).filter((_,i)=>achou(k,i)).length;
const examinar=k=>{const v=K.provas[k];return v.mexe&&quantos(k)<v.acha.length};
const foneDe=k=>{const v=K.provas[k];return Object.keys(K.fones).find(n=>[v.h,v.verso,v.txt,...(v.acha||[]).map(textoAcha)].join(' ').includes(n))};
const textoAcha=a=>Array.isArray(a)?a[2]:a;
const COMO_MEXE={lupa:'Passe a lupa no objeto.',video:'Toque a gravação ou arraste a barra.',...PAPEIS,...Object.fromEntries(Object.entries(GESTO).map(([k,g])=>[k,g.como]))};
/* consulta: o desenho parado, o que foi notado já marcado, nada para procurar */
const consultaH=k=>{const v=K.provas[k],a=v.acha,z=a[a.length-1];
 return (v.mexe==='lupa'?`<div class="etqs">${obj(v.arte)}${etiquetaH(k)}</div>`:v.mexe==='video'?`<svg viewBox="0 0 390 300" style="display:block;width:100%;border-radius:12px;border:2px solid #3a474c">${v.quadro((z[0]+z[1])/2)}</svg>`:GESTO[v.mexe]?GESTO[v.mexe].visto(v):v.tela?v.tela():papelConsultaH(k))+avisoTel(k)+a.map(x=>`<div class="achado">${textoAcha(x)}</div>`).join('')};
/* botão de tocar ao lado da barra do tempo. v: quanto a barra anda por segundo; tocar na barra pausa */
const ICT=['M7 4L20 12L7 20Z','M6 4h4v16h-4ZM14 4h4v16h-4Z'].map(d=>`<svg viewBox="0 0 24 24" width="22" height="22" style="display:block;margin:auto"><path d="${d}" fill="#e9fffb"/></svg>`);
const tocaH=barra=>`<div class="tocal"><button class="tocav" type="button" aria-label="Tocar a gravação">${ICT[0]}</button>${barra}</div>`;
const tocaOn=(d,v)=>{const b=$('.tocav',d),r=$('input',b.parentElement);let on=0,t=0,u=0;
 const pinta=()=>{b.innerHTML=ICT[on?1:0];b.setAttribute('aria-label',on?'Pausar a gravação':'Tocar a gravação')},para=()=>{on=0;pinta()};
 const anda=h=>{if(!on||!b.isConnected)return;t=Math.min(+r.max,t+(u?Math.min(.1,(h-u)/1000):0)*v);u=h;r.value=t;r.dispatchEvent(new Event('input'));if(t>=+r.max)return para();requestAnimationFrame(anda)};
 b.onclick=()=>{if(on)return para();on=1;u=0;t=+r.value>=+r.max?+r.min:+r.value;pinta();requestAnimationFrame(anda)};r.addEventListener('pointerdown',para);r.addEventListener('keydown',para)};
const mexeH=k=>{const v=K.provas[k];
 return (v.mexe==='lupa'?`<div class="lup" id="lup">${obj(v.arte)}<div class="lente">${obj(v.arte)}</div>${etiquetaH(k)}</div>`
  :v.mexe==='video'?`<svg id="rv0" viewBox="0 0 390 300" style="display:block;width:100%;border-radius:12px;border:2px solid #3a474c"></svg>${tocaH(`<input id="rt" type="range" min="${v.de}" max="${v.ate}" step="0.04" value="${v.de}" aria-label="Hora da gravação">`)}`
  :GESTO[v.mexe]?gestoH(k):papelMexeH(k))+avisoTel(k)+'<div id="ach" aria-live="polite"></div>'};
const mexeOn=(k,d)=>{const v=K.provas[k],cx=$('#ach',d);
 const lista=novo=>{const q=quantos(k),t=v.acha.length;cx.innerHTML=`<p class="falta">${q<t?`${COMO_MEXE[v.mexe]} <b>${q} de ${t}</b>`:'<b>Você viu tudo o que havia aqui.</b>'}</p>`+v.acha.map((a,i)=>`<div class="achado ${achou(k,i)?i===novo?'novo':'':'vazio'}" ${achou(k,i)?'':'aria-hidden="true"'}>${textoAcha(a)}</div>`).join('');$$('.gr',d).forEach(b=>b.classList.toggle('on',achou(k,b.dataset.g)));if(v.mexe==='lupa'&&q===t)setTimeout(()=>{if(foneDe(k)){$('.lente',d)?.remove();recorta(k,d)}},900)};
 /* o espaço de cada achado já fica reservado, para o objeto não sair debaixo do dedo */
 const acha=i=>{if(achou(k,i))return;poe(`ex/${k}/${i}`,1);Som.fx('prova');lista(+i)};lista();
 if(PAPEIS[v.mexe])papelOn(k,d,acha);if(GESTO[v.mexe])gestoOn(k,d,acha);
 const rt=$('#rt',d);if(rt){const pinta=()=>{const t=+rt.value;$('#rv0',d).innerHTML=v.quadro(t);v.acha.forEach((a,i)=>{if(t>=a[0]&&t<=a[1])acha(i)})};rt.oninput=pinta;pinta();tocaOn(d,v.ritmo||1)}
 const l=$('#lup',d);if(l){const len=$('.lente',l),z=$('svg',len),K2=2.3,R2=58;
  const mv=e=>{const b=l.getBoundingClientRect(),toque=e.pointerType==='touch'?52:0,x=Math.max(0,Math.min(b.width,e.clientX-b.left)),y=Math.max(0,Math.min(b.height,e.clientY-b.top-toque));vai(x,y,b)};
  const vai=(x,y,b)=>{len.style.left=x-R2+'px';len.style.top=y-R2+'px';z.style.width=b.width*K2+'px';z.style.height=b.height*K2+'px';z.style.left=R2-4-x*K2+'px';z.style.top=R2-4-y*K2+'px';const e=280/b.width;v.acha.forEach((a,i)=>{if(Math.hypot(x*e-a[0],y*e-a[1])<17)acha(i)})};
  let on=0;l.onpointerdown=e=>{on=1;try{l.setPointerCapture(e.pointerId)}catch{}mv(e)};l.onpointermove=e=>on&&mv(e);l.onpointerup=l.onpointercancel=()=>on=0;
  requestAnimationFrame(()=>{const b=l.getBoundingClientRect();vai(b.width*.86,b.height*.8,b)})}};

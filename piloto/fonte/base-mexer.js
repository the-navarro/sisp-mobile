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
const COMO_MEXE={lupa:'Passe a lupa no objeto.',video:'Arraste a barra e procure na gravação.',...PAPEIS};
/* consulta: o desenho parado, o que foi notado já marcado, nada para procurar */
const consultaH=k=>{const v=K.provas[k],a=v.acha,z=a[a.length-1];
 return (v.mexe==='lupa'?`<div class="etqs">${obj(v.arte)}${etiquetaH(k)}</div>`:v.mexe==='video'?`<svg viewBox="0 0 390 300" style="display:block;width:100%;border-radius:12px;border:2px solid #3a474c">${v.quadro((z[0]+z[1])/2)}</svg>`:papelConsultaH(k))+avisoTel(k)+a.map(x=>`<div class="achado">${textoAcha(x)}</div>`).join('')};
const mexeH=k=>{const v=K.provas[k];
 return (v.mexe==='lupa'?`<div class="lup" id="lup">${obj(v.arte)}<div class="lente">${obj(v.arte)}</div>${etiquetaH(k)}</div>`
  :v.mexe==='video'?`<svg id="rv0" viewBox="0 0 390 300" style="display:block;width:100%;border-radius:12px;border:2px solid #3a474c"></svg><input id="rt" type="range" min="${v.de}" max="${v.ate}" step="0.1" value="${v.de}" aria-label="Hora da gravação" style="width:100%;height:44px;accent-color:#3fd0c0">`
  :papelMexeH(k))+avisoTel(k)+'<div id="ach" aria-live="polite"></div>'};
const mexeOn=(k,d)=>{const v=K.provas[k],cx=$('#ach',d);
 const lista=novo=>{const q=quantos(k),t=v.acha.length;cx.innerHTML=`<p class="falta">${q<t?`${COMO_MEXE[v.mexe]} <b>${q} de ${t}</b>`:'<b>Você viu tudo o que havia aqui.</b>'}</p>`+v.acha.map((a,i)=>`<div class="achado ${achou(k,i)?i===novo?'novo':'':'vazio'}" ${achou(k,i)?'':'aria-hidden="true"'}>${textoAcha(a)}</div>`).join('');$$('.gr',d).forEach(b=>b.classList.toggle('on',achou(k,b.dataset.g)));if(v.mexe==='lupa'&&q===t)setTimeout(()=>{if(foneDe(k)){$('.lente',d)?.remove();recorta(k,d)}},900)};
 /* o espaço de cada achado já fica reservado, para o objeto não sair debaixo do dedo */
 const acha=i=>{if(achou(k,i))return;poe(`ex/${k}/${i}`,1);Som.fx('prova');lista(+i)};lista();
 if(PAPEIS[v.mexe])papelOn(k,d,acha);
 const rt=$('#rt',d);if(rt){const pinta=()=>{const t=+rt.value;$('#rv0',d).innerHTML=v.quadro(t);v.acha.forEach((a,i)=>{if(t>=a[0]&&t<=a[1])acha(i)})};rt.oninput=pinta;pinta()}
 const l=$('#lup',d);if(l){const len=$('.lente',l),z=$('svg',len),K2=2.3,R2=58;
  const mv=e=>{const b=l.getBoundingClientRect(),toque=e.pointerType==='touch'?52:0,x=Math.max(0,Math.min(b.width,e.clientX-b.left)),y=Math.max(0,Math.min(b.height,e.clientY-b.top-toque));vai(x,y,b)};
  const vai=(x,y,b)=>{len.style.left=x-R2+'px';len.style.top=y-R2+'px';z.style.width=b.width*K2+'px';z.style.height=b.height*K2+'px';z.style.left=R2-4-x*K2+'px';z.style.top=R2-4-y*K2+'px';const e=280/b.width;v.acha.forEach((a,i)=>{if(Math.hypot(x*e-a[0],y*e-a[1])<17)acha(i)})};
  let on=0;l.onpointerdown=e=>{on=1;try{l.setPointerCapture(e.pointerId)}catch{}mv(e)};l.onpointermove=e=>on&&mv(e);l.onpointerup=l.onpointercancel=()=>on=0;
  requestAnimationFrame(()=>{const b=l.getBoundingClientRect();vai(b.width*.86,b.height*.8,b)})}};

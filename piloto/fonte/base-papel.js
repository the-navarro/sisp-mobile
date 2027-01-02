/* ---------- papéis: um jeito de examinar para cada documento ----------
   Dentro de um caso, nenhum jeito se repete. Em `mexe`:
   'amassa'  papel amassado: esfregar o dedo até desamassar
   'paginas' caderno: passar as páginas (no h, as páginas são separadas por "|"; a primeira é a capa)
   'limpa'   sujeira por cima: limpar com o dedo;            suja:'toner'|'poeira'|'graxa'
   'solta'   coisas presas por cima: arrastar para fora;     itens:[{x,y,w,h,g,tipo,a:[achados],html}] (x, y, w em %; h em px)
   'puxa'    papel que sai de uma boca: puxar para cima;     boca:'maquina'|'gaveta'
   'levanta' folha de cima da prancheta: levantar
   'regua'   correr a régua linha por linha
   'dobra'   carta dobrada: abrir as dobras (separadas por "|")
   'lapis'   folha em branco: passar o lápis, e o que foi escrito na folha de cima aparece (classe mao = letra à mão)
   `risco` é a marca que fica no que foi notado: caneta, texto (marca-texto), linha ou canto. */
const PAPEIS={amassa:'Esfregue o dedo para desamassar.',paginas:'Passe as páginas para o lado.',limpa:'Passe o dedo para limpar.',solta:'Arraste para fora o que está por cima.',puxa:'Puxe o papel para cima.',levanta:'Levante a folha de cima.',regua:'Corra a régua pelas linhas.',dobra:'Abra as dobras da carta.',lapis:'Passe o lápis na folha em branco.'};
const RISCO={amassa:'linha',paginas:'texto',limpa:'canto',solta:'texto',puxa:'caneta',levanta:'linha',regua:'texto',dobra:'canto',lapis:'canto'};
/* cada <u> vira um trecho numerado; o parágrafo que tem telefone vira a tira de recortar */
const trechos=k=>{let n=0;const f=foneDe(k),v=K.provas[k];return h=>rico(h).replace(/<p([^>]*)>((?:(?!<\/p>).)*)<\/p>/g,(m,a,t)=>f&&t.includes(f)?`<p${a}><span class="tira ${p('tel/'+f)?'foi':''}" data-n="${f}">${t}</span></p>`:m).replace(/<u>(.*?)<\/u>/g,(_,t)=>`<span class="gr" data-g="${n++}">${t}</span>`)};
const papelH=(k,h,c='')=>`<div class="papel ${K.provas[k].tipo} r-${K.provas[k].risco||RISCO[K.provas[k].mexe]||'caneta'} ${c}">${h}</div>`;
const PMEIO={amassa:`<svg class="vinco" viewBox="0 0 100 100" preserveAspectRatio="none"><g fill="#4a3a1c">${['0,0 34,22 12,48','34,22 62,8 58,40','62,8 100,0 84,34','12,48 40,58 22,84','58,40 84,34 74,66','40,58 74,66 52,90','0,100 22,84 52,90','84,34 100,60 74,66','74,66 100,100 52,90'].map((q,i)=>`<polygon points="${q}" opacity="${[.34,.12,.26,.18,.36,.1,.3,.2,.14][i]}"/>`).join('')}</g><path d="M34 22 12 48 22 84M34 22 58 40 40 58 12 48M58 40 84 34 74 66 40 58M62 8 58 40M74 66 52 90 22 84" fill="none" stroke="#fff8e4" stroke-width=".7" opacity=".8"/></svg>`,
 levanta:`<div class="sobre"><b>SENTINELA SEGURANÇA</b><i></i><i></i><i></i><i></i></div><div class="curva"></div>`,
 regua:`<div class="sombra a"></div><div class="sombra b"></div><div class="regua"></div>`};
const papelMexeH=k=>{const v=K.provas[k],t=trechos(k),m=v.mexe,pt=v.h.split('|');let c;
 if(m==='paginas')c=`<div class="cad">${pt.map((h,i)=>papelH(k,t(h),i?'':'capac')).join('')}</div>`;
 else if(m==='dobra')c=`<div class="carta">${pt.map((h,i)=>`<div class="aba">${papelH(k,t(h))}</div>`).join('')}</div>`;
 else c=papelH(k,t(v.h));
 c+=PMEIO[m]||'';if(m==='limpa'||m==='lapis')c+='<canvas class="suj"></canvas>';if(m==='lapis')c+='<svg class="lapisg" viewBox="0 0 74 74"><path d="M4 70L10 52L56 6Q66 2 70 8Q74 14 68 22L22 66Z" fill="#e6b659" stroke="#08090f" stroke-width="3" stroke-linejoin="round"/><path d="M4 70L10 52L22 66Z" fill="#efdcb4" stroke="#08090f" stroke-width="2"/><path d="M4 70L7 61L12 67Z" fill="#22262a"/><path d="M56 6Q66 2 70 8Q74 14 68 22L62 27L50 12Z" fill="#a3222f"/></svg>';
 if(m==='solta')c+=v.itens.map((q,i)=>`<div class="solto ${q.tipo}" data-i="${i}" style="left:${q.x}%;top:${q.y}%;width:${q.w}%;height:${q.h}px;--g:${q.g||0}deg">${q.html||(q.quem?rosto(K.pessoas[q.quem].fig,200,200):'')}</div>`).join('');
 if(m==='puxa')c+=`<div class="boca ${v.boca}"><i></i></div>`;
 c=`<div class="dcm dcm-${m}" id="dcm" tabindex="0" role="group" aria-label="${PAPEIS[m]} Pelo teclado, aperte Enter.">${c}</div>`;
 if(v.verso)c=`<div class="folha" id="fl"><div class="fr">${c}</div><div class="fr vs">${papelH(k,t(v.verso))}</div></div><button class="bt s" id="vr" style="margin:12px 0 0">Virar o papel</button>`;
 return c};
/* aberto só para consultar */
const papelConsultaH=k=>{const v=K.provas[k],t=trechos(k),h=v.h.split('|').map((x,i)=>i||v.mexe!=='paginas'?t(x):(t(x),'')).join('');return papelH(k,h+(v.verso?`<hr>${t(v.verso)}`:''),'visto'+(v.mexe==='lapis'?' neg':''))};
const papelOn=(k,d,acha)=>{const v=K.provas[k],m=v.mexe,z=$('#dcm',d),pp=$('.papel',z),us=$$('.gr',z);let fim=0;
 const meio=(u,b)=>{const r=u.getBoundingClientRect();return[(r.left+r.right)/2-b.left,(r.top+r.bottom)/2-b.top,r.width,r.height]};
 const acaba=()=>{if(fim)return;fim=1;z.classList.add('fim');us.forEach(u=>acha(+u.dataset.g));if(m==='lapis')v.acha.forEach((_,i)=>acha(i));setTimeout(()=>recorta(k,d),420)};
 z.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();acaba()}};
 const arrasta=(el,ini,mov,sol)=>{let on=0,x0,y0,ux,uy;el.addEventListener('pointerdown',e=>{if(fim)return;on=1;x0=ux=e.clientX;y0=uy=e.clientY;try{el.setPointerCapture(e.pointerId)}catch{}ini&&ini(e)});
  el.addEventListener('pointermove',e=>{if(!on||fim)return;mov(e.clientX-x0,e.clientY-y0,Math.hypot(e.clientX-ux,e.clientY-uy),e);ux=e.clientX;uy=e.clientY});const f=e=>{if(on){on=0;sol&&sol(e.clientX-x0,e.clientY-y0,e)}};el.addEventListener('pointerup',f);el.addEventListener('pointercancel',f)};
 let q=0,q0=0;const lim=x=>Math.max(0,Math.min(1,x));
 if(m==='amassa'){const A=[[9,14],[30,3],[55,11],[78,2],[95,19],[89,44],[98,68],[86,93],[60,87],[38,98],[14,88],[4,62],[11,38]],B=[[0,0],[30,0],[55,0],[78,0],[100,0],[100,44],[100,68],[100,100],[60,100],[38,100],[0,100],[0,62],[0,38]];
  const pinta=()=>{pp.style.clipPath=$('.vinco',z).style.clipPath=`polygon(${A.map((a,i)=>a.map((n,j)=>n+(B[i][j]-n)*q+'%').join(' ')).join(',')})`;const t=`scale(${.66+.34*q}) rotate(${(1-q)*-11}deg)`;pp.style.transform=$('.vinco',z).style.transform=t;pp.style.filter=q<1?`blur(${(1-q)*2.6}px)`:'';$('.vinco',z).style.opacity=.22+.78*(1-q);us.forEach((u,i)=>{if(q>=(i+1)/(us.length+.5))acha(+u.dataset.g)});if(q>=1)acaba()};
  pinta();arrasta(z,()=>Som.fx('papel'),(a,b,passo)=>{q=lim(q+passo/900);pinta()})}
 if(m==='puxa'){const H=()=>pp.offsetHeight-56,pinta=()=>{pp.style.transform=`translateY(${(1-q)*H()}px)`;const b=z.getBoundingClientRect(),y=b.height-$('.boca',z).offsetHeight;us.forEach(u=>{if(meio(u,b)[1]<y-12)acha(+u.dataset.g)});if(q>.97){q=1;pp.style.transform='';acaba()}};
  requestAnimationFrame(pinta);arrasta(z,()=>{q0=q;Som.fx('papel')},(a,b)=>{q=lim(Math.max(q,q0-b/H()));pinta()})}
 if(m==='levanta'){const s=$('.sobre',z),c=$('.curva',z),pinta=()=>{s.style.clipPath=`inset(0 0 ${q*100}% 0)`;c.style.top=(1-q)*100+'%';const b=z.getBoundingClientRect();us.forEach(u=>{if(meio(u,b)[1]>(1-q)*b.height+16)acha(+u.dataset.g)});if(q>.86)acaba()};
  pinta();arrasta(z,()=>{q0=q;Som.fx('papel')},(a,b)=>{q=lim(Math.max(q,q0-b/z.offsetHeight*1.25));pinta()})}
 if(m==='regua'){const J=48,pinta=y=>{const H=z.offsetHeight,t=Math.max(0,Math.min(H-J,y-J/2));$('.sombra.a',z).style.height=t+'px';$('.sombra.b',z).style.top=t+J+'px';$('.regua',z).style.top=t+J+'px';const b=z.getBoundingClientRect();us.forEach(u=>{const c=meio(u,b)[1];if(on&&c>t+6&&c<t+J-4)acha(+u.dataset.g)})};let on=0;
  pinta(0);const vai=e=>{on=1;pinta(e.clientY-z.getBoundingClientRect().top-(e.pointerType==='touch'?34:0));if(us.every(u=>achou(k,u.dataset.g)))setTimeout(acaba,500)};arrasta(z,vai,(a,b,c,e)=>vai(e))}
 if(m==='limpa'||m==='lapis')requestAnimationFrame(()=>{const c=$('.suj',z),W=c.width=z.offsetWidth,H=c.height=z.offsetHeight,g=c.getContext('2d'),[f,p1,p2]={toner:['#34363a','#17181b','#5b5e64'],poeira:['#8d8372','#6f6656','#b3a994'],graxa:['#3a2a1c','#20160e','#5e452c'],folha:['#efe6cf','#e6dbc0','#f6efdd']}[v.suja||'folha'],lp=$('.lapisg',z);if(lp){lp.style.left=W*.72+'px';lp.style.top=H*.5+'px'}
  g.fillStyle=f;g.fillRect(0,0,W,H);let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<700;i++){g.globalAlpha=.12+r()*.3;g.fillStyle=r()<.5?p1:p2;g.beginPath();const x=r()*W,y=r()*H,t=v.suja==='graxa'?4+r()*22:1+r()*(v.suja==='toner'?5:9);v.suja==='toner'?g.fillRect(x,y,t*5,1+r()*2):g.ellipse(x,y,t,t*.6,r()*3,0,7);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='destination-out';
  const b=z.getBoundingClientRect(),G=us.map(u=>{const[x,y,w,h]=meio(u,b),l=[];for(let i=-2;i<3;i++)for(let j=-1;j<2;j++)l.push([x+i*w/5,y+j*h/4,0]);return l});let ux,uy;const passa=(x,y)=>{if(lp){lp.style.left=x+'px';lp.style.top=y+'px'}g.lineWidth=lp?44:56;g.lineCap='round';g.beginPath();g.moveTo(ux,uy);g.lineTo(x+.1,y);g.stroke();const n=Math.max(1,Math.ceil(Math.hypot(x-ux,y-uy)/12));for(let i=0;i<=n;i++){const X=ux+(x-ux)*i/n,Y=uy+(y-uy)*i/n;G.forEach(l=>l.forEach(a=>{if(Math.hypot(a[0]-X,a[1]-Y)<27)a[2]=1}))}ux=x;uy=y;G.forEach((l,i)=>{if(l.filter(a=>a[2]).length>=l.length*.7)acha(+us[i].dataset.g)});if(G.every(l=>l.filter(a=>a[2]).length>=l.length*.7))acaba()};
  const xy=e=>{const b=z.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};arrasta(z,e=>{[ux,uy]=xy(e);passa(ux,uy)},(a,b,c,e)=>passa(...xy(e)))});
 if(m==='solta'){const fora=new Set();$$('.solto',z).forEach(s=>{const i=+s.dataset.i;arrasta(s,()=>{s.style.transition='none';s.style.zIndex=9;Som.fx('papel')},(a,b)=>{s.style.transform=`translate(${a}px,${b}px) rotate(calc(var(--g) + ${a/14}deg))`},(a,b)=>{s.style.transition='';if(Math.hypot(a,b)<60){s.style.transform='';return}const n=Math.hypot(a,b);s.style.transform=`translate(${a/n*430}px,${b/n*430+120}px) rotate(${a>0?50:-50}deg)`;s.style.opacity=0;s.style.pointerEvents='none';fora.add(i);
   us.forEach(u=>{const g=+u.dataset.g;if(v.itens.every((x,j)=>!x.a.includes(g)||fora.has(j)))acha(g)});if(fora.size===v.itens.length)setTimeout(acaba,350)})})}
 if(m==='paginas'||m==='dobra'){const pg=$$(m==='dobra'?'.aba':'.papel',z);let n=0;const h=z.offsetHeight;if(m==='dobra')z.style.minHeight=h+'px';
  const pinta=()=>{pg.forEach((x,i)=>{if(m==='dobra')x.classList.toggle('fechada',i>n);else{x.classList.toggle('passada',i<n);x.style.zIndex=20-i}});$$('.gr',pg[n]).forEach(u=>setTimeout(()=>acha(+u.dataset.g),380));if(n===pg.length-1)setTimeout(acaba,620)};
  pinta();const vai=()=>{if(n<pg.length-1){n++;Som.fx('papel');pinta()}};arrasta(z,null,()=>{},(a,b)=>{if(m==='dobra'?b>24||Math.hypot(a,b)<8:a<-24||Math.hypot(a,b)<8)vai();else if(m==='paginas'&&a>24&&n>0){n--;Som.fx('papel');pinta()}})}
 const vr=$('#vr',d);if(vr)vr.onclick=()=>{Som.fx('papel');const f=$('#fl',d);f.classList.toggle('virada');if(f.classList.contains('virada'))setTimeout(()=>{$$('.vs .gr',f).forEach(u=>acha(+u.dataset.g));recorta(k,d)},450)}};
/* ---------- recortar o telefone ----------
   A tira sai do papel, deixa o rasgo no lugar (p/tel/<número>) e fica guardada na tela Telefone. */
const avisoTel=k=>{const n=foneDe(k);return n?`<div class="avt" data-k="${k}"></div>`:''};
const recorta=(k,d)=>{const n=foneDe(k),v=K.provas[k];if(!n)return;const av=$('.avt',d),pronto=!examinar(k)||quantos(k)===v.acha.length;if(!pronto)return;
 const diz=()=>{if(!av)return;const f=p('tel/'+n);av.innerHTML=f?`<span>O número está na tela Telefone.</span>${vista&&vista.n==='fone'?'':'<button class="bt s">Ir ao Telefone</button>'}`:`<span>${$('#fl.virada',d)&&!$('.vs .tira',d)?'Vire o papel de novo. ':''}Passe a tesoura no telefone e leve o número.</span>`;const b=$('button',av);if(b)b.onclick=()=>{fechaModal();abre('fone')}};diz();
 $$('.tira',d).forEach(t=>{if(t.dataset.on||p('tel/'+n))return;t.dataset.on=1;t.classList.add('pode');setTimeout(()=>t.scrollIntoView({block:'nearest'}),60);t.tabIndex=0;t.setAttribute('role','button');t.setAttribute('aria-label','Recortar o número '+n);t.insertAdjacentHTML('beforeend','<svg class="tes" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 8.2 21 17M8.6 15.8 21 7" stroke="#2b2118" stroke-width="2.2" stroke-linecap="round"/><g fill="#efe4cb" stroke="#a3222f" stroke-width="2.4"><circle cx="6" cy="6.5" r="3"/><circle cx="6" cy="17.5" r="3"/></g></svg>');
  const s=$('.tes',t);let on=0,x0=0,c=0;const corta=()=>{t.onpointermove=t.onpointerdown=null;const r=t.getBoundingClientRect(),b=$('.barra [data-v="fone"]')?.getBoundingClientRect(),f=document.createElement('div');f.className='rasgo voa';f.innerHTML=`<b>${n}</b>`;f.style.cssText=`left:${r.left}px;top:${r.top}px;width:${Math.max(118,r.width)}px`;document.body.append(f);poe('tel/'+n,1);Som.fx('papel');Som.fx('prova');t.classList.remove('pode');t.classList.add('foi');s.remove();
   requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transform=`translate(${(b?b.left:innerWidth*.6)-r.left-20}px,${(b?b.top:innerHeight-60)-r.top}px) rotate(14deg) scale(.35)`;f.style.opacity=.2}));setTimeout(()=>f.remove(),950);diz()};
  const poeT=()=>{t.style.setProperty('--c',c*100+'%')};
  t.onpointerdown=e=>{e.stopPropagation();on=1;x0=e.clientX-c*t.offsetWidth;try{t.setPointerCapture(e.pointerId)}catch{}t.classList.add('indo')};
  t.onpointermove=e=>{if(!on)return;e.stopPropagation();c=Math.max(c,Math.min(1,(e.clientX-x0)/t.offsetWidth));poeT();if(c>.82){on=0;corta()}};
  t.onpointerup=t.onpointercancel=()=>{on=0;t.classList.remove('indo');if(!t.classList.contains('foi')){c=0;poeT()}};
  t.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();corta()}}})};
const etiquetaH=k=>{const v=K.provas[k],n=foneDe(k);return v.tel&&n?`<span class="tira etq ${p('tel/'+n)?'foi':''}" data-n="${n}" style="left:${v.tel[0]/2.8}%;top:${v.tel[1]/2.08}%;width:${v.tel[2]/2.8}%;height:${v.tel[3]/2.08}%"></span>`:''};
/* ---------- conversa na tela de um celular ----------
   ms: [id, 'd' (direita, dono) | 'o' (esquerda), hora, texto]; o: {dono, outro: pessoas já descobertas, prova: [ids marcados], toca: 1 deixa tocar nas mensagens} */
const zapH=(ms,o={})=>{const n=k=>k?K.pessoas[k].n.split(' ')[0]:'',t=o.toca?'button':'div';
 return `<div class="zap"><div class="zt"><div class="zs"><span>${ms[ms.length-1][2].replace('h',':')}</span><i></i></div><div class="zc"><span class="za">${o.outro?rosto(K.pessoas[o.outro].fig,40,40):'<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="15" r="7.500" fill="#8fa3a8"/><path d="M5 39C6 27 13 25 20 25S34 27 35 39Z" fill="#8fa3a8"/></svg>'}</span><b>${o.outro?n(o.outro):'Número sem nome'}<small>${o.dono?'Celular do '+n(o.dono):'Contato não salvo'}</small></b></div><div class="zm"><em>Sexta-feira</em>${ms.map(([id,l,h,x])=>`<${t} class="zb ${l}${(o.prova||[]).includes(id)?' on':''}" ${o.toca?`data-zm="${id}"`:''}>${x}<small>${h}</small></${t}>`).join('')}</div><svg class="zr" viewBox="0 0 300 560" preserveAspectRatio="none" aria-hidden="true"><path d="M300 34L246 78L262 132L214 168M246 78L190 62L150 20M262 132L300 150M214 168L222 236L300 282M214 168L160 184M222 236L196 300" fill="none" stroke="#e8f6f8" stroke-width="1.300" opacity=".5"/><path d="M300 34L246 78L190 62L150 20L176 0H300Z" fill="#fff" opacity=".05"/></svg></div></div>`};

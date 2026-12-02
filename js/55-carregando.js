/* Tela de carregamento: cobre o jogo (a tela #boot do index.html) até as imagens da tela inicial
   e as fontes estarem prontas, e fica no mínimo MIN ms na tela. Assim a arte da tela inicial
   não "pula" na frente do jogador. A barra mostra o menor entre o progresso real e o do tempo;
   há um limite de tempo máximo para nunca prender o jogo. */
(function(){
const boot=document.getElementById('boot');
if(!boot||!window.BOOT)return;
const MIN=4500,MAX=12000;
const urls=(typeof HOMEL!=='undefined'?HOMEL:[]).map(a=>`assets/home/${a[0]}.webp${a[0]==='luz'||a[0]==='inv'?'?v=2':''}`);
const fontes=["600 20px 'SISP Serif'","300 12px 'SISP Thin'"];
const total=urls.length+fontes.length;
const t0=performance.now();
let feito=0,fechou=0;
const barra=document.getElementById('bbar'),txt=document.getElementById('btxt');
const real=()=>feito>=total?100:40+60*feito/total;
const quando=()=>Math.min(100,performance.now()/MIN*100);
const tick=()=>{if(fechou)return;
  const el=performance.now();
  const p=Math.min(real(),quando());
  if(barra)barra.style.width=p+'%';
  if(p>=100||el>=MAX)fechar();else setTimeout(tick,100)};
const passo=()=>{feito++};
const fechar=()=>{if(fechou)return;fechou=1;
  if(barra)barra.style.width='100%';if(txt)txt.textContent='Pronto';
  const fim=()=>{document.body.classList.remove('bootw');boot.remove()};
  // espera a tela de baixo terminar de se desenhar; depois o fundo some devagar (a arte aparece por baixo)
  // e os títulos escorregam até a posição dos títulos da tela de toque, sem pulo
  requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{
    try{
      const bt=boot.querySelector('.bt'),bs=boot.querySelector('.bs'),ht=document.querySelector('.hts'),hs=document.querySelector('.htl .nsub');
      const mover=(de,para)=>{const a=de.getBoundingClientRect(),z=para.getBoundingClientRect();
        de.style.transform=`translateY(${z.top-a.top}px) scale(${z.height/a.height})`};
      if(bt&&ht&&hs&&bs){mover(bt,ht);mover(bs,hs)}
    }catch(e){}
    boot.classList.add('sai');
    setTimeout(fim,1250)},350)))};
BOOT.stop();
urls.forEach(u=>{const im=new Image();im.onload=im.onerror=()=>{(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(passo)};im.src=u});
fontes.forEach(f=>{try{document.fonts.load(f).then(passo,passo)}catch(e){passo()}});
tick();
})();

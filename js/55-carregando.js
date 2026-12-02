/* Tela de carregamento: cobre o jogo (a tela #boot do index.html) até as imagens da tela inicial
   e as fontes estarem prontas. Assim a arte da tela inicial não "pula" na frente do jogador.
   A barra mostra o progresso real; há um limite de tempo para nunca prender o jogo. */
(function(){
const boot=document.getElementById('boot');
if(!boot||!window.BOOT)return;
const urls=(typeof HOMEL!=='undefined'?HOMEL:[]).map(a=>`assets/home/${a[0]}.webp${a[0]==='luz'||a[0]==='inv'?'?v=2':''}`);
const fontes=["600 20px 'SISP Serif'","300 12px 'SISP Thin'"];
const total=urls.length+fontes.length;
let feito=0,fechou=0;
const passo=()=>{feito++;BOOT.stop();BOOT.set(40+60*feito/total);if(feito>=total)fechar()};
const fechar=()=>{if(fechou)return;fechou=1;BOOT.stop();BOOT.set(100);
  const t=document.getElementById('btxt');if(t)t.textContent='Pronto';
  // dois quadros para a tela de baixo terminar de se desenhar antes de abrir
  requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{boot.classList.add('fim');setTimeout(()=>boot.remove(),600)},180)))};
BOOT.stop();BOOT.set(40);
urls.forEach(u=>{const im=new Image();im.onload=im.onerror=()=>{(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(passo)};im.src=u});
fontes.forEach(f=>{try{document.fonts.load(f).then(passo,passo)}catch(e){passo()}});
setTimeout(fechar,9000);
})();

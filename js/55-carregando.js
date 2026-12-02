/* Tela de carregamento: cobre o jogo (a tela #boot do index.html) até as imagens da tela inicial
   e as fontes estarem prontas, e fica DUR ms com a cena aparecendo (desfocada, ficando nítida). Assim a arte da tela inicial
   não "pula" na frente do jogador. A barra mostra o menor entre o progresso real e o do tempo;
   há um limite de tempo máximo para nunca prender o jogo. */
(function(){
const boot=document.getElementById('boot');
if(!boot||!window.BOOT)return;
const DUR=3400,MAX=12000;   // DUR: tempo mínimo da imagem aparecendo, contado quando o jogo já carregou
const urls=(typeof HOMEL!=='undefined'?HOMEL:[]).map(a=>`assets/home/${a[0]}.webp${a[0]==='luz'||a[0]==='inv'?'?v=2':''}`);
const fontes=["600 20px 'SISP Serif'","300 12px 'SISP Thin'"];
const total=urls.length+fontes.length;
const t0=performance.now();
let feito=0,fechou=0;
const barra=document.getElementById('bbar'),txt=document.getElementById('btxt');
const app=document.getElementById('app');
const real=()=>feito>=total?1:feito/total;
const quando=()=>Math.min(1,(performance.now()-t0)/DUR);
const tick=()=>{if(fechou)return;
  const el=performance.now();
  const r=Math.min(real(),quando());
  // a cena aparece desfocada e vai ficando nítida: fundo escuro some e o desfoque diminui
  boot.style.setProperty('--bo',(1-r).toFixed(3));
  if(app)app.style.filter=r>=1?'':`blur(${(26*Math.pow(1-r,1.6)).toFixed(1)}px)`;
  if(barra)barra.style.width=(40+60*r)+'%';
  if(r>=1||el-t0>=MAX)fechar();else setTimeout(tick,100)};
const passo=()=>{feito++};
const fechar=()=>{if(fechou)return;fechou=1;
  if(barra)barra.style.width='100%';if(txt)txt.textContent='Pronto';
  boot.style.setProperty('--bo','0');if(app)app.style.filter='';
  const fim=()=>{document.body.classList.remove('bootw');if(app)app.style.transition='';boot.remove()};
  // espera a tela de baixo terminar de se desenhar; depois o fundo some devagar (a arte aparece por baixo)
  // e os títulos escorregam até a posição dos títulos da tela de toque, sem pulo
  requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{
    try{
      const bt=boot.querySelector('.bt'),bs=boot.querySelector('.bs'),bh=boot.querySelector('.bh'),
        ht=document.querySelector('.hts'),hs=document.querySelector('.htl .nsub'),hr=document.querySelector('.htl .hrl');
      const mover=(de,para,k)=>{const a=de.getBoundingClientRect(),z=para.getBoundingClientRect();
        de.style.transform=`translateY(${z.top-a.top}px) scale(${k||z.height/a.height})`};
      if(bt&&ht&&hs&&bs){const k=ht.getBoundingClientRect().height/bt.getBoundingClientRect().height;mover(bt,ht);mover(bs,hs);if(bh&&hr)mover(bh,hr,k)}
    }catch(e){}
    boot.classList.add('sai');
    setTimeout(fim,1250)},250)))};
BOOT.stop();BOOT.set(40);if(app)app.style.transition='filter .3s linear';
urls.forEach(u=>{const im=new Image();im.onload=im.onerror=()=>{(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(passo)};im.src=u});
fontes.forEach(f=>{try{document.fonts.load(f).then(passo,passo)}catch(e){passo()}});
tick();
})();

/* desenhos comuns a todos os casos, no traço do Meia Verdade: contorno de tinta, um lado na sombra, cores fechadas */
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="ouro" x1="0" x2="1"><stop offset="0" stop-color="#6e5120"/><stop offset=".22" stop-color="#b8913f"/><stop offset=".34" stop-color="#ead394"/><stop offset=".5" stop-color="#b08a3a"/><stop offset=".78" stop-color="#77581f"/><stop offset=".92" stop-color="#9a7a34"/><stop offset="1" stop-color="#4d3814"/></linearGradient>
<linearGradient id="mad" x1="0" x2="1"><stop offset="0" stop-color="#6a4126"/><stop offset=".45" stop-color="#54311c"/><stop offset="1" stop-color="#2c180d"/></linearGradient>
<linearGradient id="vidro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe0e6" stop-opacity=".22"/><stop offset=".5" stop-color="#7fa6b0" stop-opacity=".07"/><stop offset="1" stop-color="#0b1418" stop-opacity=".3"/></linearGradient>
<linearGradient id="barro" x1="0" x2="1"><stop offset="0" stop-color="#a65f42"/><stop offset=".5" stop-color="#8a4831"/><stop offset="1" stop-color="#4e2618"/></linearGradient></defs></svg>`);
const K3=(w=3)=>`stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"`;
const sombra=(x,y,rx,ry=8,o=.45)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#000" opacity="${o}" filter="url(#b6)"/>`;
const caixa=(x,y,w,h,f,e=K3())=>R(x,y,w,h,f,e)+R(x+w*.66,y+2,w*.34-2,h-4,'#000','opacity=".22"');

const samambaia=()=>sombra(0,72,46)+[[-96,-30],[-72,-68],[-40,-92],[-6,-104],[30,-90],[64,-72],[94,-34],[-84,8],[82,6]].map(([a,b],i)=>{const q=t=>[2*(1-t)*t*a*.35+t*t*a,2*(1-t)*t*(b-46)+t*t*b];
  return L(`M0 0Q${a*.35} ${b-46} ${a} ${b}`,'#1f3a28',3)+[.18,.3,.42,.54,.66,.78,.9].map(t=>{const[px,py]=q(t),s=15*(1-t)+5;return P(`M${px} ${py}q${-s} ${-s*.2} ${-s*1.15} ${s*.75}q${s*.9} ${s*.1} ${s*1.15} ${-s*.75}q${s} ${-s*.2} ${s*1.15} ${s*.75}q${-s*.9} ${s*.1} ${-s*1.15} ${-s*.75}Z`,i%2?'#33603f':'#44754c',K3(1))}).join('')}).join('')
 +P('M-34 6H34L25 70H-25Z','url(#barro)',K3())+R(-40,-4,80,14,'url(#barro)',K3()+' rx="3"')+L('M-28 26H28','#4e2618',2,'opacity=".7"');

/* caderno de chaves aberto */
const caderno=()=>sombra(0,24,66,8)+P('M-66 -16L-2 -10L2 -10L66 -16L74 22L2 28L-2 28L-74 22Z','#3a1d16',K3())+P('M-62 -18C-40 -26 -16 -20 0 -10V22C-18 14 -44 12 -68 18Z','#e3d5b4',K3(2))+P('M62 -18C40 -26 16 -20 0 -10V22C18 14 44 12 68 18Z','#cbbb97',K3(2))
 +[0,1,2,3].map(i=>L(`M${-52+i} ${-12+i*7}q20 -5 42 2M${10} ${-4+i*6}q22 -9 ${42+i} -7`,'#7d6f55',1.2)).join('')+L('M22 -16l8 8 -5 5 9 9','#5a4a34',1.6)+L('M-30 26q10 14 4 26','#a3222f',3);
const chave=(x,y,k=1,r=0)=>G(x,y,k,C(0,0,9,'none',`stroke="${INK}" stroke-width="7"`)+C(0,0,9,'none','stroke="#b8913f" stroke-width="4"')+P('M-2.5 9H2.5V30H9V35H2.5V38H8V43H-2.5Z','#b8913f',K3(1.5)),r);
const papel=(x,y,w,h,r,b='')=>G(x,y,1,R(-w/2+3,-h/2+4,w,h,'#000','opacity=".35"')+R(-w/2,-h/2,w,h,'#e3d5b4',K3(2))+b,r);
const tabua=(x,y,w,s)=>sombra(x+w/2,y+s+10,w/2,7,.5)+caixa(x,y,w,s,'url(#mad)')+L(`M${x+3} ${y+3}H${x+w-4}`,'#a9754b',1.5,'opacity=".55"');
const frasco=(x,y,w,h,c,rot=1)=>sombra(x+w/2,y+h,w*.7,4)+R(x+w*.3,y-12,w*.4,14,'#2a2d31',K3(2))+R(x,y,w,h,c,K3(2.5)+' rx="7"')+R(x+w*.62,y+3,w*.34,h-6,'#000','opacity=".28" rx="4"')+(rot?R(x+4,y+h*.42,w-8,h*.3,'#d9ccac',K3(1.2))+R(x+8,y+h*.5,w-18,2,'#5a4a34')+R(x+8,y+h*.6,w-24,2,'#5a4a34'):'')+L(`M${x+6} ${y+7}V${y+h*.34}`,'#fff',2,'opacity=".3"');
const rodape=(y)=>R(0,y,390,13,'#1f1713')+L(`M0 ${y+2}H390`,'#6b4a2c',1.5,'opacity=".6"');
const lambri=(y,h,c='url(#mad)')=>R(0,y,390,h,c)+[0,1,2,3,4].map(i=>R(12+i*78,y+14,60,h-28,'none','stroke="#1f1009" stroke-width="3"')+L(`M${15+i*78} ${y+17}H${69+i*78}M${15+i*78} ${y+17}V${y+h-18}`,'#8a5a36',1.2,'opacity=".6"')).join('')+R(0,y-8,390,11,'#6b4527',K3(2));
const taboas=(y)=>R(0,y,390,760-y,'#2e1e14')+[...Array(9)].map((_,i)=>L(`M${195+(i-4)*44} ${y}L${195+(i-4)*110} 760`,'#1a100a',2.5)).join('')+[...Array(5)].map((_,i)=>L(`M${(i*131)%300+20} ${y+30+i*46}q30 5 62 0`,'#47301f',2,'opacity=".8"')).join('');
const ladrilho=(y)=>R(0,y,390,760-y,'#1c1f26')+[...Array(6)].map((_,r)=>[...Array(12)].map((_,i)=>{const a=y+r*r*4+r*30,b=y+(r+1)*(r+1)*4+(r+1)*30,xa=c=>195+(c-6)*(34+(a-y)*.17),xb=c=>195+(c-6)*(34+(b-y)*.17);return (r+i)%2?P(`M${xa(i)} ${a}H${xa(i+1)}L${xb(i+1)} ${b}H${xb(i)}Z`,'#3b3f48'):''}).join('')).join('')+R(0,y,390,760-y,'url(#gb)','opacity=".5"');
const papelParede=(c,l,h)=>R(0,0,390,h,c)+[...Array(14)].map((_,i)=>R(i*30+4,0,9,h,l,'opacity=".5"')+[...Array(9)].map((_,j)=>P(`M${i*30+23} ${30+j*56+(i%2)*28}l5 8l-5 8l-5 -8Z`,l)).join('')).join('');
const fotoQ=(x,y,w,h)=>R(x,y,w,h,'url(#ouro)',K3(2.5))+R(x+5,y+5,w-10,h-10,'#22262e')+C(x+w/2,y+h*.42,w*.14,'#8d8674')+P(`M${x+w*.2} ${y+h-5}C${x+w*.24} ${y+h*.56} ${x+w*.76} ${y+h*.56} ${x+w*.8} ${y+h-5}Z`,'#565a63');
const fundoC=()=>R(0,0,W0,H0,'#0e1116');

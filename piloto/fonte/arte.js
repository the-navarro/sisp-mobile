/* cores dos retratos do SISP (PDX.lucio e PDX.marta) no boneco do formato solo */
PELE[8]='#d6ad8a';PELE[9]='#c49470';
Object.assign(CABELO,{sispLucio:'#9c9c9c',sispMarta:'#a8a8ac'});
Object.assign(COR,{sispColete:'#6b5a46',sispAvental:'#5e7a8a'});

/* desenhos do caso, no traço do Meia Verdade: contorno de tinta, um lado na sombra, cores fechadas */
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="ouro" x1="0" x2="1"><stop offset="0" stop-color="#6e5120"/><stop offset=".22" stop-color="#b8913f"/><stop offset=".34" stop-color="#ead394"/><stop offset=".5" stop-color="#b08a3a"/><stop offset=".78" stop-color="#77581f"/><stop offset=".92" stop-color="#9a7a34"/><stop offset="1" stop-color="#4d3814"/></linearGradient>
<linearGradient id="mad" x1="0" x2="1"><stop offset="0" stop-color="#6a4126"/><stop offset=".45" stop-color="#54311c"/><stop offset="1" stop-color="#2c180d"/></linearGradient>
<linearGradient id="vidro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe0e6" stop-opacity=".22"/><stop offset=".5" stop-color="#7fa6b0" stop-opacity=".07"/><stop offset="1" stop-color="#0b1418" stop-opacity=".3"/></linearGradient>
<linearGradient id="barro" x1="0" x2="1"><stop offset="0" stop-color="#a65f42"/><stop offset=".5" stop-color="#8a4831"/><stop offset="1" stop-color="#4e2618"/></linearGradient></defs></svg>`);
const K3=(w=3)=>`stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"`;
const sombra=(x,y,rx,ry=8,o=.45)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#000" opacity="${o}" filter="url(#b6)"/>`;
const caixa=(x,y,w,h,f,e=K3())=>R(x,y,w,h,f,e)+R(x+w*.66,y+2,w*.34-2,h-4,'#000','opacity=".22"');

/* troféu: taça com tampa, rei de xadrez no topo, base de madeira com placa. Origem no pé da base. */
const trofeu=()=>sombra(0,2,52)
 +caixa(-42,-22,84,22,'url(#mad)')+caixa(-33,-40,66,19,'url(#mad)')+R(-22,-36,44,11,'url(#ouro)',K3(1.5))+[0,1].map(i=>R(-15+i*3,-33+i*4,30-i*6,1.5,'#3d2c10')).join('')
 +P('M-20 -40C-18 -46 -8 -48 -7 -54C-6 -60 -5 -64 -5 -70H5C5 -64 6 -60 7 -54C8 -48 18 -46 20 -40Z','url(#ouro)',K3(2.5))+`<ellipse cx="0" cy="-66" rx="12" ry="6" fill="url(#ouro)" ${K3(2)}/>`
 +['M-31 -122C-54 -128 -58 -100 -44 -92C-36 -86 -26 -88 -20 -82','M31 -122C54 -128 58 -100 44 -92C36 -86 26 -88 20 -82'].map(d=>L(d,INK,8)+L(d,'url(#ouro)',4)+L(d,'#c9a552',3)).join('')
 +P('M-34 -132C-34 -100 -24 -78 -6 -71H6C24 -78 34 -100 34 -132Z','url(#ouro)',K3())
 +L('M-30 -108C-10 -101 10 -101 30 -108','#4d3814',2)+L('M-27 -100C-10 -94 10 -94 27 -100','#e6cd8a',1.2)
 +[-18,-9,0,9,18].map(x=>L(`M${x} -90Q${x*.8} -82 ${x*.45} -76`,'#5c4318',1.6)).join('')
 +R(-37,-139,74,9,'url(#ouro)',K3(2.5)+' rx="3"')
 +P('M-30 -139C-28 -152 -12 -156 0 -156C12 -156 28 -152 30 -139Z','url(#ouro)',K3(2.5))
 +P('M-7 -156C-4 -162 -8 -164 -8 -169H8C8 -164 4 -162 7 -156Z','url(#ouro)',K3(2))+R(-10,-173,20,5,'url(#ouro)',K3(1.8))+P('M-2.5 -173V-180H-7V-185H-2.5V-190H2.5V-185H7V-180H2.5V-173Z','url(#ouro)',K3(1.6))
 +L('M-24 -127C-23 -108 -17 -92 -9 -83','#fff3cf',3,'opacity=".55"');

/* vitrine sobre pedestal. Origem no tampo do pedestal. */
const vitrine=(x,y,k,cheia,fech=1)=>G(x,y,k,sombra(0,196,100,14,.55)
 +caixa(-72,22,144,160,'url(#mad)')+R(-58,40,116,124,'none','stroke="#1f1009" stroke-width="3"')+L('M-55 43H55M-55 43V161','#8a5a36',1.5,'opacity=".7"')+caixa(-84,178,168,18,'url(#mad)')
 +caixa(-86,0,172,24,'url(#mad)')+L('M-82 4H82','#a9754b',2,'opacity=".6"')
 +R(-70,-204,140,204,'#0c1a20','opacity=".35"')+P('M-62 0L-50 -16H50L62 0Z','#4a1420',K3(2))
 +(cheia?G(0,-10,.95,trofeu()):`<ellipse cx="0" cy="-8" rx="34" ry="5" fill="#000" opacity=".4"/>`)
 +R(-70,-204,140,204,'url(#vidro)')+P('M-58 -190L-30 -196L-64 -96Z','#fff','opacity=".08"')+L('M-52 -186L-62 -148','#fff',3,'opacity=".3"')
 +R(-70,-204,140,204,'none','stroke="'+INK+'" stroke-width="9"')+R(-70,-204,140,204,'none','stroke="url(#ouro)" stroke-width="5"')
 +caixa(-78,-216,156,13,'url(#ouro)',K3(2.5))
 +(fech?C(0,10,8,'url(#ouro)',K3(2))+C(0,8,2.4,INK)+P('M-1.6 9H1.6L2.6 16H-2.6Z',INK):''));

const samambaia=()=>sombra(0,72,46)+[[-96,-30],[-72,-68],[-40,-92],[-6,-104],[30,-90],[64,-72],[94,-34],[-84,8],[82,6]].map(([a,b],i)=>{const q=t=>[2*(1-t)*t*a*.35+t*t*a,2*(1-t)*t*(b-46)+t*t*b];
  return L(`M0 0Q${a*.35} ${b-46} ${a} ${b}`,'#1f3a28',3)+[.18,.3,.42,.54,.66,.78,.9].map(t=>{const[px,py]=q(t),s=15*(1-t)+5;return P(`M${px} ${py}q${-s} ${-s*.2} ${-s*1.15} ${s*.75}q${s*.9} ${s*.1} ${s*1.15} ${-s*.75}q${s} ${-s*.2} ${s*1.15} ${s*.75}q${-s*.9} ${s*.1} ${-s*1.15} ${-s*.75}Z`,i%2?'#33603f':'#44754c',K3(1))}).join('')}).join('')
 +P('M-34 6H34L25 70H-25Z','url(#barro)',K3())+R(-40,-4,80,14,'url(#barro)',K3()+' rx="3"')+L('M-28 26H28','#4e2618',2,'opacity=".7"');

/* pano de polir, dobrado, com resto de dourado */
const pano=()=>sombra(0,32,82,10)
 +P('M-78 14C-70 -8 -52 -26 -26 -24C-6 -36 26 -34 44 -22C70 -22 82 -2 76 16C60 22 56 34 34 32C10 44 -22 26 -40 34C-56 26 -72 28 -78 14Z','#b9ab90',K3())
 +P('M6 -30C30 -34 40 -24 46 -20C70 -20 82 -2 76 16C60 22 56 34 34 32C30 12 20 -8 6 -30Z','#000','opacity=".22"')
 +P('M-60 6C-44 -16 -22 -22 -4 -18C10 -6 4 10 -14 14C-32 6 -46 14 -60 6Z','#cdc0a4',K3(2))
 +L('M-52 16C-30 24 -8 4 12 14M-26 -24C-16 -10 -2 -14 4 0M24 -28C26 -12 44 -8 62 -8','#6f634e',2.2)
 +[[-34,-4,9],[-16,4,6],[30,8,11],[46,-6,6],[14,20,5]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.3}" ry="${r*.7}" fill="#a8842f" opacity=".75" transform="rotate(-18 ${x} ${y})"/>`+C(x-r*.4,y-1,1.4,'#f3dc9a')+C(x+r*.6,y+2,1,'#f3dc9a')).join('');

/* fechadura vista de perto: madeira, espelho de latão, cilindro sem arranhão */
const fechaduraG=()=>sombra(6,76,66,10)
 +P('M-44 -70C-44 -82 44 -82 44 -70V68C44 80 -44 80 -44 68Z','url(#ouro)',K3())+P('M-35 -64C-35 -72 35 -72 35 -64V62C35 70 -35 70 -35 62Z','none','stroke="#4d3814" stroke-width="2"')
 +[[-27,-62],[27,-62],[-27,60],[27,60]].map(([x,y])=>C(x,y,4.5,'#8a6a2a',K3(1.5))+L(`M${x-3} ${y+2}l6 -4`,INK,1.4)).join('')
 +C(0,-10,27,'url(#ouro)',K3())+C(0,-10,19,'#8f7232',K3(1.5))+C(0,-17,6.5,INK)+P('M-3.5 -14H3.5L6 6H-6Z',INK)
 +L('M-20 -20A23 23 0 0 1 -6 -32','#fff3cf',3,'opacity=".75"')+L('M-36 -58V30','#fff3cf',2,'opacity=".35"');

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
const rec=()=>R(0,0,280,200,'#e3d5b4')+R(8,8,264,184,'none','stroke="#8b7f68" stroke-width="2"')+TX(140,42,22,'CRÉDITO FÁCIL','elite','#2a2119','middle')+L('M20 56H260','#8b7f68',2)+TX(24,90,18,'Devedor: Lúcio Prado','elite')+TX(24,122,18,'Juros altos','elite')+TX(24,154,18,'Vence: AMANHÃ','elite','#8f1f2b')+L('M150 180q20 -20 34 -4t40 -10','#27344f',3)+C(234,104,24,'none','stroke="#8f1f2b" stroke-width="3" opacity=".55"')+TX(234,108,11,'PAGAR','elite','#8f1f2b','middle');

Object.assign(OBJ,{
fechadura:()=>G(140,104,1.12,fechaduraG()),
vaso:()=>G(140,122,1,samambaia()),
pano:()=>G(140,104,1.55,pano())});

Object.assign(LUG,{
salao:()=>papelParede('#232c3b','#2c384a',420)+lambri(390,112)+rodape(502)+ladrilho(515)
 +sombra(68,318,52,10)+caixa(22,150,94,164,'url(#mad)')+R(32,162,74,140,'#151b24',K3(2))+TX(69,184,11,'CAMPEÕES','lime','#d9b365','middle')+[0,1,2].map(r=>[0,1].map(i=>fotoQ(38+i*34,194+r*34,28,30)).join('')).join('')
 +caixa(282,170,78,96,'url(#mad)')+R(290,178,62,80,'#d9ccac',K3(2))+TX(321,235,46,'♞','Georgia','#2a2119','middle')
 +L('M196 0V66','#0b0d10',5)+P('M160 96L176 66H216L232 96Z','#171b21',K3())+`<ellipse cx="196" cy="97" rx="34" ry="6" fill="#f3e2b2"/>`
 +P('M164 99L52 560H340L228 99Z','url(#cone)','opacity=".4"')
 +vitrine(196,410,1,false)+G(318,572,.66,samambaia()),
deposito:()=>R(0,0,390,540,'#2b3234')+[...Array(12)].map((_,j)=>L(`M0 ${j*46+20}H390`,'#222829',2.5)+[...Array(6)].map((_,i)=>L(`M${i*78+(j%2)*39} ${j*46-26}v46`,'#222829',2.5)).join('')).join('')+rodape(540)+taboas(553)
 +L('M70 0V60','#0b0d10',3)+C(70,72,13,'#f3e2b2')+R(62,52,16,12,'#2a2d31')+C(70,72,80,'url(#amb)')
 +[52,374].map(x=>caixa(x-8,130,16,420,'url(#mad)')).join('')
 +frasco(78,196,34,70,'#3f5f7c')+frasco(120,186,30,80,'#a8843a')+frasco(160,204,40,62,'#35564c')+frasco(226,190,28,76,'#7a2c33')+G(300,238,1,caixa(-32,-22,70,50,'#8a6b48')+L('M-32 -6H38','#5a4229',2))+tabua(46,266,338,15)
 +frasco(86,304,30,64,'#6b6f74',0)+[0,1,2].map(i=>R(140+i*4,348-i*16,64,15,['#7a8a8e','#b9ab90','#5a6a78'][i],K3(2)+' rx="5"')).join('')+frasco(236,312,30,56,'#35564c')+frasco(280,296,36,72,'#3f5f7c')+tabua(46,368,338,15)
 +frasco(76,414,38,60,'#7a2c33')+G(240,452,.82,pano())+G(336,452,1,`<ellipse cx="0" cy="0" rx="26" ry="10" fill="#8a8f93" ${K3(2)}/>`+R(-26,0,52,20,'#6b7074',K3(2))+TX(0,14,9,'LUSTRA','Arial','#efe6d0','middle',700))+tabua(46,474,338,15)
 +sombra(96,664,60,11)+P('M52 570H140L128 662H64Z','#59666c',K3())+P('M108 572H138L127 660H104Z','#000','opacity=".25"')+`<ellipse cx="96" cy="570" rx="44" ry="11" fill="#2c3a40" ${K3()}/><ellipse cx="90" cy="570" rx="28" ry="6" fill="#7f9aa4" opacity=".7"/>`+L('M54 572C60 522 132 522 138 572','#9aa4aa',3.5)+[[78,564],[90,561],[104,566]].map(([x,y])=>C(x,y,5,'#dfe9ea','opacity=".85"')).join('')
 +G(30,0,1,L('M322 150L346 640',INK,13)+L('M322 150L346 640','#8a5a30',8)+P('M330 628H364L386 708H312Z','#a8894e',K3())+R(326,620,42,16,'#7a2c33',K3(2))+[...Array(7)].map((_,i)=>L(`M${336+i*4} 640L${320+i*10} 704`,'#6b5326',2)).join('')),
secretaria:()=>papelParede('#3a2f33','#46383c',520)+rodape(520)+taboas(533)
 +sombra(100,318,66,9)+caixa(36,178,128,132,'url(#mad)')+R(46,188,108,112,'#8a6b48',K3(2))+papel(98,228,66,58,-4,TX(0,-12,11,'JANTAR','elite','#2a2119','middle')+[0,1,2].map(i=>R(-24,-4+i*9,48-i*8,2.5,'#8b7f68')).join(''))+papel(126,276,44,34,6,TX(0,4,10,'22h','elite','#8f1f2b','middle'))+papel(72,276,38,32,-9)+[[98,200],[126,262],[72,262]].map(([x,y])=>C(x,y,3.5,'#a3222f',K3(1.2))).join('')
 +sombra(302,314,62,9)+caixa(242,170,120,138,'url(#mad)')+R(252,180,100,118,'#201712',K3(2))+TX(302,196,11,'CHAVES','elite','#d9b365','middle')+[...Array(8)].map((_,i)=>{const x=272+(i%3)*30,y=212+((i/3)|0)*34;return C(x,y-4,3,'#b8913f',K3(1))+chave(x,y+3,.55)+R(x+4,y+14,9,12,'#d9ccac',K3(1))}).join('')
 +L('M196 0V80','#0b0d10',4)+P('M166 108L180 80H212L226 108Z','#2f4a3e',K3())+`<ellipse cx="196" cy="109" rx="30" ry="5" fill="#f3e2b2"/>`+P('M170 111L60 470H340L222 111Z','url(#cone)','opacity=".28"')
 +sombra(195,668,180,14)+caixa(36,478,318,30,'url(#mad)')+caixa(50,508,120,150,'url(#mad)')+caixa(236,508,108,150,'url(#mad)')+R(170,508,66,60,'#1c100a')
 +[[238,524],[238,580]].map(([x,y],i)=>G(x+52,y,1,caixa(-44,-6,90,44,'url(#mad)',K3(2.5))+R(-14,10,28,7,'url(#ouro)',K3(1.5)))).join('')+[524,580].map(y=>R(64,y,92,44,'none','stroke="#1f1009" stroke-width="3"')+R(96,y+18,28,7,'url(#ouro)',K3(1.5))).join('')
 +G(150,452,1,caderno())+G(322,478,1,sombra(0,0,26,5)+P('M-22 0L-16 -10H16L22 0Z','#1c1f23',K3(2))+L('M0 -10V-58','#8a6a2a',4)+P('M-30 -52L-18 -82H18L30 -52Z','#2f5a47',K3()))+C(322,434,70,'url(#amb)')});

const fundoC=()=>R(0,0,W0,H0,'#0e1116');
Object.assign(CEN,{
salaoc:()=>fundoC()+papelParede('#1e2633','#263142',560)+rodape(560)+ladrilho(573)+persiana(0,90,W0,460,12,'#eaa73c',.09,-14)+C(195,310,230,'url(#amb)')+vitrine(195,400,1.12,false)+sil(CASO4.pessoas.lucio.fig,62,668,.6,'brightness(.22)')+sil(CASO4.pessoas.marta.fig,330,668,.6,'brightness(.22)')+VIN,
vaziac:()=>fundoC()+ladrilho(560)+L('M195 0V66','#0b0d10',5)+P('M159 96L175 66H215L231 96Z','#171b21',K3())+P('M163 99L20 640H370L227 99Z','url(#cone)','opacity=".45"')+vitrine(195,470,1.15,false)+VIN,
chavec:()=>madeira(W0,H0)+C(195,300,250,'url(#amb)')+sombra(206,372,120,12)+G(120,330,6,chave(0,0,1),-80)+VIN,
trofeuc:()=>fundoC()+papelParede('#1e2633','#263142',600)+rodape(600)+ladrilho(613)+C(195,300,240,'url(#amb)')+vitrine(195,430,1.45,true)+VIN});

Object.assign(CAPA,{
registro:['#2f3a4a',_fol(80,54,90,76,'#e3d5b4',-4,TX(0,-8,13,'CHAVE','elite',_t,'middle')+TX(0,18,18,'L.P.','elite',_v,'middle'))],
recibo:['#3a2a2a',_fol(80,54,100,74,'#e3d5b4',5,TX(0,-6,13,'CRÉDITO','elite',_t,'middle')+TX(0,18,13,'amanhã','elite',_v,'middle'))],
lembranca:['#33262d',_fol(80,54,80,78,'#f1e8d2',-3,TX(0,10,30,'20h10','cav','#27344f','middle'))]});

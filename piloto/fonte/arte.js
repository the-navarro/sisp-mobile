/* cores dos retratos do SISP (PDX.lucio e PDX.marta) no boneco do formato solo */
PELE[8]='#d6ad8a';PELE[9]='#c49470';
Object.assign(CABELO,{sispLucio:'#9c9c9c',sispMarta:'#a8a8ac'});
Object.assign(COR,{sispColete:'#6b5a46',sispAvental:'#5e7a8a'});
const trofeu=(c='#e0b04a')=>P('M-34 -60H34C34 -22 18 -6 0 -4C-18 -6 -34 -22 -34 -60Z',c,`stroke="${INK}" stroke-width="3"`)+L('M-34 -50C-56 -50 -52 -22 -26 -22M34 -50C56 -50 52 -22 26 -22',c,7)+R(-7,-4,14,30,c)+R(-28,26,56,18,'#4a2c18',`stroke="${INK}" stroke-width="3"`)+L('M-20 -52C-20 -30 -14 -20 -8 -14','#fff6d0',4,'opacity=".7"');
const vitrine=(x,y,k,cheia)=>G(x,y,k,R(-70,-110,140,170,'#9fc8d0',`opacity=".22"`)+R(-70,-110,140,170,'none',`stroke="#c79a4b" stroke-width="5"`)+(cheia?trofeu():'')+R(-84,60,168,26,'#6b4527',`stroke="${INK}" stroke-width="3"`)+R(-70,86,140,120,'#4a2c18',`stroke="${INK}" stroke-width="3"`)+C(0,48,8,'#c79a4b',`stroke="${INK}" stroke-width="2"`)+L('M0 48v7',INK,3)+L('M-56 -96L-20 -30','#fff',5,'opacity=".25"'));
const xadrez=(y)=>[...Array(8)].map((_,r)=>[...Array(8)].map((_,i)=>P(`M${195+(i-4)*(34+r*9)} ${y+r*34}h${34+r*9}l${(i-3)*9} 34h-${43+r*9}Z`,(r+i)%2?'#1b1f27':'#3a3f4a')).join('')).join('');
Object.assign(OBJ,{
fechadura:()=>R(60,40,160,130,'#4a2c18',`stroke="${INK}" stroke-width="3"`)+C(140,102,40,'#c79a4b',`stroke="${INK}" stroke-width="4"`)+C(140,92,10,INK)+P('M134 96h12l5 30h-22Z',INK)+L('M112 82a34 34 0 0 1 22 -16','#fff6d0',5,'opacity=".7"'),
vaso:()=>P('M104 118h72l-12 66h-48Z','#a5553a',`stroke="${INK}" stroke-width="3"`)+[-70,-45,-20,5,30,55,75].map(a=>L(`M140 120q${a*.5} -90 ${a} -50`,'#4f8a5a',9)).join(''),
pano:()=>P('M70 70q40 -30 80 -4q50 -8 62 34q-20 52 -76 56q-60 14 -76 -28q-4 -34 10 -58Z','#cfc4ae',`stroke="${INK}" stroke-width="3"`)+[[110,96],[150,118],[170,92],[126,132]].map(([x,y])=>C(x,y,11,'#e0b04a','opacity=".85"')).join('')});
Object.assign(LUG,{
salao:()=>parede('#2a3040','#1b1f27',500)+xadrez(500)+luzTeto(195)+P('M165 93L40 520H350L225 93Z','url(#cone)','opacity=".45"')+quadroP(36,160,120,130,'#4a3d2e')+[0,1,2].map(r=>[0,1,2].map(i=>C(60+i*36,190+r*36,11,'#c79a4b')).join('')).join('')+quadroP(268,180,88,100,'#2b3340')+TX(312,240,44,'♞','Georgia','#e7d9b6','middle')+vitrine(196,370,1)+`<g transform="translate(250 420) scale(.75)">${OBJ.vaso()}</g>`,
deposito:()=>parede('#2d3336','#2a2420',520)+[0,1,2].map(r=>R(40,250+r*110,310,14,'#6b4527',`stroke="${INK}" stroke-width="2"`)).join('')+[[60,196],[106,200],[152,190],[290,306],[80,312],[130,310]].map(([x,y],i)=>R(x,y,30,54+(i%2)*6,['#3f6f9c','#c79a4b','#2f6b57','#8f1f2b','#cfc4ae','#5a4a6b'][i],`rx="6" stroke="${INK}" stroke-width="2"`)).join('')+`<g transform="translate(150 368) scale(.65)">${OBJ.pano()}</g>`+P('M60 560h70l-8 70h-54Z','#5e6b72',`stroke="${INK}" stroke-width="3"`)+L('M68 560q28 -40 54 0','#9aa4aa',4)+L('M300 140L330 620','#8a5a30',8)+P('M308 620h50l12 50h-70Z','#c9a95a',`stroke="${INK}" stroke-width="3"`),
secretaria:()=>parede('#3a3340','#33261c',520)+quadroP(240,180,120,110,'#4a2c18')+[...Array(8)].map((_,i)=>C(262+(i%4)*26,205+((i/4)|0)*44,4,'#c79a4b')+L(`M${262+(i%4)*26} ${208+((i/4)|0)*44}v18`,'#cfd3d6',3)).join('')+quadroP(40,190,130,120,'#e7d9b6')+TX(105,222,15,'JANTAR','elite','#2a2119','middle')+[0,1,2,3].map(i=>R(60,238+i*16,90,4,'#8b7f68')).join('')+mesaG(60,470,270,110)+G(150,455,1,R(-46,-18,92,34,'#e7d9b6',`stroke="${INK}" stroke-width="2"`)+L('M0 -18v34','#8b7f68',2))+R(250,500,80,40,'#4a2c18',`stroke="${INK}" stroke-width="3"`)+C(290,520,5,'#c79a4b')+abajur(90,452)});
const fundoC=()=>R(0,0,W0,H0,'#0e1116');
Object.assign(CEN,{
salaoc:()=>fundoC()+persiana(0,90,W0,500,12,'#eaa73c',.1,-14)+C(195,330,230,'url(#amb)')+vitrine(195,330,1.25,false)+sil(CASO4.pessoas.lucio.fig,70,660,.6,'brightness(.2)')+sil(CASO4.pessoas.marta.fig,330,660,.6,'brightness(.2)')+VIN,
vaziac:()=>fundoC()+xadrez(520)+luzTeto(195)+P('M165 93L30 600H360L225 93Z','url(#cone)','opacity=".5"')+vitrine(195,360,1.5,false)+VIN,
chavec:()=>madeira(W0,H0)+C(195,330,260,'url(#amb)')+G(195,330,1,C(-70,0,44,'none','stroke="#c79a4b" stroke-width="18"')+R(-28,-9,160,18,'#c79a4b',`stroke="${INK}" stroke-width="2"`)+R(96,9,14,34,'#c79a4b')+R(118,9,14,24,'#c79a4b'),-20)+VIN,
trofeuc:()=>fundoC()+C(195,330,230,'url(#amb)')+vitrine(195,330,1.25,true)+VIN});
const rec=()=>R(0,0,280,200,'#e7d9b6')+TX(140,40,22,'CRÉDITO FÁCIL','elite','#2a2119','middle')+L('M20 56H260','#8b7f68',2)+TX(24,90,18,'Devedor: Lúcio Prado','elite')+TX(24,122,16,'Juros altos','elite')+TX(24,152,18,'Vence: AMANHÃ','elite','#a3222f')+L('M150 180q20 -20 34 -4t40 -10','#27344f',3);
Object.assign(CAPA,{
registro:['#2f3a4a',_fol(80,54,90,76,'#e7d9b6',-4,TX(0,-8,13,'CHAVE','elite',_t,'middle')+TX(0,18,18,'L.P.','elite',_v,'middle'))],
recibo:['#3a2a2a',_fol(80,54,100,74,'#e7d9b6',5,TX(0,-6,13,'CRÉDITO','elite',_t,'middle')+TX(0,18,13,'amanhã','elite',_v,'middle'))],
lembranca:['#33262d',_fol(80,54,80,78,'#fdfaf0',-3,TX(0,10,30,'20h10','cav','#27344f','middle'))]});

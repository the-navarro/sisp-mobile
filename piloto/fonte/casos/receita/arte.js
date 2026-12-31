/* desenhos só deste caso; os comuns estão em fonte/base-arte.js */
const mancha=(x,y,k=1,c='#a3222f',o=.8)=>G(x,y,k,P('M-16 -14c14 -12 34 -2 28 10c12 8 -4 20 -16 13c-16 8 -26 -13 -12 -23Z',c,`opacity="${o}"`)+C(20,14,3.5,c,`opacity="${o}"`)+C(-20,12,2.5,c,`opacity="${o}"`));
/* página do molho, 244 x 304, com a origem no centro. A cópia tem as mesmas linhas, em cinza. */
const pagina=(t='#5a2a1a',l='#8b7f68',m='#a3222f')=>TX(-100,-116,24,'Molho da casa','cav',t,'start',700)+L('M-100 -104H70',l,1.5)+[88,62,104,76].map((w,i)=>C(-96,-79+i*22,2.5,l)+L(`M-86 ${-78+i*22}q${w/2} -5 ${w} 0`,l,2.2)).join('')+[...Array(6)].map((_,i)=>L(`M-100 ${24+i*20}q90 -7 ${[196,180,190,130,120,90][i]} 0`,l,2.2)).join('')+mancha(72,112,1.25,m);
const folhaCopia=()=>R(-119,-149,244,304,'#000','opacity=".3"')+`<g opacity=".93">${R(-122,-152,244,304,'#17191c',K3(2))}${P('M-108 -152H122V140L-112 134Z','#dcdcd8')}${pagina('#3a3a3c','#8a8a8c','#4a4a4e')}</g>`+['M-122 -60L-40 -20L30 -70L122 -30','M-60 152L-20 60L60 90L122 40','M-40 -20L-20 60','M30 -70L60 -152'].map(d=>L(d,'#000',2,'opacity=".18"')+L(d,'#fff',1.4,'opacity=".5" transform="translate(1.5 2)"')).join('');
/* caderno aberto no balcão */
const livro=()=>sombra(0,44,150,13)+P('M-140 -34L0 -20L140 -34L156 40L0 52L-156 40Z','#8f1f2b',K3(4))+P('M-130 -40C-90 -56 -36 -46 0 -26V42C-40 24 -100 22 -144 32Z','#efe4cb',K3(3))+P('M130 -40C90 -56 36 -46 0 -26V42C40 24 100 22 144 32Z','#d6c8a6',K3(3))+TX(-70,-24,16,'Molho da casa','cav','#5a2a1a','middle',700)+[0,1,2,3].map(i=>L(`M${-122-i*4} ${-10+i*10}q50 -10 100 2`,'#8b7f68',1.8)).join('')+[0,1,2,3,4].map(i=>L(`M20 ${-18+i*10}q50 -14 ${98+i*3} -8`,'#7d6f55',1.8)).join('')+mancha(-38,18,.55);
const panela=(x,y,k)=>G(x,y,k,sombra(0,4,60)+P('M-50 -52H50L44 0H-44Z','#8a4a32',K3(3.5))+P('M14 -52H50L44 0H10Z','#000','opacity=".3"')+R(-58,-62,116,12,'#a65f42',K3(3)+' rx="5"')+L('M-60 -40H-76V-28H-56M60 -40H76V-28H56',INK,8)+L('M-60 -40H-76V-28H-56M60 -40H76V-28H56','#6b3a26',4));
const vapor=(x,y)=>[0,1,2].map(i=>L(`M${x-20+i*20} ${y}q${i%2?9:-9} -26 0 -50t0 -44`,'#dfe6e0',5,'opacity=".17"')).join('');
const azulejo=(h,a='#2a4143',b='#294042',f='#24383a')=>R(0,0,390,h,f)+[...Array(Math.ceil(h/62))].map((_,j)=>[...Array(6)].map((_,i)=>R(i*66+2,j*62+2,62,58,(i+j)%2?a:b)).join('')).join('');
const quadroChaves=(x,y,falta=-1)=>caixa(x,y,130,104,'url(#mad)')+[...Array(6)].map((_,i)=>C(x+24+(i%3)*41,y+26+(i>2?44:0),3.5,'#b8913f')+(i===falta?'':chave(x+24+(i%3)*41,y+34+(i>2?44:0),.62))).join('');
const avental=(x,y,k=1,c='#5a1f2a')=>G(x,y,k,C(0,-6,5,'url(#ouro)',K3(1.5))+L('M-15 8Q0 -14 15 8','#efe8d8',3)+P('M-17 6H17L20 52Q36 58 38 72L42 156Q0 168 -42 156L-38 72Q-36 58 -20 52Z',c,K3(3))+P('M4 6H17L20 52Q36 58 38 72L42 156Q24 162 8 162Z','#000','opacity=".25"')+R(-20,86,40,30,'none','stroke="#2b0d13" stroke-width="2.5"')+L('M-36 70H36','#2b0d13',2.5));
const gavetaG=(ab=0)=>caixa(-84,-32,168,64,'url(#mad)')+R(-74,-22,148,44,'none','stroke="#1f1009" stroke-width="3"')+R(-24,4,48,9,'url(#ouro)',K3(2)+' rx="4"')+C(0,-12,8,'url(#ouro)',K3(2))+C(0,-14,2.4,INK)+P('M-1.6 -13H1.6L2.8 -6H-2.8Z',INK);
const lixeira=(x,y,k=1)=>G(x,y,k,sombra(0,2,36)+P('M-32 -80H32L25 0H-25Z','#59666c',K3())+P('M8 -80H32L25 0H6Z','#000','opacity=".28"')+[-16,0,16].map(a=>L(`M${a} -70L${a*.8} -8`,'#3a464b',2.5)).join('')+`<ellipse cx="0" cy="-80" rx="32" ry="8" fill="#22292d" ${K3()}/>`+P('M-20 -80L-16 -98L-2 -92L8 -102L20 -90L22 -79Z','#dcdcd8',K3(2))+L('M-10 -92L0 -84L10 -94','#8a8a8c',1.6));
/* sorriso que não combina com o coração */
Object.assign(EXPR,{sorri:{sob:EXPR.aliviado.sob,boca:'sorriso'},sorrisuor:{sob:EXPR.nervoso.sob,boca:'sorriso',suor:1}});
/* rua vista da porta da copiadora: o restaurante fica do outro lado, e quem vem para cá cresce na tela.
   Tudo em cinza, só o avental tem cor, e o rosto sai em quadrados. q=[ida|volta, 0 na porta do restaurante a 1 na copiadora] */
const caminhonete=x=>G(x,226,.86,sombra(0,2,62,7)+P('M-60 -14V-40H4V-62H34L50 -40H60V-14Z','#7f888d',K3(3))+R(10,-56,22,16,'#2c3236',K3(2))+[0,1,2,3].map(i=>C(-48+i*14,-44,8,i%2?'#8f989c':'#6d767a',K3(2))).join('')+[-36,34].map(a=>C(a,-10,12,'#1c2023',K3(3))+C(a,-10,5,'#9aa3a8')).join(''));
const VULTO={g:'m',pele:7,cab:'preto',pent:'curto',corpo:'magro',roupa:'avental',cor:'vinho',calca:'preto'};
const passante=(d,f,t)=>{const x=92+f*206,y=206+f*88,k=.245+f*.165,c=k*100;return sombra(x,y-1,k*80,k*17,.6)+`<g style="filter:saturate(.8) brightness(.7)">${sil(VULTO,x,y-Math.abs(Math.sin(f*34))*3,k,'none')}</g>`+[...Array(20)].map((_,i)=>R(x+(-.5+(i%5)*.2)*c,y-541*k+(.02+(i/5|0)*.255)*c,c*.21,c*.265,['#5d6468','#7a8286','#4b5256','#8b9398'][(i*7+(t*6|0))%4])).join('')+G(x+(d==='ida'?1:-1)*k*62,y-k*245,k*3.1,R(-10,-7,22,15,'#e9ddc0',K3(2)),d==='ida'?8:-8)};
const rua=(t,q)=>`<g style="filter:grayscale(1) contrast(1.05)">${R(0,0,390,300,'#8b949a')}${R(196,30,130,160,'#7d868b',K3(2.5))}${[0,1,2,3].map(i=>R(212+(i%2)*54,50+(i>1?62:0),34,40,'#3b4348',K3(2))).join('')}${R(18,24,178,170,'#5b6268',K3(3))}${R(18,44,178,26,'#343b40',K3(2.5))}${TX(107,62,15,'SABOR DA VOVÓ','elite','#e8ecee','middle')}${R(118,86,62,68,'#2c3236',K3(3))}${L('M149 86V154',INK,2.5)}${R(66,86,50,110,'#1b1f22',K3(3))}${[...Array(6)].map((_,i)=>P(`M${20+i*29} 70H${49+i*29}L${51+i*29} 84H${20+i*29}Z`,i%2?'#c4cbcf':'#6d767a',K3(1.5))).join('')}${R(0,194,390,14,'#9aa3a8',K3(2))}${R(0,208,390,66,'#454c51')}${[0,1,2,3].map(i=>R(i*110-10,238,56,4,'#c4cbcf')).join('')}${R(0,274,390,26,'#8f989d',K3(2))}${t<922.4?caminhonete(268+Math.max(0,t-921.5)*200):''}</g>`
 +(q?passante(q[0],q[1],t):'')
 +`<g style="filter:grayscale(1)">${P('M338 0H390V300H350Z','#23282c',K3(4))}${P('M300 0H390V34H308Z','#e2e6e8',K3(3))}${TX(350,23,13,'COPIADORA','elite','#22282c','middle')}</g>`
 +[...Array(50)].map((_,i)=>L(`M0 ${i*6}H390`,'#000',1,'opacity=".13"')).join('')+R(0,0,390,300,'url(#vin)','opacity=".45"')+R(6,6,118,18,'#0008','rx="3"')+TX(12,20,13,'CAM 02 · RUA','elite','#fff')+C(115,15,4,'#e2474f')+R(6,276,74,18,'#0008','rx="3"')+TX(12,290,13,PZ.camera.hora(t)+':'+String((t%1)*60|0).padStart(2,'0'),'elite','#fff');

Object.assign(OBJ,{
caderno:()=>G(140,108,.84,livro()),
gaveta:()=>G(140,104,1.45,gavetaG()),
copia:()=>`<svg x="50" y="4" width="180" height="200" viewBox="-160 -180 320 360">${G(0,0,1,folhaCopia(),-8)}</svg>`,
camera:()=>`<svg x="0" y="0" width="280" height="208" viewBox="0 0 390 290" preserveAspectRatio="xMidYMid slice">${rua(921.7,['ida',.72])}</svg>`});

const balcao=(y,c='url(#mad)')=>R(0,y,390,26,c,K3(3.5))+L(`M3 ${y+4}H387`,'#a9754b',2,'opacity=".5"');
Object.assign(LUG,{
salao:()=>papelParede('#3a2422','#472c28',420)+rodape(560)+R(0,420,390,140,'#2b1a18')+taboas(573)
 +caixa(26,120,132,110,'url(#mad)')+R(36,130,112,90,'#20261f',K3(2))+TX(92,152,14,'HOJE','elite','#e3d5b4','middle')+['Massa da casa','Molho da Nair','Café'].map((a,i)=>TX(92,174+i*17,12,a,'cav','#e3d5b4','middle')).join('')
 +tabua(216,196,150,12)+frasco(226,138,28,56,'#7a2c33')+frasco(264,146,32,48,'#a8843a')+frasco(308,132,28,62,'#35564c')
 +L('M200 0V64','#0b0d10',5)+P('M160 104L182 64H218L240 104Z','#7a2c33',K3())+`<ellipse cx="200" cy="105" rx="40" ry="7" fill="#ffe9b0"/>`+P('M162 106L70 420H330L238 106Z','url(#cone)','opacity=".45"')
 +balcao(420)+R(0,446,390,96,'#4a2c1a',K3(3))+[0,1,2,3].map(i=>R(10+i*96,458,82,72,'none','stroke="#1f1009" stroke-width="3"')).join('')+C(200,390,130,'url(#amb)')+G(200,392,.62,livro())+taca(340,410,.9)
 +sombra(80,664,92,12)+P('M66 590H94L100 660H60Z','#2c180d',K3())+`<ellipse cx="80" cy="580" rx="86" ry="20" fill="#a3222f" ${K3(3)}/>`+P('M-6 580Q0 626 14 616Q30 634 46 618Q64 636 80 620Q98 636 114 618Q130 634 146 616Q160 626 166 580Q140 600 80 600Q20 600 -6 580Z','#7f1a26',K3(3))+G(80,568,1,R(-13,-22,26,20,'#efe4cb',K3(2))+TX(0,-6,15,'4','lime','#5a2a1a','middle',700))+lixeira(322,644,1),
cozinha:()=>azulejo(470)+rodape(690)+ladrilho(703)
 +quadroChaves(30,120)+R(238,84,130,326,'#1f2b2c',K3(4))+R(248,94,110,306,'#4a3324',K3(3))+R(262,108,82,70,'#9fc0cc',K3(3))+L('M303 108V178M262 143H344',INK,3)+[272,303,334].map(x=>avental(x,206,.62)).join('')
 +L('M150 0V30','#0b0d10',5)+P('M112 66L134 30H166L188 66Z','#2f5a55',K3())+`<ellipse cx="150" cy="67" rx="37" ry="6" fill="#ffe9b0"/>`+P('M114 68L10 440H290L186 68Z','url(#cone)','opacity=".4"')
 +tabua(26,346,140,12)+frasco(38,290,26,54,'#7a2c33')+frasco(74,298,30,46,'#a8843a')+frasco(116,284,26,60,'#35564c')
 +balcao(440)+R(0,466,390,224,'#3a2417',K3(3))+G(112,512,1,gavetaG())+[0,1].map(i=>R(24+i*92,560,82,112,'none','stroke="#1f1009" stroke-width="4"')+C(96+i*32,616,5,'url(#ouro)',K3(1.5))).join('')
 +R(216,452,160,238,'#8a9296',K3(4))+R(230,512,132,120,'#15191c',K3(3))+R(242,524,108,90,'#2a1a12')+C(296,570,46,'url(#amb)')+[0,1,2,3].map(i=>C(240+i*36,484,9,'#22272b',K3(2))).join('')+vapor(262,350)+panela(262,440,.86)
 +G(66,440,1,R(-46,-10,92,10,'#8a6b48',K3(2.5))+P('M-24 -10C-30 -30 -8 -36 0 -26C10 -36 30 -28 24 -10Z','#a3222f',K3(2.5))+L('M0 -26q2 -8 8 -10','#33603f',3)),
copiadora:()=>R(0,0,390,640,'#2b3440')+[...Array(8)].map((_,i)=>L(`M0 ${40+i*62}H390`,'#323d4b',2)).join('')+rodape(640)+ladrilho(653)
 +[60,200].map(x=>R(x,20,110,12,'#e9f1f3',K3(2.5))).join('')+P('M60 32L-20 640H300L170 32Z','url(#cone)','opacity=".2"')
 +TX(196,84,25,'COPIADORA EXPRESSA','lime','#e3d5b4','middle')
 +sombra(90,322,70,8)+caixa(22,150,134,164,'url(#mad)')+R(32,160,114,144,'#8a6b48',K3(2))+papel(86,230,60,76,-4,TX(0,-20,10,'CANTINA','elite','#8f1f2b','middle')+TX(0,-8,10,'SILVEIRA','elite','#8f1f2b','middle')+mancha(2,16,.5,'#a3222f',.9))+papel(50,190,32,38,6,_lin(-10,-10,20,4))+papel(126,194,30,40,-7,_lin(-9,-12,18,4))+papel(54,280,34,30,-3,_lin(-11,-8,22,3))+papel(124,276,32,36,5,_lin(-10,-10,20,4))
 +G(310,140,1,R(-6,-46,12,30,'#3a464b',K3(2.5))+P('M-40 -20L22 -28L28 6L-34 16Z','#aab4b8',K3(3.5))+P('M22 -24L38 -26L42 4L28 6Z','#1c2023',K3(2.5))+C(-24,-4,4,'#ff4a3d')+L('M-30 8L20 0','#7d878b',2))
 +R(196,220,170,150,'#17222c',K3(5))+R(206,230,150,130,'#4b5a66')+R(206,316,150,44,'#2c353c')+R(222,256,56,60,'#39454e',K3(2))+R(290,262,28,54,'#1b2126',K3(2))+L('M281 230V360',INK,4)+TX(251,250,9,'SABOR DA VOVÓ','elite','#dfe4e6','middle')
 +balcao(448)+R(0,474,196,166,'#3a2a20',K3(3))+[0,1].map(i=>R(12+i*92,488,80,138,'none','stroke="#1f1009" stroke-width="3"')).join('')
 +sombra(112,446,60,7)+R(66,400,92,46,'#565f66',K3(3)+' rx="4"')+P('M74 400L82 372H142L150 400Z','#6d777e',K3(3))+R(90,378,44,14,'#9fd0a8',K3(1.5))+[...Array(8)].map((_,i)=>R(80+(i%4)*17,408+(i>3?14:0),11,9,'#d9ccac','rx="2"')).join('')+G(34,446,1,R(-14,-6,28,6,'#2a2d31',K3(2))+L('M0 -6V-48','#8a8f93',3)+papel(0,-26,24,24,6,_lin(-8,-6,16,3)))
 +sombra(284,644,98,12)+R(200,466,170,174,'#aeb6ba',K3(4))+R(310,470,58,168,'#000','opacity=".2"')+R(214,508,120,30,'#59646b',K3(2.5))+R(214,550,120,30,'#59646b',K3(2.5))+R(214,592,120,30,'#59646b',K3(2.5))+R(192,434,186,34,'#c5ccd0',K3(4)+' rx="5"')+P('M196 434L210 404H360L374 434Z','#7f888d',K3(3.5))+R(332,444,34,14,'#17191c',K3(1.5))+C(340,451,2.5,'#3fd0c0')+R(210,450,90,7,'#9ff0e4','opacity=".85"')});

const NAIR={g:'f',altura:'baixa',pele:0,cab:'branco',pent:'coque',oculos:'redondo',roupa:'xale',cor:'mostarda',calca:'marrom',idade:'idoso'};
const cozinhaC=(falta=-1)=>azulejo(560)+quadroChaves(30,120,falta)+tabua(210,212,160,12)+frasco(222,152,30,58,'#7a2c33')+frasco(262,160,34,50,'#a8843a')+frasco(306,146,28,64,'#35564c')+L('M195 0V40','#0b0d10',5)+P('M150 78L172 40H218L240 78Z','#7a2c33',K3())+`<ellipse cx="195" cy="79" rx="44" ry="8" fill="#ffe9b0"/>`;
Object.assign(CEN,{
capar:()=>cozinhaC(4)+R(0,430,390,30,'url(#mad)',K3(4))+R(0,460,390,300,'#3a2417')+C(195,370,240,'url(#amb)')+vapor(306,350)+panela(306,430,.95)+G(150,398,.98,livro())+P('M152 80L20 460H370L238 80Z','url(#cone)','opacity=".4"')+VIN});

Object.assign(CAPA,{
almoco:['#24383a',_fol(80,54,92,80,'#e3d5b4',-4,TX(0,-18,12,'LANCHONETE','elite',_t,'middle')+TX(0,10,22,'15h40','elite',_v,'middle')+_lin(-34,20,68,2))],
ficha:['#24383a',_fol(80,54,96,78,'#e3d5b4',2,TX(0,-18,12,'REGISTRO','elite',_t,'middle')+TX(0,4,15,'SILVEIRA','elite',_v,'middle')+_lin(-36,16,72,2))],
caderneta:['#2c3a26',R(40,12,82,86,'#33502f','rx="5"')+R(49,18,68,74,_pp)+TX(83,42,17,'15h10','elite',_t,'middle')+TX(83,66,17,'15h30','elite',_v,'middle')+_lin(58,74,50,2)],
recibo:['#2b3440',_fol(80,54,92,80,'#fdfaf0',4,TX(0,-18,12,'COPIADORA','elite',_t,'middle')+TX(0,10,22,'15h22','elite',_v,'middle')+TX(0,29,12,'5 cópias','elite',_t,'middle'))],
panfleto:['#4a1420',_fol(80,54,84,88,'#f1e8d2',-3,TX(0,-22,14,'CANTINA','lime',_v,'middle',700)+TX(0,-7,14,'SILVEIRA','lime',_v,'middle',700)+mancha(2,18,.8,'#a3222f',.9))]});

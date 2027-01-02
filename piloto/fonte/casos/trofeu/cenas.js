/* fachada do Clube de Xadrez Alvorada: casarão antigo, com torres de pedra na escada e piso de tabuleiro */
const cavaloP=(c,t='')=>P('M-17 25H18C19 10 14 2 16 -8C17 -21 8 -28 -1 -29L-3 -37L-9 -28C-17 -24 -21 -15 -26 -6C-28 0 -23 5 -17 3L-8 -2C-6 3 -15 10 -17 25Z',c,t)+C(-10,-15,2.2,'#1b1512');
const clubeF=()=>{
 const LUZ='#f2c766',LUZ2='#d9a24a',PAR='#6a5160',PED='#a08d80',PEDE='#7d6c66',SOM='#1a1118';
 /* janela em arco: luz, cortinas, vultos do jantar e sacada */
 const jan=(x,y,w,h,o={})=>{const r=w/2,arco=(m=0)=>`M${x-r-m} ${y+h+m}V${y+r}A${r+m} ${r+m} 0 0 1 ${x+r+m} ${y+r}V${y+h+m}Z`;
  return P(arco(8),PED,K3(3))+P(arco(),o.c||LUZ,K3(3))
   +(o.v||[]).map(([a,k,cor])=>G(x+a,y+h,k,P('M-15 0C-15 -18 -9 -24 0 -24C9 -24 15 -18 15 0Z',cor||'#5b3a22')+C(0,-33,9,cor||'#5b3a22'))).join('')
   +P(`M${x-r} ${y+h}V${y+r}A${r} ${r} 0 0 1 ${x-r*.25} ${y+1}C${x-r*.35} ${y+h*.45} ${x-r*.6} ${y+h*.6} ${x-r*.62} ${y+h}Z`,'#7c2434')+P(`M${x+r} ${y+h}V${y+r}A${r} ${r} 0 0 0 ${x+r*.25} ${y+1}C${x+r*.35} ${y+h*.45} ${x+r*.6} ${y+h*.6} ${x+r*.62} ${y+h}Z`,'#611a29')
   +L(`M${x} ${y}V${y+h}M${x-r} ${y+r+6}H${x+r}`,INK,2.5)+P(arco(),'none',K3(3))+P(`M${x-7} ${y-10}H${x+7}L${x+4} ${y+5}H${x-4}Z`,'#b9a593',K3(2))
   +(o.s?R(x-r-14,y+h+2,w+28,7,PED,K3(2.5))+[...Array(8)].map((_,i)=>L(`M${x-r-9+i*(w+18)/7} ${y+h-22}v24`,'#0d1013',2.5)).join('')+L(`M${x-r-12} ${y+h-22}H${x+r+12}`,'#0d1013',4):R(x-r-11,y+h+4,w+22,7,PED,K3(2.5)))};
 /* torre de xadrez em pedra, sobre o pedestal */
 const torre=x=>G(x,592,1,sombra(0,2,34,6,.6)+R(-25,-32,50,34,PEDE,K3(3))+R(-29,-38,58,9,PED,K3(3))+P('M-20 -38L-14 -50L-11 -84H11L14 -50L20 -38Z','#cdbda6',K3(3))+P('M2 -38L3 -84H11L14 -50L20 -38Z','#8a7a6c')+P('M-17 -84V-106H-9V-99H-4V-106H4V-99H9V-106H17V-84Z','#cdbda6',K3(3))+P('M4 -84V-99H9V-106H17V-84Z','#8a7a6c'));
 const coluna=x=>R(x-8,458,16,112,'#b9a593',K3(2.5))+R(x+1,459,6,110,'#8a7a6c')+R(x-11,450,22,10,'#cdbda6',K3(2.5))+R(x-11,564,22,10,'#cdbda6',K3(2.5));
 const lanterna=x=>C(x,472,46,'url(#amb)')+L(`M${x} 452v8`,INK,4)+P(`M${x-7} 460H${x+7}L${x+5} 484H${x-5}Z`,'#ffe7a8',K3(2.5))+P(`M${x-10} 461L${x} 450L${x+10} 461Z`,'#15191c',K3(2));
 const arvore=(x,y,k)=>G(x,y,k,L('M0 0V-110M0 -60L-22 -92M0 -74L20 -104','#070b0d',9)+[[-30,-118,34],[24,-128,38],[-6,-156,36],[-44,-90,24],[44,-94,26]].map(([a,b,r])=>C(a,b,r,'#0e1c1d')).join('')+[[-34,-128,18],[14,-140,20],[-12,-168,16]].map(([a,b,r])=>C(a,b,r,'#173030')).join(''));
 const nuvem=(x,y,k,o)=>G(x,y,k,P('M-90 12C-112 8 -104 -16 -78 -14C-74 -34 -40 -38 -28 -22C-12 -44 30 -40 36 -18C58 -30 92 -12 78 8C74 14 -74 16 -90 12Z','#22343c',`opacity="${o}"`));
 /* calçada em tabuleiro, em perspectiva até a escada */
 let piso='';const ys=[616,628,643,662,687,719,764],bx=(y,i)=>195+(i-3)*(18+(y-616)*.3);for(let r=0;r<6;r++)for(let i=0;i<6;i++)piso+=P(`M${bx(ys[r],i)} ${ys[r]}H${bx(ys[r],i+1)}L${bx(ys[r+1],i+1)} ${ys[r+1]}H${bx(ys[r+1],i)}Z`,(r+i)%2?'#b6a47f':'#2a2a2f');
 return noite()+C(318,92,130,'url(#lua)')+C(318,92,25,'#dfe6e0')+nuvem(296,112,.9,.85)+nuvem(70,70,1,.6)+predios(390,590,21,'#0d1a20',190,330,1)+arvore(14,596,1.25)+arvore(380,596,1.2)
  /* corpo da casa */
  +R(46,246,298,346,PAR,K3(4))+P('M250 246H344V592H270Z',SOM,'opacity=".26"')+R(46,246,298,16,SOM,'opacity=".4"')
  +[46,324].map(x=>[...Array(11)].map((_,i)=>R(x,268+i*29,i%2?20:14,24,i%2?PED:PEDE,K3(1.5)).replace('<rect',x>46&&!(i%2)?'<rect transform="translate(6 0)"':'<rect')).join('')).join('')
  /* cornija, balaustrada e frontão com o cavalo */
  +R(36,232,318,15,PED,K3(3))+[...Array(19)].map((_,i)=>R(47+i*16,247,8,6,PEDE,K3(1.5))).join('')
  +[52,338].map(x=>R(x-9,196,18,36,PED,K3(3))+C(x,188,9,'#cdbda6',K3(3))).join('')+[...Array(19)].map((_,i)=>{const x=70+i*14;return x>116&&x<274?'':R(x-3.5,208,7,24,'#b9a593',K3(1.5))}).join('')+R(60,202,62,7,PED,K3(2.5))+R(268,202,62,7,PED,K3(2.5))
  +P('M112 232V206L195 142L278 206V232Z','#77606c',K3(4))+P('M195 142L278 206V232H228Z',SOM,'opacity=".28"')+P('M100 210L195 134L290 210L282 218L195 149L108 218Z',PED,K3(3))
  +C(195,192,33,'url(#ouro)',K3(3))+C(195,192,27,'#1d2b2a',K3(2))+G(197,196,.68,cavaloP('#f1e2bd'))
  +L('M195 134V84','#0b0f12',4)+C(195,82,4,'url(#ouro)',K3(1.5))+P('M197 88C212 82 222 96 240 88V112C222 120 212 106 197 112Z','#8c2738',K3(2.5))
  /* andar de cima */
  +jan(98,284,46,84,{s:1,c:LUZ2,v:[[6,.8]]})+jan(195,278,56,90,{s:1,v:[[-10,.9],[13,.82,'#6b4528']]})+jan(292,284,46,84,{s:1,c:LUZ2})
  /* faixa e letreiro */
  +R(42,390,306,11,PED,K3(3))+R(72,408,246,33,'#12211f',K3(3.5))+R(77,413,236,23,'none','stroke="#c9a24f" stroke-width="1.5"')+TX(195,430,15.5,'CLUBE DE XADREZ ALVORADA','lime','#f0c766','middle')
  /* térreo */
  +jan(92,464,44,74,{v:[[-4,.85]]})+jan(298,464,44,74,{c:LUZ2,v:[[7,.8]]})
  +P('M152 574V486A43 43 0 0 1 238 486V574Z','#3b2014',K3(3))+P('M160 574V488A35 35 0 0 1 230 488V574Z','#f6d684',K3(3))+P('M160 488A35 35 0 0 1 230 488Z','#e0a94e',K3(2.5))+L('M195 453V488M195 488L170 463M195 488L220 463',INK,2.5)
  +C(195,506,4,'#c48d3c')+L('M195 489v14','#8a5f2a',2)+P('M160 490L176 500V568L160 574Z','url(#mad)',K3(2.5))+P('M230 490L214 500V568L230 574Z','url(#mad)',K3(2.5))+C(173,536,2.5,'url(#ouro)')+C(217,536,2.5,'url(#ouro)')
  +coluna(143)+coluna(247)+R(126,442,138,9,'#cdbda6',K3(2.5))+lanterna(121)+lanterna(269)
  /* jardim, escada e chão molhado */
  +[56,80,310,334].map((x,i)=>C(x,584,i%3?17:20,'#17352c',K3(2.5))+C(x-5,577,7,'#245043')).join('')
  +R(0,592,390,168,'#10171b')+R(0,592,390,10,'#39444a',K3(2))+piso
  +R(140,574,110,9,'#d8c8b0',K3(2.5))+R(131,583,128,10,'#b9a793',K3(2.5))+R(122,593,146,11,'#9a897a',K3(2.5))+R(113,604,164,12,'#7d6e64',K3(2.5))
  +torre(88)+torre(302)
  +P('M166 574H224L300 760H90Z','#ffd680','opacity=".2"')+[[70,668,46],[330,690,40],[300,640,24],[40,724,34]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.16}" fill="#33505c" opacity=".75"/><ellipse cx="${x-r*.15}" cy="${y-1}" rx="${r*.5}" ry="${r*.06}" fill="#e9bd66" opacity=".6"/>`).join('')
  +poste(8,606,252,.55)+`<g transform="translate(390 0) scale(-1 1)">${poste(8,606,252,.55)}</g>`
  +chuva(390,760,90,5,.34,604)+VIN};
/* cenas narradas do caso; as peças comuns estão em fonte/base-cenas.js */
const tabuleiro=(x,y,k)=>G(x,y,k,P('M-52 -14H52L66 22H-66Z','url(#mad)',K3(2.5))+[...Array(4)].map((_,r)=>[...Array(8)].map((_,i)=>(r+i)%2?P(`M${-46+i*11.5-r*1.5*(3.5-i)/3} ${-11+r*7.5}h11.5l1 7.5h-13Z`,'#d9ccac'):'').join('')).join('')+[[-30,-10],[-6,4],[22,-6],[36,8]].map(([a,b],i)=>G(a,b,1,P('M-7 0H7L4 -5C7 -12 3 -16 2 -18C6 -20 5 -28 0 -28C-5 -28 -6 -20 -2 -18C-3 -16 -7 -12 -4 -5Z',i%2?'#e3d5b4':'#22262e',K3(1.5)))).join(''));
const oculos=(x,y,k)=>G(x,y,k,sombra(0,16,70,8)+[-34,34].map(a=>R(a-28,-18,56,36,'#bfe0e6',K3(5)+' rx="10" fill-opacity=".18"')+L(`M${a-18} -8l14 -6`,'#fff',3,'opacity=".5"')).join('')+L('M-6 -6Q0 -12 6 -6',INK,5)+L('M-62 -8L-86 14M62 -8L86 14',INK,5));
Object.assign(CEN,{
tesoureirot:()=>CEN.tesoureiro('tenso'),
clube:()=>clubeF(),
jantar:()=>salaNoite()+foco()+[70,195,320].map((x,i)=>quadroP(x-36,190+(i===1?-20:0),72,88,'#22262e')+TX(x,246+(i===1?-20:0),38,['♜','♛','♝'][i],'Georgia','#d9b365','middle')).join('')+P('M6 470H384L420 560H-30Z','#d9ccac',K3(3))+P('M-30 560H420V640H-30Z','#b9ab90',K3(3))+[40,110,180,250,320].map(x=>L(`M${x} 564q10 36 0 74`,'#8f8268',2.5)).join('')+vela(70,488)+vela(322,488)+tabuleiro(195,506,1.15)+taca(96,538)+taca(130,500,.8)+taca(288,536)+taca(262,498,.8)+VIN,
alarme:()=>salaNoite()+persiana(0,90,390,440,12,'#eaa73c',.08,-14)+vitrine(195,430,.82,false)+gente('lucio',82,690,.72,undefined,'surpreso')+gente('marta',308,690,.72,undefined,'surpreso')+VIN,
tesoureiro:expr=>escuro('#242c42')+persiana(0,60,390,620,14,'#ffd996',.1,-14)+foco(195,620)+gente('lucio',195,1070,1.75,'none',typeof expr==='string'?expr:undefined)+VIN,
zeladora:()=>escuro('#33262d')+persiana(0,60,390,620,14,'#ffd996',.1,14)+foco(195,620)+gente('marta',195,1070,1.75,'none')+VIN,
lacrada:()=>madeira(W0,H0)+C(195,330,260,'url(#amb)')+G(195,360,2.3,fechaduraG())+G(244,440,.82,C(0,0,66,'#bfe0e6',K3(9)+' fill-opacity=".14"')+C(0,0,66,'none','stroke="url(#ouro)" stroke-width="6"')+L('M48 48L112 112',INK,24)+L('M48 48L112 112','#7b4c2a',16)+L('M-40 -30A52 52 0 0 1 -6 -52','#fff',6,'opacity=".6"'))+VIN,
delegacia:()=>papelParede('#1f2830','#25303a',500)+C(76,420,200,'url(#amb)')
 +R(28,84,168,232,'#101a26',K3(5))+R(38,94,148,212,'#16303c')+predios(0,0,1,'#000',0,0)+`<svg x="38" y="94" width="148" height="212" viewBox="0 0 148 212">${R(0,0,148,212,'#14262f')+C(112,42,46,'url(#lua)')+predios(148,212,7,'#0c161b',60,130,1)+[...Array(24)].map((_,i)=>L(`M${(i*43)%150} ${(i*61)%200}l-6 22`,'#9fc0cc',1.5,'opacity=".5"')).join('')}</svg>`+L('M112 94V306M38 200H186',INK,5)+R(18,314,188,12,'url(#mad)',K3(3))
 +R(226,92,142,210,'#8a6238',K3(5))+R(234,100,126,194,'#a9794a')+L('M262 134L326 158L270 222L330 256','#a3222f',2.5)+papel(262,140,44,52,-5,_lin(-15,-14,30,4,'#8b7f68',7))+papel(326,164,50,42,6,G(0,6,.5,cavaloP('#22262e')))+papel(270,228,52,46,3,R(-20,-17,40,30,'#33424a')+G(0,12,.2,trofeu()))+papel(330,258,44,44,-7,TX(0,9,26,'?','elite','#a3222f','middle',700))+[[262,120],[326,148],[270,210],[330,241]].map(([x,y])=>C(x,y,4.5,'#a3222f',K3(1.5))).join('')
 +R(0,500,390,260,'url(#mad)',K3(4))+R(0,500,390,12,'#7b4c2a')+[560,640,710].map(y=>L(`M0 ${y}C120 ${y-10} 260 ${y+12} 390 ${y-2}`,'#2c180d',2,'opacity=".7"')).join('')+abajur(66,530,1.7)
 +G(286,560,.86,sombra(0,62,104,12)+P('M-74 -22H74L96 56Q98 66 84 66H-84Q-98 66 -96 56Z','#1d262b',K3(4))+P('M0 -22H74L96 56Q98 66 84 66H0Z','#11181c')+C(0,22,35,'#c79a4b',K3(3.5))+C(0,22,27,'#1a2226')+[...Array(10)].map((_,i)=>{const a=(-60+i*30)*Math.PI/180;return C(19*Math.cos(a),22+19*Math.sin(a),4.5,'#e9ddc0')}).join('')+C(0,22,9,'#e9ddc0')+P('M-46 -22V-40H-32V-22M32 -22V-40H46V-22','#2b363c',K3(3))+P('M-106 -30Q-112 -66 -70 -70H70Q112 -66 106 -30Q104 -20 90 -20H70Q56 -20 54 -34Q52 -44 40 -44H-40Q-52 -44 -54 -34Q-56 -20 -70 -20H-90Q-104 -20 -106 -30Z','#232e34',K3(4))+L('M-72 -61H70','#5c6f78',4))
 +papel(140,642,166,112,-7,TX(0,-32,15,'OCORRÊNCIA','elite','#2a2119','middle',700)+_lin(-66,-16,132,5,'#8b7f68',11)+G(52,36,.6,C(0,0,20,'none','stroke="#a3222f" stroke-width="3"')))+G(236,668,1,L('M-44 20L40 -22','#0b0d10',11)+L('M-44 20L40 -22','#8c2738',6)+P('M-44 20L-58 30L-50 14Z','#e6b659',K3(2)))
 +G(330,690,1,sombra(0,22,26,6)+R(-18,-24,36,44,'#8c2738',K3(3)+' rx="5"')+L('M18 -14c18 -2 18 24 0 22',INK,8)+L('M18 -14c18 -2 18 24 0 22','#8c2738',4)+`<ellipse cx="0" cy="-23" rx="16" ry="4" fill="#2a1710" stroke="${INK}" stroke-width="1.500"/>`+L('M-6 -34q6 -9 0 -18M7 -34q6 -9 0 -18','#fff',2.5,'opacity=".3"'))+VIN,
secretariac:()=>papelParede('#33262c','#3e2f35',560)+lambri(470,90)+rodape(560)+taboas(573)+porta(118,196,154,384,true)+R(124,140,142,32,'url(#ouro)',K3(3))+R(130,145,130,22,'#1d2b2a',K3(1.5))+TX(195,162,15,'SECRETARIA','lime','#f0c766','middle',700)
 +quadroP(14,210,76,96,'#2a3430')+G(52,262,.95,cavaloP('#d9c69c'))+quadroP(306,210,70,88,'#22262e')+TX(341,268,40,'♛','Georgia','#d9b365','middle')
 +sombra(52,604,52,8)+R(8,528,88,12,'url(#mad)',K3(3))+R(14,540,9,60,'url(#mad)',K3(2.5))+R(81,540,9,60,'url(#mad)',K3(2.5))+R(8,470,88,18,'url(#mad)',K3(3))+L('M16 488V528M88 488V528',INK,6)+G(344,606,.95,sombra(0,2,30,6)+L('M0 0V-120','#4a2c18',7)+P('M-22 0H22L16 -10H-16Z','url(#mad)',K3(2.5))+L('M0 -116L-20 -134M0 -116L20 -134M0 -96L-16 -110M0 -96L16 -110','#6b4127',5)+P('M12 -132C30 -120 34 -84 28 -50L6 -52C10 -84 6 -112 12 -132Z','#3a4a5a',K3(2.5)))
 +P('M122 580L40 760H350L268 580Z','#e0b45c','opacity=".16"')+VIN,
saida:()=>CEN.secretariac()+sombraGente(214,660,.84)+C(256,496,40,'url(#amb)')+chave(254,480,1.3,-20),
horas:()=>madeira(W0,H0)+C(195,330,280,'url(#amb)')+sombra(118,324,64,10)+relogio(122,250,1.15,8,10)+sombra(272,494,64,10)+relogio(268,420,1.15,9,30)+TX(122,352,30,'20h10','cav','#f3e6ca','middle')+TX(268,522,30,'21h30','cav','#f3e6ca','middle')+L('M178 266C240 268 268 300 276 336','#d9b365',5,'stroke-dasharray="2 14"')+G(196,560,2.4,chave(0,0,1),-75)+VIN,
prazo:()=>papelParede('#33262d','#40303a',640)+C(195,270,250,'url(#amb)')+R(0,640,390,120,'#2a1a14')+R(0,632,390,12,'url(#mad)',K3(3))+R(128,140,154,420,'#120c10','opacity=".45" rx="12"')+R(118,128,154,420,'url(#mad)',K3(4)+' rx="10"')+P('M108 132L195 74L282 132Z','url(#mad)',K3(4))+relogio(195,222,1.15,11,46)+R(146,322,98,196,'#1a1013',K3(3)+' rx="6"')+L('M195 322L212 452','#d9b365',5)+C(214,464,22,'url(#ouro)',K3(3))+P('M150 326H176L152 420Z','#fff','opacity=".07"')+VIN,
divida:()=>madeira(W0,H0)+C(195,320,250,'url(#amb)')+sombra(200,450,150,12)+G(195,330,1.12,G(-140,-100,1,rec()),-5)+[0,1,2].map(i=>C(86+i*16,520-i*8,30,'url(#ouro)',K3(2.5))+C(86+i*16,520-i*8,20,'none','stroke="#4d3814" stroke-width="2"')).join('')+VIN,
perguntas:()=>madeira(W0,H0,'#5a3d28','#4b3220')+C(195,300,280,'url(#amb)')+[['QUEM?',120,210,-7],['COMO?',270,340,6],['POR QUÊ?',140,480,-4]].map(([t,x,y,r])=>papel(x,y,160,92,r,TX(0,10,28,t,'elite','#2a2119','middle'))+C(x,y-34,7,'#a3222f',K3(2))).join('')+L('M120 176L270 306L140 446','#a3222f',2.5)+VIN,
oculosc:()=>madeira(W0,H0)+C(195,400,300,'url(#amb)')+foco(195,640)
 +sombra(195,580,170,16,.5)+G(195,440,1,P('M-164 -132H-60L-48 -116H164V140H-164Z','#b58a4a',K3(4))+P('M-164 -132H-60L-48 -116H164V-104H-164Z','#96703a')+R(-140,-92,280,216,'#efe4cb',K3(2.5))+TX(-120,-62,17,'DEPOIMENTO','elite','#2a2119','start',700)+TX(-120,-38,14,'Lúcio Prado','elite','#1c4f8c')+_lin(-120,-22,140,4,'#8b7f68',13)+_lin(-120,40,240,6,'#8b7f68',13),-4)
 +G(300,388,1,R(-44,-52,88,100,'#f4efe2',K3(2.5))+R(-36,-44,72,68,'#26343c')+G(0,20,.36,trofeu())+R(-10,-60,20,16,'#9aa3a8',K3(2)+' rx="3"'),7)
 +oculos(182,500,1.45)+G(300,596,1,L('M-60 26L44 -26','#0b0d10',13)+L('M-60 26L44 -26','#1f4a5a',8)+P('M-60 26L-76 37L-67 19Z','#e6b659',K3(2)))+VIN,
noitec:()=>salaNoite()+vitrine(138,430,1,true)+sombraGente(286,680,.92)+chave(250,455,1.3,70)+R(0,0,390,760,'#05080d','opacity=".35"')+VIN,
semveu:()=>CEN.vaziac()+P('M262 486Q300 478 322 494C330 540 318 566 340 610C352 634 334 650 312 640C296 660 276 646 280 626C266 590 282 540 262 486Z','#7a1f2b',K3(3))+L('M286 500C300 544 290 584 300 628M308 500C312 540 308 566 326 608','#4d0f18',3,'opacity=".8"'),
/* tamanho padrão do troféu: uns 70 cm (40% da altura de uma pessoa), como aparece na vitrine.
   Na vitrine ele tem 0.95 da escala dela; aqui, um sedã ocupa a tela toda (1,6 m), então 0.86. */
portamalas:()=>noite()+C(322,70,100,'url(#lua)')+C(322,70,20,'#dfe6e0')+R(0,600,390,160,'#0d1014')+sombra(195,606,205,18)
 /* tampa levantada, vista por dentro */
 +`<g transform="translate(0 44)">`+P('M70 96Q195 74 320 96L352 250H38Z','#34425a',K3(4))+P('M88 116Q195 100 302 116L324 232H66Z','#222c40',K3(2.5))
 +L('M96 150H294M84 196H306','#1a2233',4)+R(176,206,38,18,'#8a8f93',K3(2)+' rx="4"')+'</g>'+L('M50 290L40 312M340 290L350 312','#8a8f93',5)
 /* boca do porta-malas, em perspectiva: encosto do banco traseiro, laterais e forro */
 +P('M36 300H354L386 512H4Z','#34425a',K3(4))+P('M58 314H332L360 500H30Z','#0f1319',K3(3))
 +P('M78 322H312L318 392H72Z','#3a2f2a',K3(2.5))+L('M195 324V390M76 356H314','#241c19',3)
 +P('M58 314L72 392L44 498L30 500Z','#1b2029')+P('M332 314L318 392L346 498L360 500Z','#1b2029')
 +P('M72 392H318L346 498H44Z','#5b4a3a',K3(2.5))+[1,2,3,4].map(i=>L(`M${72+i*49} 394L${44+i*60} 496`,'#4a3b2e',2)).join('')
 +C(195,410,150,'url(#amb)')+sombra(196,464,70,13,.55)
 +G(195,462,.86,trofeu())
 /* para-choque, lanternas e placa */
 +P('M4 512H386L378 592Q376 602 362 602H28Q14 602 12 592Z','#3c4a63',K3(4))+R(150,500,90,14,'#8a8f93',K3(2)+' rx="4"')
 +[[18,0],[314,1]].map(([x,d])=>R(x,522,58,30,'#a3222f',K3(3)+' rx="9"')+R(d?x+8:x+36,529,14,16,'#e3a13a','rx="3"')).join('')
 +R(140,526,110,36,'#d9ccac',K3(2.5)+' rx="4"')+TX(195,551,21,'ALV 4B27','elite','#22262e','middle')+L('M26 574H364','#2a354a',5)
 +chuva(390,760,70,3,.3,610)+VIN});

Object.assign(CASO4.cenas,{
intro:[['clube','Sábado, dez da noite. No Clube de Xadrez Alvorada, chove lá fora.'],['jantar','O jantar de premiação chega à última hora. Falta só entregar o troféu, que espera na vitrine, coberto por um veludo.'],['semveu','Mas, quando tiram o veludo, a vitrine está vazia.'],['alarme','Uma peça de ouro, de uns trinta mil reais, sumiu sem que ninguém ouvisse nada.'],['tesoureiro','Quem avisa o presidente é Lúcio Prado, o tesoureiro.'],['zeladora','Marta Veiga, a zeladora, passou a noite entre o salão e a cozinha.'],['delegacia','Agora o caso é seu, detetive.']],
f1:[['lacrada','Nem um arranhão. A vitrine estava fechada, e o troféu não estava mais lá dentro.'],['secretariac','Existe uma chave guardada na secretaria. Será que ela passou a noite toda lá?']],
f2:[['horas','Uma hora e vinte. Nesse tempo, ninguém olhou para a vitrine.'],['saida','Alguém passou por aquela porta. E depois voltou para o jantar, como se nada tivesse acontecido.'],['semveu','Uma noite de festa, com o salão cheio. Por que escolher justo hoje?']],
f3:[['prazo','O relógio do clube não para. Para alguém, amanhã é tarde demais.'],['perguntas','Você já tem tudo. Quem foi, como e por quê.']],
certo:[['oculosc','Lúcio Prado tirou os óculos e, pela primeira vez na noite, não os colocou de volta.'],['noitec','Enquanto o clube jantava, ele usou a chave reserva e levou o troféu.'],['portamalas','Escondeu a peça no porta-malas do carro, para penhorar depois e pagar a dívida. O troféu foi achado antes disso.'],['trofeuc','Na segunda-feira, o troféu voltou para a vitrine.']],
errado:[['delegacia','O juiz devolveu a folha.'],['vaziac','A acusação não explica como a vitrine foi aberta sem arrombamento.']]});

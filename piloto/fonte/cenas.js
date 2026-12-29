/* cenas narradas do caso */
const noite=()=>R(0,0,W0,H0,'url(#ceu)');
const gente=(id,x,y,k,f='brightness(.8)')=>sil(CASO4.pessoas[id].fig,x,y,k,f);
const sombraGente=(x,y,k)=>gente('lucio',x,y,k,'brightness(0)');
const escuro=(c='#0e1116')=>R(0,0,W0,H0,c);
const relogio=(x,y,k,h,m)=>G(x,y,k,C(0,0,62,'url(#ouro)',K3(3))+C(0,0,52,'#e3d5b4',K3(2))+[...Array(12)].map((_,i)=>L('M0 -46V-40','#2a2119',2.5,`transform="rotate(${i*30})"`)).join('')+L('M0 0V-28','#1b1512',6,`transform="rotate(${h*30+m/2})"`)+L('M0 0V-44','#1b1512',3.5,`transform="rotate(${m*6})"`)+C(0,0,4,'#8f1f2b'));
const tabuleiro=(x,y,k)=>G(x,y,k,P('M-52 -14H52L66 22H-66Z','url(#mad)',K3(2.5))+[...Array(4)].map((_,r)=>[...Array(8)].map((_,i)=>(r+i)%2?P(`M${-46+i*11.5-r*1.5*(3.5-i)/3} ${-11+r*7.5}h11.5l1 7.5h-13Z`,'#d9ccac'):'').join('')).join('')+[[-30,-10],[-6,4],[22,-6],[36,8]].map(([a,b],i)=>G(a,b,1,P('M-7 0H7L4 -5C7 -12 3 -16 2 -18C6 -20 5 -28 0 -28C-5 -28 -6 -20 -2 -18C-3 -16 -7 -12 -4 -5Z',i%2?'#e3d5b4':'#22262e',K3(1.5)))).join(''));
const taca=(x,y,k=1)=>G(x,y,k,P('M-13 -36H13C13 -18 7 -12 0 -11C-7 -12 -13 -18 -13 -36Z','#cfe6ea',K3(2)+' opacity=".75"')+P('M-10 -26C-7 -18 7 -18 10 -26Z','#7a2c33')+L('M0 -11V6',INK,3)+P('M-10 8H10L6 4H-6Z','#cfe6ea',K3(1.5)));
const vela=(x,y)=>R(x-4,y-30,8,30,'#e3d5b4',K3(1.5))+P(`M${x} ${y-44}c7 8 4 13 0 13s-7 -5 0 -13Z`,'#ffcf6a')+C(x,y-38,46,'url(#amb)');
const oculos=(x,y,k)=>G(x,y,k,sombra(0,16,70,8)+[-34,34].map(a=>R(a-28,-18,56,36,'#bfe0e6',K3(5)+' rx="10" fill-opacity=".18"')+L(`M${a-18} -8l14 -6`,'#fff',3,'opacity=".5"')).join('')+L('M-6 -6Q0 -12 6 -6',INK,5)+L('M-62 -8L-86 14M62 -8L86 14',INK,5));
const porta=(x,y,w,h,aberta)=>R(x-9,y-9,w+18,h+9,'url(#mad)',K3(3))+R(x,y,w,h,aberta?'#c9a45a':'#2b1a10',K3(2.5))+(aberta?P(`M${x} ${y}L${x+w*.32} ${y+18}V${y+h-8}L${x} ${y+h}Z`,'url(#mad)',K3(2.5)):R(x+10,y+12,w-20,h*.38,'none','stroke="#1f1009" stroke-width="3"')+C(x+w-14,y+h*.56,5,'url(#ouro)',K3(1.5)));
const salaNoite=()=>papelParede('#1e2633','#263142',540)+rodape(540)+ladrilho(553);
const foco=(x=195,y=560)=>L(`M${x} 0V66`,'#0b0d10',5)+P(`M${x-36} 96L${x-20} 66H${x+20}L${x+36} 96Z`,'#171b21',K3())+`<ellipse cx="${x}" cy="97" rx="34" ry="6" fill="#f3e2b2"/>`+P(`M${x-32} 99L20 ${y}H370L${x+32} 99Z`,'url(#cone)','opacity=".45"');

Object.assign(CEN,{
clube:()=>noite()+C(316,96,120,'url(#lua)')+C(316,96,24,'#dfe6e0')+R(52,190,286,400,'#2a2530',K3(4))+P('M40 190L195 112L350 190Z','#3a2430',K3(4))+[0,1,2].map(i=>[0,1].map(j=>R(75+i*87,232+j*96,66,68,j?'#f0c766':'#c99a45',K3(3))+L(`M${108+i*87} ${232+j*96}v68M${75+i*87} ${266+j*96}h66`,INK,3)).join('')).join('')+R(84,420,222,40,'#0f1a16',K3(3))+TX(195,447,19,'CLUBE ALVORADA','lime','#e6b659','middle')+porta(160,478,70,112,true)+R(0,590,390,170,'#0d1014')+P('M164 590L90 760H300L226 590Z','#c99a45','opacity=".16"')+TX(196,215,30,'♞','Georgia','#e7d9b6','middle')+chuva(390,760,90,5,.34,600)+VIN,
jantar:()=>salaNoite()+foco()+[70,195,320].map((x,i)=>quadroP(x-36,190+(i===1?-20:0),72,88,'#22262e')+TX(x,246+(i===1?-20:0),38,['♜','♛','♝'][i],'Georgia','#d9b365','middle')).join('')+P('M6 470H384L420 560H-30Z','#d9ccac',K3(3))+P('M-30 560H420V640H-30Z','#b9ab90',K3(3))+[40,110,180,250,320].map(x=>L(`M${x} 564q10 36 0 74`,'#8f8268',2.5)).join('')+vela(70,488)+vela(322,488)+tabuleiro(195,506,1.15)+taca(96,538)+taca(130,500,.8)+taca(288,536)+taca(262,498,.8)+VIN,
alarme:()=>salaNoite()+persiana(0,90,390,440,12,'#eaa73c',.08,-14)+vitrine(195,430,.82,false)+gente('lucio',82,690,.72)+gente('marta',308,690,.72)+VIN,
tesoureiro:()=>escuro('#242c42')+persiana(0,60,390,620,14,'#ffd996',.1,-14)+foco(195,620)+gente('lucio',195,1070,1.75,'none')+VIN,
zeladora:()=>escuro('#33262d')+persiana(0,60,390,620,14,'#ffd996',.1,14)+foco(195,620)+gente('marta',195,1070,1.75,'none')+VIN,
lacrada:()=>madeira(W0,H0)+C(195,330,260,'url(#amb)')+G(195,360,2.3,fechaduraG())+G(244,440,.82,C(0,0,66,'#bfe0e6',K3(9)+' fill-opacity=".14"')+C(0,0,66,'none','stroke="url(#ouro)" stroke-width="6"')+L('M48 48L112 112',INK,24)+L('M48 48L112 112','#7b4c2a',16)+L('M-40 -30A52 52 0 0 1 -6 -52','#fff',6,'opacity=".6"'))+VIN,
delegacia:()=>escuro('#20262e')+R(40,90,310,250,'#101a26',K3(6))+[...Array(26)].map((_,i)=>L(`M${58+(i*73)%268} ${104+(i*47)%200}l-6 24`,'#9fc0cc',1.5,'opacity=".45"')).join('')+persiana(46,96,298,238,9,'#c9d8dd',.16,0)+L('M195 90V340',INK,5)+R(0,520,390,240,'url(#mad)',K3(3))+abajur(76,520,1.6)+G(270,500,1.5,tel())+papel(150,556,120,88,-8,TX(0,-14,13,'OCORRÊNCIA','elite','#2a2119','middle')+[0,1,2].map(i=>R(-44,2+i*11,88-i*14,3,'#8b7f68')).join(''))+VIN,
secretariac:()=>escuro('#171419')+papelParede('#2c2428','#362a2e',560)+rodape(560)+taboas(573)+porta(118,210,154,370,true)+TX(195,180,20,'SECRETARIA','elite','#e3d5b4','middle')+P('M122 580L40 760H350L268 580Z','#c9a45a','opacity=".12"')+VIN,
saida:()=>CEN.secretariac()+sombraGente(214,640,.84)+chave(254,462,1.3,-20)+C(256,478,40,'url(#amb)'),
horas:()=>madeira(W0,H0)+C(195,330,280,'url(#amb)')+sombra(118,324,64,10)+relogio(122,250,1.15,8,10)+sombra(272,494,64,10)+relogio(268,420,1.15,9,30)+TX(122,352,30,'20h10','cav','#f3e6ca','middle')+TX(268,522,30,'21h30','cav','#f3e6ca','middle')+L('M178 266C240 268 268 300 276 336','#d9b365',5,'stroke-dasharray="2 14"')+G(196,560,2.4,chave(0,0,1),-75)+VIN,
divida:()=>madeira(W0,H0)+C(195,320,250,'url(#amb)')+sombra(200,450,150,12)+G(195,330,1.12,G(-140,-100,1,rec()),-5)+[0,1,2].map(i=>C(86+i*16,520-i*8,30,'url(#ouro)',K3(2.5))+C(86+i*16,520-i*8,20,'none','stroke="#4d3814" stroke-width="2"')).join('')+VIN,
perguntas:()=>madeira(W0,H0,'#5a3d28','#4b3220')+C(195,300,280,'url(#amb)')+[['QUEM?',120,210,-7],['COMO?',270,340,6],['POR QUÊ?',140,480,-4]].map(([t,x,y,r])=>papel(x,y,160,92,r,TX(0,10,28,t,'elite','#2a2119','middle'))+C(x,y-34,7,'#a3222f',K3(2))).join('')+L('M120 176L270 306L140 446','#a3222f',2.5)+VIN,
oculosc:()=>madeira(W0,H0)+foco(195,520)+oculos(195,450,1.5)+VIN,
noitec:()=>salaNoite()+vitrine(138,430,1,true)+sombraGente(286,680,.92)+chave(250,455,1.3,70)+R(0,0,390,760,'#05080d','opacity=".35"')+VIN,
semveu:()=>CEN.vaziac()+P('M262 486Q300 478 322 494C330 540 318 566 340 610C352 634 334 650 312 640C296 660 276 646 280 626C266 590 282 540 262 486Z','#7a1f2b',K3(3))+L('M286 500C300 544 290 584 300 628M308 500C312 540 308 566 326 608','#4d0f18',3,'opacity=".8"'),
/* tamanho padrão do troféu: uns 70 cm (40% da altura de uma pessoa), como aparece na vitrine.
   Na vitrine ele tem 0.95 da escala dela; aqui, um sedã de 1,45 m ocupa 350 unidades, então 0.9. */
portamalas:()=>noite()+R(0,0,390,760,'#0d1014')+sombra(195,585,200,18)
 /* pneus e carroceria */
 +[[6,120],[360,120],[6,440],[360,440]].map(([x,y])=>R(x,y,24,86,'#07090c',K3(2)+' rx="9"')).join('')
 +P('M62 24H328Q356 44 362 130L374 520Q376 580 330 584H60Q14 580 16 520L28 130Q34 44 62 24Z','#34425a',K3(4))
 +L('M46 130L36 512M344 130L354 512','#4d5d7c',4)+L('M58 208L52 500M332 208L338 500','#232d40',3)
 /* janelas laterais */
 +P('M34 40L56 34L50 176L30 186Z','#14232a',K3(2.5))+P('M356 40L334 34L340 176L360 186Z','#14232a',K3(2.5))
 /* vidro traseiro, com o banco de trás e os encostos */
 +P('M70 36H320L340 186H50Z','#1b2c35',K3(3.5))
 +P('M76 96Q84 84 104 84H286Q306 84 314 96L326 176H64Z','#6a4a3c',K3(3))
 +L('M195 88V176M76 140Q134 132 190 140M200 140Q258 132 314 140','#3f2b22',3)
 +[[102,58],[249,58],[180,64]].map(([x,y],i)=>R(x,y,i<2?40:30,i<2?32:24,'#7a5646',K3(2.5)+' rx="9"')+L(`M${x+11} ${y+(i<2?32:24)}v8M${x+(i<2?29:19)} ${y+(i<2?32:24)}v8`,'#2a1c16',3)).join('')
 +P('M50 186H340L338 176H52Z','#2a2320',K3(2))+L('M82 50L150 46M74 70L104 68','#bfe0e6',3,'opacity=".35"')+L('M250 182L312 112','#0b0d10',3)
 /* luz de freio e dobradiças */
 +R(160,194,70,10,'#a3222f',K3(2)+' rx="4"')+[86,276].map(x=>R(x,208,28,14,'#1b222f',K3(2)+' rx="3"')).join('')
 /* porta-malas aberto */
 +R(40,214,310,270,'#2b3750',K3(4)+' rx="30"')+R(56,230,278,238,'#12161d',K3(3)+' rx="20"')
 +P('M76 262Q196 244 316 270Q330 350 306 438Q200 458 82 436Q66 350 76 262Z','#5b4a3a',K3(2.5))
 +[0,1,2,3,4,5].map(i=>L(`M${92+i*42} 262q-6 90 2 176`,'#4a3b2e',2)).join('')
 +L('M64 250V300M326 250V300','#6b7074',5)+R(84,446,54,16,'#8f1f2b',K3(2)+' rx="4"')+TX(111,458,10,'SOCORRO','Arial','#efe6d0','middle',700)+R(176,470,38,12,'#8a8f93',K3(2)+' rx="4"')
 +C(195,345,150,'url(#amb)')+sombra(196,388,104,24,.5)
 +G(195,348,1,`<g transform="rotate(-70)">${G(0,86,.9,trofeu())}</g>`)
 /* para-choque, lanternas e placa */
 +L('M24 496H366','#232d40',4)+[40,306].map(x=>R(x,506,44,34,'#a3222f',K3(3)+' rx="8"')+R(x+8,514,12,18,'#e3a13a','rx="3"')+L(`M${x+26} 514h10`,'#fff',3,'opacity=".5"')).join('')
 +R(143,508,104,34,'#d9ccac',K3(2.5)+' rx="4"')+TX(195,532,20,'ALV 4B27','elite','#22262e','middle')
 +P('M52 556H338L330 576H60Z','#232d40',K3(2.5))+R(92,564,30,10,'#8a8f93',K3(2)+' rx="5"')
 +chuva(390,760,70,3,.3,610)+VIN});

Object.assign(CASO4.cenas,{
intro:[['clube','Sábado, dez da noite. No Clube de Xadrez Alvorada, chove lá fora.'],['jantar','O jantar de premiação chega à última hora. Falta só entregar o troféu, que espera na vitrine, coberto por um veludo.'],['semveu','Mas, quando tiram o veludo, a vitrine está vazia.'],['alarme','Uma peça de ouro, de uns trinta mil reais, sumiu sem que ninguém ouvisse nada.'],['tesoureiro','Quem avisa o presidente é Lúcio Prado, o tesoureiro.'],['zeladora','Marta Veiga, a zeladora, passou a noite entre o salão e a cozinha.'],['delegacia','Agora o caso é seu, detetive.']],
f1:[['lacrada','Nem um arranhão na fechadura. Ninguém arrombou aquela vitrine.'],['secretariac','Se não foi à força, foi com chave. É hora de abrir a porta da secretaria.']],
f2:[['horas','A chave reserva saiu às oito e dez. Voltou às nove e meia.'],['saida','E Marta viu quem saiu da secretaria com ela na mão.'],['tesoureiro','Falta entender o que levaria um homem de confiança a fazer isso.']],
f3:[['divida','Um empréstimo de juros altos. E o prazo acaba amanhã.'],['perguntas','Você já tem tudo. Quem foi, como e por quê.']],
certo:[['oculosc','Lúcio Prado tirou os óculos e, pela primeira vez na noite, não os colocou de volta.'],['noitec','Enquanto o clube jantava, ele usou a chave reserva e levou o troféu.'],['portamalas','Escondeu a peça no porta-malas do carro, para penhorar depois e pagar a dívida. Ela foi achada antes disso.'],['trofeuc','Na segunda-feira, o troféu voltou para a vitrine.']],
errado:[['delegacia','O juiz devolveu a folha.'],['vaziac','A acusação não explica como a vitrine foi aberta sem arrombamento.']]});

/* cenas narradas do caso; as peças comuns estão em fonte/base-cenas.js */
const tresC=(luz,ex)=>`<svg x="0" y="0" width="390" height="760" viewBox="0 0 390 760">${fita3(['caio','marisa','duarte'],()=>luz,760,1.42,ex)}</svg>`;
const maquinaC=()=>sombra(195,752,200,12)+P('M34 470L66 366H336L362 470Z','#6f797e',K3(4))+P('M52 458L78 378H324L346 458Z','#566066')+R(6,470,378,82,'#d4dadd',K3(4)+' rx="8"')+R(6,536,378,16,'#9aa3a8')+R(40,482,240,15,'#b8fff6',K3(2.5))+C(160,490,150,'url(#lua)','opacity=".55"')
 +R(294,480,80,58,'#22282c',K3(3)+' rx="5"')+R(301,487,42,17,'#9ff0e4')+TX(322,500,12,'1','elite','#0b1a1a','middle',700)+[0,1,2,3,4,5].map(i=>C(307+(i%3)*12,515+(i/3|0)*12,4,'#8a9296',K3(1))).join('')+C(360,514,9,'#2f8a5e',K3(2))+C(360,494,3.5,'#3fd0c0')
 +R(14,552,362,208,'#bcc5c9',K3(4))+P('M250 552H376V760H270Z','#000','opacity=".12"')+R(34,566,322,26,'#2c353a',K3(3))+P('M70 582H300L322 628H48Z','#f4efe2',K3(3))+TX(186,602,13,'Molho da casa','cav','#3a3a3a','middle',700)+_lin(96,609,180,2,'#8d8a86',8)+[644,700].map(y=>R(30,y,330,48,'#aab4b9',K3(3))+R(150,y+16,90,11,'#59646b',K3(2)+' rx="5"')).join('')+R(44,654,46,14,'#f4efe2',K3(1.5))+TX(67,665,10,'PAPEL','elite','#2a2119','middle');
Object.assign(CEN,{
fachadar:()=>tarde()+fachada('SABOR DA VOVÓ','#a8603f','#a3222f','#7fa3ad',{tipo:'restaurante'})+calcada()+VIN,
nairc:()=>cozinhaC()+P('M152 80L20 660H370L238 80Z','url(#cone)','opacity=".35"')+sil(NAIR,232,720,.98,'brightness(.92)')+R(0,560,390,200,'#3a2417',K3(4))+balcao(536)+G(120,630,1.25,gavetaG())+chave(120,634,1,0)+VIN,
cadernoc:()=>papelParede('#3a2422','#472c28',470)+foco(195,640)+balcao(470)+R(0,496,390,264,'#4a2c1a')+C(195,440,220,'url(#amb)')+G(195,430,1.12,livro())+VIN,
tresc:()=>tresC(1)+VIN,
menteC:()=>tresC(0)+VIN,
copiac:()=>madeira(W0,H0)+C(195,330,280,'url(#amb)')+G(195,330,1.12,folhaCopia(),-7)+VIN,
avenc:()=>tarde()+fachada('COPIADORA','#6d8291','#2f6f86','#7fa3ad',{tipo:'copia'})+calcada()+sil(VULTO,142,722,.62,'brightness(0)')+G(190,570,1.6,R(-10,-7,22,15,'#e9ddc0',K3(2)),8)+VIN,
aventaisc:()=>azulejo(600)+rodape(600)+ladrilho(613)+tabua(40,196,310,16)+foco(195,640)+[95,195,295].map(x=>avental(x,236,1.75)).join('')+VIN,
sombrasc:()=>escuro('#171419')+papelParede('#2c2428','#362a2e',600)+rodape(600)+taboas(613)+persiana(0,90,390,460,12,'#eaa73c',.12,-14)+['caio','marisa','duarte'].map((id,i)=>sombraGente(72+i*122,680,.78,id)).join('')+avental(195,70,.9)+VIN,
marisac:()=>escuro('#3a2422')+persiana(0,60,390,620,14,'#ffd996',.1,-14)+foco(195,620)+gente('marisa',195,1070,1.75,'none','tenso')+VIN,
marisad:()=>escuro('#3a2422')+persiana(0,60,390,620,14,'#ffd996',.07,-14)+foco(195,620)+gente('marisa',195,1070,1.75,'none','desvio')+VIN,
copiandoc:()=>R(0,0,390,760,'#1b2831')+[...Array(7)].map((_,i)=>L(`M0 ${30+i*62}H390`,'#223440',2)).join('')+tabua(14,150,120,12)+[0,1,2].map(i=>R(22+i*36,112,32,38,['#e0e6e8','#c9d3d6','#e0e6e8'][i],K3(2))+R(22+i*36,122,32,9,'#2f6f86')).join('')+R(276,70,92,118,'#f3ead2',K3(3))+TX(322,98,15,'CÓPIAS','lime','#2f6f86','middle',700)+_lin(290,112,64,3,'#8b7f68',12)+TX(322,172,18,'10 cent.','elite','#a3222f','middle',700)
 +C(195,420,210,'url(#lua)','opacity=".8"')+sil(K.pessoas.marisa.fig,195,800,1.2,'brightness(.72)')+maquinaC()+G(168,446,.84,livro())+VIN,
recolhidasc:()=>madeira(W0,H0)+C(195,320,270,'url(#amb)')+[[-16,150,250],[9,240,280],[-5,180,330],[13,220,370],[-8,190,410]].map(([r,x,y])=>G(x,y,.72,folhaCopia(),r)).join('')+VIN,
cantinac:()=>tarde()+fachada('CANTINA SILVEIRA','#c09a5a','#1f5a4a','#7fa3ad',{tipo:'cantina'})+calcada()+VIN,
ruac:()=>R(0,0,390,760,'#0b0e12')+R(14,190,362,302,'#22282c',K3(5))+`<svg x="24" y="200" width="342" height="263" viewBox="0 0 390 300">${rua(931.2,['volta',.57])}</svg>`+C(195,476,5,'#e2474f')+P('M160 494H230L244 530H146Z','#22282c',K3(4))+VIN});

Object.assign(CASO4.cenas,{
intro:[['fachadar','Sábado, três da tarde. Em Piracicaba, o Sabor da Vovó acaba de servir o último almoço.'],['nairc','Dona Nair tranca na gaveta o caderno com a receita do molho e sobe para descansar.'],['cadernoc','Às dez para as quatro, ela desce. O caderno está em cima do balcão. Aberto.'],['tresc','Três pessoas passaram por ali: Caio Dantas, o cozinheiro. Marisa Silveira, a garçonete. E Seu Duarte, das verduras.'],['menteC','Uma delas está mentindo, detetive.']],
f1:[['copiac','O caderno voltou. A receita saiu, copiada.'],['avenc','E alguém de avental bordô atravessou a rua com ela.']],
f2:[['aventaisc','Um avental, qualquer um veste.'],['sombrasc','Resta saber quem estava perto o bastante para vesti-lo.']],
certo:[['marisac','Marisa parou de sorrir.'],['marisad','“Ela abre na segunda e não tinha nada de especial pra servir. Eu achei que, devolvendo o caderno, ninguém ia sair perdendo.”'],['copiandoc','Ela pegou a chave do gancho, levou o caderno e copiou o segredo da casa.'],['recolhidasc','As cópias foram recolhidas antes da inauguração.'],['cantinac','Na segunda-feira, a cantina abriu. Sem o molho.']],
errado:[['devolvidoc','O juiz devolveu a folha.'],['ruac','A acusação não explica quem podia estar na rua às três e trinta e um.']]});

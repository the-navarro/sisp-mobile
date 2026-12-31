/* cenas narradas do caso; as peças comuns estão em fonte/base-cenas.js */
const fachada=(nome,c,toldo,luz='#6f8f97')=>R(52,190,286,400,c,K3(4))+R(40,176,310,20,'#2c2420',K3(3))+[0,1,2].map(i=>R(76+i*88,214,62,74,'#26323a',K3(3))+L(`M${107+i*88} 214v74`,INK,3)).join('')+R(70,318,250,40,'#1b1512',K3(3))+TX(195,345,nome.length>14?20:23,nome,'lime','#e6b659','middle')
 +R(76,404,116,110,luz,K3(4))+L('M134 404V514',INK,3)+R(222,404,86,186,'#2b1a10',K3(4))+R(234,418,62,80,luz,K3(3))+C(296,520,5,'url(#ouro)',K3(1.5))+[...Array(8)].map((_,i)=>P(`M${62+i*33} 366H${95+i*33}L${98+i*34-(4-i)*2} 400Q${80+i*34-(4-i)*2} 412 ${62+i*34-(4-i)*2} 400Z`,i%2?'#e3d5b4':toldo,K3(2))).join('');
const tarde=()=>`<linearGradient id="tardeg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4f93a8"/><stop offset=".55" stop-color="#a9c4b8"/><stop offset="1" stop-color="#ecd29a"/></linearGradient>`+R(0,0,390,760,'url(#tardeg)')+C(322,84,150,'url(#amb)')+C(322,84,26,'#ffe08a')+[[70,96,1],[214,140,.7]].map(([x,y,k])=>G(x,y,k,P('M-52 12C-60 -4 -40 -12 -30 -8C-26 -26 4 -28 10 -12C26 -20 46 -8 40 4C54 4 54 14 46 14H-44Z','#f3ead2','opacity=".85"'))).join('');
const calcada=()=>R(0,590,390,170,'#6b6259')+R(0,590,390,12,'#a3988a',K3(2))+[0,1,2,3].map(i=>R(i*120-20,690,70,8,'#b9ab90','opacity=".6"')).join('');
const tresC=(luz,ex)=>`<svg x="0" y="0" width="390" height="760" viewBox="0 0 390 760">${fita3(['caio','marisa','duarte'],()=>luz,760,1.42,ex)}</svg>`;
const maquinaC=()=>P('M20 470L60 380H330L370 470Z','#7f888d',K3(4))+R(10,470,370,90,'#c5ccd0',K3(4)+' rx="6"')+R(10,560,370,200,'#aeb6ba',K3(4))+R(60,486,230,12,'#9ff0e4','opacity=".95"')+R(310,488,50,40,'#17191c',K3(2))+C(324,508,5,'#3fd0c0')+R(40,600,300,46,'#59646b',K3(3));
Object.assign(CEN,{
fachadar:()=>tarde()+fachada('SABOR DA VOVÓ','#7a4a35','#a3222f')+calcada()+VIN,
nairc:()=>cozinhaC()+P('M152 80L20 660H370L238 80Z','url(#cone)','opacity=".35"')+sil(NAIR,232,720,.98,'brightness(.92)')+R(0,560,390,200,'#3a2417',K3(4))+balcao(536)+G(120,630,1.25,gavetaG())+chave(120,634,1,0)+VIN,
cadernoc:()=>papelParede('#3a2422','#472c28',470)+foco(195,640)+balcao(470)+R(0,496,390,264,'#4a2c1a')+C(195,440,220,'url(#amb)')+G(195,430,1.12,livro())+VIN,
tresc:()=>tresC(1)+VIN,
menteC:()=>tresC(0)+VIN,
copiac:()=>madeira(W0,H0)+C(195,330,280,'url(#amb)')+G(195,330,1.12,folhaCopia(),-7)+VIN,
avenc:()=>tarde()+fachada('COPIADORA','#4b5a66','#2f6f86')+calcada()+sil(VULTO,120,700,.62,'brightness(0)')+G(168,548,1.6,R(-10,-7,22,15,'#e9ddc0',K3(2)),8)+VIN,
aventaisc:()=>azulejo(600)+rodape(600)+ladrilho(613)+tabua(40,196,310,16)+foco(195,640)+[95,195,295].map(x=>avental(x,236,1.75)).join('')+VIN,
sombrasc:()=>escuro('#171419')+papelParede('#2c2428','#362a2e',600)+rodape(600)+taboas(613)+persiana(0,90,390,460,12,'#eaa73c',.12,-14)+['caio','marisa','duarte'].map((id,i)=>sombraGente(72+i*122,680,.78,id)).join('')+avental(195,70,.9)+VIN,
marisac:()=>escuro('#3a2422')+persiana(0,60,390,620,14,'#ffd996',.1,-14)+foco(195,620)+gente('marisa',195,1070,1.75,'none','tenso')+VIN,
marisad:()=>escuro('#3a2422')+persiana(0,60,390,620,14,'#ffd996',.07,-14)+foco(195,620)+gente('marisa',195,1070,1.75,'none','desvio')+VIN,
copiandoc:()=>R(0,0,390,760,'#1b242c')+[...Array(8)].map((_,i)=>L(`M0 ${40+i*62}H390`,'#232e38',2)).join('')+sil(K.pessoas.marisa.fig,195,790,1.12,'brightness(.5)')+maquinaC()+G(170,452,.8,livro())+VIN,
recolhidasc:()=>madeira(W0,H0)+C(195,320,270,'url(#amb)')+[[-16,150,250],[9,240,280],[-5,180,330],[13,220,370],[-8,190,410]].map(([r,x,y])=>G(x,y,.72,folhaCopia(),r)).join('')+VIN,
cantinac:()=>tarde()+fachada('CANTINA SILVEIRA','#5a5038','#1f5a4a')+calcada()+VIN,
devolvidoc:()=>madeira(W0,H0)+C(195,320,270,'url(#amb)')+papel(195,330,240,310,-4,TX(0,-112,22,'ACUSAÇÃO','elite','#2a2119','middle')+[...Array(8)].map((_,i)=>R(-90,-80+i*22,[180,164,176,150,180,120,170,90][i],3,'#8b7f68')).join('')+G(0,20,1,R(-98,-24,196,44,'none','stroke="#a3222f" stroke-width="5" rx="5"')+TX(0,10,28,'DEVOLVIDO','elite','#a3222f','middle',700),-12))+VIN,
ruac:()=>R(0,0,390,760,'#0b0e12')+R(14,190,362,302,'#22282c',K3(5))+`<svg x="24" y="200" width="342" height="263" viewBox="0 0 390 300">${rua(931.2,['volta',.57])}</svg>`+C(195,476,5,'#e2474f')+P('M160 494H230L244 530H146Z','#22282c',K3(4))+VIN});

Object.assign(CASO4.cenas,{
intro:[['fachadar','Sábado, três da tarde. Em Piracicaba, o Sabor da Vovó acaba de servir o último almoço.'],['nairc','Dona Nair tranca na gaveta o caderno com a receita do molho e sobe para descansar.'],['cadernoc','Às dez para as quatro, ela desce. O caderno está em cima do balcão. Aberto.'],['tresc','Três pessoas passaram por ali: Caio Dantas, o cozinheiro. Marisa Silveira, a garçonete. E Seu Duarte, das verduras.'],['menteC','Uma delas está mentindo, detetive.']],
f1:[['copiac','O caderno voltou. A receita saiu, copiada.'],['avenc','E alguém de avental bordô atravessou a rua com ela.']],
f2:[['aventaisc','Um avental, qualquer um veste.'],['sombrasc','Resta saber quem estava perto o bastante para vesti-lo.']],
certo:[['marisac','Marisa parou de sorrir.'],['marisad','“Ela abre na segunda e não tinha nada de especial pra servir. Eu achei que, devolvendo o caderno, ninguém ia sair perdendo.”'],['copiandoc','Ela pegou a chave do gancho, levou o caderno e copiou o segredo da casa.'],['recolhidasc','As cópias foram recolhidas antes da inauguração.'],['cantinac','Na segunda-feira, a cantina abriu. Sem o molho.']],
errado:[['devolvidoc','O juiz devolveu a folha.'],['ruac','A acusação não explica quem podia estar na rua às três e trinta e um.']]});

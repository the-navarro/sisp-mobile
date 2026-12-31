/* A Receita Roubada, caso rápido. Roteiro aprovado: piloto/roteiros/A_RECEITA_ROUBADA.md */
const CASO4=(()=>{
const pessoas={
caio:{n:'Caio Dantas',p:'Cozinheiro',id:34,cap:1,versao:'onde',fig:{g:'m',pele:7,cab:'preto',pent:'curto',barba:'rala',roupa:'dolma',cor:'preto',calca:'carvao',fundo:'#24383a'},
 oi:'Caio Dantas, da cozinha. Se for pra me acusar, me deixa almoçar primeiro. Brincadeira, detetive. Pode perguntar.',boi:80,soi:'Sorri, mas continua de braços cruzados.',nada:'',
 q:[
 {id:'onde',q:'Onde você estava entre 15h e 15h50?',a:'Saí cinco pras três e fui almoçar na lanchonete da esquina. Voltei dez pras quatro. Toma, guardei até o recibo.',b:82,s:'Tira o recibo do bolso antes de você pedir.',da:'e_almoco'},
 {id:'chave',q:'A gaveta foi aberta com chave. Quem tem essa chave?',a:'Todo mundo e ninguém. Ela fica num gancho, no quadro da cozinha. Quem passar, pega.',b:84,s:'Aponta para o quadro sem pensar duas vezes.',req:['e_gaveta']},
 {id:'avental',q:'Quem usa avental bordô?',a:'É o do salão. Aqui na cozinha é tudo branco. Mas eles ficam pendurados na porta dos fundos. Qualquer um pega.',b:86,s:'Olha para a porta dos fundos.',req:['cap1','q_duarte_rua']}],c:{}},
marisa:{n:'Marisa Silveira',p:'Garçonete',id:29,cap:1,versao:'onde',fig:{g:'f',pele:1,cab:'castanho',pent:'rabo',roupa:'avental',cor:'vinho',calca:'preto',boca:'sorriso',batom:'#a4576f',fundo:'#3a2422'},
 oi:'Marisa Silveira, do salão. Que susto, né? Tadinha da Dona Nair. Pode perguntar, detetive.',boi:90,soi:'Sorri e ajeita o avental.',nada:'',
 q:[
 {id:'onde',q:'Onde você estava entre 15h e 15h50?',a:'No salão, o tempo todo. Mesa 4, mesa 6, café, conta. Não saí nem um minutinho.',b:99,s:'Continua sorrindo. O coração acelerou um pouco.',h:'sorri'},
 {id:'camera',q:'A câmera mostra um avental bordô na rua, às 15h21.',a:'Avental? Tem três pendurados na porta, detetive. Qualquer um veste.',b:113,s:'Ainda sorri. Uma gota de suor desce pela testa.',h:'sorrisuor',req:['z_camera','q_marisa_onde']},
 {id:'silveira',q:'Cantina Silveira. É da sua família?',a:'É da minha prima. E daí? Ela tem as receitas dela.',b:122,s:'O sorriso sumiu.',h:'desvio',req:['e_panfleto']}],c:{}},
duarte:{n:'Seu Duarte',p:'Entregador de verduras',id:58,cap:1,versao:'hora',fig:{g:'m',pele:1,cab:'grisalho',pent:'curto',barba:'grosso',chapeu:'boina',chcor:'verde',roupa:'flanela',cor:'verde',calca:'marrom',corpo:'gordo',idade:'maduro',fundo:'#2c3a26'},
 oi:'Duarte, das verduras. Trinta anos de entrega e nunca atrasei um dia. O que foi que aconteceu?',boi:88,soi:'Segura a caderneta com as duas mãos.',nada:'',
 q:[
 {id:'hora',q:'A que horas o senhor entregou?',a:'Três e dez, certinho. Saí às três e vinte. Está tudo na caderneta, pode olhar.',b:91,s:'Abre a caderneta na página de hoje.',da:'e_caderneta'},
 {id:'gancho',q:'O senhor reparou no quadro de chaves?',a:'Agora que falou... Quando eu cheguei, já tinha um gancho vazio. E não tinha ninguém na cozinha.',b:118,s:'O coração disparou. Ele percebeu que ficou ali sozinho.',h:'receio',req:['q_caio_chave','q_duarte_hora']},
 {id:'rua',q:'Alguém saiu daqui com papéis?',a:'Papéis? Olha, quando eu fui ligar a caminhonete, passou uma pessoa de avental bordô, com um envelope. Atravessou e entrou na copiadora. O rosto eu não vi.',b:90,s:'Fecha os olhos para lembrar melhor.',req:['z_copia','q_duarte_hora']}],c:{}}
};
const provas={
caderno:{t:'Caderno de receitas',tipo:'objeto',arte:'caderno',txt:'A lombada foi forçada. Na página do molho há uma mancha antiga, bem no canto.'},
gaveta:{t:'Gaveta da cozinha',tipo:'objeto',arte:'gaveta',txt:'Aberta com chave. Nenhum arranhão, nenhuma lasca.'},
almoco:{t:'Recibo da lanchonete',tipo:'recibo',h:'<p class="c"><b>LANCHONETE DA ESQUINA</b></p><p>1 prato feito · 1 suco</p><p>Mesa aberta: <b>15h02</b></p><p>Conta paga: <b>15h40</b></p><p>Cliente: Caio</p>'},
caderneta:{t:'Caderneta de entregas',tipo:'papel',h:'<p><b>Sábado</b></p><p><b>15h10 às 15h20</b><br>Sabor da Vovó: verduras</p><p><b>15h30</b><br>Padaria do outro lado da cidade: verduras<br>Recebido e assinado</p>'},
copia:{t:'Cópia torta',tipo:'objeto',arte:'copia',txt:'Cópia amassada da receita do molho. A mancha é a mesma do caderno, e a borda preta é de copiadora.'},
recibo:{t:'Recibo da copiadora',tipo:'recibo',h:'<p class="c"><b>COPIADORA EXPRESSA</b></p><p>Sábado, <b>15h22</b></p><p><b>5 cópias</b></p><p>Pago em dinheiro</p>'},
camera:{t:'Câmera da rua',tipo:'objeto',arte:'camera',txt:'15h21: alguém de avental bordô atravessa a rua com um envelope. 15h31: a mesma pessoa volta. O rosto não aparece.'},
panfleto:{t:'Panfleto da cantina',tipo:'papel',h:'<p style="text-align:center;font-size:1.25em"><b>CANTINA SILVEIRA</b></p><p style="text-align:center">Inauguração<br><b>segunda-feira</b></p><p style="text-align:center">Molho da casa</p>'}
};
const locais={
salao:{n:'Salão',d:'Mesas, balcão e o caderno aberto.',cap:1,p:[
 {id:'cad',x:200,y:398,n:'Caderno no balcão',da:['caderno'],t:'Aberto na receita do molho.'},
 {id:'lix',x:322,y:596,n:'Lixeira',pz:'copia',req:['e_caderno'],t:'Há uma folha amassada lá dentro.'},
 {id:'mes',x:80,y:560,n:'Mesa 4',t:'Toalha trocada, cadeiras no lugar. O movimento do almoço já tinha acabado.'}]},
cozinha:{n:'Cozinha',d:'A gaveta, o quadro de chaves e a porta dos fundos.',cap:1,p:[
 {id:'gav',x:112,y:512,n:'Gaveta',da:['gaveta'],t:'É aqui que Dona Nair guarda o caderno.'},
 {id:'qua',x:94,y:176,n:'Quadro de chaves',t:'Cada chave no seu gancho. Agora não falta nenhuma.'},
 {id:'pan',x:262,y:396,n:'Panela no fogão',t:'O molho ainda está morno. Cheira a tomate e louro.'}]},
copiadora:{n:'Copiadora Expressa',d:'Do outro lado da rua. O movimento é pequeno aos sábados.',cap:2,p:[
 {id:'cai',x:112,y:420,n:'Caixa',da:['recibo'],t:'Os recibos de hoje, presos num espeto. Só um é desta tarde.'},
 {id:'cam',x:310,y:140,n:'Câmera da porta',pz:'camera',req:['e_recibo'],t:'Ela filma a rua. O recibo diz a hora certa para procurar.'},
 {id:'mur',x:86,y:230,n:'Mural de panfletos',da:['panfleto'],t:'A copiadora imprime panfletos do bairro inteiro.'},
 {id:'maq',x:282,y:470,n:'Máquina de copiar',t:'Quem copia um caderno grosso não consegue fechar a tampa. A folha sai com a borda preta.'}]}
};
const fones={},arquivo={};
const caps=[null,
{n:'Três versões',m:[
 ['q_caio_onde','Cada um tem a sua versão. Ouça todas.','Em Pessoas, converse com o Caio.','Pergunte ao Caio onde ele estava.'],
 ['q_marisa_onde','Cada um tem a sua versão. Ouça todas.','Em Pessoas, converse com a Marisa.','Pergunte à Marisa onde ela estava.'],
 ['q_duarte_hora','Quem entrega verduras anota os horários.','Em Pessoas, converse com Seu Duarte.','Pergunte a Seu Duarte a que horas ele entregou.'],
 ['e_gaveta','Como o caderno saiu da gaveta?','Procure na Cozinha.','Toque na gaveta, embaixo da bancada.'],
 ['q_caio_chave','A gaveta foi aberta com chave.','Alguém da cozinha sabe onde ela fica.','Pergunte ao Caio quem tem a chave.'],
 ['q_duarte_gancho','A chave fica num gancho. Quem olhou para o quadro?','Alguém entrou na cozinha às 15h10.','Pergunte a Seu Duarte sobre o quadro de chaves.'],
 ['e_caderno','O caderno voltou. Mas voltou igual?','Procure no Salão.','Toque no caderno, em cima do balcão.'],
 ['z_copia','Alguém jogou uma folha fora.','Procure na lixeira do Salão.','Gire a folha e arraste até a mancha dela cobrir a do caderno.'],
 ['q_duarte_rua','A receita foi copiada. Onde?','Alguém pode ter visto uma pessoa saindo com papéis.','Pergunte a Seu Duarte se alguém saiu com papéis.']]},
{n:'A copiadora',m:[
 ['e_recibo','Copiar custa dinheiro, e dinheiro deixa recibo.','Procure na Copiadora.','Toque no caixa.'],
 ['z_camera','Já dá para saber a hora. Falta ver a rua.','Olhe a câmera da porta da Copiadora.','A ida é às 15h21 e a volta, às 15h31.'],
 ['e_panfleto','Quem ganha com esta receita?','Procure na Copiadora.','Toque no mural de panfletos.'],
 ['q_caio_avental','De quem é o avental bordô?','Pergunte a quem trabalha na cozinha.','Pergunte ao Caio sobre o avental.'],
 ['q_marisa_camera','O avental bordô é do salão.','Fale com quem trabalha no salão.','Pergunte à Marisa sobre a câmera.'],
 ['q_marisa_silveira','Você já ouviu esse sobrenome.','Veja o nome completo de cada pessoa.','Pergunte à Marisa sobre a Cantina Silveira.']]}];
const resumo=[null,
 ['O caderno com a receita do molho saiu de uma <b>gaveta trancada</b> e apareceu aberto no balcão.','Três pessoas passaram pelo restaurante: <b>Caio</b>, <b>Marisa</b> e <b>Seu Duarte</b>.','Sua missão: ouvir as três versões e descobrir o que fizeram com o caderno.'],
 ['A chave da gaveta fica à vista. Às <b>15h10</b>, já havia um gancho vazio.','A receita foi <b>copiada</b>, e alguém de <b>avental bordô</b> entrou na copiadora com um envelope.','Sua missão: seguir o avental.'],
 ['O rosto não aparece na câmera, mas os horários aparecem: <b>15h21</b> e <b>15h31</b>.','Compare com o que cada um contou. Quem foi, como e por quê?']];
const cenas={};
const fim=[
{id:'quem',q:'Quem copiou a receita?',o:[['caio','Caio Dantas'],['marisa','Marisa Silveira'],['duarte','Seu Duarte']],r:'marisa'},
{id:'como',q:'Como a gaveta foi aberta?',o:[['forca','À força'],['gancho','Com a chave do gancho'],['falsa','Com uma chave falsa']],r:'gancho'},
{id:'porque',q:'Por quê?',o:[['vinganca','Por vingança'],['venda','Para vender a Seu Duarte'],['cantina','Para a cantina da prima']],r:'cantina'}];
const crono=[['q_caio_onde','14h55','Caio sai para almoçar.'],['q_marisa_onde','15h00','Marisa diz que não saiu do salão a tarde toda.'],['q_caio_onde','15h02','Caio abre a mesa na lanchonete.'],['q_duarte_gancho','15h10','Seu Duarte chega. Já falta uma chave no quadro.'],['z_camera','15h21','Alguém de avental bordô atravessa a rua com um envelope.'],['e_recibo','15h22','Cinco cópias, pagas em dinheiro.'],['q_duarte_hora','15h30','Seu Duarte entrega numa padaria, do outro lado da cidade.'],['z_camera','15h31','A pessoa de avental volta.'],['q_caio_onde','15h40','Caio paga a conta na lanchonete.']];
const solucao=['<b>A chave.</b> Ela ficava num gancho, à vista. Às 15h10, quando Seu Duarte chegou, o gancho já estava vazio.','<b>A rua.</b> Às 15h21 e às 15h31, só uma pessoa podia estar ali. Caio pagou a conta às 15h40, e Seu Duarte entregava numa padaria às 15h30.','<b>A mentira.</b> Marisa disse que não saiu do salão nem um minutinho.','<b>O motivo.</b> A cantina da prima abria na segunda-feira e anunciava um “molho da casa”.'];
const confronto=[
 ['Qualquer um veste aquele avental. Pode ter sido o Caio!',['caderno','almoco','gaveta','recibo'],'almoco','O Caio só fechou a conta às 15h40. Quem atravessou a rua voltou às 15h31.'],
 ['Então foi o Duarte, que ficou sozinho na cozinha!',['recibo','gaveta','caderneta','almoco'],'caderneta','Às 15h30 ele estava numa padaria, do outro lado da cidade. Está assinado.'],
 ['Tá, eu saí. Mas só fui copiar o cardápio!',['almoco','camera','recibo','copia'],'copia','Esta cópia é da receita. A mancha é a mesma do caderno.']];
const der={e_copia:'z_copia',e_camera:'z_camera'};
const nec={},ligacoes=[];
const extra=['v_salao_mes','v_cozinha_qua','v_cozinha_pan','v_copiadora_maq'];
return{num:4,tipo:'rapido',parte:'Etapa',fuga:1,confronto,nome:'A Receita Roubada',sub:'Um caderno sai de uma gaveta trancada.',arteCapa:'capar',tempo:'Uns dez minutos',base:'Na delegacia',crTxt:'O que se sabe, ou o que disseram, sobre a tarde de sábado.',pessoas,provas,locais,fones,arquivo,caps,resumo,cenas,fim,crono,solucao,der,nec,extra,ligacoes}})();

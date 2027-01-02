/* A Mala na Estação, caso de linha do tempo. Roteiro aprovado em 02/01: piloto/roteiros/A_MALA_NA_ESTACAO.md */
const CASO4=(()=>{
const pessoas={
adamastro:{n:'Adamastro Nunes',p:'Bagageiro',id:64,cap:1,versao:'almoco',fig:{g:'m',altura:'baixa',pele:14,cab:'branco',pent:'careca',barba:'grosso',roupa:'colete',cor:'maColete',calca:'marrom',corpo:'forte',idade:'idoso',nariz:'batata',fundo:'#3a2a22'},
 oi:'Adamastro, bagageiro. Trinta e um anos carregando mala dos outros, detetive, e nunca sumiu nem um guarda-chuva.',boi:86,soi:'Segura o boné com as duas mãos.',nada:'',
 q:[
 {id:'porta',q:'Quem pode abrir essa porta?',a:'A minha chave não sai do meu bolso. Tem a reserva, num prego, atrás do extintor. Quem trabalha aqui sabe.',b:104,s:'O coração acelerou quando ele falou do prego.',h:'receio'},
 {id:'almoco',q:'Onde o senhor almoçou?',a:'Na padaria da esquina, como todo dia. Tranquei tudo às duas e meia e fui. Olha a comanda.',b:88,s:'Tira do bolso um papel todo amassado.',da:'e_padaria'},
 {id:'bloco',q:'Para que serve este bloco?',a:'É do Achados e Perdidos, aqui no corredor do lado. Achou, preenche, carimba e deixa na prateleira. Eu só confiro no fim do dia. Nem o alto-falante chega aqui embaixo, detetive, quanto mais gente.',b:90,s:'Aponta o corredor com o queixo.',req:['e_bloco']}],c:{}},
lorena:{n:'Lorena Faria',p:'Passageira',id:33,cap:1,versao:'onde',fig:{g:'f',pele:15,cab:'castanho',pent:'cachos',casaco:'trench',cor:'verde',calca:'carvao',acess:'bolsa',accor:'#6b4527',batom:'#9a4f58',fundo:'#22343a'},
 oi:'Lorena Faria. Eu desci do trem hoje, não conheço ninguém aqui. Só quero a minha mala.',boi:96,soi:'Aperta a alça da bolsa.',nada:'',
 q:[
 {id:'onde',q:'Onde você ficou esperando?',a:'No café lá de cima. Subi às duas e só levantei às quatro.',b:98,s:'Desvia o olhar para a escada.',h:'desvio'},
 {id:'mala',q:'O que tinha na mala?',a:'Roupa. Só roupa.',b:103,s:'Respondeu antes de você terminar a pergunta.',h:'receio'},
 {id:'joias',q:'O raio-x mostra outra coisa.',a:'São as joias da minha avó. Eu não contei porque já tinha gente demais olhando aquela tela. O bagageiro, um fiscal, quem passava no corredor.',b:100,s:'Fala mais baixo, como se ainda houvesse alguém ali.',h:'triste',req:['e_raiox','q_lorena_mala']},
 {id:'desceu',q:'A sua conta foi paga às 14h50.',a:'Está bem. Me deu um aperto, e eu desci pra pegar a mala de volta. Três e cinco. Bati, e ninguém abriu. Tive a impressão de que tinha alguém no corredor. Subi correndo.',b:119,s:'Ela esfrega os braços, como quem sente frio.',h:'nervoso',req:['e_cafe','q_lorena_onde']},
 {id:'bilhete',q:'Achei a sua mala. Você ainda tem o bilhete do trem?',a:'Achou? Com tudo dentro? O bilhete está aqui, sim. O fiscal furou na chegada, aquele que chamou vocês. Até elogiou a mala.',b:94,s:'Ri e chora ao mesmo tempo. O bilhete estava no bolso do casaco.',h:'aliviado',req:['z_balanca'],da:'e_bilhete'}],c:{}},
claudio:{n:'Cláudio Matos',p:'Fiscal de trens',id:47,cap:1,versao:'onde',fig:{g:'m',altura:'alta',formato:'comprido',pele:16,cab:'preto',pent:'repartido',roupa:'policial',cor:'maFiscal',calca:'marinho',corpo:'magro',idade:'maduro',extra:'fiscal',fundo:'#1f2f42'},
 oi:'Cláudio Matos, fiscal de trens. Fui eu que chamei vocês. Uma coisa dessas, na nossa estação. No que eu puder ajudar, detetive.',boi:76,soi:'Aperto de mão firme. Uniforme impecável.',nada:'',
 q:[
 {id:'onde',q:'Onde o senhor estava durante o almoço do Adamastro?',a:'Na plataforma 2, a tarde toda. O trem das três e meia saiu cheio e na hora. Eu mesmo apitei a partida.',b:78,s:'Responde sem pressa, olhando nos seus olhos.'},
 {id:'bilhete',q:'O senhor furou este bilhete?',a:'Furei, sim. Furo uns duzentos por dia. Não dá pra lembrar de cada mala, detetive.',b:90,s:'A mão vai até o alicate, no cinto.',req:['e_bilhete','q_claudio_onde']}],c:{}}
};
const provas={
raiox:{t:'Raio-x da mala',mexe:'esteira',fim:'14h00',fora:()=>malaG(),dentro:()=>malaX(),acha:[[52,0,'Um estojo, no meio das roupas.'],[2,0,'Anéis, um colar, um broche.'],'14h00. A tela fica virada para o corredor.'],txt:''},
canhoto:{t:'Canhoto 31',mexe:'rasgado',inteiro:()=>canhotoG(),acha:['Número 31. As duas metades são do mesmo papel.','18 kg.'],txt:''},
fita:{t:'Fita da porta',mexe:'manivela',linhas:[['14h30',['fechada','chave 1']],['15h20',['aberta','chave 2']],['15h24',['encostada','sem trancar']]],acha:['14h30, fechada com a chave 1.','15h20, aberta com a chave 2.','15h24. Encostada, sem trancar.'],txt:''},
painel:{t:'Painel de partidas',mexe:'placas',titulo:'PARTIDAS',linhas:[{r:'Hora',s:['15h10','15h20','15h30'],a:0},{r:'Destino',s:['LIMEIRA','RIO CLARO','CAMPINAS'],a:0},{r:'Plataforma',s:['1','2','4'],a:1},{r:'Aviso',s:['','MUDOU','MUDOU 15h12'],a:2}],acha:['15h30, para Campinas.','Plataforma 4. Havia outro número ali.','Mudou às 15h12.'],txt:''},
bloco:{t:'Bloco de etiquetas',tipo:'papel',mexe:'lapis',acha:['“Mala marrom.”','“Banco da plataforma 2, depois do trem das 15h30.”','A folha de cima foi levada.'],h:'<p class="c"><b>ACHADOS E PERDIDOS</b></p><p>O que é:<span class="mao"><u>Mala marrom</u></span></p><p>Onde estava:<span class="mao"><u>Banco da plataforma 2, depois do trem das 15h30</u></span></p><p>Carimbo:</p>'},
padaria:{t:'Comanda da padaria',tipo:'recibo',mexe:'amassa',acha:['14h40. Um café e um prato feito.','Um telefone. Dá para ligar e conferir.','Um placar de dominó, no verso.'],h:'<p class="c"><b>PADARIA DA ESQUINA</b></p><p>Mesa aberta: <u>14h40</u></p><p>1 prato feito · 1 café</p><p>Cliente: Adamastro</p><p class="c">Telefone <u>35-7780</u></p>',verso:'<p class="c"><b>DOMINÓ</b></p><p class="c" style="font-size:1.25em"><u>Nós 0 &nbsp;·&nbsp; Eles III</u></p><p class="c">Adamastro paga o próximo café</p>'},
cafe:{t:'Comanda do café',tipo:'recibo',mexe:'solta',itens:[{x:30,y:20,w:62,h:166,g:0,tipo:'louca',a:[0,2],html:'<svg viewBox="0 0 200 170" width="100%" height="100%"><ellipse cx="96" cy="96" rx="92" ry="66" fill="#d9ccac" stroke="#08090f" stroke-width="4"/><ellipse cx="96" cy="92" rx="58" ry="40" fill="#efe8d8" stroke="#8b7f68" stroke-width="3"/><path d="M96 20a52 46 0 1 0 .1 0Z" fill="#7a2c33" stroke="#08090f" stroke-width="4"/><path d="M146 54q40 -6 34 22q-6 22 -40 12" fill="none" stroke="#08090f" stroke-width="12"/><path d="M146 54q40 -6 34 22q-6 22 -40 12" fill="none" stroke="#7a2c33" stroke-width="5"/><ellipse cx="96" cy="64" rx="38" ry="32" fill="#2a1810" stroke="#08090f" stroke-width="3"/><path d="M72 52q16 -14 36 -8" fill="none" stroke="#8a5a36" stroke-width="4" stroke-linecap="round"/></svg>'},{x:3,y:66,w:42,h:54,g:-6,tipo:'colher',a:[1],html:'<svg viewBox="0 0 160 54" width="100%" height="100%"><path d="M50 22L154 30V38L50 34Z" fill="#aeb8bd" stroke="#08090f" stroke-width="3"/><ellipse cx="32" cy="28" rx="27" ry="17" fill="#c9d3d6" stroke="#08090f" stroke-width="3"/><path d="M14 24q12 -10 30 -4" fill="none" stroke="#fff" stroke-width="3"/></svg>'}],acha:['Conta paga às 14h50.','Duas águas. A segunda foi marcada a lápis, depois.','Um telefone.'],h:'<p class="c"><b>CAFÉ DA ESTAÇÃO</b></p><p>1 café · 1 pão de queijo</p><p>Conta paga: <u>14h50</u></p><p>Água: 1 <u><span style="color:#6a6a70;font-family:cav,cursive;font-size:1.25em">+ 1</span></u></p><p class="c">Telefone <u>35-2214</u></p>'},
mala:{t:'Mala azul',tipo:'objeto',arte:'malaachada',acha:[],txt:'Por baixo da lona marrom, a mala é azul. O estojo continua lá dentro.'},
etiqueta:{t:'Etiqueta da mala',mexe:'datador',marca:'15h28',rodas:[['14','15','16'],['0','1','2','3','4','5'],['0','1','2','3','4','5','6','7','8','9']],papel:n=>etiquetaPapel(n),acha:['15h28.','Depois do trem das 15h30?','O barbante passa por um furo em meia-lua.'],txt:''},
bilhete:{t:'Bilhete da Lorena',tipo:'objeto',arte:'bilhete',nota:1,acha:[],txt:'Limeira a Piracicaba, chegada às 13h40. Tem um furo em meia-lua.'},
furos:{t:'Bilhete na mesa de luz',mexe:'luz',baixo:{d:()=>etiquetaG(1),f:[-94,0]},cima:{d:()=>bilheteG(),f:[-70,4]},furo:(x,y)=>meiaLua(x,y,'#000'),acha:['Uma meia-lua, nos dois papéis.'],txt:''}
};
const locais={
guarda:{n:'Guarda-volumes',d:'No subsolo. Prateleiras, balcão e uma máquina de raio-x.',cap:1,p:[
 {id:'vao',x:134,y:278,n:'Vão na prateleira',t:'Aqui ficava a mala azul. A poeira marca o lugar dela.'},
 {id:'rai',x:96,y:470,n:'Máquina de raio-x',da:['raiox'],t:'A última imagem da tarde ainda está na memória.'},
 {id:'bal',x:238,y:566,n:'Canhoto no balcão',da:['canhoto'],t:'Metade fica com a mala. A outra metade fica com quem a deixou.'},
 {id:'tri',x:300,y:372,n:'Trinco da porta',da:['fita'],t:'Cada vez que alguém gira a chave, o trinco anota em uma fita de papel.'},
 {id:'blo',x:326,y:566,n:'Bloco no balcão',da:['bloco'],req:['e_fita'],t:'Um bloco de etiquetas. A folha de cima está em branco, mas marcada.'},
 {id:'ext',x:262,y:232,n:'Extintor',t:'Atrás dele há um prego, com uma chave pendurada.'},
 {id:'cap',x:60,y:358,n:'Capas de lona',t:'Uma pilha de capas marrons, para dias de chuva. Uma foi puxada com pressa.'}]},
plataformas:{n:'Plataformas',d:'Os trens, o painel de partidas e o café.',cap:1,p:[
 {id:'pai',x:120,y:210,n:'Painel de partidas',da:['painel'],t:'As plaquinhas pretas emperraram no meio da volta.'},
 {id:'caf',x:96,y:560,n:'Mesa do café',da:['cafe'],t:'A mesa de Lorena. Ninguém recolheu a louça.'},
 {id:'pl2',x:292,y:470,n:'Plataforma 2',t:'Um cone e uma faixa. Não há marca de sapato no chão molhado.'},
 {id:'rel',x:286,y:150,n:'Relógio de dois lados',t:'Os dois lados marcam a mesma hora.'}]},
achados:{n:'Achados e Perdidos',d:'Um corredor ao lado do guarda-volumes, com o que ninguém veio buscar.',cap:2,p:[
 {id:'bal',x:286,y:410,n:'Balança',pz:'balanca',t:'Três malas com capa marrom, todas iguais. A balança ainda funciona.'},
 {id:'eti',x:160,y:596,n:'Etiqueta da mala',da:['etiqueta'],req:['z_balanca'],t:'Está presa na alça com um barbante. O carimbo saiu borrado.'},
 {id:'luz',x:78,y:470,n:'Mesa de luz',da:['furos'],req:['e_etiqueta','e_bilhete'],t:'Serve para ler nome apagado em etiqueta. Serve também para comparar dois papéis.'},
 {id:'vio',x:60,y:250,n:'Violão sem dono',t:'Está aqui desde o ano passado. Falta uma corda.'}]}
};
const fones={
'35-7780':{n:'Padaria da Esquina',p:'É da polícia. Seu Adamastro almoçou aí hoje?',f:'t_padaria',cap:1,a:'Padaria da Esquina. Seu Adamastro? Estava aqui no dominó. Perdeu três partidas e saiu faltando vinte pras quatro.'},
'35-2214':{n:'Café da Estação',p:'É da polícia. A moça do casaco verde voltou aí depois das 15h05?',f:'t_cafe',cap:1,req:['q_lorena_desceu'],a:'Café da Estação. A moça da mala? Voltou umas três e dez, branca feito papel, e pediu uma água. Ficou sentada aqui até quase quatro horas.'}};
const arquivo={
adamastro:{n:'Adamastro Nunes',t:'64 anos, bagageiro da Estação Central há 31 anos. Nada contra ele.',cap:1,k:['adamastro','adamastro nunes','nunes','seu adamastro']},
lorena:{n:'Lorena Faria',t:'33 anos, professora de música. Mora em outra cidade. Nada contra ela.',cap:1,k:['lorena','lorena faria','faria']},
claudio:{n:'Cláudio Matos',t:'47 anos, fiscal de trens há nove anos. Nada contra ele.',cap:1,k:['claudio','claudio matos','matos']},
estacao:{n:'Estação Central',t:'Abre às 5h e fecha às 23h. Cada fiscal fura bilhetes com um desenho só dele, registrado na estação.',cap:2,req:['e_etiqueta'],k:['estacao','estacao central','central','estacao de piracicaba','fiscal','fiscais','alicate','meia-lua','meia lua','furo']},
padaria:{n:'Padaria da Esquina',t:'Aberta das 6h às 20h. Telefone: 35-7780.',cap:1,k:['padaria','padaria da esquina']},
cafe:{n:'Café da Estação',t:'Fica na entrada das plataformas. Telefone: 35-2214.',cap:1,k:['cafe','cafe da estacao']}};
const caps=[null,
{n:'A tarde de cada um',m:[
 ['e_canhoto','O que ficou no lugar da mala?','Procure no balcão do Guarda-volumes.','Toque no canhoto. Gire a metade solta e encoste na outra.'],
 ['e_raiox','A mala passou por uma máquina antes de ser guardada.','Procure no Guarda-volumes.','Toque na máquina de raio-x e puxe a mala pela esteira.'],
 ['e_fita','Uma porta também pode contar a sua tarde.','Olhe a porta do Guarda-volumes.','Toque no trinco e gire a manivela.'],
 ['q_adamastro_porta','Quem tem a chave desta porta?','Alguém cuida dessa porta há anos.','Pergunte a Adamastro quem pode abrir a porta.'],
 ['t_padaria','Adamastro almoçou fora. Alguém confirma?','Pergunte onde ele almoçou. Há um telefone na comanda.','No Telefone, disque 35-7780.'],
 ['q_claudio_onde','Falta ouvir uma versão.','Em Pessoas, converse com Cláudio.','Pergunte a Cláudio onde ele estava durante o almoço.'],
 ['e_painel','Toda estação anota os próprios horários.','Procure nas Plataformas.','Toque no painel e empurre as plaquinhas.'],
 ['q_lorena_joias','Só roupa?','Compare o que Lorena disse com a imagem do raio-x.','Pergunte a Lorena o que tinha na mala e, depois, fale do raio-x.'],
 ['t_cafe','Lorena passou a tarde no café. A tarde toda?','Veja a mesa do café, nas Plataformas, e fale com Lorena sobre a conta.','Depois de falar com Lorena sobre a conta, disque 35-2214.'],
 ['q_adamastro_bloco','Alguém escreveu no balcão do Guarda-volumes.','Há um bloco ao lado do canhoto. Passe o lápis.','Depois do bloco, pergunte a Adamastro para que ele serve.']]},
{n:'O que ninguém veio buscar',m:[
 ['z_balanca','Três malas iguais por fora.','Use a balança, no Achados e Perdidos. O canhoto tem um número útil.','A mala pesava 18 kg. Com a capa, pesa 19.'],
 ['e_etiqueta','Objeto perdido tem etiqueta.','Olhe de perto a mala encontrada.','Gire o carimbo até 15h28.'],
 ['e_bilhete','Lorena precisa saber.','Conte a ela o que você encontrou.','Pergunte a Lorena sobre o bilhete do trem.'],
 ['q_claudio_bilhete','Alguém furou o bilhete na chegada.','Lorena disse quem foi.','Pergunte a Cláudio se ele furou o bilhete.'],
 ['a_estacao','Todo alicate faz o mesmo furo?','Pesquise no Arquivo o lugar onde tudo aconteceu.','Pesquise “Estação Central”.'],
 ['e_furos','Dois papéis, dois furos.','Há uma mesa de luz no Achados e Perdidos.','Arraste o bilhete até um furo cair em cima do outro.'],
 ['z_filme','A tarde inteira está no seu caderno.','Em Locais, abra o filme da tarde.','Ponha as cenas na ordem da Cronologia. Depois, pare o filme na partida do trem.']]}];
const resumo=[null,
 ['Uma mala azul sumiu do guarda-volumes da Estação Central, entre <b>14h30</b> e <b>15h45</b>, enquanto o bagageiro almoçava.','Três pessoas têm uma tarde para contar: <b>Adamastro</b>, <b>Lorena</b> e <b>Cláudio</b>.','Sua missão: ouvir as três versões e anotar a hora de cada coisa.'],
 ['A porta foi aberta com a <b>chave 2</b>, às <b>15h20</b>, e ficou só encostada.','Alguém preencheu uma etiqueta de <b>objeto perdido</b>.','Sua missão: procurar no Achados e Perdidos e montar o filme da tarde.'],
 ['O filme parou em uma frase que não combina com a cena.','Quem foi, como abriu a porta e como a mala ia sair dali?']];
const cenas={};
const fim=[
{id:'quem',q:'Quem pegou a mala?',o:[['adamastro','Adamastro Nunes'],['lorena','Lorena Faria'],['claudio','Cláudio Matos']],r:'claudio'},
{id:'porta',q:'Como a porta foi aberta?',o:[['forca','À força'],['reserva','Com a chave reserva'],['bolso','Com a chave do bolso de Adamastro']],r:'reserva'},
{id:'saida',q:'Como a mala ia sair da estação?',o:[['trem','No trem das 15h30'],['rua','Pela rua, durante o almoço'],['perdido','Como um objeto perdido, no fim do turno']],r:'perdido'}];
const crono=[['e_bilhete','13h40','O trem de Lorena chega.'],['e_raiox','14h00','A mala azul passa no raio-x.'],['e_fita','14h30','A porta do guarda-volumes é fechada com a chave 1.'],['q_adamastro_almoco','14h40','Adamastro abre a comanda na padaria.'],['e_cafe','14h50','Lorena paga a conta no café.'],['q_lorena_desceu','15h05','Lorena bate na porta do guarda-volumes. Ninguém abre.'],['t_cafe','15h10','Lorena volta ao café.'],['e_painel','15h12','O painel muda: o trem das 15h30 vai para a plataforma 4.'],['e_fita','15h20','A porta é aberta com a chave 2.'],['e_fita','15h24','A porta é encostada, sem trancar.'],['e_etiqueta','15h28','A etiqueta da mala é carimbada.'],['e_painel','15h30','O trem para Campinas parte.'],['t_padaria','15h40','Adamastro sai da padaria.'],['inicio','15h45','Adamastro volta e acha a porta encostada.'],['inicio','16h00','Lorena desce com o canhoto. A mala não está lá.']];
const solucao=['<b>A imagem.</b> Às 14h00, o raio-x mostrou um estojo de joias. Cláudio estava no balcão.','<b>A chave.</b> Às 15h20, com Adamastro na padaria, ele pegou a reserva no prego, atrás do extintor.','<b>O disfarce.</b> Cobriu a mala azul com uma capa marrom e fez dela um objeto perdido. Era só buscar no fim do turno.','<b>O engano.</b> Às 15h12, o trem mudou da plataforma 2 para a 4. No subsolo, o alto-falante não chega. Cláudio escreveu “plataforma 2” na etiqueta e repetiu para você.','<b>O furo.</b> A etiqueta precisava de um furo para o barbante. Ele usou o alicate do cinto, e cada fiscal tem um desenho só seu.'];
const confronto=[['Plataforma 2, plataforma 4. Eu me confundi com o número, só isso.',['raiox','cafe','etiqueta','fita'],'etiqueta','Esta etiqueta tem o mesmo engano. E o furo dela é do seu alicate.']];
const der={e_mala:'z_balanca'};
const nec={},ligacoes=[];
const extra=['v_guarda_vao','v_guarda_ext','v_guarda_cap','v_plataformas_pl2','v_achados_vio'];
return{num:4,tipo:'linha',parte:'Etapa',fuga:1,confronto,nome:'A Mala na Estação',sub:'Uma mala some do guarda-volumes sem sair da estação.',arteCapa:'capam',tempo:'Uns quinze minutos',base:'Na delegacia',crTxt:'O que se sabe, ou o que disseram, sobre a tarde de terça.',pessoas,provas,locais,fones,arquivo,caps,resumo,cenas,fim,crono,solucao,der,nec,extra,ligacoes}})();

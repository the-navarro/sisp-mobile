/* O Sumiço do Troféu no formato solo. Falas e pistas vêm de casos/caso0.js. */
const CASO4=(()=>{
const pessoas={
lucio:{n:'Lúcio Prado',p:'Tesoureiro do clube',id:56,cap:1,fig:{g:'m',pele:8,cab:'sispLucio',pent:'lateral',oculos:'quadrado',roupa:'colete',cor:'sispColete',calca:'carvao',gcor:'#4a3d2e',fundo:'#242c42'},
 oi:'Lúcio Prado, tesoureiro do clube há dez anos, uai. Fui eu quem avisou o presidente quando vimos a vitrine vazia. Pode perguntar o que quiser, detetive.',boi:88,soi:'Ajeita os óculos antes mesmo de ouvir a pergunta.',nada:'Não sei o que isso tem a ver comigo, uai.',
 q:[
 {id:'onde',q:'Onde o senhor estava durante o jantar?',a:'No salão, conferindo as contas do jantar. Não saí de lá em nenhum momento.',b:104,s:'Ajeitou os óculos de novo.'},
 {id:'chave',q:'O registro mostra a chave reserva retirada às 20h10 por “L.P.”.',a:'Ah... peguei só pra conferir a fechadura da vitrine, que andava emperrando, uai. Devolvi depois, quando acabei.',b:119,s:'Os óculos, outra vez. Uma gota de suor na testa.',req:['z_registro']},
 {id:'recibo',q:'Este recibo de empréstimo vence amanhã, em seu nome.',a:'Fiz um empréstimo, sim. Todo mundo tem dívida, detetive, uai.',b:122,s:'Desviou os olhos para o chão.',h:'desvio',req:['z_recibo']}],
 c:{fechadura:{a:'Sem arranhão? Então quem abriu tinha a chave, uai. Muita gente passa por aqui.',b:108,s:'Ajeitou os óculos.'},
  pano:{a:'Esse pano é da Marta. Pergunte a ela, uai.',b:82,s:'Ficou aliviado de falar de outra pessoa.',h:'aliviado'},
  lembranca:{a:'A Marta disse isso? Ela deve ter se confundido, uai. Passa o dia correndo pra lá e pra cá.',b:127,s:'Tirou os óculos e limpou, sem precisar.'}}},
marta:{n:'Marta Veiga',p:'Zeladora do clube',id:62,cap:1,fig:{g:'f',altura:'baixa',pele:9,cab:'sispMarta',pent:'coque',roupa:'avental',cor:'sispAvental',calca:'preto',fundo:'#33262d'},
 oi:'Marta Veiga, zeladora aqui do clube desde menina, sô. Limpo o salão, sirvo o jantar e cuido do que precisar. Sei de nada de roubo, não, mas pergunte aí.',boi:76,soi:'Enxuga as mãos no avental.',nada:'Disso eu não sei, não, sô.',
 q:[
 {id:'jantar',q:'O que a senhora fez durante o jantar?',a:'Limpei o salão antes e depois fiquei na cozinha servindo, sô. Passei o pano no troféu às 19h.',b:78,s:'Fala sem pressa, olhando nos olhos.'},
 {id:'lembrou',q:'Pode falar. O que a senhora lembrou?',a:'Às 20h10 vi o Lúcio saindo da secretaria com a chave reserva na mão. Achei estranho, mas não quis falar, sô.',b:94,s:'Baixou a voz e olhou para o salão.',h:'receio',req:['t_marta'],da:'e_lembranca'}],
 c:{pano:{a:'É meu, uai, do polimento das 19h. Só isso.',b:80,s:'Calma.'},
  fechadura:{a:'Eu não tenho a chave reserva, não, sô. Só o tesoureiro tem, e ela fica guardada na secretaria.',b:86,s:'Firme. Não desviou o olhar.'},
  registro:{a:'Esse caderno fica na secretaria. Eu não mexo nele, não, sô.',b:84,s:'Calma.'}}}
};
const provas={
fechadura:{t:'Fechadura da vitrine',tipo:'objeto',arte:'fechadura',mexe:'lupa',tel:[106,135,68,28],acha:[[140,92,'Nenhum arranhão em volta do buraco da chave.'],[140,149,'Uma etiqueta do chaveiro: 37-1180.']],txt:''},
vaso:{t:'Vaso de samambaia',tipo:'objeto',arte:'vaso',mexe:'lupa',acha:[[140,163,'Barro inteiro, sem marca de pancada.'],[140,78,'Só folhas. Ninguém escondeu nada aqui.']],txt:''},
pano:{t:'Pano de polir',tipo:'objeto',arte:'pano',mexe:'lupa',acha:[[87,98,'Restos dourados. É produto de polir metal.'],[186,116,'Já secou faz horas. Não foi usado há pouco.']],txt:''},
registro:{t:'Registro da chave reserva',tipo:'recibo',mexe:'regua',acha:['20h10, no meio do jantar.','Só duas letras. De quem serão?','21h30. Uma hora e vinte depois.'],h:'<p class="c"><b>CHAVE RESERVA · VITRINE</b></p><p>Retirada: <u>20h10</u> · <u>L.P.</u></p><p>Devolvida: <u>21h30</u></p>'},
recibo:{t:'Recibo de empréstimo',tipo:'recibo',mexe:'dobra',acha:['Uma empresa de empréstimo. O Arquivo pode ter uma ficha.','Um nome que você já conhece.','Amanhã. Falta pouco.','Um telefone. Dá para ligar.'],h:'<p class="c"><u>CRÉDITO FÁCIL</u></p><p>Devedor: <u>Lúcio Prado</u></p><p>Juros altos</p><p>Vencimento: <u>amanhã</u></p><p class="c">Telefone <u>37-9090</u></p>'},
ficha:{t:'Ficha da Crédito Fácil',tipo:'recibo',mexe:'limpa',suja:'poeira',acha:['Penhor: a pessoa entrega a peça e sai com o dinheiro.','Não é só joia que eles aceitam.'],h:'<p class="c"><b>REGISTRO DE EMPRESAS</b></p><p>Crédito Fácil<br>Empréstimos e <u>penhor</u></p><p>Aceita como garantia: <u>joias e peças de ouro</u></p>'},
lembranca:{t:'O que Marta viu',nota:1,tipo:'papel',mexe:'solta',risco:'texto',acha:['A mesma hora do registro da chave.','O que ele contou sobre essa hora?'],h:'<p>Às <u>20h10</u>, Marta viu Lúcio <u>sair da secretaria</u> com a chave reserva na mão.</p>'}
};
const locais={
salao:{n:'Salão do clube',d:'A vitrine do troféu, fechada e vazia.',cap:1,arte:'salao',p:[
 {id:'vit',x:196,y:420,n:'Fechadura da vitrine',da:['fechadura'],t:'Nem um arranhão. Quem abriu não precisou forçar.'},
 {id:'pla',x:330,y:560,n:'Vaso de planta',da:['vaso'],t:'Uma samambaia. Nada ali parece fora do lugar.'},
 {id:'pre',x:96,y:230,n:'Quadro dos campeões',t:'Trinta anos de campeões. O troféu passa de mão em mão, mas mora aqui.'}]},
deposito:{n:'Depósito de limpeza',d:'Baldes, vassouras e produtos de polimento.',cap:1,arte:'deposito',p:[
 {id:'pan',x:240,y:450,n:'Pano na prateleira',da:['pano'],t:'Um pano com marcas douradas.'},
 {id:'bal',x:90,y:590,n:'Balde',t:'Água com sabão. Fria há horas.'}]},
secretaria:{n:'Secretaria',d:'A mesa e o quadro onde as chaves ficam penduradas.',cap:2,arte:'secretaria',p:[
 {id:'cad',x:150,y:450,n:'Caderno de chaves',pz:'registro',t:'A página de hoje foi arrancada, mas a tinta marcou o mata-borrão.'},
 {id:'gav',x:290,y:520,n:'Gaveta da mesa',pz:'recibo',req:['cap2'],t:'Há um papel em pedaços no fundo.'},
 {id:'qua',x:300,y:240,n:'Quadro de chaves',t:'Todas no lugar. A reserva da vitrine também.'}]}
};
const fones={
'37-1180':{n:'Chaveiro do bairro',p:'É da polícia. A fechadura da vitrine do Clube Alvorada tem algum defeito?',f:'t_chaveiro',cap:1,a:'Chaveiro, plantão da noite. A vitrine do clube? Troquei aquela fechadura mês passado, uai. Está novinha, não emperra de jeito nenhum.'},
'37-9090':{n:'Crédito Fácil',p:'Um contrato de vocês vence amanhã. Dá para adiar?',f:'t_credito',cap:3,a:'Crédito Fácil, atendimento automático. Contrato que vence amanhã não tem prorrogação. Depois do vencimento, a dívida dobra.'}};
const arquivo={
lucio:{n:'Lúcio Prado',t:'56 anos, tesoureiro do Clube Alvorada há dez anos. Nada contra ele.',cap:1,k:['lucio','lucio prado','prado']},
marta:{n:'Marta Veiga',t:'62 anos, zeladora do Clube Alvorada. Trabalha lá desde menina. Nada contra ela.',cap:1,k:['marta','marta veiga','veiga']},
clube:{n:'Clube de Xadrez Alvorada',t:'Trinta anos de campeonatos. Guarda o troféu no salão, em uma vitrine trancada.',cap:1,k:['clube','alvorada','clube alvorada','clube de xadrez','xadrez','vitrine']},
trofeu:{n:'Troféu do Alvorada',t:'Peça de ouro, avaliada em uns trinta mil reais. Passa de campeão em campeão, mas mora no clube.',cap:1,k:['trofeu','trofeu do alvorada','ouro']},
credito:{n:'Crédito Fácil',f:'e_ficha',cap:3,req:['e_recibo'],k:['credito facil','credito','emprestimo']}};
const caps=[null,
{n:'A vitrine vazia',m:[
 ['q_lucio_onde','Alguém avisou o presidente. Comece por ele.','Converse com o Lúcio.','Pergunte ao Lúcio onde ele estava durante o jantar.'],
 ['q_marta_jantar','Quem cuida do salão conhece cada canto.','Converse com a Marta.','Pergunte à Marta o que ela fez durante o jantar.'],
 ['e_fechadura','Como a vitrine foi aberta?','Procure no Salão.','Toque na fechadura da vitrine.'],
 ['t_chaveiro','A fechadura tem um detalhe pequeno.','O telefone do chaveiro está na etiqueta da fechadura.','No Telefone, disque 37-1180.'],
 ['e_pano','Alguém passou um pano no troféu.','Procure no Depósito.','Toque no pano, na prateleira do depósito.'],
 ['c_marta_pano','De quem é esse pano?','Mostre o pano para quem limpa.','Com a Marta, use “Mostrar uma prova” e escolha o pano.'],
 ['c_marta_fechadura','Quem tem a chave da vitrine?','Mostre a fechadura para quem conhece o clube.','Com a Marta, use “Mostrar uma prova” e escolha a fechadura.']]},
{n:'A chave reserva',m:[
 ['z_registro','A chave reserva tem um registro.','Na Secretaria, use o espelho no mata-borrão.','Está escrito: L.P., retirada às 20h10.'],
 ['q_lucio_chave','L.P. Quem será?','Volte a falar com o tesoureiro.','Pergunte ao Lúcio sobre o registro da chave.'],
 ['q_marta_lembrou','Alguém pode ter visto a chave sair.','Atenda o telefone e vá falar com quem ligou.','Converse com a Marta e peça para ela contar o que lembrou.']]},
{n:'Por que hoje?',m:[
 ['z_recibo','Ter a chave não explica o motivo.','Abra a gaveta da Secretaria e monte o papel.','Troque os pedaços de lugar até o recibo aparecer inteiro.'],
 ['q_lucio_recibo','Há uma dívida com data marcada.','Pergunte a quem assinou.','Pergunte ao Lúcio sobre o recibo.'],
 ['e_ficha','Que empresa é essa que emprestou o dinheiro?','Abra o Arquivo e pesquise o nome que está no recibo.','Pesquise “Crédito Fácil”.'],
 ['t_credito','O recibo tem um telefone.','Ligue para quem emprestou.','No Telefone, disque 37-9090.'],
 ['z_linha','Falta pôr a noite em ordem.','Na Secretaria, toque no Mural do jantar.','Polimento, chave retirada, chave devolvida, sumiço.']]}];
locais.secretaria.p.push({id:'noi',x:100,y:250,n:'Mural do jantar',pz:'linha',req:['q_lucio_recibo'],t:'O programa da noite, com horários. Dá para montar o que aconteceu.'});
const resumo=[null,
 ['Jantar de premiação do Clube Alvorada. Na hora da entrega, tiram o veludo e a vitrine está <b>fechada e vazia</b>.','Sua missão: descobrir como o troféu saiu de lá.'],
 ['A fechadura não tem <b>nenhum arranhão</b>. O pano de Marta é do polimento das <b>19h</b>.','Sua missão: seguir a <b>chave reserva</b>.'],
 ['A chave reserva saiu às <b>20h10</b> e voltou às <b>21h30</b>.','Marta contou que viu <b>Lúcio</b> com uma chave na mão.','Sua missão: descobrir <b>por que justo hoje</b>.'],
 ['Você já tem tudo. Quem foi, como e por quê?']];
const cenas={};
const fim=[
{id:'quem',q:'Quem levou o troféu?',o:[['lucio','Lúcio Prado'],['marta','Marta Veiga']],r:'lucio'},
{id:'como',q:'Como a vitrine foi aberta?',o:[['key','Com a chave reserva da vitrine'],['break','Arrombada'],['hole','Por uma passagem secreta']],r:'key'},
{id:'porque',q:'Por quê?',o:[['money','Dívida'],['revenge','Vingança'],['joke','Brincadeira']],r:'money'}];
const crono=[['c_marta_pano','19h00','Marta poliu o troféu. Ele estava na vitrine.'],['z_registro','20h10','A chave reserva é retirada por “L.P.”.'],['q_marta_lembrou','20h10','Marta vê Lúcio com a chave na mão.'],['z_registro','21h30','A chave é devolvida.'],['q_lucio_onde','20h00','Lúcio diz que não saiu do salão.','q_marta_lembrou']];
const solucao=['<b>A chave.</b> Só o tesoureiro tinha a reserva. Ela saiu às 20h10 com as iniciais L.P. e voltou às 21h30.','<b>A testemunha.</b> Marta viu Lúcio sair da secretaria com a chave na mão.','<b>O motivo.</b> Um empréstimo com juros altos vencia no dia seguinte.','<b>O troféu.</b> Estava escondido no porta-malas do carro do Lúcio, para ser penhorado depois.'];
const confronto=[
 ['Alguém arrombou aquela vitrine, uai. Não foi ninguém daqui.',['vaso','fechadura','recibo','pano'],'fechadura','Não tem um arranhão. Quem abriu tinha a chave.'],
 ['Eu não saí do salão o jantar inteiro.',['pano','vaso','lembranca','fechadura'],'lembranca','Às 20h10 a Marta viu o senhor saindo da secretaria com a chave.'],
 ['Peguei a chave só pra ver a fechadura, e devolvi.',['registro','pano','recibo','vaso'],'registro','Devolveu às 21h30. Uma hora e vinte para olhar uma fechadura?'],
 ['E por que eu ia querer um troféu, detetive?',['lembranca','fechadura','registro','recibo'],'recibo','O seu empréstimo vence amanhã.']];
const ligacoes=[{de:'marta',cap:2,req:['z_registro'],marca:'t_marta',pergunta:'lembrou',expr:'receio',fala:'Detetive, é a Marta, do clube de xadrez. Lembrei de uma coisa, uai. Preciso falar pessoalmente, por telefone não, sô.',ir:'Ir falar com a Marta'}];
const der={e_registro:'z_registro',e_recibo:'z_recibo'};
const nec={};
const extra=['c_lucio_fechadura','c_lucio_pano','c_lucio_lembranca','c_marta_registro','e_vaso'];
return{num:4,fuga:1,confronto,nome:'O Sumiço do Troféu',sub:'Um troféu some de uma vitrine sem arrombamento.',arteCapa:'salaoc',tempo:'Uns quinze minutos',base:'Na delegacia',crTxt:'O que se sabe, ou o que disseram, sobre a noite do jantar.',pessoas,provas,locais,fones,arquivo,caps,resumo,cenas,fim,crono,solucao,der,nec,extra,ligacoes}})();

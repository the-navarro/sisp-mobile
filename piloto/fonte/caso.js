/* O Sumiço do Troféu no formato solo. Falas e pistas vêm de casos/caso0.js. */
const CASO4=(()=>{
const pessoas={
lucio:{n:'Lúcio Prado',p:'Tesoureiro do clube',id:56,cap:1,fig:{g:'m',pele:8,cab:'sispLucio',pent:'lateral',oculos:'quadrado',roupa:'colete',cor:'sispColete',calca:'carvao',gcor:'#4a3d2e',fundo:'#242c42'},
 oi:'Lúcio Prado, tesoureiro do clube há dez anos, uai. Fui eu quem avisou o presidente quando vimos a vitrine vazia. Pode perguntar o que quiser, delegado.',boi:88,soi:'Ajeita os óculos antes mesmo de ouvir a pergunta.',nada:'Não sei o que isso tem a ver comigo, uai.',
 q:[
 {id:'onde',q:'Onde o senhor estava às 20h?',a:'No salão, conferindo as contas do jantar. Não saí de lá em nenhum momento.',b:104,s:'Ajeitou os óculos de novo.'},
 {id:'chave',q:'O registro mostra a chave reserva retirada às 20h10 por “L.P.”.',a:'Ah... peguei só pra conferir a fechadura da vitrine, que andava emperrando, uai. Devolvi depois, quando acabei.',b:119,s:'Os óculos, outra vez. Uma gota de suor na testa.',req:['z_registro']},
 {id:'recibo',q:'Este recibo de empréstimo vence amanhã, em seu nome.',a:'Fiz um empréstimo, sim. Todo mundo tem dívida, delegado, uai.',b:122,s:'Desviou os olhos para o chão.',req:['z_recibo']}],
 c:{fechadura:{a:'Sem arranhão? Então quem abriu tinha a chave, uai. Muita gente passa por aqui.',b:108,s:'Ajeitou os óculos.'},
  pano:{a:'Esse pano é da Marta. Pergunte a ela, uai.',b:82,s:'Ficou aliviado de falar de outra pessoa.'},
  lembranca:{a:'A Marta disse isso? Ela deve ter se confundido, uai. Passa o dia correndo pra lá e pra cá.',b:127,s:'Tirou os óculos e limpou, sem precisar.'}}},
marta:{n:'Marta Veiga',p:'Zeladora do clube',id:62,cap:1,fig:{g:'f',pele:9,cab:'sispMarta',pent:'coque',roupa:'avental',cor:'sispAvental',calca:'preto',fundo:'#33262d'},
 oi:'Marta Veiga, zeladora aqui do clube desde menina, sô. Limpo o salão, sirvo o jantar e cuido do que precisar. Sei de nada de roubo, não, mas pergunte aí.',boi:76,soi:'Enxuga as mãos no avental.',nada:'Disso eu não sei, não, sô.',
 q:[
 {id:'jantar',q:'O que a senhora fez durante o jantar?',a:'Limpei o salão antes e depois fiquei na cozinha servindo, sô. Passei o pano no troféu às 19h.',b:78,s:'Fala sem pressa, olhando nos olhos.'},
 {id:'lembrou',q:'Lembrou de mais alguma coisa sobre aquela noite?',a:'Delegado, lembrei, uai: às 20h10 vi o Lúcio saindo da secretaria com a chave reserva na mão. Achei estranho, mas não quis falar, sô.',b:94,s:'Baixou a voz e olhou para o salão.',req:['z_registro'],da:'e_lembranca'}],
 c:{pano:{a:'É meu, uai, do polimento das 19h. Só isso.',b:80,s:'Calma.'},
  fechadura:{a:'Eu não tenho a chave reserva, não, sô. Só o tesoureiro tem, e ela fica guardada na secretaria.',b:86,s:'Firme. Não desviou o olhar.'},
  registro:{a:'Esse caderno fica na secretaria. Eu não mexo nele, não, sô.',b:84,s:'Calma.'}}}
};
const provas={
fechadura:{t:'Fechadura da vitrine',tipo:'objeto',arte:'fechadura',txt:'Aberta com uma chave verdadeira, sem nenhum arranhão. Não houve arrombamento.'},
vaso:{t:'Vaso de samambaia',tipo:'objeto',arte:'vaso',txt:'Vaso de barro ao lado da vitrine. Nada ali parece fora do lugar.'},
pano:{t:'Pano de polir',tipo:'objeto',arte:'pano',txt:'Restos dourados do polimento do troféu, do trabalho das 19h. Nada o liga à vitrine depois disso.'},
registro:{t:'Registro da chave reserva',tipo:'recibo',h:'<p class="c"><b>CHAVE RESERVA · VITRINE</b></p><p>Retirada: <b>20h10</b> · L.P.</p><p>Devolvida: <b>21h30</b></p>'},
recibo:{t:'Recibo de empréstimo',tipo:'recibo',h:'<p class="c"><b>CRÉDITO FÁCIL</b></p><p>Devedor: <b>Lúcio Prado</b></p><p>Juros altos</p><p>Vencimento: <b>amanhã</b></p>'},
lembranca:{t:'O que Marta viu',tipo:'papel',h:'<p>Às 20h10, Marta viu Lúcio sair da secretaria com a chave reserva na mão.</p>'}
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
 {id:'gav',x:290,y:520,n:'Gaveta da mesa',pz:'recibo',req:['cap3'],t:'Há um papel em pedaços no fundo.'},
 {id:'qua',x:300,y:240,n:'Quadro de chaves',t:'Todas no lugar. A reserva da vitrine também.'}]}
};
const fones={},arquivo={};
const caps=[null,
{n:'A vitrine vazia',m:[
 ['q_lucio_onde','Alguém avisou o presidente. Comece por ele.','Converse com o Lúcio.','Pergunte ao Lúcio onde ele estava às 20h.'],
 ['q_marta_jantar','Quem cuida do salão conhece cada canto.','Converse com a Marta.','Pergunte à Marta o que ela fez durante o jantar.'],
 ['e_fechadura','Como a vitrine foi aberta?','Procure no Salão.','Toque na fechadura da vitrine.'],
 ['e_pano','Alguém passou um pano no troféu.','Procure no Depósito.','Toque no pano, na prateleira do depósito.'],
 ['c_marta_pano','De quem é esse pano?','Mostre o pano para quem limpa.','Com a Marta, use “Mostrar uma prova” e escolha o pano.']]},
{n:'A chave reserva',m:[
 ['c_marta_fechadura','Sem arrombamento. Quem tem chave?','Mostre a fechadura para a Marta.','Com a Marta, use “Mostrar uma prova” e escolha a fechadura.'],
 ['z_registro','A chave reserva tem um registro.','Na Secretaria, use o espelho no mata-borrão.','Está escrito: L.P., retirada às 20h10.'],
 ['q_lucio_chave','L.P. Quem será?','Volte a falar com o tesoureiro.','Pergunte ao Lúcio sobre o registro da chave.'],
 ['q_marta_lembrou','Alguém pode ter visto a chave sair.','Converse de novo com a Marta.','Pergunte à Marta se ela lembrou de mais alguma coisa.']]},
{n:'Por que hoje?',m:[
 ['z_recibo','Ter a chave não explica o motivo.','Abra a gaveta da Secretaria e monte o papel.','Troque os pedaços de lugar até o recibo aparecer inteiro.'],
 ['q_lucio_recibo','Há uma dívida com data marcada.','Pergunte a quem assinou.','Pergunte ao Lúcio sobre o recibo.'],
 ['z_linha','Falta pôr a noite em ordem.','No Caderno de chaves da Secretaria está a linha da noite.','Polimento, chave retirada, chave devolvida, sumiço.']]}];
locais.secretaria.p.push({id:'noi',x:100,y:250,n:'Mural do jantar',pz:'linha',req:['q_lucio_recibo'],t:'O programa da noite, com horários. Dá para montar o que aconteceu.'});
const resumo=[null,
 ['Jantar de premiação do Clube Alvorada. Na hora da entrega, a vitrine está <b>fechada e vazia</b>.','Sua missão: descobrir como o troféu saiu de lá.'],
 ['Não houve arrombamento. O pano de Marta é do polimento das <b>19h</b>.','Sua missão: seguir a <b>chave reserva</b>.'],
 ['A chave reserva saiu às <b>20h10</b> e voltou às <b>21h30</b>.','Marta viu <b>Lúcio</b> com ela na mão.','Sua missão: descobrir o motivo.'],
 ['Você já tem tudo. Quem foi, como e por quê?']];
const cenas={
intro:[['salaoc','Sábado, 22h. Jantar de premiação do Clube de Xadrez Alvorada.'],['vaziac','Na hora da entrega, a vitrine está fechada e vazia. O troféu de ouro sumiu.'],['salaoc','Ninguém quebrou nada. Ninguém ouviu nada. E ninguém saiu do clube dizendo adeus.']],
f1:[['chavec','Uma fechadura sem arranhão é uma fechadura que conhece a chave.']],
f2:[['chavec','A chave saiu às oito e dez. Voltou às nove e meia. Em uma hora e vinte, cabe muita coisa.']],
f3:[['vaziac','Falta um nome na acusação. Só um.']],
certo:[['salaoc','Lúcio Prado tirou os óculos e, pela primeira vez na noite, não os colocou de volta.'],['chavec','Usou a chave reserva para pegar o troféu e penhorá-lo, pagando parte da dívida.'],['trofeuc','O troféu foi achado numa casa de penhores. Na segunda, voltou para a vitrine.']],
errado:[['vaziac','A sua acusação não explica como a vitrine foi aberta sem arrombamento. O juiz devolveu a folha.']]};
const fim=[
{id:'quem',q:'Quem levou o troféu?',o:[['lucio','Lúcio Prado'],['marta','Marta Veiga']],r:'lucio'},
{id:'como',q:'Como a vitrine foi aberta?',o:[['key','Com a chave reserva da vitrine'],['break','Arrombada'],['hole','Por uma passagem secreta']],r:'key'},
{id:'porque',q:'Por quê?',o:[['money','Dívida'],['revenge','Vingança'],['joke','Brincadeira']],r:'money'}];
const crono=[['c_marta_pano','19h00','Marta poliu o troféu. Ele estava na vitrine.'],['z_registro','20h10','A chave reserva é retirada por “L.P.”.'],['q_marta_lembrou','20h10','Marta vê Lúcio com a chave na mão.'],['z_registro','21h30','A chave é devolvida.'],['q_lucio_onde','20h00','Lúcio diz que não saiu do salão.','q_marta_lembrou']];
const solucao=['<b>A chave.</b> Só o tesoureiro tinha a reserva. Ela saiu às 20h10 com as iniciais L.P. e voltou às 21h30.','<b>A testemunha.</b> Marta viu Lúcio sair da secretaria com a chave na mão.','<b>O motivo.</b> Um empréstimo com juros altos vencia no dia seguinte.','<b>O troféu.</b> Foi penhorado e achado numa casa de penhores.'];
const confronto=[
 ['Alguém arrombou aquela vitrine, uai. Não foi ninguém daqui.',['vaso','fechadura','recibo','pano'],'fechadura','Não tem um arranhão. Quem abriu tinha a chave.'],
 ['Eu não saí do salão o jantar inteiro.',['pano','vaso','lembranca','fechadura'],'lembranca','Às 20h10 a Marta viu o senhor saindo da secretaria com a chave.'],
 ['Peguei a chave só pra ver a fechadura, e devolvi.',['registro','pano','recibo','vaso'],'registro','Devolveu às 21h30. Uma hora e vinte para olhar uma fechadura?'],
 ['E por que eu ia querer um troféu, delegado?',['lembranca','fechadura','registro','recibo'],'recibo','O seu empréstimo vence amanhã.']];
const der={e_registro:'z_registro',e_recibo:'z_recibo'};
const nec={};
const extra=['c_lucio_fechadura','c_lucio_pano','c_lucio_lembranca','c_marta_registro','e_vaso'];
return{num:4,fuga:1,confronto,nome:'O Sumiço do Troféu',sub:'Um troféu some de uma vitrine sem arrombamento.',arteCapa:'salaoc',tempo:'Uns quinze minutos',base:'Na delegacia',crTxt:'O que se sabe, ou o que disseram, sobre a noite do jantar.',pessoas,provas,locais,fones,arquivo,caps,resumo,cenas,fim,crono,solucao,der,nec,extra}})();

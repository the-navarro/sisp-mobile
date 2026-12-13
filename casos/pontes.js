/* Pontes entre os casos (ver js/52-pontes.js e HISTORIA_BOREAL.md).
   Chave = caso que acabou de ser concluído. A mensagem chega no celular do delegado ao voltar para a trilha.
   O último caso de cada cidade não tem ponte: a ligação da Regina de fim de cidade já faz essa passagem.
   de: quem manda ('chefe' = Regina Vaz, 'jose' = Dr. José). {T} = Delegado/Delegada/Delegade.
   jm: segunda mensagem, do Dr. José, com o que a perícia achou da Boreal depois do caso.
   om: mensagem da Malu Rangel, escrivã júnior da Superintendência (pequenas aparições para o jogador conhecê-la).
       A Regina nunca fala da Boreal. O registro do vazamento vai para o Dossiê (casos/dossie.js).
   Regra: a mensagem só fala do caso que terminou e apresenta o próximo pelo que o jogador vai ver na abertura dele. */
const PONTES={
/* ---------- Tiradentes ---------- */
c0:{de:'chefe',msgs:[
 '{T}, primeiro caso fechado, e sem arrombamento nenhum. Gostei.',
 'Amanhã tem coisa mais leve: o concurso do Bolo de Ouro, na Confeitaria Doce Vida. O bolo da favorita sumiu antes do julgamento.',
 'E, daqui pra frente, me mande o relatório antes de agir. Sempre.'],
 om:['Oi, {T}! Aqui é a Malu, escrivã júnior da Superintendência. Protocolei o seu primeiro relatório.',
  'Tudo o que você manda pra chefia passa por mim e vai pro sistema. Precisou de algum papel, é só chamar.'],
 jm:['{T}, fiz a perícia do troféu na loja onde ele foi achado, a Boreal Penhores. Tem uma coisa estranha lá.',
  'O dono contou que, na véspera da busca, no fim da tarde, alguém ligou avisando: "a polícia vai passar aí". Ele separou o troféu "para não ter problema". Quem ligou não deu nome.']},
r1:{de:'jose',msgs:[
 '{T}, o bolo da Dona Cecília virou lenda aqui no laboratório.',
 'Agora um favor: o Cine Estrela me ligou. Na sessão de gala, a luz apagou por alguns minutos e um rolo de filme raro sumiu da cabine. Dá uma passada lá?']},
t1:{de:'chefe',msgs:[
 'O rolo Aurora voltou para o Cine Estrela. Bom trabalho.',
 'Agora a Praça do Pelicano: o relógio parou no meio da reforma e o bairro está revoltado.',
 'Antes de ir, me mande o relatório do cinema.'],
 om:['{T}, amanhã e sexta tô num curso em Belo Horizonte. Seus relatórios ficam com o plantão até segunda, tá?'],
 jm:['{T}, analisei o celular do Sr. Nélio. Achei um contato curioso: "Boreal · compras".',
  'Esse número ligou para ele 20 minutos depois de a polícia chegar ao cinema. Ele não atendeu. Diz que só queria "uma avaliação" do filme.']},
r2:{de:'chefe',msgs:[
 'Relógio batendo de novo. A praça inteira comentou.',
 'Agora é sério: na noite da colheita, o dono da Vinícola Serra Dourada foi achado morto entre os tanques, sem nenhum ferimento.',
 'Vá com calma e me reporte cada passo.'],
 jm:['{T}, fui buscar a engrenagem no antiquário. O nome da loja me chamou a atenção: Boreal Antiguidades.',
  'Um comprador de São Paulo ia buscar a peça no sábado, mas desistiu na quinta à noite, "depois de um telefonema".']},
c3:{de:'chefe',msgs:[
 'Caso da vinícola encerrado.',
 'Agora o Convento de Santa Clara. Numa noite de tempestade, a abadessa foi achada morta ao pé da escada do coro, e a única pessoa por perto não diz mais nenhuma palavra.',
 'É um Arquivo Reservado. Me mande o relatório da vinícola antes de subir até lá.'],
 jm:['{T}, terminei a perícia na gráfica dos rótulos.',
  'Além dos rótulos, ela imprimia certificados de autenticidade em branco, com o timbre de uma tal "Boreal". E a gráfica estava vazia quando chegamos: fechou na noite anterior.']},
/* ---------- Nova Friburgo ---------- */
c1:{de:'chefe',msgs:[
 'A Mansão Sterling está encerrada.',
 'Agora a Biblioteca Municipal: sumiu um Atlas raríssimo da vitrine.',
 'Me mande o relatório antes de agir.'],
 om:['Boas-vindas a Nova Friburgo, {T}! Os relatórios daqui também passam por mim.']},
r3:{de:'chefe',msgs:[
 'O Atlas voltou para a vitrine. A Dona Berta mandou agradecer.',
 'Hoje à noite tem estreia no Teatro Alvorada, e o dono acabou de despencar da passarela técnica. Preciso de você lá.'],
 jm:['{T}, conversei com o leiloeiro do Atlas. A história dele não fecha.',
  'O bilhete do professor falava em "Leilão Boreal". A venda foi cancelada três horas antes de a polícia chegar, e nessa hora o professor já estava na delegacia, sem falar com ninguém.']},
c2:{de:'chefe',msgs:[
 'Teatro resolvido. Um caso mais leve agora.',
 'No Clube Jardim Vivo, a orquídea Lua Azul, estrela da exposição, apareceu com a flor principal cortada antes de os visitantes entrarem.',
 'Monte a linha do tempo e me mande o relatório.']},
t2:{de:'jose',msgs:[
 '{T}, o Museu do Tempo me chamou.',
 'Na noite de abertura da exposição, o dono, Aurélio, foi achado ao pé do poço do mecanismo da torre. Ele deixou um envelope com um nome.',
 'Vou precisar de você lá.']},
/* ---------- Piracicaba ---------- */
r4:{de:'chefe',msgs:[
 'O caderno de receitas voltou para a Dona Nair.',
 'Ainda penso em Bastos: a Noêmia sabia da alavanca, e esse detalhe estava no laudo do Dr. José. Fique de olho no laboratório.',
 'Agora um assalto de verdade: dois homens de touca ninja esvaziaram o cofre da Joalheria Aurora em dois minutos. Me mande cada relatório antes de agir.']},
c5:{de:'jose',msgs:[
 '{T}, terminei a perícia do celular descartável da Aurora.',
 'Tinha uma mensagem apagada: "Boreal recebe na segunda." Os 14 relógios e a bandeja de anéis nunca apareceram.',
 'E já chegou outra: uma mala azul com joias sumiu do guarda-volumes da Estação Central, em plena tarde.']},
t3:{de:'chefe',msgs:[
 'A mala azul voltou para a dona.',
 'Agora um golpe: uma senhora de 78 anos mandou quase cinco mil reais para um "número novo" que dizia ser o neto. O golpista sabia demais sobre a família.',
 'Relatório antes de agir, combinado?'],
 om:['{T}, protocolei o termo de entrega da mala. A dona veio buscar pessoalmente e chorou no balcão. Quase chorei junto.'],
 jm:['{T}, analisei o celular do Cláudio. O contato do Cine Estrela apareceu de novo: "Boreal · compras".',
  'Ele contou que a mala ia "para uma loja que paga bem e não pergunta".']},
c7:{de:'chefe',msgs:[
 'A Dona Lurdes recuperou boa parte do dinheiro. A família criou até uma senha para pedidos de dinheiro.',
 'Agora o Circo Esperança: no sábado de estreia, o dono foi achado dentro da caixa da Mulher Cortada. Uma testemunha é cega, a outra é surda.',
 'Me mande o relatório antes de agir.'],
 om:['{T}, protocolei o caso da Dona Lurdes. Já mandei pra minha avó: se alguém pedir Pix de número novo, liga pro número velho antes.']},
/* ---------- Belo Horizonte ---------- */
c6:{de:'chefe',msgs:[
 'A Dama do Lago verdadeira voltou para a Dona Iracema.',
 'Agora um caso diferente: num cursinho da Savassi, um perfil anônimo está humilhando a primeira colocada do simulado. Ela parou de ir às aulas.',
 'Me mande o relatório da galeria antes de ir.'],
 om:['{T}, o laudo da perita chegou e já tá no sistema. Protocolei às 9h25.'],
 jm:['{T}, terminei a perícia completa do celular do Heitor.',
  'Na manhã em que a perita chamou a polícia, o número da "Boreal · compras" escreveu para ele: "Não vá à galeria hoje." E o quadro verdadeiro estava embalado, com etiqueta de uma transportadora de Santos.']},
r5:{de:'chefe',msgs:[
 'Perfil derrubado e a Duda de volta às aulas. Bom trabalho.',
 'Agora o Edifício Solar das Palmeiras: durante um apagão de 20 minutos, sumiu uma caixa da portaria.',
 'Relatório antes de agir, como sempre.'],
 om:['{T}, protocolei a ocorrência da Duda. Perfil falso é pior do que parece, viu? Já criaram um de mim na faculdade.']},
t4:{de:'chefe',msgs:[
 'O relógio do Sr. Leôncio voltou para o 501.',
 'Agora é urgente: uma motorista de aplicativo encontrou um celular num ponto da Av. Brasil. A dona, de 24 anos, sumiu, e alguém está mandando mensagens como se a estivesse vendo.',
 'Me mande cada relatório antes de agir.']},
c8:{de:'jose',msgs:[
 '{T}, que alívio a Yasmin estar bem. O rastreador já está no laboratório.',
 'Agora chegou um caso só de gravações: na madrugada de quinta, a Voz de Veludo foi achada sem vida na Rádio Nova Madrugada, e o programa seguiu no ar como se nada tivesse acontecido.',
 'Pegue os fones de ouvido.'],
 om:['{T}, protocolei o caso da Yasmin. Fui revirar a minha bolsa inteira quando li o laudo do rastreador. Nada, graças a Deus.']},
/* ---------- Santos ---------- */
c4:{de:'jose',msgs:[
 '{T}, o caso do cruzeiro está fechado.',
 'No porão do Aurora do Sul havia caixas lacradas, marcadas com um "B". Quando voltamos para abrir, já tinham sido retiradas.',
 'Agora um furto de carga no Terminal Valongo: um contêiner de café saiu pelo portão 4 num caminhão com placa e senha certas.',
 'Vá até o porto e me mande o relatório antes de agir.']},
r6:{de:'chefe',msgs:[
 'Adalberto preso, e as sacas de café recuperadas. O contêiner vazio é outra conversa.',
 'Agora a Praia do Gonzaga: o Quiosque Maré Mansa pegou fogo no sábado à noite, fechado e com seguro novo. Três pessoas tinham chave.',
 'Monte a linha do tempo e me mande o relatório.'],
 om:['{T}, protocolei o caso do contêiner. Nunca imaginei que dava pra clonar um caminhão inteiro. Agora olho a placa de todo caminhão na estrada.'],
 jm:['{T}, rastreei o contêiner vazio: foi lacrado de novo e entrou na lista do navio de sexta, com outro peso. Ia sair do país como café já liberado, sem ninguém abrir.',
  'Pus no relatório que a gente abriria o contêiner às 6h, no cais. Às 2h, ele foi tirado da lista.']},
t5:{de:'chefe',msgs:[
 'O Quiosque Maré Mansa vai reabrir. Bom trabalho.',
 'Agora a Biblioteca Náutica Eunice Paiva, no Valongo: na segunda de manhã, a vitrine da Sala Rara estava vazia, com a porta trancada e o alarme desligado com um código pessoal.',
 'Me mande o relatório antes de agir.'],
 om:['{T}, protocolei o caso do quiosque. Minha tia tinha um quiosque em Ubatuba. Pedi pra ela conferir a apólice.']},
c9:{de:'jose',msgs:[
 '{T}, os mapas e o Diário de bordo voltaram à vitrine da Dona Eunice.',
 'Agora o último caso de Santos, e esse é pesado: a luz do Farol Branco apagou à meia-noite e o Capitão Otacílio, o último faroleiro, foi achado morto na sala da lanterna. Na véspera ele avisou a Superintendência que tinha achado uma coisa embaixo da casa.',
 'Vá até o cais e me mande o relatório antes de agir.'],
 om:['{T}, protocolei o caso da Sala Trancada. Passei a tarde olhando mapa antigo no computador. Agora quero uma bússola.'],
 jm:['{T}, o catálogo que achei no forro da pasta do Ernesto é da sessão de inverno do Leilão Boreal. Os cinco itens estavam nele, numerados, na semana anterior ao furto.',
  'Pus no relatório que a gente faria a busca no depósito da Rua do Comércio, no dia seguinte. De madrugada, o depósito foi esvaziado.']}
};

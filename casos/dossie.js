/* Dossiê dos Vazamentos (ver js/53-dossie.js e HISTORIA_BOREAL.md).
   A Corregedoria abre o dossiê depois da ligação de fim de Tiradentes. Daí em diante, cada caso concluído
   que tem vazamento entra no dossiê (os de Tiradentes entram todos de uma vez, na abertura).
   Suspeitos: chefe (Regina), jose (Dr. José), marcos, beatriz (os dois parceiros: o jogador pode trocar de parceiro
   a cada caso, então os motivos nunca dependem de quem acompanhou o caso) e malu (Malu Rangel, escrivã júnior).
   quem[k] = [1 sabia | 0 não sabia, motivo, motivo curto para a polaroide]. Quem não sabia de algum vazamento sai da lista.
   Quem risca é o jogador, no Dossiê. Ordem em que cada um pode ser riscado: Malu em Tiradentes (curso de dois dias em BH, só no vazamento do relógio), Beatriz em Nova Friburgo, Marcos em Piracicaba.
   Chegam a Santos a Regina e o Dr. José. */
const DOS={
sus:[
 {k:'chefe',n:'Regina Vaz',c:'Superintendente'},
 {k:'jose',n:'Dr. José',c:'Perito criminal'},
 {k:'marcos',n:'Marcos',c:'Parceiro de campo'},
 {k:'beatriz',n:'Beatriz',c:'Parceira de campo'},
 {k:'malu',n:'Malu Rangel',c:'Escrivã júnior da Superintendência'}],
vz:[
 {caso:'c0',tit:'Busca na loja de penhores',o:'A busca na Boreal Penhores',tl:['Seg 16h10','Seg 17h05','Ter 9h00'],r:'O dono separou o troféu "para não ter problema".',quem:{
  chefe:[1,'Recebeu o seu relatório às 16h10.'],jose:[1,'Fez a perícia da vitrine e sabia aonde a busca ia.'],marcos:[1,'Leu o relatório no sistema às 16h30.'],beatriz:[1,'Leu o relatório no sistema às 16h40.'],malu:[1,'Protocolou o relatório às 16h25.']}},
 {caso:'r2',tit:'A engrenagem do relógio',o:'A apreensão no antiquário',tl:['Qui 18h40','Qui 21h15','Sex 8h30'],r:'O comprador de São Paulo desistiu da peça na véspera.',quem:{
  chefe:[1,'Recebeu o seu relatório às 18h40.'],jose:[1,'Analisou a nota fiscal do antiquário.'],marcos:[1,'Leu o relatório no sistema às 18h55.'],beatriz:[1,'Leu o relatório no sistema às 19h05.'],malu:[0,'Estava num curso em Belo Horizonte na quinta e na sexta. O relatório só foi protocolado na segunda, depois do vazamento.','num curso em BH']}},
 {caso:'c3',tit:'A gráfica dos rótulos',o:'A batida na gráfica sem registro',tl:['Ter 15h30','Ter 22h00','Qua 7h00'],r:'A gráfica fechou na noite anterior.',quem:{
  chefe:[1,'Recebeu o seu relatório às 15h30.'],jose:[1,'Analisou os rótulos e o livro-caixa.'],marcos:[1,'Leu o relatório no sistema às 15h50.'],beatriz:[1,'Leu o relatório no sistema às 16h00.'],malu:[1,'De volta do curso, protocolou o relatório às 15h45.']}},
 {caso:'e1',tit:'O lote 214',o:'O pedido de apreensão do lote 214, no Leilão Boreal',tl:['Sex 11h00','Sex 15h20','Sáb 10h00'],r:'O lote saiu do leilão um dia antes.',quem:{
  chefe:[1,'Recebeu o seu relatório às 11h00.'],jose:[1,'Periciou o Livro de Tombo.'],marcos:[1,'Leu o relatório no sistema às 11h30.'],beatriz:[1,'Leu o relatório no sistema às 12h10.'],malu:[1,'Protocolou o relatório às 11h20.']}},
 {caso:'r3',tit:'O leilão do Atlas',o:'A apreensão do Atlas no leilão',tl:['10h20','11h40','14h30'],r:'A venda foi cancelada três horas antes, com o professor já detido.',quem:{
  chefe:[1,'Recebeu o seu relatório às 10h20.'],jose:[1,'Analisou o bilhete do professor.'],marcos:[1,'Leu o relatório no sistema às 10h40.'],beatriz:[1,'Leu o relatório no sistema às 10h50.'],malu:[1,'Protocolou o relatório às 10h35.']}},
 {caso:'e2',tit:'As peças do museu',o:'A busca na Boreal Penhores de Nova Friburgo',tl:['Qua 16h10','Qua 17h05','Qui 9h00'],r:'O comprador cancelou na véspera, sem explicar por quê.',quem:{
  chefe:[1,'Recebeu o seu relatório às 16h10.'],jose:[1,'Assinou o inventário das peças às 15h.'],marcos:[1,'Leu o relatório no sistema às 16h30.'],beatriz:[0,'Saiu às 15h para uma operação em Petrópolis e ficou sem acesso ao sistema até as 22h.','operação em Petrópolis'],malu:[1,'Protocolou o relatório às 16h20.']}},
 {caso:'c5',tit:'Os relógios da Aurora',o:'A campana na entrega de segunda',tl:['Dom 21h30','Seg 7h10','Seg 9h00'],r:'A entrega mudou de lugar. Os relógios nunca apareceram.',quem:{
  chefe:[1,'Recebeu o seu relatório no domingo, às 21h30.'],jose:[1,'Periciou o celular descartável.'],marcos:[0,'Estava de folga desde sábado, num casamento a 300 km daqui, e só voltou na terça.','de folga, num casamento'],beatriz:[1,'Leu o relatório no sistema às 22h00.'],malu:[1,'Protocolou o relatório às 21h45.']}},
 {caso:'c6',tit:'A Dama do Lago',o:'O resultado da perita sobre o quadro',tl:['Sex 9h20','Sex 9h40','Sex 11h00'],r:'O Heitor recebeu "Não vá à galeria hoje". O quadro verdadeiro já estava embalado para Santos.',quem:{
  chefe:[1,'Recebeu o resultado às 9h20.'],jose:[1,'Conferiu o laudo da perita.'],marcos:[1,'Leu o relatório no sistema às 9h30.'],beatriz:[1,'Leu o relatório no sistema às 9h35.'],malu:[1,'Protocolou o resultado às 9h25.']}},
 {caso:'c4',tit:'As caixas do porão',o:'A vistoria do porão do Aurora do Sul',tl:['Ter 20h00','Ter 23h30','Qua 8h00'],r:'As caixas marcadas com "B" foram retiradas de madrugada.',quem:{
  chefe:[1,'Recebeu o seu relatório às 20h00.'],jose:[1,'Organizou a perícia no navio.'],marcos:[1,'Leu o relatório no sistema às 20h30.'],beatriz:[1,'Leu o relatório no sistema às 20h40.'],malu:[1,'Protocolou o relatório às 20h15.']}},
 {caso:'r6',tit:'O contêiner de café',o:'A abertura do contêiner no cais',tl:['Qui 19h00','Sex 2h00','Sex 6h00'],r:'O contêiner foi tirado da lista do navio quatro horas antes de a polícia chegar ao cais.',quem:{
  chefe:[1,'Recebeu o seu relatório às 19h00.'],jose:[1,'Rastreou o contêiner e assinou o pedido de abertura.'],marcos:[1,'Leu o relatório no sistema às 19h20.'],beatriz:[1,'Leu o relatório no sistema às 19h30.'],malu:[1,'Protocolou o relatório às 19h10.']}},
 {caso:'c9',tit:'O depósito da Rua do Comércio',o:'A busca no depósito da Rua do Comércio',tl:['Seg 18h30','Ter 1h30','Ter 7h00'],r:'O depósito foi esvaziado seis horas antes de a polícia chegar.',quem:{
  chefe:[1,'Recebeu o seu relatório às 18h30.'],jose:[1,'Periciou a pasta e o catálogo do leilão.'],marcos:[1,'Leu o relatório no sistema às 18h50.'],beatriz:[1,'Leu o relatório no sistema às 19h00.'],malu:[1,'Protocolou o relatório às 18h40.']}},
 {caso:'e5',tit:'A porta do túnel',o:'O telefonema do Capitão à Superintendência',tl:['Sex 17h42','Sex 18h30','Dom 0h30'],lb:['Ligação do Capitão','Aviso à Boreal','Polícia chega'],r:'A Boreal soube que o Capitão achara a porta antes de ele chegar à polícia.',quem:{
  chefe:[1,'Recebeu a ligação do Capitão às 17h42.'],jose:[1,'A Superintendente o avisou às 17h55 para preparar a perícia de domingo.'],marcos:[0,'Estava de folga e não sabia da ligação.','de folga'],beatriz:[0,'Não tinha acesso ao rádio nem à linha da Superintendência.','sem acesso à linha'],malu:[0,'A ligação foi direta à Superintendente e não passou pelo protocolo.','ligação direta à chefe']}}],
/* A rede: lugares e pessoas por onde as peças passaram */
rede:[
 {caso:'c0',n:'Penhores',tipo:'penhores',ic:'🏪',c:'Tiradentes',o:'troféu'},
 {caso:'t1',n:'Sr. Nélio',ic:'🎞️',c:'Tiradentes',o:'rolo Aurora'},
 {caso:'r2',n:'Antiguidades',tipo:'antiquário',ic:'🕰️',c:'Tiradentes',o:'engrenagem'},
 {caso:'c3',n:'Gráfica',tipo:'gráfica de certificados',ic:'🖨️',c:'Tiradentes',o:'certificados'},
 {caso:'e1',n:'Leilões',tipo:'leilões',ic:'🔨',c:'São Paulo',o:'lote 214'},
 {caso:'r3',n:'Leilões',tipo:'leilões',ic:'🔨',c:'Nova Friburgo',o:'Atlas'},
 {caso:'e2',n:'Penhores',tipo:'penhores',ic:'🏪',c:'Nova Friburgo',o:'peças do museu'},
 {caso:'c5',n:'Celular',ic:'📱',c:'Piracicaba',o:'relógios e anéis'},
 {caso:'t3',n:'Cláudio',ic:'🧳',c:'Piracicaba',o:'mala de joias'},
 {caso:'c6',n:'Heitor',ic:'🖼️',c:'Belo Horizonte',o:'Dama do Lago'},
 {caso:'c4',n:'Porão',tipo:'contrabando no porto',ic:'🚢',c:'Santos',o:'caixas "B"'},
 {caso:'r6',n:'Terminal',tipo:'terminal portuário',ic:'📦',c:'Santos',o:'contêiner de café'},
 {caso:'c9',n:'Depósito',tipo:'depósito',ic:'🏚️',c:'Santos',o:'mapas e diário'},
 {caso:'e5',n:'Túnel do Farol',tipo:'túnel do contrabando',ic:'🔦',c:'Santos',o:'rota das peças'}],
/* Mensagens da Corregedoria (número desconhecido), depois da ligação de fim de cada cidade */
contato:{
 tir:['{T}, não responda pelo rádio nem comente com a equipe.',
  'Há anos alguém da polícia avisa uma rede de receptação antes de cada operação. Você já viu o nome dela: Boreal.',
  'Você é de fora. Por isso confio em você. Registre cada vazamento: o que vazou, quando, e quem sabia.',
  'Abri um dossiê no seu celular, com o que aconteceu em Tiradentes. Comece pelo vazamento da engrenagem e veja quem estava fora naquela noite. Eu volto a falar quando for seguro.'],
 nf:['Recebi o seu dossiê de Nova Friburgo.',
  'Confirmei com a polícia de Petrópolis: na quarta, teve uma operação com gente da Superintendência, sem acesso ao sistema. Confira no seu dossiê quem estava lá.'],
 pir:['Na segunda da campana, alguém da sua equipe estava num casamento, a 300 km daqui. Olhe o vazamento dos relógios com atenção.',
  'Se você riscou quem devia, sobram poucos. Não comente com nenhum deles.'],
 bh:['O quadro estava embalado para Santos. É lá que tudo termina.',
  'Quem ainda está na sua lista sabia do laudo da perita. A resposta está no porto.']}
};

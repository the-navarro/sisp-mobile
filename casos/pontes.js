/* Pontes entre os casos (ver js/52-pontes.js e HISTORIA_BOREAL.md).
   Chave = caso que acabou de ser concluído. A mensagem chega no celular do delegado ao voltar para a trilha.
   de: quem manda ('chefe' = Regina Vaz, 'jose' = Dr. José). {T} = Delegado/Delegada/Delegade.
   b: cartão novo no Arquivo Boreal (só depois do caso, nunca durante).
   Regra: a mensagem só fala do caso que terminou e apresenta o próximo pelo que o jogador vai ver na abertura dele. */
const PONTES={
/* ---------- Tiradentes ---------- */
c0:{de:'chefe',msgs:[
 '{T}, primeiro caso fechado, e sem arrombamento nenhum. Gostei.',
 'Amanhã tem coisa mais leve: o concurso do Bolo de Ouro, na Confeitaria Doce Vida. O bolo da favorita sumiu antes do julgamento.',
 'E, daqui pra frente, me mande o relatório antes de agir. Sempre.'],
 b:{tit:'Boreal Penhores, Tiradentes',txt:'O troféu do Clube Alvorada estava na Boreal Penhores. O dono contou que, na manhã da busca, alguém ligou avisando: "a polícia vai passar aí". Ele separou o troféu "para não ter problema". Quem ligou não deu nome.'}},
r1:{de:'jose',msgs:[
 '{T}, o bolo da Dona Cecília virou lenda aqui no laboratório.',
 'Agora um favor: o Cine Estrela me ligou. Na sessão de gala, a luz apagou por alguns minutos e um rolo de filme raro sumiu da cabine. Dá uma passada lá?']},
t1:{de:'chefe',msgs:[
 'O rolo Aurora voltou para o Cine Estrela. Bom trabalho.',
 'Agora a Praça do Pelicano: o relógio parou no meio da reforma e o bairro está revoltado.',
 'Antes de ir, me mande o relatório do cinema.'],
 b:{tit:'O contato do Sr. Nélio',txt:'No celular do Sr. Nélio, um contato salvo como "Boreal · compras". Ele recebeu uma ligação desse número 20 minutos depois de a polícia chegar ao cinema e não atendeu. O Sr. Nélio diz que só queria "uma avaliação" do filme.'}},
r2:{de:'chefe',msgs:[
 'Relógio batendo de novo. A praça inteira comentou.',
 'Agora é sério: na noite da colheita, o dono da Vinícola Serra Dourada foi achado morto entre os tanques, sem nenhum ferimento.',
 'Vá com calma e me reporte cada passo.'],
 b:{tit:'Boreal Antiguidades',txt:'O antiquário que comprou a engrenagem do relógio se chama Boreal Antiguidades. Um comprador de São Paulo ia buscar a peça no sábado, mas desistiu na véspera, "depois de um telefonema".'}},
c3:{de:'chefe',msgs:[
 'Caso da vinícola encerrado.',
 'Agora o Convento de Santa Clara. Numa noite de tempestade, a abadessa foi achada morta ao pé da escada do coro, e a única pessoa por perto não diz mais nenhuma palavra.',
 'É um Arquivo Reservado. Me mande o relatório da vinícola antes de subir até lá.'],
 b:{tit:'A gráfica sem registro',txt:'Na gráfica ilegal que imprimia os rótulos, a perícia achou também certificados de autenticidade em branco, com o timbre de uma tal "Boreal". A gráfica estava vazia quando a polícia chegou: tinha fechado na noite anterior.'}},
e1:{de:'jose',msgs:[
 '{T}, terminei a perícia das peças do convento. Uma coisa me incomodou.',
 'O lote 214 do Livro de Tombo era de uma casa de leilões chamada Boreal. O lote saiu da venda um dia antes do nosso pedido de apreensão.',
 'É a terceira vez que esse nome aparece. Deixei tudo no seu Arquivo Boreal.'],
 b:{tit:'Leilão Boreal, lote 214',txt:'As peças vendidas do convento iam para o "leilão em São Paulo, lote 214", da casa Boreal Leilões. O lote foi retirado da venda um dia antes do pedido de apreensão.'}},
/* ---------- Nova Friburgo ---------- */
c1:{de:'chefe',msgs:[
 'A Mansão Sterling está encerrada.',
 'Agora a Biblioteca Municipal: sumiu um Atlas raríssimo da vitrine.',
 'Me mande o relatório antes de agir.']},
r3:{de:'chefe',msgs:[
 'O Atlas voltou para a vitrine. A Dona Berta mandou agradecer.',
 'Hoje à noite tem estreia no Teatro Alvorada, e o dono acabou de despencar da passarela técnica. Preciso de você lá.'],
 b:{tit:'O leilão cancelado',txt:'O bilhete do professor falava em "Leilão Boreal". A casa de leilões cancelou a venda do Atlas três horas antes de a polícia chegar. O leiloeiro diz que "o vendedor desistiu", mas nessa hora o professor já estava na delegacia, sem falar com ninguém.'}},
c2:{de:'chefe',msgs:[
 'Teatro resolvido. Um caso mais leve agora.',
 'No Clube Jardim Vivo, a orquídea Lua Azul, estrela da exposição, apareceu com a flor principal cortada antes de os visitantes entrarem.',
 'Monte a linha do tempo e me mande o relatório.']},
t2:{de:'jose',msgs:[
 '{T}, o Museu do Tempo me chamou.',
 'Na noite de abertura da exposição, o dono, Aurélio, foi achado ao pé do poço do mecanismo da torre. Ele deixou um envelope com um nome.',
 'Vou precisar de você lá.']},
e2:{de:'chefe',msgs:[
 'Bom trabalho em Bastos.',
 'Uma coisa me preocupa: a Noêmia sabia da alavanca. Esse detalhe estava no laudo do Dr. José.',
 'Fique de olho no laboratório. E continue me mandando tudo antes de agir.'],
 b:{tit:'Quem contou à Noêmia?',txt:'As duas peças que o Teodoro empenhou estavam na Boreal Penhores de Nova Friburgo, a mesma rede da loja de Tiradentes. E a Noêmia sabia que a alavanca foi acionada por dentro. Esse detalhe só estava em dois papéis: o laudo do Dr. José e o relatório que você mandou à chefia.'}},
/* ---------- Piracicaba ---------- */
r4:{de:'chefe',msgs:[
 'O caderno de receitas voltou para a Dona Nair.',
 'Agora um assalto de verdade: dois homens de touca ninja esvaziaram o cofre da Joalheria Aurora em dois minutos.',
 'Me mande cada relatório antes de agir. Não quero surpresas.']},
c5:{de:'jose',msgs:[
 '{T}, terminei a perícia do celular descartável da Aurora.',
 'E já chegou outra: uma mala azul com joias sumiu do guarda-volumes da Estação Central, em plena tarde.'],
 b:{tit:'Boreal recebe na segunda',txt:'No celular descartável do assalto, uma mensagem apagada: "Boreal recebe na segunda." Os 14 relógios e a bandeja de anéis da Joalheria Aurora nunca apareceram.'}},
t3:{de:'chefe',msgs:[
 'A mala azul voltou para a dona.',
 'Agora o Circo Esperança: no sábado de estreia, o dono foi achado dentro da caixa da Mulher Cortada. Uma testemunha é cega, a outra é surda.',
 'Relatório antes de agir, combinado?'],
 b:{tit:'Uma loja que não pergunta',txt:'O Cássio contou que a mala ia "para uma loja que paga bem e não pergunta". No celular dele, o mesmo contato do Cine Estrela: "Boreal · compras".'}},
e3:{de:'jose',msgs:[
 'Circo resolvido. Fiz um resumo para você.',
 'Tiradentes, Nova Friburgo e Piracicaba: a Boreal sempre soube que a polícia vinha antes de a polícia chegar.',
 'Está no seu Arquivo Boreal.'],
 b:{tit:'Três cidades, a mesma rede',txt:'Penhor, antiquário, leilão, gráfica, celular. Em três cidades, a Boreal soube da polícia antes de a polícia chegar. Alguém de dentro avisa.'}},
/* ---------- Belo Horizonte ---------- */
c6:{de:'chefe',msgs:[
 'A Dama do Lago verdadeira voltou para a Dona Iracema.',
 'Agora o Edifício Solar das Palmeiras: durante um apagão de 20 minutos, sumiu uma caixa da portaria.',
 'Me mande o relatório da galeria antes de ir.'],
 b:{tit:'Não vá à galeria hoje',txt:'Perícia completa no celular do Heitor: na manhã em que a perita chamou a polícia, um número desconhecido escreveu "Não vá à galeria hoje." É o número da "Boreal · compras". E o quadro verdadeiro estava embalado para envio, com etiqueta de uma transportadora de Santos.'}},
t4:{de:'jose',msgs:[
 '{T}, chegou um caso só de gravações.',
 'Na madrugada de quinta, a Voz de Veludo foi achada sem vida na Rádio Nova Madrugada, e o programa seguiu no ar como se nada tivesse acontecido.',
 'Pegue os fones de ouvido.']},
e4:{de:'chefe',msgs:[
 'Bom trabalho na rádio.',
 'Santos está quase pronta. Quero você no porto: é por lá que essa tal Boreal tira as peças do país.',
 'Me mande tudo o que você juntou sobre ela antes de ir.']},
/* ---------- Santos ---------- */
c4:{de:'jose',msgs:[
 '{T}, o caso do cruzeiro está fechado.',
 'No porão do Aurora do Sul havia caixas lacradas, marcadas com um "B". Quando voltamos para abrir, já tinham sido retiradas.',
 'Os próximos casos de Santos chegam em breve.'],
 b:{tit:'Caixas marcadas com B',txt:'No porão do Aurora do Sul, caixas lacradas com um "B" esperavam o desembarque em Santos. Quando a polícia voltou para abri-las, já tinham sido retiradas.'}}
};

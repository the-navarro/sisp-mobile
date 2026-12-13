/* Revelação da informante (ver js/54-revelacao.js e HISTORIA_BOREAL.md).
   Acontece em Santos, depois de A Noite do Farol Branco, quando o delegado acha o caderno de pagamentos da Boreal
   no túnel do contrabando (casos/reservado-e5.js chama revAbrir()).
   As ligações têm voz (assets/voz/rev_leonor_* e rev_regina_*); se o áudio falhar, o texto aparece sozinho.
   {T} = Delegado/Delegada/Delegade. */
const REV={
corr:{id:'leonor',n:'Leonor Bittencourt',c:'Corregedora da Polícia Civil'},
/* 1. A Corregedora liga e se identifica */
lig1:['{T}, aqui é a Leonor Bittencourt, da Corregedoria. Era eu no número desconhecido.',
 'Foi a Corregedoria que indicou você para a Superintendência. Precisávamos de alguém de fora, que não conhecesse ninguém.',
 'O caderno que você achou no túnel do Farol é a contabilidade da Boreal. Compare com o seu dossiê.',
 'Quando tiver certeza, me diga quem avisava a Boreal. Com provas.'],
/* 2. O caderno de pagamentos: uma linha por vazamento, sempre pago no dia seguinte ao aviso */
cad:{tit:'Caderno de pagamentos da Boreal',sub:'Achado no túnel do contrabando, sob o Farol Branco',
 linhas:[
  {caso:'c0',txt:'Aviso: busca na loja de penhores',val:'R$ 5.000',a:'R.V.'},
  {caso:'r2',txt:'Aviso: apreensão no antiquário',val:'R$ 3.000',a:'R.V.'},
  {caso:'c3',txt:'Aviso: batida na gráfica',val:'R$ 6.000',a:'R.V.'},
  {caso:'e1',txt:'Aviso: lote 214 retirado do leilão',val:'R$ 12.000',a:'R.V.'},
  {caso:'r3',txt:'Aviso: Atlas retirado da venda',val:'R$ 8.000',a:'R.V.'},
  {caso:'e2',txt:'Aviso: busca no penhor de Nova Friburgo. Extra: detalhe da alavanca, para a Noêmia',val:'R$ 9.000',a:'R.V.'},
  {caso:'c5',txt:'Aviso: campana na entrega de segunda',val:'R$ 15.000',a:'R.V.'},
  {caso:'c6',txt:'Aviso: resultado da perita, para o restaurador',val:'R$ 20.000',a:'R.V.'},
  {caso:'c4',txt:'Aviso: vistoria do porão do Aurora do Sul',val:'R$ 25.000',a:'R.V.'},
  {caso:'r6',txt:'Aviso: contêiner de café tirado da lista',val:'R$ 27.000',a:'R.V.'},
  {caso:'c9',txt:'Aviso: busca no depósito da Rua do Comércio',val:'R$ 28.000',a:'R.V.'},
  {caso:'e5',txt:'Aviso: o Capitão achou a porta do túnel',val:'R$ 30.000',a:'R.V.'}],
 nota:'Cada pagamento cai no dia seguinte ao aviso. Nenhuma linha traz outro nome: todos vão para "R.V.".'},
/* 3. Acusação: suspeito certo + o caderno entre as 3 provas */
acu:{certo:'chefe',
 errado:{jose:'O nome do Dr. José não aparece em nenhuma linha do caderno. E o detalhe da alavanca, repassado à Noêmia, foi pago a "R.V." no dia seguinte ao relatório de Bastos, não ao laudo.',
  _:'Essa pessoa não sabia de um dos vazamentos. Confira o seu dossiê.'},
 semCaderno:'Sem o caderno, é a sua palavra contra a da Superintendência. Anexe a contabilidade da Boreal.'},
/* 4. A última ligação da Regina */
lig2:['Então foi você, {T}. A Corregedoria disse que ia mandar alguém bom. Eu mesma repeti isso no seu primeiro dia.',
 'Não vou negar. Trinta anos vendo peça roubada voltar para quem roubou porque faltava papel, faltava gente, faltava vontade.',
 'A Boreal pagava pelo que eu já sabia. Eu dizia a mim mesma que eram só objetos.',
 'Eram só objetos até você aparecer com nome, data e caderno. Faça o seu trabalho. Eu teria feito o mesmo.'],
/* 5. Depois: a Corregedora fecha a história e abre espaço para a continuação */
fim:['A Superintendente Regina Vaz foi afastada hoje. A Superintendência fica com a Corregedoria até uma nova chefia assumir.',
 'O Dr. José mandou dizer que nunca duvidou de você. A Malu mandou um emoji que eu não entendi.',
 'Obrigada, {T}. Santos ainda tem casos. E a Boreal não era uma pessoa só.']
};

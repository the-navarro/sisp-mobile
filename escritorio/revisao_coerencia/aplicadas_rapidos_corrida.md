# Aplicadas: rápidos, linha do tempo e corrida

Teste: `node tools/teste-casos.js http://localhost:8782` => 0 falhas (7 avisos antigos, de outros casos).

## Rápidos (casos/rapidos.js)
- O Relógio da Praça: Marlene agora diz que ficou no carrinho, em frente ao chafariz, até as 19h30, e tirou a foto de lá. A descrição da prova "Foto da Marlene" confirma que foi tirada do carrinho. O livro de chaves (assinatura com P) também a afasta. Nenhuma prova nova.
- Carga Desviada: Akemi diz que ficou na guarita e só abriu a cancela pela luz verde. A descrição da prova "Câmera do pátio" (já inicial) cita a conferente dentro da guarita. Nenhuma prova nova.
- O Livro Raro: a credencial virou "crachá nº 7, sem nome". Dona Berta, na 1ª pergunta (a mesma que libera o registro), diz que o do Caio é o nº 3 e o do professor é o nº 7. Descrição da prova, explicação da contradição, palpite do parceiro e "como" da solução foram ajustados. A imagem PNG do registro mostrava o nome do professor e não pode ser editada. Por isso a ligação dela em `casos/provas-antigas.js` foi retirada: a prova usa a ilustração SVG já existente (só números, sem nome). O PNG continua em assets, sem uso.
- 3ª dica de O Bolo Desaparecido, O Relógio da Praça e O Livro Raro, sem citar o culpado.
- Passo 2 com contradição sempre do culpado: mantido.

## Parceiro (js/29-parceiro.js)
- Conquistas g4, g5 e g6 retiradas (cadastro e concessão). Parceiro continua desligado. Não há outro texto visível prometendo essas conquistas (a galeria lê da lista, que agora tem só g1–g3).

## Linha do tempo (casos/linha-tempo.js)
- A Orquídea Cortada: novo fato `f8` (09:10), depoimento do Tomás: foi ao galpão trocar o fusível do irrigador e voltou às 9h40. Agora são 3 depoimentos (Raquel, Tomás, Gilda). Culpada continua Raquel. O fato novo não tem imagem. Quem tinha uma ordem salva desse caso recebe nova ordem embaralhada.
- "Sr. Ícaro" virou "Sr. Leôncio" (casos/pontes.js e O Noite do Blackout em linha-tempo.js). Só texto. Nenhuma voz grava esse nome (casos/voz.js e assets/voz/LICENCAS.md só citam o Comandante Ícaro Duarte).

## Corrida (casos/corrida.js, js/38-vs.js, js/26-rapidos.js)
- Final específico (acerto e erro) para O Lote do Vento Sul, O Diário Fora da Vitrine e A Lente do Refrator (mapa `FIN` em corrida.js).
- Dica na corrida soma 15 s ao tempo (`rqHint` embrulhado em 38-vs.js, aviso na tela). Os textos de regras do convite e do seletor e a janela de dicas dizem isso. Fora da corrida segue valendo a estrela.
- Mantidos: barra de golpes, desempate, isqueiro, Embaralhar.

## Observação
Outro agente commitou parte destas edições junto com o commit "reservados e1–e5" (corrida.js, 26-rapidos.js, 38-vs.js). Eu não fiz commit nem stash.

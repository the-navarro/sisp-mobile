# Revisão de coerência: rápidos, linha do tempo e dupla

Teste: `node tools/teste-casos.js http://localhost:8765` deu 0 falhas e 14 avisos, os mesmos de antes da mudança (todos de casos fora desta revisão). Nenhum texto com áudio foi alterado (`casos/voz.js` só tem ligações dos casos comuns). Nenhuma imagem ou vídeo foi tocado.

## Itens

| Item | Situação | Antes → depois |
|---|---|---|
| Carga Desviada, motivo | feito | "podia sair do país sem ninguém abrir" → o café valia quase um milhão, o contêiner já liberado saía do porto sem ninguém abrir, "bastava desviá-lo para revender a carga no Guarujá" |
| Carga Desviada, PIN do Severino | feito | "O PIN vem depois, e quem passa é o despachante, por e-mail. Eu nem chego a ver." → "O PIN o despachante me passa por telefone na hora de sair, e na quarta ninguém me ligou. Eu nem sabia dessa retirada." (a Akemi continua sem ver o PIN, só a luz verde; o e-mail com o PIN segue indo só ao Adalberto) |
| Carga Desviada, frase final | feito | "O contêiner vazio, não." → "…prontas para revenda. O motorista encapuzado do caminhão clonado ainda não foi identificado." |
| Perfil Falso, rede da sala 3 | feito | prova "Prints do perfil" agora diz que o perfil foi criado "de um aparelho conectado à rede Alunos_Savassi" |
| Perfil Falso, LA-cel | feito | prova do Wi-Fi e explicação da contradição: "LA-cel, cadastrado em nome de Lara Fontana" |
| Perfil Falso, álibis de Kauê e Bruna | feito | dica 3 trocada: "têm papéis que cobrem a hora" → "têm comprovantes de onde estavam. Lembre que o perfil foi criado a partir de um aparelho na rede do cursinho" (o celular deles não explica a rede da sala 3) |
| Quiosque em Chamas, motivo do Rubens | feito | resumo: "O dono tinha um seguro" → "A apólice de R$ 380 mil, em nome da sociedade dos dois sócios"; final: "Dirceu vai reabrir com o seguro" → "A sociedade vai reabrir com o seguro" |
| Quiosque em Chamas, chuva | feito (só texto) | a câmera (PNG e MP4) mostra chuva; o texto da prova agora diz "22h45, sob chuva fina" |
| A Noite do Blackout, protocolo | feito no texto, imagem pendente | removida a frase "Primeiro morador a passar depois disso: o do 305." da prova. A imagem `assets/provas/t4_f2_protocolo_de_entrega.png` ainda traz "Único morador que passou depois: apto 305." (precisa refazer, Lary) |
| Contador fixo | feito | `js/26-rapidos.js`: "de 2 perguntas" → número real de perguntas do suspeito |
| d0 (Vaso Sumido), Priscila e a chave | feito | a explicação dizia que ela assinou "por hábito" e que "toda semana retira a chave do depósito", o que contradiz "só faço as peças das aulas" e a história da fuga às 18h30. Agora: "assinou a folha com o próprio nome, sem imaginar que alguém conferiria o registro" (explicação da contradição e final) |
| d1 (Colar do Hotel), Denise | feito | ela dizia achar o bilhete "no lixo do escritório", mas não tem cartão da sala. Agora acha no "lixo do corredor dos fundos, perto da porta do escritório" (pergunta e resposta) |
| d1, escala 20h–6h x 19h–7h | precisa decisão da Lary / imagem | imagem `d1_p_escala.png` diz 20h às 6h; texto diz 19h às 7h. Mantive o texto porque a Dona Ilda diz que o Tobias carregou a bolsa às 19h30, antes das 20h. Para igualar, refazer a imagem com 19h–7h (ou mudar texto e fala da Ilda para 20h, decisão dela) |

## Imagens que a Lary precisa refazer (não mexi)

- Linha do tempo t1 (O Sumiço do Rolo): f1, f2, f4, f6
- Linha do tempo t2 (A Orquídea Cortada): f1, f2, f3, f5
- Linha do tempo t3 (A Mala na Estação): f1, f6, f7
- Rápido r2 (O Relógio da Praça): p3, p4
- A Noite do Blackout: protocolo de entrega (`t4_f2_protocolo_de_entrega.png`), por causa da frase removida
- Colar do Hotel Mirante: escala (`d1_p_escala.png`), horário do Tobias

## Pendências de áudio

Nenhuma.

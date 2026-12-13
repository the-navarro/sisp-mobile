# Correções c0 (O Sumiço do Troféu) e c1 (A Última Xícara)

Teste: `node tools/teste-casos.js http://localhost:8766` com 0 falhas. Os dois casos passam sem aviso.
Sem alteração em voz, PNG/MP4 ou `js/03-estado.js`. Sem commit.

## c0, O Sumiço do Troféu
| Achado | Situação | Onde |
|---|---|---|
| "Chave original" × "chave reserva" | corrigido: agora é "chave verdadeira" (pergunta, laudo e linha do tempo do Lúcio) | casos/caso0.js:10, :16, :27 |
| Marta cita a secretaria como dona de chave | corrigido: "Só o tesoureiro tem, e ela fica guardada na secretaria." | casos/caso0.js:10 |
| Reconstrução: "venda" e "nunca voltou" | corrigido: "Lúcio empenha o troféu na Boreal Penhores…". O final (win) e a dedução q_l3\|receipt agora dizem "penhorar" | js/16-cutscenes.js (RECON c0, passo 4), casos/caso0.js:18, :29 |
| Reconstrução esconde o troféu no depósito sem prova | corrigido: o passo 3 agora mostra a devolução da chave às 21h30 (laudo keybox), na Secretaria | js/16-cutscenes.js (RECON c0, passo 3) |
| Parceiro "risca" a Marta | corrigido nas duas vozes: "Vale ver se o pano explica tudo sobre a Marta." | casos/palpites.js:9-10 |
| Texto de enfeite repetido (planta) | corrigido só no c0: "Nada ali parece fora do lugar." | casos/caso0.js:12 |
| PIN c0 | sem cadeado, nada a fazer | n/a |

## c1, A Última Xícara
| Achado | Situação | Onde |
|---|---|---|
| ALTA: dica do diário antiga | já ok: a lupa (SEC), a arte da caneta e a dica do cadeado já dizem "dia e mês…", e o PIN 1809 bate com o extrato. Só mudei o rótulo da capa de "de bordo" para "trancado" | js/13-arte-provas-cenas.js:61 |
| ALTA: contradição (CT) da Clara × cartão | já ok: não existe mais `['q_c3','keycard']`. As CT atuais são do Victor (q_v2, q_v1, q_v3) | js/02-casos-lista.js:7 |
| Cofre "aberto há pouco por combinação" | corrigido: "…onde Arthur guardava seus papéis." (apoiado em q_e2) | casos/caso1.js:29 |
| Laboratório "trava por digital" | corrigido: "leitor de cartão" (descrição do local, fala q_e1 e PT da Eleanor) | casos/caso1.js:3, :25; casos/caso5-extras.js:44 |
| Victor deixa o cartão largado | corrigido: "…como se alguém tivesse saído com pressa" | casos/caso1.js:27 |
| Livro de toxicologia "poucos minutos" | corrigido: "Age em 15 a 25 minutos." | js/23-minijogos.js:8 |
| "Pense nisso" r_v sem resposta | corrigido: "Que prova do escritório pode dizer o que foi queimado?" (sem citar prova que o jogador ainda não tem) | js/02-casos-lista.js:7 |
| "Diário de bordo criptografado" | corrigido: "Diário trancado" | casos/caso1.js:30 |
| Horários sem fonte | já ok em maior parte: TL 21:30, 22:20 e PT 21:30 têm fonte em pergunta. Os PT "22:30 Viu Victor" (Clara) e "22:30 Acesso ao laboratório" (Victor) já foram trocados por "—" no ajuste de caso5-extras.js:45-47. Eleanor "viu Victor" também já estava corrigido ali | casos/caso5-extras.js:43-47 |
| PIN c1 (1809) | resolvível, e a dica na arte e na lupa já bate | js/02-casos-lista.js:5 |

## Precisa da Lary (não decidi)
1. **Álibis de Eleanor e Clara** (AL vazio): precisam de álibi curto verificável por prova de hora ou lugar. É decisão de enredo.
2. **Horário de serviço da Clara**: PT diz 22:15 "Serviu a camomila", o álibi diz "Serviu às 22h20", e q_c1 diz que preparou às 22h10 e a bandeja ficou sozinha às 22h14. Qual é a hora certa?
3. **Reconstrução do c1** (js/16, passo 3: "22:50, chamada falsa"): a prova intercom registra 22h14. É hora de texto da cena, e mexo se a Lary confirmar.
4. Quanto à reconstrução do c0, a fala da Marta "viu Lúcio às 20h10" e o TL mostram "20:10", enquanto o `original/` ainda tem "20:00". Ignorei o `original/`, que é histórico.

## Fora do escopo dos arquivos (motor, não corrigido aqui)
Os achados do motor, como `toAn` e `roomDone` que ignoram o item trancado, a mensagem do mandado e o botão do tutorial, ficam em `js/08` e `js/11`. Não os alterei, porque são arquivos compartilhados fora de c0/c1.

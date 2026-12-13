# Correções c2 (O Último Ato) e c3 (A Última Safra)

Teste: `node tools/teste-casos.js http://localhost:8767` passa (0 falhas). Único aviso nestes casos: Cronologia 21:10 de A Última Safra (ver dúvidas).

## O Último Ato
| Achado | Situação | Onde |
|---|---|---|
| ALTA livro de chaves com dia errado e sem R. Maia | já ok (páginas "Sábado", R. Maia 19:05, H. Valadão 20:40) | js/23-minijogos.js:7 |
| Contradição de Célia sem apoio (rail_bolts) | corrigido: CT agora usa a chave de boca; PT passou a citar c:wrench | casos/caso2.js:46 |
| "Chave" para duas coisas | corrigido: "chave de boca" na ferramenta (pergunta q_c3, resumos, deduções, CT, palpite pb). A fala gravada r_m não foi tocada | casos/caso2.js:27,12,38-39,46; casos/palpites.js:24-26 |
| Célia exposta cedo | corrigido: ligação r_b agora só depois de q_b3 (relatório do cofre) | casos/caso2.js:49 (EVW) |
| Reconstrução celebra o lenço | corrigido: passo 4 usa o livro de chaves (epílogo "provas que fecharam o caso" passa a mostrar keylog em vez do lenço) | js/16-cutscenes.js:79 |
| Laudo das porcas "Nenhuma fita de marcação" | precisa da Lary (ver dúvida 1) | casos/caso2.js:36 |
| Resumo de q_m1 com 20h30 | corrigido | casos/caso2.js:4 |
| Horários sem fonte | corrigido: PT marina (20:30 → —), caio 20:52 → 20:30 (mesa de luz), beatriz 20:40 → —, rogério recibo 20:38; TL 20:40 agora com fonte c:keylog. caio 16:30 (q_k2) e célia 17:30 já estavam ok | casos/caso2.js:37,46 |
| Marina sem álibi | precisa da Lary (álibi) | casos/caso2.js:46 (AL) |
| 12 "Pense nisso" | corrigido: ficaram 6 (q_k1, keylog, q_c1, q_b4, q_r4, cue_log). Atenção: S.th guarda índices, então um jogo salvo em andamento pode mostrar um aviso trocado | casos/caso2.js:46 |

## A Última Safra
| Achado | Situação | Onde |
|---|---|---|
| ALTA "álibi perfeito" de Helena | já ok (TH já diz "As amostras param entre 21h03 e 21h11") | casos/caso3.js:40 |
| Palpite cita exaustor antes do painel | já ok: pa só fala da planilha; pb (21h05) só dispara após q_r2, que exige o painel | casos/palpites.js:29-34 |
| Sala de controle citada antes de abrir | corrigido em q_h3 ("disjuntor do exaustor lá embaixo, nos tanques"); a DD já não cita a sala | casos/caso3.js:6 |
| Augusto sem CT / Sofia sem dedução | corrigido: CT q_a1 × taça (glass) e DD nova q_s1\|q_a4 (NT 16 → 17) | casos/caso3.js:41, 32-33, 37 |
| "Chave" para três coisas | corrigido: "disjuntor" para a força (nome da prova, laudo, DD, DH, fala de Augusto). Chave de manutenção nº 3 e cadeado já estavam coerentes | casos/caso3.js:24,30,32-33,21 |
| Reconstrução "Madrugada" | corrigido: "Noite, 21h30" | js/16-cutscenes.js:80 |
| Prova central só na rodada 5 | precisa da Lary (mexe na ordem dos locais) | casos/caso3.js (LO, LOCT) |
| Transcrição do gravador entrega Rui | não feito: o texto é a transcrição do áudio gravado (assets/voz/c3_gravador.mp3) | casos/caso3.js:37 |
| Ligação r_h repete o paper | não feito: texto com voz gravada (c3_r_h) | casos/caso3.js:34 |
| Horários sem fonte | corrigido: TL 22:09 já tem a hora no laudo do disjuntor; PT rui 21:10, augusto 21:00 e 20:55 viraram "—" | casos/caso3.js:41 |
| TL 21:10 cadeado | precisa da Lary (ver dúvida 3) | casos/caso3.js:31 |
| "Rasgou o rascunho" | corrigido: "recusou o rascunho" | casos/caso3.js:20 |
| Sofia e Augusto sem álibi | precisa da Lary (álibi) | casos/caso3.js:41 (AL) |

## PINs
c2 (1998) e c3 (2005): resolvíveis, nada a corrigir.

## Dúvidas para a Lary
1. c2: o laudo das porcas diz "Nenhuma fita de marcação", mas a deducão r_k|rail_bolts depende dessa frase. Tirar a frase deixa a dedução sem prova. Mover a informação para outro laudo, ou aceitar?
2. c2/c3: o vídeo final (c2_b5, reconstrução) pode ainda mostrar o lenço; a legenda agora fala do livro de chaves. Conferir o vídeo.
3. c3: qual é a fonte da hora 21:10 do cadeado (Cronologia)? A prova não traz hora. Sugestões: usar 21:08 ou tirar a hora.
4. c3: antecipar o painel (rodada 3 ou 4) exige reordenar locais. Quer fazer?
5. c3: gravador (transcrição com RUI) e ligação r_h só mudam regravando o áudio.
6. c2/c3: álibi de Marina, Sofia e Augusto.

# Mapa de pistas: caso_01 "A Bike da Garagem" (revisão da rodada 2)

Scripts: `teste-casos.js` rodou (0 falhas, 12 avisos), mas só joga os casos registrados em `casos/`; o caso t1 não está lá. `checar-caso.js ... t1` responde "não encontrado". Logo, nenhum dos dois cobre este caso. Análise estática do JSON e leitura do motor rápido (`js/26-rapidos.js`).

## Pistas: o que libera e o que revela
| Pista | O que a libera | O que revela |
|---|---|---|
| p1 Cadeado cortado | início | Alicate de corte comum; fiapo azul (avental de Neide); porta de serviço sem arrombamento e chaves com a zeladora. Aponta Neide e Wesley, não Fábio. |
| p7 Registro da portaria | Wesley q1 | Wesley na garagem 14h08-14h15 com alicate. Pista falsa forte. |
| p3 Histórico do app | Wesley q2 (cita p7) | Álibi: 3 entregas no Água Verde, 14h30-16h, cobre 15h12. |
| p4 Comprovante da consulta | Neide q2 (cita p1) | Álibi: clínica 14h20-17h40. |
| p2 Registro do elevador | Fábio q1 | Subsolo aberto às 15h12 com o cartão de Fábio, volta ao 7º às 15h24. Contradiz A2. |
| p6 Ordem de serviço | Fábio q2 (cita p2) | Serviço só no 7º andar; derruba a desculpa A3. |
| p5 Anúncio da bike | Fábio q3 | Bike identificada por adesivo, arranhão e série; vendedor com o número de Fábio; dívida (motivo). |
| Palpite pa (abrir o caderno) | caderno | Aponta Wesley (errado). |
| Palpite pb (ter p2) | p2 | Aponta Fábio (correto); texto cita só o registro. |

## Contagem de pistas
- Contra Fábio: perfil ("conhece cada canto"), p2, p6, p5, A2/A3/A4 desmentidas, pb = 6 a 7, todas depois de interrogá-lo.
- Contra Wesley: perfil (briga), pa, p7 (garagem com alicate), A0 "rodando na rua" desmentida = 4. Desmontada por p3.
- Contra Neide: perfil (chaves, reclamações), fiapo e chaves em p1 = 3. Desmontada por p4.
- Equilíbrio aceitável. Os problemas abaixo vêm do motor, não do roteiro.

## Resultado: REPROVADO

## Problemas
1. **`exige_prova` não existe no motor.** `js/26-rapidos.js` (`rqAsk`, `rqOn`) nunca lê o campo: todas as perguntas aparecem desde o início, em qualquer ordem. Assim o jogador vê "A portaria mostra o senhor na garagem às 14h08" (Wesley q2) e "O registro mostra o elevador abrindo no subsolo às 15h12 com o seu cartão" (Fábio q2) sem ter p7 nem p2. Quebra a regra "pergunta que cita prova exige essa prova" e entrega a resposta (spoiler). Onde: `interrogatorio.wesley[1]`, `interrogatorio.fabio[1]`, motor. Responsável: agente de motor/código (implementar a trava) ou, se o motor não mudar, agente de roteiro (reescrever as perguntas sem citar provas).
2. **Fábio q3 sem motivação e pulável.** "O senhor vende coisas pela internet?" não decorre de nada que o jogador tenha (p6 não fala de venda ou dívida). Com o item 1, p5 sai na primeira rodada e apresenta o motivo antes da contradição. Se `exige_prova` passar a valer, ainda falta uma pista prévia de dívida ou venda. Onde: `interrogatorio.fabio[2]`, `provas[p5]`. Responsável: agente de roteiro.
3. **Culpado em uma pergunta.** Fábio q1 é livre e libera p2 de imediato, e pb dispara. O jogador fecha o caso sem ver p7, p3 e p4, e a pista falsa de Wesley (p7) só pesa se ele interrogar Wesley primeiro. Opção: pb só depois de os outros dois terem sido interrogados, ou p2 vir de Fábio q2. Onde: `interrogatorio.fabio[0]`, `palpites_parceiro[pb]`. Responsável: agente de roteiro.
4. **Menor:** p5 cita "o boletim" de Davi, que não é prova do caderno. A1 e A0 são registradas e nunca usadas. Responsável: agente de roteiro.
5. **Lacuna de verificação.** Profissão do culpado (técnico de elevadores) não aparece como culpado em outros casos (busca em `casos/*.js`, só "elevador" em citações de cartão). O nome Wesley existe em outro caso como "Wesley Prates"; sobrenome diferente, mas conferir a regra de personagens distintos. Responsável: revisor de conteúdo.

## Sem problema
- Sem ano real; adultos (29, 58, 34, 27).
- Sem suspeito tardio nem ligação.
- Álibis só mudam com prova: Wesley (p7), Fábio (p2, p6).
- p2 agora nomeia Fábio; p6 está ligada a Fábio q2 (corrigido).
- Sem dependência circular: p1(início) -> Neide q2/p4; Wesley q1 -> p7 -> q2 -> p3; Fábio q1 -> p2 -> q2 -> p6 -> q3 -> p5. Toda prova é alcançável.
- Caso tem solução: A2 contra p2.

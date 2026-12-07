# Mapa de pistas: caso_01 "A Bike da Garagem" (revisão final, rodada 3)

Scripts: `teste-casos.js` rodou (0 falhas, 12 avisos, todos de outros casos). `checar-caso.js ... t1` responde "não encontrado": t1 não está registrado em `casos/` (de propósito, o caso de teste não mexe no jogo). Os dois scripts não cobrem este caso, então a verificação foi estática (JSON + `js/26-rapidos.js` + `js/29-parceiro.js`).

Motor: todas as perguntas aparecem desde o início, em qualquer ordem. `libera_prova` põe a prova no caderno; `disponivel` só é lido para provas sem `libera_prova` (p2 = `apos_p4`, resolvido por `rqOn`).

## Pistas: o que libera e o que revela
| Pista | O que a libera | O que revela |
|---|---|---|
| p1 Cadeado cortado | início | Alicate comum, fiapo azul, chaves da zeladora, janela 14h40-15h30. Aponta Gilson (alicate) e Neide (fiapo/chaves). |
| p7 Registro da portaria | Gilson q1 | Gilson na garagem 14h08-14h15 com alicate. Pista falsa. |
| p3 Histórico do app | Gilson q2 | Álibi: 3 entregas no Água Verde, 14h30-16h, cobre 15h12. |
| p4 Comprovante da consulta | Neide q2 | Álibi: clínica 14h20-17h40. |
| p2 Registro do elevador | aparece sozinho ao ter p4 (`apos_p4`) | Subsolo às 15h12 com o cartão de Fábio, volta ao 7º às 15h24. Contradiz A2. |
| p6 Ordem de serviço | Fábio q1 | Serviço só no 7º andar (reforça A2). |
| p5 Anúncio da bike | Fábio q2 | Bike identificada, número de Fábio, dívida (motivo). Contradiz A4. |
| Palpite pa | abrir o caderno | Aponta Gilson (errado). |
| Palpite pb | ter p2 | Aponta Fábio (correto); cita só o registro e o cartão. |

## Cadeia até a solução
Neide q2 -> p4 -> p2 (+pb) ; Fábio q1 (A2) ; Confirmar contradição Fábio + A2 + p2 ; acusar Fábio. Tudo alcançável, sem ciclo. Perguntas que citam algo: Neide q2 cita o fiapo (p1, que é de início). Nenhuma cita p2, p3, p4, p5, p6 ou p7 nem horário que o jogador ainda não tenha.

## Contagem de pistas
- Contra Fábio: perfil, A1 (fala de Neide), p2, p6, p5, pb, A4 desmentida = 6 a 7. As decisivas (p2, p5) só vêm depois de passos próprios.
- Contra Gilson: perfil, pa, p7, alicate em p1 = 4. Desmontada por p3 (álibi).
- Contra Neide: perfil, fiapo e chaves em p1 = 3. Desmontada por p4.
- Fábio tem mais pistas, mas a maioria só aparece depois de interrogá-lo, e há três falsas com álibi. Aceitável.

## Resultado: APROVADO

## Avisos (não reprovam)
1. Caminho único ao culpado: p2 só chega por Neide q2 (-> p4 -> p2). Gilson só leva a becos de álibi (p7, p3), úteis como contraste, mas sem rota alternativa. Responsável: roteirista, se quiser uma segunda rota.
2. Fábio q2 ("Comentaram que o dinheiro anda curto...") não é travada: pode ser feita antes de Neide q1, e "comentaram" fica sem origem. Também entrega p5 (o número de Fábio) sem passar por Neide. Não quebra a regra de provas (A1 é fala, não prova) nem a solução, porque a contradição exige p2. Opção: trocar por pergunta neutra ("O senhor faz algum trabalho extra?"). Responsável: roteirista.
3. p2 entra no caderno sem toast "Nova prova" (vem de `apos_p4`). Só visual, limitação do motor.
4. Dúvida em aberto à Lary (já em `andamento.json`): Fábio guardou a bike na casa de máquinas e a levou no fim do expediente.
5. Nomes e profissão do culpado não aparecem em outros casos (busca em `casos/` e `js/`).

## Sem problema
- Sem ano real; adultos (29, 58, 34, 27).
- Sem suspeito tardio nem ligação.
- Álibis só mudam com prova (Gilson com p7 e p3; Neide com p4; Fábio com p2).
- Janela do crime coerente: foto 14h40, Gilson sai 14h15, Neide na clínica de 14h20, Fábio sobe 15h24.

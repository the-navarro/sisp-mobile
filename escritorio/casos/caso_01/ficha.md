# Caso 01 (TESTE DO ESCRITÓRIO)

Modo: rápido (modelo: caso "O Perfil Falso" em `casos/rapidos.js`).
Briefing da Lary: teste do escritório de agentes com um caso simples. Tema: sumiu a bicicleta elétrica de um entregador, guardada na garagem de um prédio em Curitiba (PR). Três suspeitos, uma contradição clara com uma prova, pistas falsas com álibi forte. Sem ano real. Personagens adultos (aprendiz de 18 a 24 anos se houver).
IMPORTANTE (teste): NÃO mexer nos arquivos do jogo (`casos/`, `js/`, `assets/`). Escreva tudo em `escritorio/casos/caso_01/` (dados no formato rápido, em `dados_rapido.json`). Este caso não vai para a main.

## Resumo
"A Bike da Garagem": na terça à tarde, a bicicleta elétrica do entregador Ítalo Gouveia (27) sumiu do bicicletário do subsolo do Edifício Araucária, no Batel, em Curitiba. A bike é reconhecível (adesivo de estrela, arranhão no guidão, número de série do boletim). O cadeado estava inteiro às 14h40 (foto de Ítalo no grupo do prédio, citada em p1 e no resumo) e cortado às 15h30: essa é a janela do crime. Foi cortado com alicate de corte comum.

## Culpado e motivo
Fábio Lemos, técnico de elevadores. Endividado, desceu ao subsolo às 15h12 com o cartão do elevador, cortou o cadeado, subiu com a bike no elevador social (voltou ao 7º andar às 15h24) e a escondeu na casa de máquinas; anunciou-a na quarta. O anúncio (p5) traz a dívida e identifica a bike. Contradiz "nem desci até a garagem" (A2) com o registro do elevador (p2), que nomeia o cartão dele. Indício prévio de dinheiro apertado: fala de Neide (q1).

## Suspeitos
- gilson: Gilson Arruda, 29, entregador rival, 4º andar. Pista falsa: portaria o mostra na garagem às 14h08 com alicate (p7); álibi forte pelo aplicativo (p3, das 14h30 às 16h).
- neide: Neide Kowalski, 58, zeladora. Pista falsa: fiapo azul e chaves da porta de serviço (p1); álibi forte pela clínica (p4, 14h20 às 17h40).
- fabio: Fábio Lemos, 34, técnico de elevadores. Culpado.

## Provas
- p1 Cadeado cortado (início; alicate comum, fiapo azul, chaves da zeladora, janela 14h40 a 15h30)
- p2 Registro do elevador (disponível após p4; Neide q2 aponta o painel): prova da contradição, nomeia Fábio
- p3 Histórico do aplicativo (Gilson q2): álibi
- p4 Comprovante da consulta (Neide q2): álibi
- p5 Anúncio da bike (Fábio q2): venda, dívida e identificação da bike
- p6 Ordem de serviço (Fábio q1): só 7º andar
- p7 Registro da portaria (Gilson q1): pista falsa

## Ordem de revelação
Sem campo `exige_prova` (o motor não trava perguntas); nenhuma pergunta cita prova que o jogador ainda não tem.
1. p1 no início. Palpite errado do parceiro (pa) aponta Gilson.
2. Gilson q1 (A0) libera p7; q2 (pergunta neutra) libera p3. Neide q1 (A1, comenta que o técnico do elevador está sem dinheiro); q2 libera p4 e, em cadeia, p2.
3. p2 faz o palpite pb aparecer (só cita o registro e o cartão). Fábio q1 (A2, libera p6) fecha a contradição A2 x p2.
4. Fábio q2 (pergunta motivada pela fala de Neide; A4) libera p5 (motivo).

Observação: a ordem das perguntas é livre, mas p2 e o palpite pb só aparecem depois de Neide q2. Gilson (p7, p3) não é exigido pelo motor para chegar a p2; ele é guiado pela dica e pelo palpite pa. DÚVIDA: como Fábio saiu do prédio com a bike (escondida na casa de máquinas e retirada no fim do expediente) é uma explicação nova em `solucao.como`; a Lary confirma?

DÚVIDA RESOLVIDA (Lary): Fábio escondeu a bike na casa de máquinas e a levou no fim do expediente.

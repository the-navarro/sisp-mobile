# Caso 01 (TESTE DO ESCRITÓRIO)

Modo: rápido (modelo: caso "O Perfil Falso" em `casos/rapidos.js`).
Briefing da Lary: teste do escritório de agentes com um caso simples. Tema: sumiu a bicicleta elétrica de um entregador, guardada na garagem de um prédio em Curitiba (PR). Três suspeitos, uma contradição clara com uma prova, pistas falsas com álibi forte. Sem ano real. Personagens adultos (aprendiz de 18 a 24 anos se houver).
IMPORTANTE (teste): NÃO mexer nos arquivos do jogo (`casos/`, `js/`, `assets/`). Escreva tudo em `escritorio/casos/caso_01/` (dados no formato rápido, em `dados_rapido.json`). Este caso não vai para a main.

## Resumo
"A Bike da Garagem": na terça à tarde, a bicicleta elétrica do entregador Davi Nunes (27) sumiu do bicicletário do subsolo do Edifício Araucária, no Batel, em Curitiba. O cadeado foi cortado com alicate profissional.

## Culpado e motivo
Fábio Lemos, técnico de elevadores. Endividado, desceu ao subsolo às 15h12 com o cartão do elevador, cortou o cadeado e vendeu a bike na quarta; o anúncio (p5) traz a dívida ("preciso quitar uma dívida até sexta") e identifica a bike pelo adesivo, arranhão e série de Davi. Contradiz "nem desci até a garagem" (A2) com o registro do elevador (p2), que nomeia o cartão dele.

## Suspeitos
- wesley: Wesley Prado, 29, entregador rival, 4º andar. Pista falsa: portaria o mostra na garagem às 14h08 com alicate (p7); álibi forte pelo aplicativo (p3).
- neide: Neide Kowalski, 58, zeladora. Pista falsa: fiapo azul e chaves da porta de serviço (p1); álibi forte pela clínica (p4).
- fabio: Fábio Lemos, 34, técnico de elevadores. Culpado.

## Provas
- p1 Cadeado cortado (início; alicate comum, fiapo azul, chaves da zeladora)
- p2 Registro do elevador (Fábio q1): prova da contradição, nomeia Fábio
- p3 Histórico do aplicativo (Wesley q2, exige p7): álibi
- p4 Comprovante da consulta (Neide q2, exige p1): álibi
- p5 Anúncio da bike (Fábio q3, exige p6): venda, dívida e identificação da bike
- p6 Ordem de serviço (Fábio q2, exige p2): só 7º andar
- p7 Registro da portaria (Wesley q1): pista falsa

## Ordem de revelação
1. p1 no início. Palpite errado do parceiro aponta Wesley.
2. Wesley q1 libera p7; q2 (exige p7) libera p3. Neide q1 sem prova; q2 (exige p1) libera p4.
3. Fábio q1: A2, libera p2 (contradição fecha). Palpite pb (só cita o registro).
4. Fábio q2 (exige p2): A3, libera p6. Fábio q3 (exige p6): A4, libera p5 (motivo).

Observação: o campo `exige_prova` nas perguntas é convenção deste caso de teste (o formato rápido de `casos/rapidos.js` não o usa). Profissão do culpado conferida só por busca de palavras.

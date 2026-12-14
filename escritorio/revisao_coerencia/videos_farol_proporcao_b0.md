# Farol Branco (e5): proporção da Dora (b2 a b5) e revelação no b0

Arquivos: `assets/v/e5_b0.mp4/.jpg`, `e5_b2..b5` (cópia em `escritorio/casos/caso_02/videos/`), `conferencia_dora_proporcao.png` (régua de cabeças, retrato, figuras femininas de e3, antes e depois de b2 a b5). b1 não foi refeito.
Motor: `videos/motor/v2/lib.js` (medidas `MEDIDAS.fem`, conversão `femMao/femPe/femMaoInv`, `dora()`), `scenes.js` (b0 e toques em b2/b5), `motor/som.py` (b0), `montar.sh` (pôster do b0 aos 7,6 s). `js/16-cutscenes.js`: e5_b0..b5 de v=5 para v=6 (linha do `VV`).

## 1. Proporção
- Cabeça do retrato intacta e do mesmo tamanho em pixels. Régua na folha: antes 6,9 cabeças, depois 6,1 (hair ao pé).
- Figura inteira 12% mais baixa na tela. Tronco do quadril ao pescoço 32 para 29 un; pernas 48 para 39,5 un (cerca de 46% da altura); braço 30,4 para 28,8 un (dedos caem na parte alta da coxa), ombros 6,3 para 6,0.
- Membros mais finos (coxa, canela, braço, antebraço), luvas 21% menores, botas menores. Mantidos: cintura, ombros estreitos, quadril, rabo de cavalo, macacão ajustado, contorno de luz no b5, passos do b4 (altura do passo reduzida em proporção às pernas).
- Os alvos de mãos e pés das cenas (escritos na escala antiga) passam por uma conversão dentro de `juntas()`. Contatos com objetos (botão DESLIGA no b5, botão do rádio no b2) usam a conversão inversa e continuam batendo.
- Cenários, títulos, ações, tempos e sons de b2 a b5 inalterados.

## 2. b0 (9 s)
- 0 a 1 s título e cartões apagados; 1,0 a 4,6 s seis cartões acendem a cada 0,6 s (Graça, Lauro, Dora, Irene, Gastão, Bernardo), com nome.
- 4,55 a 5,2 s: tudo escurece um pouco e um feixe varre os cartões.
- 5,2 s (mesmo instante do `reveal` em `cutTimer`): clarão curto, foco sobre a Dora com anel dourado e vinheta que escurece os outros; cartão cresce 1,72x, nome "DORA FALCÃO" em destaque. De 5,2 a 9,0 s fica parada, com zoom lento (1,02 para 1,09), pulso do anel e do halo, grão e poeira.
- Trilha: cliques discretos nos cartões, zumbido grave subindo e passagem de ar na tensão, batida grave a 62 Hz mais acorde curto (lá menor) em 5,2 s. Pico -4,5 dB, média -26 dB.
- Pôster aos 7,6 s (já na revelação, fora do fade).

## Medidas
450x800, 24 fps, 9/7/7/7/9 s; b0 247 KB, b2 165, b3 203, b4 234, b5 235. `tools/teste-casos.js` em localhost:8793: 0 falhas, 7 avisos antigos (cronologia/laudo).

## Autocrítica
- A figura lê como mulher adulta e baixa, mais próxima de e2/e3 que antes. Mas não é "normal" de verdade: a cabeça do retrato é grande por exigência (6,1 cabeças), então tem ar estilizado; as pernas continuam abertas em A em b3 e b5, o que as alonga visualmente.
- Em b3 Dora está mais perto da câmera que o Capitão, então na tela ela ainda não fica "claramente mais baixa" que a silhueta dele; em altura de mundo ela fica abaixo (a figura caiu 12% e não foi reescalada). Se a Lary quiser a diferença visível, é preciso afastar Dora na cena ou aumentar o Capitão.
- Dora não alcança o botão LIGA no b5 (já era assim; a mão aponta para ele). Não mexi na ação.
- b0: a revelação tem 3,8 s, mas o fade de preto padrão dos últimos 0,6 s escurece o fim; o quadro totalmente claro e legível vai até 8,4 s (3,2 s). Não ouvi a trilha; só medi.
- O foco é rápido (0,9 s de movimento do cartão): o anel e o cartão ainda se acomodam logo depois da batida.

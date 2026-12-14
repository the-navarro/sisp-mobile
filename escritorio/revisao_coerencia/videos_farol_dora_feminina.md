# Farol Branco (e5): corpo da Dora feminino, b2 a b5

Arquivos: `assets/v/e5_b2..b5.mp4/.jpg` (cópia em `escritorio/casos/caso_02/videos/`), `conferencia_dora_feminina.png` (antes, depois e retrato).
Motor: `videos/motor/v2/lib.js` (`juntas` com `fem`, `dora()` reescrita), `scenes.js` (só os objetos da Dora em b2 a b5), `dora_fem_img.py` (recortes do busto), `img/dora_cabeca_600.png`, `img/dora_rabo_600.png`.
`js/16-cutscenes.js`: só as seis entradas e5_b0..b5 de ?v=4 para ?v=5 (b0 e b1 não foram refeitos, só a versão).

## O que mudou no corpo
- Ombros estreitos (mais que o quadril), cintura marcada (cinto na cintura), quadril visível, tronco que afunila.
- Pernas e braços mais finos; luvas 14% menores; botas mais finas; coxa e canela afinadas.
- Pescoço fino (o do busto); cabeça do busto, mesmo rosto, 6% maior, ancorada no pescoço.
- Macacão com mangas arregaçadas (dobra na metade do antebraço, pele abaixo), cordão e crachá.
- Rabo de cavalo em peça separada, atrás da cabeça, com giro de até 2 a 3 graus (balanço ligado ao movimento e às ações).
- Quadril com leve balanço lateral nas cenas paradas (b2, b3, b5).
- b4: passo mais marcado (pé sobe 13 unidades em vez de 11, quadril desloca para o lado do passo, corpo sobe um pouco mais, balanço do rabo no ritmo do passo).
- b5: contorno de luz fino (dilatação da silhueta em azul-claro) para ler no escuro.

## Mantido
Cenários, títulos, ações, tempos, trilha (áudio copiado do vídeo anterior, sem recodificar), dimensões 450x800, 24 fps, durações 7, 7, 7 e 9 s. Capitão, voz, textos de enredo e `js/03-estado.js` não foram tocados.

## Medidas
- Tamanhos: b2 166 KB, b3 206 KB, b4 236 KB, b5 237 KB (todos abaixo de 500 KB).
- `tools/teste-casos.js` em `http://localhost:8792`: 0 falhas, 7 avisos que já existiam (cronologia e laudo de outros textos do enredo).

## Limites e dúvidas
- Conferido em folha (antes e depois, zoom e retrato) e em quadros cheios; não ouvi a trilha nem vi o jogo rodando.
- DÚVIDA: em b4 Dora continua subindo no mesmo lugar da tela (a escada gira); os passos estão alternados e com mais elevação, mas se a Lary achar que ainda parece "andar no lugar", o próximo passo é deslocar Dora na tela junto com a escada.

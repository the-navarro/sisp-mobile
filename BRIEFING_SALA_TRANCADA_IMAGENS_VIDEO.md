# Briefing de imagens e vídeo: A Sala Trancada (caso comum, Santos)

São 10 arquivos:
- 3 de capa: capa, miniatura e cartão;
- 4 cenários;
- 1 van, que aparece numa câmera;
- 2 da intro: o vídeo e a trilha dele.

O vídeo da intro é feito no Claude fora do Code, como nos outros casos comuns. Não tem áudio de voz aqui: as ligações têm um briefing separado.

## Regras (valem para todas as imagens)

- **Ilustração pintada,** como as dos outros casos do SISP. Nada fotográfico ou realista.
- **Sem pessoas.** Os personagens aparecem nos retratos do jogo. No máximo, uma silhueta pequena no fundo, só quando indicado.
- **Sem texto legível** em nenhuma imagem: nem títulos, nem placas, nem lombadas com letras, nem etiquetas. O jogo escreve o que for preciso.
- **Sem ano real** em nenhum lugar da imagem.
- **Cada cenário é novo.** Não repita móveis nem a composição dos cenários de outros casos.
- **Provas não entram nos cenários.** O jogo desenha as provas por cima, então os cenários precisam de **superfícies livres**, indicadas abaixo.

---

## 1. Capa, miniatura e cartão (sem texto, tom noir)

**Tom noir:**
- quase tudo no escuro, com pretos profundos;
- uma luz forte e única;
- sombras longas e contraluz;
- pouca saturação, com tons de cinza-azulado e grafite.

**Cor de destaque:** o dourado quente de papel antigo e de lampião.

**A cena:**
- A Sala Rara de uma biblioteca antiga, à noite.
- No centro, uma vitrine de vidro com a tampa aberta e **vazia**, só com o veludo escuro e o contorno claro de onde ficavam os objetos.
- Um único feixe de lanterna entra pela porta, ao fundo, e ilumina a vitrine.
- Estantes altas de madeira escura nas laterais, com lombadas sem letras.
- Uma porta pesada, entreaberta, no fundo.
- Sem pessoas.

| Arquivo | Tamanho | Composição |
|---|---|---|
| `capa_c9.webp` | 600 × 900 (vertical) | A vitrine no terço do meio. O **terço de baixo fica escuro e vazio**, porque é onde o jogo escreve a etiqueta, o título e o local. A faixa do topo também fica escura, para o cabeçalho. |
| `mini_c9.webp` | 960 × 540 (horizontal) | Só a cena, com a vitrine mais para a direita. |
| `cartao_c9.webp` | 1152 × 375 (faixa larga) | Cena à direita. **Os 40% da esquerda ficam escuros e vazios**, porque o jogo escreve o título ali. |

O código `c9` é provisório. Se mudar, aviso antes.

---

## 2. Os 4 cenários

**Tamanho:** 1440 × 920 (horizontal), arquivo `.webp`. Aproximadamente o último terço da imagem é o chão.

Estilo de cenário: ilustração pintada, **iluminação mais legível** do que a da capa. A cena precisa ser vista com clareza, porque o jogo coloca provas por cima.

### `c9_loc_mesa.webp` · Delegacia, mesa de provas
Uma mesa de madeira escura de delegacia, sob uma luminária de abajur verde. Na parede, um grande mapa antigo de Santos sem letras, com alfinetes. Ao lado, um armário de arquivo de aço, uma janela com persiana e a noite de Santos, com o mar ao longe.
- **Livre:** o centro da mesa (celular e livro de registro) e uma ponta da mesa.

### `c9_loc_sala.webp` · Sala Rara da biblioteca
O interior da sala. No centro, a vitrine de vidro, **vazia** e com a tampa aberta. Na parede ao lado da porta, um teclado de alarme com luz verde. Estantes altas de madeira, com lombadas sem letras. Uma estante baixa com uma pasta de couro preta, esquecida. Uma luminária de lampião.
- **Livre:** o tampo da vitrine (livro de registro), a parede do teclado do alarme e o tampo da estante baixa (a pasta preta).

### `c9_loc_atelie.webp` · Ateliê de restauro
Uma oficina de restauro de papel. Uma bancada inclinada de madeira, com uma lupa articulada e frascos de cola e de pigmento. Prateleiras com rolos de papel e mapas enrolados. Uma pia de aço. Uma câmera pequena de segurança, no canto do teto. Luz de uma lâmpada de mesa.
- **Livre:** a bancada de restauro (mapa), uma mesa ao lado (caderno de trabalhos) e a parede abaixo da câmera.

### `c9_loc_portaria.webp` · Portaria e guarita dos fundos
O interior de uma guarita pequena, no fundo do casarão. Um balcão com um monitor de câmera e um quadro de chaves numeradas. Uma janela grande dá para a rua dos fundos molhada, com um poste e uma lixeira grande de metal. Uma cadeira de vigia e uma garrafa térmica.
- **Livre:** o balcão (livro da guarita e monitor), o chão perto da lixeira (caixa de arquivo) e o monitor da câmera.
- **Sem a van** na rua: ela aparece na prova da câmera.

---

## 3. A van

### `c9_van.webp` · 960 × 720
Uma van branca de carga, vista de lado, estacionada numa rua estreita de paralelepípedo, à noite, sob um poste fraco. **Sem placa legível** (a placa está suja e escura) e sem nome na lateral. Atrás, o muro de um casarão histórico e uma pequena sombra de silhueta no banco do motorista.

---

## 4. A intro (o vídeo e a trilha)

Vai para o Claude fora do Code, que já faz os vídeos dos outros casos.

**Arquivos:**
- `c9_intro.mp4`
- `c9_intro.jpg`, um quadro aos 3 segundos, usado como pôster
- `c9_intro.m4a`, a trilha

**Formato do vídeo:** vertical 9:16, **450 × 800 px** ou maior, 24 fps, H.264, `yuv420p`, `faststart`, **sem som**, **9,6 segundos**, com menos de 1 MB.

**O que acontece:** o vídeo parte da **capa sem texto**, que vou mandar junto.
1. **0 a 0,6 s:** fade a partir do preto.
2. **0,6 a 5,4 s:** a cena fica parada, com uma aproximação lenta (uns 7% de zoom). Detalhe vivo e discreto: poeira no feixe da lanterna, ou o lampião tremendo.
3. **5,4 a 8,6 s:** o texto aparece aos poucos, na parte de baixo:
   - o número do inquérito, em letras pequenas e espaçadas, num azul-lavanda claro, com uma linha fina embaixo;
   - o título do caso, em letra serifada grande e creme;
   - o local, em maiúsculas pequenas e cinza.
4. **8,6 a 9,6 s:** o vídeo escurece, quase até o preto.

No topo, desde o começo, em letras pequenas e espaçadas: **SISP · SISTEMA DE INVESTIGAÇÃO POLICIAL**.

**Importante:** o aplicativo corta as laterais do vídeo em telas estreitas. Mantenha o texto nos **70% centrais** da largura.

**Os textos:**
- Número: `INQUÉRITO Nº 561`
- Título: `A Sala Trancada`
- Local: `BIBLIOTECA NÁUTICA EUNICE PAIVA`

**A trilha (`.m4a`):**
- 9,6 segundos, sem voz, AAC.
- Tom noir: um drone grave, uma nota de piano ou de cordas e um toque mais forte aos 5,4 s, quando o título aparece.
- O clima é de silêncio pesado, de sala trancada.
- Termina baixando junto com o fade final.

---

## Depois de gerar

Me envie os arquivos com esses nomes, pode ser num zip:

| Arquivo | O que é |
|---|---|
| `capa_c9.webp` | Capa |
| `mini_c9.webp` | Miniatura |
| `cartao_c9.webp` | Cartão |
| `c9_loc_mesa.webp` | Cenário: delegacia |
| `c9_loc_sala.webp` | Cenário: Sala Rara |
| `c9_loc_atelie.webp` | Cenário: ateliê |
| `c9_loc_portaria.webp` | Cenário: portaria |
| `c9_van.webp` | A van |
| `c9_intro.mp4` | Vídeo da intro |
| `c9_intro.jpg` | Pôster da intro |
| `c9_intro.m4a` | Trilha da intro |

Enquanto isso, monto o caso com cenários desenhados no código e troco quando chegarem.

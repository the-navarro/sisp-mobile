# Briefing de imagens e vídeo: O Quiosque em Chamas (linha do tempo, Santos)

São 10 arquivos:
- 3 imagens de capa: capa, miniatura e cartão;
- 5 provas em imagem;
- 1 vídeo da câmera e o quadro de pôster dele.

Não tem áudio.

## Regras para todas as imagens

- **Ilustração pintada,** como as dos outros casos do SISP. Nada fotográfico ou realista.
- **Sem pessoas reconhecíveis.** Só uma silhueta, quando indicado.
- **Capa, miniatura e cartão: sem nenhum texto.** O jogo escreve o título, a etiqueta e o local depois, com a fonte das capas antigas.
- **As provas têm texto,** porque são documentos. Escreva exatamente o que está indicado, em português do Brasil.
- **Sem ano real** em nenhuma data. Use só o dia da semana e a hora.

---

## 1. Capa, miniatura e cartão (sem texto, tom noir)

**Tom noir:**
- quase tudo no escuro, com pretos profundos;
- uma luz forte, que aqui é o próprio fogo, e uma segunda luz fraca;
- sombras longas e contraluz;
- pouca saturação, com tons de cinza-azulado e grafite.

**Cor de destaque:** o laranja do fogo. Só ele se destaca.

**A cena:**
- Um quiosque de praia em chamas, à noite, visto de frente a partir da areia.
- O telhado de palha e a estrutura de madeira já estão cobertos de fogo, com faíscas subindo.
- A luz alaranjada se reflete na areia molhada e no mar, ao fundo.
- No primeiro plano, a silhueta de um poste e uma fita de isolamento esticada.
- Chuva fina ou fumaça espessa, sem nenhuma pessoa.
- **Sem letras:** nem nome no quiosque, nem placa, nem letreiro.

| Arquivo | Tamanho | Composição |
|---|---|---|
| `capa_t5.webp` | 600 × 900 (vertical) | O quiosque no terço do meio. O **terço de baixo fica escuro e vazio**, porque é onde o jogo escreve a etiqueta, o título e o local. A faixa do topo também fica escura, para o cabeçalho. |
| `mini_t5.webp` | 960 × 540 (horizontal) | Só a cena, com o quiosque mais para a direita. |
| `cartao_t5.webp` | 1152 × 375 (faixa larga) | Cena à direita. **Os 40% da esquerda ficam escuros e vazios**, porque o jogo escreve o título ali. |

---

## 2. As 5 provas em imagem

**Tamanho:** 800 × 600, fundo transparente ou um fundo neutro de mesa escura. Cada prova é um documento visto de cima, um pouco inclinado, com sombra suave, como as de A Noite do Blackout.

### `t5_f1_bilhete_onibus.png`
Um bilhete de ônibus de viagem, em papel térmico, com um carimbo da rodoviária ao lado.
- Rodoviária: `RODOVIÁRIA DE SANTOS`
- Passageiro: `DIRCEU GALVÃO`
- Destino: `SÃO PAULO`
- Saída: `SÁB 19:50`
- Embaixo, um carimbo azul: `EMBARCADO 19:50`

### `t5_f2_corrida_aplicativo.png`
A tela de um celular com o resumo de uma corrida de aplicativo, em fundo claro.
- Título: `Resumo da corrida`
- Origem: `Praia do Gonzaga`
- Destino: `Boqueirão`
- Saída: `21:34`
- Passageira: `Zuleica C.`
- Ao lado, um mapa simples com uma linha de trajeto.

### `t5_f4_nota_posto.png`
Uma nota fiscal de posto de gasolina, em papel térmico estreito.
- Cabeçalho: `POSTO ORLA SANTISTA`
- Linha do produto: `GASOLINA COMUM · 5,0 L · EM GALÃO`
- Hora: `22:24`
- Cliente: `RUBENS SARAIVA`
- Total: `R$ 36,50`
- Destaque a hora e o produto com um marca-texto amarelo.

### `t5_f6_registro_bombeiros.png`
Uma folha de registro de ocorrência do Corpo de Bombeiros, com um brasão simples no topo, sem texto nele.
- Título: `REGISTRO DE OCORRÊNCIA · INCÊNDIO`
- `Chamado: 22:58`
- `Início estimado: 22:52`
- `Foco: cozinha`
- `Acelerante: sim (gasolina)`
- `Porta dos fundos: aberta com chave`
- `Chaves existentes: 3`
- Uma assinatura embaixo, ilegível.

### `t5_f7_registro_portao.png`
Uma listagem de portaria de condomínio impressa, com uma linha destacada.
- Título: `PORTARIA · CONDOMÍNIO SOL DE SÃO VICENTE`
- Quatro linhas de entrada de veículos, com a coluna da placa **toda borrada**, só a de Rubens visível pelo nome:
  - `22:41  morador  apt 31`
  - `22:58  visitante`
  - `23:20  RUBENS SARAIVA · apt 82`, **destacada em amarelo**
  - `23:44  morador  apt 14`

---

## 3. O vídeo da câmera

Vai para o Claude fora do Code, o que já faz os vídeos.

**Arquivos:**
- `t5_camera_predio.mp4`
- `t5_camera_predio.png`, um quadro do vídeo usado como pôster

**Formato:** 480 × 360 (4:3), 24 fps, H.264, `yuv420p`, `faststart`, sem som, **8 segundos**.

**O que a câmera mostra:**
- Uma câmera de segurança fixa no prédio em frente, vista de cima, em tom escuro e dessaturado, com um pouco de granulado.
- No quadro, a lateral e os fundos do quiosque, com a porta dos fundos fechada, a calçada molhada e um poste.
- No canto superior esquerdo, o texto `CAM 2 · PRÉDIO EM FRENTE`.
- No canto inferior direito, um relógio que passa de `22:44:50` até `22:45:30`, junto com o vídeo.
- Uma bolinha vermelha de gravação, no canto superior direito.

**A ação:**
1. **0 a 2 s:** a rua vazia. Só a chuva fina e o brilho do poste.
2. **2 a 5 s:** uma figura entra pela esquerda, de costas ou de lado, de camisa polo escura, com um galão na mão direita. O relógio grande no pulso aparece brevemente quando a mão passa sob o poste.
3. **5 a 6,5 s:** ela destranca a porta dos fundos e entra. A porta fecha.
4. **6,5 a 8 s:** a rua vazia de novo. No fim, uma luz alaranjada fraca aparece numa janela do quiosque.

**Importante:** a cara não pode aparecer. O que identifica a pessoa é o relógio grande no pulso e a camisa polo escura.

---

## Depois de gerar

Me envie os arquivos com esses nomes, pode ser num zip:

| Arquivo | O que é |
|---|---|
| `capa_t5.webp` | Capa |
| `mini_t5.webp` | Miniatura |
| `cartao_t5.webp` | Cartão |
| `t5_f1_bilhete_onibus.png` | Prova f1 |
| `t5_f2_corrida_aplicativo.png` | Prova f2 |
| `t5_f4_nota_posto.png` | Prova f4 |
| `t5_f6_registro_bombeiros.png` | Prova f6 |
| `t5_f7_registro_portao.png` | Prova f7 |
| `t5_camera_predio.mp4` | Vídeo da câmera |
| `t5_camera_predio.png` | Pôster do vídeo |

Enquanto isso, eu monto o caso com desenhos meus e troco quando os arquivos chegarem.

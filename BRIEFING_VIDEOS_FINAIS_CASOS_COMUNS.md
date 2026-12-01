# Briefing de vídeos: o fim dos casos comuns (para o Claude, fora do Code)

Quando o jogador acusa o culpado certo, o jogo passa uma sequência de 7 telas: reconhecimento, prisão, quatro cenas de reconstrução e o desfecho. Seis dessas telas são vídeos curtos. Os casos comuns antigos já têm os seus. **Faltam os vídeos dos três casos comuns novos:** O Número Novo, O Celular Encontrado e A Sala Trancada.

Hoje o jogo usa vídeos provisórios, feitos por mim com uma aproximação lenta sobre os cenários. Quando os seus chegarem, troco.

## O que enviar

Para cada caso, 6 vídeos e 6 pôsteres, num total de **36 arquivos**:

| Arquivo | O que é | Duração |
|---|---|---|
| `<caso>_b0.mp4` e `.jpg` | Fila de reconhecimento | 9 s |
| `<caso>_b1.mp4` e `.jpg` | A prisão: o rosto do culpado e a ficha | cerca de 8 s |
| `<caso>_b2.mp4` e `.jpg` | Reconstrução 1 de 4 | 7 s |
| `<caso>_b3.mp4` e `.jpg` | Reconstrução 2 de 4 | 7 s |
| `<caso>_b4.mp4` e `.jpg` | Reconstrução 3 de 4 | 7 s |
| `<caso>_b5.mp4` e `.jpg` | Reconstrução 4 de 4 | cerca de 8,8 s |

Os códigos dos casos são `c7` (O Número Novo), `c8` (O Celular Encontrado) e `c9` (A Sala Trancada). O `.jpg` é um quadro do vídeo, aproximadamente aos 2 segundos, usado como pôster enquanto o vídeo carrega.

## Formato

- **Vertical 9:16,** **450 × 800 px** (pode ser maior, desde que 9:16 e menos de 500 KB cada).
- 24 fps, H.264, `yuv420p`, `faststart`, **sem áudio**.
- Fade a partir do preto no começo e para o preto nos últimos 0,6 s.

## O que vem neste pacote

Uma pasta por caso (`c7`, `c8`, `c9`), com tudo o que aparece nos vídeos:
- `retratos/`: os retratos dos suspeitos, em PNG, **na ordem da fila** (o número no nome do arquivo é a posição). O culpado está marcado no mapa de cada caso.
- `cenarios/`: os cenários das reconstruções, em 1440 × 920.
- `provas/`: as provas que ganham o círculo laranja, em PNG com fundo transparente.
- `fila_<caso>.png`: um painel com todos os suspeitos lado a lado, como referência para a fila.

Use esses arquivos como a **aparência oficial** dos personagens, dos lugares e dos objetos. Se algo precisar mudar para animar, mantenha o cabelo, a roupa e as cores.

Os vídeos antigos dos outros casos (`c5_b0` a `c6_b5`) ficam como referência de estilo e não vêm neste pacote.

## Referência

Os vídeos de A Falsificação na Galeria (`c6_b0` a `c6_b5`), de A Última Vitrine (`c5_b0` a `c5_b5`) e dos outros casos comuns, que estão no projeto em `assets/v/`.

## Regras

- **Estilo:** animação vetorial plana, noir, como nos vídeos antigos. **Sem pessoas realistas:** as pessoas das reconstruções são **silhuetas pretas** com contorno de luz.
- **Sem legendas nem títulos** nos vídeos, exceto o texto da ficha do preso em `b1`. O jogo escreve por cima: o título "FILA DE RECONHECIMENTO", a pergunta "Quem fez isso?", o "MEIO" e o "MOTIVO", o horário e a legenda de cada reconstrução.
- **Reserve o terço de baixo** de cada vídeo para a legenda do jogo: nada importante nessa faixa, e o fundo fica escuro.
- **A prova em destaque** aparece, em cada reconstrução, num **círculo laranja** (`#eaa73c`, linha de 3 px), no estilo dos vídeos antigos.
- **Sem ano real.**
- **Margem de segurança:** o aplicativo corta as laterais do vídeo em telas estreitas. Mantenha tudo o que importa (rostos, fichas, provas, silhuetas) nos **80% centrais** da largura.

## Como são os 6 vídeos (vale para os três casos)

**`b0` · Fila de reconhecimento (9 s)**
1. Uma parede escura de delegacia, com **linhas horizontais de altura** (como numa fila de reconhecimento) e **pó no ar**.
2. Os suspeitos entram em fila, lado a lado, **numerados** de 1 em diante, com uma plaquinha numerada embaixo de cada um. Cada um tem o **retrato** do personagem (a descrição da roupa e do cabelo está no caso, abaixo).
3. A câmera vai se aproximando devagar. Aos 4 s, o **culpado** é iluminado por um foco e destacado com uma borda dourada. Os outros escurecem um pouco.
4. Aos 7 s, a câmera para no culpado.

**`b1` · A prisão (cerca de 8 s)**
1. Começa num **close do rosto** do culpado, vazio de expressão, com uma gota de suor na têmpora, sobre um fundo de listras de luz (como atrás de um vidro de sala de interrogatório).
2. A câmera recua devagar.
3. Aos 5 s, o rosto vira uma **ficha branca de polaroide**, com o número do inquérito, o nome e a função do culpado. Aos 6,5 s, um carimbo vermelho **PRESO**, inclinado, cai sobre a foto.

**`b2` a `b5` · Reconstrução (7 s cada)**
1. Uma **cena do caso**, desenhada em tom noir, com um **cone de luz** vindo do alto e **poeira no ar**.
2. Uma ou duas **silhuetas** executam a ação descrita abaixo.
3. Quando a ação acontece, a **prova** da cena aparece destacada pelo círculo laranja, e fica até o fim.
4. Termina com a câmera quase parada na prova.

---

# O Número Novo (`c7`)

**Inquérito:** nº 412

**Culpado:** Danilo Assis, dono da assistência Cell Fix.

**Cor de destaque:** azul-petróleo (a cor da assistência técnica do Danilo).

**Mapa dos arquivos deste caso:**

| Vídeo | Cena | Arquivos do pacote |
|---|---|---|
| `c7_b0` | Fila de reconhecimento | `retratos/` (todos), `fila_c7.png` |
| `c7_b1` | A prisão | `retratos/04_danilo.png` |
| `c7_b2` | Sábado, 22h10 | `cenarios/c7_loc_cellfix.jpg`; `provas/notebook.png` |
| `c7_b3` | Sábado à noite | `cenarios/c7_loc_cellfix.jpg`; `provas/chips.png` |
| `c7_b4` | Domingo, 9h12 | `cenarios/c7_loc_casa.jpg`; `provas/celvo.png`, `provas/ligacao.png` |
| `c7_b5` | Domingo, 10h50 | `cenarios/c7_loc_marcio.jpg`; `provas/pix.png` |


### `c7_b0` · fila de reconhecimento

Os **8 suspeitos**, nesta ordem, com o culpado em destaque. Os retratos estão na pasta `c7/retratos/`, e o painel de referência da fila é o arquivo `fila_c7.png`.

1. **Kaique Souza**, neto da vítima, 20 anos. Cabelo castanho cacheado, faixa branca na testa, camisa verde.
2. **Rosângela Souza**, a Tia Rô, filha da vítima, 52 anos. Cabelo ruivo curto, óculos redondos, suéter azul.
3. **Cristiane Belém**, manicure, dona do salão, 31 anos. Cabelo preto com franja longa, brincos grandes, avental rosa.
4. **Danilo Assis**, dono da assistência Cell Fix, 34 anos. Cabelo curto e escuro, barba por fazer, camiseta preta e crachá vermelho no pescoço. **É o culpado.**
5. **Márcio Vieira Lima**, dono da conta que recebeu os Pix, 19 anos. Boné azul, colete laranja de entregador.
6. **Euclides Mota**, o Tio Clides, marido da Rô, 55 anos. Boné de pesca dourado, barba grisalha por fazer, colete verde-oliva de pescador.
7. **Larissa Mota**, filha da Rô e prima do Kaique, 24 anos. Rabo de cavalo castanho, cílios marcados, batom rosa, vestido azul-petróleo e colar.
8. **Anderson Sodré**, atendente da Cell Fix, 22 anos. Cabelo curto e escuro, sardas, colete azul de loja.

Com 8 pessoas, o tamanho de cada uma na fila precisa ser menor do que nos casos de 5 e 6 suspeitos. Mantenha todas legíveis, com o número embaixo.

### `c7_b1` · a prisão

A ficha branca da polaroide diz:
- `Inquérito nº 412`
- **Danilo Assis**
- Dono da assistência Cell Fix

### `c7_b2` · reconstrução 1 de 4

- **Cena:** Assistência técnica Cell Fix.
- **Quando:** Sábado, 22h10.
- **Prova em destaque:** Notebook da bancada.
- **O que acontece:** Uma silhueta de homem de pé na bancada da assistência técnica, de costas, com um notebook aceso à frente. A tela mostra uma barra de progresso de cópia enchendo. Do lado, um celular com a tela quebrada ligado a um cabo. A prova (notebook) ganha o círculo laranja no fim.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "Com o celular da Cris na bancada para trocar a tela, Danilo copia o WhatsApp dela para o notebook. Ali está o áudio de sete minutos da Tia Rô, com a vida da família Souza."

### `c7_b3` · reconstrução 2 de 4

- **Cena:** Assistência técnica Cell Fix.
- **Quando:** Sábado à noite.
- **Prova em destaque:** Gaveta de chips.
- **O que acontece:** A mesma silhueta abre a gaveta de chips, tira um chip da fila e o coloca num celular. Um relógio no canto avança de 22h para 23h. A prova (gaveta de chips) ganha o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "Ele ativa um chip da gaveta, o de final 4477. Na quinta, já tinha alugado a conta do Márcio por trezentos reais."

### `c7_b4` · reconstrução 3 de 4

- **Cena:** Casa da Dona Lurdes (onde o golpe aconteceu).
- **Quando:** Domingo, 9h12.
- **Prova em destaque:** Celular da Dona Lurdes e Gravação da ligação.
- **O que acontece:** A sala da Dona Lurdes: uma silhueta pequena de senhora no sofá, com o celular na mão; o cachorro Paçoca ao lado. Do celular sobem balões verdes de conversa. Uma tela de tablet ao fundo mostra um campo de futebol. As provas (celular da Dona Lurdes e gravação da ligação) ganham o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "Com o Kaique em campo, ao vivo, o "número novo" entra no grupo. Cita o Paçoca e a viagem. Liga da loja, com a campainha tocando ao fundo. A Dona Lurdes faz três Pix."

### `c7_b5` · reconstrução 4 de 4

- **Cena:** Casa do Márcio.
- **Quando:** Domingo, 10h50.
- **Prova em destaque:** Comprovante de transferência.
- **O que acontece:** O quarto do Márcio: uma silhueta de rapaz de boné sentado na cama, com o celular carregando. No celular, números de dinheiro passam de uma conta para outra em setas. A prova (comprovante) ganha o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "O dinheiro cai na conta do Márcio e é repassado para a empresa de Danilo. Os outros treze chips esperavam as próximas famílias."

---

# O Celular Encontrado (`c8`)

**Inquérito:** nº 508

**Culpado:** Gustavo Arantes, personal trainer da academia.

**Cor de destaque:** laranja (a cor da academia).

**Mapa dos arquivos deste caso:**

| Vídeo | Cena | Arquivos do pacote |
|---|---|---|
| `c8_b0` | Fila de reconhecimento | `retratos/` (todos), `fila_c8.png` |
| `c8_b1` | A prisão | `retratos/05_gustavo.png` |
| `c8_b2` | Duas semanas antes, 19h10 | `cenarios/c8_loc_academia.jpg`; `provas/livro.png` |
| `c8_b3` | Quinta, 22h41 | `cenarios/c8_loc_ponto.jpg`; `provas/camfarm.png` |
| `c8_b4` | Quinta, 23h | `cenarios/c8_loc_avo.jpg`; `provas/bolsa.png`, `provas/rastreador.png` |
| `c8_b5` | Sexta | `cenarios/c8_loc_academia.jpg`; `provas/carrogu.png` |


### `c8_b0` · fila de reconhecimento

Os 5 suspeitos, na ordem, e o culpado em destaque:

1. **Fátima Rezende**, mãe da Yasmin, 55 anos.
2. **Igor Viana**, namorado da Yasmin, 27 anos.
3. **Breno Saulo**, ex-colega de faculdade, 29 anos.
4. **Yasmin Rezende**, analista de publicidade e vítima, 24 anos.
5. **Gustavo Arantes**, personal trainer da academia, 33 anos. **É o culpado.**

### `c8_b1` · a prisão

A ficha branca da polaroide diz:
- `Inquérito nº 508`
- **Gustavo Arantes**
- Personal trainer da academia

### `c8_b2` · reconstrução 1 de 4

- **Cena:** Academia Corpo em Forma.
- **Quando:** Duas semanas antes, 19h10.
- **Prova em destaque:** Livro da recepção.
- **O que acontece:** A recepção laranja da academia: uma silhueta de homem careca de barba, de costas, tira uma chave do quadro de chaves. Num canto, uma aula de spinning ao fundo, em silhueta. A prova (livro da recepção) ganha o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "Durante a aula de spinning, Gustavo pega a chave reserva do armário 14 e costura um rastreador no forro da bolsa da Yasmin."

### `c8_b3` · reconstrução 2 de 4

- **Cena:** Ponto de ônibus da Av. Brasil.
- **Quando:** Quinta, 22h41.
- **Prova em destaque:** Câmera da farmácia.
- **O que acontece:** O ponto de ônibus de noite, na chuva: uma silhueta de moça correndo da esquerda para a direita, um celular caindo no banco. Do outro lado da rua, faróis de um sedã escuro. A prova (câmera da farmácia) ganha o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "A Yasmin vê o sedã de novo e corre. O celular cai no banco do ponto. Gustavo para do outro lado da rua e escreve do chip pré-pago."

### `c8_b4` · reconstrução 3 de 4

- **Cena:** Casa da avó, na Praça do Coreto Azul.
- **Quando:** Quinta, 23h.
- **Prova em destaque:** Bolsa da Yasmin e Rastreador do forro.
- **O que acontece:** A casa da avó, com o coreto azul pela janela: uma silhueta de moça sentada na poltrona abraçada à bolsa. O forro da bolsa brilha com um pontinho. As provas (bolsa e rastreador) ganham o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "Ela se esconde na casa da avó, ao lado do coreto azul. O rastreador continua no forro, mostrando a ele onde ela está."

### `c8_b5` · reconstrução 4 de 4

- **Cena:** Academia Corpo em Forma.
- **Quando:** Sexta.
- **Prova em destaque:** Carro do Gustavo.
- **O que acontece:** O estacionamento da academia à noite: o sedã escuro de lado, a porta do carona aberta e uma silhueta de homem pegando um chip no porta-luvas. A prova (carro) ganha o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "No porta-luvas do sedã QPF-2B17, o chip do "Sem nome"."

---

# A Sala Trancada (`c9`)

**Inquérito:** nº 561

**Culpado:** Ernesto Valadares, avaliador de livros raros.

**Cor de destaque:** dourado (a cor do papel antigo e do lampião).

**Mapa dos arquivos deste caso:**

| Vídeo | Cena | Arquivos do pacote |
|---|---|---|
| `c9_b0` | Fila de reconhecimento | `retratos/` (todos), `fila_c9.png` |
| `c9_b1` | A prisão | `retratos/05_ernesto.png` |
| `c9_b2` | Quinta | `cenarios/c9_loc_sala.jpg`; `provas/pasta.png` |
| `c9_b3` | Domingo, 19h10 | `cenarios/c9_loc_portaria.jpg`; `provas/livrog.png` |
| `c9_b4` | Segunda, 1h52 | `cenarios/c9_loc_sala.jpg`; `provas/vitrine.png`, `provas/regalarme.png` |
| `c9_b5` | Segunda, 2h45 | `cenarios/c9_loc_portaria.jpg`; `provas/caixaarq.png`, `provas/celer.png` |


### `c9_b0` · fila de reconhecimento

Os 5 suspeitos, na ordem, e o culpado em destaque:

1. **Caetano Paiva**, neto da fundadora, 29 anos.
2. **Leandro Sabino**, restaurador de papel, 41 anos.
3. **Nilson Peçanha**, vigia noturno, 55 anos.
4. **Sabrina Marques**, estagiária da biblioteca, 21 anos.
5. **Ernesto Valadares**, avaliador de livros raros, 63 anos. **É o culpado.**

### `c9_b1` · a prisão

A ficha branca da polaroide diz:
- `Inquérito nº 561`
- **Ernesto Valadares**
- Avaliador de livros raros

### `c9_b2` · reconstrução 1 de 4

- **Cena:** Sala Rara da biblioteca.
- **Quando:** Quinta.
- **Prova em destaque:** Pasta de couro preta.
- **O que acontece:** A Sala Rara com a vitrine ainda cheia. Uma silhueta de homem de blazer, com uma pasta preta embaixo do braço, fotografa os cinco itens com o celular. A prova (pasta preta) ganha o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "O Ernesto fotografa os cinco itens da vitrine para o "seguro" e já os anuncia num catálogo de leilão, com o lote 31."

### `c9_b3` · reconstrução 2 de 4

- **Cena:** Portaria e guarita dos fundos.
- **Quando:** Domingo, 19h10.
- **Prova em destaque:** Livro da guarita.
- **O que acontece:** A guarita dos fundos: uma silhueta de homem de blazer assinando o livro da guarita, de dia (a luz entra pela janela). Depois, ele desaparece por uma porta lateral. A prova (livro da guarita) ganha o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "Ele entra na guarita e assina a entrada. Escondido na casa, espera a noite, o vigia e o código do Leandro, que decorou olhando por cima do ombro dele."

### `c9_b4` · reconstrução 3 de 4

- **Cena:** Sala Rara da biblioteca.
- **Quando:** Segunda, 1h52.
- **Prova em destaque:** Vitrine central e Registro do alarme.
- **O que acontece:** A Sala Rara, à noite e às escuras: uma silhueta de homem diante do teclado de alarme, digitando. A vitrine abre e é esvaziada. Uma segunda silhueta passa caixas para fora pela porta dos fundos. As provas (vitrine e registro do alarme) ganham o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "Com o código do Leandro, desliga o alarme, esvazia a vitrine e entrega as peças a uma van branca, na rua dos fundos."

### `c9_b5` · reconstrução 4 de 4

- **Cena:** Portaria e guarita dos fundos.
- **Quando:** Segunda, 2h45.
- **Prova em destaque:** Caixa de arquivo e Celular esquecido.
- **O que acontece:** A guarita à noite: uma van branca sai pela janela, ao fundo. Uma silhueta larga uma caixa de arquivo na lixeira e se afasta, deixando um celular sobre o balcão. As provas (caixa e celular) ganham o círculo laranja.
- **A legenda que o jogo escreve por cima (não pinte no vídeo):** "A van sai. Ele larga a caixa na lixeira, esquece o celular no balcão da guarita e vai embora a pé."

---

## Depois de gerar

Me envie os 36 arquivos com esses nomes, pode ser num zip por caso:
- `c7_b0` a `c7_b5`, cada um com `.mp4` e `.jpg`;
- `c8_b0` a `c8_b5`, cada um com `.mp4` e `.jpg`;
- `c9_b0` a `c9_b5`, cada um com `.mp4` e `.jpg`.

Se um caso for ficar de fora, avise, que o provisório continua nele.

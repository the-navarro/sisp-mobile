# Bíblia visual: Caso 02, A Noite do Farol Branco (premium e5, Santos)

Fonte: `escritorio/casos/caso_02/ficha.md` (inteira, com "Decisões da CEO"). Quem segue esta bíblia: `avatares` (PDX), `provas` (provas e cenários), `capa`, `videos`. Quem a revisa: `diretor-arte`.

## 1. Estilo
- **Noir ilustrado**, chapado, sem textura fotográfica, sem realismo. Traço limpo, contorno suave, luz dramática só na luz de cena e no fundo.
- Noite de cais: sombra grande, pouca luz, sempre uma fonte visível (lâmpada, feixe, lanterna de cabeça).
- Nenhum ano real nas datas da história (usar "sábado", "domingo", "quarta", "sexta").
- Nenhum texto na capa.

## 2. Paleta do caso (própria, sem verde-azulado)
Não usar a paleta verde-azulada de A Bike da Garagem nem de O Celular Encontrado.

| Papel | Cor | Hex |
|---|---|---|
| Céu e sombra (base) | azul-noite | `#0b1626` |
| Cais e paredes frias | azul-petróleo (azul, sem verde) | `#17364f` |
| Feixe do farol | âmbar | `#f2b24a` (halo `#ffd27a`) |
| Lâmpadas internas (adega, escada) | âmbar fundo | `#c8862a` |
| Metal (gerador, chave, cesto) | cinza-chumbo | `#5a6270` |
| Lama de sal e espuma | branco-sal | `#d9d3c4` |
| Luva e círculo de prova | laranja | `#ff7a1a` |
| Painel DESLIGA (só casa de máquinas) | vermelho-escuro | `#8a1f1a` |

**Regra de cor:** o laranja (`#ff7a1a`) é reservado para as luvas e para o círculo das provas. Nenhum retrato usa laranja de roupa de destaque, para não apontar ninguém.

## 3. Personagens (descrição fixa)

Cada personagem tem idade, cabelo, roupa, acessório, altura, fundo e a sugestão de tokens do renderer (`js/14-retratos.js`). A altura vale para o vídeo. No retrato (busto), a altura não existe como parâmetro, só a proporção da cabeça e dos ombros.

Nenhum deles repete idade, cabelo, roupa e fundo de um caso já feito (conferido contra `15_catalogo_casos.md` e contra todos os `PDX` de `casos/*-extras.js`, `dupla-arte.js`, `corrida.js`, `reservado-*-arte.js` e `js/14-retratos.js`).

### 3.1 Dora Falcão (culpada), 44
- **Cabelo:** castanho-escuro `#3a2414`, preso para trás em trança curta (token `rabo`, lê como trança presa).
- **Pele:** morena queimada de sol (`sk #b9825c`, `sh #94643f`).
- **Roupa:** camisa de linho azul-clara `#8fb9cf` (token `tee`; não usar `uniform`, que cairia no mesmo visual da Denise Cardoso, c d1, 44).
- **Acessório:** crachá "Sinalização Náutica" no cordão (`lanyard`), brinco de âncora (`earr`), cicatriz fina na sobrancelha (`scar`).
- **Altura:** média-alta, magra, postura reta.
- **Fundo:** azul-petróleo `#0f3440` (`bg ['#0f3440','#05161c']`). Nenhum laranja.
- **Olhos e boca:** olhos pretos atentos (`almond`), roda o canto do lábio, boca fechada (sem sorriso).
- **Tokens sugeridos:** `e:'almond', n:'pointed', b:'straight', hs:'rabo', ex:['scar','lanyard','earr']`, sem barba, sem bigode.

### 3.2 Graça Meireles (pista falsa), 53
- **Cabelo:** grisalho platinado `#e0dcd4` em chanel (`bob`).
- **Roupa:** blazer verde-musgo `#56683c` (`blazer`) sobre blusa clara.
- **Acessório:** colar de pérolas (`pearl`), batom vinho `#7a1f3a` (`lipstick:#7a1f3a`), crachá "Diretora" (`lanyard`).
- **Altura:** média, postura de anfitriã.
- **Fundo:** vinho bem escuro `#2e0e1a` (`bg ['#2e0e1a','#12050a']`).
- **Sorriso:** de anfitriã (`smile`).
- **Óculos:** a ficha pede óculos de aro vermelho. **Não existe token de óculos no renderer** (`shades` é óculos escuro e não serve). Ver pendência P1.
- **Tokens sugeridos:** `e:'round', n:'button', b:'arch', hs:'bob', ex:['pearl','lipstick:#7a1f3a','smile','lanyard']`, sem barba, sem bigode.

### 3.3 Nelson Cardim (pista falsa), 43
- **Cabelo:** cabeça raspada (`bald`).
- **Barba:** rala, com fios brancos, cor `#a8a4a0` (`stubble`). Não usar `beard` nem `longbeard`.
- **Roupa:** jaqueta náutica amarela `#f2c94c` (`vest`) sobre polo azul-marinho `#1b3566` (em `oc2`).
- **Acessório:** relógio grande de pulso (não há token; ver P2, não usar `wr`, que desenha rugas) e cicatriz na mão (vídeo).
- **Altura:** alto, ombros largos.
- **Fundo:** mostarda escuro `#4a3d12` (`bg ['#4a3d12','#16120a']`).
- **Tokens sugeridos:** `e:'narrow', n:'button', b:'straight', hs:'bald', hc:'#a8a4a0', ex:['stubble'], deco:'keys'`. Sem bigode.

### 3.4 Dr. Gastão Amaral (pista falsa), 59
- **Cabelo:** branco `#f4f2ee` penteado para o lado (`comb`). Não usar `slick`, que cairia no visual do Sérgio Quintela (c5).
- **Bigode:** fino (`mustache`). **Não usar `stache`**, que é bigode grande e cruza o nariz (defeito já visto). Sem barba.
- **Roupa:** terno cinza risca de giz `#50566a` (`suit`), gravata vinho `#5e1a2c` (`oc2`).
- **Acessório:** anel de sinete (`ring`), pasta de couro (vídeo e prova).
- **Altura:** alto, magro, postura ereta.
- **Fundo:** cinza-chumbo `#3c4048` (`bg ['#3c4048','#101216']`).
- **Tokens sugeridos:** `e:'hooded', n:'pointed', b:'sharp', hs:'comb', ex:['mustache','ring','wr'], out:'suit'`. `wr` aqui é ruga, que cabe na idade.

### 3.5 Bernardo Lessa (testemunha-chave), 21
- **Cabelo:** cacheado castanho-claro `#a07a46`, coberto pelo boné.
- **Boné:** ao contrário, vermelho-tijolo `#b8462a` (`hs:'cap', capc:'#b8462a'`).
- **Roupa:** camiseta "GUIA" do Centro Cultural, âmbar escuro `#c8862a` (`tee`).
- **Acessório:** tênis encharcados (vídeo), sardas (`freckles`).
- **Altura:** magro, o mais baixo do elenco masculino (média-baixa).
- **Fundo:** verde-limão musgo `#4a6a1e` (`bg ['#4a6a1e','#131c05']`), o único fundo verde do caso, conforme a ficha.
- **Sem barba e sem bigode.**
- **Tokens sugeridos:** `e:'wide', n:'button', b:'straight', hs:'cap', hc:'#a07a46', ex:['freckles','capc:#b8462a'], out:'tee', oc:'#c8862a'`.
- **Ponto de atenção:** o boné esconde o cacheado. Isto é intencional.

### 3.6 Irene Maciel (viúva do faroleiro), 67
- **Cabelo:** branco-creme `#eeeae0` em coque (`bun`).
- **Roupa:** xale de crochê lilás claro `#c4a8dc` (`shawl`), sem colar.
- **Acessório:** broche de âncora do marido (vídeo), bengala de madeira (vídeo), óculos presos por corrente (ver P1, sem token).
- **Altura:** baixa, curvada de leve.
- **Fundo:** lilás-acinzentado `#4d4a5e` (`bg ['#4d4a5e','#141218']`).
- **Olhar doce e firme:** `smile` leve, olhos `round`.
- **Atenção (P3):** a silhueta "coque branco + xale" lembra a Célia Prado (c2, 71). A diferença está na idade, no fundo e no tom do xale. Se os retratos ficarem parecidos, trocar `shawl` por `sweater` em lilás claro.
- **Tokens sugeridos:** `e:'round', n:'button', b:'arch', hs:'bun', ex:['smile','wr']`. Sem bigode, sem barba.

### 3.7 Capitão Otacílio Vasques (vítima), 72
- **Aparece só em papéis e provas** (ficha). Se houver retrato, usar esta descrição.
- **Cabelo:** grisalho `#b8b4ae`, sob o boné de faroleiro.
- **Barba:** cheia, branca (`longbeard`).
- **Boné:** de faroleiro, azul-marinho `#1f2e4a` (`hs:'cap', capc:'#1f2e4a'`).
- **Roupa:** suéter de lã azul `#2f4f80` (`sweater`).
- **Altura:** alto e curvado (vídeo).
- **Fundo:** azul-noite `#17223a` (`bg ['#17223a','#070a12']`).
- **Atenção:** com `longbeard`, conferir que a boca aparece. A barba não pode cobrir a boca (defeito já visto em outros casos).
- **Tokens sugeridos:** `e:'down', n:'wide', b:'straight', hs:'cap', hc:'#b8b4ae', ex:['longbeard','wr','capc:#1f2e4a'], out:'sweater', oc:'#2f4f80', oc2:'#e8e1d2'`.

### 3.8 Quadro-resumo (para conferir de uma vez)

| Personagem | Idade | Cabelo | Roupa (cor) | Barba/bigode | Fundo |
|---|---|---|---|---|---|
| Dora Falcão | 44 | castanho, trança | camisa azul-clara | nenhum | azul-petróleo |
| Graça Meireles | 53 | platinado, chanel | blazer verde-musgo | nenhum | vinho escuro |
| Nelson Cardim | 43 | raspado | jaqueta amarela | barba rala | mostarda |
| Dr. Gastão Amaral | 59 | branco, penteado | terno cinza | bigode fino | cinza-chumbo |
| Bernardo Lessa | 21 | cacheado (sob boné) | camiseta âmbar | nenhum | verde-limão |
| Irene Maciel | 67 | branco, coque | xale lilás | nenhum | lilás-acinzentado |
| Capitão Otacílio | 72 | grisalho sob boné | suéter azul | barba cheia | azul-noite |

## 4. Cenários (`assets/casos/e5_loc_<id>.webp`, 1440 × 920)

As provas vão em **superfícies livres**, sem cobrir objetos do cenário. Cada cena tem hora e luz.

### 4.1 Salão do museu (`salao`), festa, 19h a 00h
- **Hora da cena:** 22h, antes do brinde. Versão de 00h00: a janela sem feixe.
- **Luz:** lustres âmbar quentes, janela grande para o cais, feixe varrendo a cada 6 s.
- **Elementos:** toalhas brancas, bandeirolas, mesa do brinde, balcão da chapelaria ao fundo.
- **Provas:** `tabua` (cartaz da Capitania no mural, superfície livre à esquerda); `chapelaria` (livro no balcão da chapelaria, superfície livre).

### 4.2 Escada em caracol (`escada`), escada de serviço, 22h45 a 23h20
- **Luz:** uma lâmpada de emergência âmbar fraca no topo; a lanterna de cabeça de quem sobe faz um cone branco. Sombra longa nos degraus.
- **Elementos:** degraus de pedra, corrimão de ferro, portinha de serviço embaixo, cesto do guincho encostado no patamar.
- **Provas:** `lama` (degraus, detalhe escondido, sal e alga em lama clara); `chaveiro` (quadro de chaves na parede ao lado da portinha, superfície livre); `guincho` (cesto no patamar, com sangue diluído e lona azul).

### 4.3 Sala da lanterna (`lanterna`), cena do crime, 00h05 a 00h12
- **Luz:** a lente gigante parada, com **feixe congelado** apontando para o mar, em ângulo fixo. O círculo de luz no chão não gira. Luz de lanternas de convidados, branca-fria, de baixo. Nenhum feixe em movimento.
- **Elementos:** paredes de vidro com a noite lá fora, mesa do faroleiro, freio da lente, painel de rádio na mesa.
- **Provas:** `corpo` (no chão, junto ao freio; é a prova principal, desenhar só na versão com a prova); `diario` (livro aberto na mesa, superfície livre); `base` (detalhe escondido sob a base da lente); `radio` (rádio da Capitania na mesa, com o microfone).

### 4.4 Casa de máquinas (`maquinas`), 00h00 e 00h25
- **Luz:** lâmpada de painel vermelho-escura no painel de comando e luz âmbar de aviso. Metal cinza-chumbo do gerador. Versão de 00h00: indicador do contador apagado, luz de aviso apagada. Versão de 00h25: luz de aviso âmbar acesa de novo.
- **Elementos:** gerador de tubos e volante, bancada com livro de revisão, painel de ferramentas com silhueta pintada, pia com balde.
- **Provas:** `caixa` (painel de comando com LIGA e DESLIGA, superfície livre); `gerador` (livro de revisão na bancada); `chave` (painel de ferramentas, silhueta vazia, superfície livre); `luvas` (balde da pia, luvas laranja de molho, a única cor laranja da cena além do painel).

### 4.5 Adega (`adega`), 23h12 (Bernardo vê pela grade)
- **Luz:** uma lâmpada nua âmbar pendurada, penumbra, sombra das caixas. Vista pela grade do poço do guincho: corrente e lona, luz de lanterna de cabeça de quem puxa.
- **Elementos:** caixas empilhadas de uísque sem nota, porta do túnel na parede do fundo, grade do poço do guincho, marca d'água a 0,90 m.
- **Provas:** `caixas` (topo das caixas, superfície livre; etiqueta de "bebida para a festa"); `porta` (porta do túnel, detalhe escondido: cadeado aberto, sulcos de calcanhar no chão de pedra).

### 4.6 Túnel do contrabando (`tunel`), domingo, 10h30, baixa-mar 10h55 (0,25 m)
- **Luz:** fresta de luz do dia pela boca no cais, cinza-azulada. O resto do túnel é azul-petróleo. Reflexo da água rasa no piso (0,25 m), sem poças fundas.
- **Elementos:** paredes de pedra com sal, marca d'água a 0,90 m, tábua de domingo na entrada, nicho no fundo.
- **Prova:** `nicho` (o caderno de pagamentos, no nicho do fim do túnel). É a última cena antes de `revAbrir()`.

## 5. Detalhe visual da história (três signaturas)

1. **A lanterna parada.** O feixe para à meia-noite e fica congelado num ângulo fixo. Nas cenas da lanterna (4.3 e 4.4), o feixe nunca gira depois de 00h00 até 00h25. Nos vídeos, quando o feixe para, a imagem para também: é a assinatura visual da hora falsa. Nenhum vídeo mostra o feixe girando entre 00h00 e 00h25.
2. **As luvas laranja.** Par de luvas de borracha laranja `#ff7a1a`, com graxa e lama. Aparecem como prova (`luvas`, balde da pia) e no vídeo de Bernardo (b2 a b3, silhueta de luvas e lanterna de cabeça). **Nunca** nos retratos, nos cenários de jogo fora da prova, nem na roupa de algum suspeito.
3. **O túnel.** Piso a 0,30 m, marca d'água a 0,90 m, sal nas paredes, sulcos de calcanhar. A luz do túnel é sempre a da maré: escuro ou fresta de dia. O túnel nunca aparece com luz de lâmpada acesa.

## 6. Provas (tipos e aparência)
- **Livros para folhear** (`tabua`, `chapelaria`, `chaveiro`, `diario`, `gerador`, `diarioi`): papel creme, letra à mão em tinta azul-noite. Cada página tem um destaque (`hl`) numa linha, em âmbar.
- **Digitais** (`caixa`): botões de painel em fundo cinza, pó de digital, marca de borracha laranja só em DESLIGA (a digital é a graxa, não o botão).
- **Detalhe escondido** (`lama`, `base`, `porta`, `chave`): ampliação com fundo escuro e círculo laranja no detalhe.
- **Áudio** (`radio`): aparelho preto de rádio com antena, painel com a luz verde-âmbar de transmissão (a cor do sinal é âmbar, sem verde-azulado).
- **Celular apreendido** (`celular`): tela de celular do Capitão, papel de parede do farol (seção 8), sem marca de fabricante.
- **Vídeo** (`camera`, `videobrinde`, `portao`): quadro de câmera de segurança em cinza, com hora no canto.
- **Círculo laranja** (`#ff7a1a`): marca padrão de prova grande. Cuidado: as luvas também são laranja, mas o círculo é uma linha fina em volta da prova, não um preenchimento.

## 7. Capa (`assets/casos/capa_e5.webp`, cena inteira, sem texto)
- **Cena:** torre branca do Farol Branco na ponta do cais, lanterna acesa. O feixe âmbar corta a névoa azul-noite, e no meio do ar ele **para** num corte reto: a assinatura da lanterna parada.
- **Paleta:** azul-noite dominante, azul-petróleo no cais, feixe âmbar. Nada de verde.
- **Detalhe:** a marina ao fundo, com a lancha de luzes apagadas, e um barco da Capitania no canto.
- **Sem texto na imagem.** O texto é escrito por `tools/capa.py` (ver `BRIEFING_CAPAS_V2.md`).

## 8. Papel de parede do celular
- Cena própria, **abaixo dos ícones** (y ≥ 340 em 780). A cena: farol visto da marina, com o feixe âmbar parado sobre o mar e a silhueta de um barco. Sem rostos, sem texto.

## 9. Vídeos (`b0` a `b5`)
- Pessoas com anatomia: rosto, mãos e corpo corretos, roupa e cabelo iguais ao retrato desta bíblia.
- b0 a b4 (reconstrução): silhuetas escuras com contorno de luz (guia 11). Nos quadros com luvas (b2, b3), só as luvas laranja aparecem, e apenas nas mãos.
- b5 (desfecho): pessoas em cores, com o rosto do retrato.
- Prova grande com círculo laranja (ver seção 6).
- Feixe congelado entre 00h00 e 00h25: se aparece em um quadro, ele não gira.

## 10. Pendências para o time (P) e dúvidas (DÚVIDA)

- **P1 (código, `js/14-retratos.js`): óculos.** Graça (aro vermelho) e Irene (corrente) pedem óculos. O renderer não tem token de óculos de grau. Sem token, sai sem óculos. Se a Lary quiser óculos, o avatares precisa de um token novo; não usar `shades`.
- **P2 (código): relógio de pulso e bengala.** Não há token para o relógio de Nelson, nem para a bengala de Irene. Sem token, saem. A descrição fica só no vídeo.
- **P3 (risco de semelhança):** Irene (67, coque, xale) × Célia Prado (c2, 71, coque, xale). Ver 3.6.
- **P4 (risco de semelhança):** Gastão (59, penteado, bigode, anel, terno) × Sérgio Quintela (c5). Já mitigado com `comb` e fundo cinza-chumbo.
- **P5 (risco de semelhança):** Dora (44, camisa azul) × Denise Cardoso (d1, 44, uniforme azul). Já mitigado com `tee` e `rabo`.

DÚVIDA: as duas primeiras pendências (óculos de Graça e Irene) são de código, fora do que eu edito. Pergunto à Lary: (a) acrescentar um token `glasses` (aro) ao `js/14-retratos.js`, ou (b) aceitar Graça e Irene sem óculos no retrato e deixar os óculos só no vídeo?

## 11. Quem segue o quê
- **`avatares`:** seção 3 (tokens e cores), seção 3.8 (resumo). Barba e bigode: só os tokens listados em cada personagem. **Nunca** `stache` em Gastão, nem `beard` em Nelson. Conferir boca em Capitão (`longbeard`).
- **`provas`:** seções 4 (cenários e luz), 5 (signaturas), 6 (aparência das provas). Superfícies livres, sem sobrepor objetos. Cenário 4.3: feixe parado.
- **`capa`:** seção 7 e seção 2 (paleta). Sem texto na imagem.
- **`videos`:** seções 3 (roupa e cabelo), 5 (luvas e feixe congelado) e 9. Os vídeos de referência dos casos antigos vão anexados no briefing.
- **Todos:** laranja só em luvas e círculo de prova. Nenhum suspeito com laranja de destaque. Nenhum verde-azulado.

## 12. Verificação que o diretor de arte faz depois
- Conferir cada retrato contra a seção 3.8: mesma roupa, cabelo e idade em todo lugar.
- Abrir `tools/_checagem/caso_02/retratos_e_cenarios.png` (se existir) e as imagens de provas e capa. Checar: rosto com boca, barba e bigode sem defeito, mãos e corpo corretos, sem texto na capa, paleta do caso, nada que aponte o culpado.

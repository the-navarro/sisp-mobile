# Mapa de pistas: A Noite do Farol Branco (caso_02, premium e5, Santos)

Revisão do revisor de Falhas, **rodada 3 (última)**, sobre o estado atual de `dados.json` (fonte final), `reservado-e5.js` (idêntico ao JSON), `falas_para_audio.md`, `arte/reservado-e5-arte.js`, `casos/revelacao.js`, `js/47-trilha.js` e `casos/pontes.js`. Regras: `CHECKLIST_CASO.md` e `escritorio/referencias/12_premium__guia.md`. Nada foi editado no jogo nem nos arquivos do caso. Ignorados por instrução: "nº 05/2026", ausência de mídia/registro no jogo e o 240 s do motor.

## Veredito: REPROVADO

Avançou bastante: a arte não nomeia mais a Dora, a Regina saiu das provas, a digital e o rádio foram corrigidos, a linha do tempo está em ordem, as perguntas q_g1, q_d1, q_d2 e o cartão da Dora não citam prova que o jogador não tem, e as contagens batem. Continuam reprovando:

| # | Problema | Onde | Agente responsável |
|---|---|---|---|
| P1 | **Equilíbrio invertido.** As pistas falsas têm 6 pares `alto (pista falsa)` (Graça 2, Lauro 2, Gastão 2), contra 6 pares alto da Dora mais 5 médios e 2 neutros. O guia (`12_premium__guia.md`) manda `baixo (pista falsa)`. | `dados.json` `DDPESO`; `reservado-e5.js` (`J.DDPESO`); ficha, seção "Versão escrita", item "Equilíbrio" (ainda diz "peso médio") | roteirista |
| P2 | **Culpada apontada cedo demais.** O livro da chapelaria, já no 1º local e antes de qualquer pergunta, escreve "Dora Falcão · 1 trouxa · 22h02 / 23h31", e a dica `c:chapelaria` manda pensar "para onde ela foi". As outras três retiradas (Gastão, Lauro, Graça) são só horários. | `dados.json` `interativos.pg.chapelaria`; `TH` (`c:chapelaria`) | roteirista |
| P3 | **Álibi da Dora não muda só em `q_d4` com a prova do gerador.** O álibi do brinde quebra com `videobrinde` (`AL.dora.quebra` = `c:videobrinde`, `CT` C = `q_d4 × videobrinde`). A prova do gerador (`CT` B = `q_d2 × gerador`) já abre a contradição em `q_d2`. Em `q_d4` ela mantém "estava no brinde até a luz apagar". | `dados.json` `AL`, `CT` (B e C), `PT.dora`; ficha, seção "Contradições" | roteirista (decidir a regra) |
| P4 | **Graça: o palco quebra antes de `q_g4`.** `CT` E = `q_g1 × cofre` quebra o palco em `q_g1`, com a prova do cofre, que o jogador tem desde `q_g2`. A regra pedida é só `q_g4`. `AL.graca.quebra` está vazio, então o dado não diz onde o álibi muda. | `dados.json` `CT` (E), `AL.graca` | roteirista |
| P7 | **Caderno sem a décima linha do Farol.** A CEO aprovou `{caso:'e5', txt:'Aviso: o Capitão achou a porta do túnel', val:'R$ 30.000', a:'R.V.'}`. `casos/revelacao.js` ainda tem as 9 linhas. | `casos/revelacao.js` (`cad.linhas`) | integrador |
| P8 | **e5 fora do jogo.** `reservado-e5.js` e `reservado-e5-arte.js` não estão em `index.html`; não há arquivos `e5` em `casos/`; `js/47-trilha.js` mantém Santos com `soon:1` e sem `e5` em `cs`. `checar-caso.js e5` diz "não encontrado" e `teste-casos.js` não joga e5. Então acusação certa, epílogo, túnel e `revAbrir()` não são jogáveis ainda. | `index.html`, `js/47-trilha.js`, `js/41-reservado.js` (gancho `espEpiGo`) | integrador |
| P9 | **Pontos de texto.** (b) Graça diz no celular (21h25) que "a chave da adega fica comigo esta noite, devolvo antes de amanhecer", mas o quadro registra devolução às 22h07. (c) A ficha ainda diz "23 provas" e "19 perguntas" (DÚVIDA técnica 4) e "peso médio" para as falsas, e `r_g` "depois de `q_g3`" (os dados dizem `q_g4`). (d) Dora afirma que "a Graça me mandou ver, às 00h20", e nenhuma prova ou testemunha confirma isso. | `dados.json` `celular.apps.conversas`, `interativos.pg.chaveiro`, `SU.dora.q_d4`; ficha | roteirista |

**Resolvidos desde a rodada 2:** digital da caixa (só existe na arte, `ok:1`, Dora no 2º botão; antes a resposta estava no 1º); transcrição do rádio (agora "porta pesada se fechando", sem pancada); linha do tempo (23h45 vem antes de 23h58); nome da Dora e da Regina na arte e nas provas.

Sem P1 a P4 e P7 a P8, o caso teria solução e um culpado claro. P9 são ajustes de texto.

---

## 0. Estado verificado

| Verificação | Resultado |
|---|---|
| `node tools/teste-casos.js http://localhost:8765` | 0 falhas, 12 avisos (todos de c0 a e4). **e5 não está na suíte.** |
| `node tools/checar-caso.js http://localhost:8765 e5` | "e5: não encontrado" (P8). |
| Simulação de alcance sobre `dados.json` (script local, sem o jogo) | 20 de 20 perguntas; 22 de 22 provas (16 de local e 6 entregues); 20 de 20 pares de dedução; `solveAt` 14 é atingível. |
| Identidade | `reservado-e5.js` `const J` = `dados.json`, campo a campo. |
| Contagens | `TOTAL_Q` 20 = 20 perguntas (4+3+5+3+2+3). `NT` 20 = `DD` 20 = `DH` 20 = `DDPESO` 20. `TOTAL_C` 6 = `CT` 6. `solveAt` 14, `top` 17, `thr` 8, em `dados.json`, `reservado-e5.js` e na ficha ("Números"). |
| Regina como nome | Em `EVCHEFE` (r_regina), `desfecho`, `fail_por` (5 textos) e no guia da chefe. Fora disso só a sigla "R.V." no caderno e o nome da Leonor. **Não aparece** no bilhete, no celular, nos laudos, nos livros nem em `arte/`. |
| Caderno | 9 linhas (`R.V.`), sem a do Farol (P7). |
| Trilha, índice, ligações | Santos com `soon:1`; sem `e5` em `cs`; sem `index.html` (P8). |

Não verificado no jogo (depende de P8): a regra de "acusação errada permite tentar de novo" (o motor dá 3 tentativas, segundo a ficha), o epílogo, o gancho `espEpiGo` e o túnel. A regra de guia confere com os dados: a abertura tem `tabua` e `chapelaria` (duas pistas), a primeira instrução manda abrir o Caderno, e `proximo_passo` cobre os 12 estados. O tempo real (~6 min sem descoberta) só se confirma jogando.

---

## 1. Equilíbrio das pistas

### 1.1 Pares de dedução por suspeito

| Suspeito | Pares | Peso (`DDPESO`) | Contradições (`CT`) | Álibi (`AL`) |
|---|---|---|---|---|
| **Dora** | 11 (`corpo\|tabua`, `diario\|gerador`, `chave\|corpo`, `luvas\|q_b2`, `tabua\|q_d3`, `videobrinde\|q_d4`, `lama\|guincho`, `lama\|chaveiro`, `porta\|guincho`, `caixa\|luvas`, `gerador\|q_d1`) + 2 neutros (`corpo\|radio`, `base\|celular`) | 6 alto + 5 médio (+ 2 alto neutros) | A, B, C | quebra: `videobrinde` |
| Graça | 2 (`caixas\|q_g3`, `cofre\|q_g4`) | 2 alto (pista falsa) | D, E | sustenta: `cofre` |
| Lauro | 2 (`camera\|q_n1`, `tabua\|q_n3`) | 2 alto (pista falsa) | nenhuma | sustenta: `camera` |
| Dr. Gastão | 2 (`portao\|q_w1`, `celular\|q_w2`) | 2 alto (pista falsa) | nenhuma | sustenta: `portao` |
| Bernardo | 1 (`camera\|q_b1`) | 1 alto (CT F; testemunha) | F | quebra: `camera` |
| Irene | 0 | 0 | nenhuma | sustenta: `extrato` |

Com alto = 3 e médio = 2: **Dora 28** (34 com os neutros) contra **18** das três falsas (6 pares alto pista falsa) e 3 de Bernardo. Dora só tem vantagem por volume. Pelo peso que o guia pede (`baixo` = 1), as falsas somam 6 e a diferença fica clara.
**Recomendação (P1):** trocar `alto (pista falsa)` por `baixo (pista falsa)` em `caixas|q_g3`, `cofre|q_g4`, `camera|q_n1`, `tabua|q_n3`, `portao|q_w1` e `celular|q_w2`. Bernardo fica como está, ou como `médio (CT F)`.

### 1.2 Dora fecha todas as contradições?

Sim, no sentido do caso: as três contradições dela (A: túnel, B: luz, C: brinde) levam à hora do crime. As de Graça (D: chave, E: cofre) e a de Bernardo (F: banheiro) se fecham como mentiras menores (desvio, medo). Lauro e Gastão não têm contradição, só álibi com prova. Os pontos P3 e P4 mostram que as contradições de Dora e de Graça quebram o álibi em momentos diferentes do que foi pedido.

### 1.3 Quem é apontado cedo

**Pistas (provas e ligações) que apontam para Dora:**

| Pista | Aponta | Quando chega |
|---|---|---|
| `chapelaria` (trouxa, 22h02) | Dora (nomeada) | 1º local, antes de qualquer pergunta (P2) |
| `chaveiro` (cópia da manutenção de sinalização) | Dora (indireto) | 2º local |
| `celular` (ligação "Gerador (ramal)", 21h12) | Dora (indireto) | 3º local |
| `gerador` (linha das 22h30 em branco) | Dora | 4º local |
| `caixa` (digital de LIGA, `ok:1`) | Dora | 4º local |
| `diarioi` ("o técnico") | Dora (indireto) | entregue em `q_i1` |
| `luvas` (com `q_b2`) | Dora | 4º local |
| `videobrinde` (silhueta sai pela porta da casa de máquinas) | Dora | entregue em `q_b2` |
| Ligação `r_g` (Graça: "a Dora respondeu que ele já tinha subido") | Dora | depois de `q_g4` |
| **Total** | **Dora: 9** | |

**Pistas falsas** (as que apontam outro suspeito):

| Pista | Aponta para | Quando chega |
|---|---|---|
| `chapelaria` (21h47, 21h52, 22h03, 22h08) | Irene, Gastão, Lauro, Graça | 1º local |
| `celular` ("Sozinhos", 20h40; "a chave da adega fica comigo", 21h25) | Gastão, Graça | 3º local |
| `chaveiro` (assinatura G.M., 21h20) | Graça | 2º local |
| `caixas` (assinatura de Graça; código da lancha de Lauro) | Graça, Lauro | adega |
| `camera` (lancha de Lauro; Bernardo sai do quadro) | Lauro, Bernardo | entregue em `q_n1` |
| `portao` (Gastão no portão, 22h12) | Gastão | entregue em `q_w1` |
| `cofre` (administração, 22h12 a 22h58) | Graça | entregue em `q_g2` |
| `extrato` (videochamada) | Irene (álibi) | entregue em `q_i3` |
| **Total** | **falsas: 8** | |

**Leitura:** no número de pistas, Dora (9) e as falsas (8) estão quase empatadas. Pelo peso (P1), as falsas pesam quase o mesmo que a culpada. A pista mais cedo que a aponta, a trouxa (P2), é a única que a nomeia antes de qualquer pergunta, e junto com a dica `c:chapelaria` ela põe Dora em primeiro lugar no caso.

---

## 2. Álibi da Dora e da Graça

### 2.1 Dora (P3)

- `q_d1` (22h30): sem prova. "Casa de máquinas, revisando o gerador." Não muda.
- `q_d2` (luz parou e voltou): sem prova exigida. A história da "proteção contra calor" é contradita por `gerador` (`CT` B, `q_d2 × gerador`). Quebra a explicação da luz, não o álibi do brinde.
- `q_d3` (túnel antes da meia-noite): exige `tabua`. Contradita por `CT` A. Quebra a maré, não o álibi.
- `q_d4` (gerador desligado à mão): exige `gerador`. Dora passa a dizer que **rearmou às 00h20**, mas mantém "estava no brinde até a luz apagar". **O álibi do brinde não muda em `q_d4`.**
- `CT` C (`q_d4 × videobrinde`): o álibi do brinde quebra aqui, com a prova do vídeo (sai às 23h58, volta às 00h02).
- `q_d5` (`videobrinde`): confissão.

**Problema (P3):** o álibi quebra com `videobrinde`, não com o gerador, e a `CT` B abre em `q_d2`. A regra pedida ("só muda em `q_d4`, prova do gerador") não confere. Ou a regra vira "o brinde quebra com o vídeo em `q_d4`" (e a ficha fica assim), ou a `CT` B passa a `q_d4 × gerador`, com `CT` C mantida em `q_d4`. Decisão de roteiro.

### 2.2 Graça (P4)

- `q_g1` (palco a noite toda): sem prova.
- `q_g2` (chave da adega, 21h20): exige `chaveiro`. Admite o empréstimo por dinheiro e entrega o `cofre`. Não muda o palco.
- `q_g3` (guia das caixas): exige `caixas`. Mantém o palco.
- `q_g4` (cofre, 22h12 a 22h58): exige `cofre`. **Aqui o palco muda** (escritório e desvio). Correto.
- `CT` E (`q_g1 × cofre`): quebra o palco em `q_g1`, com a mesma prova que o jogador já tem desde `q_g2`. Duplica o que `q_g4` faz.

**Problema (P4):** remover `CT` E, ou mover para `q_g4 × cofre`, para que o álibi mude só em `q_g4`.

---

## 3. Textos que citam o que o jogador ainda não tem

| Ponto | Verificação | Resultado |
|---|---|---|
| `q_g1` (sem prova) | "A chave fica guardada na administração e nunca saiu de lá" é a afirmação de Graça, que depois é contradita por `chaveiro`. Não cita a prova. | OK |
| `q_d1` (sem prova) | "Casa de máquinas das 22h às 23h30" é a afirmação de Dora. | OK |
| Cartão de Dora (`al`, `bio`, `hi`) | "Na casa de máquinas das 22h às 23h30... e no brinde à meia-noite"; "cuida do gerador". Só afirmações dela. | OK |
| Cartão de Lauro (`al`) | "das 22h04 às 23h12" repete os horários de `camera`, que o jogador ainda não tem. É afirmação de Lauro, não prova. | OK (anotado) |
| `q_d2` (sem prova) | "A luz parou à meia-noite e depois voltou" usa o que os slides já mostram ("A luz voltou às 00h25"). Não cita `gerador`. | OK |
| `q_d4` (`gerador`) | "Quando a Graça me mandou ver, às 00h20" é afirmação de Dora sem testemunho (P9d). | OK com ressalva |
| `q_b1` (`camera`) | "das 22h06 às 23h01 e saiu do quadro até 23h27" é o que `camera` mostra, e `camera` vem de `q_n1`. | OK |
| `q_b2` (`tabua`) | "A boca fica ao lado da marina" já foi dito em `q_n3`. | OK |
| `q_w2` (`celular`) | "a sós" vem da mensagem de 20h40 de `celular`, que chega no 3º local. `q_w2` só depois de `q_d1`. | OK |
| `q_i3` (`chapelaria`) | "21h47 e voltou às 23h35" está em `chapelaria`. | OK |
| `q_n2` e `q_g3` (`caixas`) | "código da sua lancha" e "assinatura na guia" são as duas etiquetas de `caixas`. | OK |

---

## 4. Revelação da Regina (uso do nome)

| Lugar | Nome "Regina" | Situação |
|---|---|---|
| Ligação `r_regina` (`EVCHEFE`) | Sim | Permitido (chefe) |
| Guia da chefe (`guia.chefe`) | Sim | Permitido |
| `fail_por` (5 textos) | Sim | Permitido |
| `desfecho` | Assinado "(Regina)" | Permitido |
| Caderno (`revelacao.js`) | Sigla "R.V." | Permitido |
| Leonor (`fim`) | Sim | Permitido |
| Bilhete (`base`), celular, laudos, livros, arte (`arte/`) | **Não** | OK |

Regina não é nomeada em nenhuma prova. O bilhete diz "Superintendência" e o celular diz "Superintendência (ramal)".

---

## 5. Alcance e fim

| Item | Situação |
|---|---|
| 20 perguntas | Todas alcançáveis (simulação). Cada uma tem prova exigida que chega antes ou no mesmo local. |
| 22 provas (16 de local, 6 entregues) | Todas alcançáveis. `nicho` no túnel só depois do epílogo. |
| 20 pares de dedução | Todos alcançáveis. |
| `solveAt` 14 | Atingível. |
| Acusação errada | Permitida de novo (3 tentativas, pelo motor). Não verificado no jogo (P8). |
| Acusação certa → prisão → reconstrução (4 telas) → epílogo | Dados prontos (`wp`, `mo`, `xq`, `reconstrucao`, `epilogo`). Não verificado no jogo (P8). |
| Epílogo → túnel (`e5Tunel`, `espEpiGo`) | Código em `reservado-e5.js` pronto. Gancho em `js/41-reservado.js` não ligado (P8). |
| Caderno (`nicho`) → `revAbrir()` | Código pronto. **Caderno com 9 linhas**, sem a do Farol (P7). |
| Ligação de fim (Leonor, `fim` em `revelacao.js`) | Existe. Dossiê ainda sem a ficha `e5` e sem a rede "Túnel do Farol" (P8). |

---

## 6. Contagens (ficha × dados × `reservado-e5.js`)

| Campo | Ficha | `dados.json` | `reservado-e5.js` | Confere |
|---|---|---|---|---|
| Perguntas (`TOTAL_Q`) | 20 | 20 | 20 | Sim |
| Deduções (`NT`, `DD`, `DH`, `DDPESO`) | 20 | 20 | 20 | Sim |
| Contradições (`TOTAL_C`, `CT`) | 6 | 6 | 6 | Sim |
| Mandado (`solveAt`) | 14 | 14 | 14 | Sim |
| Topo (`top`) | 17 | 17 | 17 | Sim |
| Mínimo (`thr`) | 8 | 8 | 8 | Sim |

A ficha tem trechos antigos (23 provas e 19 perguntas em "DÚVIDA técnica 4"; "peso médio"). Vale o `dados.json`, mas o texto deve ser atualizado (P9c).

---

## 7. Regras de guia

- Abertura: `tabua` e `chapelaria` no salão. Duas pistas. OK.
- Primeira instrução: abrir o Caderno antes do primeiro local. OK (`proximo_passo[0]`).
- Guia só aparece ao parar: 130 s no texto de `dados.json`. O motor (`reservado-e5.js`) usa 240 s, ignorado por instrução.
- Sempre duas pistas abertas: a lista de `proximo_passo` cobre os 12 estados.
- Cerca de 6 min sem descoberta nova: não verificável sem jogar. Fica como checagem para a Lary.

---

## 8. Consulta de integração

P7 e P8 dependem do integrador. A linha do Farol no caderno (P7) e a ligação do e5 (`index.html`, `casos/`, `js/47-trilha.js`) precisam sair antes do jogo.

CONSULTA integrador: o caderno (`casos/revelacao.js`) recebe a linha `{caso:'e5', txt:'Aviso: o Capitão achou a porta do túnel', val:'R$ 30.000', a:'R.V.'}` e o e5 entra em `index.html`, `casos/` e `js/47-trilha.js` (`soon` fora, `['e','e5']` em `cs`) nesta rodada, para que `teste-casos.js` jogue o caso do começo ao fim?

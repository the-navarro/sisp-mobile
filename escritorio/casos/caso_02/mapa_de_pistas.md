> **Nota (limpeza final):** este mapa é uma revisão histórica. Nomes e horários foram atualizados (Lauro, Neide; descida do Capitão às 22h14/22h20; vídeo do brinde de 23h58 a 00h04), mas os valores finais estão em `dados.json`.

# Mapa de pistas: A Noite do Farol Branco (caso_02, premium e5, Santos)

Revisão do revisor de Falhas, **rodada 2**, sobre o estado atual de `dados.json`, `reservado-e5.js` (idênticos: comparação campo a campo, sem diferença), `falas_para_audio.md`, `arte/reservado-e5-arte.js` e a seção "Versão escrita dos dados" da ficha. Regras: `CHECKLIST_CASO.md` e `escritorio/referencias/12_premium__guia.md`. Nada foi editado no jogo nem nos arquivos do caso.

## Veredito: REPROVADO

Motivos principais:
1. **Culpada óbvia.** Dora tem 6 pares de peso alto e as falsas nenhum. Ela é a única com "alto" e aparece como "D. Falcão" em duas provas (chaveiro, chapelaria) e com "D.F." em duas (diário, gerador).
2. **Spoiler de nome** na arte (chaveiro no 2º local, diário no 3º), em conflito com os dados.
3. **Regina** aparece em ligação, falas, abertura e texto de derrota (a regra é só como nome no caderno e na Leonor).
4. **Texto cita prova ainda não recebida** (`q_g1`, `q_d1` e o cartão da Dora).
5. **Álibi da Dora muda em `q_d2` sem prova.**
6. **Dados e arte divergem** em seis provas (chaveiro, diário, chapelaria, extrato, rádio, caixa).
7. **Risco de trava:** o PIN do celular (1409) só tem fonte no texto de dados, que a arte não traz. Sem o PIN, a lanterna não fecha e o caso inteiro para.

O caso tem solução, o caminho de acusação certa até o caderno está desenhado e a acusação errada permite tentar de novo (até 3 erros, pelo motor).

---

## 0. Estado verificado

| Verificação | Resultado |
|---|---|
| `node tools/teste-casos.js http://localhost:8765` | 0 falhas, 12 avisos (todos de c0 a e4). e5 não está na suíte. |
| `node tools/checar-caso.js http://localhost:8765 e5` | "e5: não encontrado". Os arquivos ainda estão em `escritorio/casos/caso_02/`, não em `casos/`. |
| `index.html` | Sem tags para `reservado-e5.js` nem `reservado-e5-arte.js`. |
| `casos/revelacao.js` | Caderno com 9 linhas. Falta a linha do Farol (prevista na ficha). |
| `js/47-trilha.js` | Santos com `soon:1` e sem `['e','e5']` em `cs`. |
| Assets `e5_*` (cenários, provas, vídeos, voz) | Nenhum existe ainda. |
| Teste de carga (página do jogo + arte + `reservado-e5.js` injetados) | Carrega sem erro. `ESP` ganha `e5`. O guia e o `espEpilogo` são sobrescritos sem erro. |
| Dados × JS | Idênticos (65 chaves). A divergência está na arte. |
| Contagens | `TOTAL_Q` 20 (confere: 20 perguntas). `NT` 19 (confere: 19 pares em `DD`, `DH` e `DDPESO`). `TOTAL_C` 6 (confere: 6 em `CT`). `thr` 8, `solveAt` 13, `top` 16. |
| Referências | Toda prova exigida por pergunta existe em alguma prova. Todo par de `DD` aponta para prova ou pergunta existente. |

Com o caso fora do jogo, o que não dá para confirmar é o fim jogado de ponta a ponta. Os itens de fim estão na seção 10.

---

## 1. Ordem de liberação (quem abre o quê)

| Momento | O que abre |
|---|---|
| Início | Salão: `tabua`, `chapelaria`. Perguntas `q_g1`, `q_d1`, `q_n1`, `q_i1`, `q_w1`. Suspeitos: Dora, Graça, Lauro, Irene. |
| Analisar `chapelaria` (`c:chapelaria`) | Gastão entra (Adicionar aos contatos). |
| `q_n1` (entrega `camera`) | `q_b1` (requer `camera`). Bernardo entra por `c:camera`. |
| `q_g1` + provas do salão | Escada: `lama`, `chaveiro`, `guincho`. `q_g2` (requer `chaveiro`). |
| `q_d1` + provas da escada | Lanterna: `corpo`, `diario`, `base`, `radio`, `celular` (PIN, ver problema 4). |
| `q_d2` + provas da lanterna | Casa de máquinas: `caixa`, `gerador`, `chave`, `luvas`. |
| `q_g2` + provas da casa | Adega: `caixas`, `porta`. |
| Perguntas | `q_i1` entrega `diarioi`. `q_i3` entrega `extrato` (requer `chapelaria`). `q_g2` entrega `cofre`. `q_n1` entrega `camera`. `q_w1` entrega `portao`. `q_b2` entrega `videobrinde` (requer `tabua` e `q_b1`). |
| Deduções | Regina (`r_regina`) com 8 deduções. Mandado com 13. |
| Acusação certa | Prisão, reconstrução (b2 a b5), epílogo. Botão "Descer ao túnel". |
| Túnel | `nicho` (caderno) e `revAbrir()`. |

Nenhuma pergunta requer prova que chegue depois dela. A ordem de `LOCT` é coerente com a de `ENT`.

---

## 2. Provas: o que libera e o que revela

Legenda da coluna "aponta": **D** Dora, **G** Graça, **N** Lauro, **Ga** Gastão, **B** Bernardo, **I** Irene. "Neutra" = não nomeia ninguém.

### 2.1 Salão (início)

| Prova | Libera | Revela | Aponta |
|---|---|---|---|
| `tabua` (livro, tábua de marés) | `q_d3`, `q_n3`, `q_b2` (exigem). Pares `corpo|tabua` (alto), `tabua|q_d3` (alto), `tabua|q_n3` (médio). CT A. | Janela do túnel 21h15 a 23h45 (0,30 m). Baixa-mar 22h30 (0,20 m). Fechado à meia-noite e depois. | Neutra. Restringe quem podia passar: pega D (CT A), N (`q_n3`) e B (`q_b2`). **Fair-play: OK.** |
| `chapelaria` (livro de retiradas) | Entrada de Gastão (`c:chapelaria`). `q_i3` (exige). | Irene 21h47 e 23h35. Gastão 21h52, sem devolver. Lauro 22h03 e 23h27. Dora "1 trouxa" 22h02 e 23h31. Graça 22h08 e 23h00 (**só nos dados**). | D (a trouxa, no 1º local). Ga e N (saem cedo). Ver problemas 2 e 6. |
| Senha do celular | — | "Farol Branco, 14/09" (**só nos dados**). | Ver problema 4 (PIN). |

### 2.2 Escada (abre com `q_g1`)

| Prova | Libera | Revela | Aponta |
|---|---|---|---|
| `lama` (detalhe) | Pares `lama|guincho` (alto), `lama|chaveiro` (médio). | Lama de baixa-mar com sal e alga, só na escada de serviço, subindo. Graxa preta e fio de lona azul. | Neutra. Quem sobe pela escada. |
| `chaveiro` (livro) | `q_g2` (exige). Par `lama|chaveiro`. CT D. | Dados: três cópias (Capitão, **manutenção de sinalização**, administração no cofre). Adega: retirada 21h20 com rubrica G.M., devolvida 22h07. **Arte: duas cópias, "Cópia 2: D. Falcão (técnica)".** | **D** (texto da arte: nomeia). G (rubrica G.M.). Ver problema 2. |
| `guincho` (cesto) | Pares `lama|guincho` (alto), `porta|guincho` (médio). | Sangue do Capitão, graxa fresca, lona azul. O corpo cabe (120 kg). | Neutra; quem puxa o cesto. |

### 2.3 Sala da lanterna (abre com `q_d1`, depois das provas da escada)

| Prova | Libera | Revela | Aponta |
|---|---|---|---|
| `corpo` (laudo) | Pares `corpo|tabua`, `corpo|radio` (alto), `chave|corpo` (alto). | Golpe na nuca, cilíndrico. Morte entre 22h00 e 23h30. Lama de baixa-mar seca nas botas. | Neutra. Derruba a meia-noite (1ª virada). |
| `diario` (livro) | Par `diario|gerador` (alto, CT B). | 20h e 21h na letra do Capitão. 22h e 23h "giro ok" em outra letra. 00h "luz parou". 01h: 42 525 voltas (faltam 75 = 25 min). Margem: "Porta da adega cedeu 7h30... Voltar sábado na baixa-mar." | **Dados: sem assinatura, neutro.** **Arte: "22h00 · giro ok, D.F.", "23h00 · giro ok, D.F.", "01h00 · D.F."**, o que aponta D no 3º local. Ver problema 2. |
| `base` (detalhe) | Par `base|celular` (alto, motivo). | Bilhete: porta do túnel aberta, "caderno de contas de gente grande", "falei com a Superintendência", "procurem o caderno". Chave de ferro. | Motivo. Não nomeia ninguém. Ver problema 3 (Superintendência). |
| `radio` (áudio) | Par `corpo|radio` (alto). | 22h14: "desço à adega na baixa-mar, volto em meia hora". Microfone preso 9 s com passos, trava, porta pesada (**dados**). **Arte: "uma pancada surda".** | Neutra. Ver problema 6. |
| `celular` (apreendido, PIN 1409) | `q_w2` (exige). `base|celular`. | Sex 17h42 "Superintendência (ramal)", 6 min. Sáb 21h12 "Gerador (ramal)", 52 s. Sáb 20h40 Gastão "Sozinhos". Sáb 20h05 Graça "a chave da adega fica comigo". Sex 18h10 Irene "o diário do Juvenal fala desse túnel". Nota: "baixa-mar 21h15 a 23h45: descer, fotografar, trancar. Domingo: entregar." | D (ramal do gerador). Ga (Sozinhos). G (chave). I (diário). |

### 2.4 Casa de máquinas (abre com `q_d2`, depois da lanterna)

| Prova | Libera | Revela | Aponta |
|---|---|---|---|
| `caixa` (digitais, LIGA/DESLIGA) | Par `caixa|luvas` (alto). | LIGA: digitais de uma pessoa, ainda sem comparação. DESLIGA: sem digital, só borracha laranja com graxa de guincho. | D, se a comparação der o candidato 0. **Arte: `cand` com nomes ('Dora', 'Graça', 'Lauro', 'Gastão') e `ok:0`.** Ver problema 8. |
| `gerador` (livro de revisão e contator) | `q_d4` (exige). CT B. Par `diario|gerador` (alto). | Revisões 22h, 22h30, 23h, 23h30 com "D.F.", mesma caneta, em fila. Contator aberto à mão 00h00:03, fechado 00h25:10, sem falha. | **D** (iniciais D.F. em quatro linhas). Ver problema 1 e problema 9. |
| `chave` (detalhe) | Par `chave|corpo` (alto). | Sangue na rosca da chave inglesa. Silhueta vazia no painel. | Neutra (arma). |
| `luvas` (detalhe) | `q_b3` (exige). Pares `caixa|luvas` e `luvas|q_b2` (alto). | Graxa de guincho, lama com sal, lona azul. Modelo de uso náutico. | Neutra por si. Com `q_b2`, aponta D. |

### 2.5 Adega (abre com `q_g2`, depois da casa de máquinas)

| Prova | Libera | Revela | Aponta |
|---|---|---|---|
| `caixas` (detalhe) | `q_g3`, `q_n2` (exigem). Par `caixas|q_g3` (médio, falsa). | Dez caixas de uísque, rubrica de Graça na guia, código da lancha de Lauro. | G e N (pistas falsas). |
| `porta` (detalhe) | Par `porta|guincho` (médio). | Marca de água a 0,90 m. Cadeado novo aberto. Sulcos de calcanhares até o poço do guincho. | Neutra (arrasto). |

### 2.6 Entregues em conversa

| Prova | Entregue em | Libera | Revela | Aponta |
|---|---|---|---|---|
| `camera` (vídeo da marina) | `q_n1` | `q_b1` (exige). Pares `camera|q_b1` (médio, CT F) e `camera|q_n1` (baixo, falsa). | Lancha de Lauro sai 22h04, volta 23h12. Bernardo no píer 22h06, sai do quadro 23h01, volta 23h27. | N (falsa). B (CT F). |
| `portao` (registro) | `q_w1` | Par `portao|q_w1` (baixo, falsa). | Gastão no portão 22h12. Assinaturas a bordo do Cabo Frio: 22h25, 22h45, 23h20. | Ga (falsa, álibi forte). |
| `cofre` (registro) | `q_g2` | `q_g4` (exige). Par `cofre|q_g4` (baixo, falsa). | Administração aberta 22h12 e fechada 22h58, código G.M. Desvio de bilheteria. | G (falsa). Inocenta Graça entre 22h12 e 22h58. |
| `diarioi` (livro do Juvenal) | `q_i1` | `q_i2` (exige). | Lanterna só para por mão de gente. Túnel só com maré baixa. Escada só do faroleiro e "do técnico". | D, indireto ("o técnico"). |
| `extrato` (registro de chamada) | `q_i3` | Álibi de I (`AL`). | Videochamada 22h14 a 22h55 com a filha. Dados: Neide. **Arte: "Neide (filha)".** | I (álibi). Ver problema 6. |
| `videobrinde` (vídeo do brinde) | `q_b2` | `q_d5` (exige). Par `videobrinde|q_d4` (alto, CT C). | 23h58 brinde. 00h00 a luz da janela apaga. 00h02 "uma mulher entra ofegante pela porta da casa de máquinas". | **D** (alto). Ver problema 10. |

### 2.7 Só depois do epílogo

| Prova | Revela | Aponta |
|---|---|---|
| `nicho` (caderno no túnel) | Caderno de contas. Pelo código, o caderno (o `cad` de `revelacao.js`) é de pagamentos a "R.V.". | Fim do caso (`revAbrir()`). |

---

## 3. Perguntas: o que libera e o que revela

| Id | Pergunta | Exige | Depois de | Libera | Revela | Aponta |
|---|---|---|---|---|---|---|
| `q_d1` | Onde estava às 22h30? | nenhuma | início | `q_d2` | "Casa de máquinas das 22h às 23h30... está tudo no livro... depois salão e brinde". | D (álibi). **Cita "o livro" antes de ter `gerador`** (problema 5). |
| `q_d2` | A luz parou e voltou. É normal? | nenhuma | `q_d1` | `q_d3` | "Proteção térmica... quando me mandaram ver... eu mesma o rearmei." | D. **Muda o álibi sem prova** (problema 4B). |
| `q_d3` | Alguém podia usar o túnel antes da meia-noite? | `tabua` | `q_d2` | CT A | "Impossível. A maré só vai embora depois da meia-noite." | D (mentira, CT A). |
| `q_d4` | O contator foi desligado às 00h00:03. | `gerador` | `q_d2` | CT B, CT C | "Alguém desligou... eu estava no brinde até a luz apagar." | D. |
| `q_d5` | O vídeo mostra a senhora fora do salão às 23h58 e de volta às 00h02. | `videobrinde` | `q_d4` | Confissão | Confissão: ponta da Boreal, o caderno "paga a minha casa". | D (confessa). |
| `q_g1` | Onde estava às 22h30? | nenhuma | início | `q_g2` | "No palco... A chave da adega? Fica no chaveiro da administração." | G. **Cita o chaveiro antes de ter a prova** (problema 5). |
| `q_g2` | A chave saiu às 21h20 com a sua rubrica. | `chaveiro` | `q_g1` | `q_g3` | "Emprestei ao pessoal do Lauro... aluguel." Entrega `cofre` ("pode levar"). | G (admite o empréstimo). |
| `q_g3` | As caixas têm a sua rubrica. Sabia o que havia nelas? | `caixas` | `q_g2` | `q_g4` | "A guia é minha... E eu estava no palco, já disse." | G. **Mantém o palco: OK.** |
| `q_g4` | O cofre mostra a administração das 22h12 às 22h58. | `cofre` | `q_g3` | `r_g` (10 ações) | "Estava no escritório, contando a bilheteria... tirando oito mil." | G (confessa o desvio). **Muda o álibi com prova de lugar e hora: OK.** |
| `q_n1` | Onde estava às 22h30? | nenhuma | início | `q_b1` (entrega `camera`) | "Na lancha... A câmera da marina mostra." | N. Ver problema 7. |
| `q_n2` | As caixas têm o código da sua lancha. | `caixas` | `q_n1` | `q_n3` | "Uísque, delegado... Pago a Graça pela adega." | N (confessa). |
| `q_n3` | O túnel dá no cais. Usa a boca? | `tabua` | `q_n2` | — | "Só na baixa-mar... Mas o Bernardo costuma descer." | N, B (hábito). |
| `q_w1` | Onde estava às 22h30? | nenhuma | início | `q_w2`, `r_w` | "Saí às nove e cinquenta... portão às dez e doze... a bordo do Cabo Frio. Estão todos os registros." | Ga (álibi). Ver problema 7. |
| `q_w2` | O senhor escreveu ao Capitão pedindo para falar a sós. | `celular` | `q_w1` | — | "Cliente de uma rota que prefere o silêncio... não o matei." | Ga (confessa a discussão). |
| `q_i1` | A senhora conheceu bem este farol? | nenhuma | início | `q_i2` (entrega `diarioi`) | "Escreveu tudo no diário dele. Leve." | I (nenhuma). |
| `q_i2` | O diário diz que a lanterna só para por mão de gente. | `diarioi` | `q_i1` | — | "Pelo freio ou pela chave geral... a escada, só ele e o técnico." | D, indireto ("técnico"). |
| `q_i3` | Retirou o casaco 21h47, voltou 23h35. Onde? | `chapelaria` | `q_i2` | entrega `extrato` | "Em casa, falando com a minha Neide... quarenta e um minutos." | I (álibi com prova). |
| `q_b1` | Ficou no píer até 23h01 e saiu do quadro até 23h27. Onde? | `camera` | nenhuma | `q_b2` | "No banheiro da marina. Só isso." | B (mentira, CT F). |
| `q_b2` | A câmera o perdeu às 23h01. O senhor desceu à adega? | `tabua` | `q_b1` | `q_b3`, entrega `videobrinde` | "Eu fui... uma pessoa de luva laranja e lanterna de cabeça, puxando o cesto, às 23h12." | D (testemunha). **Muda o álibi com prova de hora e lugar: OK.** |
| `q_b3` | O que a pessoa de luva tinha de diferente? | `luvas` | `q_b2` | — | "Essas aí... E o cabelo preso em trança." | D (liga as luvas e a trança). |

Fora da lista: `q_n3` e `q_b2` citam a tábua, e `q_d5` cita o vídeo, mas todas as três provas chegam antes da pergunta.

---

## 4. Ligações e falas

| Id | De quem | Quando | Fala | Revela | Aponta |
|---|---|---|---|---|---|
| `r_i` | Irene | `q_i1` + 8 ações | "Eram quinze para as dez, o Capitão passou pela portinha da escada de serviço." | Rota do Capitão, 21h45. | Neutra. |
| `r_g` | Graça | `q_g4` + 10 ações | "Quando perguntei pelo Capitão, a Dora respondeu: ele já subiu para a lanterna, ele desce." | Dora sabia que ele estava na lanterna. | **D** (direto, tarde). |
| `r_w` | Gastão | `q_w1` + 8 ações | "Às nove e vinte, o Capitão disse que o que estava embaixo era do Estado." | Motivo. | Ga. |
| `r_regina` | Regina | 8 deduções | "O Capitão me falou de uma coisa embaixo da casa... A Graça e o Gastão têm segredos, mas segredo não é crime." | Chefe sabe da "coisa embaixo da casa". | **G e Ga (desvia para as falsas).** Ver problema 3. |
| `desfecho` | Regina | Depois da vitória (texto) | "Hoje você provou o como e a hora... Desça, mas me mande o relatório antes de agir." | Fim. | Regina fala de novo (problema 3). |
| Chat e contatos | — | `celular` (lanterna) | Gastão, Graça, Irene (acima). | Ver 2.3. | Ga, G, I. |

**Suspeitos tardios:** Gastão (`c:chapelaria`) e Bernardo (`c:camera`) entram pelo mecanismo `WV`. Com "Adicionar aos contatos". OK.

---

## 5. Contagem: quem as pistas apontam

Peso de cada par conforme `DDPESO` (19 pares). Os pares neutros (`corpo|tabua`, `corpo|radio`, `base|celular`, `chave|corpo`) não nomeiam ninguém e não entram na conta por suspeito.

| Suspeito | Pares de dedução (DDPESO) | CT | Pistas (provas, perguntas, falas, ligações) | Total aprox. |
|---|---|---|---|---|
| **Dora** | **alto 6** (`diario|gerador`, `lama|guincho`, `caixa|luvas`, `luvas|q_b2`, `tabua|q_d3`, `videobrinde|q_d4`), **médio 2** (`lama|chaveiro`, `porta|guincho`) | 3 (A, B, C) | `chapelaria` (trouxa), `chaveiro` (D. Falcão na arte), `diarioi` ("o técnico"), `diario` (D.F. na arte), `celular` (ramal do gerador), `gerador` (D.F.), `caixa` (LIGA), `luvas`, `q_b2`/`q_b3` (luvas e trança), `videobrinde`, `r_g`, e as próprias mentiras em `q_d2`, `q_d3`, `q_d4` | **cerca de 14** |
| Graça | médio 1 (`caixas|q_g3`), baixo 1 (`cofre|q_g4`) | 2 (D, E) | `chaveiro` (rubrica G.M.), `caixas` (rubrica), `cofre` (senha da diretora), `celular` (chat "a chave fica comigo"), `chapelaria` (22h08, só nos dados), `q_g1`, `r_regina` | cerca de 7 |
| Lauro | médio 1 (`tabua|q_n3`), baixo 1 (`camera|q_n1`) | 0 | `caixas` (código da lancha), `camera` (lancha), `chapelaria` (jaqueta), `q_n1`, `q_n3` (hábito de Bernardo) | cerca de 5 |
| Gastão | médio 1 (`celular|q_w2`), baixo 1 (`portao|q_w1`) | 0 | `chapelaria` (saiu 21h52), `celular` (chat "Sozinhos"), `q_w2`, `r_w`, `r_regina` | cerca de 5 |
| Bernardo | médio 1 (`camera|q_b1`) | 1 (F) | `camera` (sai do quadro 23h01), `q_n3` (hábito), `q_b1` (mentira), `q_b2` (testemunha) | cerca de 4 |
| Irene | 0 | 0 | `chapelaria` (sai 21h47), `r_i`, `diarioi` (sabe do túnel) | cerca de 2 (sem par) |

**Leitura.**
- Há **10 pares de peso alto**. Quatro são neutros (`corpo|tabua`, `corpo|radio`, `base|celular`, `chave|corpo`: morte, arma e motivo, sem nomear ninguém). Os outros **6 são de Dora**. As falsas têm **zero alto**.
- As falsas somam 4 pares médios e 3 baixos. Só Graça e Bernardo têm contradição; Lauro e Gastão não têm nenhuma.
- **Por local:** ao fim do salão, Dora tem 1 pista, as falsas têm 3. Ao fim da escada: Dora 2 (com a arte), falsas 4. Ao fim da lanterna: Dora 4, falsas 4. Ao fim da casa de máquinas: **Dora 7, falsas 4**. Ao fim da adega: Dora 7, falsas 6. A diferença cresce no 3º e 4º locais, onde estão as provas que citam "D.F." e a luva.
- **Pista falsa com álibi forte:** sim, para Graça (cofre), Lauro (câmera) e Gastão (portão). Mas nenhuma delas tem **peso alto**, e o jogador não precisa refutá-las para ver Dora.

**Diagnóstico:** o caso tem uma culpada óbvia. O cartão da Dora (`selo` "Calada e precisa", `ap` "trança", `bio` "cuida da lanterna e do gerador") e a profissão "técnica em sinalização náutica" apontam para o gerador já na primeira tela. A luz que para é a luz do gerador. As falsas não têm par alto que as sustente.

---

## 6. Problemas

Ordem de prioridade. "Agente" segue `.claude/agents/`.

### 1. Culpada óbvia (crítico)
- **Onde:** `DDPESO` (6 altos só de Dora, 0 nas falsas); `SU[dora]` (`ap`: "trança"; `bio`: "cuida da lanterna e do gerador"; `selo`); `gerador` (D.F. em 4 linhas).
- **O que fazer (proposta para a Lary, não decisão minha):** (a) dar peso alto a pelo menos um par de cada falsa, com CT: por exemplo `caixas|q_g3` para alto (Graça tem cópia da escada e rubrica), `tabua|q_n3` para alto (Lauro conhece a janela e a boca fica na marina), `celular|q_w2` para alto (motivo da Boreal). (b) Tirar "D.F." de `gerador` ou dar as iniciais a outro autor. (c) Tirar "gerador" e "trança" da bio e do `ap`, porque o jogador os lê antes de qualquer prova. (d) Subir os pares de Dora `lama|chaveiro` e `porta|guincho` para "baixo" ou "neutro" se a culpa cair nos altos de forma excessiva.
- **Agente:** **roteirista** (pesos, `ap`, `bio`, pares). Decisão de enredo com a Lary.

### 2. Spoiler de nome da culpada em prova (crítico)
- **Onde, na arte** (`arte/reservado-e5-arte.js`):
  - `IXM5.chaveiro.pg[1]`: "Cópia 2: D. Falcão (técnica)" (2º local). Em conflito com os dados ("manutenção de sinalização", sem nome) e com a ficha ("nenhum nome da técnica aparece").
  - `IXM5.diario.pg[1..2]`: "22h00 · giro ok, D.F." e "23h00 · giro ok, D.F." e "01h00 · D.F." (3º local). Em conflito com os dados ("sem assinatura").
  - `IXM5.chapelaria.pg[1..2]`: "22h02 · D. Falcão · 1 trouxa" (1º local). Os dados dizem o mesmo, com o nome, em `RES.chapelaria`.
- **Agente:** **provas** (textos da arte) e **roteirista** (decidir se a trouxa no 1º local é cedo demais; ver problema 1).

### 3. Regina aparece além do caderno e da Leonor (crítico)
- **Regra (pedido da revisão):** a Regina só aparece como nome no caderno e na Leonor.
- **Onde:** `EVCHEFE.r_regina` e `guia.chefe` (ligação de 8 deduções, com "Graça e Gastão têm segredos"); `falas_para_audio.md` §2 (áudio "Delegado, é a Regina"); `slides[1]` ("Regina: 'Ele me ligou na sexta...'"); `fail_por` (cinco vezes "Regina: 'Você sabe que não é essa pessoa.'"); `desfecho` (a assinatura "(Regina)" é tirada no código, mas a fala continua da Regina). Também: `base` e `celular` falam em "Superintendência", o que não nomeia, mas aponta para a mesma pessoa.
- **O que fazer:** a ligação e as falas dela estavam aprovadas na rodada 1 (`Decisões da CEO`). A regra desta revisão pede outra coisa. **Isso precisa de decisão da Lary (DÚVIDA):** manter a ligação com a Regina falando (e ajustar a regra), ou tirar a Regina do meio do caso e deixar o nome só no caderno e na Leonor. Os `fail_por` podem trocar a Regina por outro texto sem decisão extra.
- **Agente:** **roteirista** (texto) e **audios** (regravação de `e5_r_regina` se a fala mudar). Decisão: Lary.

### 4. Álibi da Dora muda sem prova em `q_d2` (alto)
- **Onde:** `SU[dora].q` `q_d2`: "Quando me mandaram ver, ele estava desarmado, e eu mesma o rearmei." Contradiz `q_d1` ("depois voltei ao salão e fiquei no brinde"). A mudança de lugar (gerador, depois do brinde) acontece sem prova de lugar ou hora, em uma pergunta que não exige nada.
- **Correção sugerida:** manter em `q_d2` só "O gerador tem proteção térmica; a luz desarmou sozinha". Mover "mandaram ver" e "eu mesma o rearmei" para `q_d4`, que exige `gerador`. `q_d4` é onde o registro do contator prova o desligamento à mão.
- **Agente:** **roteirista**.

### 5. Texto cita prova que o jogador ainda não tem (alto)
- **`q_g1`** (Graça): "A chave da adega? Fica no chaveiro da administração." O jogador só tem `chaveiro` depois da escada (2º local), e `q_g1` é a pergunta que abre a escada. **Correção:** "A chave da adega? Nunca saiu da administração."
- **`q_d1`** (Dora) e o cartão `al` ("revisando o gerador... está no livro" / "(está no livro)"): o livro é `gerador`, do 4º local. **Correção:** "revisando o gerador das dez às onze e meia" e tirar "está no livro" de `q_d1` e de `al`.
- **Agente:** **roteirista** (dados) e, se a arte também citar, **provas**.

### 6. Dados e arte divergem (alto, bloqueia áudio e vídeo)
| Prova | Dados (`dados.json` e `reservado-e5.js`) | Arte (`reservado-e5-arte.js`) | Agente |
|---|---|---|---|
| `chaveiro` | Três cópias; uma é de "manutenção de sinalização"; "nenhum nome da técnica aparece". | Duas cópias; "D. Falcão (técnica)". | provas |
| `diario` | 22h e 23h "em outra letra, sem assinatura". | "D.F." em 22h, 23h e 01h. | provas |
| `chapelaria` | Inclui Graça 22h08 / 23h00. | Não inclui Graça. Cabeçalho "SEXTA · 21h A 22h" (a festa foi sábado). | provas |
| `extrato` | "Neide" (`q_i3`). | "Neide (filha)". | provas (e roteirista confirma o nome) |
| `radio` | "uma porta pesada se fecha", sem pancada ("não é o crime"). | Transcrição com "uma pancada surda". | provas e **audios** (se o mp3 tiver som de pancada, regravar) |
| `chapelaria` (PIN) | "Farol Branco, 14/09" (PIN 1409). | Sem data. Ver problema 7. | provas |
- **Agente:** **provas** (arte), **roteirista** (dados, se a arte estiver certa), **audios** (rádio), **coerencia** (fechar as duas versões antes de gravar).

### 7. PIN do celular sem fonte garantida (alto, trava o caso)
- **Onde:** `celular.apps.conversas.pin` = 1409, com dica "o dia e o mês da festa... estão no livro da chapelaria". A data só está em `dados.json`, no pg da chapelaria. A arte não tem a data. A ordem de carga dos scripts decide qual versão vale (as duas redefinem `IXM.chapelaria`).
- **Por que trava:** sem o PIN, `celular` fica fechada, `lanterna` não se completa, `maquinas` não abre (LOCT exige as provas da lanterna), `adega` não abre e o túnel nunca chega.
- **O que fazer:** pôr "Farol Branco, 14/09" também no pg da arte, ou mudar o PIN para algo que já esteja numa prova do salão (a tábua tem a data de sábado).
- **Agente:** **provas** e **integrador** (ordem de carga).

### 8. Digitais com nomes na lista de candidatos (baixo)
- **Onde:** `arte` `IXM5.caixa.cand: ['Dora','Graça','Lauro','Gastão']`, `ok:0`. O minijogo de digitais (`js/23-minijogos.js`) usa `cand` só pelo índice, então os nomes não aparecem na tela. Ainda assim, deixam o match "Dora" escrito no dado.
- **O que fazer:** trocar por ids neutros (`c1`, `c2`, `c3`, `c4`) e pôr o match em outro índice, para o dado não dizer o nome.
- **Agente:** **provas**.

### 9. Pista de gerador ambígua (médio)
- **Onde:** `gerador` (dados): "as revisões das 22h, 22h30, 23h e 23h30, com D.F., estão na mesma caneta e na mesma pressão, em fila". O livro com D.F. de 22h às 23h30 corrobora o álibi de Dora ("casa de máquinas das 22h às 23h30"). `AL.dora` está vazio, então o livro fica sem par e sem CT. A linha das **22h30** (D.F., "tudo ok") é a contradição mais forte do caso, porque a morte está na mesma hora. Ela não é usada.
- **O que fazer:** dar um par ou CT para a linha das 22h30 (`gerador|corpo`, ou CT de `q_d1`), com "a revisão das 22h30 foi escrita de uma vez, no mesmo minuto em que o Capitão morreu no túnel".
- **Agente:** **roteirista**.

### 10. Legenda do vídeo não mostra a saída que a pergunta cita (baixo)
- **Onde:** `q_d5` diz "o vídeo mostra a senhora saindo do salão às 23h58". A legenda 23h58 (`IXM5.videobrinde.cap`) diz só "salão de frente para o palco". A saída não aparece na imagem (`IXV5.videobrinde` mantém os oito rostos fixos até 00h02).
- **O que fazer:** pôr a saída no quadro de 23h58 (um rosto deixa o salão) ou trocar a fala por "o vídeo mostra a senhora fora do salão de 23h58 a 00h02".
- **Agente:** **videos** (quadro) e **provas** (legenda).

### 11. Duas respostas citam prova na mesma fala que a entrega (baixo)
- `q_w1` (Gastão): "Estão todos os registros." `q_n1` (Lauro): "A câmera da marina mostra." São as provas que a própria resposta entrega. Passa, mas fica no limite da regra.
- **Sugestão:** "Estão no porto" e "A marina tem câmera" (sem citar a prova até que ela chegue).
- **Agente:** **roteirista**.

### 12. Guia: 240 s no motor, 130 s no guia (aviso, geral para e1 a e5)
- **Onde:** `E.guia.parado = 240000` em `reservado-e5.js` (e em e1 a e4). `12_premium__guia.md` diz "130 s". `js/41-reservado.js` usa `C.guia.parado || 240000`.
- **Por que importa:** o guia só aparece depois de 4 minutos parado. A regra de "no máximo ~6 min sem descoberta" só se cumpre se o jogador achar pistas nesse intervalo. Não dá para medir sem jogar.
- **Agente:** **integrador** (decidir o valor e medir com o jogo rodando) e **roteirista** (corrigir o doc se o valor de 240 s for o certo).

### 13. Fim não está ligado no jogo (pendência de integração)
- `casos/reservado-e5.js` não existe (há só a cópia em `escritorio/casos/caso_02/`).
- `index.html` sem tags de `reservado-e5.js` e `reservado-e5-arte.js`.
- `casos/revelacao.js`: caderno com 9 linhas. Falta `{caso:'e5', txt:'Aviso: o Capitão achou a porta do túnel', val:'R$ 30.000', a:'R.V.'}`.
- `js/47-trilha.js`: Santos continua com `soon:1`, e `cs` de Santos sem `['e','e5']`.
- `casos/dossie.js`: sem fichas do Farol. `revBtn` ("▶ Teste") ainda ativo.
- Assets `e5_*` (cenários, provas, vídeos b0 a b5, voz, capa, mini): nenhum existe.
- **Agente:** **integrador** (ligar), **videos**, **audios**, **provas**, **capa** (assets).

### 14. Ano real no número do arquivo (baixo, padrão de e1 a e4)
- `"num": "Arquivo Reservado nº 05/2026"` (dados e `reservado-e5.js`). O `CHECKLIST_CASO.md` proíbe 2026 nas datas da história. O padrão de e1 a e4 já tem o mesmo problema.
- **Agente:** **roteirista** (e2 a e4 no mesmo pacote, decisão da Lary).

### 15. Nomes parecidos em Santos (baixo)
- "Lauro Cardim" (e5) e "Nilson Peçanha" (vigia, 55, *A Sala Trancada*, Santos). São quase iguais e no mesmo porto.
- **Agente:** **roteirista** (sugestão: trocar o primeiro nome do Lauro).

---

## 7. Fair-play da maré (aprovado com ressalvas)

- A tábua é prova do início, e a regra do túnel (0,30 m) está escrita nela.
- A mentira de Dora sobre a janela (`q_d3`, CT A) é refutável só com `tabua`. A tábua não aponta ninguém sozinha.
- O Lauro (`q_n3`) e o Bernardo (`q_b2`) também dependem da tábua. Um jogador atento pode concluir a janela pela tábua e pela câmera, sem depender de nenhum palpite.
- Ressalva: a tábua não diz quem podia estar no túnel, só quando. Quem podia já sai do cartão e da escada (chaveiro, lama). Com o problema 1 corrigido, a maré continua sendo a prova que decide.

## 8. Becos sem saída (intencionais ou a corrigir)

- **Irene:** sem par de dedução, sem CT. Sai do caso só com o álibi `extrato`. Intencional, mas o jogador precisa saber que ela é testemunha.
- **Gastão, depois de `q_w2`:** sem pergunta nova. Só `r_w` e `r_regina`.
- **Lauro, depois de `q_n3`:** sem pergunta nova.
- **Graça, depois de `q_g4`:** sem pergunta nova.
- **Caixas (uísque):** só contrabando de bebida. Pista falsa, esperado.
- **Túnel:** fechado até a acusação certa e o epílogo. As provas `porta` e `base` e a `tunel.trancado` avisam "alagado até domingo, 09h40". Intencional, com texto claro.

## 9. Caso sem solução? Não.

Caminho de solução (com os dados atuais): `corpo|tabua` + `corpo|radio` (hora: 22h30, na baixa-mar), `chave|corpo` (arma), `base|celular` (motivo), `caixa|luvas` + `luvas|q_b2` + `videobrinde|q_d4` + `tabua|q_d3` + `diario|gerador` (quem). `solveAt` = 13 de 19 deduções. As perguntas finais (`xq`) são "hora" (baixa) e "luz" (mao), ambas respondíveis com as provas.

## 10. Fim (acusação certa, epílogo, túnel, caderno, `revAbrir`)

| Passo | Estado |
|---|---|
| Acusação certa (`sol[0]` = `dora`) | `win` e `wp`/`mo` com prefixo `e5_`. Bate com `E.sol`. **OK no dado.** |
| Acusação errada | Motor: 3 tentativas (`strikes`). 1 e 2 erros permitem tentar de novo, com o texto do `fail_por` por suspeito. No 3º erro: "CASO ARQUIVADO" (sem fim). **Permite tentar de novo: sim (2 vezes).** Avisar a Lary: no 3º erro o caso fecha sem o caderno. |
| Epílogo | `espEpilogo` sobreposto para e5: depois do epílogo, o botão `#espepc .dbtn` vira "Descer ao túnel". **OK no código** (não jogado). |
| Túnel | `e5Tunel` (4 telas: entrar, seguir, pegar o caderno, continuar). A última chama `revAbrir()` sem argumento, o que dispara o fluxo real (`teste` é `undefined`). **OK no código.** |
| Caderno | `nicho` aparece no túnel. A linha do Farol falta em `revelacao.js` (problema 13). |
| `revAbrir()` | Existe em `js/54-revelacao.js` e aceita chamada sem argumento. Depende de `revelacao.js` ter a 10ª linha. |
| Regina no fim | `desfecho` com a Regina falando (problema 3). |

Sem jogar de ponta a ponta, não dá para confirmar a sequência de telas. O que foi conferido é o código e o carregamento.

---

## 11. Consultas

Pendências que precisam de outro agente (a sessão principal repassa):

- `CONSULTA roteirista: Lary decide o problema 3 (Regina) antes de qualquer texto mudar: manter a ligação ou tirar a Regina do meio do caso? A regra pedida é "só como nome no caderno e na Leonor".`
- `CONSULTA provas: a data 14/09 do pg da chapelaria existe na arte? Sem ela, o PIN 1409 do celular não tem fonte. E a chapelaria da arte diz "SEXTA" quando a festa foi sábado: qual versão vale?`
- `CONSULTA integrador: qual é o valor certo de guia.parado para premium (240 s no motor, 130 s no 12_premium__guia.md)? E a ordem de carga entre reservado-e5-arte.js e reservado-e5.js (quem define IXM.chapelaria)?`

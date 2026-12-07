# Mapa de pistas: A Noite do Farol Branco (caso_02, premium e5, Santos)

Revisão do revisor de Falhas sobre `ficha.md` (inclusive "Decisões da CEO"). Fonte: a ficha, `ROTEIRO_NOITE_DO_FAROL_BRANCO.md`, `CHECKLIST_CASO.md`, `12_premium__guia.md`, `14_universo_boreal.md`, `15_catalogo_casos.md`, `js/47-trilha.js` e `casos/pontes.js`.

Estado do código verificado: `casos/reservado-e5.js` ainda não existe. `node tools/checar-caso.js http://localhost:8765 e5` responde "e5: não encontrado". `tools/teste-casos.js` cobre c0 a c9 e e1 a e4 (resultado: 0 falhas, 12 avisos, nenhum sobre e5). Por isso esta revisão é sobre os dados da ficha, não sobre o jogo rodando. Nada foi editado no jogo nem na ficha.

## Veredito: REPROVADO

Motivos principais: culpada óbvia (Dora aparece em cerca de 14 pistas, as falsas em cerca de 10, e nenhuma falsa tem peso alto), dois álibis que mudam sem prova de hora ou lugar, e textos de prova que nomeiam a culpada logo no início.

---

## 1. Ordem de liberação (como o jogador recebe as pistas)

| Momento | O que abre | Quem entra |
|---|---|---|
| Início | Salão: `tabua`, `chapelaria`. Perguntas `q_g1`, `q_d1`, `q_n1`, `q_i1`, `q_w1` | Dora, Graça, Nelson, Irene (no salão) |
| Analisar `chapelaria` | `q_w1` (já aberta) | Gastão (Adicionar aos contatos) |
| `q_g1` feita + provas do salão | Escada: `lama`, `chaveiro`, `guincho`. Abre `q_g2` com `chaveiro` | |
| `q_n1` (entrega `camera`) | `q_b1` | Bernardo (Adicionar aos contatos) |
| `q_d1` + provas da escada | Lanterna: `corpo`, `diario`, `base`, `radio`, `celular` | |
| `q_d2` + provas da lanterna | Casa de máquinas: `caixa`, `gerador`, `chave`, `luvas` | |
| `q_g2` + provas da casa | Adega: `caixas`, `porta` | |
| Perguntas | `q_i1` entrega `diarioi`, `q_b2` entrega `videobrinde` (exige `tabua`, `q_b1`, `q_n3`), `q_g3` entrega `cofre`, `q_w1` entrega `portao`, `q_i3` entrega `extrato` | |
| Deduções (8) | Ligação da Regina (`r_regina`) | |
| Acusação, prisão, reconstrução, epílogo | Botão "Descer ao túnel" | |
| Túnel | `nicho` (caderno) e `revAbrir()` | |

Verificação: nenhuma pergunta cita prova que chegue depois dela (ver seção 3), exceto o caso `q_d2` (ver problema 6).

---

## 2. Pistas: o que libera e o que revela

Legenda: **libera** = o que a pista destrava (pergunta, local, par de dedução, contradição). **revela** = o que o jogador fica sabendo. Em "aponta" marco as pistas que empurram para Dora (D), Graça (G), Nelson (N), Gastão (Ga), Bernardo (B) ou Irene (I).

### 2.1 Provas

| Prova | Como entra | Libera | Revela | Aponta |
|---|---|---|---|---|
| `tabua` (livro) | Início, salão | `q_d3`, `q_n3`, `q_b2` (exigem); pares `corpo|tabua`, `tabua|q_d3`; CT A | Janela do túnel no sábado (21h15 a 23h45), baixa-mar 22h30 (0,20 m), regra de 0,30 m. Já mostra que a morte cabe na janela | Nenhum diretamente. Restringe quem "podia" passar |
| `chapelaria` (livro) | Início, salão | Entrada de Gastão (`c:chapelaria`); `q_i3` (exige); pares não | Gastão saiu 21h52 sem devolver. Irene 21h47 a 23h35. Nelson 22h03 a 23h27 (jaqueta). **Dora retirou "1 trouxa" às 22h02 e devolveu às 23h31, depois de sumir do salão** | **D** (primeiro local). Ga |
| `lama` (detalhe) | Escada | Pares `lama|guincho`, `lama|chaveiro` | Lama de baixa-mar com sal e alga só na escada de serviço, subindo. Graxa preta e fio de lona azul | D (indireto, via chaveiro) |
| `chaveiro` (livro) | Escada | `q_g2` (exige); par `lama|chaveiro`; CT D | Escada de serviço só tem duas chaves: **Capitão e D. Falcão**. Chave da adega retirada 21h20 com rubrica G.M., devolvida 22h07 | **D, por eliminação** (o Capitão é a vítima). G (CT D) |
| `guincho` (cesto) | Escada | Pares `lama|guincho`, `porta|guincho` | Sangue do Capitão no cesto, graxa fresca, lona azul. Corpo subiu por ali | D (indireto) |
| `corpo` (perícia) | Lanterna | Pares `corpo|tabua`, `corpo|radio`, `chave|corpo` | Golpe cilíndrico na nuca. Morte entre 22h00 e 23h30, não à meia-noite. Lama de baixa-mar seca nas botas | Derruba a meia-noite (primeira virada) |
| `diario` (livro) | Lanterna | Par `diario|gerador` (precisa de `gerador`) | Letra do Capitão até 21h00. **Linhas 22h e 23h assinadas "D.F."; 01h00 "D.F." com 75 voltas a menos (25 min parados)**. Margem: "porta cedeu 7h30, voltar sábado na baixa-mar" | **D** (as iniciais D.F. são as dela, e já existe "D. Falcão" no chaveiro) |
| `base` (detalhe) | Lanterna | Par `base|celular` (motivo) | Bilhete: porta do túnel aberta, caderno de contas "de gente grande", "sexta falei com a Superintendência", "se eu não voltar, procurem o caderno" | Motivo. Ver problema 5 (Superintendência) |
| `radio` (áudio) | Lanterna | Par `corpo|radio` | Capitão vivo às 22h14. Passos, trava de guincho, pancada surda | Ambíguo. Ver problema 7 (horário de descida) |
| `celular` (celular apreendido) | Lanterna | `q_w2` (exige); par `base|celular`; mensagens | Sex 17h42 "Superintendente Regina Vaz" (6 min). Sáb 21h12 "Dora Falcão" (52 s). Notas: "baixa-mar 21h15 a 23h45: descer, fotografar, trancar". Gastão 20h40 "Preciso falar com o senhor... Sozinhos". Graça "devolva a chave da adega" | D (ligação da noite). Ga (mensagem). G. Ver problema 5 (Regina) |
| `caixa` (digitais) | Casa de máquinas | Par `caixa|luvas` | LIGA com digital de Dora (ela admite que religou). DESLIGA sem digital, só borracha laranja com graxa de guincho | **D** (LIGA) e o perfil de quem usava luvas |
| `gerador` (livro) | Casa de máquinas | `q_d4` (exige); CT B; par `diario|gerador` | Revisões "D.F." 22h, 22h30, 23h, 23h30 em fila (mesma caneta). Contator aberto à mão 00h00:03, fechado à mão 00h25:10. Sem falha | **D** (a "proteção térmica" cai aqui) |
| `chave` (detalhe) | Casa de máquinas | Par `chave|corpo` | Silhueta vazia no painel. Sangue na rosca da chave inglesa | Arma (sem nome) |
| `luvas` (detalhe) | Casa de máquinas | `q_b3` (exige); pares `caixa|luvas`, `luvas|q_b2` | Graxa de guincho, lama com sal, fibra de lona azul. **"Do armário da técnica"** | **D** (o texto da prova diz quem é) |
| `caixas` (detalhe) | Adega | `q_g3`, `q_n2` (exigem) | Dez caixas de uísque sem nota, rubrica de Graça, código da lancha de Nelson | G e N (pistas falsas) |
| `porta` (detalhe) | Adega | Par `porta|guincho` | Marca d'água a 0,90 m, cadeado novo aberto, sulcos de calcanhares da porta até o poço do guincho | Corpo arrastado. Sem nome |
| `camera` (vídeo) | Entregue em `q_n1` | `q_b1` (exige); pares `camera|q_n1`, `camera|q_b1`; AL de N e B | Nelson na lancha de 22h04 a 23h12. Bernardo no píer de 22h06 a 23h01, sai do quadro 23h01 e volta 23h27 | N (falsa). B (CT F) |
| `portao` (livro/registro) | Entregue em `q_w1` | Par `portao|q_w1`; AL de Ga | Gastão no portão 22h12 e a bordo às 22h25, 22h45, 23h20 | Ga (falsa, álibi forte) |
| `cofre` (registro) | Entregue em `q_g3` | Par `cofre|q_g3`; CT E | Administração aberta 22h12 a 22h58 (Graça desviando a bilheteria). Cobre o horário da morte | G (falsa). Inocenta Graça às 22h30 |
| `diarioi` (livro) | Entregue em `q_i1` | `q_i2` (exige) | Diário do Juvenal: a lanterna só para por mão de gente; túnel só com maré baixa; escada só ele e o técnico | D (o técnico) |
| `extrato` (registro) | Entregue em `q_i3` | AL de Irene | Chamada de vídeo com a filha, 22h14 a 22h55 | I (cobre o álibi) |
| `videobrinde` (vídeo) | Entregue em `q_b2` | `q_d5` (exige); CT C; par `videobrinde|q_d4` | Salão sem Dora até 00h02; ela entra ofegante. (Ver problema 9: a ficha diz que ela voltou ao salão às 23h31) | **D** |
| `nicho` (caderno) | Só depois do epílogo, no túnel | `revAbrir()` | Caderno da Boreal, pagamentos a "R.V." | Fim do caso |

### 2.2 Perguntas

| Id | Pergunta | Prova exigida | Liberada por | Libera | Revela | Aponta |
|---|---|---|---|---|---|---|
| `q_d1` | Onde estava às 22h30? | nenhuma | início | Casa de máquinas (lição) | Dora diz "casa das 22h às 23h30", depois "fiquei no brinde" | D (mentira, sem CT) |
| `q_d2` | A luz parou à meia-noite e voltou às 00h25. Normal? | nenhuma | `q_d1` | `q_d3`, `q_d4` | "Proteção térmica", "cheguei às 00h06", "rearmei às 00h25". **Nova versão de álibi** (ver problema 2) | D |
| `q_d3` | Alguém podia usar o túnel antes da meia-noite? | `tabua` | `q_d1` | Ponte para o CT A | "Impossível, maré alta até depois da meia-noite" (mentira) | D (CT A) |
| `q_d4` | O contator foi desligado às 00h00:03; chegou às 00h06? | `gerador` | `q_d2` | CT B, CT C | "Alguém desligou... eu estava no brinde" | D |
| `q_d5` | O vídeo mostra o salão sem você até 00h02; o DESLIGA tem graxa de guincho | `videobrinde` | `q_d4` | Confissão (epílogo) | Confissão: ponta da Boreal, o caderno que paga a casa e o tratamento da mãe | D (confissão) |
| `q_g1` | Onde estava às 22h30? | nenhuma | início | `q_g2` | "No palco, a noite inteira. A chave? No cofre" | G (duas mentiras) |
| `q_g2` | A chave da adega saiu às 21h20 com a sua rubrica | `chaveiro` | `q_g1` | `q_g3` | Admite que emprestou a chave por aluguel | G |
| `q_g3` | As caixas têm a sua rubrica; não estava no palco | `caixas` | `q_g2` | Entrega `cofre` | "Estava no escritório, tirando oito mil." **Muda o álibi antes de o jogador ter o `cofre`** (ver problema 3) | G (confessa desvio) |
| `q_n1` | Onde estava às 22h30? | nenhuma | início | Entrega `camera`, abre `q_b1` (via `camera`) | Lancha, saiu 22h "e pouco", voltou 23h12 | N |
| `q_n2` | As caixas têm o código da sua lancha | `caixas` | `q_n1` | `q_n3` | Uísque, paga a Graça pela adega | N (confessa contrabando) |
| `q_n3` | O túnel dá no cais; você usa a boca? | `tabua` | `q_n2` | Pista para `q_b2` | Só na baixa-mar, até 23h45. Bernardo costuma descer para pegar garrafa | B (hábito) |
| `q_w1` | Onde estava às 22h30? | nenhuma | início | Entrega `portao`, `q_w2` | Saiu 21h50; portão 22h12; assinou a bordo do Cabo Frio | Ga (álibi) |
| `q_w2` | O senhor escreveu ao Capitão pedindo para falar a sós | `celular` | `q_w1` | Ligação `r_w` (depois de `q_w1`) | Cliente da Boreal (sem nomear). Discussão às 21h20 | Ga (confessa a discussão) |
| `q_i1` | A senhora conheceu bem este farol? | nenhuma | início | Entrega `diarioi`, `q_i2` | Entrega o diário do marido | I (nenhuma) |
| `q_i2` | O diário diz que a lanterna só para por mão de gente | `diarioi` | `q_i1` | Explica a escada | Chave geral, freio, escada só do técnico | I (nenhuma), D (indireto) |
| `q_i3` | Retirou o casaco 21h47, voltou 23h35. Onde estava? | `chapelaria` | `q_i2` | Entrega `extrato` | Em casa, em chamada com a filha, 41 min | I (álibi) |
| `q_b1` | Ficou no píer até 23h01 e saiu do quadro até 23h27. Onde? | `camera` | `q_n1` | `q_b2`, `q_b3` (indiretas) | "No banheiro da marina" (mentira) | B (CT F) |
| `q_b2` | O túnel estava aberto às 23h03; o senhor desceu? | `tabua` (+ `q_b1`, `q_n3`) | `q_b1` e `q_n3` | Entrega `videobrinde`, libera `q_b3` | "Eu fui... vi uma pessoa de luvas laranja e lanterna de cabeça puxando o guincho às 23h12" | D (testemunha) |
| `q_b3` | O que a pessoa de luva tinha de diferente? | `luvas` | `q_b2` | Liga luvas a quem as usa | "Essas aí... e o cabelo preso em trança" | D (trança e luvas) |

### 2.3 Ligações (depois de ação do jogador)

| Id | De quem | Quando | Libera | Revela | Aponta |
|---|---|---|---|---|---|
| `r_i` | Irene | depois de `q_i1` (8 ações) | Nada | O Capitão saiu do salão pela escada de serviço às 21h45 | Nenhum |
| `r_g` | Graça | depois de `q_g3` (10 ações) | Nada | Dora disse ao perguntarem pelo Capitão: "ele já subiu para a lanterna, ele desce" | D (sabia dos passos dele) |
| `r_w` | Gastão | depois de `q_w1` (8 ações) | Nada | O Capitão disse às 21h20 que o que estava embaixo "era do Estado" | Motivo, sem nome |
| `r_regina` | Regina | 8 deduções | Nada | "Não mexa em nada, me ligue antes." Sabe da "coisa embaixo da casa" | Ver problema 5 (chefe) |

### 2.4 Entrada de suspeitos tardios

- **Gastão** entra com `c:chapelaria`. Tem que aparecer depois de "Adicionar aos contatos", como manda a regra. OK.
- **Bernardo** entra com `c:camera`. Mesma regra. OK.
- Nenhum suspeito de local entra sem chegar ao local. OK.

---

## 3. Verificação das regras

| Regra | Resultado |
|---|---|
| Nenhuma pergunta cita prova que o jogador não tem | Quase tudo OK. Ver problemas 6 e 8 |
| Pergunta nova só depois do laudo que a libera | OK. Todas as exigências (`tabua`, `chaveiro`, `caixas`, `celular`, `gerador`, `camera`, `videobrinde`, `luvas`, `diarioi`, `chapelaria`) vêm antes |
| Álibi só muda depois do interrogatório e com prova de hora ou lugar | **Falha** em Dora (`q_d2`) e em Graça (`q_g3`). Ver problemas 2 e 3 |
| Texto de áudio gravado não muda | Não se aplica (não há áudio gravado ainda) |
| Suspeito tardio com "Adicionar aos contatos" | OK (Gastão e Bernardo) |
| Culpado não repete profissão de outro caso | OK ("técnica em sinalização náutica" é única) |
| Pelo menos 3 tipos de prova interativa | OK (vídeo, livro, digitais, detalhe escondido, áudio) |
| Cada suspeito tem álibi com prova ou contradição com prova | OK |
| Caso não tem culpado óbvio, com pistas falsas de álibi forte | **Falha** (problema 1) |
| Guia: duas pistas abertas e no máximo ~6 min sem descoberta | Não verificável sem o código. Ver problema 12 |

---

## 4. Contagem: quem as pistas apontam

Contei provas, perguntas, ligações e pares de dedução (DD) que apontam para cada suspeito. Peso dos pares conforme `DDPESO`.

| Suspeito | Pares DD (peso) | Contradições (CT) | Pistas de texto e ligações | Total aproximado |
|---|---|---|---|---|
| **Dora** | 9 pares: #2 alto, #5 alto, #6 alto, #7 médio, #8 alto, #9 alto, #10 alto, #11 alto, #12 alto | 3 (A, B, C) | `chapelaria` (trouxa), `chaveiro` (D. Falcão), `diario` (D.F.), `celular` (ligação 21h12), `caixa` (digital LIGA), `gerador` (revisões D.F.), `luvas` ("armário da técnica"), `q_b2`/`q_b3` (luvas e trança), `r_g` | **cerca de 14** |
| Graça | 1 (#16, baixo, falsa) | 2 (D, E) | `chaveiro` (rubrica G.M.), `caixas` (rubrica), `celular` (devolva a chave) | cerca de 4 |
| Nelson | 1 (#14, baixo, falsa) | 0 | `caixas` (código da lancha) | cerca de 2 |
| Gastão | 1 (#15, baixo, falsa) | 0 | `chapelaria` (saiu 21h52 sem devolver), `celular` (mensagem 20h40), `r_w` | cerca de 3 |
| Bernardo | 1 (#13, médio) | 1 (F) | `camera` (sumiu 23h01 a 23h27), `q_n3` (hábito de descer à adega) | cerca de 3 |
| Irene | 0 | 0 | nenhuma (só o álibi `extrato`) | 0 |

Leitura: Dora tem 8 dos 11 pares de peso alto (os outros 3 são neutros: morte, arma e motivo), todas as 3 contradições do início e a maior parte das pistas que aparecem antes do local 3. As falsas somam cerca de 10 pistas e nenhum par de peso alto. Antes de abrir a sala da lanterna, o jogador já tem pelo menos 4 razões para Dora.

---

## 5. Problemas

Os números se referem à ordem de prioridade. "Agente responsável" segue `.claude/agents/`.

1. **Culpada óbvia.** Dora tem 9 pares de dedução (8 de peso alto), 3 contradições e cerca de 14 pistas. As falsas têm 0 alto, 3 baixo e 1 médio (Bernardo). O jogador pode fechar o caso sem as pistas finais.
   - Onde: ficha, "Culpado e motivo" (diz "não é a mais óbvia", o que os dados não confirmam); DD 1 a 16; chapelaria; chaveiro; diario; celular; caixa; luvas.
   - Agente: **roteirista** (pesos e pares). Sugestão a levar à Lary: dar peso alto a pelo menos um par de cada falsa (ex.: `cofre|q_g3` ou `camera|q_b1`) e tirar a assinatura "D.F." das linhas 22h e 23h, ou dar a elas outro autor.

2. **Álibi da Dora muda sem prova.** Em `q_d2`, ela diz "quando cheguei lá embaixo, às 00h06", o que contradiz `q_d1` ("casa de máquinas das 22h às 23h30"). A prova da casa (`gerador`) só chega depois de `q_d2`.
   - Onde: `q_d2` (resposta) e `q_d4` (texto que cita "00h06").
   - Agente: **roteirista**. Sugestão: tirar o horário de chegada de `q_d2` e colocá-lo em `q_d4`, que exige `gerador`.

3. **Álibi da Graça muda antes da prova.** Em `q_g3`, ela sai do "palco" para o "escritório" e só depois oferece o `cofre` ("Quer ver?"). A mudança de lugar acontece na mesma resposta que entrega a prova.
   - Onde: `q_g3` (resposta) e a entrega de `cofre`.
   - Agente: **roteirista**. Sugestão: separar em `q_g3` (mantém o palco, entrega `caixas`) e `q_g4` (exige `cofre`, admite o escritório).

4. **Spoilers em texto de prova.** Nomeiam a culpada antes da hora:
   - `luvas`: "Do armário da técnica".
   - `chaveiro`: "D. Falcão" na lista de duas chaves.
   - `diario`: "D.F." em 22h, 23h e 01h00.
   - `celular`: "Dora Falcão (52 s)" na chamada de 21h12.
   - `caixa`: "LIGA tem digital de Dora".
   - Onde: textos das provas (`ficha.md`, seção "Locais e provas").
   - Agente: **provas** (texto da prova) e **roteirista** (decidir o que cada prova revela).

5. **Superintendência e Regina aparecem na lanterna (local 3).** O bilhete em `base` diz "sexta falei com a Superintendência", e o `celular` tem "Superintendente Regina Vaz" às 17h42. A chefe fica ligada ao Capitão já no terceiro local, antes da revelação. Isso ameaça o segredo do fim de Santos.
   - Onde: `base`, `celular`, `r_regina` ("não mexa em nada, me ligue antes").
   - Agente: **roteirista**. Levar à Lary como ponto de enredo: se for mantido, a Regina precisa ser justificada como chefe que recebeu o aviso legitimamente.

6. **Pergunta cita hora que o jogador ainda não tem.** `q_d2` fala de "voltou às 00h25", mas o horário do religamento só aparece em `gerador`, que chega depois de `q_d2`. Pela regra, precisa estar em prova já recebida ou no salão.
   - Onde: `q_d2`.
   - Agente: **roteirista** (ou marcar o religamento como fato público do salão, o que a ficha sugere mas não prova).

7. **Horário de descida do Capitão inconsistente.** A ficha diz que ele desce às 21h58 (linha do tempo e reconstrução, passo 2), mas o rádio às 22h14 diz "desço à adega na baixa-mar". O áudio ainda não foi gravado, então dá para mudar sem regravar.
   - Onde: `ficha.md`, linha do tempo (21h58), reconstrução passo 2 e `radio`.
   - Agente: **roteirista**. Decisão de enredo: levar à Lary (`DÚVIDA`).

8. **Dora e a lista de 44 anos.** A ficha diz que a única outra 44 culpada é Victor Vance, mas a `15_catalogo_casos.md` também tem Denise Cardoso (44, Camareira-chefe, O Colar do Hotel Mirante) e Íris Moura (44, cantora). Não é quebra de regra (a regra é nome, cabelo, roupa e fundo), mas a conferência da ficha está incompleta.
   - Agente: **roteirista** (conferir, não necessariamente trocar).

9. **Vídeo do brinde e a volta de Dora.** A ficha diz que ela voltou ao salão às 23h31 com cabelo molhado (chapelaria), mas o `videobrinde` mostra o salão "sem ela até 00h02". Isso só fecha se o vídeo começar às 23h58.
   - Onde: `videobrinde`, linha 23h31 e 23h58 da linha do tempo.
   - Agente: **videos** (corte do vídeo) e **roteirista** (texto da CT C).

10. **Contagem de provas errada.** A ficha diz "22 provas (17 de local e 6 entregues, mais o caderno final)". Pela lista: 16 de local, mais o caderno, mais 6 entregues, são 23 no total.
    - Onde: "Dúvidas técnicas", item 4.
    - Agente: **roteirista**.

11. **Mandado e limite de deduções desencontrados.** A ficha diz "mandado (11 de 16)", "solveAt = 12", "thr = 8" e "NT = 16". Os números precisam bater.
    - Onde: "Ordem de revelação", passo 9; "Deduções"; `DD`.
    - Agente: **roteirista** e **integrador** (valores finais).

12. **Caminho de derrota não está definido.** Faltam `win`, `vicTxt`, `fail`, `fail_por` (marcados como "a escrever"). Não se sabe se uma acusação errada permite repetir. Como o túnel, o caderno e `revAbrir()` só existem depois do epílogo do acerto, uma derrota sem retorno deixa o fim inalcançável.
    - Onde: "Solução" e "O que o caderno... e como o jogo chega ao `revAbrir()`".
    - Agente: **roteirista** (texto de derrota) e **integrador** (regra de tentativa).

13. **Túnel só no fim.** A porta e a base mandam o jogador ao túnel, mas o túnel só abre depois do epílogo. Se o jogador quiser descer antes, nada acontece. É um beco declarado, mas precisa de mensagem clara.
    - Onde: "DÚVIDA técnica 1".
    - Agente: **integrador** (tela de túnel trancada) e **provas** (texto de "alagado até domingo").

14. **Guia de 6 minutos não verificável.** Sem o código, não dá para medir o tempo entre descobertas. O trecho mais suspeito é o período entre a casa de máquinas e a adega, depois das deduções, quando as perguntas que restam dependem de `tabua`, `videobrinde` e `luvas`.
    - Agente: **integrador** (medir com o jogo rodando).

15. **Código de e5 ainda não existe.** `casos/reservado-e5.js` não foi criado, `checar-caso.js` diz "e5: não encontrado", e `teste-casos.js` não inclui e5 na lista. Nada disso pode ser testado agora.
    - Agente: **integrador**, depois que a ficha estiver aprovada.

16. **Roteiro antigo.** `ROTEIRO_NOITE_DO_FAROL_BRANCO.md` ainda tem Graça 52, Nelson 41, "Dr. Wilson Amaral" 58 e a testemunha vendo a luz acesa às 23h55. As "Decisões da CEO" já mudaram isso.
    - Agente: **roteirista** (atualizar o roteiro ou marcar como superado).

---

## 6. Becos sem saída (para o jogador, sem bug)

- **Caixas de uísque** (`caixas`): só leva a contrabando de bebida. Esperado, é pista falsa, mas nada mais sai dali.
- **Gastão**: depois de `q_w1`, `q_w2` e `r_w`, não há mais pergunta. É um suspeito com pouco a fazer.
- **Irene**: não tem par de dedução nem contradição. Só o álibi com `extrato`. Ela sai do caso sem nenhuma pista, o que é válido, mas deve ser intencional.
- **Porta e base**: apontam para o túnel, que só abre depois do epílogo (problema 13).

## 7. Solução e fim

- **Solução alcançável?** Sim, sobre os dados: 12 de 16 deduções com o motivo (`base|celular`), o como (`corpo|tabua`, `chave|corpo`, `lama|guincho`) e o quem (`caixa|luvas`, `luvas|q_b2`, `videobrinde|q_d4`). Mas as pistas falsas são fracas demais para o jogador precisar pensar.
- **Caso sem solução?** Não.
- **Fim alcançável?** Depende de três coisas ainda não prontas: o caminho de derrota (problema 12), o botão de túnel (problema 13) e o gancho `espEpiGo` em `js/41-reservado.js`, que já existe. `revAbrir()` existe em `js/54-revelacao.js` e aceita chamada sem argumento. Não há como confirmar sem o código.

---

## 8. Consultas

CONSULTA roteirista: qual é a hora de descida do Capitão, 21h58 (linha do tempo e reconstrução) ou 22h14 (rádio "desço")? A decisão de enredo é da Lary; o roteirista precisa levá-la no chat antes de qualquer texto mudar.

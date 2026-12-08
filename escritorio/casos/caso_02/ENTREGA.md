# Entrega: A Noite do Farol Branco (caso_02, premium e5, Santos)

**Para:** Lary (CEO). **De:** Gerente Code, com a sessão principal.
**Situação:** **NÃO aprovado para a main.** O conteúdo (dados, textos, áudios, vídeos de reconstrução e epílogo, arte e retratos) está pronto em grande parte, mas **e5 ainda não está no jogo**: não há registro em `index.html`, `js/02-casos-lista.js`, `js/47-trilha.js` nem em `casos/`, e as mídias de prova não existem em `assets/`. A checagem automática não pode rodar sobre o caso ainda.
**Branch:** os commits do caso estão em `ccr-0b61aa4e-vagv85`. Nada foi aplicado na main.

---

## 1. Resumo do caso

**Caso:** Santos, sábado à noite. O Farol Branco (inventado), farol histórico da ponta do cais hoje Centro Cultural do Porto, faz 120 anos e acende a lanterna. Na virada, no brinde, o feixe **para**. Subindo, acham **Capitão Otacílio Vasques**, 72, último faroleiro, morto na sala da lanterna. A luz volta às 00h25, e todos acham que o gerador rearmou sozinho.

**Culpada: Dora Falcão** (46, técnica em sinalização náutica; cuida da lanterna e do gerador; ponta local da Boreal).

**Motivo:** o túnel do contrabando (da adega do farol à boca no cais velho) é a rota de saída das peças. O Capitão achou a porta cedida na quarta e, no fim do túnel, o **caderno de pagamentos** da Boreal. Não mexeu, avisou a Superintendência na sexta e ia lacrar a porta e entregar tudo no domingo.

**Como:**
- Sábado, 22h30, maré baixa (0,20 m). Dora desce ao túnel e mata o Capitão com a chave inglesa grande do gerador.
- Arrasta o corpo até o pé do guincho de serviço, sobe o cesto pela escada de serviço (só ela, o Capitão e a administração têm chave) e deixa o corpo na sala da lanterna.
- Às 00h00:03, pela caixa de comando, desliga o feixe à mão (botão DESLIGA, de luvas laranja). Às 00h25:10 religa à mão e diz que o gerador "rearmou sozinho".
- Não pega o caderno: o túnel alaga às 23h45 e só reabre no domingo, às 09h40.

**Mecânica "a maré manda":** o túnel só dá passagem com a maré em 0,30 m ou menos. Janela de sábado: 21h15 a 23h45. Janela de domingo: 09h40 a 12h10. A **tábua de marés** (livro afixado no salão, a primeira prova) é a peça que decide quem podia estar onde e quando.
- Dora diz que o túnel só passava depois da meia-noite. A tábua mostra o contrário (CT A).
- A hora falsa é a meia-noite. A hora real é por volta das 22h30 (laudo: entre 22h e 23h30).
- O contador de voltas do diário mostra 75 voltas a menos (25 minutos parados), e o registro do contator mostra abertura manual às 00h00:03 e fechamento manual às 00h25:10 (CT B).

**Pistas falsas com álibi:** Graça (retirou a chave da adega e desviou a bilheteria; o cofre a põe na administração das 22h12 às 22h58), Lauro (a lancha está na câmera da marina no mar das 22h04 às 23h12), Dr. Gastão (portão e assinaturas a bordo às 22h25, 22h45 e 23h20), Bernardo (testemunha-chave: viu, da adega, às 23h12, uma pessoa de luvas laranja puxando o guincho; mentiu sobre o banheiro) e Irene (videochamada com a filha das 22h14 às 22h55).

**Virada:** a luz foi parada à mão para fixar uma hora que todos tinham álibi. Perguntas-chave: quando o Capitão morreu, e como a luz foi parada.

**Fim, até `revAbrir()` (ordem do roteiro):**
1. Acusação certa, perguntas finais, prisão, fila de reconhecimento (b0), reconstrução em 4 telas (b2 a b5).
2. Epílogo gravado de Dora (voz e vídeo `e5_epi`).
3. Botão "Descer ao túnel (maré de domingo, 09h40)": tela do túnel com a tábua de domingo, a porta aberta e o nicho no fim do túnel, de onde sai o caderno.
4. Ao pegar o caderno, chama `revAbrir()`: a Corregedora Leonor Bittencourt liga (`lig1`); o jogador acusa a Regina com o caderno; a Regina responde (`lig2`); a Leonor fecha (`fim`). Não há ligação da Regina depois do túnel (decisão da CEO).

**Números:** 20 perguntas, 20 deduções (`NT` 20, `thr` 8, `solveAt` 14, `top` 17), 6 contradições (`TOTAL_C` 6). Provas: 23 no total (16 de local no Caderno, 6 entregues em conversa, e o caderno do túnel, que fica fora do Caderno).

**Elenco final:** Dora Falcão (46), Graça Meireles (53), Lauro Cardim (43), Dr. Gastão Amaral (59, Agente marítimo), Bernardo Lessa (21), Irene Maciel (67), Capitão Otacílio Vasques (72, vítima). Nenhum nome, idade-perfil ou profissão do culpado repete o catálogo `15_catalogo_casos.md` (conferido na ficha).

---

## 2. Arquivos (conferidos com `ls` e `stat`)

Todos os caminhos são a partir da raiz do repositório.

**Ficha, roteiro e textos**
- `escritorio/casos/caso_02/ficha.md` (ficha; ver aviso sobre trechos desatualizados na seção 3)
- `escritorio/casos/caso_02/dados.json` (**versão final**, 65 KB)
- `escritorio/casos/caso_02/reservado-e5.js` (`const J` igual a `dados.json`, mais o motor do caso, 64 KB)
- `escritorio/casos/caso_02/falas_para_audio.md` (roteiro dos áudios)
- `escritorio/casos/caso_02/mapa_de_pistas.md` (revisão de Falhas, rodada 3)
- `escritorio/casos/caso_02/plano_vozes.md` (plano de vozes)
- `escritorio/casos/caso_02/biblia_visual.md` (bíblia visual)
- `escritorio/casos/caso_02/andamento.json` (andamento do caso)
- `ROTEIRO_NOITE_DO_FAROL_BRANCO.md` (raiz: roteiro completo; proposta na parte 1, roteiro na parte 2)

**Arte (provas, cenários, livros)**
- `escritorio/casos/caso_02/arte/reservado-e5-arte.js` (cenários, provas desenhadas, detalhes escondidos, digitais, vídeos, áudio do rádio; fonte da verdade de posições)
- `escritorio/casos/caso_02/arte/conferencia_provas.png`, `conferencia_cenarios.png`, `conferencia_livros.png`, `conferencia_videos_planta.png` (folhas de conferência)

**Retratos**
- `escritorio/casos/caso_02/avatares/avatares_extras.js` (`PDX` de 7 personagens)
- `escritorio/casos/caso_02/avatares/folha.png`, `_zoom_rostos.png`, `_zoom_gastao_capitao.png`

**Capa, cartão e miniatura**
- `escritorio/casos/caso_02/imagens/capa.png`, `mini.png`, `cartao.png` (sem texto; o texto é escrito por `tools/capa.py`)
- `escritorio/casos/caso_02/imagens/capa_cena.js` (cena da capa, miniatura e cartão)

**Áudios (11 MP3, em `escritorio/casos/caso_02/audios/`)**
- Lembranças por telefone: `e5_r_i.mp3`, `e5_r_i_a.mp3` (Irene); `e5_r_g.mp3`, `e5_r_g_a.mp3` (Graça); `e5_r_w.mp3`, `e5_r_w_a.mp3` (Gastão).
- Chefe: `e5_r_regina.mp3`, `e5_r_regina_a.mp3` (Regina, voz Erinome).
- Epílogo: `e5_epi_voz.mp3`, `e5_epi_voz_a.mp3` (Dora).
- Prova de rádio: `e5_radio.mp3` (Capitão, 16,5 s).
- Sufixo `_a` é a versão da delegada; sem sufixo, a do delegado.

**Vídeos (em `escritorio/casos/caso_02/videos/`, cada um com `.mp4` e `.jpg`)**
- Fim do caso: `e5_b0` (reconhecimento), `e5_b1` (prisão), `e5_b2` a `e5_b5` (reconstrução).
- Epílogo: `e5_epi`.

**Ainda não existem (produção ou integração)**
- Vídeos de prova `e5_camera.mp4` (câmera da marina) e `e5_videobrinde.mp4` (vídeo do brinde): roteiro de quadros em `ROTEIRO_NOITE_DO_FAROL_BRANCO.md`, seção "Vídeos de prova".
- Fotos do celular `e5_cel_porta.png` e `e5_cel_corredor.png`.
- Provas PNG `e5_<id>.png` em `assets/provas/`.
- Cenários `e5_loc_<local>.webp` (salao, escada, lanterna, maquinas, adega, tunel) em `assets/casos/`, e `capa_e5.webp`.
- Opções da prisão `e5_op_<k>.webp`.
- Nenhum arquivo `e5_*` existe hoje em `assets/`, `casos/` ou `js/`.

---

## 3. Revisões

### 3.1 Histórico (pelos commits do caso)
- **Texto:** reprovou na rodada 1 (`fabcfe0`), recebeu correções na rodada 2 (`6a216d2`) e reprovou na rodada 3 (`571dbb7`).
- **Coerência:** correções na rodada 2 (`6a216d2`) e reprovou na rodada 3 (`571dbb7`).
- **Falhas:** reprovou na rodada 2 (`42f5b64`) e na rodada 3 (`8a05ce8`, com o mapa de pistas).
- Depois da rodada 3, os ajustes foram aplicados **sem nova revisão** (`e3ea17c`, `8ae6315`). O andamento marca texto, coerência e falhas como "concluído, sem nova revisão".

### 3.2 O que o mapa da rodada 3 apontou, e o estado agora
Conferido nesta entrega contra `dados.json` e `reservado-e5.js`. O mapa numera P1 a P9, mas não tem itens P5 nem P6.

| # | Apontamento (rodada 3, Falhas) | Estado agora | Quem refaz |
|---|---|---|---|
| P1 | Equilíbrio: pistas falsas com peso "alto" (6 pares); o guia pede "baixo (pista falsa)" | **Parcial.** Os seis pares das falsas passaram para "médio (pista falsa)". O guia (`escritorio/referencias/12_premium__guia.md`, linha 32) continua pedindo "baixo". Ficha ainda diz "peso médio" | roteirista (alinhar peso ao guia ou ao que a CEO decidir) |
| P2 | Livro da chapelaria aponta Dora cedo ("Dora Falcão · 1 trouxa") e a dica `c:chapelaria` manda pensar "para onde ela foi" | **Parcial.** A dica foi neutralizada. O livro ainda diz "Dora Falcão · 1 trouxa · 22h02 / 23h31" (os outros, só casaco ou jaqueta) | roteirista (`interativos.pg.chapelaria` em `dados.json` e `reservado-e5.js`) |
| P3 | Álibi de Dora: a regra "muda só em q_d4 com o gerador" não confere | **Parcial.** CT B mudou para `q_d4 × gerador` (certo). Mas `AL.dora.quebra` continua `c:videobrinde`, prova que o jogador recebe em `q_b2`, e não em `q_d4`. A regra ainda não está fechada | roteirista (decidir a regra e ajustar `AL`) |
| P4 | Graça: CT E quebrava o palco em `q_g1`, antes de `q_g4` | **Parcial.** CT E agora é `q_g4 × cofre` (certo). `AL.graca.quebra` segue vazio (`["c:cofre",""]`), então o álibi não diz onde muda | roteirista |
| P7 | Caderno sem a décima linha do Farol | **Não corrigido.** `casos/revelacao.js` ainda tem 9 linhas (c0, r2, c3, e1, r3, e2, c5, c6, c4). A linha do Farol, aprovada pela CEO, não entrou | integrador |
| P8 | e5 fora do jogo (`index.html`, `casos/`, `js/47-trilha.js`) | **Não corrigido.** Nada registrado; Santos ainda com `soon:1` e sem `e5` em `cs`. `checar-caso.js e5` diz "não encontrado" | integrador |
| P9a | Celular de Graça: "devolvo antes de amanhecer" contradiz a devolução às 22h07 | **Corrigido.** Agora "Otacílio, estou com a chave da adega, devolvo já já" (21h25) | — |
| P9b | Ficha: "23 provas", "19 perguntas", "peso médio", `r_g` "depois de q_g3" | **Parcial.** A ficha já diz 20 perguntas e `r_g` depois de `q_g4`, mas ainda diz "peso médio" e ainda traz o epílogo antigo (ver 3.3) | roteirista (ficha) |
| P9c | Dora: "a Graça me mandou ver, às 00h20", sem prova | **Corrigido.** A frase não existe mais em `dados.json` nem em `reservado-e5.js` | — |

### 3.3 Itens novos desta checagem (não estavam no mapa)
- **X1. Epílogo: três versões.** A ficha traz "Era só um caderno, delegado. Mas pagava tudo." O plano de vozes propõe trocar por "Era só o que o Capitão achou embaixo da casa. Mas pagava a minha casa." (DÚVIDA 1, sem resposta registrada). O que está em `dados.json` e foi gravado é "Eu só queria cuidar da luz, delegado. O resto pagava a casa da minha mãe." A mudança não tem decisão da CEO. Se a CEO escolher outra, o áudio tem de ser regravado. Quem refaz: roteirista (ficha) e a CEO decide.
- **X2. Ponte da Malu.** A ficha pede a mensagem "Delegado, o relatório do Farol já está protocolado" (ponte). O guia do universo (`escritorio/referencias/14_universo_boreal.md`) diz que o último caso de cada cidade (premium) não tem mensagem de ponte, e `casos/pontes.js` não tem nenhum premium (e1 a e4). Conflito a resolver pela CEO.
- **X3. Guia: 130 s ou 240 s.** O texto (`guia.regras` em `dados.json`, e a regra em `reservado-e5.js`) diz 130 s. `reservado-e5.js`, linha 36, define `E.guia={parado:240000,...}`, e o motor usa 240 s como padrão. O mapa marcou o 240 s como "ignorado por instrução". Falta decidir qual vale. Quem decide: CEO; quem ajusta: integrador.
- **X4. Leitura dos áudios.** Os 11 MP3 foram gerados às 19h13. O texto dos áudios (`falas_para_audio.md`) mudou depois só em duas linhas: a direção do rádio, de "cerca de 16 s" para "16,5 s" (o MP3 tem 16,54 s, então confere), e a troca "Nelson" por "Lauro" numa seção que não é áudio. As falas gravadas batem com o texto atual.
- **X5. Vídeo do epílogo.** `falas_para_audio.md` cita `assets/v/e5_epi.mp4` e `e5_epi_a.mp4`. Só existe `e5_epi.mp4` na pasta. Confirmar se a versão da delegada precisa de vídeo próprio ou se o mesmo serve.
- **X6. Número do caso.** `dados.json` e `reservado-e5.js` trazem "Arquivo Reservado nº 05/2026". A CEO decidiu manter, como nos outros premium. Registrado só para constar.

### 3.4 Revisões de texto e coerência (rodada 3): o que falta
Não há arquivo salvo com a lista dos 12 itens de texto nem com os itens mecânicos de coerência (só o `mapa_de_pistas.md` foi salvo). Esta entrega não consegue listar esses itens um a um. Pedido aos revisores está no fim da mensagem da sessão principal.

### 3.5 Testes
| Teste | Resultado |
|---|---|
| `node tools/teste-casos.js http://localhost:8765` | **0 falhas, 12 avisos**, todos de casos já publicados (c0 a e4). **e5 não está na suíte**: o teste não joga o caso |
| `node tools/checar-caso.js http://localhost:8765 e5` | **"e5: não encontrado"** (código de saída 1). Nenhuma imagem em `tools/_checagem/caso_02/` |
| Abrir imagens de checagem e o fim com `CUT={k:'end',n:0}` | **Não feito.** Depende de o caso estar registrado |
| Simulação de alcance (20 perguntas, 22 provas no Caderno, 20 pares, `solveAt` 14) | Feita pela revisão de Falhas sobre `dados.json`. Não repeti |

O servidor de teste (`python3 -m http.server 8765` na raiz) foi iniciado em segundo plano nesta sessão para rodar as ferramentas.

---

## 4. Decisões

### 4.1 Tomadas pela CEO (aprovadas, na ficha)
- Caderno só no nicho do túnel (sob a base da lanterna, só o bilhete e a chave).
- Sem ligação da Regina depois do túnel; o fim de Santos é a Leonor (`fim`).
- Vazamento do Farol: telefonema do Capitão à Superintendência, sexta 17h42. José continua "1". Décima linha do Farol no caderno.
- Tom da Regina no meio do caso aprovado.
- Bernardo vê às 23h12, da adega, uma pessoa de luvas laranja puxando o guincho.
- Dr. Wilson Amaral vira **Dr. Gastão Amaral** (`gastao`), para não confundir com Lauro.
- Idades: Graça 53, Lauro 43, Gastão 59 (Agente marítimo).

### 4.2 Tomadas pela sessão principal (pedidas nesta entrega)
- Nelson vira **Lauro**.
- Idade da Dora: **46**. A ficha atribui a troca de 44 para 46 à CEO; esta entrega a registra aqui também, para conferência.
- Wilson vira **Gastão**, profissão **Agente marítimo** (a profissão de "Despachante aduaneiro" é de Adalberto Freire, culpado de Carga Desviada).
- Regina só nomeada fora das provas (nenhuma prova cita o nome dela; bilhete e celular dizem "Superintendência").
- "nº 05/2026" mantido, como nos outros premium.

### 4.3 Pendências de integração (integrador)
Na ordem do jogo:
1. **Registrar e5 no jogo:** `index.html` (scripts `casos/reservado-e5.js` e `casos/reservado-e5-arte.js`, como e4 em linhas 147 e 148); `js/02-casos-lista.js`; `js/47-trilha.js` (tirar `soon:1` de Santos e pôr `['e','e5']` em `cs`).
2. **Caderno:** décima linha em `casos/revelacao.js`: `{caso:'e5', txt:'Aviso: o Capitão achou a porta do túnel', val:'R$ 30.000', a:'R.V.'}`.
3. **Vozes:** acrescentar as chaves e5 em `casos/voz.js` (lembranças, Regina, epílogo, rádio). Leonor: conferir os arquivos `rev_leonor_*` já existentes (ver a DÚVIDA 2 do plano de vozes).
4. **Celulares:** `cela('e5','celular',...)` em `casos/celulares.js` (texto em `dados.json`, campo `celular`). É o primeiro premium com celular.
5. **Pontes:** só se a CEO decidir pela ponte da Malu (X2).
6. **Dossiê:** ficha de vazamento `e5` (tit "A porta do túnel", `tl` Sex 17h42, Sex 18h30, Sáb 22h30), ponto "Túnel do Farol" (`{caso:'e5',n:'Túnel do Farol',tipo:'túnel do contrabando',ic:'🔦',c:'Santos',o:'rota das peças'}`), e tirar o botão "▶ Teste" ao fim.
7. **Mídias para `assets/`:** vídeos `assets/v/e5_b0` a `e5_b5` e `e5_epi` (`.mp4` e `.jpg`); áudios em `assets/voz/`; provas em `assets/provas/`; cenários e capa em `assets/casos/`. Os vídeos de prova `e5_camera.mp4` e `e5_videobrinde.mp4` ainda precisam ser feitos.
8. **Tela do túnel e botão "Descer ao túnel (maré de domingo, 09h40)"**: a tela de quatro toques (boca, porta, nicho, caderno) está em `reservado-e5.js`. O gancho no epílogo (`espEpiGo`, `js/41-reservado.js`) pode precisar de ajuste (DÚVIDA técnica 1 da ficha). Ao pegar o caderno, chamar `revAbrir()` (`js/54-revelacao.js`).
9. **Tocador do rádio:** o `radio` usa `EVA.radio=eprop` (imagem). Falta o áudio: reaproveitar `E.clipes` de e4 com um clipe, ou `AR.tape` com `assets/voz/e5_radio.mp3` (DÚVIDA técnica 2).
10. **Painel "Fios do álibi":** `espAlibiHtml` está fixo para e2 (nome "noemia"). `reservado-e5.js` não liga `E.fios`. Só é preciso se a CEO quiser o painel em e5 (DÚVIDA técnica 5).
11. **Guia:** acertar 130 s ou 240 s (X3).
12. **Posições:** as posições das provas nos cenários e dos detalhes escondidos são estimadas; calibrar com as imagens finais (DÚVIDA técnica 7).
13. **Catálogo:** depois de integrado, rodar `node escritorio/scripts/catalogo.js` e atualizar `escritorio/referencias/15_catalogo_casos.md`.
14. **Testes:** incluir e5 em `tools/teste-casos.js` e rodar `checar-caso.js e5`; abrir o fim com `CUT={k:'end',n:0}`.

### 4.4 Ficha desatualizada (roteirista)
A ficha diz que `dados.json` é a versão final, mas ainda traz: "peso médio" (seção "Versão escrita", item Equilíbrio) e o epílogo antigo (X1). A DÚVIDA técnica 4 já está correta (20 perguntas, 22 provas no Caderno).

---

## 5. O que só se confirma ouvindo ou olhando no jogo
- **Pronúncias** (`plano_vozes.md`, seção 9): Otacílio, Vasques, Falcão, Cardim, Amaral, Boreal, Bittencourt; "Delegado" e "Delegada" com D claro; "maré baixa" sem comer o hífen.
- **Vozes:** a confissão da Dora soa calma e convincente, sem parecer ator de novela; Algenib para o Capitão (reserva: Iapetus) no rádio; Autonoe distinta de Erinome (Regina) e de Gacrux (Irene).
- **Rádio:** os 9 s de microfone aberto depois da fala (DÚVIDA 4 do plano de vozes): decidir se o áudio inclui esses segundos.
- **Retratos:** semelhança entre Irene e Célia Prado (c2), Gastão e Sérgio Quintela (c5), Dora e Denise Cardoso (d1), mitigadas com `comb`, `tee` e `rabo`. Óculos de Graça e Irene e relógio de Lauro e bengala de Irene não têm token no renderer (pendências P1 e P2 da bíblia; ver CEO).
- **Cenário e provas:** legibilidade da tábua (linhas em destaque, 21h15 a 23h45), do livro do gerador e do celular; provas nas superfícies livres, sem sobrepor objetos.
- **Vídeos b0 a b5 e epílogo:** padrão dos premiums (anatomia, círculo laranja, cone de luz); sincronia com a fala do rádio e com o salão (Dora sai 23h58, luz apaga 00h00, volta 00h02).
- **Dificuldade:** se a trouxa de Dora ainda aponta cedo demais (P2); se o peso das pistas falsas parece justo; se o jogador chega à Dora sem ser óbvio; se o tempo sem descoberta fica perto de 6 minutos; se o guia (130 s ou 240 s) soa certo.
- **Capa:** o texto entra por `tools/capa.py`; ver a capa sem texto e com texto. Não olhei as imagens de capa nesta entrega.

---

## 6. Para decidir (CEO)
1. **Epílogo da Dora:** manter "Eu só queria cuidar da luz..." (gravado) ou trocar (regravar).
2. **Guia:** 130 s (texto) ou 240 s (motor).
3. **Peso das pistas falsas:** "baixo" (guia) ou "médio" (como está).
4. **Ponte da Malu no Farol:** manter (ficha) ou não (regra de premium, como e1 a e4).
5. **Óculos** de Graça e Irene: criar token novo no renderer ou sair sem óculos.
6. **Vítima:** manter "Vasques" (soa perto de "Vaz") ou trocar para "Otacílio Barros".
7. **Painel "Fios do álibi"** em e5: ligar ou não.
8. **Rádio:** o áudio inclui os 9 s de microfone ou termina em "meia hora".
9. **Desfecho da Regina** (antes do túnel): é fala gravada ou só texto.

# Graves da revelação da Boreal

Testes: `node tools/teste-casos.js http://localhost:8765` = 0 falhas (12 avisos, nenhum novo). Não alterei texto narrativo, áudio, PNG ou MP4. Sem commit.

## FEITO

1. **A revelação trava sem saída (CONFIRMADO)**
   - Reproduzido em Playwright: com só o Farol concluído (`META.done.e5`), a tela de acusação mostra 2 provas (o caderno e o vazamento do Farol). O botão ACUSAR exigia 3 anexos e nunca passava.
   - `js/54-revelacao.js`: novo `nec()` = `min(3, 1 + vazamentos concluídos)`. `revAnexo`, `revAcusar` e o texto da tela usam `nec()` em vez do 3 fixo.
   - Antes: "Anexe 3 provas do seu dossiê (0 de 3)", sem saída com menos de 3 provas. Depois: quem tem 2 provas anexa 2 ("0 de 2"). Com 1 só, "anexe a prova". Quem tem 3 ou mais vê o mesmo texto de antes. O caderno continua obrigatório (`semCaderno`).
   - Testado: com 2 provas, escolher a Regina, anexar caderno e Farol e acusar passa para a ligação final.

2. **A revelação não tem volta se o jogo fechar (CONFIRMADO)**
   - `js/54-revelacao.js`: `revAbrir` agora grava `META.rev.ini`. `revIr` grava `META.rev.st` (etapa atual). Ao chegar na última tela, grava `META.rev.end`. A acusação certa continua gravando `fim` (agora sem apagar `ini` e `st`).
   - Novas funções `revPend()` (há `ini` sem `end`) e `revRetomar()`. A retomada volta na etapa gravada. Se a acusação já foi acertada (`fim`), volta na ligação da Regina. Os anexos escolhidos não são guardados (o jogador refaz a seleção).
   - `js/53-dossie.js`: o Dossiê mostra o botão "Retomar: o caderno da Boreal" no topo de todas as abas enquanto `revPend()`.
   - Não gravo nada em `revAbrir(true)` (modo de teste).
   - Testado: `META.rev={ini,st:'acu'}` + `revRetomar()` reabre direto na acusação.

3. **Mensagens da Corregedoria perdidas fora de ordem (CONFIRMADO no código)**
   - `js/53-dossie.js`: `dosCidade` retornava sem fazer nada para nf, pir e bh enquanto o dossiê não tinha `ini`. Só Tiradentes abre o dossiê, e a recuperação (`PEND`) só cobria quem já tinha `trfin.tir` ao carregar.
   - Antes: quem terminava Nova Friburgo, Piracicaba ou BH antes de Tiradentes nunca recebia as mensagens dessas cidades (e `d.ct[cid]` ficava sem marcação).
   - Depois: ao ativar `ini` na mensagem de Tiradentes, `dosCidade('tir')` marca como recebidas as mensagens das cidades que já tinham a ligação de fim concluída (`META.trfin`). Elas aparecem na aba Contato, como já fazia o `PEND`. Nenhum texto mudou.

## NÃO ERA REAL

Nada: os três itens se confirmaram.

## PRECISA DE DECISÃO

- Os achados médios vizinhos (caderno sem os vazamentos r6 e c9; colunas do vazamento do Farol no Dossiê; "detalhe da alavanca, para a curadora") mudam conteúdo narrativo ou lembram textos de `casos/revelacao.js`/`casos/dossie.js`. Não mexi, como pedido (só graves, sem mudar narrativa).
- A mensagem de Tiradentes continua levando a mensagem de cada cidade anterior sem avisar na hora (só chip no Contato). Se a Lary quiser um aviso, é decisão de design.

# Correções e1, e2, e3, e4 (Arquivos Reservados)

Fonte: `analise_achados_completos.txt`, linhas 225–300 (e1 a e3) e 309–345 (e4). Teste: `node tools/teste-casos.js http://localhost:8775` com 0 falhas. Sem commit. Nenhum texto com voz gravada foi alterado (ligações `r_*`, epílogos `*_epi_voz`). Nenhum PNG/MP4/`js/03-estado.js`/motor tocado. As linhas dos arquivos de caso são longas (dados em uma linha só): a linha vai indicada, o trecho vem entre aspas.

## O Silêncio de Santa Clara (casos/reservado-e1.js)
- Terço descartado como "sem relação": **corrigido**. O terço deixou de ser prova opcional-descartada (h=0) em `LO.coro` (e1.js:3); o laudo escrito em `RES.terco` agora aparece. Continua opcional na perícia (`opcional_pericia`).
- Fios antecipam o laudo: **corrigido**. Fios de terço, lanterna, xícara, portão e foto da vigília reescritos como pergunta neutra (e1.js:3, `guia.fios`). Nada de resultado de laboratório na coleta.
- Frase repetida na descrição (diário, fatura, foto): **corrigido**. O fio só é somado se a descrição ainda não o contém (e1.js:13); fio da foto reescrito ("De quem é esse anel?").
- Térmica "menos de uma hora": **corrigido** ("pouco mais de uma hora"), reservado-interativo.js:18.
- Frade "recolhe" algo / 21 min até Margarida gritar: **corrigido em parte**. A opção "por manipulação" de `xq.margarida` virou "pelo choque e pelo medo de quem viu" (e1.js:3). O que ele recolhe junto à escada e por que ela espera 21 minutos: **precisa da Lary** (DÚVIDA 1).
- Mandado/Frei com 6 deduções: **corrigido**. `E.thr=11` (e1.js:9, barrinha do guia e nota N7, que dispara por `thr`), N7 e `proximo_passo[10]` dizem 11.
- Contador do resumo: **corrigido**. `TOTAL_C=15`, `TOTAL_Q=21` (e1.js:3 e :9). Conferido por script: 15 provas e 21 falas (18 perguntas + 3 ligações).
- Ligação do Matias repete q_t2: **precisa da Lary / regravar** (`e1_r_t` tem voz; a alternativa de disparar só sem q_t2 faria a ligação quase nunca tocar).
- Ligação da Benedita "Hoje não voltou" na mesma noite: **precisa regravar** (e1.js:26, voz `e1_r_b`).
- Diário, ostensório vira "ela" e "Trezentos e seis anos": **corrigido o texto** (e1.js:3, `diario.paginas[0]`: "eu não o vejo", "ele dorme", "Três séculos desde 1720"). **A imagem `e1_diario_1.png` ainda tem o texto antigo** (PNG proibido): precisa ser refeita.
- "Véspera da festa de Santa Clara" em 12 de agosto: **precisa da Lary** (DÚVIDA 2).
- "inventário 2022": **corrigido** ("inventário antigo, conferir com o capelão"), reservado-interativo.js:21.
- Concordância "ostensório de latão encomendada": **corrigido** (DD fatura|q_t1: "a réplica de latão do ostensório, encomendada por...").
- Linha do Matias "desde que a Madre falou em cortar a verba": **corrigido** ("desde o começo da semana", q_t1).
- PT.margarida "21:55 Reage à foto": **corrigido** (hora "—").
- Objetivo do Ateliê: **corrigido** ("Os desenhos de Margarida apontam para cá...") em `LO.arq.obj` e `guia.objetivos.arq`.
- Freiras de batom no retrato: **precisa conferir no desenho** (reservado-arte.js, `lipstick` em margarida/benedita/clotilde); não alterado (visual).
- Guia só após 4 min: **já ok** (o motor limita a 130 s em qualquer aba; ver `correcoes_motor_reservado.md`).

## O Tempo de Bastos (casos/reservado-e2.js)
- Pai da Noêmia nos anos 1890: **já ok** (papel e nanquim "anos 1970", caderno "da geração anterior").
- Confissão antes do último local: **corrigido**. `q_n5` agora exige o laudo dos desenhos (Arquivo) em vez do da alavanca, e a pergunta abre com "Estes desenhos são do seu pai." (e2.js:3, `SU[noemia].q`).
- Ordem real dos locais x mapa: **corrigido**. `LO` reordenado para torre, oficina, salão, portaria, escritório, arquivo (e2.js:3), igual a `plan`, `LN` e ao guia. `LOCT` não mudou.
- Dica do escritório / fio do telefone: **corrigido** (dica: "A ligação prova que Aurélio estava vivo às 20h31. Junte com o relógio de bolso..."; fio e laudo do telefone: "Quando ele morreu de verdade?").
- Deslize final fraco (q_n4/CT): **precisa da Lary** (DÚVIDA 3).
- Onde estava o autômato: **corrigido** com uma frase no passo 4 da reconstrução ("devolve o autômato ao salão... sem tempo de subi-lo ao pedestal"). Confirmar (DÚVIDA 4).
- Contador do resumo: **corrigido** (`TOTAL_C=15`, `TOTAL_Q=21`).
- TL cita o que o depoimento não diz: **corrigido**. `q_d1` agora diz "Às 21h40 ainda vi a luz da oficina acesa..."; a entrada 22:25 usa `start`.
- Molde na gaveta sem explicação: **corrigido** com uma frase no passo 4 (ela esconde o molde numa gaveta do quadro de chaves enquanto Seu Dalmo dorme; bate com a ligação r_d das 21h30). Sem dizer que foi para incriminar ninguém.
- Livro de chaves, duas versões: **corrigido** ("Normalmente preso ao quadro de chaves da guarita"; a "linha raspada/terceiro registro" virou uma mancha de óleo fluorescente) e "Seu Daimo" virou "Seu Dalmo", reservado-interativo.js:34 e :37.
- Câmera "das 20h30 às 22h15": **precisa da Lary** (DÚVIDA 5; horário).
- Rafael idade 29: **corrigido** (`age:22` em reservado-e2-arte.js:8; catálogo `15_catalogo_casos.md` linhas 67 e 276).
- Suspeitos sem álibi provado (`AL` vazios): **precisa da Lary** (decisão de álibi).
- Textos: "Chuva fina na vidraça" (corrigido), frase repetida do laudo do autômato (removida). O trecho "só a polícia e a perícia sabiam" do laudo da alavanca foi mantido: faz parte do deslize (DÚVIDA 3).
- Resumo/motor (rodada obriga deduções de pista falsa, espera de laudos): fora do escopo (motor).

## O Último Número (casos/reservado-e3.js)
- 5 perguntas sem resumo (TS): **já ok** (e3.js:8 acrescenta `q_z6`, `q_r3`, `q_r4`, `q_v3`, `q_v4`).
- Matriz marca a culpada: **já ok em parte**. Gertrudes está "dúvida", como Zora e Tico. As linhas "livre" de Rocco, Valquíria e Aldo ficam: decisão já registrada em `e1_e4.md` (mecânica intencional).
- Guia "mandado liberado" com 11 deduções: **já ok** (e3.js:30 usa 13 e `solveAt=13`; `proximo_passo[10]` diz 13).
- Fita (quem parou, rebobinada, pôs no aparelho): **corrigido**. Descrição "parada no fim da marcha", laudo "tocou a faixa inteira... e parou sozinha no fim", TL 23:49 e reconstrução passo 4 ("aperta PLAY na fita que já estava no toca-fitas"; Aldo já dizia que ela estava no aparelho desde a tarde).
- Rocco ouve a bengala "às 23h49 vindo da tenda": **precisa regravar** (`e3_r_r` tem voz; DD bengala|r_r repete o horário).
- Como Gertrudes soube da venda: **corrigido** (passo 1: Hermínio a leva à pista para contar da venda antes do anúncio).
- Carta sem trecho sobre a Valquíria: **corrigido** (cláusula 4 na página da carta, reservado-interativo.js:56, e frase no laudo `RES.carta`).
- TL com fonte e hora erradas: **corrigido**. Briga fonte `q_z1` ("Duas vozes... uma delas de mulher", e `q_z1` agora diz "por volta das 23h25"); queda 23:25, tampa 23:30; array ordenado; fontes de `A tampa fecha`, `A fita no PLAY` e `O delegado chega` ajustadas (sem avisos novos).
- Ar na caixa "quinze, vinte minutos": **corrigido** ("meia hora, se tanto", q_r3).
- Tico vê tudo de trás da carreta: **precisa da Lary** (DÚVIDA 6; mexe nos depoimentos).
- Horários por extenso: **corrigido** em perguntas, respostas, DD, DH, CT, laudos e `xq` ("23h44" etc.; "meia-noite e doze" virou "00h12"). Ficaram por extenso só as ligações `r_*` (voz) e "onze e vinte" falado por Zora sem forma "23h". Bilhetes do Tico em CAIXA ALTA: **não alterado** (exige fonte de bilhete; é desenho do personagem).
- Excesso de leitura nas respostas: **não alterado** (corte editorial grande, risco de perder pista de dedução como q_r3|caixa). Anotado.
- Sustos sem aviso: fora do escopo (motor `js/41` e `js/46`).
- Contador do resumo: **corrigido** (`TOTAL_C=15`, `TOTAL_Q=26`: 23 perguntas + 3 ligações).
- q_z5 cita Aldo sem tê-lo ouvido: **corrigido** (agora só depois de `q_a1`).
- `fail_por` copiado de e2: **corrigido** (`Regina: "Não fecha." ...`).
- Ligação da Zora repete q_z4: **precisa regravar** (voz).
- Taxa de proteção em três lugares: **corrigido** (ficou só a cartola; q_z5 e o papelzinho da garrafa, reservado-interativo.js:47).
- "o xale" em q_v3: **corrigido** ("a roupa").
- "Chaveiro": **corrigido** ("quem trabalha no som", "o pessoal do som abriu o cadeado", 3 ocorrências).
- Português/data: **corrigido** ("das 23h20", "escondido com capricho", slide "Madrugada de domingo, 00h40").

## A Voz da Madrugada (casos/reservado-e4.js, linhas 309–345 da análise)
- Culpada se entrega na primeira fala: **corrigido**. Três batidinhas saíram da saudação (`hi`) e de q_l1; ficam em q_l3.
- Som decisivo fora da transcrição: **corrigido** em `xarope` e `recado_lia` ("[som: três batidinhas de metal na madeira]"), e4.js:4. A linha "[som: bips de porta]" do recado ficou (ver abaixo).
- Cléo e a segunda dose (ligação r_c, `E.TS.r_c`, DD m_xarope_amargo|r_c): **precisa regravar** (voz `e4_r_c`; o texto do TS e do DD repete a voz).
- Frasco citado como laudo, sem prova: **corrigido em parte** (reconstrução: "pegou os comprimidos do frasco... e os triturou"). Criar a prova "frasco das gotas" com laudo próprio **precisa da Lary** (prova nova, imagem e clipe/ícone).
- Durações nos laudos: **corrigido**. Ajustadas pelas durações medidas dos MP3 (ex.: cleo_demo 37 s, ensaio_davi 40 s, xarope 20 s).
- Registro "23h a 0h15" x marca 0h20: **corrigido** (nome "23h a 0h30", e4.js:3 e :4).
- Capítulo "23h45" em 43 s: **não verificado** (exige ouvir o MP3).
- Bips de porta no recado das 23h05: **precisa da Lary** (a transcrição descreve o áudio gravado; não dá para trocar sem ouvir).
- Dica x guia (Íris e Tadeu x Wagner): **corrigido** (`proximo_passo[5]` agora "Íris e Wagner").
- Derrota cita "seguro": **já ok** (o texto atual de `fail_por.iris` não cita seguro).
- CT q_l1 "na saída e na volta": **corrigido** ("às 23h39 e às 23h52, entrando e saindo do estúdio").
- Papel adianta o baque: **corrigido** ("enquanto o locutor já não falava").
- Retratos x descrição: **corrigido em parte** (reservado-e4-arte.js: comentário "Rádio Nova Madrugada"; Tadeu com boné cinza e colete; Cléo com cabelo curto platinado). A jaqueta jeans com tachas da Cléo não existe no repertório do retrato: não alterado. **Conferir o resultado visual.**
- "Derrubou outro bebê": **não alterado** (é fala gravada em `e4_cleo_demo.mp3`; a transcrição tem que seguir o áudio).
- Contadores do e4 (mesmo defeito dos outros): **corrigido** (`TOTAL_C=25`: 15 clipes + 10 marcas que entram em dedução; `TOTAL_Q=21`).

## DÚVIDAS para a Lary
1. e1: o que o frade "recolhe" ao pé da escada (desenho `pgC`) e por que Margarida espera 21 minutos (21h47 até 22h08) para descer e gritar? Sugestões do achado: ele recolhe o terço caído ou a tampa da garrafa; ela ficou paralisada até ele sair. O terço, hoje, é o que Margarida segura.
2. e1: manter "Véspera da festa de Santa Clara" em 12 de agosto (a festa litúrgica é 11 de agosto)? Mudar mexe nas páginas do diário (PNG).
3. e2: o deslize de Noêmia hoje é "a alavanca só se solta por dentro" (conhecimento de ofício). Trocar para o fato "a alavanca estava na posição de manutenção" (só polícia e perícia sabiam) muda q_n4, q_n5, o resumo, o CT e o laudo da alavanca. Aplicar?
4. e2: confirmar que o autômato volta ao salão antes de a polícia chegar (frase nova no passo 4).
5. e2: Noêmia diz que a câmera a mostra "das 20h30 às 22h15"; 22h15 da câmera é 22h57 real, com o corpo achado às 22h25. Mudar para "21h40 (22h22 real)" ou deixar a frieza?
6. e3: Tico vê tudo da mesma carreta (visor da caixa, trapézio, bilheteria, tenda de Zora, tenda do som). Dar a ele um percurso ou cortar partes?
7. e4: a prova "frasco das gotas" (e a gaveta) deve existir como prova, para a opção da Prisão "gotas trocadas por remédio do coração" não depender de uma frase de laudo de áudio?

## Textos com voz que precisam de regravação (não alterados)
- e1 `r_t` (repete q_t2), e1 `r_b` ("Hoje não voltou").
- e3 `r_r` ("23h49, vindo da tenda do som"), e3 `r_z` (repete q_z4).
- e4 `r_c` (segunda dose inexistente).
- Imagem `e1_diario_1.png` (ostensório "ela", "Trezentos e seis anos").

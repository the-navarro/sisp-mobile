# Propostas de regravação (5 ligações) — para aprovação da Lary

Nenhum arquivo de caso, `voz.js` ou `assets/voz` foi alterado. Aprovados os textos, o roteirista aplica nos casos e a voz regrava. Fonte dos problemas: `correcoes_e1_e4.md` (linhas 13, 14, 47, 59, 68 e seção "Textos com voz que precisam de regravação").

Como ler: "Atual" é o texto literal do `EV` do caso. Duração do áudio atual entre parênteses; os textos novos têm tamanho parecido. Onde há texto em duas camadas (JSON `J` e override no fim do arquivo), vale o que está no arquivo carregado por último, e as duas camadas devem receber o mesmo texto novo.

---

## 1. e1 `r_t` — Matias (O Silêncio de Santa Clara) — áudio atual 12,3 s

**Atual** (`EV.r_t`, só na camada `J`): "[ao telefone, voz embargada] Eu... sou um covarde, delegado. A réplica foi encomenda do Frei Anselmo. Ele me disse que a Madre sabia de tudo e que era para uma exposição."
Dispara: depois de `q_t1`, com 14 ações.

**Problema:** `q_t2` ("Quem encomendou a réplica do ostensório?") já responde "Foi o Frei Anselmo, em março... cópia para uma exposição itinerante". A ligação repete tudo.

**Proposta (decidir, ver alternativa B):**
> [ao telefone, voz embargada] Eu... sou um covarde, delegado. Menti para o senhor. Quando entreguei a réplica, o Frei Anselmo mandou: se alguém perguntar, diga que nunca fiz nenhuma. Eu obedeci.

Fato novo: Matias negou as réplicas em `q_t1` por ordem do frade. Explica a mentira que o jogador acabou de pegar com a nota fiscal, e não repete nem o nome do encomendante nem a "exposição" de `q_t2`.

**Alternativa B (mais neutra, não acusa ordem):**
> [ao telefone, voz embargada] Eu... sou um covarde, delegado. O Frei pediu para eu não anotar a réplica no inventário do convento. Disse que a Madre saberia na hora certa. Eu devia ter desconfiado.

Fato novo: pedido para não registrar (bate com o laudo da fatura: "A réplica não consta no inventário"). Não explica a mentira de `q_t1`.

**Por que "decidir":** a A empurra mais a suspeita para o Frei Anselmo (o culpado) com uma ordem direta de mentir. A B só reforça o que o laudo já diz. A A é mais útil para o jogador; a B deixa o culpado menos óbvio.

**Textos que acompanham:**
- `TS.r_t` (em `E.TS.r_t=E.TS.r_t||{...}`, e1.js:24). Atual: "A réplica foi encomenda do Frei Anselmo". Novo (A): "Mentiu a mando do Frei Anselmo: devia negar qualquer réplica". Novo (B): "O Frei Anselmo pediu que a réplica não fosse anotada no inventário".
- DD/DH: nenhuma dedução cita `r_t`. Nada a mudar.

**Conferência:** só cita nota fiscal/Frei Anselmo, que o jogador já tem (`q_t1` exige a prova `fatura`, e o laudo da fatura cita o nome do frade). Não repete `q_t2`. Horários: nenhum citado. Enredo, culpado e horários intactos.

---

## 2. e1 `r_b` — Benedita (O Silêncio de Santa Clara) — áudio atual 16,1 s

**Atual** (override em e1.js:26, que vale sobre a camada `J`): "[ao telefone, falando alto demais] Delegado, é a Irmã Benedita! Tá me ouvindo? A garrafa azul nunca voltou pra cozinha. Ela sempre volta de manhã, eu lavo, eu guardo, uai. Hoje não voltou, e fiquei pensando."
(A camada `J` traz outra redação, "Delegado? Como? Ah! ... para a cozinha ... Hoje não voltou, e fiquei pensando."; ao aplicar, igualar as duas.)
Dispara: depois de `q_b1`, com 12 ações.

**Problema:** "de manhã... Hoje não voltou" é impossível: a ligação acontece na mesma noite do crime, e a manhã ainda não chegou.

**Proposta:**
> [ao telefone, falando alto demais] Delegado, é a Irmã Benedita! Tá me ouvindo? A garrafa azul não voltou pra cozinha. Todo ano, depois da vigília, ela volta, eu lavo, eu guardo, uai. Esta noite a bandeja ficou sem ela, e fiquei pensando.

Mesmo tom (fala alta, "uai"), mesma ideia (a garrafa sumiu), sem "de manhã" nem "hoje".

**Textos que acompanham:**
- `TS.r_b` (e1.js:24). Atual: "A garrafa azul nunca voltou para a cozinha". Novo: "A garrafa azul não voltou para a cozinha depois da vigília".
- DD/DH: nenhuma dedução cita `r_b`. Nada a mudar.

**Conferência:** a garrafa azul e a bandeja das 20h40 já são conhecidas por `q_b1` (que dispara a ligação). Nenhuma prova nova. Não repete pergunta (`q_b1` fala do chá e da bandeja, não do sumiço). Horas: nenhuma citada. Coerente com a garrafa achada no confessionário depois das 21h52.

---

## 3. e3 `r_r` — Rocco (O Último Número) — áudio atual 15,8 s

**Atual** (`EV.r_r`): "[ao telefone, sussurrando] Delegado, é o Rocco. Lembrei: um toc de bengala passou pela carreta às vinte e três e quarenta e nove, vindo da tenda do som. Achei que era rato, meu, e tive pavor."
Dispara: depois de `q_r2`, com 40 ações.

**Problema:** a hora 23h49 já é dada por Tico (`q_t4`: entra na tenda do Aldo às 23h49) e quase igual à de Zora (`q_z4`: 23h47). A dedução `bengala|r_r` repete o horário. Além disso, "vindo da tenda do som" às 23h49 contradiz Tico, que a vê *entrando* nela às 23h49 (ela só sai às 23h52).

**Proposta:**
> [ao telefone, sussurrando] Delegado, é o Rocco. Lembrei: com a marcha já tocando no alto-falante, um toc de bengala passou pela carreta, vindo da tenda do som, rumo à bilheteria. Achei que era rato, meu, e tive pavor.

Sem hora. Posiciona o som pela marcha (23h50, que consta do slide de abertura, então o jogador já sabe). O trajeto "vindo da tenda do som, rumo à bilheteria" é a volta que Tico vê às 23h52. Fato novo: a bengala *voltou*, depois de a marcha começar.

**Textos que acompanham:**
- `TS.r_r` (e3.js:7, `E.TS.r_r`; igual na camada `J`). Atual: "Um toc de bengala passou pela carreta às 23h49, vindo da tenda do som". Novo: "Com a marcha já tocando, um toc de bengala passou pela carreta, vindo da tenda do som, rumo à bilheteria".
- DD `bengala|r_r`. Atual: "Rocco ouviu um toc de bengala às 23h49, vindo da tenda do som, e a bengala da bilheteria tem terra do terreno. Quem passou ali usava aquela bengala." Novo: "Rocco ouviu um toc de bengala voltar da tenda do som para a bilheteria, com a marcha já tocando, e a bengala da bilheteria tem terra do terreno. Quem passou ali usava aquela bengala."
- DH `bengala|r_r` ("A bengala e o que Rocco ouviu. Quem passou pela carreta?"): continua valendo.
- `E.DD` de `q_z4|q_t4` e a TL (23:49 "Xale na tenda") não mudam.

**Conferência:** a marcha e a bengala (prova) já são conhecidas na hora da ligação (slide de abertura e prova `bengala` exigida pela dedução). Não repete `q_r1` a `q_r4` (que falam de halteres, caixa e Tico). Horas: 23h50 (marcha) e 23h52 (volta de Tico) batem; nenhuma hora dita na fala.

---

## 4. e3 `r_z` — Zora (O Último Número) — áudio atual 20,3 s

**Atual** (`EV.r_z`): "[ao telefone, sussurrando] Delegado, é a Madame Zora. Lembrei: um cheiro de colônia de avó passou por mim, forte, bem depois de a sineta tocar. Gente educada responde "boa noite"."
Dispara: depois de `q_z4`, com 22 ações.

**Problema:** `q_z4` já diz tudo isso (colônia passando, "boa noite", "gente educada responde"). Fica a mesma informação duas vezes.

**Proposta:**
> [ao telefone, sussurrando] Delegado, é a Madame Zora. Lembrei de mais uma coisa: aquele cheiro de colônia voltou, mais fraco, pelo mesmo caminho, uns cinco minutos depois. Eu previ isso, claro. Ninguém acredita nas minhas previsões, mas esta eu acertei.

Fato novo: o cheiro fez o caminho de volta (23h47 + 5 min = 23h52, bate com Tico em `q_t4`: "ÀS 23h52 VOLTOU PARA O LADO DA BILHETERIA" e com a sineta das 23h53 em `q_z3`). Mantém o tom teatral e as previsões que nunca acertam.

**Textos que acompanham:**
- `TS.r_z` (e3.js:7, `E.TS.r_z`; a camada `J` tem outra redação, igualar). Atual: "Um cheiro de colônia de avó passou por ela, forte, bem depois de a sineta tocar". Novo: "O cheiro de colônia voltou, mais fraco, pelo mesmo caminho, uns cinco minutos depois".
- DD/DH: nenhuma dedução cita `r_z`. Nada a mudar.

**Conferência:** não cita prova nova (só o cheiro de `q_z4`, que dispara a ligação). Não repete `q_z4` (a ida, "boa noite", frasco de Natal). Horas: "cinco minutos" entre 23h47 e 23h52, coerente com Tico. Não aponta quem é: ainda cabe ao jogador ligar com a bengala e o xale. Zora ouve só o cheiro, nunca vê (é cega). Observação: a fala de Rocco (item 3) cobre o som da volta; a de Zora cobre o cheiro. Confirmam-se, sem repetir.

---

## 5. e4 `r_c` — Cléo (A Voz da Madrugada) — áudio atual 7,7 s

**Atual** (`EV.r_c`): "[ao telefone, rápido] Delegado, é a Cléo. Lembrei: o Davi tomou as gotas dele duas vezes naquela noite, e não gostou do gosto nas duas."
Dispara: depois de `q_c1`, com 8 ações.

**Problema:** só existe uma dose das gotas no caso (entrega das 22h50, clipe `xarope`). Não há segunda dose.

**Proposta:**
> [ao telefone, rápido] Delegado, é a Cléo. Lembrei: o Davi toma as gotas toda noite e nunca reclama. Antes do programa ele fez careta e disse: amargo.

Fato novo e útil: o amargo foi diferente do hábito dele (reforça que as gotas foram trocadas, sem citar a gaveta ou o frasco). Cléo não precisa ter estado na entrega: Davi "disse a ela antes do programa" (ela já afirma, em `q_c1`, que Davi a elogiou antes do programa). Mesma duração.

**Textos que acompanham:**
- `TS.r_c` (e4.js:9, `E.TS.r_c`; a camada `J` tem o mesmo texto). Atual: "Davi tomou as gotas duas vezes naquela noite e não gostou do gosto nas duas". Novo: "Davi toma as gotas toda noite e nunca reclama; antes do programa disse que estavam amargas".
- DD `m_xarope_amargo|r_c`. Atual: "Davi achou as gotas amargas na entrega das 22h50 e de novo mais tarde, segundo Cléo. Gosto estranho nas duas vezes." Novo: "Davi achou as gotas amargas na entrega das 22h50 e contou a Cléo antes do programa. Como toma as gotas toda noite e nunca reclama, o gosto daquela noite estava errado."
- DH `m_xarope_amargo|r_c`. Atual: "O gosto das gotas e o que Cléo lembrou. Quantas vezes ele reclamou?" Novo: "O gosto das gotas e o que Cléo lembrou. Davi costumava reclamar?"

**Conferência:** "gotas" é o mesmo termo da ligação atual e do texto de local de `xarope` ("o xarope de mel e gengibre que toma toda noite", e o `LO` já avisa isso); nenhuma prova nova, nem frasco, nem remédio do coração, nem gaveta. Não repete `q_c1` a `q_c3` (álibi, ensaio dublado, porta). Horas: 22h50 só no DD, igual ao TL. Não contradiz o álibi dela (cabine a partir das 23h28), pois a conversa foi "antes do programa" (23h00).

---

## Resumo das cinco

1. e1 `r_t` (Matias): em vez de repetir quem encomendou, confessa que mentiu em `q_t1` por ordem do Frei Anselmo (decidir: alternativa B, "o Frei pediu para não anotar no inventário").
2. e1 `r_b` (Benedita): troca "de manhã... hoje não voltou" por "todo ano, depois da vigília, ela volta... esta noite a bandeja ficou sem ela".
3. e3 `r_r` (Rocco): tira "23h49"; o toc de bengala passou, com a marcha já tocando, vindo da tenda do som rumo à bilheteria (a volta das 23h52). DD `bengala|r_r` sem hora.
4. e3 `r_z` (Zora): em vez de repetir a colônia de `q_z4`, o cheiro voltou, mais fraco, uns cinco minutos depois (23h52).
5. e4 `r_c` (Cléo): sem segunda dose; Davi toma as gotas toda noite e nunca reclama, mas antes do programa disse "amargo". TS e DD/DH `m_xarope_amargo|r_c` acompanham.

Só o item 1 pede decisão (A ou B). Os demais não mudam suspeita, culpado nem horários firmes.

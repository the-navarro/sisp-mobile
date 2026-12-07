# Guia dos modos de jogo e seus formatos de dados

| Modo | Onde ficam os dados | Formato |
|---|---|---|
| Caso comum | `casos/caso<N>.js` (`mkC#()`) + `-extras.js` + `-arte.js` | Função que devolve `SUALL, WV, SU, LO, CL, RES, TL, DD, DH, EV, TS, LOCT, CT, PT, AL, sol, wp, mo, xq, paper, slides, ...` (modelo: `casos/caso9.js`; roteiro de exemplo: `ROTEIRO_SALA_TRANCADA.md`) |
| Caso rápido | `casos/rapidos.js` (`RQC`, ids r1 a r6) | JSON por caso |
| Linha do tempo | `casos/linha-tempo.js` (`TLC`, ids t1 a t5) | Objeto por caso |
| Dupla online | `casos/dupla-d0.js`, `dupla-d1.js` (`DCC`) | JSON por caso, dois jogadores (A e B) |
| Corrida competitiva | `casos/corrida.js` (`VSC`, ids v1 a v3) | Igual ao rápido, com duração |
| Arquivo Reservado | `casos/reservado-eN.js` | Veja `12_premium__guia.md` |

## Caso rápido (modelo: r5 O Perfil Falso, em `casos/rapidos.js`; motor: `js/26-rapidos.js`)
`id, tipo:"rapido", titulo, cenario{local, horario_do_crime, resumo}, abertura_chefe, suspeitos[{id, nome, idade, papel, aparencia, perfil}] (3), interrogatorio{<id>:[{pergunta, resposta, libera_prova?, registra_afirmacao?}]}, provas[{id, nome, descricao, ilustracao_nova, disponivel}], contradicao{suspeito, afirmacao, prova, explicacao}, solucao{culpado, motivo, como}, dicas[3], palpites_parceiro[{id, quando, aponta_para, correto, texto{marcos, beatriz}}], final{acerto, erro}`.
- **O motor só lê** `pergunta`, `resposta`, `registra_afirmacao` e `libera_prova` (uma prova por pergunta). Não invente campos como `exige_prova`: o motor ignora e a pergunta aparece desde o início.
- `disponivel`: `"inicio"`, `"apos_<suspeito>_q<N>"` ou `"apos_<outra prova>"`. Palpite do parceiro: `quando` é `apos_abrir_caderno` ou `apos_pN` (a prova precisa estar liberada), e o texto só pode citar o que o jogador já tem NESSE ponto.
- Parceiro: **Marcos** (metáfora de cheiro e comida, "meu faro diz") e **Beatriz** ("faísca acesa!", entusiasmo).
- 3 suspeitos, 6 a 7 provas, um culpado não óbvio e duas pistas falsas com álibi forte.

## Linha do tempo (modelo: t5 O Quiosque em Chamas)
`id, titulo, cenario{local, resumo}, abertura, suspeitos[{id, nome, papel}], fatos[{id, hora, titulo, texto, fonte{tipo:"prova"|"depoimento", nome, texto, arquivo?}, falso?}] (na ordem REAL; o fato com falso:true é o relato que contradiz as provas), contradicao{fato, suspeito, explicacao}, final`. O horário aparece na prova ou no depoimento (o jogador ordena). Imagens das provas: `assets/provas/<caso>_*.png`.

## Dupla online (modelo: d0 O Vaso Sumido do Ateliê)
Dois detetives (A e B) cada um com parte das provas e dos suspeitos: `abertura{A, B}`, `suspeitos[…, dono]`, `provas[…, dono, disponivel, imagem]`, `fatos[{id, texto, aparece_em, dono}]` (informações que um jogador passa ao outro), `contradicoes[]`, `acusacao{culpado, perguntas_finais}`, `dicas{A, B}`, `final`. Um premium NÃO tem modo dupla (`modos_dupla:false`).

## Antes de criar qualquer caso
1. Leia `escritorio/referencias/14_universo_boreal.md` (história, cidades, quem é quem).
2. Leia `escritorio/referencias/15_catalogo_casos.md` (nomes, idades, profissões e culpados já usados).
3. Leia `CHECKLIST_CASO.md`.

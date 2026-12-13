# Guia do Arquivo Reservado (caso premium)

O Arquivo Reservado é o **último caso de cada cidade** (Tiradentes, Piracicaba, Belo Horizonte e Santos). Hoje existem quatro: e1 O Silêncio de Santa Clara (Tiradentes), e2 O Tempo de Bastos (Nova Friburgo), e3 O Último Número (Piracicaba) e e4 A Voz da Madrugada (Belo Horizonte). O quinto é A Noite do Farol Branco (Santos, o último caso novo), que fecha a história da Boreal. Cada premium tem **uma mecânica própria** e dificuldade 3 a 4. Não existe um documento antigo "09_arquivo_reservado": **o código dos quatro casos é a referência**.

## Arquivos de um premium
| Arquivo | O que tem |
|---|---|
| `casos/reservado-eN.js` | Os dados `const J={...}` (JSON) e o pequeno código que monta o caso (ondas de suspeitos `WV`, `esp`, `mec`, `solveAt`, `fios`, textos curtos das ligações) |
| `casos/reservado-eN-arte.js` | Plantas, cenários e provas desenhadas em código |
| `casos/reservado-interativo.js` | Provas interativas por caso: detalhes escondidos na ampliação (`sec`), coleta de digitais ou DNA (`ix` com `col:'dust'` ou `'dna'`) e livros para folhear (`pg`) |
| `casos/voz.js` + `assets/voz/` | Ligações e gravações dubladas (nomes `eN_r_<pessoa>.mp3` e `_a`) |
| `assets/v/` | Vídeos: `eN_b0` a `eN_b5` (seis finais, como nos comuns) e a introdução; veja os de e1 a e4 |
| `index.html` | Uma tag `<script>` para `reservado-eN.js` e outra para `reservado-eN-arte.js` (veja os de e4) |
| `js/02-casos-lista.js` | `IMV` (versão das imagens) |
| `js/47-trilha.js` | A trilha de cidades: `cs` (lista de casos da cidade, com `['e','eN']` no fim), `pin` e `soon:1` (tirar do Santos quando o Farol existir) |
| Registro | O fim de `reservado-eN.js` faz `ESP.push(E)` (os premium ficam em `ESP`, não em `CASES`); `E.esp=true, E.solo=true, E.mec=[rótulos da mecânica], E.opcional, E.solveAt, E.nocla` |
| Imagens | `assets/casos/mini_eN`, capa e cartão do caso (veja os de e4) |

## Campos de `J` (modelos completos: `casos/reservado-e2.js` e `e1.js`; mais enxutos: `e3` e `e4`)
- **Identidade:** `id` (e5 para o Farol), `key`, `solo:true`, `secao` ("Arquivo Reservado"), `num`, `n` (nome), `place`, `blurb`, `dif`.
- **Relógio:** `t0` (início, em minutos), `dead` (prazo), `thr` (deduções mínimas), `top`, `NT` (deduções), `TOTAL_Q` (perguntas), `TOTAL_C` (provas).
- **Elenco e provas:** `SU` (suspeitos: `id, n, r, b, selo, hi, al, bio`, perguntas), `LO` (locais com provas `[id, nome, ícone, descrição, extra]`), `RES` (laudos), `TL` (linha do tempo), `LOCT`/`LN`/`LOCREQ` (o que abre cada local), `start`, `lock` (`__none` quando não há trava).
- **Dedução:** `DD` e `DH` (pares prova×prova ou prova×pergunta, com texto), `DDPESO` (peso de cada par: alto, médio, baixo, pista falsa), `CT` (contradições do álibi), `TH` (dicas por prova), `PT` (pontos por suspeito), `AL` (álibi por suspeito), `fios_alibi` (e2: o álibi em camadas A, B, C, D).
- **Ligações:** `EV` (falas dos suspeitos: o texto de cada uma e quando chegam em `EVW`: depois de qual pergunta e quantas ações), `EVCHEFE` (a ligação da Regina: `depois`, `texto`; a versão "delegada" é só a troca do tratamento).
- **Solução:** `sol` (3 itens: culpado, como, por quê), `wp` (como), `mo` (motivo), `xq` (perguntas finais), `win`, `fail`, `fail_por` (texto por suspeito errado), `vicTxt`.
- **Apresentação:** `plan` (planta com `top`, `R`, `I`), `paper` (matéria de jornal), `slides` (abertura), `mecanica` (rótulo da mecânica), `parceiro` e `modos_dupla` (falsos nos premium atuais), `guia` (regras de dicas), `dicas.por_etapa`, `reconstrucao` (passos com hora, provas e texto), `desfecho` (fala da Regina), `epilogo` (fala final do culpado, gravada à parte, com versão delegada), `opcional_pericia` (provas que podem ficar sem laudo).

## Regras de design observadas nos quatro
- **Uma mecânica por caso, escrita em `mecanica`** e usada para decidir quem pode ou não ter feito algo: e1 (`O suspeito não fala` e `O diário da vítima`, com o consultor Frei Anselmo), e2 (`O culpado já é conhecido`: o jogo é desmontar o álibi em camadas), e3 (`Cega e surdo`: cada testemunha tem metade da noite), e4 (`Só áudio`). A mecânica do Farol é "a maré manda" (veja `ROTEIRO_NOITE_DO_FAROL_BRANCO.md`). Ela é jogável em `casos/reservado-e5-mare.js`: o **Relógio da Maré** (botão 🌊, liberado ao coletar a tábua) mostra o farol em corte, a água do túnel, a lanterna e as falas dos suspeitos conforme a hora; conferir a fala da Dora registra a contradição `q_d3|tabua`. No fim, **A Descida** (`window.e5Tunel`) substitui a cena simples do túnel por uma descida com escolha de 3 itens e relógio. Ela é jogável em `casos/reservado-e5-mare.js`: o **Relógio da Maré** (botão 🌊, liberado ao coletar a tábua) mostra o farol em corte, a água do túnel, a lanterna e as falas dos suspeitos conforme a hora; conferir a fala da Dora registra a contradição `q_d3|tabua`. No fim, **A Descida** (`window.e5Tunel`) substitui a cena simples do túnel por uma descida com escolha de 3 itens e relógio.
- **Guia de ajuda:** a primeira instrução sempre manda abrir o Caderno antes do primeiro local. O guia só aparece quando o jogador para (130 s). Sempre há pelo menos duas pistas abertas (pergunta ou prova). No máximo cerca de 6 minutos sem uma descoberta nova. Cada prova termina com um "fio" apontando para a próxima.
- Cada local abre quando a pergunta indicada em `LOCT` foi feita e todas as provas do local anterior foram coletadas.
- Pelo menos 3 tipos de prova interativa além do celular apreendido (veja `reservado-interativo.js`). Pistas falsas com álibi forte e peso `baixo (pista falsa)` em `DDPESO`.
- **Fim da história de cada cidade:** a Regina liga de novo (fim de cidade). No Farol, ao terminar, o delegado acha o caderno de pagamentos no túnel e a **revelação da Regina** começa com `revAbrir()` (`js/54-revelacao.js`, dados em `casos/revelacao.js`). Quando o Farol existir, tire o botão provisório "▶ Teste" do Dossiê (`revBtn`), remova o `soon:1` de Santos e acrescente a ligação de fim de cidade e as fichas novas no Dossiê (`casos/dossie.js`).
- Regras do `CHECKLIST_CASO.md` valem integralmente (nenhum texto cita prova que o jogador não tem, álibi só muda com prova de hora ou lugar, voz gravada não muda sem regravar, personagens diferentes de todos os outros, profissão do culpado única).

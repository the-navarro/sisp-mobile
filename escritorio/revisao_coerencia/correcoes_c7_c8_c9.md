# Correções c7, c8, c9 (O Número Novo, O Celular Encontrado, A Sala Trancada)

Teste: `node tools/teste-casos.js http://localhost:8774` com 0 falhas. Nenhum texto com voz gravada, PNG/MP4 ou js/03-estado.js foi alterado. Sem commit.

## O Número Novo (casos/caso7.js)
- [MÉDIA] áudio da ligação diz a fala antiga: **precisa da Lary** (regravar assets/voz/c7_ligacao.mp3; a transcrição caso7.js:73 diz "gripado"). Não toquei na voz.
- [BAIXA] briefing de áudio pede "sino de porta de loja" (BRIEFING_AUDIOS_NUMERO_NOVO.md:45): **não alterado**, o briefing acompanha o áudio gravado; atualizar junto com a regravação.
- [MÉDIA] "Dan Cell" com final 4477 igual ao chip: **corrigido**, telefone da loja agora (19) 3412-2290 (celulares.js:81). O chip segue 4477.
- [MÉDIA] álibi do Danilo desmentido pelo notebook: **corrigido**, AL danilo agora desmente com a campainha (caso7.js:80; "em casa no domingo de manhã" × som da loja na ligação). O notebook fica nas deduções/contradição.
- [MÉDIA] último local tiaro só limpa pistas falsas: **precisa da Lary** (reordenar locais ou fundir álibis; mexe em estrutura e LOCT).
- [MÉDIA] volume de leitura/laboratório: **precisa da Lary** (cortar provas falsas e laudos; botão avançar laudo é motor).
- [BAIXA] três nomes por personagem: **já ok**, o caderno mostra nome e apelido juntos (n "Rosângela Souza", r "Tia Rô · filha da vítima").
- [BAIXA] cenário do tiaro desenhado em código: **precisa da Lary** (arte).

## O Celular Encontrado (casos/caso8.js, caso8-arte.js, caso8-extras.js)
- [ALTA] hora do sedã: **já ok**, TL (caso8.js:46), PT gustavo (:56), RECON (caso8-extras.js:10), laudo camfarm e IXM.camfarm usam 22h35.
- [MÉDIA] notas impressas × celular: **já ok**, IXM.notas (caso8-arte.js:26) tem 6 notas, o celular mostra 2 e o texto diz "só duas; as outras vieram da nuvem", igual ao laudo.
- [MÉDIA] câmera 20h30 × falas "às nove": **já ok**, câmera e laudo agora 20h58/20h59.
- [BAIXA] treino 18h30: **já ok**, IXM.livro diz 19h.
- [MÉDIA] álibi do Breno confirmado só pela palavra dele: **corrigido em parte**, AL breno ficou vazio (caso8.js:57), sem confirmação sem prova. Se a Lary quiser álibi confirmado, **precisa da Lary** (prova nova ou ligação de terceiro; não há prova existente que sirva).
- [MÉDIA] culpado óbvio (Gustavo só no último local): **precisa da Lary** (reordenar ondas/locais).
- [MÉDIA] local "avó" depende da ligação, guia diz "novo cenário": **corrigido**, js/08-progresso-guia.js:48 ganhou um aviso "Aguarde: alguém vai ligar" quando o local fechado depende de uma ligação ainda não recebida (vale para qualquer caso com pergunta que exige r_*).
- [BAIXA] farol aceso × apagado: **já ok**, o laudo da câmera não fala mais de farol; "apagado" é de outra noite nas notas.
- [BAIXA] q_f3 não exige o PIN: **precisa da Lary** (exigir a foto desbloqueada é motor, js/51-celular.js; req só aceita prova analisada).
- [BAIXA] "armário 14 = Yasmin" só na arte: **corrigido**, laudo do livro (caso8.js:42) agora diz "O armário 14 é o da Yasmin".
- [BAIXA] prova bolsa sem uso: **precisa da Lary** (virar falsa muda TOTAL_C e contagens, ou criar dedução nova).
- PIN 1403: coerente (14 de março, dito pela Fátima na ligação), **já ok**.

## A Sala Trancada (casos/caso9.js, caso9-extras.js, celulares.js)
- [ALTA] mensagens do Ernesto como recebidas: **já ok**, eu:1 nas falas dele (celulares.js:128, 130, 135, 136, 140).
- [ALTA] celular na guarita desde 18h50: **já ok**, laudo (caso9.js:55) diz que ele o esqueceu às 2h45.
- [MÉDIA] reconstrução diverge: **já ok**, caso9-extras.js:10 usa 18h50, celular esquecido às 2h45 e saída de van.
- [MÉDIA] lógica do alarme (entradas legítimas de sábado/domingo): **precisa da Lary** (definir se o alarme só arma às 22h ou registrar as entradas; é regra de enredo).
- [MÉDIA] vitrine e cadlean sem uso: **corrigido em parte**, nova dedução `cadlean|q_l3` (caso9.js DD/DH): o caderno explica o silêncio do Leandro. A vitrine fica sem dedução: o laudo atual diz que as digitais eram esperadas, e usá-la como prova de acesso depois de sexta exige fato novo; **precisa da Lary**.
- [BAIXA] nota troca sábado por sexta: **já ok**, a TS de q_v3 não cita dia e q_v6 diz sábado, coerente.
- [BAIXA] cronologia 22:00 liberada pela prova errada: **corrigido**, agora `c:cadlean` (caso9.js:57).
- [BAIXA] ligação da Vera repete q_l4: **precisa da Lary** (r_vera tem voz gravada em casos/voz.js; trocar o texto exige regravar).
- [BAIXA] catálogo "fecha na sexta" × "impresso na semana passada": **corrigido**, laudo da pasta agora "impresso na sexta, antes do furto" (caso9.js:49).
- [BAIXA] livro de registro sem sábado: **corrigido**, laudo livroreg (caso9.js:45) ganhou a linha "No sábado, de manhã: E.V. catalogação (seguro)".
- [BAIXA] briefing da Vera / conferir mp3: **precisa da Lary** (conferir ouvindo).
- [BAIXA] PENDENTES diz c9_recado mudo: **não alterado** (PENDENTES.md é compartilhado); atualizar, o arquivo tem som e c9_recado já está com `?v=3`.
- [BAIXA] portaria com 5 provas: **precisa da Lary** (mover prova entre locais muda a ordem de revelação).

## Geral
- Laboratório de uma prova por vez (js/31-cientista.js): **precisa da Lary** (motor).
- Guia "novo cenário": **corrigido** (ver c8).
- PINs de c7–c9: só o 1403 do c8; coerente.

## Dúvidas para a Lary
1. Regravar c7_ligacao e conferir c9_recado e as ligações da Vera.
2. Álibi do Breno: criar prova (passagem/contrato em Curitiba) ou deixar sem álibi?
3. Alarme do c9: entradas de sábado e domingo sem desarme.
4. Reordenar locais/ondas de c7 (tiaro) e c8 (Gustavo mais cedo)?
5. Bolsa do c8: virar prova falsa ou ganhar dedução? PIN obrigatório na q_f3?
6. Vitrine do c9: que fato novo ela deve provar?

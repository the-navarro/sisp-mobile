# Decisões c1, A Última Xícara (aguardando aprovação da Lary)

Teste: `node tools/teste-casos.js` com 0 falhas. Sem voz, PNG/MP4, `js/03-estado.js` nem commit.

## (a) Horário da camomila
Clara prepara às 22h10 e serve às 22h14; o interfone toca às 22h14 e a bandeja fica cerca de 4 minutos sozinha. Ajustes:
- Álibi da Clara: "Preparou a camomila às 22h10, serviu às 22h14 e se recolheu." (casos/caso1.js)
- Resposta q_c1: "Preparei na chaleira às 22h10 e servi a bandeja às 22h14. Ela ficou uns 4 minutos sozinha no balcão, porque o interfone da copa tocou…" (casos/caso1.js)
- Caderno da Clara: "22:14 Serviu a camomila e deixou a bandeja 4 min sozinha" e "22:14 Ninguém estava no portão" (js/02-casos-lista.js). A linha "Diz que alguém envenenou a xícara" (q_c2) ficou sem hora ("—"), pois a hora 22:15 não tinha fonte (casos/caso5-extras.js).
- Conferido sem mudança: interfone 22h14 (prova e linha do tempo), Victor no escritório 22h20, cartão 22h42, colapso 22h45, polícia 23h00, frasco 17h, jantar 21h30.

## (b) Reconstrução, passo 3
js/16-cutscenes.js (c1): "22:50" virou "22:14". O bloco de correção em casos/caso5-extras.js já usava 22:14 e continua igual.

## (c) Álibis novos (campo AL = [confirma, desmente])
- **Eleanor**, declarado: "Biblioteca, conferindo balanços até 23h00; ouviu o leitor de cartão do laboratório." Confirmado pela prova **cartão magnético #441** (registro às 22h42): bate com o que ela disse ter ouvido, o leitor do laboratório um pouco antes do estalo das 22h45. Nunca é desmentido.
- **Clara**, declarado: "Preparou a camomila às 22h10, serviu às 22h14 e se recolheu." Confirmado pela prova **registro do interfone** (chamada às 22h14 do telefone 12, ninguém no portão): confirma que ela saiu da copa chamada por um aviso falso, e não por vontade própria. Nunca é desmentida.
- **Victor** (já existente): só é desmentido pelo cartão #441 (22h42). Continua o único álibi desmontável.

Ponto para a Lary: a decisão diz "serve às 22h14", e eu li como a bandeja pronta no balcão no mesmo minuto em que o interfone toca. Se preferir que ela sirva só ao voltar (~22h18), é só dizer.

# Graves do motor e de c1, c3, c4 (ALTA)

Teste: `node tools/teste-casos.js http://localhost:8765` = 0 falhas, 12 avisos (os mesmos de antes). Verificado no navegador (Playwright): em c1, c2, c3 e c4, depois de `S.dec=1`, a prova trancada volta a contar em `toAn()` e o guia diz "2. Mande <prova> para a Perícia". O botão de teste foi checado com um progresso falso de c7.

## 1. Prova destrancada nunca vai para a Perícia: FEITO
- `js/08-progresso-guia.js`, `isLk`: `...C.lock&&(id===...)` → `...C.lock&&!S.dec&&(id===...)`. Com isso `toAn` e `roomDone` só tratam o item como "trancado" enquanto não houver `S.dec`. Depois de destrancar, a rodada exige a análise. Os outros usos de `isLk` (js/05, js/12, js/19) já combinavam com `!S.dec`.
- `nxt()` ganhou um passo antes do genérico "Leve as provas à Perícia". Texto: "2. Mande Diário de bordo criptografado para a Perícia" (o nome vem de `CL`), com a explicação de que o laudo revela o motivo.
- Libera as perguntas de motivo de c1 (q_e3), c2 (q_b3, q_r5, q_c4), c3 (q_r4) e c4 (q_o2, q_h4).

## 2. c1: contradição aponta a inocente: FEITO (CT removida)
- `js/02-casos-lista.js`, CT de c1: tirado `['q_c3','keycard','Victor disse a Clara que ficaria no terraço, mas o cartão o põe no laboratório às 22h42.']`.
- Motivo: a Clara não mentiu. Ela só repassa o que o Victor disse. A mentira do Victor já é pega pelas CT de q_v2, q_v1 e q_v3, e a dedução `keycard|q_v4` cobre o álibi do terraço. Culpado inalterado.

## 3. c3: "Pense nisso" da Helena: FEITO
- `casos/caso3.js`, TH `c:samples`: "Helena tem álibi perfeito. Mas a armadilha precisava de alguém dentro da sala na hora do crime?" → "As amostras param entre 21h03 e 21h11. Onde a Helena estava? E a armadilha precisava de alguém dentro da sala na hora do crime?"

## 4. c4: vítima e culpada entregues na 1ª rodada: FEITO
- `casos/caso4.js`, `q_b2` (Bianca reconhece o anel): ganhou `depoisDe 'q_l1'`. A identificação do barman só aparece depois de a Lídia ser interrogada na enfermaria (rodada 2).
- EVW `r_b` (Lídia levou o barman tonto): `S.asked.includes('q_b2')&&S.tick>=9` → `S.asked.includes('q_b2')&&isLo('suite')&&S.tick>=9`. A ligação só chega na rodada 3, com a suíte aberta.
- O slide "Ninguém sabe quem morreu" não foi mudado: é a premissa, e agora continua verdadeira na 1ª rodada.

## 5. Botão "Ver finais (teste)": FEITO
- `js/56-teste-finais.js`: `fimTeste` guarda (`window.FTBK`) a chave de progresso do caso, `META.done[id]`, `META.p[id]` e `sisp-meta` antes de `startCase(id,1)`. Um encapsulamento de `toMenu` chama `ftRestore()` ao sair, devolve tudo e redesenha. Também vale para `toCases`, que passa por `toMenu`.
- Checado: depois de assistir e sair, a chave do localStorage, `META.done` e `META.p` voltam ao valor anterior.
- Limite: se a aba for fechada no meio do vídeo, o progresso do caso testado fica como o teste deixou. Não achei jeito sem mexer em `js/03-estado.js`.

## Notas
- Durante o trabalho, outro agente editava arquivos de e5 ao mesmo tempo. Um `git stash` meu foi desfeito à mão, sem perder nada de ninguém (arquivos restaurados do stash, `casos/reservado-e5.js` mesclado com `git merge-file`, sem conflito). Uma rodada do teste que falhou com "Unexpected identifier" foi só edição concorrente: a rodada seguinte passou.
- Nada alterado em voz.js, assets, PNG/MP4 ou `js/03-estado.js`. Nenhum commit.

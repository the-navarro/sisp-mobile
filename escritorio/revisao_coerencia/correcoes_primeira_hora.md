# Correções da primeira hora

Fonte: analise_achados_completos.txt, linhas 3–16, e achados que citam os arquivos de tutorial, menu, onboarding e home.

| Achado | Situação | Onde |
|---|---|---|
| Linha 5: prova destrancada nunca vai à Perícia | Já ok. `isLk` já fica falso depois de `S.dec=1` (cadeado aberto), então `toAn` e `roomDone` passam a exigir a análise. | js/08-progresso-guia.js:2,4,7 |
| Linha 6: bloqueio do mandado diz "2 deduções" | Corrigido. `LK.solve` agora é um getter que usa `C.thr` / `C.solveAt` e diz o que falta (deduções, locais, laudos). | js/08-progresso-guia.js:18 |
| Linha 7: botão do fim do tutorial leva a c1 e mostra "Caso 01" | Corrigido. O botão usa `trNext()` e `trStart`: abre o próximo item da trilha e mostra o nome ("Começar: <nome>"). Sem trilha, usa o texto genérico e `ptmStart('c1')`. | js/11-interface-modais.js:77 |
| Linha 8: 100% para abrir o próximo local | Precisa da Lary (mudança de regra de ritmo, não é bug). | js/08-progresso-guia.js |
| Linha 9–10: dupla, ligações e trocas de celular | Precisa da Lary (desenho do modo dupla; exige teste em navegador). | js/05, js/07, js/33 |
| Linha 11: relógio do caso sem consequência | Precisa da Lary (tirar prazo do slide ou dar consequência; texto do caso 4). | casos/caso4.js:57 |
| Linha 12: "/2026" no inquérito | Não alterado (o relatório diz "aceitar"; decisão da Lary). | js/02-casos-lista.js:4 |
| Linhas 13–16: nomes repetidos, texto de enfeite, ponte, horários | Fora do escopo (conteúdo dos casos e cenas; trocar nomes é decisão de enredo). Precisa da Lary. | casos/*.js, js/16-cutscenes.js |
| Arquivos js/22-onboarding.js, js/23a-home.js, js/24-inicio.js, js/21-menu.js | Nenhum achado do relatório os cita. Nada a corrigir. | |

Teste: `node tools/teste-casos.js http://localhost:8765` termina com 0 falhas (12 avisos que já existiam, todos em casos reservados).

Dúvida: DÚVIDA: depois do tutorial a trilha manda ao Bolo de Ouro (caso rápido). Confirmar que é isso mesmo que a Lary quer, e não A Última Xícara.

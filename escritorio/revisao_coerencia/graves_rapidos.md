# Achados graves: rápidos e corrida

Teste: `node tools/teste-casos.js http://localhost:8765` deu 0 falhas e 12 avisos (nenhum destes arquivos). Nenhum texto de caso, áudio, PNG ou MP4 foi alterado; `js/03-estado.js` intocado.

| Item | Situação | Antes → depois |
|---|---|---|
| Selo "FALA REGISTRADA" entrega o culpado (`js/26-rapidos.js`, aba Suspeitos) | feito | O cartão destacado aparecia logo na primeira pergunta, só para a fala do culpado. Agora só aparece depois de a contradição ser confirmada (`RQ.ct`). A lógica de `registra_afirmacao`/`libera_prova` e a lista de falas em Acusar não mudaram. Confirmado no navegador: 1 cartão antes → 0; depois de confirmar → 1. |
| Corrida: errar não custava nada (`js/38-vs.js`) | feito | Antes: vencia quem acusava certo primeiro pelo relógio, e a penalidade de 20 s era só visual. Agora: entre dois acertos vence o menor tempo (tempo + 20 s por erro, desempate pelo relógio). Quem acerta primeiro espera até o rival ter o tempo dele esgotado (no máximo a própria penalidade, +1,6 s); o rival que ainda joga recebe aviso com o tempo a bater e, se passar dele, perde automaticamente. Se o rival desistir, vitória imediata como antes. Na tela: regra no convite e na escolha do caso, contador de erros ao lado do tempo (ex.: `1:20 ✖2`), aviso do tempo do rival e texto do resultado ("menor tempo"). O golpe "Relógio roubado" passa a pesar de verdade. Checado no navegador só a decisão (`vsResolve`) com valores simulados; dois celulares reais não foram testados. |
| "Voltar" na corrida desistia sem avisar (`rqExit`) | feito | Durante a corrida (`VS.ph==='run'`) o Voltar e o botão da acusação errada pedem "Sair da partida? Isso conta como desistência e o rival vence."; cancelar mantém o jogo, confirmar encerra a partida na hora (antes eram 1,6 s de espera automática). Confirmado no navegador (diálogo aparece e o caso continua aberto ao cancelar). |

## Não alterado (fora do pedido)
Dicas grátis na corrida, barra de golpes, relógio de celulares diferentes (agora a decisão usa os tempos `tm`, que não dependem do relógio do outro aparelho) e bilhetes falsos genéricos seguem como estavam.

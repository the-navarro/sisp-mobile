# Graves c2, c9, e2, e3

## c2 (A noite de estreia) - livro de chaves do minijogo: FEITO
js/23-minijogos.js (IXM keylog). Antes: páginas "Quinta" (C. Ferraz, C. Prado, H. Valadão), sem R. Maia. Depois: as três em "Sábado" (igual ao slide "Sábado, 20h55") e nova página "Sábado: R. Maia, 19:05 até 19:20", entre Prado e Valadão (igual ao laudo keylog e à pergunta q_r4). A página "Quarta: A. Souza" ficou (distração).

## c9 (A Sala Trancada)
- Mensagens do Ernesto como recebidas: FEITO. casos/celulares.js, bloco 'celer': eu:1 em "as quatro e o diário...", "resolvo no fim de semana. o alarme eu aprendo com quem usa", "dentro", "uma e meia, rua dos fundos" e "tenho conferência de última hora...". Sem eu ficaram as falas do Salão 7 e da Marta.
- Celular "na guarita desde 18h50" mas enviando às 19h20-19h41: NÃO ERA REAL no laudo atual. O laudo celer (casos/caso9.js) já diz que o aparelho ficou no balcão porque o Ernesto passou pela guarita às 2h45 e o esqueceu. As mensagens de domingo 19h20-19h41 são coerentes (o celular estava com ele). Nada mudado.
- RECON.c9 (casos/caso9-extras.js): 18h50 e 2h45 já batiam. Só divergia a fuga. Antes: "esquece o celular no balcão da guarita e vai embora a pé." Depois: "ao passar pela guarita na saída, com o vigia dormindo, esquece o celular no balcão e vai embora na van." (igual à vitória, preso na van alugada).
- Não mexido (fora do pedido): lógica das entradas legítimas no alarme e uso de vitrine/cadlean em dedução (MÉDIA).

## e2 (O Tempo de Bastos) - desenhos de Hermes: FEITO
casos/reservado-e2.js. Antes: RES.desenhos "papel e nanquim dos anos mil oitocentos e noventa"; RES.caderno "papel e encadernação do fim do século dezenove"; LO caderno "de um relojoeiro do fim do século dezenove". Depois: "dos anos mil novecentos e setenta" (nos dois laudos) e "de um relojoeiro da geração anterior". O molde da chave da torre "modelo de mil oitocentos e noventa" ficou: é a chave da torre, não do Hermes.
Atenção: se algum áudio gravado ler esses laudos, precisa regravar. Busquei em casos/voz.js e js/ e não achei esses textos.

## e3 (O Último Número)
- Guia 11 vs 13: FEITO. casos/reservado-e3.js: {se:{ded:11,lab:1}} virou ded:13 (solveAt=13); "Laudos prontos, 11 deduções feitas" virou "13 deduções feitas".
- 5 perguntas sem TS: NÃO ERA REAL agora (a linha 8 já define TS de q_z6, q_r3, q_r4, q_v3, q_v4). Nada mudado.
- Matriz dos sentidos: só lida, nada alterado (conforme pedido).

## Testes
- node tools/teste-casos.js: 0 falhas, 12 avisos (já existiam: horas de cronologia sem fonte exata).
- checar-caso.js: c9, e2, e3 sem erros. c2 (e também c1) quebra com TypeError "reading 'map'" dentro do próprio script, antes das minhas mudanças (problema da ferramenta com casos antigos, não do caso). Aviso de página "Unexpected identifier 'Você'" em c9/e2: nenhum arquivo js/casos tem erro de sintaxe; vem de outro ponto, não investigado.

## Não tocado
casos/voz.js, assets/voz, PNG/MP4. Arquivos de outros agentes já modificados e não mexidos: js/08-progresso-guia.js, js/56-teste-finais.js.

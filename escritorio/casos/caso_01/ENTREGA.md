# ENTREGA: caso_01 "A Bike da Garagem" (id t1)

CASO DE TESTE DO ESCRITÓRIO. Modo rápido. Fora do jogo, não vai para a main. Nada é aplicado sem a aprovação da Lary.

## Resumo do caso
Na terça à tarde, a bicicleta elétrica do entregador Ítalo Gouveia (27) sumiu do bicicletário do subsolo do Edifício Araucária, no Batel, em Curitiba (PR). A bike é reconhecível (adesivo de estrela, arranhão no guidão, número de série no boletim). O cadeado estava inteiro às 14h40 (foto de Ítalo) e cortado às 15h30: essa é a janela do crime. Corte com alicate comum.

Suspeitos:
- Gilson Arruda, 29, entregador rival. Pista falsa: portaria o mostra na garagem às 14h08 com alicate (p7). Álibi forte pelo aplicativo (p3).
- Neide Kowalski, 58, zeladora. Pista falsa: fiapo azul e chaves (p1). Álibi forte pela clínica (p4).
- Fábio Lemos, 34, técnico de elevadores. CULPADO. Endividado, desceu ao subsolo às 15h12 com o cartão do elevador, cortou o cadeado, subiu com a bike às 15h24 e a escondeu na casa de máquinas. Levou-a no fim do expediente (ponto confirmado pela Lary). Contradição: A2 ("nem desci até a garagem") contra o registro do elevador (p2). O anúncio da bike (p5) dá o motivo.

Provas: p1 cadeado, p2 registro do elevador, p3 app (álibi), p4 consulta (álibi), p5 anúncio, p6 ordem de serviço, p7 portaria (falsa).

## Arquivos (em `escritorio/casos/caso_01/`)
- `ficha.md`: briefing, culpado, suspeitos, provas e ordem de revelação.
- `dados_rapido.json`: dados no formato rápido (id `t1`).
- `mapa_de_pistas.md`: pistas, cadeia até a solução e avisos.
- `andamento.json`: etapas e rodadas.
- `ENTREGA.md`: este arquivo.

Dispensados de propósito (teste): avatares, provas ilustradas, capa/cartão/miniatura, vídeos b0 a b5, áudios, `casos/voz.js`, companheiros.
Não existem, e não se espera que existam agora: `casos/caso<N>.js`, `-extras.js`, `-arte.js`, registro em `js/02-casos-lista.js`, ponte em `casos/pontes.js`, palpites em arquivo do jogo, entrada em `casos/rapidos.js`.

## Resultado das revisões (3 rodadas)
Rodada 3: coerência, falhas e texto APROVARAM. O roteirista concluiu a rodada 3.

Avisos pendentes (não reprovam):
1. Caminho único ao culpado: p2 só chega por Neide q2 (p4, depois p2). Gilson leva só a becos de álibi (p7, p3). Responsável: roteirista, se a Lary quiser uma segunda rota.
2. Pergunta q2 de Fábio ("Comentaram que o dinheiro anda curto...") sem trava: pode ser feita antes de Neide q1 e fica sem origem. Também entrega p5 sem passar por Neide. Não quebra a solução. Responsável: roteirista (opção: trocar por pergunta neutra).
3. Fala de Gilson q2 pode antecipar o horário (14h15). Responsável: roteirista.
4. p2 entra no caderno sem aviso "Nova prova" (vem de `apos_p4`). Só visual, limitação do motor, não é conteúdo.

Dúvida resolvida pela Lary: como Fábio saiu do prédio (escondeu a bike na casa de máquinas e a levou no fim do expediente).

## Resultado dos testes
- `node tools/teste-casos.js`: na rodada 3 rodou com 0 falhas e 12 avisos, todos de outros casos (sem cobrir t1). NESTA checagem final a execução falhou: o Playwright não conseguiu abrir `http://localhost:8123/index.html` (servidor local fora do ar). Não é falha do caso. Não repeti com servidor.
- `node tools/checar-caso.js t1`: "não encontrado", porque t1 não está registrado em `casos/` (esperado neste teste).
- Conclusão: os scripts não cobrem este caso. A verificação foi estática (JSON, `js/26-rapidos.js`, `js/29-parceiro.js`).
- Git: só `andamento.json`, `ficha.md` e `mapa_de_pistas.md` aparecem modificados em `escritorio/casos/caso_01/`. Nenhum arquivo do jogo foi tocado.

## O que falta para virar caso do jogo
1. Decidir com a Lary os avisos 1 a 3 (roteirista refaz o que ela escolher).
2. Registrar `dados_rapido.json` em `casos/rapidos.js` (modelo: "O Perfil Falso"), e na lista de casos, se aplicável.
3. Rodar `node tools/teste-casos.js` (com o servidor local ativo) e `node tools/checar-caso.js t1`, e corrigir o que acusarem (o agente dono do arquivo refaz).
4. Arte: avatares dos suspeitos, imagens das provas, capa, cartão e miniatura (agentes de avatares, provas e capa).
5. Se o caso for ter vídeos e voz: vídeos b0 a b5, áudios e `casos/voz.js` (agentes de vídeos e áudios).
6. Passar o `CHECKLIST_CASO.md` e mostrar à Lary. Só aplicar na main com a aprovação dela.

# Decisões da Lary aplicadas: A Última Travessia, A Última Vitrine, A Falsificação na Galeria

Teste: `node tools/teste-casos.js http://localhost:8773` com 0 falhas (os avisos já existiam). Sem commit. Nenhuma voz, imagem ou vídeo foi tocado. Cache dos três casos subiu de `?v=5` para `?v=6` em js/02-casos-lista.js.

## A Última Travessia (casos/caso4.js)

### (a) Gancho novo
- Sinopse (lista de casos): "No aniversário de 60 anos da dona da empresa de navios, um corpo mascarado é achado na câmara fria. Quem o matou, e por quê?"
- Slide 1 (acrescentado ao fim): "Cruzeiro Aurora do Sul, parado com a âncora lançada, sob neblina. Só chega ao porto às 11h. ..."
- Slide 2: "Homem, uns 35 anos, de traje de gala e máscara dourada presa ao rosto pelo gelo. Sem documentos. Nenhum convidado o reconhece. Alguém o trancou ali, e ninguém a bordo admite saber por quê."
- Slide 4: "Você é o delegado titular. A cena é a câmara fria. Descubra quem o matou, e por quê, antes que o navio chegue ao porto às 11h."
- Lista de casos (js/02-casos-lista.js) e catálogo (15_catalogo_casos.md) não citavam a frase: nada a mudar.

### (b) Henrique às 01h58
- Nova pergunta para Bianca, `q_b4`, exige a transmissão e só libera depois de `q_h5` (a resposta de Henrique sobre o banheiro):
  - Pergunta: "Henrique sumiu da roleta às 01h57 e voltou às 02h03. Você viu?"
  - Resposta: "Vi, meu. Ele voltou às 02h03 pelo mesmo corredor, reclamando da fila do banheiro, e foi direto pra roleta. Camisa seca, sem casaco, o copo na mão. Nem parecia ter pressa."
- Nova dedução (`q_b4` com `q_h5`): "Henrique sumiu da roleta por seis minutos, das 01h57 às 02h03. Bianca confirma que ele voltou seco, sem casaco e sem pressa. Seis minutos não bastam para carregar um homem, abrir a câmara fria e voltar assim. O álibi dele se sustenta."
- Contadores: perguntas 24 para 25, deduções 19 para 20. Entradas novas na linha do tempo de Henrique e de Bianca (02h03).

### (c) Álibis
- Henrique: álibi com prova = a resposta de Bianca (`q_b4`). Resumo no Dossiê: voltou às 02h03 seco, sem casaco e sem pressa.
- Bianca: álibi com prova = a transmissão (`live`), que corre das 23h30 às 02h45 e a mostra filmando o salão às 01h58. A pausa de 02h30 a 02h40 é depois da câmara fria.

### (d) Janela de tempo e "porto às 11h"
- Laudo do painel (acrescentado): "O corpo passou 39 minutos fechado a -18 °C. A câmara foi mantida lacrada para o porto."
- Papel do caso, horário: "Entre 02h00 e 02h40 (estimativa). Corpo achado às 02h40. A câmara fica lacrada até o porto, às 11h."
- Papel do caso, laudo: "Morte por frio extremo (hipotermia), em menos de uma hora a -18 °C. Exame de substâncias só no porto, às 11h. Identidade a confirmar."
- Gelo nas mangas (dedução do casaco com o painel): "O casaco voltou com gelo nas mangas: quem o usava esteve na câmara fria entre 01h58 e 02h01, antes de fechar o trinco."
- A ligação do comandante (voz gravada) não mudou.

## A Última Vitrine (casos/caso5.js)
- Bio de Wesley: "Instalou e faz a manutenção das câmeras da loja. Fala rouco e pigarreia o tempo todo. Ganha pouco e não recusa bico."
- Fala (`q_w4`, ferro-velho): "Fui deixar um equipamento lá. Rotina de trabalho, delegado. [pigarreia] Eu ganho pouco, e bico a gente não recusa." Nota: "Diz que foi deixar um equipamento no ferro-velho e que não recusa bico".
- Texto de vitória: "O técnico da Sentinela, pago por Davi, derrubou as câmeras..."
- Sem prova nova.

## A Falsificação na Galeria (casos/caso6.js)
- Bio de Heitor: "Restaurou o quadro em março. Vive apertado e deve dinheiro a muita gente." (antes: "Nunca recebeu crédito por obras famosas.")
- Apresentação: "Endividado, vaidoso e resmungão."
- Motivo "Dinheiro: pagamento pela cópia" mantido, com os R$ 8 mil de Tiago como prova.

## Dúvida
DÚVIDA: a dívida de Heitor aparece só na bio e não tem prova própria no jogo (o celular mostra só o pagamento a Tiago). Se a Lary quiser que ela seja checável, falta uma prova nova, que a decisão proibiu.

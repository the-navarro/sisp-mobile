# Padrão dos quatro tipos de caso (formato novo)

Tipos aprovados em 31/12, com o pedido de serem "um pouquinho maiores" e de abertura coerente de cenários, provas e falas.

| | Rápido | Linha do tempo | Comum | Premium |
|---|---|---|---|---|
| **A graça** | Achar a mentira | Montar a noite | Investigar de verdade | Viver uma regra única |
| **Duração** | 8 a 12 min | 12 a 18 min | 25 a 35 min | 60 min ou mais |
| **Divisão** | 2 etapas | 2 etapas | 4 capítulos | 6 capítulos |
| **Suspeitos** | 3 | 3 | 3 a 5 | 5 ou mais |
| **Locais** | 3 (1 abre depois) | 3 (1 abre depois) | 4 ou 5 | 6 ou mais |
| **Enigmas** | 2 | A linha do tempo e mais 1 | 4 ou 5 | 6 ou mais, feitos para o caso |
| **Ligação** | Não | Não | 1 ou 2 | Várias |
| **Confronto** | 3 provas | O filme trava no relato falso, e 1 prova confirma | 4 ou 5 provas | Longo, com cena final própria |
| **Abertura** | Selo turquesa | Rolo de filme lilás | Capítulos em âmbar | Moldura dourada e lacre |

O Sumiço do Troféu é o primeiro caso do jogo e fica no tamanho atual, já aprovado.

## Telefone, arquivo e provas (pedido de 31/12)

- **Telefone** e **Arquivo público** ficam na barra, no lugar do quadro de ligações, como no Meia Verdade.
- O número sempre está escrito em alguma prova. O Arquivo só pede nomes que o jogador já conhece.
- Toda prova tem algo para fazer com a mão: lupa ou gravação (`fonte/base-mexer.js`) e, nos papéis, um gesto próprio (`fonte/base-papel.js`).
- **Documento não repete gesto dentro do mesmo caso** (pedido de 31/12: tocar em palavra sublinhada em todos cansa). Há oito: desamassar, passar páginas, limpar a sujeira, tirar o que está por cima, puxar para fora, levantar a folha, correr a régua e abrir as dobras. O gesto combina com o lugar da prova: toner na copiadora, graxa no ferro-velho.
- **Gestos novos** (A Mala na Estação, 02/01). Em objeto (`fonte/base-gestos.js`): puxar pela esteira do raio-x, juntar papel rasgado, girar manivela, virar plaquinhas, girar carimbo e pôr dois papéis contra a luz. Em papel (`fonte/base-papel.js`): passar o lápis na folha em branco.
- **Cada prova é vista uma vez só** (pedido de 31/12: ler ou examinar de novo o que já foi coletado fica repetitivo). Ela é examinada na hora em que é encontrada. Depois, a tela Provas é só consulta, com tudo já anotado.
- Prova que vem de enigma já entra examinada. Prova que só repete o que alguém acabou de contar leva `nota:1` e também entra pronta.
- **Telefone em prova é recortado** (pedido de 31/12): a pessoa passa a tesoura, o papel fica com o rasgo e o pedaço vai para a tela Telefone, pronto para ligar.

## Regras de abertura (valem para todos)

1. **Local novo só abre por um motivo:** alguém citou o lugar ou uma prova levou até ele.
2. **Prova só aparece onde faria sentido estar,** e a pessoa que a entrega tem razão para tê-la.
3. **Pergunta só aparece** quando já se conhece tudo o que ela cita: prova, pessoa, hora e lugar.
4. **Resposta não entrega** o que o jogador ainda vai descobrir, a não ser que a descoberta seja a própria resposta.
5. **Narrador e resumo** só falam do que já foi visto ou do que estão contando naquela hora.
- **Ninguém cita o que o jogador ainda não ouviu** (erro achado em 01/01 em A Última Vitrine). Antes de entregar, rodar `node piloto/fonte/vazamento.js`: ele lê os textos reais do jogo e aponta hora, nome ou fato citado cedo demais. Ler também as anotações das provas uma a uma, porque o programa não entende sentido.
- **Ninguém liga no meio de uma conversa** (pedido de 01/01). A ligação só toca em Locais ou Pessoas, com a tela parada. Quem ainda não é conhecido aparece como “Número desconhecido” e precisa de um sinal antes, em algum local. Ao chegar na conversa, a pessoa se apresenta primeiro. A tela é um celular no centro (opção B, escolhida em 01/01): a pessoa arrasta o botão verde para atender.
- **Telefonema tem pergunta.** Em `fones`, `n` é quem atende, `d` é o lugar e `p` é o que o detetive perguntou.
- **O narrador não entrega** (pedido de 02/01, em A Última Vitrine). Ele provoca com uma pergunta ou uma imagem. Não aponta culpado, não liga uma prova à outra e não diz aonde ir. A cena que aparece junto também não mostra o rosto de quem ainda é dúvida.
- **A prova diz o que se vê, não o que significa** (pedido de 02/01). "Ninguém assinou", e não "o técnico não foi". A conclusão é do jogador.
- **Prova com cara do objeto de verdade** (pedido de 02/01). Conversa de celular aparece em uma tela de celular (`zapH`, em `fonte/base-papel.js`), com frases inteiras, que fazem sentido sozinhas.
6. **No confronto,** cada prova derruba exatamente o que foi dito, e só aparecem provas que o jogador já tem.
7. **Sempre há um próximo passo aberto.** Nenhuma ordem de jogo pode travar o caso.

`fonte/conferir.py` confere as regras 1, 3, 5, 6 e 7 a partir do arquivo de ordem de cada caso (`roteiros/*.ordem.json`). As regras 2 e 4 são de leitura.

## Linha do tempo: como funciona (A Mala na Estação)

- **Capa:** rolo de filme lilás correndo na lateral e selo LINHA DO TEMPO. Basta `tipo:'linha'` em `caso.js`.
- **O filme:** enigma `filme` em `enigmas.js`, com os quadros em `FILME` (`cenas.js`). Cada quadro tem hora, título, uma frase já ouvida, fundo parado e uma parte que se mexe.
- **Dois tempos:** primeiro, pôr os quadros em ordem, sem hora escrita. Depois, o filme roda e o jogador para na frase que não combina com a cena.
- O cartão do filme aparece em Locais só quando todo o resto da etapa foi descoberto.
- Nos quadros, as pessoas são só vultos. O quadro não mostra quem foi.

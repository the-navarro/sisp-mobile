# Briefing de vozes: SISP, "O Sumiço do Troféu" (piloto)

## Como gerar
- Gemini TTS, modelo `gemini-2.5-flash-preview-tts`, português do Brasil.
- MP3 mono, 44,1 kHz, 128 kbps, cerca de -16 LUFS, pico até -1 dBFS, 0,25 s de silêncio no começo e no fim.
- Voz limpa e seca: sem eco, música, ruído de fundo ou efeito de telefone, inclusive na ligação.
- Sotaque mineiro leve ("uai", "sô"), sem caricatura.
- Pronunciar "Delegado" e "Delegada" com o D bem claro. Ler o texto exato, sem ler as indicações de tom.
- Gerar 2 a 3 takes e escolher. Usar a mesma voz e a mesma descrição em todas as falas de cada personagem.
- Entregar todos os arquivos em um .zip, com os nomes das tabelas.
- Nunca colar chave de API no chat.

## Personagens
| Personagem | Voz | Descrição para a instrução |
|---|---|---|
| Marta Veiga | **Gacrux** (a da gravação que já existe) | Mulher de 62 anos, zeladora, simples, simpática, fala baixa; mineira leve. |
| Lúcio Prado | **Orus** (sugestão; testar antes) | Homem de 56 anos, tesoureiro, educado e contido, escondendo nervosismo; mineiro leve. |

## Prioridade 1: a ligação da Marta (texto novo)
Ela liga para a delegacia e pede para falar pessoalmente. Baixinho, um pouco apressada.

| Arquivo | Tom | Texto exato |
|---|---|---|
| `lig.mp3` | baixo, apressado, ao telefone | Delegado, é a Marta, do clube de xadrez. Lembrei de uma coisa, uai. Preciso falar com o senhor, mas por telefone não, sô. |
| `lig_a.mp3` | igual | Delegada, é a Marta, do clube de xadrez. Lembrei de uma coisa, uai. Preciso falar com a senhora, mas por telefone não, sô. |

## Prioridade 2: conversa com os dois

### Marta Veiga
| Arquivo | Tom | Texto exato |
|---|---|---|
| `marta_oi.mp3` | apresentando-se. Enxuga as mãos no avental. | Marta Veiga, zeladora aqui do clube desde menina, sô. Limpo o salão, sirvo o jantar e cuido do que precisar. Sei de nada de roubo, não, mas pergunte aí. |
| `marta_q_jantar.mp3` | Fala sem pressa, olhando nos olhos. | Limpei o salão antes e depois fiquei na cozinha servindo, sô. Passei o pano no troféu às dezenove horas. |
| `fala.mp3` | Baixou a voz e olhou para o salão. Já existe: regravar só se a voz nova destoar. | Às vinte e dez vi o Lúcio saindo da secretaria com a chave reserva na mão. Achei estranho, mas não quis falar, sô. |
| `marta_c_pano.mp3` | Calma. | É meu, uai, do polimento das dezenove horas. Só isso. |
| `marta_c_fechadura.mp3` | Firme. Não desviou o olhar. | Eu não tenho a chave reserva, não, sô. Só o tesoureiro tem, e ela fica guardada na secretaria. |
| `marta_c_registro.mp3` | Calma. | Esse caderno fica na secretaria. Eu não mexo nele, não, sô. |
| `marta_nada.mp3` | neutro, sem entender | Disso eu não sei, não, sô. |

### Lúcio Prado
| Arquivo | Tom | Texto exato |
|---|---|---|
| `lucio_oi.mp3` | apresentando-se. Ajeita os óculos antes mesmo de ouvir a pergunta. | Lúcio Prado, tesoureiro do clube há dez anos, uai. Fui eu quem avisou o presidente quando vimos a vitrine vazia. Pode perguntar o que quiser, delegado. |
| `lucio_oi_a.mp3` | igual | Lúcio Prado, tesoureiro do clube há dez anos, uai. Fui eu quem avisou o presidente quando vimos a vitrine vazia. Pode perguntar o que quiser, delegada. |
| `lucio_q_onde.mp3` | Ajeitou os óculos de novo. | No salão, conferindo as contas do jantar. Não saí de lá em nenhum momento. |
| `lucio_q_chave.mp3` | Os óculos, outra vez. Uma gota de suor na testa. | Ah... peguei só pra conferir a fechadura da vitrine, que andava emperrando, uai. Devolvi depois, quando acabei. |
| `lucio_q_recibo.mp3` | Desviou os olhos para o chão. | Fiz um empréstimo, sim. Todo mundo tem dívida, delegado, uai. |
| `lucio_q_recibo_a.mp3` | igual | Fiz um empréstimo, sim. Todo mundo tem dívida, delegada, uai. |
| `lucio_c_fechadura.mp3` | Ajeitou os óculos. | Sem arranhão? Então quem abriu tinha a chave, uai. Muita gente passa por aqui. |
| `lucio_c_pano.mp3` | Ficou aliviado de falar de outra pessoa. | Esse pano é da Marta. Pergunte a ela, uai. |
| `lucio_c_lembranca.mp3` | Tirou os óculos e limpou, sem precisar. | A Marta disse isso? Ela deve ter se confundido, uai. Passa o dia correndo pra lá e pra cá. |
| `lucio_nada.mp3` | neutro, sem entender | Não sei o que isso tem a ver comigo, uai. |

## Prioridade 3: confronto final (Lúcio)
Cada fala é uma desculpa dele, cada vez mais nervoso.

| Arquivo | Tom | Texto exato |
|---|---|---|
| `conf_1.mp3` | seguro, quase ofendido | Alguém arrombou aquela vitrine, uai. Não foi ninguém daqui. |
| `conf_2.mp3` | firme, rápido demais | Eu não saí do salão o jantar inteiro. |
| `conf_3.mp3` | hesitando | Peguei a chave só pra ver a fechadura, e devolvi. |
| `conf_4.mp3` | na defensiva, voz falhando | E por que eu ia querer um troféu, delegado? |
| `conf_4_a.mp3` | igual | E por que eu ia querer um troféu, delegada? |

## Resumo
24 arquivos. No plano gratuito são cerca de 10 pedidos por dia por projeto, e cada take conta.

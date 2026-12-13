# Revisão de imagens de prova (coerência com o texto do jogo)

Originais guardados em `escritorio/revisao_coerencia/_imagens_antigas/`. Folha antes/depois: `escritorio/revisao_coerencia/imagens_conferencia.png`.

Método: a imagem original serve de base (fundo, cartão, papel, ícones e réguas ficam intactos). Só a área do texto divergente foi repintada: a tinta antiga foi apagada com a cor do papel e o texto novo foi escrito em HTML, com a fonte medida no original (Liberation Serif ou Liberation Mono), na mesma cor e no mesmo ângulo do cartão. Quando o cartão está inclinado, a camada de texto foi girada com o mesmo ângulo. Cada PNG novo tem 800×600 (ou o tamanho original no caso da bengala).

## Refeitas (14)

| Imagem | Divergência encontrada | Antes → depois |
|---|---|---|
| t1_f1_caderno_da_cabine | Texto do caderno trazia frases que o jogo não tem ("Só depois deixei a faxineira entrar na sala", "A bilheteria só abre bem mais tarde"). | "Conferi o rolo Aurora e guardei na prateleira. Só depois deixei a faxineira entrar na sala. A bilheteria só abre bem mais tarde." → "Conferi o rolo Aurora às 18h30 e guardei na prateleira." |
| t1_f2_folha_da_limpeza | Frase diferente: "terminei tudo antes de a bilheteria abrir". | "Entrei às 18h40 e terminei tudo antes de a bilheteria abrir. A cabine estava trancada." → "Entrei às 18h40 e limpei a sala toda. A cabine estava trancada." |
| t1_f4_canhoto_do_ingresso_1 | Frase "vendido na primeira hora da bilheteria" não está no jogo. | "Ingresso número 1, vendido na primeira hora da bilheteria. Comprador: homem de casaco bege, que pagou em dinheiro." → "Ingresso número 1, vendido às 19h15. Comprador: homem de casaco bege, que pagou em dinheiro." |
| t1_f6_registro_do_disjuntor | Vazamento de prova futura: já dizia que "só depois a câmera da escada gravou alguém" (a câmera é a prova f7). | "Caiu às 20h25. A luz de emergência acendeu em seguida, e só depois a câmera da escada gravou alguém." → "Caiu às 20h25. A luz de emergência acendeu na hora." |
| t2_f1_diario_do_jardineiro | Frase extra "Só depois liguei o irrigador." (não está no jogo). | "Abri às 7h. A orquídea Lua Azul estava inteira, com três flores. Só depois liguei o irrigador." → "Abri às 7h. A orquídea Lua Azul estava inteira, com três flores." |
| t2_f2_registro_do_irrigador | Frase extra sobre o portão da frente, que mexe com a prova do portão. | "Ligou às 7h30 e desligou às 8h30. O portão da frente só foi aberto de novo depois que ele desligou." → "Ligou às 7h30 e desligou às 8h30." |
| t2_f3_registro_do_portao | Frase extra sobre o portão dos fundos e o texto não diz "no portão da frente". | "Crachá da presidente passado às 8h30. O portão dos fundos, usado para entregas, só foi destrancado depois disso." → "Crachá da presidente passado às 8h30, no portão da frente." |
| t2_f5_livro_de_ferramentas | Frase "que é a loja da Raquel" (não está no jogo) e falta "Tomás e Gilda só usam as luvas amarelas do clube". | "Tesoura retirada às 9h20, depois da entrega das mudas e antes de qualquer visitante. Quem pegou deixou uma luva verde da loja Mudas Sousa, que é a loja da Raquel." → "Tesoura retirada às 9h20. Quem pegou deixou uma luva verde da loja Mudas Sousa; Tomás e Gilda só usam as luvas amarelas do clube." |
| t3_f1_ticket_31 | Frase extra "O bagageiro saiu para o almoço só depois disso." | "Ticket 31 emitido às 14h, para uma mala azul. O bagageiro saiu para o almoço só depois disso." → "Ticket 31 emitido às 14h, para uma mala azul." |
| t3_f6_quadro_de_horarios | Faltava "das 15h30" e havia frase extra "O bagageiro só voltou do almoço depois da partida.". | "O trem partiu na hora certa. / O bagageiro só voltou do almoço depois da partida." → "O trem das 15h30 partiu na hora certa." (quebrada em duas linhas) |
| t3_f7_cartao_de_ponto | Frase extra "A turista só voltou depois dele.". | "Volta do almoço às 15h45. A turista só voltou depois dele." → "Volta do almoço às 15h45." |
| r2_p4_nota_da_antiguidade | Nota dizia "Compra … paga por Ribeiro Obras" (sentido invertido: Ribeiro Obras vendeu) e o rótulo "Pago por:". | "Compra de peça de bronze de relógio, paga por Ribeiro Obras, na sexta de manhã." / "Pago por: Ribeiro Obras" → "Venda de peça de bronze de relógio antigo, feita por Ribeiro Obras ao antiquário, na sexta de manhã." / "Vendedor: Ribeiro Obras" (o carimbo PAGO e o título "Nota de compra" ficam, do ponto de vista do antiquário) |
| t4_f2_protocolo_de_entrega | Linha vermelha "Único morador que passou depois: apto 305." (frase removida do jogo). | Linha removida. Resto do protocolo igual. |
| e3_bengala | Faltavam as iniciais no cabo de latão. | Acrescentado "G.T." gravado no cabo (dois tons, para parecer gravura). |

Referências com `?v=2` no código: `casos/provas-antigas.js` (12 arquivos de t1, t2, t3 e r2_p4), `casos/linha-tempo.js` (t4_f2) e `casos/reservado-e3.js` (só o template da bengala).

## Já coerente (não mexi)

- **r2_p3_foto_da_marlene**. Hora 18h07, capacete amarelo e "Quinta" batem com o texto. Há a legenda "Foto de celular, à noite." que não está no texto do jogo, mas não contradiz nada; deixei como está.

## Não tocado

- `d1_p_escala.png` (19h–7h ou 20h–6h): aguarda decisão da Lary, não mexi.
- Vídeos (MP4) e áudios: fora do escopo.

## Teste

`node tools/teste-casos.js http://localhost:8765`: **0 falhas, 12 avisos** (todos de cronologia de casos fora desta revisão: O Silêncio de Santa Clara, O Tempo de Bastos, O Último Número, A Noite do Farol Branco).

Nada foi commitado.

## Limitações

- Não consegui olhar o jogo rodando com o texto por cima (a legenda real não foi testada), só as imagens isoladas.
- A fonte é a Liberation (a mesma que o original usava na renderização), não a fonte exata de origem, mas a medida de largura das linhas que não mudaram bateu com o original.

# Plano de montagem dos 7 casos novos

Regra: cada cidade tem 5 casos, menos Tiradentes, que tem 6. Hoje faltam 7 casos: 1 em Piracicaba, 2 em Belo Horizonte e 4 em Santos.

## Onde cada caso entra na trilha

O último caso de cada cidade continua sendo o Arquivo Reservado (premium). Os casos novos entram antes dele.

| Cidade | Ordem na trilha (novos em **negrito**) |
|---|---|
| Piracicaba | A Receita Roubada → A Última Vitrine → A Mala na Estação → **O Número Novo** → O Último Número |
| Belo Horizonte | A Falsificação na Galeria → **O Perfil Falso** → A Noite do Blackout → **O Celular Encontrado** → A Voz da Madrugada |
| Santos | A Última Travessia → **Carga Desviada** → **A Sala Trancada** → **O Quiosque em Chamas** → **A Noite do Farol Branco** |

Os nomes de O Perfil Falso, Carga Desviada, A Sala Trancada e O Quiosque em Chamas são provisórios.

## Os 7 casos, por tipo de crime

| Caso | Tipo | Crime | Liga com a Boreal? |
|---|---|---|---|
| O Perfil Falso (BH) | Rápido | Cyberbullying: um perfil falso humilha uma aluna de cursinho | Não. Só ponte. |
| O Número Novo (Piracicaba) | Comum | Golpe do Pix: "mãe, troquei de número" | Não. A Malu aparece. |
| O Celular Encontrado (BH) | Comum | Roubo de celulares e extorsão com fotos | Sim: os celulares iam para a Boreal |
| Carga Desviada (Santos) | Rápido | Furto de carga no porto, com caminhão clonado | Sim: vazamento novo no Dossiê |
| A Sala Trancada (Santos) | Comum | Furto de obras raras da biblioteca | Sim: o acervo ia para o leilão da Boreal |
| O Quiosque em Chamas (Santos) | Linha do tempo | Incêndio criminoso para receber o seguro | Não |
| A Noite do Farol Branco (Santos) | Premium | O artifact do Farol, adaptado: o túnel do contrabando e o caderno de pagamentos | Sim: abre a revelação da Regina |

Quatro dos sete casos não têm morte: são golpe, bullying, roubo e furto.

## Ordem de montagem (recomendada)

1. **O Perfil Falso.** É o menor. Serve para testar o caminho completo de um caso novo: trilha, ponte, teste automático e capa.
2. **O Número Novo.** Fecha Piracicaba com 5 casos e usa o celular apreendido (as conversas do golpe).
3. **O Celular Encontrado.** Fecha Belo Horizonte e também usa o celular apreendido.
4. **Carga Desviada.** Abre Santos e traz um vazamento novo para o Dossiê.
5. **O Quiosque em Chamas.** Linha do tempo, rápido de montar.
6. **A Sala Trancada.** Último caso comum de Santos, com vazamento da Boreal.
7. **A Noite do Farol Branco.** Por último, porque é o maior e fecha a história: termina na revelação da Regina e tira o botão "▶ Teste" do Dossiê.

Enquanto eu monto os primeiros, você já pode produzir as imagens e as vozes dos maiores. Mando os briefings do Farol e do Sala Trancada cedo, para a produção correr em paralelo.

## Regra de arte e interação (pedido da Laryssa, 30/11)

- **Cenários sempre novos.** Cada local é desenhado do zero para o caso, sem montar com os móveis de outros casos.
- **Provas:** algumas podem reaproveitar desenhos (recibo, papel), mas a maioria ganha desenho próprio.
- **Provas interativas além do celular apreendido.** Em todo caso comum, pelo menos três dos tipos abaixo:
  - vídeo de câmera, com legenda e o momento-chave;
  - livro ou caderno para folhear;
  - coleta de digitais ou DNA, com comparação entre suspeitos;
  - detalhe escondido na ampliação.

## Regra das capas (pedido da Laryssa, 30/11)

- O chat de imagens entrega capa, miniatura e cartão **sem nenhum texto**, em **tom noir**.
- O texto da capa é escrito por `tools/capa.py`, com a mesma fonte e as mesmas etiquetas das capas antigas ("CASO COMUM", "CASO RÁPIDO").
- O cartão nunca leva texto.
- Casos comuns ganham uma **intro**, o vídeo curto da capa, gerada pelo mesmo script (`capa.py intro`).

## Regra do papel de parede (pedido da Laryssa, 1/12)

- O desenho do papel de parede do celular (`WP.<caso>`) fica **abaixo dos ícones dos apps**, a partir de y = 340 em 780. Nada de objeto grande ou brilho forte atrás dos ícones.
- Ao criar um caso, abrir a tela do celular no navegador e conferir.

## Passo a passo de cada caso

1. **Roteiro para você aprovar:** suspeitos, provas, falas, solução e o que liga com o resto.
2. **Briefing de imagens:** capa, miniatura e cartão (todos os casos). Os comuns e o premium têm também locais e provas.
3. **Briefing de vozes:** só os comuns e o premium têm ligações gravadas. Até o áudio chegar, o texto aparece digitado.
4. **Montagem no jogo.**
5. **Ligações com o resto do jogo:**
   - a ponte do caso anterior passa a apresentar o caso novo;
   - o caso novo ganha a sua ponte;
   - se tiver vazamento, ele entra no Dossiê e na rede;
   - a Malu aparece em algumas mensagens.
6. **Teste:** o teste automático e uma partida completa no navegador.
7. **Branch, e depois "Posso aplicar na main?".**

## Ajustes que entram junto

- **Dois Cássios em Piracicaba:** resolvido. O fiscal de A Mala na Estação virou Cláudio Matos, porque o laudo do modo dupla tem o nome "Cássio Ventura" escrito na imagem.
- **Santos "em breve":** quando o Farol entrar, Santos deixa de aparecer como "em breve" e ganha a ligação de fim de cidade, também com briefing de voz.
- **Mensagens de ponte que mudam:**
  - a de A Mala na Estação passa a apresentar O Número Novo, e a de O Número Novo apresenta O Último Número;
  - em Belo Horizonte, as pontes de A Falsificação na Galeria e de A Noite do Blackout mudam do mesmo jeito.

# Mapa de pistas: caso_01 "A Bike da Garagem"

Revisão estática (ficha.md, dados_rapido.json, CHECKLIST_CASO.md). Os scripts `teste-casos.js` e `checar-caso.js` NÃO foram rodados: o revisor não tem shell nesta sessão.

| Pista | O que libera | O que revela |
|---|---|---|
| p1 Cadeado cortado | Início | Alicate de corte, ferramenta profissional. Aponta para quem tem ferramenta (Fábio, "maleta de ferramentas" na aparência). |
| p3 Histórico do app | Wesley, pergunta 1 | Álibi de Wesley: 3 entregas no Água Verde, 14h30 às 16h, cobre a janela 14h40-15h30. |
| p4 Comprovante da consulta | Neide, pergunta 1 | Álibi de Neide: clínica das 14h20 às 17h40. |
| p2 Registro do elevador | Fábio, pergunta 1 (A2) | Subsolo aberto às 15h12 com cartão do técnico, volta ao 7º às 15h24. Contradiz A2 ("nem desci até a garagem"). |
| p6 Ordem de serviço | Fábio, pergunta 1 (no JSON só consta p2 em `libera_prova`) | Serviço só no 7º andar, nada no subsolo. Reforça a contradição. |
| p5 Anúncio da bike | Fábio, pergunta 2 | Motivo e venda: anúncio na quarta com o número de Fábio. |
| Palpite pa (apos_abrir_caderno) | Abrir o caderno | Aponta Wesley (errado, pista falsa). |
| Palpite pb (apos_p2) | Ter p2 | Aponta Fábio (correto). Cita a ordem de serviço (p6). |

Contagem. Contra Fábio: p1, p2, p6, p5, dica 3, palpite pb, aparência com maleta = 7. Contra Wesley e Neide: palpite pa e os perfis (briga, reclamação) = 3, e os dois são desmontados pelas provas p3 e p4 e pela dica 2. As pistas falsas são fracas, e o culpado é o único sem álibi.

## Resultado: REPROVADO

## Problemas
1. **Dados: p6 não é liberada por nenhuma pergunta.** A ficha diz que a pergunta 1 de Fábio libera p2 e p6, mas `libera_prova` aceita uma só prova. p6 tem `disponivel: apos_fabio_q1` e nenhuma pergunta a libera. O texto do palpite pb (Beatriz) cita a ordem de serviço, que o jogador pode não ter. Onde: `interrogatorio.fabio[0]`, `provas[p6]`, `palpites_parceiro[pb].texto.beatriz`. Responsável: agente de dados/roteiro (formato rápido). Correção: confirmar no motor como se libera duas provas, ou mover p6 para a pergunta 2 de Fábio, ou tirar p6 do texto de pb.
2. **Culpado óbvio / spoiler.** Dicas 2 e 3 entregam a resposta ("Wesley e Neide têm comprovantes", "Quem tinha ferramenta profissional e acesso ao subsolo?"). p1 e a aparência de Fábio ("maleta de ferramentas") apontam para ele logo no início. O culpado é o único sem álibi. Onde: `dicas[1..2]`, `provas[p1].descricao`, `suspeitos[fabio].aparencia`. Responsável: agente de roteiro/pistas. Correção: dica 2 e 3 mais neutras; dar a Wesley e a Neide uma pista falsa de verdade (por exemplo, Neide com chave do subsolo, Wesley com alicate ou visto na garagem) antes do álibi.
3. **Pistas falsas rasas.** Wesley e Neide têm uma pergunta cada e só um álibi, sem pista material contra eles. O checklist exige pistas falsas com álibi forte. Onde: `interrogatorio.wesley`, `interrogatorio.neide`, `provas`. Responsável: agente de roteiro/pistas.
4. **Fábio q2 e p5 sem trava.** A pergunta 2 está livre desde o início, então p5 (motivo e venda) pode vir antes de p2 e apontar Fábio antes da contradição. A resposta da pergunta 2 ("não entro na garagem") não registra afirmação. Onde: `interrogatorio.fabio[1]`. Responsável: agente de roteiro. Correção: liberar a pergunta 2 só depois de p2, ou registrar A3 e ligar p5 a ela.
5. **p5 fraca como prova.** "Bike igual à de Davi" não identifica a bicicleta (sem número de série, foto ou detalhe). Onde: `provas[p5]`. Responsável: agente de roteiro/pistas.
6. **p2 sem nome.** O texto fala em "cartão do técnico de manutenção" e não nomeia Fábio. A contradição só fecha com a inferência. Onde: `provas[p2].descricao`. Responsável: agente de roteiro. Correção: nomear o cartão de Fábio Lemos.
7. **Checagem de profissão incompleta.** A ficha admite que só buscou palavras. Minha busca por "elevador", "técnico de" e "elevadores" em `casos/` não achou "técnico de elevadores" como culpado. Resta confirmar no `checar-caso.js`. Responsável: revisor de conteúdo.
8. **Scripts não rodados.** `node tools/teste-casos.js http://localhost:8765` e `checar-caso.js` precisam ser rodados por quem tem shell. O caso é de teste e não está registrado em `casos/`, então `teste-casos.js` provavelmente não o joga. Responsável: sessão principal.

## Sem problema
- Nenhum ano real nas datas.
- Todos os personagens são adultos (29, 58, 34, 27).
- Não há suspeito tardio, então "Adicionar aos contatos" não se aplica.
- Não há ligação, então não há ligação em momento errado.
- Nenhuma pergunta cita prova que o jogador não tem.
- Nenhum álibi muda sem prova.
- O caso tem solução: a contradição de Fábio usa A2 e p2.
- Wesley e Neide são becos sem saída apenas no sentido de álibis, o que é intencional.

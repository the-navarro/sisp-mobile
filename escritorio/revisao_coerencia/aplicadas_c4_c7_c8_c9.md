# Aplicadas: O Tempo de Bastos, O Número Novo, O Celular Encontrado, A Sala Trancada

Teste: `node tools/teste-casos.js http://localhost:8781` com 0 falhas. Sem voz, PNG/MP4, js/03-estado.js, commit ou stash.

## A Sala Trancada (casos/caso9.js)
- Alarme: "o alarme só arma às 22h" entrou nos laudos do livro da guarita (entradas de sábado e domingo não pedem código), do livro de registro da Sala Rara e do registro do alarme.
- Vitrine: continua só como prova de contexto, sem dedução. Nenhum texto a usa como prova de acesso (o laudo diz que as digitais eram esperadas).
- Portaria: não mexi.

## O Celular Encontrado (casos/caso8.js)
- Bolsa virou prova falsa (flag 1 em LO); TOTAL_C de 10 para 9. NT e deduções não a usavam.
- Gustavo aparece cedo: nova pergunta q_j4 da Jordana (libera depois de q_j2, sem prova exigida): ela reparou na propaganda de academia do ponto, com o personal Gustavo Arantes, sem sugerir culpa. TOTAL_Q é calculado sozinho.
- q_f3 e PIN: NÃO feito. A exigência é checada em vários pontos do motor (qOk em js/08-progresso-guia.js, js/19-telas.js, js/05, js/11) e só aceita prova analisada; exigir "galeria desbloqueada" mexeria em todos. Não é simples.

## O Número Novo (casos/caso7.js)
- Último local: não mexi.
- Cortadas 2 provas falsas: Tigela do Paçoca (casa) e Esmalte vermelho (salão). Não havia laudo (RES) para elas (falsas não têm). Removidos também os pontos em casos/caso7-arte.js e casos/cenarios-novos.js e os EVA. Sobram 3 falsas (telas, mochila, estoque). TOTAL_C, NT e deduções não mudam (só falsas).
- Sobras inofensivas, sem uso: AR.c7tigela/c7esmalte (caso7-arte.js) e tigela/esmalte em caso7-extras.js.

## O Tempo de Bastos (casos/caso4.js)
- Slide "Seu papel": tirado "antes que o navio chegue ao porto às 11h". Nada mais mudou.

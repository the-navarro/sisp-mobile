# O universo do SISP e a Rede Boreal (resumo; texto completo em `HISTORIA_BOREAL.md` e `PLANO_CASOS.md`)

## A história
Em vários casos, o objeto roubado termina vendido num penhor, antiquário ou leilão. Por trás está a **Rede Boreal**, que compra peças roubadas e as tira do país pelo porto de Santos. Toda vez que a polícia chega perto, a Boreal já foi avisada: **alguém da polícia avisa**. A informante é a **Superintendente Regina Vaz** (a revelação só acontece em Santos, ao fim de A Noite do Farol Branco).

## Quem é quem
- **O jogador:** delegado ou delegada (as ligações têm versão "Delegado" e "Delegada").
- **Regina Vaz** (chefe, ~50): fecha cada caso, apresenta o próximo e pede "o relatório antes de agir". Nunca fala da Boreal. Voz gravada: Erinome.
- **Dr. José** (perito): depois de cada caso traz o que a perícia achou da Boreal, numa segunda mensagem.
- **Malu Rangel** (escrivã júnior, 25 anos): protocola os relatórios ("Autuado por Malu Rangel") e aparece em mensagens de ponte.
- **Marcos e Beatriz** (parceiros): palpites nos casos (Marcos: cheiro e comida; Beatriz: "faísca acesa").
- **Corregedoria** (número desconhecido, depois Corregedora **Leonor Bittencourt**, voz Vindemiatrix): pede o registro secreto de cada vazamento e abre o Dossiê dos Vazamentos. Só se identifica em Santos.
- **Dossiê dos Vazamentos** (`casos/dossie.js`): fichas de vazamento por cidade, suspeitos (Regina, Dr. José, Marcos, Beatriz, Malu), rede e mensagens da Corregedoria.

## A trilha de cidades e casos (a ordem implementada está em `js/47-trilha.js`; o último de cada cidade é o premium e não tem mensagem de ponte)
- **Tiradentes (MG):** O Sumiço do Troféu (c0) → O Bolo Desaparecido (r1) → O Sumiço do Rolo (t1) → O Relógio da Praça (r2) → A Última Safra (c3) → O Silêncio de Santa Clara (e1).
- **Nova Friburgo (RJ):** A Última Xícara (c1) → O Livro Raro (r3) → O Último Ato (c2) → A Orquídea Cortada (t2) → O Tempo de Bastos (e2).
- **Piracicaba (SP):** A Receita Roubada (r4) → A Última Vitrine (c5) → A Mala na Estação (t3) → O Número Novo (c7) → O Último Número (e3).
- **Belo Horizonte (MG):** A Falsificação na Galeria (c6) → O Perfil Falso (r5) → A Noite do Blackout (t4) → O Celular Encontrado (c8) → A Voz da Madrugada (e4).
- **Santos (SP):** A Última Travessia (c4) → Carga Desviada (r6) → O Quiosque em Chamas (t5) → A Sala Trancada (c9) → **A Noite do Farol Branco (e5)**.
O `PLANO_CASOS.md` lista A Sala Trancada antes de O Quiosque em Chamas, mas o jogo (`js/47-trilha.js` e `casos/pontes.js`) usa a ordem acima: **vale o jogo**. Mensagens de ida e volta: `casos/pontes.js`. `PENDENTES.md` lista o que falta.

## O Farol Branco na história
O túnel do contrabando do Farol é a rota de saída das peças dos outros casos. O Capitão Otacílio Vasques achou a porta e o **caderno de pagamentos** da Boreal ("R.V." = Regina Vaz). A revelação começa com `revAbrir()` (`js/54-revelacao.js`, `casos/revelacao.js`).

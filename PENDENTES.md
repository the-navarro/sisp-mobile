# SISP Mobile: pendências e combinados

Arquivo de acompanhamento. Atualizado a cada mudança combinada.

## Pendente

### Para remover quando a Laryssa terminar de testar
- [ ] **Botão provisório "Ouvir de novo a ligação da Regina"** (fim das cidades). Código: `trFinReplay` e o botão em `chHTML`, em `js/47-trilha.js`.
- [ ] **Todas as cidades e casos estão liberados só para teste.** Em `trNodes` (`js/47-trilha.js`), `n.open=true` precisa voltar a liberar por progresso real. Só mudar quando ela pedir.
- [x] Painel de diagnóstico `?diag=1` removido a pedido da Laryssa. O jogo ainda registra os últimos erros no aparelho (`sisp_errlog`), sem mostrar nada na tela.

### Para a publicação do jogo
- [ ] **Botão "Avançar a espera do laudo" com anúncio.** Hoje o laudo sai por tempo (12 s por ação de cada prova, de 24 a 48 s) ou ao fazer ações no caso. A contagem regressiva já aparece no card da perícia.

### Conteúdo novo (depois dos testes)
Regra: cada cidade tem 5 casos, menos Tiradentes, que tem 6. Hoje: Tiradentes 6, Nova Friburgo 5, Piracicaba 4, Belo Horizonte 3, Santos 1. Faltam 7 casos.
- [x] **Piracicaba (+1):** O Número Novo (caso comum, golpe do Pix), com áudios e imagens. Piracicaba está completa.
- [x] **Belo Horizonte (+2):** O Celular Encontrado: imagens e vozes aplicadas em 30/11.
- [x] O Perfil Falso (caso rápido de BH), com as imagens definitivas.
- [x] **Santos (+4), completa com A Noite do Farol Branco (premium e5, integrado em 7/12):**  Carga Desviada (rápido) montado em 30/11, com capa, miniatura e cartão definitivos. O Quiosque em Chamas (linha do tempo) montado em 30/11, com capa, provas e vídeo definitivos. A Sala Trancada (comum, c9) montada em 1/12 com tudo provisório: capa, intro, cenários desenhados no código, recado de voz em silêncio (`assets/voz/c9_recado.mp3` é um arquivo mudo) e ligações em voz genérica. Quando chegarem os arquivos do briefing, trocar capa, intro, cenários (já cobertos pelo `<image>` em `casos/caso9-arte.js`), `c9_van`, as 6 ligações e o recado (adicionar `VOZ.c9_*` em `casos/voz.js`). A Noite do Farol Branco montada (ver abaixo o que ainda falta nela).
- [x] Antes dos casos: a prova "celular apreendido" (js/51-celular.js, casos/celulares.js). Primeiro aparelho: o celular do Heitor em A Falsificação na Galeria.
- [x] Pontes entre os casos (js/52-pontes.js, casos/pontes.js) e Dossiê dos Vazamentos (js/53-dossie.js, casos/dossie.js). História completa em HISTORIA_BOREAL.md.
- [ ] Cada caso novo ganha a sua ponte em casos/pontes.js (e a ponte do caso anterior passa a apresentar o caso novo). O último caso de cada cidade não tem ponte. Se o caso novo tiver vazamento da Boreal, entra também em casos/dossie.js.
- [x] Revelação da Regina (js/54-revelacao.js, casos/revelacao.js): ligação da Corregedora Leonor Bittencourt, caderno de pagamentos, acusação no Dossiê com os palpites "Desconfio", ligação final da Regina e encerramento.
- [x] A Noite do Farol Branco chama revAbrir() ao pegar o caderno no túnel; o botão provisório "▶ Teste" saiu do Dossiê.
- [ ] **Farol Branco, o que falta ouvir/ver/trocar:** vídeos b0 a b5 sem som (como e1 a e3); intro (`e5_intro`) e trilha feitas por código, provisórias; ícones da Prisão (`e5_op_*`), fundo do túnel e as duas fotos do celular desenhados por código; texto gravado de Belo Horizonte (`fim_bh`) ainda diz que os casos de Santos "chegam em breve" (só regravando); a ponte do Dr. José depois da Sala Trancada ainda diz "O último caso de Santos chega em breve" (a CEO decidiu não criar ponte para o Farol); painel "Fios do álibi" só existe em O Tempo de Bastos; guia de ajuda usa 240 s como e1 a e4.
- [x] Ligações da revelação gravadas e no jogo (30/11): Leonor e Regina, versões Delegado e Delegada. Falta só ouvir se a voz da Regina bate com a das ligações de fim de cidade.
- [x] Dois Cássios em Piracicaba: o fiscal de A Mala na Estação virou Cláudio Matos (o alarme mostra só "C. Matos").

### Revisão de coerência (ver REVISAO.md)
- [x] Gravação das gotas em A Voz da Madrugada regravada sem o nome "Lia" (30/11). Falta só ouvir as batidinhas de anel no celular.
- [x] Ligações regravadas com o texto novo (30/11): Clara em A Última Xícara, Dona Iracema em A Falsificação na Galeria e Seu Dalmo em O Tempo de Bastos.
- [ ] Íris (A Voz da Madrugada) ainda só tem motivo: dar a ela um rastro pede uma gravação nova.

### Melhorias técnicas (propostas em 29/11)
- [x] Publicação empacota scripts e estilos em 1 arquivo de cada (`tools/build.mjs`, roda no deploy). A abertura caiu de ~6,0 s para ~3,8 s em 3G lento.
- [x] Vídeo de abertura do tutorial só começa a baixar 5 s depois de o jogo abrir.
- [x] Teste automático dos casos (`tools/teste-casos.js`), rodando em todo pull request (`.github/workflows/teste-casos.yml`). Falha se houver erro de código, pergunta ou prova impossível de alcançar, ou ligação de suspeito que ainda não entrou no caso.
- [x] Cada parte da tela é montada isolada: se uma janela falhar, o resto aparece e o erro fica registrado. Progresso salvo inválido é consertado ao abrir o caso.
- [x] Backup do progresso na nuvem com código (Ajustes > Backup do progresso; `js/50-backup.js`, regras em `database.rules.json`). Testado no modo local; falta conferir no Firebase de verdade.
- [x] Laudo mais rápido (até 10 s) quando não há mais nada para coletar nem perguntar.
- [x] Jogar sem internet: `sw.js` guarda a página, o código e as imagens/áudios já usados; atualizações continuam aparecendo na hora.
- [ ] (Adiado) Carregar os dados de cada caso só ao abri-lo. Medido em 29/11: os 4 casos do Arquivo Reservado somam ~80 KB comprimidos, cerca de 0,4 s em 3G lento e quase nada em 4G ou com o jogo já guardado no aparelho. O ganho não compensa o risco de mexer em como esses casos são montados.
- [ ] Registro anônimo de onde os jogadores travam (com aviso de privacidade).
- [x] Revisão de coerência da Corrida e da Dupla Online (corrigidos dois pontos em O Colar do Hotel Mirante).

### Se a Laryssa encontrar mais problemas
- [ ] Tela preta / "Continuar" volta ao mapa: **resolvido** (ligação espontânea de suspeito que ainda não chegou). O painel `?diag=1` foi removido; os erros continuam registrados no aparelho (`sisp_errlog`).
- [ ] A Laryssa joga todos os casos de ponta a ponta e relata o que encontrar.

## Regras e combinados
- Personagens sempre diferentes dos de outros casos: nome, idade, cabelo, roupa e cor de fundo do retrato, para não confundir.
- Nada de imagem realista: o SISP é ilustrado. Fotos dentro do jogo (galerias, porta-retratos) são desenhadas no código.
- Cenários sempre novos em cada caso; provas com desenho próprio na maioria e pelo menos três provas interativas (vídeo, livro, digitais/DNA, detalhe escondido), além do celular apreendido. Ver PLANO_CASOS.md.
- **Fluxo de trabalho:** implementar, testar no navegador (Playwright), enviar para a branch `ccr-0b61aa4e-vagv85`, mostrar e perguntar. Só abrir PR e fazer squash merge quando ela disser para aplicar. Depois de cada merge: `git fetch origin main && git reset --hard origin/main && git push --force-with-lease`.
- **Deploy:** só sai quando entra na `main` (Firebase). Imagens e vídeos ficam em cache por 7 dias, então arquivos trocados precisam de `?v=N`.
- **Nomes de casos:** sempre citar o nome do caso, nunca o id.
- **Datas:** não considerar o ano real (2026) nas histórias.
- **Aprendiz:** só de 18 a 24 anos. (Rafael Quintela, de O Tempo de Bastos, tem 22.)
- **Textos e pistas:** nada deve citar uma prova, fala ou detalhe que o jogador ainda não tenha. Laudos e dicas valem em qualquer ordem de coleta.
- **Álibi:** só muda de status depois do interrogatório e com prova de horário ou de local. Fora isso, fica pendente.
- **Perguntas novas aos suspeitos:** só aparecem depois de o jogador ler o laudo que as libera.
- **Parceiro:** achados baseados no que o jogador já tem, nunca palpites sobre o culpado.

- Papel de parede do celular: o desenho fica abaixo dos ícones (a partir de y = 340 em 780). Conferido em 1/12 nos 14 casos; corrigidos os de A Última Vitrine, O Número Novo, O Celular Encontrado, A Sala Trancada e do Arquivo Reservado 4.
- Capas e cenários: briefing `BRIEFING_CAPAS_NOIR_E_CENARIOS.md` enviado em 1/12 (9 capas noir e 13 cenários). Ao receber, escrever as capas com `tools/capa.py` e reposicionar as provas nos cenários.

- **Antes de entregar qualquer caso:** seguir `CHECKLIST_CASO.md` (teste dos casos, `tools/checar-caso.js` e olhar as imagens que ele salva).
- Vídeos de reconstrução (b2 a b5) de O Número Novo, O Celular Encontrado e A Sala Trancada: pedido de refazer enviado em 1/12 (`BRIEFING_VIDEOS_AJUSTES.md`). Os atuais ficam até chegarem os novos.

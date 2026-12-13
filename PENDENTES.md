# SISP Mobile: pendências e combinados

Arquivo de acompanhamento. Atualizado em 13/12. Só o que ainda falta.

## Pendente

### Para remover quando a Laryssa terminar de testar
- [ ] **`TESTE=true` em `js/03-estado.js`:** mantido por escolha da Lary. Só mudar quando ela pedir.

### Conteúdo e arte
- [ ] **PIN obrigatório na q_f3 do c8 (O Celular Encontrado):** a galeria passa a exigir a senha. Mexe no motor (js/08, js/19, js/05 e js/11), porque a checagem de prova analisada está em vários pontos.
- [ ] **Arte da Casa da Tia Rô** (cena ilustrada de O Número Novo).
- [ ] **Retratos do e1 (O Silêncio de Santa Clara) parecidos:** os retratos atuais ainda não batem com os personagens.
- [ ] **Cenário do c7 (O Número Novo) em código:** desenhar no código, como os demais cenários.
- [ ] **Regravar ligações e imagem dos Reservados:**
  - e1 (O Silêncio de Santa Clara): `r_t` e `r_b`, e a imagem `e1_diario_1.png`.
  - e3 (O Último Número): `r_r` e `r_z`.
  - e4 (A Voz da Madrugada): `r_c`.
- [ ] **Conferir no e4 (A Voz da Madrugada):** os retratos do Tadeu e da Cléo, e o capítulo das 23h45.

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
- **Antes de entregar qualquer caso:** seguir `CHECKLIST_CASO.md` (teste dos casos, `tools/checar-caso.js` e olhar as imagens que ele salva).

## Itens ainda abertos (restaurados)
- [ ] **Botão provisório "Ouvir de novo a ligação da Regina"** (fim das cidades). Código: `trFinReplay` e o botão em `chHTML`, em `js/47-trilha.js`.
- [ ] **Todas as cidades e casos estão liberados só para teste.** Em `trNodes` (`js/47-trilha.js`), `n.open=true` precisa voltar a liberar por progresso real. Só mudar quando ela pedir.
- [ ] **Botão "Avançar a espera do laudo" com anúncio.** Hoje o laudo sai por tempo (12 s por ação de cada prova, de 24 a 48 s) ou ao fazer ações no caso. A contagem regressiva já aparece no card da perícia.
- [ ] **Farol Branco, o que falta ouvir/ver/trocar:** vídeos b0 a b5 sem som (como e1 a e3); intro (`e5_intro`) e trilha feitas por código, provisórias; ícones da Prisão (`e5_op_*`), fundo do túnel e as duas fotos do celular desenhados por código; texto gravado de Belo Horizonte (`fim_bh`) ainda diz que os casos de Santos "chegam em breve" (só regravando); a ponte do Dr. José depois da Sala Trancada ainda diz "O último caso de Santos chega em breve" (a CEO decidiu não criar ponte para o Farol); painel "Fios do álibi" só existe em O Tempo de Bastos; guia de ajuda usa 240 s como e1 a e4.
- [ ] Íris (A Voz da Madrugada) ainda só tem motivo: dar a ela um rastro pede uma gravação nova.
- [ ] (Adiado) Carregar os dados de cada caso só ao abri-lo. Medido em 29/11: os 4 casos do Arquivo Reservado somam ~80 KB comprimidos, cerca de 0,4 s em 3G lento e quase nada em 4G ou com o jogo já guardado no aparelho. O ganho não compensa o risco de mexer em como esses casos são montados.
- [ ] Registro anônimo de onde os jogadores travam (com aviso de privacidade).
- [ ] Tela preta / "Continuar" volta ao mapa: **resolvido** (ligação espontânea de suspeito que ainda não chegou). O painel `?diag=1` foi removido; os erros continuam registrados no aparelho (`sisp_errlog`).
- [ ] A Laryssa joga todos os casos de ponta a ponta e relata o que encontrar.
- Vídeos de reconstrução (b2 a b5) de O Número Novo, O Celular Encontrado e A Sala Trancada: pedido de refazer enviado em 1/12 (`BRIEFING_VIDEOS_AJUSTES.md`). Os atuais ficam até chegarem os novos.

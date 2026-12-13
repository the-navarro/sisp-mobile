# Vídeos do Farol Branco (e5), b0 a b5: relatório de refação

Pedido da Lary. Arquivos: `assets/v/e5_b0..b5.mp4` e `.jpg` (cópias em `escritorio/casos/caso_02/videos/`), folha de conferência em `escritorio/casos/caso_02/videos/conferencia_b0_b5.png`, motor em `escritorio/casos/caso_02/videos/motor/`.

## O que mudou
- Pessoas com anatomia: cabeça de cerca de 1/7 do corpo, ombros, cintura, quadril, cotovelo e joelho com proporção de adulto. Braços e pernas por cinemática inversa, então a mão e o pé chegam ao alvo sem esticar o membro.
- Rostos vêm do jogo: busto da Dora, Graça, Lauro, Gastão, Irene e Bernardo renderizados pelo próprio `render_retratos.js` (nunca redesenhados). O Capitão aparece só em silhueta, sem rosto.
- Provas vêm do jogo: rádio, porta, luvas, caixa de comando e registro da chave renderizados de `evsvg` (fundo transparente), com círculo laranja `#eaa73c`, 3 px.
- Som: trilha AAC mono 44,1 kHz, 64 kbps, com o mesmo fade do vídeo.
- Mesma duração que antes: b0 9 s, b1 8,2 s, b2 a b4 7 s, b5 9 s. 450 x 800, 24 fps, H.264 yuv420p, faststart. Os MP4 têm de 114 a 192 KB (limite de 500 KB).

## Cada vídeo
- **b0, fila (9 s):** seis busto na sala da lanterna, com feixes de luz girando, linhas de altura na parede e plaquinhas numeradas. A câmera anda pela fila e chega à Dora (3ª), que ganha foco e contorno dourado; os outros escurecem.
- **b1, prisão (8,2 s):** close da Dora com duas gotas de suor, lampejo, polaroid com "Inquérito nº 05", nome e cargo, carimbo PRESO sobre a camisa.
- **b2, 22h14 (7 s):** o Capitão em silhueta com o rádio do farol; o rádio em círculo laranja.
- **b3, 22h30 (7 s):** túnel com água baixa, medidor da maré (linha tracejada no limite de 0,30 m, água em 0,20 m), Capitão caído em silhueta, Dora com a chave inglesa, porta do túnel em círculo.
- **b4, 22h45 a 23h31 (7 s):** Dora de luvas laranja puxa o cabo do guincho na escada de serviço; luvas em círculo.
- **b5, 00h00 e 00h25 (9 s):** casa de máquinas. Dora em cores, com o busto do jogo, aperta DESLIGA; a sala escurece de 2,6 s a 5,9 s; a luz volta à mão; o círculo passa do painel ao registro da chave.

## Checagens feitas
- Folha de todos os retratos e provas; zoom em cabeça, pescoço, mãos e eixo do corpo das figuras de b2, b3 e b5; miniatura de cada vídeo (conferência).
- Quadro final de cada vídeo: a parte de baixo (y > 533) fica escura e livre, onde a legenda entra. A legenda real não foi vista no aplicativo.
- `ffprobe`: 450 x 800, 24 fps, duração igual à do briefing, AAC mono com a mesma duração do vídeo.
- Som por `volumedetect`: média de -25 a -33 dB, pico em -6 dB. Espectro: b0, b1, b2, b3 e b5 concentrados abaixo de 3 kHz; b4 tem seus passos e o cabo entre 1 e 3 kHz, em nível baixo.
- `node tools/teste-casos.js http://localhost:8790`: 0 falhas.
- `js/16-cutscenes.js`: só as seis entradas `e5_b0..b5` foram de `?v=2` para `?v=3`.

## Limites que eu não consigo verificar
- Não ouvi o som. Só medi níveis e espectro. A Lary precisa ouvir os seis vídeos, principalmente o zumbido de b5 e a estática de b2.
- Não vi o jogo rodando: a legenda real por cima do vídeo não foi testada no aplicativo.
- As silhuetas são figuras de contorno e forma chapada. As mãos são formas simples, sem dedos. Em tela cheia dá para ver que a mão de b3 e b5 é uma forma simples.
- As cenas de b2 a b4 usam poucos elementos (sala, túnel, escada) e pouca textura. Um cenário mais rico exige mais tempo.

## Achados fora do escopo (não mexi)
- Teste de texto: `A Noite do Farol Branco` tem 2 avisos: a cronologia "20:00 A lanterna acesa" não tem hora na fonte (`c:diario`), e o laudo de "Compartimento sob a base da lanterna" cita "Porta do túnel", que só aparece em local posterior.
- Git: os commits `e6f3f63`, `9cd8b55` e `97317e8` no branch da sessão foram feitos por outro processo (não por mim, que não rodei commit). Incluem arquivos parciais do motor e o andamento. Não desfiz nada. Cabe à sessão principal decidir.

## CONSULTA Lary
- A fila: a ordem é Graça, Lauro, Dora (3ª), Irene, Gastão, Bernardo. Está certa, ou prefere outra ordem?
- Provas em destaque: b3 porta do túnel, b4 luvas, b5 caixa de comando e depois o registro da chave. A escolha conta a história como você quer?
- b5 aparece em cores (Dora com o rosto do retrato), e b2 a b4 em silhueta. Você quer essa diferença?
- A polaroid diz "Inquérito nº 05", sem o ano (o jogo usa "Arquivo Reservado nº 05/2026"). Está bem assim?

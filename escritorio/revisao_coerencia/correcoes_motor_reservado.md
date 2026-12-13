# Correções: motor do Reservado, transversais e e5 (achados linhas 301–409)

Teste: `node tools/teste-casos.js http://localhost:8776` com 0 falhas (12 avisos antigos de cronologia).

## Corrigido
- Guia só após 4 min e nunca no Caderno: js/41-reservado.js:77. Agora 130 s no máximo (vale para e1–e4 sem tocar nos arquivos deles) e vale em qualquer aba. casos/reservado-e5.js:40 passou a 130000.
- Cartão "até 60 min": js/41-reservado.js:17, agora "60 a 90 min · dá para pausar".
- Guia premium desatualizado: escritorio/referencias/12_premium__guia.md:3 (cinco casos, Nova Friburgo), regra da rodada completa e do TS, guia de 130 s em qualquer aba.
- e3 sustos ignoravam "Reduzir movimento": js/46-susto.js:9 agora também lê a opção do jogo (classe `rm`), além do sistema.
- e4 transcrição travada até o áudio: js/44-audio.js (espClipUi) e js/49-gravacao-prova.js (gravação da prova). A transcrição aparece sempre. As marcas de som continuam exigindo ouvir (aviso na tela).
- e5 álibi de Gastão (buraco de 35 min): assinaturas 22h25, 22h45, 23h05 e 23h20 no laudo, na dedução e no ROTEIRO_NOITE_DO_FAROL_BRANCO.md.
- e5 selo da cópia da chave: laudo do cofre diz que o selo está intacto (casos/reservado-e5.js e roteiro).
- e5 contradição do cofre presa a q_g4: agora q_g3.
- e5 slide "Sábado, 00h12": "Noite de sábado para domingo, 00h12".
- e5 "Gastão Amaral": agora "Dr. Gastão Amaral" em `n` do suspeito.
- e5 frase de Dora (q_d5): "O dinheiro do caderno paga a minha casa…" (sem voz gravada nessa fala).
- e5 cronologia de Graça e de Gastão ordenada por hora.
- Caderno da revelação sem r6 e c9: casos/revelacao.js (duas linhas novas, R$ 27.000 e R$ 28.000).
- Dossiê, colunas do Farol: casos/dossie.js:39 (rótulos "Ligação do Capitão / Aviso à Boreal / Polícia chega", última hora "Dom 0h30") e js/53-dossie.js:78 (linha() aceita `lb`).
- Pontes: casos/pontes.js:18 ("na véspera da busca, no fim da tarde") e :34 ("desistiu na quinta à noite").

## Já ok no código atual
- Data da festa e5: papel, chapelaria e PIN já dizem 12/09 e 1209.
- "Amanhã" no desfecho do e5: já corrigido.
- Revelação sem saída com poucas provas: js/54-revelacao.js:36 (`nec()` ajusta o número de anexos).
- Revelação sem volta ao fechar o jogo: js/54-revelacao.js:38–42 (`revPend`, `revRetomar`) e botão em js/53-dossie.js:128.
- Mensagens da Corregedoria fora de ordem: js/53-dossie.js:144 recupera nf, pir e bh ao concluir Tiradentes.
- Caderno sem data: js/54-revelacao.js mostra "aviso: …" em cada linha.
- Vazamentos e2 e c0 com horários iguais: já diferentes (Qua 16h10 / Seg 16h10).
- Modo dupla dos reservados (só sozinho) e assets: o próprio relatório diz que não há o que corrigir.
- Motor: "Delegada" e "Álibi de Noêmia": sem erro novo.

## Precisa da Lary (nada alterado)
1. Rodada exigir todas as deduções, inclusive de pista falsa (js/08-progresso-guia.js:12-13): aceitar metade é mudança de dificuldade.
2. Laudos em fila, um de cada vez (js/31-cientista.js): deixar 2 andarem juntos é mecânica nova.
3. Marcas de som do e4 exigem ter ouvido o clipe. Quem não ouve (surdez, sem fone) fica travado nas marcas. Decidir uma alternativa.
4. e5 videobrinde: nem laudo nem legenda dizem que a silhueta é Dora (casos/reservado-e5.js, RES.videobrinde; legenda em reservado-e5-arte.js:107). Falta conferir o MP4 e decidir se o laudo cita o macacão. DÚVIDA: o que o vídeo mostra de fato?
5. Caderno: "Extra: detalhe da alavanca, para a curadora" (casos/revelacao.js, linha do e2) e a recusa do José (`errado.jose`). Em e2 quem soltou a alavanca foi Noêmia, não a curadora. DÚVIDA: para quem foi o extra?
6. "Sr. Ícaro" (pontes.js:95 e casos/linha-tempo.js) e Comandante Ícaro Duarte: renomear exige tocar na linha do tempo (outro agente).
7. Anexos da acusação decorativos (js/54-revelacao.js): exigir um vazamento específico é mecânica nova.
8. n.open=true (js/47-trilha.js:28), texto da trilha:86 e áudio de BH: decisão de produto já listada em PENDENTES.
9. HISTORIA_BOREAL.md e PENDENTES.md desatualizados, e se a ponte do Farol (pontes.js:123) fica. Não mexi.

## Fora do meu escopo (arquivos de outros agentes)
Achados do e4 (casos/reservado-e4*.js), e1–e3 (`parado:240000` nos arquivos deles já é limitado pelo motor a 130 s), rápidos (js/26), linha do tempo e corrida.

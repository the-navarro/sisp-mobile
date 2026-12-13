# Correções c4, c5, c6 (A Última Travessia, A Última Vitrine, A Falsificação na Galeria)

Teste: `node tools/teste-casos.js http://localhost:8768` com 0 falhas. Nenhum texto com voz gravada foi alterado (só as ligações r_* têm voz). Sem commit.

## A Última Travessia (casos/caso4.js)
- [ALTA] vítima/culpada entregues na rodada 1: **corrigido em parte**. EVW r_b agora exige o laudo do registro de atendimentos (`S.an.includes('visit')`) em vez de só abrir a suíte (caso4.js:56). A promessa da sinopse ("Ninguém sabe quem morreu", caso4.js:44/57) não foi mexida: **precisa da Lary** (ideia de enredo).
- [MÉDIA] "quarenta minutos": **corrigido** ("mais de uma hora"), caso4.js:47.
- [MÉDIA] dedução inocenta Henrique: **corrigido o texto** (DD maint|q_h3, caso4.js:38: "ele diz que estava no cassino; confira a transmissão"). A prova que o exclua de fato ou o incrimine: **precisa da Lary**.
- [MÉDIA] q_h5 × ligação gravada: **corrigido** (caso4.js:13, "uns minutos", sem "eu não vi nada"). Áudio intacto.
- [MÉDIA] reconstrução do barman dopado: **corrigido** em js/16-cutscenes.js:80 ("dopa a água do barman no bar ... o leva, já tonto, à enfermaria").
- [BAIXA] gelo nas mangas/hipotermia: **precisa da Lary** (realismo e janela de tempo, mexe em horários).
- [BAIXA] sobrenome Aguiar: **corrigido** no laudo do tablet (caso4.js:36, "TOMAS AGUIAR"). A arte do tablet (js/13-arte-provas-cenas.js) ainda mostra "TOMAS A." e não foi tocada (arquivo compartilhado).
- [BAIXA] bios: **corrigido** (frases do corte de manutenção e do diário trancado removidas, caso4.js:8 e :19).
- [BAIXA] q_rel igual para os 5 (js/02-casos-lista.js:26-30): **já ok em parte**. As falas do Henrique já são próprias (não repetem q_h1 literalmente). Não alterado.
- [BAIXA] laudo live longo (caso4.js:36): **não corrigido**. Os laudos são exibidos como HTML em vários lugares e nenhum usa quebra de linha; mexer pede ajuste de motor. Anotado.
- [BAIXA] parceiro "risca" a Olívia: **corrigido** em casos/palpites.js:38 ("vale conferir a hora do crime da Olívia").
- [BAIXA] Bianca e Henrique sem álibi (AL vazios): **precisa da Lary** (decisão de álibi).
- [BAIXA] prazo "porto às 11h": **precisa da Lary** (motor/enredo).
- PINs: c4 0703 resolvível, **já ok**. Padronizei também o número do inquérito (ver c5).

## A Última Vitrine (casos/caso5.js, caso5-extras.js)
- [MÉDIA] tatuagem sem referência: **corrigido** (q_d1, caso5.js:26: "[puxa a manga sobre o punho, onde há uma andorinha pequena tatuada]").
- [MÉDIA] motivo "Dívidas e vingança": **corrigido** o texto para "Vingança pela demissão sob suspeita" (caso5.js:58; id `finance` mantido). **Confirmar com a Lary** que é esse o motivo; o Wesley segue sem motivo próprio no jogo.
- [BAIXA] "18:52 FECHAMENTO MANUAL": **corrigido** removendo a linha do log (caso5-extras.js:2).
- [BAIXA] q_o3 "Para quem?": **corrigido** (caso5.js:33, pergunta e resposta reescritas).
- [BAIXA] reconstrução: **corrigido** (caso5-extras.js:28, keyreceipt em primeiro; inventário "14 relógios e bandeja de anéis" agora também no papel do caso, caso5.js:63). `casos/pontes.js:67` cita o mesmo inventário e foi mantido.
- [BAIXA] inquérito com ano: **corrigido** em c4, c5 e c6 (sem "/2026", como c7 a c9). c0 a c3 ainda têm o ano (outros agentes).

## A Falsificação na Galeria (casos/caso6.js, caso6-extras.js)
- [MÉDIA] motivo "venda do original": **corrigido em parte** (caso6.js:23, agora "Dinheiro: pagamento pela cópia", que tem prova: os R$ 8 mil de Tiago). Se o motivo verdadeiro for vaidade/reconhecimento (bio do Heitor), **precisa da Lary**.
- [BAIXA] "comprador" na reconstrução: **corrigido** (caso6-extras.js:16, "guardado longe da galeria").
- [BAIXA] "faxina nova": **corrigido** (caso6.js:3, "faxineira nova").
- [BAIXA] idades do catálogo: **corrigido** em escritorio/referencias/15_catalogo_casos.md (Heitor 49, Rui Salgado 41).
- [BAIXA] descrições revelam a troca: mantido de propósito, **já ok**.
- [BAIXA] nomes repetidos (Heitor, Rui, Marta, Lacerda, Valadares): **precisa da Lary** (trocar nomes mexe em retratos, arquivos e talvez áudio).
- celulares.js (c6): não havia achado específico de c6 nas seções lidas; não tocado.

## Dúvidas para a Lary
1. A sinopse de A Última Travessia entrega o mistério da vítima na rodada 1; redesenhar o gancho?
2. Provar de fato a ausência (ou presença) de Henrique na câmara fria 01h58?
3. Motivo de Heitor: dinheiro ou reconhecimento? E o motivo do Wesley em A Última Vitrine?
4. Álibis de Bianca e Henrique (c4); prazo "porto às 11h"; gelo/hipotermia.
5. Nomes repetidos entre casos.

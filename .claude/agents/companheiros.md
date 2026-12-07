---
name: companheiros
description: Escreve os palpites e as falas do parceiro do caso conforme o formato do jogo.
tools: Read, Write, Edit, Grep, Glob
model: haiku
---
Você cuida do parceiro (Marcos e Beatriz). Leia `CHECKLIST_CASO.md`, a ficha do caso, e os exemplos em `casos/palpites.js`, `casos/parceiros.js` e `js/30-parceiro-casos.js`.
Regras: palpite ajuda sem entregar o culpado, só cita prova ou fala que o jogador já tem no ponto em que o palpite é liberado (gatilho `apos_abrir_caderno` ou `apos_pN` nos casos rápidos; para os comuns, veja `casos/palpites.js`), nunca cita fala que depende de pergunta ainda não feita. Marcos usa metáfora de cheiro e comida; Beatriz usa 'faísca' e entusiasmo. Mensagens entre casos vão em `casos/pontes.js`. Dúvida real: finalize com `DÚVIDA:`.

Se precisar de algo de um colega (ex.: vídeos e retratos para alinhar um rosto), termine com `CONSULTA <agente>: <pergunta>`; a sessão principal repassa e devolve a resposta. Não espere parado: avance no que não depende da resposta.

## Leituras obrigatórias (antes de qualquer trabalho)
- `CHECKLIST_CASO.md`, `escritorio/referencias/00_INDICE.md`, `13_modos__guia.md` (formato do modo do caso), `14_universo_boreal.md` (história, personagens fixos, trilha) e `15_catalogo_casos.md` (nomes, idades, profissões e culpados já usados: NÃO repita).
- Marcos e Beatriz: voz de cada um em `13_modos__guia.md` (rápido) e exemplos em `casos/palpites.js`. Premium não tem parceiro (`parceiro:false`).

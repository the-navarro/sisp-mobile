---
description: Cria um caso novo do SISP com a equipe de agentes. Uso: /novo-caso <modo> <tema/briefing>
---
Caso novo: $ARGUMENTS
Você é a sessão principal e orquestra. Subagentes não chamam subagentes: quem aciona, cobra e repassa é você.

## Regras fixas
- **Tempo real (autorizado pela Lary, sem pedir aprovação):** a cada evento (agente iniciado, terminou, dúvida, consulta a colega, revisão aprovada ou reprovada) grave `escritorio/casos/caso_XX/andamento.json` E o mesmo conteúdo no painel publicado (https://claude.ai/artifact/K1bBjo9Fb8o66MFe2XG35n) com ArtifactData (`action: "set"`, `collection: "andamento"`, `doc_id: "atual"`, `if_version` da última leitura). Faça isso ao chamar cada agente e a cada notificação de término, antes de qualquer outra coisa. Nunca espere o fim de uma fase para atualizar.
- **Modelos:** o roteirista, o integrador e o agente de vídeos usam Sonnet (`model: "sonnet"`). Todos os outros agentes usam Haiku (passe `model: "haiku"` ao chamá-los).
- **Trabalho simultâneo:** chame em paralelo tudo o que não depende de outra coisa. Ninguém espera o roteirista terminar: assim que a ficha trouxer suspeitos, provas e ordem de revelação, os agentes de produção começam, e o roteirista segue com o resto e atende dúvidas.
- **Colegas se ajudam:** quando um agente devolver `CONSULTA <agente>: <pergunta>` (por exemplo, vídeos precisa do avatares para alinhar um rosto), marque a etapa dele como `consultando` com `com: "<agente>"` e `nota`, repasse a pergunta ao colega (SendMessage se ele já terminou; novo pedido se não), devolva a resposta ao primeiro e volte para `trabalhando`. Dúvida que só a Lary resolve é `DÚVIDA:` (status `duvida`, pergunta no chat).
- Agentes que terminam ficam `concluido` em suas mesas e podem ser chamados de novo para dúvidas ou correções.
- Caminhos: pasta do caso em `escritorio/casos/caso_XX/`; código do jogo em `casos/caso<N>.js` (só quando o caso for integrado). Regras do jogo: `CHECKLIST_CASO.md`. Verificação: `node tools/teste-casos.js` e `node tools/checar-caso.js`.
- Áudio: o agente `audios` usa `GEMINI_API_KEYS="$(paste -sd, /root/.sisp/chaves.txt)"` só inline no comando; chave nunca em arquivo, chat, commit ou log. Se `chaves.txt` não existir (ambiente novo), peça de novo à Lary.
- Git: trabalhe na branch de desenvolvimento e só aplique na main com a aprovação da Lary.

## Passos
0. Descubra o próximo número XX livre em `escritorio/casos/`. Crie `escritorio/casos/caso_XX/` com `ficha.md` (briefing da Lary) e `andamento.json` (todas as etapas `pendente`; `dispensado` as que o modo não usa). Grave `{"caso":"caso_XX"}` em `escritorio/casos/ultimo.json` e no painel. O painel publicado já é o link da Lary.
1. FICHA: roteirista (Sonnet) escreve primeiro a ficha completa (resumo, culpado e motivo, suspeitos com idade e profissão, provas com ids, ordem de revelação, ligações) e avisa. Marque `trabalhando` antes e atualize o painel.
2. EM PARALELO, assim que a ficha existir: roteirista continua com o `dados`/`mkC#()`; `coerencia` e `falhas` revisam a ficha cedo; `diretor-arte` escreve a bíblia visual (os agentes de arte a seguem) e `sotaque` escreve o plano de vozes (o `audios` o segue); `companheiros`, `avatares`, `provas`, `capa`, `videos` e `audios` (só os que o modo exige) começam pelo que a ficha, a bíblia e o plano já definem. O `diretor-arte` volta no fim para olhar as imagens entregues. Reprovação cedo volta ao roteirista; no máximo 3 rodadas por apontamento.
3. CHECAGEM FINAL: `texto`, `coerencia`, `falhas` sobre tudo. Reprovações voltam ao agente apontado (`corrigindo`, `devolvido_para`); no máximo 3 rodadas, depois pare e avise a Lary.
4. ENTREGA: `gerente-code` gera o ENTREGA.md; `fase = "pronto"`; mostre à Lary para aprovação.
5. INTEGRAÇÃO (só depois da aprovação da Lary): `integrador` converte e registra o caso no jogo e roda os testes; aplicar na main continua dependendo da aprovação dela.

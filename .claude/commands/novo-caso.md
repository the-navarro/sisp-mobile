---
description: Cria um caso novo do SISP com a equipe de agentes. Uso: /novo-caso <modo> <tema/briefing>
---
Caso novo: $ARGUMENTS
Você é a sessão principal e orquestra. Passos:
0. Descubra o próximo número XX livre em `escritorio/casos/`. Crie `escritorio/casos/caso_XX/` com `ficha.md` (briefing da Lary) e `andamento.json` (todas as etapas `pendente`, `dispensado` se o modo não usa). Grave `{"caso":"caso_XX"}` em `casos/ultimo.json`. Peça à Lary para abrir o painel (`cd escritorio && python3 -m http.server 8000`, depois `http://localhost:8000/painel/`).
1. DEMANDA: o Gerente Code distribui. Marque `roteirista` como `trabalhando` e chame o agente roteirista.
2. CHECAGEM CEDO: após o roteiro, chame `coerencia` e `falhas` (em paralelo). Se reprovarem, volte ao roteirista (status `corrigindo`) e repita, no máximo 3 rodadas.
3. PRODUÇÃO: em paralelo, companheiros, avatares, provas, capa, videos, audios (só os que o modo exige).
4. CHECAGEM FINAL: texto, coerencia, falhas. Se reprovarem, devolva ao agente apontado (`corrigindo`, preencha `devolvido_para`) e reverifique. Máximo 3 rodadas; depois pare e avise a Lary.
5. ENTREGA: chame `gerente-code`, depois `fase = "pronto"` no andamento e mostre a Lary o ENTREGA.md para aprovação final.
Dúvidas: se um agente devolver `DÚVIDA:`, marque o status `duvida` com o campo `pergunta`, faça a pergunta a Lary NO CHAT, espere a resposta, repasse ao agente e volte para `trabalhando`.
Andamento: grave `andamento.json` ANTES de chamar um agente (`trabalhando`) e DEPOIS (`concluido`, com `nota` curta e `arquivos`).

Observações do SISP:
- O código do jogo fica em `casos/caso<N>.js` (fora de `escritorio/`); a ficha e o andamento ficam em `escritorio/casos/caso_XX/`.
- Regras do jogo: `CHECKLIST_CASO.md`. Verificação: `node tools/teste-casos.js` e `node tools/checar-caso.js`.
- Áudio: o agente `audios` precisa de `GEMINI_API_KEY`. Se faltar, peça a chave pelo formulário seguro (`request_credential`), nunca no chat.
- Trabalhe na branch de desenvolvimento e só aplique na main depois que a Lary aprovar.
- Painel ao vivo: além de gravar `andamento.json`, grave o MESMO conteúdo no banco do painel publicado (https://claude.ai/artifact/K1bBjo9Fb8o66MFe2XG35n) com a ferramenta ArtifactData: `action: "set"`, `collection: "andamento"`, `doc_id: "atual"`, `data` = o JSON do andamento (use `if_version` com a versão lida). A Lary acompanha por esse link.

# SISP: jogo de detetive (HTML, CSS e JS puros)

- Regras do projeto e da Lary: `CHECKLIST_CASO.md` (obrigatório antes de entregar qualquer caso). Índice do código: `escritorio/referencias/00_INDICE.md`.
- Criar caso novo com a equipe de agentes: `/novo-caso <modo> <briefing>`. Os agentes ficam em `.claude/agents/`; ficha e andamento de cada caso em `escritorio/casos/caso_XX/`; painel em `escritorio/painel/` (`cd escritorio && python3 -m http.server 8000`, abrir `/painel/`).
- Subagentes não chamam subagentes: a sessão principal orquestra. Dúvidas dos agentes vão à Lary no chat; nunca decida sozinho um ponto de enredo.
- Antes e depois de cada etapa, atualize `escritorio/casos/caso_XX/andamento.json` (formato em `escritorio/INSTRUCOES_CODE.md`).
- Nunca escreva chave de API (por exemplo `GEMINI_API_KEY`) em arquivo, chat, commit ou log. Chaves entram só por variável de ambiente, cadastradas pelo formulário seguro do ambiente.
- Git: desenvolva na branch de trabalho, mostre à Lary e só aplique na main com a aprovação dela. Nunca crie PR sem pedido.

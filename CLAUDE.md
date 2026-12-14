# SISP: jogo de detetive (HTML, CSS e JS puros)

- Regras do projeto e da Lary: `CHECKLIST_CASO.md` (obrigatório antes de entregar qualquer caso). Índice do código: `escritorio/referencias/00_INDICE.md`.
- Criar caso novo com a equipe de agentes: `/novo-caso <modo> <briefing>`. Os agentes ficam em `.claude/agents/`; ficha e andamento de cada caso em `escritorio/casos/caso_XX/`; painel em `escritorio/painel/` (`cd escritorio && python3 -m http.server 8000`, abrir `/painel/`).
- Subagentes não chamam subagentes: a sessão principal orquestra. Dúvidas dos agentes vão à Lary no chat; nunca decida sozinho um ponto de enredo.
- Antes e depois de cada etapa, atualize `escritorio/casos/caso_XX/andamento.json` (formato em `escritorio/INSTRUCOES_CODE.md`).
- Nunca escreva chave de API (por exemplo `GEMINI_API_KEY`) em arquivo, chat, commit ou log. Chaves entram só por variável de ambiente, cadastradas pelo formulário seguro do ambiente.
- Git: desenvolva na branch de trabalho, mostre à Lary e só aplique na main com a aprovação dela. Nunca crie PR sem pedido.
- Painel ao vivo (Artifact): https://claude.ai/artifact/K1bBjo9Fb8o66MFe2XG35n. O andamento é gravado também em `andamento/atual` no banco do painel (ArtifactData). O arquivo do painel está em `escritorio/painel/index.html`; a versão publicada lê do banco em vez de `andamento.json`.
- Chaves do Google (áudio): ficam fora do repositório, em `/root/.sisp/chaves.txt` (uma por linha), e são passadas ao `gerar_audio.py` pela variável `GEMINI_API_KEYS`. Se o arquivo sumir (ambiente novo), peça de novo à Lary. Nunca imprima nem comite as chaves.
- **Regra de tempo real (autorizada pela Lary):** sempre que algo acontecer em um caso (agente chamado, terminou, dúvida, consulta a colega, reprovação), atualize o painel na hora, sem esperar o fim de uma fase e sem pedir aprovação. Detalhes em `.claude/commands/novo-caso.md`.
- Modelos dos agentes: roteirista, integrador e vídeos em Sonnet, todos os outros em Haiku (vídeos passou a Sonnet em dez/2026, a pedido da Lary, porque a arte dos vídeos exige iteração e julgamento visual).

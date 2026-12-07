# Escritório de agentes do SISP: instruções para o Code
> **Adaptação ao repositório do SISP:** esta pasta está em `escritorio/` (painel, casos/ficha/andamento, referências, scripts) e os agentes em `.claude/agents/`, o comando em `.claude/commands/novo-caso.md` e as regras em `CLAUDE.md`, na raiz. Os agentes foram reescritos para o fluxo real do jogo (casos em `casos/caso<N>.js`, retratos em `PDX`, arte em código). Painel: `cd escritorio && python3 -m http.server 8000` e abrir `http://localhost:8000/painel/`. Os guias de áudio e de imagens/vídeos estão em `escritorio/referencias/` (10 e 11). Chaves de API nunca vão em arquivo.


Objetivo: uma equipe de agentes especializados produz cada caso do SISP sem a Lary ter que chamá-los um a um, e o painel mostra quem está com cada tarefa.

## 1. Estrutura (já incluída neste zip)
- `.claude/agents/`: 13 agentes + gerente-code: os 10 originais mais `sotaque` (Criação), `diretor-arte` (Gerência) e `integrador` (Auditoria)
- `.claude/commands/novo-caso.md`: o comando `/novo-caso <modo> <briefing>`
- `CLAUDE.md`: regras gerais
- `painel/index.html`: escritório animado (SVG puro, sem bibliotecas)
- `casos/`: um diretório por caso (`ficha.md`, `andamento.json`, arquivos) + `casos/ultimo.json`
- `referencias/`: cópia dos documentos do projeto (00_INDICE e guias/exemplos 01 a 09)

## 2. Departamentos e agentes (ids usados no painel)
| Mesa | Agente (id) | Papel |
|---|---|---|
| Criação | roteirista, companheiros, avatares | história/dados.js, palpites, avatares |
| Produção | provas, capa, videos, audios | provas e cenários, capa+cartão+faixa, vídeos, áudios |
| Auditoria | texto, coerencia, falhas | revisores somente-leitura (Read, Grep, Glob) |
| Gerência | gerente-code + Diretora Lary | reúne os arquivos e entrega; Lary aprova |

Falhas mantém `mapa_de_pistas.md` (provas ou ligações que entram antes da hora, spoilers).

## 3. Passo obrigatório: guia de áudio
Não existe guia de áudio nos documentos do projeto. Antes de usar o agente `audios`: leia o código do jogo, escreva `referencias/10_audio__guia.md` (formatos, ids, onde cada áudio toca). Se faltar informação, pergunte à Lary no chat.

## 4. Fluxo do `/novo-caso`
1. Cria o caso, a ficha (memória compartilhada) e o andamento.
2. Gerente Code distribui a demanda (aparece como pacote amarelo no painel).
3. Roteirista escreve. 4. Checagem cedo (coerencia + falhas) antes da produção cara.
5. Produção em paralelo. 6. Checagem final (texto, coerencia, falhas), até 3 rodadas.
7. Gerente Code reúne tudo em `ENTREGA.md` e entrega à Diretora Lary para aprovação.
Subagentes não chamam subagentes; a sessão principal orquestra.

## 5. Dúvidas
O agente devolve `DÚVIDA: ...`; a sessão principal marca `duvida` no andamento (o agente vai ao tapete "Dúvidas" no painel), pergunta à Lary no chat do Code, repassa a resposta e volta para `trabalhando`.

## 6. `andamento.json`
```json
{"caso":"caso_07","fase":"producao","atualizado":"14:32",
 "etapas":[{"id":"roteirista","status":"concluido","nota":"...","arquivos":["casos/caso_07/dados.js"],"rodada":1}]}
```
Status: pendente, trabalhando, concluido, corrigindo, duvida, reprovado, dispensado. Campos opcionais: `pergunta`, `devolvido_para`. Fases: roteiro, checagem_cedo, producao, checagem_final, pronto. A sessão principal grava antes e depois de cada etapa.

## 7. Painel
Rode na raiz do projeto: `python -m http.server 8000` e abra `http://localhost:8000/painel/`. Lê `casos/ultimo.json` e atualiza a cada 3 s. `?caso=caso_07` escolhe um caso; `?demo=1` mostra a demonstração. Demandas são pacotes amarelos; linhas de circulação ciano. Agentes concluídos vão ao refeitório ou ao banheiro, entrando pelas portas. Clique num agente para ver nota, arquivos e dúvida.

## 8. Teste
1. Abra o painel com `?demo=1`. 2. Rode `/novo-caso` com um briefing simples e confira o painel. 3. Provoque uma dúvida e uma reprovação para ver o fluxo.

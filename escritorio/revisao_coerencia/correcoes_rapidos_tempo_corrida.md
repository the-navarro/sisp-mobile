# Correções: casos rápidos, linha do tempo e corrida

Teste: `node tools/teste-casos.js http://localhost:8777` => 0 falhas (12 avisos antigos, não ligados a estes casos).

## Motor dos rápidos (js/26-rapidos.js)
- Selo FALA REGISTRADA entrega o culpado: já ok. O selo só aparece depois da contradição confirmada (js/26-rapidos.js:38, `RQ.ct`).
- Passo 2 sem decisão (contradição sempre do culpado): precisa da Lary (muda o desenho dos casos).
- Aparência nunca em texto: corrigido. A aba Suspeitos mostra "Aparência: ..." (js/26-rapidos.js:38).
- Parceiro desligado e conquistas g4–g6: precisa da Lary (religar ou retirar a promessa). PTP sem r5/r6 (js/29-parceiro.js:10): não mexi; só importa se religar.
- "Perguntas feitas: X de 6": corrigido, conta pelo caso (js/26-rapidos.js:59).
- Dicas 2 em r1–r3: precisa da Lary (texto novo de dica é ponto de enredo/dificuldade).
- Contradição aceita uma prova só: corrigido. `contradicao.prova` pode ser lista (js/26-rapidos.js:30). Usado em O Relógio da Praça (`["p3","p1"]`, rapidos.js:249) e A Receita Roubada (`["p4","p5"]`).

## Casos rápidos (casos/rapidos.js)
- O Bolo Desaparecido: "meia hora antes" trocado por "pouco antes" (:10), Rogério diz "avental azul" (:43), `disponivel` padronizado para `apos_helio_q2` (:100). Selo e aparência: ver acima.
- O Relógio da Praça: imagem da nota já refeita e coerente (assets/provas/r2_p4_nota_da_antiguidade.png: "Venda... feita por Ribeiro Obras"); já ok. Marlene agora cita a caminhonete no antiquário (:201), então a nota tem origem. Livro de chaves aceito (ver acima). Dica 1 trocada por "entre 17h50 e 19h10" (:258). Marlene sem álibi com prova: precisa da Lary (decisão de enredo).
- O Livro Raro: 1ª pergunta da Berta libera p1 (aviso e ponto vermelho). Prova com nome do professor (credencial nº 7): precisa da Lary (muda a dedução).
- A Receita Roubada: Seu Duarte "entreguei às 15h10... conferi com calma" (fecha com 15h21); câmera aceita; dica 3 "quase todo o horário".
- O Perfil Falso: ilustração do Wi-Fi trocou "BR-tab" por "RS-tab" (js/26a-rapidos-arte.js:56), para não parecer da Bruna. Palpite do parceiro (desligado): não mexi.
- Carga Desviada: já ok. O texto atual do Severino diz que o despachante passa o PIN por telefone. Akemi sem prova de álibi: precisa da Lary.

## Linha do tempo (casos/linha-tempo.js)
- Imagens que diziam a ordem (t1–t3): já ok. Conferi t1_f1, t2_f5 e r2_p4; foram refeitas (commit "imagens de provas refeitas") e batem com o texto. Não conferi as demais uma a uma.
- O Sumiço do Rolo: Nélio agora "vê o Otávio voltar correndo para a cabine"; final fala da pasta de couro, não do casaco.
- A Orquídea Cortada, passo 2 só com 2 depoimentos: precisa da Lary (depoimento novo é ponto de enredo).

## Corrida (js/38-vs.js, casos/corrida.js)
- Erro não custa: já ok. Vence quem tem menor tempo com penalidade (js/38-vs.js:61, :74, :71 `+pen`).
- Voltar derruba a partida: já ok. rqExit pede confirmação durante a corrida (js/26-rapidos.js:22).
- Bilhetes falsos: corrigido. Removidos "a vítima devia dinheiro" e "Ignore o primeiro suspeito" (js/38-vs.js:18).
- `disponivel` decorativo em v1–v3: não mexi (funciona via `libera_prova`); só r1 foi padronizado.
- Precisam da Lary (mudam pontuação ou regras): dicas grátis na corrida (somar tempo), barra de golpes por perguntas, desempate pelo relógio dos celulares, isqueiro do chefe (7 toques), Embaralhar separando as falas registradas, final genérico dos três casos da corrida (corrida.js:631, texto de enredo).

## Repetição de nomes
- Precisa da Lary (renomear Caio Dantas, Davi Cunha, Rogério Tavares etc. mexe em retratos, ids e possível áudio).

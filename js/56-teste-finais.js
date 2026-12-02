/* PROVISÓRIO: botões nas configurações para assistir ao final (reconhecimento, prisão e reconstrução)
   dos casos comuns recentes sem precisar jogar o caso. Remover quando os vídeos estiverem aprovados. */
window.fimTesteP=()=>`<div class=pan><h3>🎬 Ver finais (teste)</h3><div class=mut style="font-size:12px;margin-bottom:8px">Assiste à sequência final sem jogar o caso. Provisório.</div>${['c7','c8','c9'].map(id=>{const c=CASES.find(x=>x.id===id);return c?`<div class=row style="gap:10px"><div style="flex:1"><b>${c.n}</b></div><button class=chip onclick="fimTeste('${id}')">▶ Assistir</button></div>`:''}).join('')}</div>`;
window.fimTeste=id=>{
  SET=0;MENU=0;ONS=null;
  startCase(id,1);
  S.seen=4;S.cd1=1;S.lv=2;S.tab='phone';IFX=0;S.won=1;
  V={w:1,t:'MANDADO EXPEDIDO',m:(C.win||'')+' (teste de vídeo)'};
  CUT={k:'end',n:0};
  render();setTimeout(cutTimer,80);
};

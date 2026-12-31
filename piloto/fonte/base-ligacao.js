/* ligações do caso: a pessoa liga, pede para falar pessoalmente e a conversa abre sozinha.
   Cada item de CASO4.ligacoes: {de, cap, req:[...], marca, pergunta, expr, fala, ir}. */
setInterval(()=>{if(!S||S.fase!=='jogo'||!vista||!['locais','lugar','conversa','pessoas','provas'].includes(vista.n)||document.querySelector('.modal,.cine'))return;
 const g=(K.ligacoes||[]).find(g=>S.cap===g.cap&&pode(g.req)&&!has(g.marca)&&!has('q_'+g.de+'_'+g.pergunta));if(!g)return;
 const x=K.pessoas[g.de];Som.fx('fone');
 modal(`<div style="display:flex;justify-content:center">${rosto({...x.fig,expr:g.expr},120,120)}</div><h2 style="text-align:center">${x.n}</h2><p style="text-align:center;color:#a9b3b5" id="lgt">Ligando para a delegacia…</p><button class="bt p" id="at">Atender</button>`,d=>$('#at',d).onclick=()=>{
  Som.fala('lig/'+g.de);$('#lgt',d).textContent='“'+g.fala+'”';
  const b=$('#at',d);b.textContent=g.ir;b.onclick=()=>{Som.cala();marca(g.marca);fechaModal();abre('conversa',g.de);setTimeout(()=>{const q=document.querySelector(`[data-q="q/${g.pergunta}"]`);q&&q.click()},500)}},{semFechar:1})},900);

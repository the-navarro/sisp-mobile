/* a Marta liga, pede para falar e conta pessoalmente */
setInterval(()=>{if(!S||S.fase!=='jogo'||S.cap!==2||!has('z_registro')||has('t_marta')||has('q_marta_lembrou')||!vista||!['locais','lugar','conversa','pessoas','provas'].includes(vista.n)||document.querySelector('.modal,.cine'))return;
 Som.fx('fone');const f=K.pessoas.marta.fig;
 modal(`<div style="display:flex;justify-content:center">${rosto(f,120,120)}</div><h2 style="text-align:center">Marta Veiga</h2><p style="text-align:center;color:#a9b3b5" id="lgt">Ligando para a delegacia…</p><button class="bt p" id="at">Atender</button>`,d=>$('#at',d).onclick=()=>{
  Som.fala('lig/marta');$('#lgt',d).textContent=FEM()?'“Delegada, é a Marta, do clube de xadrez. Lembrei de uma coisa, uai. Preciso falar com a senhora, mas por telefone não, sô.”':'“Delegado, é a Marta, do clube de xadrez. Lembrei de uma coisa, uai. Preciso falar com o senhor, mas por telefone não, sô.”';
  const b=$('#at',d);b.textContent='Ir falar com a Marta';b.onclick=()=>{Som.cala();marca('t_marta');fechaModal();abre('conversa','marta');setTimeout(()=>{const q=document.querySelector('[data-q="q/lembrou"]');q&&q.click()},500)}},{semFechar:1})},900);

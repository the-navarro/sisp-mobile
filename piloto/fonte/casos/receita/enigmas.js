Object.assign(PZ,{
/* cópia torta: girar e arrastar até a mancha da cópia cobrir a do caderno */
copia:{z:'copia',tit:'A folha amassada',sub:'Compare com o caderno',ev:'copia',
 html(){return `<div class="corpo"><p class="aviso">Gire a folha e arraste até a mancha dela cobrir a mancha do caderno.</p><svg id="cp" viewBox="0 0 340 380" style="display:block;width:100%;max-height:52vh;touch-action:none;border-radius:12px">${madeira(340,380)}${G(170,196,1,sombra(0,150,150,14)+R(-132,-160,264,320,'#8f1f2b',K3(3))+R(-122,-152,244,304,'#efe4cb',K3(2))+pagina())}<g id="cpf" style="cursor:grab">${folhaCopia()}</g></svg><div style="display:flex;gap:10px;margin-top:12px"><button class="bt s" id="ge" style="margin:0">↺ Girar</button><button class="bt s" id="gd" style="margin:0">Girar ↻</button></div></div>`},
 on(e){if(this.x==null){this.x=214;this.y=258;this.r=-45}const s=$('#cp',e),f=$('#cpf',e),pinta=()=>f.setAttribute('transform',`translate(${this.x} ${this.y}) rotate(${this.r})`);
  const confere=()=>{if(this.r===0&&Math.hypot(this.x-170,this.y-196)<13){this.x=170;this.y=196;pinta();Som.fx('certo');setTimeout(()=>marca('z_copia'),650)}};
  let a=null;const pt=v=>{const m=s.getScreenCTM();return[(v.clientX-m.e)/m.a,(v.clientY-m.f)/m.d]};
  s.onpointerdown=v=>{try{s.setPointerCapture(v.pointerId)}catch{}const[x,y]=pt(v);a=[x-this.x,y-this.y]};
  s.onpointermove=v=>{if(!a)return;const[x,y]=pt(v);this.x=Math.max(60,Math.min(280,x-a[0]));this.y=Math.max(70,Math.min(310,y-a[1]));pinta()};
  s.onpointerup=s.onpointercancel=()=>{if(a){a=null;confere()}};
  const g=d=>()=>{Som.fx('papel');this.r=(this.r+d+540)%360-180;if(this.r===-180)this.r=180;pinta();confere()};$('#ge',e).onclick=g(-15);$('#gd',e).onclick=g(15);pinta()}},
/* câmera: procurar na gravação a ida e a volta */
camera:{z:'camera',tit:'A câmera da rua',sub:'Ache a ida e a volta',ev:'camera',t:915,
 hora(t){return `${t/60|0}h${String(t%60|0).padStart(2,'0')}`},
 /* em minutos: quem está na rua e onde */
 quem(t){return t>=920.6&&t<=922?['ida',(t-920.6)/1.4]:t>=930.6&&t<=932?['volta',1-(t-930.6)/1.4]:null},
 html(){return `<div class="corpo"><p class="aviso">Arraste a barra do tempo. Marque quando a pessoa <b>vai</b> e quando ela <b>volta</b>.</p><svg id="cv" viewBox="0 0 390 300" style="display:block;width:100%;border-radius:12px;border:2px solid #3a474c"></svg><input id="ct" type="range" min="915" max="940" step="0.1" value="${this.t}" aria-label="Hora da gravação" style="width:100%;height:44px;accent-color:#3fd0c0;margin:6px 0 0"><div style="display:flex;justify-content:space-between;color:#a9b3b5;font-size:14px"><span>15h15</span><b id="ch2" style="color:#f3e6ca;font-size:17px"></b><span>15h40</span></div><div id="cr" style="margin:12px 0"></div><button class="bt p" id="cm">Marcar este momento</button></div>`},
 on(e){const v=$('#cv',e),i=$('#ct',e);
  const pinta=()=>{const q=this.quem(this.t);v.innerHTML=rua(this.t,q);$('#ch2',e).textContent=this.hora(this.t)};
  const marcas=()=>{$('#cr',e).innerHTML=[['ida','A ida'],['volta','A volta']].map(([k,t])=>`<div class="linha"><span>${t}</span><b style="color:${p('cam/'+k)?'#3fd0c0':'#a9b3b5'}">${p('cam/'+k)||'Falta marcar'}</b></div>`).join('')};
  i.oninput=()=>{this.t=+i.value;pinta()};
  $('#cm',e).onclick=()=>{const q=this.quem(this.t);if(!q)return erroPz('A rua está vazia nesta hora.');Som.fx('certo');poe('cam/'+q[0],q[0]==='ida'?'15h21':'15h31');marcas();if(p('cam/ida')&&p('cam/volta'))setTimeout(()=>marca('z_camera'),500)};
  pinta();marcas()}}
});

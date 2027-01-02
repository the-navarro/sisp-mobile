/* ---------- gente que anda de verdade (vídeos de câmera) ----------
   Boneco articulado, de lado, com os pés em (x,y) e uns 230 de altura em k=1.
   f: fase do passo (soma o tempo); o: {dir:1|-1, parado, alto, saco, luva, roupa, calca, mao:[x,y] (mão da frente, nas medidas do boneco), nuA:(0 a 1, antebraço de fora), marca:desenho no antebraço, soltaLuva} */
const membro=(pts,w,cor)=>{const d='M'+pts.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L'),j='stroke-linejoin="round" stroke-linecap="round"';return L(d,INK,w+5,j)+L(d,cor,w,j)};
const polar=(p,a,r)=>[p[0]+Math.sin(a)*r,p[1]+Math.cos(a)*r];
/* cotovelo entre o ombro e a mão */
const dobraB=(o,m,a,b)=>{const dx=m[0]-o[0],dy=m[1]-o[1],d=Math.min(a+b-.5,Math.hypot(dx,dy)),t=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-t*t)),u=[dx/d,dy/d];return[o[0]+u[0]*t-u[1]*h,o[1]+u[1]*t+u[0]*h]};
const maoB=(p,a,cor,aberta)=>`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${(-a*57.3).toFixed(1)})">`+(aberta?P('M-7 -3C-9 6 -8 12 -6 16L-7 25C-6 28 -2 28 -2 25L-1 18L1 27C2 30 6 29 5 26L5 17L9 24C11 26 14 24 12 21L8 10C9 4 9 0 7 -3Z',cor,K3(2)):P('M-7 -3C-10 8 -8 16 0 17C8 17 10 8 7 -3Z',cor,K3(2)))+'</g>';
const corre=(x,y,k,f,o={})=>{const d=o.dir||1,T=o.roupa||'#2b303a',T2='#1f232b',J=o.calca||'#262a33',J2='#1b1e25',LV=o.luva||'#3a3f49';
 const perna=g=>{const a=o.parado?g:.66*Math.sin(g),b=o.parado?.06:.22+1.15*Math.max(0,Math.cos(g)),j=polar([0,0],a,56),p=polar(j,a-b,54);return{j,p,t:a-b}};
 const p1=perna(o.parado?.16:f),p2=perna(o.parado?-.2:f+Math.PI),q=[0,-Math.max(p1.p[1],p2.p[1])-7],ao=p=>[p[0]+q[0],p[1]+q[1]];
 const inc=o.parado?.06:.26,omb=[q[0]+Math.sin(inc)*74,q[1]-Math.cos(inc)*74],cab=[omb[0]+7,omb[1]-31];
 const pe=(r,c)=>{const p=ao(r.p);return`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${(-Math.max(-1.1,Math.min(.2,r.t))*40).toFixed(0)})">`+P('M-8 -5H7C16 -2 24 2 24 7H-9Z',c,K3(2.2))+'</g>'};
 const perH=(r,c,s)=>membro([q,ao(r.j),ao(r.p)],20,c)+pe(r,s);
 const braco=(g,c,lv)=>{const a=-.85*Math.sin(g),e=polar(omb,a,38),m=polar(e,a+1.25,34);return membro([omb,e,m],15,c)+maoB(m,a+1.25,lv)};
 let fr='';
 if(o.mao){const m=o.mao,e=dobraB(omb,m,40,38),u=Math.atan2(m[0]-e[0],m[1]-e[1]),n=o.nuA||0,mg=[e[0]+(m[0]-e[0])*(1-n*.84),e[1]+(m[1]-e[1])*(1-n*.84)];
  fr=(n>.05?membro([mg,m],14,PELE[13])+L(`M${(mg[0]+Math.cos(u)*-5).toFixed(1)} ${(mg[1]+Math.sin(u)*5).toFixed(1)}L${(m[0]+Math.cos(u)*-5).toFixed(1)} ${(m[1]+Math.sin(u)*5).toFixed(1)}`,'#000',3.5,'opacity=".16"'):'')+membro([omb,e,mg],16,T)+(n>.05?`<g transform="translate(${mg[0].toFixed(1)} ${mg[1].toFixed(1)}) rotate(${(-u*57.3).toFixed(1)})">`+R(-10.5,-5,21,9,'#3a404c',K3(2.2)+' rx="3"')+L('M-5 -4v7M0 -4v7M5 -4v7','#262b34',1.2)+'</g>'+(o.marca&&n>.55?G(e[0]+(m[0]-e[0])*.69,e[1]+(m[1]-e[1])*.69,.3,o.marca,-u*57.3+90):''):'')+maoB(m,u,n>.05?PELE[13]:LV,n>.05)}
 const par=o.parado,a2=o.puxa?(()=>{const m=o.puxa,e=dobraB(omb,m,40,38);return membro([omb,e,m],15,T2)+maoB(m,Math.atan2(m[0]-e[0],m[1]-e[1]),LV)})():par?membro([omb,[omb[0]-10,omb[1]+38],[omb[0]-2,omb[1]+70]],15,T2)+maoB([omb[0]-2,omb[1]+70],0,LV):braco(f,T2,o.luva2||LV);
 return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(d*k).toFixed(3)} ${k.toFixed(3)})">`+`<ellipse cx="4" cy="2" rx="40" ry="6" fill="#000" opacity=".4"/>`
  +a2+perH(p2,J2,'#14161a')+perH(p1,J,'#1b1d22')
  +P(`M${q[0]-17} ${q[1]+8}C${q[0]-20} ${q[1]-22} ${omb[0]-26} ${omb[1]+24} ${omb[0]-19} ${omb[1]-6}C${omb[0]-12} ${omb[1]-15} ${omb[0]+10} ${omb[1]-14} ${omb[0]+17} ${omb[1]+2}C${omb[0]+22} ${omb[1]+28} ${q[0]+20} ${q[1]-20} ${q[0]+17} ${q[1]+8}Z`,T,K3(2.6))+P(`M${q[0]-17} ${q[1]+8}C${q[0]-20} ${q[1]-22} ${omb[0]-26} ${omb[1]+24} ${omb[0]-19} ${omb[1]-6}L${omb[0]-6} ${omb[1]-4}C${omb[0]-10} ${omb[1]+30} ${q[0]-6} ${q[1]-20} ${q[0]-5} ${q[1]+8}Z`,'#000','opacity=".22"')
  +P(`M${q[0]+1} ${q[1]-4}L${q[0]+5} ${q[1]-26}H${q[0]+18}L${q[0]+16} ${q[1]-4}Z`,'#232832',K3(1.3))+L(`M${omb[0]+9} ${omb[1]-4}v22M${omb[0]+14} ${omb[1]-2}v16`,'#b9b3a2',1.4)
  /* capuz caído e cabeça de touca */
  +P(`M${omb[0]-20} ${omb[1]-4}C${omb[0]-27} ${omb[1]-24} ${omb[0]-8} ${omb[1]-28} ${omb[0]+4} ${omb[1]-16}L${omb[0]+6} ${omb[1]-5}Z`,T2,K3(2))
  +G(cab[0],cab[1],1,P('M-17 2C-20 -24 -4 -28 4 -26C17 -25 21 -12 20 -2C22 2 21 5 19 7C18 15 12 21 6 23L8 30H-12L-11 20C-15 15 -17 9 -17 2Z','#20242b',K3(2.4))+P('M4 -9C10 -11 17 -11 20 -9V1C14 2 8 2 4 0C2 -3 2 -6 4 -9Z',PELE[13],K3(1.5))+C(14,-4,1.8,'#14100c')+L('M8 -8L17 -7','#14100c',1.8)+L('M-10 -18C-13 -12 -14 -6 -13 0M4 6C10 8 15 8 19 6','#3a404a',1.6),par?0:5)
  +(o.saco?G(omb[0]-20,omb[1]+16,1,P('M14 -20C4 -14 -4 -10 -8 -2C-34 0 -40 26 -34 44C-28 58 4 58 10 42C14 24 6 6 -2 0C6 -6 14 -10 20 -14Z','#6b5a44',K3(2.6))+L('M-8 -2L-2 0M-26 18C-22 26 -22 34 -26 42M-8 14C-4 24 -4 34 -8 44','#4a3d2e',2)):'')
  +(o.mao?fr:o.saco?(()=>{const m=[omb[0]+14,omb[1]-2+2*Math.sin(f*2)],e=dobraB(omb,m,38,30);return membro([omb,[omb[0]+16,omb[1]+30],m],15,T)+maoB(m,2.6,LV)})():braco(f+Math.PI,T,LV))+'</g>'};

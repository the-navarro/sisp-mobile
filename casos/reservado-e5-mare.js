/* Arquivo Reservado nº 05 (A Noite do Farol Branco): mecânica "A maré manda".
   1) Relógio da Maré: depois de coletar a tábua de marés, um relógio de latão mostra o farol, a água do túnel, a luz da lanterna e
      onde cada suspeito DIZ que estava. O jogador arrasta a hora e confere se cada fala cabe na maré.
   2) A Descida: no fim do caso, a descida ao túnel no domingo vira uma cena com relógio e a água subindo.
   Só age quando o caso aberto é o e5. Nenhum texto aqui revela algo que o jogador ainda não tem (veja CHECKLIST_CASO.md). */
(function(){
const e5=()=>typeof C!=='undefined'&&C&&C.id==='e5';
const p2=n=>String(n).padStart(2,'0');
const hhmm=h=>{let m=Math.round((((h%24)+24)%24)*60);m%=1440;return p2(Math.floor(m/60))+':'+p2(m%60)};
const fm=x=>String(x.toFixed(2)).replace('.',',');
const LV=[[18,1.10],[19,.85],[20,.58],[21,.35],[21.25,.30],[22,.22],[22.5,.20],[23,.22],[23.75,.30],[24,.35],[24.5,.46],[25,.58],[26,.85]];
const lvl=t=>{for(let i=0;i<LV.length-1;i++){if(t<=LV[i+1][0]){const u=(t-LV[i][0])/(LV[i+1][0]-LV[i][0]);return LV[i][1]+(LV[i+1][1]-LV[i][1])*u}}return LV[LV.length-1][1]};
const pass=h=>lvl(h)<=0.30+1e-6;
const lampOn=h=>!(h>=24.0008&&h<24.4195);
const COR={graca:'#e8a33d',dora:'#7F77DD',lauro:'#378ADD',bernardo:'#D4537E',irene:'#C8B6FF',gastao:'#85B7EB'};
const NOME={graca:'Graça',dora:'Dora',lauro:'Lauro',bernardo:'Bernardo',irene:'Irene',gastao:'Gastão'};

/* ---------- falas que dependem da maré (só aparecem depois de perguntadas) ---------- */
const CLAIMS=[
 {id:'q_d3',who:'dora',txt:'“Ninguém passava pelo túnel antes da meia-noite.”',kind:'closed',ct:['q_d3','tabua'],dica:'Procure uma hora, antes da meia-noite, em que a água esteja em 0,30 m ou menos.'},
 {id:'q_n3',who:'lauro',txt:'“O túnel só dá passagem com a água em 0,30 m ou menos, das 21h15 às 23h45.”',kind:'rule',dica:'Confira o relógio dentro e fora dessa janela.'},
 {id:'q_i2',who:'irene',txt:'“O túnel só passa com a maré baixa.”',kind:'rule',dica:'Confira uma hora de maré baixa e uma de maré alta.'},
 {id:'q_b2',who:'bernardo',txt:'“Eu fui. Da adega ouvi uma corrente e vi uma pessoa de luva laranja puxando um cesto coberto com uma lona. Eram 23h12.” (a câmera o perdeu das 23h01 às 23h27)',kind:'pass',from:23.0167,to:23.45,dica:'Ponha o ponteiro entre 23h01 e 23h27 e confira a água.'}
];
const avail=()=>CLAIMS.filter(c=>S.asked.includes(c.id));
const unlocked=()=>!!(e5()&&S&&S.inv&&S.inv.includes('tabua'));
const st=()=>{S.mare=S.mare||{h:22.5,v:{}};return S.mare};

/* ---------- fatos já descobertos (linha do tempo do caso) viram pinos no relógio ---------- */
const pinos=()=>{const o=[];try{(TL||[]).forEach(e=>{const m=/^(\d\d):(\d\d)$/.exec(e[0]||'');if(!m||!tlOn(e))return;let h=+m[1]+ +m[2]/60;if(h<6)h+=24;if(h<18||h>26)return;
 const t=(e[1]||'')+' '+(e[2]||''),w=/Gra[çc]a/.test(t)?'graca':/Dora/.test(t)?'dora':/Lauro/.test(t)?'lauro':/Bernardo/.test(t)?'bernardo':/Irene/.test(t)?'irene':/Gast[ãa]o/.test(t)?'gastao':'';
 o.push(w?{h,who:w,c:COR[w],t:e[1]}:{h,e:/luz|lanterna/i.test(t)?'⚡':/r[áa]dio/i.test(t)?'📻':/mar[ée]/i.test(t)?'🌊':'✖',c:/morte|Capit[ãa]o/i.test(t)?'#e0565b':'#97C459',t:e[1]})})}catch(x){}return o};

/* ---------- desenho: farol em corte (SVG 372 x 420) ---------- */
const sceneSvg=(h,lay)=>{const L=y=>75+25*(330-y)/234,R=y=>225-25*(330-y)/234;
 const w=Math.min(52,20*lvl(h)/0.30),ys=392-w,lamp=(lay.luz&&lampOn(h))?1:(lay.luz?0:.5);let o='';
 o+='<defs><linearGradient id=mrsk x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#040a14"/><stop offset=.7 stop-color="#12344a"/><stop offset=1 stop-color="#1d5666"/></linearGradient><linearGradient id=mrwt x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#2f97b6"/><stop offset=1 stop-color="#0a2e42"/></linearGradient><linearGradient id=mrbm x1=0 y1=0 x2=1 y2=0><stop offset=0 stop-color="#fff2b8" stop-opacity=".6"/><stop offset=1 stop-color="#fff2b8" stop-opacity="0"/></linearGradient><linearGradient id=mrsh x1=0 y1=0 x2=1 y2=0><stop offset=0 stop-color="#000" stop-opacity=".45"/><stop offset=.5 stop-color="#fff" stop-opacity=".06"/><stop offset=1 stop-color="#000" stop-opacity=".5"/></linearGradient><radialGradient id=mrgw><stop offset=0 stop-color="#ffe9a0" stop-opacity=".9"/><stop offset=1 stop-color="#ffe9a0" stop-opacity="0"/></radialGradient><pattern id=mrbk width=18 height=10 patternUnits=userSpaceOnUse><rect width=18 height=10 fill="#1a222e"/><path d="M0 .5H18M9 .5V5.5M0 5.5H18M0 5.5V10M18 5.5V10" stroke="#232d3c" stroke-width=1 fill=none /></pattern></defs>';
 o+='<rect width=372 height=420 fill="url(#mrsk)" />';
 for(let i=0;i<54;i++){const x=((Math.sin(i*12.9)*43758.5%1)+1)%1*372,y=((Math.sin(i*78.2)*12345.6%1)+1)%1*210;o+='<circle cx='+x.toFixed(0)+' cy='+y.toFixed(0)+' r='+(.5+(i%3)*.4)+' fill="#eaf3ff" opacity=".75" />'}
 o+='<circle cx=312 cy=52 r=46 fill="#f3efd8" opacity=".07" /><circle cx=312 cy=52 r=24 fill="#f3efd8" /><circle cx=304 cy=46 r=4.5 fill="#dcd6b8" /><circle cx=318 cy=60 r=3 fill="#dcd6b8" />';
 if(lay.mare){o+='<rect x=200 y='+ys+' width=172 height='+(420-ys)+' fill="url(#mrwt)" />';for(let k=0;k<5;k++)o+='<path d="M200 '+(ys+6+k*9)+' q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill=none stroke="#a8e6f4" stroke-opacity=".4" />';o+='<rect x=200 y='+(ys-2)+' width=172 height=3 fill="#d6f3fb" opacity=".8" />'}
 else o+='<rect x=200 y=392 width=172 height=28 fill="#0a2e42" />';
 o+='<polygon points="40,330 250,330 264,364 264,420 40,420" fill="#4a4236" /><polygon points="40,330 250,330 264,364 40,364" fill="#5d5344" />';
 for(let r=0;r<22;r++)o+='<rect x='+(44+(r*23)%210)+' y='+(334+((r*31)%80))+' width='+(14+r%3*8)+' height='+(7+r%2*3)+' rx=3 fill="'+(r%3?'#3a3329':'#6a5f4c')+'" opacity=".85" />';
 if(lay.mare)o+='<path d="M264 '+ys+' q-6 -9 -13 -2 q-10 -7 -16 0 q-8 -5 -15 2" fill=none stroke="#fff" stroke-width=3 opacity=".75" stroke-linecap=round />';
 o+='<rect x=0 y=330 width=44 height=90 fill="#2a2620" /><rect x=0 y=330 width=44 height=5 fill="#4a4236" />';
 o+='<rect x=96 y=338 width=110 height=54 fill="url(#mrbk)" stroke="#2a3340" stroke-width=2 /><text x=102 y=350 font-size=8 font-weight=800 fill="#8fa0b4">ADEGA</text>';
 [[112,356],[134,356],[156,356]].forEach(b=>{o+='<ellipse cx='+b[0]+' cy='+(b[1]+14)+' rx=9 ry=14 fill="#6a4a2a" stroke="#3a2a14" /><path d="M'+(b[0]-9)+' '+(b[1]+8)+' h18 M'+(b[0]-9)+' '+(b[1]+20)+' h18" stroke="#2a1d0c" stroke-width=1.5 />'});
 o+='<rect x=176 y=360 width=28 height=32 rx=14 fill="#0e161d" stroke="#7a6a3a" stroke-width=2 /><circle cx=198 cy=378 r=2 fill="#c9a25a" />';
 o+='<rect x=206 y=352 width=58 height=40 fill="#05090d" stroke="#3a4658" stroke-width=2 />';
 if(lay.mare)o+='<rect x=206 y='+(392-w)+' width=58 height='+w+' fill="#2a8aa8" opacity=".9" /><rect x=206 y='+(392-w)+' width=58 height=2 fill="#d6f3fb" opacity=".8" />';
 o+='<line x1=206 y1=372 x2=264 y2=372 stroke="#ffd98a" stroke-dasharray="5 4" /><text x=208 y=348 font-size=8 font-weight=700 fill="#cfd8e3">TÚNEL</text>';
 o+='<polygon points="'+[L(96)+12+',96',R(96)-12+',96',R(330)-12+',330',L(330)+12+',330'].join(' ')+'" fill="url(#mrbk)" />';
 o+='<rect x='+(L(330)+12)+' y=262 width='+(R(330)-L(330)-24)+' height=68 fill="#1d2735" opacity=".7" /><rect x=100 y=324 width=100 height=6 fill="#3a2e22" />';
 o+='<rect x=104 y=286 width=22 height=38 rx=11 fill="#ffd98a" opacity=".55" /><rect x=104 y=286 width=22 height=38 rx=11 fill="none" stroke="#6a5a3a" stroke-width=2 />';
 o+='<rect x=140 y=306 width=52 height=6 rx=2 fill="#7a5230" /><rect x=144 y=312 width=4 height=12 fill="#5a3a1c" /><rect x=186 y=312 width=4 height=12 fill="#5a3a1c" /><rect x=150 y=298 width=5 height=8 rx=2 fill="#bfe8f5" opacity=".8" /><rect x=162 y=298 width=5 height=8 rx=2 fill="#bfe8f5" opacity=".8" /><rect x=174 y=298 width=5 height=8 rx=2 fill="#bfe8f5" opacity=".8" />';
 o+='<text x=106 y=275 font-size=8 font-weight=800 fill="#8fa0b4">SALÃO</text>';
 o+='<text x=106 y=212 font-size=8 font-weight=800 fill="#8fa0b4">CASA DE MÁQUINAS</text><rect x=150 y=226 width=40 height=30 rx=4 fill="#3a4350" stroke="#59616e" stroke-width=2 /><rect x=156 y=232 width=14 height=8 fill="#0a121b" /><circle cx=182 cy=236 r=4 fill="#d8453f" opacity="'+(lampOn(h)?1:.35)+'" /><path d="M150 244 H122 V226 M190 244 H208" stroke="#59616e" stroke-width=3 fill=none /><circle cx=122 cy=226 r=5 fill="#2a3340" stroke="#59616e" />';
 o+='<text x=106 y=150 font-size=8 font-weight=800 fill="#8fa0b4">SALA DA LANTERNA</text><rect x=104 y=104 width=24 height=34 rx=12 fill="#ffe9a0" opacity="'+(.12+lamp*.35)+'" /><rect x=104 y=104 width=24 height=34 rx=12 fill=none stroke="#6a7a90" stroke-width=2 />';
 o+='<rect x=130 y=186 width=60 height=6 rx=2 fill="#6a4a2a" /><rect x=134 y=192 width=4 height=12 fill="#4a3018" /><rect x=182 y=192 width=4 height=12 fill="#4a3018" /><rect x=166 y=172 width=16 height=14 rx=2 fill="#2a3340" stroke="#59616e" /><path d="M170 172 l-2 -10" stroke="#8fa0b4" stroke-width=2 />';
 for(let s=0;s<12;s++){const yy=322-s*18,xx=s%2?120:150;o+='<rect x='+xx+' y='+yy+' width=34 height=4 rx=1.5 fill="#7b8aa0" stroke="#3a4658" stroke-width=.8 />'}
 [262,200,140].forEach(y=>{o+='<rect x='+(L(y)+10)+' y='+y+' width='+(R(y)-L(y)-20)+' height=5 fill="#2a3446" stroke="#3f4d63" />'});
 [[330,296,'#e8e2d4'],[296,262,'#b5483a'],[262,228,'#e8e2d4'],[228,194,'#b5483a'],[194,160,'#e8e2d4'],[160,126,'#b5483a'],[126,96,'#e8e2d4']].forEach(b=>{const y0=b[0],y1=b[1];o+='<polygon points="'+L(y0)+','+y0+' '+(L(y0)+12)+','+y0+' '+(L(y1)+12)+','+y1+' '+L(y1)+','+y1+'" fill="'+b[2]+'" /><polygon points="'+R(y0)+','+y0+' '+(R(y0)-12)+','+y0+' '+(R(y1)-12)+','+y1+' '+R(y1)+','+y1+'" fill="'+b[2]+'" />'});
 o+='<polygon points="'+L(330)+',330 '+(L(330)+12)+',330 '+(L(96)+12)+',96 '+L(96)+',96" fill="url(#mrsh)" /><polygon points="'+R(330)+',330 '+(R(330)-12)+',330 '+(R(96)-12)+',96 '+R(96)+',96" fill="url(#mrsh)" />';
 o+='<rect x='+(L(330)-8)+' y=322 width='+(R(330)-L(330)+16)+' height=10 rx=2 fill="#6a5f4c" stroke="#3a3329" />';
 o+='<rect x='+(L(140)-14)+' y=138 width='+(R(140)-L(140)+28)+' height=5 fill="#2a3340" stroke="#59616e" />';
 for(let g=0;g<14;g++){const gx=L(140)-12+g*((R(140)-L(140)+24)/13);o+='<rect x='+gx.toFixed(1)+' y=124 width=1.6 height=14 fill="#59667a" />'}
 o+='<rect x='+(L(140)-14)+' y=123 width='+(R(140)-L(140)+28)+' height=2.5 fill="#59667a" />';
 const lc=(L(100)+R(100))/2;
 o+='<rect x='+(L(100)+4)+' y=62 width='+(R(100)-L(100)-8)+' height=34 fill="#0a121b" stroke="#6a7a90" stroke-width=3 /><rect x='+(L(100)+8)+' y=66 width='+(R(100)-L(100)-16)+' height=26 fill="#ffe9a0" opacity="'+(.15+lamp*.8)+'" />';
 for(let m=1;m<4;m++)o+='<line x1='+(L(100)+4+m*((R(100)-L(100)-8)/4))+' y1=62 x2='+(L(100)+4+m*((R(100)-L(100)-8)/4))+' y2=96 stroke="#6a7a90" stroke-width=2 />';
 for(let q=0;q<4;q++)o+='<ellipse cx='+lc+' cy=79 rx='+(18-q*4)+' ry='+(11-q*2.4)+' fill=none stroke="#fff4c0" stroke-width=1.4 opacity="'+(.3+lamp*.7)+'" />';
 o+='<circle cx='+lc+' cy=79 r=4 fill="#fff4c0" opacity="'+(.3+lamp*.7)+'" />';
 o+='<polygon points="'+(L(100)-2)+',62 '+(R(100)+2)+',62 '+lc+',24" fill="#b5483a" stroke="#6a2a22" stroke-width=1.5 /><rect x='+(lc-1.5)+' y=10 width=3 height=16 fill="#59667a" /><circle cx='+lc+' cy=10 r=3.5 fill="#59667a" /><path d="M'+lc+' 8 l12 -3 l-3 6z" fill="#8fa0b4" />';
 if(lamp>.05)o+='<polygon points="'+lc+',79 -10,20 -10,150" fill="url(#mrbm)" opacity="'+lamp+'" /><circle cx='+lc+' cy=79 r=60 fill="url(#mrgw)" opacity="'+(lamp*.35)+'" />';
 return '<svg viewBox="0 0 372 420" width="100%" class=mrsvg role=img aria-label="Farol em corte, com a água do túnel">'+o+'</svg>'};

/* ---------- relógio de latão ---------- */
const pt=(a,r,cx,cy)=>{const q=(a-90)*Math.PI/180;return[cx+r*Math.cos(q),cy+r*Math.sin(q)]};
const arc=(cx,cy,r,a0,a1)=>{const p0=pt(a0,r,cx,cy),p1=pt(a1,r,cx,cy);return 'M'+p0[0].toFixed(1)+' '+p0[1].toFixed(1)+' A'+r+' '+r+' 0 '+((a1-a0)>180?1:0)+' 1 '+p1[0].toFixed(1)+' '+p1[1].toFixed(1)};
const ang=h=>-135+(h-18)/8*270;
const faceHtml=(who,s)=>{try{return av(who,s,0)}catch(e){return ''}};
const dialSvg=(h,pins)=>{const cx=186,cy=150;let o='<defs><radialGradient id=mrbr cx=.5 cy=.4 r=.8><stop offset=0 stop-color="#8a6a2e"/><stop offset=1 stop-color="#3a2a10"/></radialGradient><linearGradient id=mrgold x1=0 y1=0 x2=1 y2=1><stop offset=0 stop-color="#f6d98a"/><stop offset=1 stop-color="#a8742a"/></linearGradient></defs>';
 o+='<ellipse cx=186 cy=300 rx=150 ry=10 fill="#000" opacity=".4"/><circle cx=186 cy=150 r=146 fill="url(#mrbr)" stroke="#d9b06a" stroke-width=3 /><circle cx=186 cy=150 r=130 fill="#0c1520" stroke="#6a4f20" stroke-width=3 />';
 o+='<path d="'+arc(cx,cy,112,ang(18),ang(26))+'" stroke="#143648" stroke-width=26 fill=none /><path d="'+arc(cx,cy,112,ang(21.25),ang(23.75))+'" stroke="#2fa36b" stroke-width=26 fill=none opacity=".85" />';
 let d='';for(let k=0;k<=80;k++){const t=18+k/10,l=lvl(t),r=96-(1.1-l)*0+(-(l-.2)*14),p=pt(ang(t),r,cx,cy);d+=(k?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}
 o+='<path d="'+d+'" stroke="#9fe0f0" stroke-width=2 fill=none />';
 for(let t=18;t<=26;t+=.25){const a=ang(t),big=(t%1===0),p0=pt(a,big?125:128,cx,cy),p1=pt(a,132,cx,cy);o+='<line x1='+p0[0].toFixed(1)+' y1='+p0[1].toFixed(1)+' x2='+p1[0].toFixed(1)+' y2='+p1[1].toFixed(1)+' stroke="#e8c27a" stroke-width='+(big?2:1)+' />';
  if(big&&(t%2===0)){const q=pt(a,143,cx,cy);o+='<text x='+q[0].toFixed(1)+' y='+(q[1]+4).toFixed(1)+' text-anchor=middle font-size=11 fill="#f6d98a" font-weight=700>'+p2(t%24)+'h</text>'}}
 pins.forEach((p,i)=>{const a=ang(p.h)+((i%3)-1)*1.6,q=pt(a,112+((i%2)?5:-5),cx,cy),x=q[0].toFixed(1),y=q[1].toFixed(1);o+='<circle cx='+x+' cy='+y+' r=13 fill="'+p.c+'" />';
  if(p.who){let f='';try{f=av(p.who,24,0)}catch(e){}o+='<clipPath id=mrp'+i+'><circle cx='+x+' cy='+y+' r=10.5 /></clipPath>'+'<g clip-path="url(#mrp'+i+')">'+f.replace('viewBox="0 0 100 100"','viewBox="14 4 72 72"').replace('<svg ','<svg x="'+(q[0]-12).toFixed(1)+'" y="'+(q[1]-12).toFixed(1)+'" ')+'</g>'}
  else o+='<circle cx='+x+' cy='+y+' r=10.5 fill="#0c1520" /><text x='+x+' y='+(q[1]+4).toFixed(1)+' text-anchor=middle font-size=11>'+p.e+'</text>'});
 const a=ang(h),p1=pt(a,98,cx,cy),p2_=pt(a+180,20,cx,cy);
 o+='<line x1='+p2_[0].toFixed(1)+' y1='+p2_[1].toFixed(1)+' x2='+p1[0].toFixed(1)+' y2='+p1[1].toFixed(1)+' stroke="url(#mrgold)" stroke-width=5 stroke-linecap=round /><circle cx=186 cy=150 r=14 fill="url(#mrgold)" stroke="#5a3d10" stroke-width=3 /><circle cx=186 cy=150 r=4 fill="#3a2a10" />';
 o+='<text x=186 y=205 text-anchor=middle font-size=26 font-weight=800 fill="#fff3d6" letter-spacing=2>'+hhmm(h)+'</text><text x=186 y=222 text-anchor=middle font-size=10 fill="#8fa0b4">arraste o ponteiro</text>';
 return '<svg viewBox="0 0 372 310" width="100%" id=mrdialsvg style="touch-action:none;display:block">'+o+'</svg>'};

/* ---------- posições dos suspeitos na planta (só o que o jogador já sabe) ---------- */
const POS={salao:[122,312],maquinas:[186,242],lanterna:[160,176],tunel:[236,372],mar:[322,338],cais:[256,324]};
const tokens=(h,lay)=>{const o=[];
 if(lay.provas){
  if(S.inv.includes('camera')){if(h>=22.07&&h<=23.2)o.push({who:'lauro',p:POS.mar,ghost:0,t:'Lauro, na lancha (câmera da marina)'});if(h>=22.1&&h<=23.02)o.push({who:'bernardo',p:POS.cais,ghost:0,t:'Bernardo, no píer (câmera da marina)'})}
  if(S.inv.includes('cofre')&&h>=22.2&&h<=22.97)o.push({who:'graca',p:POS.salao,ghost:0,t:'Graça, na administração (registro do cofre)'});
  if(S.an.includes('corpo')&&h>=24.2)o.push({e:'✖',p:POS.lanterna,t:'O Capitão, achado na sala da lanterna'});
 }
 if(lay.falas&&S.asked.includes('q_d1')){if(h>=22&&h<23.5)o.push({who:'dora',p:POS.maquinas,ghost:1,t:'Dora diz: na casa de máquinas'});else if(h>=23.5&&h<24.5)o.push({who:'dora',p:POS.salao,ghost:1,t:'Dora diz: no salão, no brinde'})}
 return o};

/* ---------- janela ---------- */
const css=()=>{if(document.getElementById('mrcss'))return;const s=document.createElement('style');s.id='mrcss';s.textContent=`
#mrchip{position:fixed;left:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 128px);z-index:1650;height:46px;padding:0 14px;border-radius:23px;border:2px solid #d9b06a;background:linear-gradient(#1a2a3a,#0d1822);box-shadow:0 4px 16px #000a;color:#f2ead8;display:flex;align-items:center;gap:8px;cursor:pointer;font:700 15px Arial}#mrchip span{font-size:20px}#mrchip b{font:700 14px Arial;color:#ffd98a}
#mrchip.jump{animation:mrj .6s}@keyframes mrj{40%{transform:scale(1.18)}}
.mrs{position:fixed;inset:0;z-index:2400;background:#0b1118;display:flex;flex-direction:column;color:#e8edf5;font-family:Arial,sans-serif}
.mrh{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid #1c2531;background:#0a0f15}.mrh b{font:700 16px Georgia,serif}.mrh small{color:#8fa0b4;flex:1}
.mrx{width:34px;height:34px;border-radius:50%;border:1px solid #2a3850;background:#121a25;color:#e8edf5;font-size:16px;cursor:pointer}
.mrb{flex:1;overflow-y:auto;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 20px)}
.mrsc{position:relative;max-width:420px;margin:0 auto}.mrsc .mrlay{position:absolute;left:8px;top:8px;display:flex;flex-wrap:wrap;gap:4px;z-index:3}
.mrp{display:inline-flex;gap:6px;align-items:center;padding:5px 10px;border-radius:14px;font-size:12px;font-weight:700;background:#182130;border:1px solid #2a3850;color:#e8edf5;cursor:pointer}.mrp.on{background:#2a2410;border-color:#e8a33d;color:#ffd98a}
.mrtk{position:absolute;width:11%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;overflow:hidden;border:3px solid;z-index:2;background:#0b1118;display:flex;align-items:center;justify-content:center;font-size:18px}.mrtk svg{width:100%;height:100%;display:block}.mrtk.gh{border-style:dashed;opacity:.72}
.mrcard{margin:8px 14px;padding:12px 14px;background:#121a25;border:1px solid #243044;border-radius:14px;font-size:13.5px;line-height:1.45;max-width:420px;margin-left:auto;margin-right:auto}
.mrcl{display:flex;gap:10px;align-items:flex-start}.mrfc{flex:0 0 42px;height:42px;border-radius:50%;overflow:hidden;border:2px solid}.mrfc svg{width:100%;height:100%;display:block}
.mrbt{display:block;width:100%;margin-top:8px;padding:11px;border-radius:12px;border:0;background:linear-gradient(#f0b24a,#d98f1f);color:#2a1a00;font:800 14px Arial;cursor:pointer}.mrbt[disabled]{opacity:.45}
.mrok{color:#7be0a8}.mrno{color:#ff9a9a}
`;document.head.appendChild(s)};
const LAY0={luz:1,mare:1,falas:1,provas:1};
let MR={lay:Object.assign({},LAY0),raf:0};
const fechar=()=>{const e=document.getElementById('maresheet');if(e)e.remove();ui()};
window.mareFechar=fechar;
const infoHtml=h=>{const l=lvl(h),p=pass(h);return '<b style="color:#ffd98a">'+hhmm(h)+' · água em '+fm(l)+' m</b><br>'+(p?'<span class=mrok>O túnel dá passagem.</span>':'<span class=mrno>O túnel não dá passagem: a água está acima de 0,30 m.</span>')+(MR.lay.luz?' A lanterna está '+(lampOn(h)?'acesa':'apagada')+'.':'')};
const verdict=(c,h)=>{const l=lvl(h),p=pass(h);
 if(c.kind==='closed'){if(h<20||h>24)return{ok:null,t:'Essa fala é sobre o período das 20h à meia-noite. Mova o ponteiro para dentro dele.'};return p?{ok:false,t:'À '+hhmm(h)+' a água estava em '+fm(l)+' m, e o túnel dava passagem. A fala não fecha.'}:{ok:true,t:'À '+hhmm(h)+' a água estava em '+fm(l)+' m, acima de 0,30 m. Nesta hora a fala fecha. Procure outra hora.'}}
 if(c.kind==='pass'){if(h<c.from||h>c.to)return{ok:null,t:'A fala é sobre o período das '+hhmm(c.from)+' às '+hhmm(c.to)+'. Mova o ponteiro para dentro desse período.'};return p?{ok:true,t:'À '+hhmm(h)+' a água estava em '+fm(l)+' m: o túnel dava passagem. A fala fecha.'}:{ok:false,t:'Nesta hora a água estava acima de 0,30 m. A fala não fecha.'}}
 return{ok:true,t:'À '+hhmm(h)+' a água estava em '+fm(l)+' m: '+(p?'o túnel dava passagem':'o túnel não dava passagem')+'. A régua confirma a regra.'}};
window.mareConferir=id=>{const c=CLAIMS.find(x=>x.id===id);if(!c||!e5())return;const m=st(),h=m.h,v=verdict(c,h);m.t=m.t||{};m.t[id]=v.t;
 if(v.ok===null){try{tst(v.t)}catch(e){}save();redraw();return}
 const was=m.v[id];if(c.kind==='rule'){m.r=m.r||{};m.r[id]=m.r[id]||{};m.r[id][pass(h)?'a':'b']=1;if(m.r[id].a&&m.r[id].b)m.v[id]='ok'}
 else m.v[id]=v.ok?(m.v[id]||'ok'):'nao';
 if(c.kind==='closed'&&!v.ok){m.v[id]='nao';try{AU.fx('chime')}catch(e){}if(c.ct&&!(S.ct||[]).includes(c.ct.join('|'))){try{lg('🌊','Relógio da Maré: a fala de '+NOME[c.who]+' não fecha.',5)}catch(e){}tryCt(c.ct[0],c.ct[1])}}
 if(c.kind==='pass'&&v.ok)m.v[id]='ok';
 save();redraw()};
const claimsHtml=()=>{const m=st(),A=avail();if(!A.length)return '<div class=mrcard><b>Falas sobre a maré</b><br><span style="color:#8fa0b4">Interrogue os suspeitos sobre o túnel. As falas que dependem da água aparecem aqui, e você confere cada uma no relógio.</span></div>';
 return '<div class=mrcard style="padding-bottom:6px"><b>Falas para conferir</b> <span style="color:#8fa0b4">('+A.filter(c=>m.v[c.id]).length+'/'+A.length+')</span></div>'+A.map(c=>{const vv=m.v[c.id],t=(m.t||{})[c.id],col=COR[c.who];
  return '<div class=mrcard><div class=mrcl><div class=mrfc style="border-color:'+col+'">'+faceHtml(c.who,42)+'</div><div style="flex:1"><b>'+NOME[c.who]+'</b> <span class='+(vv==='nao'?'mrno':(vv==='ok'?'mrok':''))+' style="font-size:12px;font-weight:700">'+(vv==='nao'?'não fecha':(vv==='ok'?'confere':''))+'</span><br><span>'+c.txt+'</span>'+(t?'<div style="margin-top:6px;color:#c9d3e0">'+t+'</div>':'<div style="margin-top:6px;color:#8fa0b4">'+c.dica+'</div>')+'<button class=mrbt onclick="mareConferir(\''+c.id+'\')">Conferir às '+hhmm(m.h)+'</button></div></div></div>'}).join('')};
function redraw(){const e=document.getElementById('maresheet');if(!e)return;const m=st(),h=m.h,lay=MR.lay;
 const sc=document.getElementById('mrscene'),tk=tokens(h,lay);
 sc.innerHTML=sceneSvg(h,lay)+tk.map(x=>{const l=x.p[0]/372*100,t=x.p[1]/420*100;return '<div class="mrtk '+(x.ghost?'gh':'')+'" style="left:'+l+'%;top:'+t+'%;border-color:'+(x.who?COR[x.who]:'#e0565b')+'" title="'+x.t+'">'+(x.who?faceHtml(x.who,60):x.e)+'</div>'}).join('')+'<div class=mrlay>'+[['luz','☀ Luz'],['mare','🌊 Maré'],['falas','💬 Falas'],['provas','🔎 Provas']].map(a=>'<button class="mrp '+(lay[a[0]]?'on':'')+'" onclick="mareLay(\''+a[0]+'\')">'+a[1]+'</button>').join('')+'</div>';
 document.getElementById('mrinfo').innerHTML=infoHtml(h);
 document.getElementById('mrdial').innerHTML=dialSvg(h,pinos());bindDial();
 document.getElementById('mrclaims').innerHTML=claimsHtml();
 document.getElementById('mrsub').textContent=hhmm(h)+' · água '+fm(lvl(h))+' m'}
window.mareLay=k=>{MR.lay[k]=MR.lay[k]?0:1;redraw()};
function bindDial(){const sv=document.getElementById('mrdialsvg');if(!sv)return;let on=0;
 const set=ev=>{const r=sv.getBoundingClientRect(),k=372/r.width,x=(ev.clientX-r.left)*k-186,y=(ev.clientY-r.top)*k-150;let a=Math.atan2(x,-y)*180/Math.PI;a=Math.max(-135,Math.min(135,a));const h=Math.round((18+(a+135)/270*8)*60/5)*5/60;const m=st();if(Math.abs(h-m.h)<1e-6)return;m.h=h;if(MR.raf)return;MR.raf=requestAnimationFrame(()=>{MR.raf=0;const hh=st().h,sc=document.getElementById('mrscene');if(!sc)return;redraw()})};
 sv.addEventListener('pointerdown',e=>{on=1;try{sv.setPointerCapture(e.pointerId)}catch(x){}set(e);e.preventDefault()});
 sv.addEventListener('pointermove',e=>{if(on)set(e)});
 const end=()=>{on=0;save()};sv.addEventListener('pointerup',end);sv.addEventListener('pointercancel',end)}
window.mareAbrir=()=>{if(!unlocked())return;css();const e=document.createElement('div');e.id='maresheet';e.className='mrs';
 e.innerHTML='<div class=mrh><div style="flex:1"><b>Relógio da Maré</b><br><small id=mrsub></small></div><button class=mrx onclick="mareFechar()" aria-label="Fechar">✕</button></div><div class=mrb><div class=mrsc id=mrscene></div><div class=mrcard id=mrinfo></div><div style="max-width:380px;margin:0 auto;padding:0 8px" id=mrdial></div><div id=mrclaims></div><div class=mrcard style="color:#8fa0b4;font-size:12px">A tábua nunca acusa ninguém: ela só mostra quem podia estar onde.</div></div>';
 document.body.appendChild(e);redraw();ui()};
function ui(){let c=document.getElementById('mrchip');const show=e5()&&unlocked()&&!MENU&&S&&S.seen>=4&&!CUT&&!RM&&!INS&&!window.MG&&!document.getElementById('maresheet')&&!document.getElementById('e5desc')&&!document.querySelector('#ui .ov');
 if(!show){if(c)c.remove();return}css();const A=avail(),m=st(),n=A.filter(x=>m.v[x.id]).length;
 if(!c){c=document.createElement('button');c.id='mrchip';c.setAttribute('aria-label','Relógio da Maré');c.onclick=()=>mareAbrir();document.body.appendChild(c)}
 c.innerHTML='<span>🌊</span><b>'+n+'/'+Math.max(A.length,1)+'</b>';if(n>(window.MRAN||0)){c.classList.remove('jump');void c.offsetWidth;c.classList.add('jump')}window.MRAN=n;
 if(!S.mareSeen){S.mareSeen=1;try{save()}catch(x){}setTimeout(()=>{try{tst('🌊 Relógio da Maré liberado: confira as falas com a maré.')}catch(x){}},700)}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{ui()}catch(e){}return r}}

/* a mensagem da chefe Regina no Farol também toca a voz gravada (e5_r_regina) */
{const _gs=window.espGuiaShow;if(typeof _gs==='function')window.espGuiaShow=function(t){const r=_gs.apply(this,arguments);try{if(e5()&&window.E5REGINA&&t===window.E5REGINA&&typeof AU!=='undefined'&&AU.f&&typeof VOZ!=='undefined'){const f=(typeof plv==='function'&&plv().g==='f'&&VOZ.e5_r_regina_a)||VOZ.e5_r_regina;if(f){const a=new Audio(f);a.volume=.9;a.play().catch(()=>{});window.__e5rg=a}}}catch(x){}return r}}

/* ================= A Descida (final) ================= */
const tunelSvg=(z,luz,nicho,gz)=>{gz=gz==null?z:gz;const cx=186,cy=215,D=4,D0=-3;
 const P=(d,xs,zs)=>{const k=Math.pow(.78,d),h=210*k;return[cx+xs*250*k,cy+h*.5-zs*h*1.3]};
 const pl=(a,f,st,op)=>'<polygon points="'+a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')+'" fill="'+f+'"'+(st?' stroke="'+st+'"':'')+(op?' opacity="'+op+'"':'')+'/>';
 const ref=Math.min(1,luz*1.05),wet=z>0?1:.55;
 const hull=[P(D0,-1,0),P(D,-1,0),P(D,1,0),P(D0,1,0)];
 let defs='<defs><radialGradient id=dlg cx=.5 cy=.45 r=.6><stop offset=0 stop-color="#ffe9a0" stop-opacity=".5"/><stop offset=1 stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>'
  +'<radialGradient id=dgl cx=.5 cy=.5 r=.5><stop offset=0 stop-color="#fff3bf" stop-opacity=".95"/><stop offset=.45 stop-color="#ffe08a" stop-opacity=".45"/><stop offset=1 stop-color="#ffe08a" stop-opacity="0"/></radialGradient>'
  +'<linearGradient id=dwt x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#3aa6c4" stop-opacity=".9"/><stop offset=.5 stop-color="#17637f" stop-opacity=".94"/><stop offset=1 stop-color="#072a3c" stop-opacity=".97"/></linearGradient>'
  +'<linearGradient id=dfr x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#fff" stop-opacity=".95"/><stop offset=1 stop-color="#fff" stop-opacity=".12"/></linearGradient>'
  +'<linearGradient id=dsp x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#fff6c8" stop-opacity=".25"/><stop offset=.5 stop-color="#fff0b0" stop-opacity=".9"/><stop offset=1 stop-color="#ffe9a0" stop-opacity=".55"/></linearGradient>'
  /* ondulação: desloca o reflexo espelhado como se a superfície se mexesse */
  +'<filter id=drip x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type=fractalNoise baseFrequency=".006 .055" numOctaves=2 seed=4 result=n /><feDisplacementMap in=SourceGraphic in2=n scale=22 xChannelSelector=R yChannelSelector=G /></filter>'
  /* brilho quebrado em tiras horizontais, só dentro da coluna de luz */
  +'<filter id=dspf x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type=fractalNoise baseFrequency=".004 .16" numOctaves=1 seed=7 result=t /><feColorMatrix in=t type=matrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.2 0 0 0 -1.35" result=m /><feComposite in=SourceGraphic in2=m operator=in /></filter>'
  /* cáusticas: desenhos de luz ondulando nas paredes e no teto */
  +'<filter id=dcau x="0" y="0" width="100%" height="100%"><feTurbulence type=fractalNoise baseFrequency=".028 .036" numOctaves=2 seed=11 result=t /><feColorMatrix in=t type=matrix values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .75  1 0 0 0 0" result=c /><feComponentTransfer in=c result=d><feFuncA type=discrete tableValues="0 0 0 0 0 0 0 0 0 .95 0 0 0 0 0 0 0 0 0 0" /></feComponentTransfer><feGaussianBlur in=d stdDeviation=".9" /></filter>'
  +'<linearGradient id=dcmg x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#000"/><stop offset=.55 stop-color="#555"/><stop offset=.95 stop-color="#fff"/></linearGradient><mask id=dcm maskUnits=userSpaceOnUse x=0 y=0 width=372 height=430><rect width=372 height=430 fill="url(#dcmg)"/></mask>'
  +'<clipPath id=dcw><polygon points="'+P(D0,-1,0)+' '+P(D,-1,0)+' '+P(D,1,0)+' '+P(D0,1,0)+'"/></clipPath><clipPath id=dch><polygon points="'+[P(D0,-1,0),P(D0,-1,1),P(D0,1,1),P(D0,1,0),P(D,1,0),P(D,1,1),P(D,-1,1),P(D,-1,0)].map(q=>q.join(',')).join(' ')+'"/></clipPath></defs>';
 /* cenário: paredes, teto, piso, porta e nicho */
 let sc='';
 for(let i=D0;i<D;i++){const c=Math.max(8,Math.round(30-i*3));
  sc+=pl([P(i,-1,0),P(i+1,-1,0),P(i+1,-1,1),P(i,-1,1)],'rgb('+(c+6)+','+(c+10)+','+(c+14)+')','#0a1016');
  sc+=pl([P(i,1,0),P(i+1,1,0),P(i+1,1,1),P(i,1,1)],'rgb('+(c+2)+','+(c+6)+','+(c+10)+')','#0a1016');
  sc+=pl([P(i,-1,1),P(i+1,-1,1),P(i+1,1,1),P(i,1,1)],'rgb('+(c-6)+','+(c-2)+','+(c+2)+')','#0a1016');
  sc+=pl([P(i,-1,0),P(i+1,-1,0),P(i+1,1,0),P(i,1,0)],'rgb(24,'+(34-i*2)+','+(40-i*2)+')','#0a1016');
  sc+='<path d="M'+P(i,-1,.33)+' L'+P(i+1,-1,.33)+' M'+P(i,-1,.66)+' L'+P(i+1,-1,.66)+' M'+P(i,1,.33)+' L'+P(i+1,1,.33)+' M'+P(i,1,.66)+' L'+P(i+1,1,.66)+'" stroke="#0a1016" stroke-width="1.4" fill="none"/>'}
 const bl=P(D,-1,0),tr=P(D,1,1);sc+='<rect x="'+bl[0]+'" y="'+tr[1]+'" width="'+(tr[0]-bl[0])+'" height="'+(bl[1]-tr[1])+'" fill="#0b1218" stroke="#0a1016"/>';
 const f=P(D,0,0);sc+='<rect x="'+(f[0]-30)+'" y="'+(f[1]-86)+'" width="60" height="86" rx="30" fill="#0e161d" stroke="#7a6a3a" stroke-width="3"/><rect x="'+(f[0]-14)+'" y="'+(f[1]-46)+'" width="28" height="4" fill="#7a6a3a"/><circle cx="'+(f[0]+16)+'" cy="'+(f[1]-34)+'" r="3" fill="#c9a25a"/>';
 if(nicho){const a=P(1.6,1,.52),b=P(2.4,1,.52),c2=P(2.4,1,.26),d=P(1.6,1,.26);sc+=pl([a,b,c2,d],'#0d0b09','#59616e');sc+=pl([P(1.75,1,.46),P(2.25,1,.46),P(2.25,1,.32),P(1.75,1,.32)],'#241d16','#c9a25a')}
 const glow='<circle cx="186" cy="215" r="200" fill="url(#dlg)" opacity="'+luz+'"/>';
 let o='<rect width=372 height=430 fill="#04080c"/>'+sc;
 const wy=z>0?P(D,0,z)[1]:P(D,0,0)[1];
 /* caustics: a luz que a água devolve para as paredes e o teto */
 if(z>0&&ref>.2)o+='<g style="mix-blend-mode:screen" mask="url(#dcm)" opacity="'+(ref*.5).toFixed(2)+'"><g><animateTransform attributeName="transform" type="translate" values="0 0;9 3;-6 1;0 0" dur="7s" repeatCount="indefinite"/><rect x="-40" y="-30" width="460" height="470" filter="url(#dcau)"/></g></g>';
 o+=glow;
 if(z>0){
  const fy=P(D0,-1,z)[1];
  o+='<g clip-path="url(#dcw)">';
  if(fy<430)o+='<rect x="0" y="'+fy.toFixed(1)+'" width="372" height="'+(430-fy).toFixed(1)+'" fill="#1b6f8a" opacity=".95"/>';
  o+=pl([P(D0,-1,z),P(D,-1,z),P(D,1,z),P(D0,1,z)],'url(#dwt)',null,1);
  /* reflexo espelhado do túnel (porta, paredes, brilho da lanterna), mais forte ao longe e mais fraco perto */
  o+='<g opacity="'+(.32+.22*ref).toFixed(2)+'"><g><animateTransform attributeName="transform" type="translate" values="0 0;4 0;-3 0;0 0" dur="5s" repeatCount="indefinite"/><g filter="url(#drip)"><g transform="translate(0 '+(2*wy).toFixed(1)+') scale(1 -1)">'+sc+'<circle cx="186" cy="'+(wy-6).toFixed(1)+'" r="120" fill="url(#dgl)" opacity="'+(ref*.9).toFixed(2)+'"/></g></g></g></g>';
  /* degradê de Fresnel: perto da câmera a água deixa ver o fundo escuro */
  o+='<rect x="0" y="'+(wy+6).toFixed(1)+'" width="372" height="'+(430-wy).toFixed(1)+'" fill="#06222f" opacity=".0"/>';
  /* mancha de luz sob a lanterna */
  o+='<ellipse cx="186" cy="'+(wy+54).toFixed(1)+'" rx="150" ry="34" fill="url(#dgl)" opacity="'+(ref*.75).toFixed(2)+'"/>';
  /* coluna de brilho quebrada em tiras */
  o+='<g style="mix-blend-mode:screen" opacity="'+(ref*.95).toFixed(2)+'"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 3;0 -2;0 0" dur="3.2s" repeatCount="indefinite"/><g filter="url(#drip)"><g filter="url(#dspf)"><polygon points="'+(186-7)+','+(wy+1).toFixed(1)+' '+(186+7)+','+(wy+1).toFixed(1)+' 306,430 66,430" fill="url(#dsp)"/></g></g></g></g>';
  /* faíscas */
  for(let i=0;i<16;i++){const dd=-1.8+((i*37)%100)/100*5.4,q=P(dd,((i*53)%100)/100*.5-.25,z),r=Math.max(.8,2.2*Math.pow(.78,dd));
   o+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+r.toFixed(1)+'" fill="#fffbe0" opacity="0"><animate attributeName="opacity" values="0;'+(ref*.95).toFixed(2)+';0" dur="'+(1.1+(i%5)*.3).toFixed(2)+'s" begin="-'+((i*.37)%2).toFixed(2)+'s" repeatCount="indefinite"/></circle>'}
  o+=pl([P(D0,-1,0),P(D0,-1,z),P(D,-1,z),P(D,-1,0)],'#1c6c88',null,.5)+pl([P(D0,1,0),P(D0,1,z),P(D,1,z),P(D,1,0)],'#1c6c88',null,.5);
  o+='<path d="M'+P(D0,-1,z)+' L'+P(D,-1,z)+' M'+P(D0,1,z)+' L'+P(D,1,z)+' M'+P(D,-1,z)+' L'+P(D,1,z)+'" stroke="#d6f3fb" stroke-width="2" fill="none" opacity=".8"/>';
  o+='</g>';
 }else{
  /* piso ainda sem água: poças que espelham a luz */
  for(let q=0;q<7;q++){const pp=P(-1.4+q*.85,(q%2?.34:-.38),0),rx=(34-q*3.4),ry=(6-q*.55);
   o+='<g><ellipse cx="'+pp[0].toFixed(1)+'" cy="'+pp[1].toFixed(1)+'" rx="'+rx.toFixed(1)+'" ry="'+ry.toFixed(1)+'" fill="#0d3a4e" opacity=".8"/><ellipse cx="'+(pp[0]+(q%2?-3:3)).toFixed(1)+'" cy="'+(pp[1]-.5).toFixed(1)+'" rx="'+(rx*.55).toFixed(1)+'" ry="'+(ry*.5).toFixed(1)+'" fill="url(#dgl)" opacity="'+(ref*.9).toFixed(2)+'"/><ellipse cx="'+pp[0].toFixed(1)+'" cy="'+pp[1].toFixed(1)+'" rx="'+rx.toFixed(1)+'" ry="'+ry.toFixed(1)+'" fill="none" stroke="#bfe8f5" stroke-opacity=".35"/></g>'}
  const c0=P(.8,0,0);o+='<ellipse cx="186" cy="'+(c0[1]+8).toFixed(1)+'" rx="120" ry="22" fill="url(#dgl)" opacity="'+(ref*.5).toFixed(2)+'"/>';
  o+='<g style="mix-blend-mode:screen" opacity="'+(ref*.8).toFixed(2)+'"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 2;0 -1;0 0" dur="3.6s" repeatCount="indefinite"/><g filter="url(#drip)"><g filter="url(#dspf)"><polygon points="'+(186-5)+','+(P(D,0,0)[1]+1).toFixed(1)+' '+(186+5)+','+(P(D,0,0)[1]+1).toFixed(1)+' 276,430 96,430" fill="url(#dsp)" opacity=".7"/></g></g></g></g>';
  for(let i=0;i<9;i++){const dd=-1+((i*41)%100)/100*4,q=P(dd,((i*57)%100)/100*.6-.3,0);o+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+Math.max(.8,1.8*Math.pow(.78,dd)).toFixed(1)+'" fill="#fffbe0" opacity="0"><animate attributeName="opacity" values="0;'+(ref*.9).toFixed(2)+';0" dur="'+(1.2+(i%4)*.35).toFixed(2)+'s" begin="-'+((i*.4)%2).toFixed(2)+'s" repeatCount="indefinite"/></circle>'}
 }
 const g0=P(2.2,-1,0),g1=P(2.2,-1,1);o+='<rect x="'+(g0[0]+8)+'" y="'+g1[1]+'" width="14" height="'+(g0[1]-g1[1])+'" fill="#111c24" stroke="#33444f"/>';
 const gy=g0[1]-gz*(g0[1]-g1[1]);o+='<rect x="'+(g0[0]+8)+'" y="'+gy+'" width="14" height="'+(g0[1]-gy)+'" fill="#2a8aa0" opacity=".85"/>';
 const ml=g0[1]-.3*(g0[1]-g1[1]);o+='<line x1="'+(g0[0]+2)+'" y1="'+ml+'" x2="'+(g0[0]+30)+'" y2="'+ml+'" stroke="#ffd98a" stroke-width="2"/><text x="'+(g0[0]+34)+'" y="'+(ml+4)+'" font-size="9" fill="#ffd98a" font-weight="700">0,30 m</text>';
 return '<svg viewBox="0 0 372 430" width="100%" style="display:block;border-radius:14px">'+defs+o+'</svg>'};
const ITENS=[['lanterna','🔦','Lanterna'],['camera','📷','Câmera'],['luvas','🧤','Luvas'],['chave','🔑','Chave nova']];
let DS=null;
const dTxt=()=>window.E5TUN||C.tunel||{};
const LVD=[[9,.36],[9.667,.30],[10.917,.25],[12.167,.30],[13,.36],[14,.55]];
const lvlD=t=>{for(let i=0;i<LVD.length-1;i++){if(t<=LVD[i+1][0]){const u=(t-LVD[i][0])/(LVD[i+1][0]-LVD[i][0]);return LVD[i][1]+(LVD[i+1][1]-LVD[i][1])*u}}return .6};
function dDraw(force){const o=document.getElementById('e5desc');if(!o||!DS)return;const _k=DS.st+'|'+DS.it.join()+'|'+DS.foto+'|'+(Date.now()-DS.t0>=DS.total*1000?1:0)+'|'+lvlD(9.667+Math.min(Math.floor((Date.now()-DS.t0)/1000),DS.total+90)/DS.total*2.5).toFixed(2);if(!force&&DS.k===_k){const c=document.getElementById('e5clk');if(c){const el0=Math.floor((Date.now()-DS.t0)/1000),h0=9.667+Math.min(el0,DS.total+90)/DS.total*2.5;c.textContent='🕘 '+hhmm(Math.min(h0,12.5))}return}DS.k=_k;const T=dTxt(),el=Math.floor((Date.now()-DS.t0)/1000),late=el>=DS.total,hg=9.667+Math.min(el,DS.total+90)/DS.total*2.5,Lg=lvlD(hg),z=late?Math.min(.3,(Lg-.30)/.6):0,luz=DS.it.includes('lanterna')?.9:.28,mm=hhmm(Math.min(hg,12.5));
 let h='<div style="max-width:420px;margin:0 auto;width:100%;display:flex;flex-direction:column;min-height:100%">';
 h+='<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px"><div><b style="font:700 16px Georgia,serif">Túnel do farol</b><br><small style="color:#8fa0b4">Domingo, 09h40</small></div>'+(DS.st>0?'<div style="padding:6px 12px;border-radius:12px;background:#0b1018;border:1px solid '+(late?'#ff5a5a':'#e8a33d')+';font-weight:700;color:'+(late?'#ffb4b4':'#ffd98a')+';text-align:right">'+(late?'⚠ a água subiu':'<span id=e5clk>🕘 '+mm+'</span>')+'<br><small style="font-weight:500;color:#8fa0b4">túnel livre até 12:10</small></div>':'')+'</div>';
 if(DS.st===0){h+='<div style="padding:0 14px"><div class=mrcard style="margin:0 0 10px">'+T.abre+'</div><div class=mrcard style="margin:0 0 10px"><b style="color:#e8a33d">Antes de descer, escolha 3 coisas para levar</b><div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">'+ITENS.map(i=>'<button class="mrp '+(DS.it.includes(i[0])?'on':'')+'" onclick="e5DescItem(\''+i[0]+'\')">'+i[1]+' '+i[2]+'</button>').join('')+'</div><div style="margin-top:8px;color:#8fa0b4;font-size:12px">A água vai voltar. O que ficar para trás pode fazer falta.</div></div><button class=mrbt '+(DS.it.length===3?'':'disabled')+' onclick="e5Desc(1)">Descer ao túnel</button></div>'}
 else{h+='<div style="padding:0 14px">'+tunelSvg(z,luz,DS.st>=2,Lg)+'</div><div style="padding:0 14px"><div class=mrcard style="margin:10px 0">'+(DS.st===1?T.porta:DS.st===2?T.nicho:T.caderno)+(DS.it.includes('lanterna')?'':'<br><span style="color:#8fa0b4">Sem a lanterna, você só vê o que a luz do celular alcança.</span>')+(DS.st===2&&DS.it.includes('chave')?'<br><span style="color:#8fa0b4">A chave nova não serve aqui: o cadeado já estava solto.</span>':'')+(late&&DS.st<3?'<br><span class=mrno>A água já chegou aos tornozelos. Pegue o que veio buscar e saia.</span>':'')+(DS.st===3&&DS.it.includes('luvas')?'<br><span style="color:#8fa0b4">Com as luvas, você não deixa digitais no caderno.</span>':'')+'</div>'+
  (DS.st===1?'<button class=mrbt onclick="e5Desc(2)">Seguir até o fim</button>':'')+
  (DS.st===2?(DS.it.includes('camera')&&!DS.foto?'<button class=mrbt style="background:#243044;color:#e8edf5" onclick="e5DescFoto()">📷 Fotografar o nicho antes de mexer</button>':'')+'<button class=mrbt onclick="e5Desc(3)">'+T.pegar+'</button>':'')+
  (DS.st===3?'<button class=mrbt onclick="e5Desc(4)">Continuar</button>':'')+'</div>'}
 h+='</div>';o.innerHTML=h}
let DI=0;
const orig=window.e5Tunel;
window.e5Tunel=function(s){if(!e5())return orig&&orig.apply(this,arguments);s=s||0;if(!S.won){try{tst('O túnel está alagado até domingo, 09h40.')}catch(e){}return}
 if(s>=4){clearInterval(DI);DS=null;const o=document.getElementById('e5desc');if(o)o.remove();const t=document.getElementById('e5tun');if(t)t.remove();return orig.call(this,4)}
 css();let o=document.getElementById('e5desc');if(!o){o=document.createElement('div');o.id='e5desc';o.className='mrs';document.body.appendChild(o);const t=document.getElementById('e5tun');if(t)t.remove()}
 if(!DS||s===0)DS={st:0,it:[],t0:Date.now(),total:210,foto:0};
 if(s>0){if(DS.st===0)DS.t0=Date.now();DS.st=s}
 o.style.overflowY='auto';dDraw();clearInterval(DI);DI=setInterval(()=>{if(!document.getElementById('e5desc')){clearInterval(DI);return}if(DS.st>0)dDraw()},1000)};
window.e5Desc=s=>window.e5Tunel(s);
window.e5DescItem=id=>{if(!DS)return;const i=DS.it.indexOf(id);if(i>=0)DS.it.splice(i,1);else if(DS.it.length<3)DS.it.push(id);dDraw()};
window.e5DescFoto=()=>{if(!DS)return;DS.foto=1;try{tst('📷 Foto do nicho tirada.')}catch(e){}try{AU.fx('grab')}catch(e){}dDraw()};
})();

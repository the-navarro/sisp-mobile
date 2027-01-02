// Lê os textos reais de cada caso e aponta o que é citado antes de o jogador poder saber.
// Uso: node piloto/fonte/vazamento.js [caso]
// Vale para o que o DETETIVE diz ou anota: perguntas, telefonemas, anotações das provas, pontos dos locais, resumos, narrador e confronto.
const fs=require('fs'),vm=require('vm'),D=__dirname+'/casos/';
const FALADO=[['quinze para as sete','18h45'],['seis e quinze','18h15'],['seis e vinte','18h20'],['dez pras seis','17h50'],['às seis','18h'],['Às 19h','19h'],['19h00','19h'],['três e cinco','15h05'],['Tem a reserva','chave reserva'],['cinco pras três','14h55'],['três e dez','15h10'],['três e vinte','15h20'],['dez pras quatro','15h50'],['três e meia','15h30'],['três e dois','15h02'],['três e quarenta','15h40'],['três e trinta e um','15h31'],['oito e dez','20h10'],['nove e meia','21h30'],['três da tarde','15h'],['dez para as quatro','15h50']];
const IDEIAS=['Quintela','Sérgio','Davi','Wesley','Neusa','Otávio','Horizonte','Sentinela','tec_02','7781','lote 14','final 47','andorinha','menta','voz rouca','TETRA','van','carro cinza','ferro-velho','academia','plantão','obrigado','contagem do caixa','chave reserva','L.P.','empréstimo','penhor','avental bordô','envelope','copiadora','Silveira','cantina','gancho vazio','padaria','lanchonete','Crédito Fácil','secretaria','veio conhecia'];
const limpa=t=>String(t||'').replace(/<[^>]*>/g,' ');
const tokens=t=>{t=limpa(t);const s=new Set((t.match(/\b\d{1,2}h\d{0,2}/g)||[]));for(const[a,b]of FALADO)if(t.toLowerCase().includes(a.toLowerCase()))s.add(b);for(const i of IDEIAS)if(new RegExp('(^|[^\\p{L}])'+i.replace('.','\\.')+'($|[^\\p{L}])','iu').test(t))s.add(i.toLowerCase());return s};
let ruim=0;for(const c of process.argv[2]?[process.argv[2]]:fs.readdirSync(D)){
 const X={console};const nada=()=>'';Object.assign(X,{PZ:{},Object,Math,Array,JSON});const ctx=vm.createContext(new Proxy(X,{has:()=>true,get:(t,k)=>k in t?t[k]:k===Symbol.unscopables?undefined:globalThis[k]!==undefined?globalThis[k]:nada}));
 vm.runInContext(fs.readFileSync(D+c+'/caso.js','utf8')+';this.K=CASO4',ctx);const K=X.K;
 for(const f of ['enigmas','cenas'])try{vm.runInContext(`var CASO4=this.K,ARTE={},CENA={},OBJ={};`.replace('var CASO4=this.K,','')+fs.readFileSync(D+c+'/'+f+'.js','utf8').replace(/CASO4/g,'K'),ctx)}catch(e){console.log('   (não li '+f+': '+e.message+')')}
 const doc=k=>{const v=K.provas[k];return [v.t,v.h,v.verso,v.fim,v.marca,v.linhas?JSON.stringify(v.linhas).replace(/"/g,' '):'',...(v.mexe==='lupa'||v.mexe==='video'?v.acha.map(a=>a[2]):[])].join(' ')};
 const PZ=X.PZ,fonte={},req={},cap={};
 const poe=(m,t,r,n)=>{fonte[m]=(fonte[m]||'')+' '+t;if(!req[m]){req[m]=r||[];cap[m]=n}};
 for(const[id,x]of Object.entries(K.pessoas)){for(const q of x.q){poe(`q_${id}_${q.id}`,x.oi+' '+q.a,[...(x.req||[]),...(q.req||[])],x.cap);if(q.da)fonte[`q_${id}_${q.id}`]+=' '+doc(q.da.slice(2)),poe(q.da,'',[`q_${id}_${q.id}`],x.cap)}for(const[k,q]of Object.entries(x.c||{}))poe(`c_${id}_${k}`,q.a,[...(x.req||[]),'e_'+k],x.cap)}
 for(const[lid,l]of Object.entries(K.locais))for(const p of l.p){if(p.pz){poe('z_'+PZ[p.pz].z,(PZ[p.pz].fimT||'')+(PZ[p.pz].ev?' '+doc(PZ[p.pz].ev):''),p.req,l.cap);if(PZ[p.pz].ev)poe('e_'+PZ[p.pz].ev,doc(PZ[p.pz].ev),['z_'+PZ[p.pz].z],l.cap)}else for(const e of p.da||[])poe('e_'+e,'',p.req,l.cap)}
 for(const k in K.provas)fonte['e_'+k]=(fonte['e_'+k]||'')+doc(k);
 for(const[n,x]of Object.entries(K.fones)){const k=Object.keys(K.provas).find(k=>JSON.stringify(K.provas[k]).includes(n));poe(x.f,x.a+' '+x.n,['e_'+k,...(x.req||[])],x.cap)}
 for(const[k,a]of Object.entries(K.arquivo))a.f?poe(a.f,'',a.req,a.cap):poe('a_'+k,a.t,a.req,a.cap);
 for(const l of K.ligacoes||[])poe(l.marca,l.fala,l.req,l.cap);
 const fecho=(rs,n,s=new Set())=>{for(let i=1;i<n;i++)for(const m of K.caps[i].m)if(!s.has(m[0])){s.add(m[0]);fecho(req[m[0]]||[],0,s)}for(const r of rs||[]){const k=/^cap(\d)$/.exec(r);if(k){fecho([],+k[1]+1,s);continue}if(!s.has(r)){s.add(r);if(!(r in req))console.log('   marca sem origem:',r);fecho(req[r]||[],cap[r]||0,s)}}return s};
 const intro=(K.cenas.intro||[]).map(x=>x[1]).join(' ')+' '+limpa((K.resumo||[])[1]),sabe=(rs,n)=>{const s=fecho(rs,n);return new Set([...tokens(intro+' '+[...s].map(m=>fonte[m]||'').join(' '))])};
 const vistos=new Set();const conf=(onde,t,rs,n,extra='')=>{const s=sabe(rs,n),e=tokens(extra);for(const k of tokens(t))if(!s.has(k)&&!e.has(k)&&!vistos.has(onde+k)){vistos.add(onde+k);ruim++;console.log(`   ${onde} cita “${k}” cedo demais: ${limpa(t).slice(0,110)}`)}};
 console.log('== '+K.nome);
 for(const[id,x]of Object.entries(K.pessoas)){for(const q of x.q)conf('pergunta '+id+'/'+q.id,q.q+' '+q.s,[...(x.req||[]),...(q.req||[])],x.cap);conf('ficha de '+id,x.p+' '+(x.soi||''),x.req,x.cap,x.oi);for(const[k,q]of Object.entries(x.c||{}))conf('mostrar '+id+'/'+k,q.s,['e_'+k,...(x.req||[])],x.cap,q.a)}
 for(const k in K.provas)conf('prova '+k,K.provas[k].acha.map(a=>Array.isArray(a)?a[2]:a).join(' '),req['e_'+k],cap['e_'+k],doc(k));
 for(const[,l]of Object.entries(K.locais)){conf('local '+l.n,l.n+' '+l.d,[],l.cap,l.n);for(const p of l.p)conf('ponto '+l.n+'/'+p.id,p.n+' '+p.t,p.req,l.cap)}
 for(const[n,x]of Object.entries(K.fones))conf('telefone '+x.n,x.p||'',req[x.f],x.cap);
 for(const l of K.ligacoes||[])conf('ligação '+l.de,l.ir,l.req,l.cap,l.fala);
 K.resumo.forEach((r,i)=>r&&conf('resumo '+i,r.join(' '),[],i));
 for(const f in K.cenas)if(/^f\d$/.test(f))conf('narrador '+f,K.cenas[f].map(x=>x[1]).join(' '),[],+f[1]+1);
 K.confronto.forEach((x,i)=>conf('confronto '+(i+1),x[3]+' '+x[0],[],K.caps.length));
 K.fim.forEach(f=>conf('acusação '+f.id,f.q+' '+f.o.map(o=>o[1]).join(' '),[],K.caps.length));
}
console.log(ruim?`${ruim} para olhar`:'nada citado cedo demais');

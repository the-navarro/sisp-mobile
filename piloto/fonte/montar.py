# Monta piloto/jogo.js e piloto/estilo.css a partir do motor do caso solo (base/).
# Uso: python3 piloto/fonte/montar.py
import re, pathlib
F = pathlib.Path(__file__).parent; P = F.parent
s = (F/'base-jogo.js').read_text(); le = lambda n: (F/n).read_text()

def entre(ini, fim, novo):
    global s
    a = s.index(ini); b = s.index(fim, a)
    s = s[:a] + novo + s[b:]

def troca(a, b, n=1):
    global s
    assert s.count(a) >= 1, a
    s = s.replace(a, b) if n == 0 else s.replace(a, b, n)

# vozes: arquivos do SISP em vez do arquivo único
entre('const SONS=', 'const SOM_ARQ=', "const FEM=()=>{try{return JSON.parse(localStorage.getItem('sispp_fig')||'{}').g==='f'}catch{return false}};\n")
entre('const SOM_ARQ=', '/* banco de mentirinha', '')
entre(' fala(k,fim){', ' volta(){', """ fala(k,fim){this.cala();const arq=arqVoz(k);if(!cfg.vozes||!arq)return null;const u=this.el||(this.el=new Audio()),v=this.voz={k};if(this.m)this.m.gain.setTargetAtTime(cfg.musica?.16:0,this.ac.currentTime,.3);
  const f=()=>{if(this.voz!==v)return;this.voz=null;this.volta();fim&&fim()};u.onended=f;u.onerror=f;u.src=arq;u.play().catch(f);return v},
""")
entre('const FEM=', 'const SOM_ARQ=' if 'const SOM_ARQ=' in s else '/* banco de mentirinha', """const FEM=()=>{try{return JSON.parse(localStorage.getItem('sispp_fig')||'{}').g==='f'}catch{return false}};
/* de qual arquivo sai cada fala; a lista vem da pasta voz/ */
const VOZES='VOZES_AQUI'.split(' ');
const arqVoz=k=>{let n=k==='lig/marta'?'lig':k==='marta/q/lembrou'?'fala':/^conf\\/\\d$/.test(k)?'conf_'+(+k.slice(5)+1):/^(marta|lucio|cena)\\/\\w+(\\/\\w+)?$/.test(k)?k.replace(/\\//g,'_'):null;return VOZES.includes(n)?'voz/'+n+'.mp3':null};
""")
s = s.replace('mvs_', 'sispp_')

# o caso, a arte e os enigmas
entre('const CASO4=(()=>{', 'const CASO1=CASO4', le('caso.js'))
entre('Object.assign(PZ,{', '/* ---------- confronto final', le('enigmas.js'))
troca('const CASOS={4:CASO4};', le('arte.js') + '\n' + le('cenas.js') + '\nconst CASOS={4:CASO4};')

# número de capítulos, perguntas e confrontos deixa de ser fixo
troca('if(f.length||S.cap>5)', 'if(f.length||S.cap>=K.caps.length)')
troca('S.cap===5?', 'S.cap===K.caps.length-1?')
troca('S.cap>5', 'S.cap>=K.caps.length', 0)
troca('S.cap===6', 'S.cap===K.caps.length', 0)
troca('S.cap<5?', 'S.cap<K.caps.length-1?')
troca('n===5?', 'n===K.fim.length?')
troca('ac:5,certo:true', 'ac:n,certo:true')
troca('Das cinco respostas', 'Das ${K.fim.length} respostas')
troca('Responda às cinco perguntas', 'Responda às ${K.fim.length} perguntas')
troca("Math.min(p('fug/n',0),5)", "Math.min(p('fug/n',0),K.confronto.length-1)")
troca('width:${n/6*100}%', 'width:${n/K.confronto.length*100}%')
troca('if(n>=5)', 'if(n>=K.confronto.length-1)')
s = s.replace("'p/fug/n':6", "'p/fug/n':K.confronto.length")

# confronto no salão, não na escada
troca('${esc4()}${C(195,130,150,\'url(#amb)\')}${sil(K.pessoas.alice.fig', "${papelParede('#1e2633','#263142',500)}${lambri(390,112)}${ladrilho(502)}${C(195,200,170,'url(#amb)')}${sil({...K.pessoas.lucio.fig,expr:r?(n>=K.confronto.length-1?`panico`:`nervoso`):e?`aliviado`:n?`tenso`:`calmo`}")
troca('<b>Ela está subindo a escada</b><span>A polícia está a caminho. Ganhe tempo.</span>', '<b>O confronto</b><span>Derrube cada desculpa com uma prova.</span>')
s = s.replace('Isso não prova que é mentira. Ela sobe mais um degrau.', 'Isso não prova que é mentira. Ele se anima.')
s = re.sub(r"modal\('<h2>Quase!</h2><p>.*?</p>'\)", "modal('<h2>Quase!</h2><p>Ele pegou o casaco para ir embora. Marta parou na porta. Você ganhou mais uma chance.</p>')", s, count=1)


# Telefone e Arquivo somem quando o caso não usa
s, n1 = re.subn(r'<button class="card" data-v="fone">(?:(?!</button>).)*</button>', lambda m: "${Object.keys(K.fones).length?`"+m[0]+"`:''}", s, count=1)
s, n2 = re.subn(r'<button class="card" data-v="arquivo">(?:(?!</button>).)*</button>', lambda m: "${Object.keys(K.arquivo).length?`"+m[0]+"`:''}", s, count=1)
assert n1 == n2 == 1

# fundo da sala com a cor do retrato do SISP; "delegada" quando a jogadora é mulher
troca("R(0,0,390,480,'#0c171c')", "R(0,0,390,480,f.fundo||'#0c171c')")
troca("const x=K.pessoas[this.a],i=p('int/'+this.a,{k:'oi'}),r=resp(this.a,i.k),", "const x=K.pessoas[this.a],i=p('int/'+this.a,{k:'oi'}),r={...resp(this.a,i.k)},")

# capa e tela inicial
troca('limpaFig(K.pessoas.alice.fig)', 'K.pessoas.lucio.fig')
troca('O Quarto<br><span>Nove</span>', 'O Sumiço<br><span>do Troféu</span>')
troca('Um caso do Meia Verdade para jogar só', 'SISP · caso piloto')

# textos e enquadramento do confronto
troca('Entrar no hotel', 'Entrar no clube')
troca('<h2 style="margin-top:20px">${K.base}</h2>', "${Object.keys(K.fones).length+Object.keys(K.arquivo).length?`<h2 style=\"margin-top:20px\">${K.base}</h2>`:''}")
troca("'Ela responde...'", "'Ele responde...'")
troca("['','Ela subiu um degrau.','Ela está cada vez mais perto.','Mais um erro e ela passa por você.']", "['','Ele ficou mais confiante.','Ele já está olhando para a porta.','Mais um erro e ele vai embora.']")
troca("n===5?'A polícia chegou'", "n===K.confronto.length-1?'Ouvir a confissão'")
troca('k=[.5,.58,.67,.78][Math.min(e,3)]', 'k=[1.05,1.12,1.2,1.3][Math.min(e,3)]')
troca("195,88+520*k,k,'brightness(.55)')", "195,112+520*k,k,'brightness(.92)')")

# no confronto, só aparecem provas que o jogador já pegou
troca("${c[1].map(x=>`<button class=\"prova\" data-k5", "${c[1].filter(x=>has('e_'+x)).map(x=>`<button class=\"prova\" data-k5")
s=s.replace("/* ---------- partida ---------- */", le('ligacao.js')+"\n/* ---------- partida ---------- */")


# nota: perfeito vale 100
troca('84+x-d*2-erradas()*12', '100-d*2-erradas()*12-(K.extra.length-x)*2')
troca('<button class="bt p" id="rv"', '<p style="color:#a9b3b5;font-size:14.5px;margin:12px 0 0">A nota começa em 100. Cada dica tira 2, cada acusação errada tira 12 e cada descoberta extra que ficou para trás tira 2. O tempo não conta.</p>\\n <button class="bt p" id="rv"')
s=s.replace('VOZES_AQUI',' '.join(sorted(f.stem for f in (P/'voz').glob('*.mp3'))))

assert 'alice.fig' not in s.split('const CASOS=')[1]
(P/'jogo.js').write_text(s)

css = (F/'base-estilo.css').read_text()
css = re.sub(r'@font-face\{[^}]*\}', '', css)
css += """
/* identidade do SISP */
@font-face{font-family:lime;src:url(cormorant.woff2);font-display:swap}@font-face{font-family:pf;src:url(cormorant.woff2);font-display:swap}
.bt.p{background:#d04a35}
h3{color:#8b95a5}
#app,html,body{background:#0e1116}
"""
(P/'estilo.css').write_text(css)

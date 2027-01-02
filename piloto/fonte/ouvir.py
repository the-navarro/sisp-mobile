# Ouve cada gravação de um caso e confere se é a frase da tela. Mostra TROCADA? quando não é.
# Uso: python3 ouvir.py <pasta do sherpa-onnx-whisper-small> <caso> [parte] [de quantas partes]
# (pip install sherpa-onnx; modelo nas releases "asr-models" de github.com/k2-fsa/sherpa-onnx)
# Rodar sempre que gravar vozes novas, antes de entregar o caso.
import sys,glob,os,re,difflib,subprocess,unicodedata,numpy as np,sherpa_onnx
M=sys.argv[1]
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=glob.glob(M+'/*encoder.int8.onnx')[0],decoder=glob.glob(M+'/*decoder.int8.onnx')[0],tokens=glob.glob(M+'/*tokens.txt')[0],language='pt',num_threads=1)
n=lambda t:re.sub(r'[^a-z ]','',unicodedata.normalize('NFD',t.lower()).encode('ascii','ignore').decode()).strip()
P=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def ouve(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
    s=R.create_stream();s.accept_waveform(16000,x);R.decode_stream(s);return s.result.text
c,i,k=sys.argv[2],int((sys.argv+[0,1])[3]),int(sys.argv[4]) if len(sys.argv)>4 else 1
T={}
for a in ('caso.js','cenas.js','enigmas.js'):
    for q in re.findall(r"'((?:[^'\\]|\\.)*)'",open(f'{P}fonte/casos/{c}/{a}').read()):
        if len(q)>8: T[n(q)]=q
cen=open(f'{P}fonte/casos/{c}/cenas.js').read()
for f in sorted(glob.glob(f'{P}{c}/voz/*.mp3'))[i::k]:
    t=ouve(f);b=os.path.basename(f)[:-4];m=max(T,key=lambda q:difflib.SequenceMatcher(None,q,n(t)).ratio());r=difflib.SequenceMatcher(None,m,n(t)).ratio();e=''
    g=re.match(r'cena_(\w+?)_(\d)$',b)
    if g:
        l=re.search(r"\b"+g[1]+r":\[((?:\['\w+','[^']*'\],?)+)\]",cen);w=re.findall(r"\['\w+','([^']*)'\]",l[1])[int(g[2])] if l else '';r=difflib.SequenceMatcher(None,n(w),n(t)).ratio();m=n(w)
    print(('TROCADA? ' if r<.7 else 'ok ')+f'{c} {b} {r:.2f} | {t[:110]} | {T.get(m,m)[:110]}',flush=True)

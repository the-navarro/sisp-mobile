# Narrador do piloto, igual ao do Meia Verdade: Kokoro, pm_santa 60% + am_michael 40%,
# velocidade 0.9 e tom 2 semitons abaixo (asetrate + atempo). Frase inteira, sem cortes.
import subprocess,tempfile,soundfile as sf
from kokoro_onnx import Kokoro
# "Quem foi, como e por quê" (versão aprovada em 31/12/2026): a voz lê com reticências, que dão a
# entonação, e depois as pausas são ajustadas nos silêncios do próprio áudio. A tela não muda.
# A chave é o texto da tela, nunca o nome do arquivo: outro caso pode ter um arquivo com o mesmo nome.
QUEM='Você já tem tudo. Quem foi, como e por quê.'
FALADO={QUEM:'Você já tem tudo. Quem foi... como... e por quê.'}
# (início, fim, ritmo, pausa depois), em segundos; valem só para o texto acima
TRECHOS=((0,1.565,1,.25),(1.565,2.19,.87,.19),(2.19,2.72,.96,0),(2.72,None,.98,0))
def respiro(arq):
    fc=''
    for i,(x,y,r,p) in enumerate(TRECHOS):
        corte=f'start={x}'+(f':end={y}' if y else '')
        fc+=f'[0]atrim={corte},asetpts=N/SR/TB,atempo={r},afade=t=in:d=0.008'+(f',apad=pad_dur={p}' if p else '')+f'[s{i}];'
    fc+=''.join(f'[s{i}]' for i in range(len(TRECHOS)))+f'concat=n={len(TRECHOS)}:v=0:a=1'
    with tempfile.NamedTemporaryFile(suffix='.mp3') as t:
        subprocess.run(['ffmpeg','-y','-v','error','-i',arq,'-filter_complex',fc,'-ac','1','-b:a','128k',t.name],check=True)
        open(arq,'wb').write(open(t.name,'rb').read())

def gerar(itens,saida,santa=.6,semitons=2,modelo='kokoro-v1.0.onnx',vozes='voices-v1.0.bin'):
    k=Kokoro(modelo,vozes)
    voz=k.get_voice_style('pm_santa')*santa+k.get_voice_style('am_michael')*(1-santa)
    r=2**(-semitons/12)
    for nome,txt in itens:
        x,sr=k.create(FALADO.get(txt,txt),voice=voz,speed=0.9,lang='pt-br')
        with tempfile.NamedTemporaryFile(suffix='.wav') as w:
            sf.write(w.name,x,sr)
            af=(f'asetrate={int(sr*r)},aresample={sr},atempo={1/r:.5f},'
                'loudnorm=I=-16:TP=-1.5:LRA=7,aresample=44100,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,apad=pad_dur=0.25')
            subprocess.run(['ffmpeg','-y','-v','error','-i',w.name,'-af',af,'-ar','44100','-ac','1','-b:a','128k',f'{saida}/{nome}.mp3'],check=True)
        if txt==QUEM: respiro(f'{saida}/{nome}.mp3')

# Uso: python3 narrador.py <pasta com kokoro-v1.0.onnx e voices-v1.0.bin> <caso> [refazer]
# (pip install kokoro-onnx soundfile; modelos nas releases de github.com/thewh1teagle/kokoro-onnx)
# Os textos saem de casos/<caso>/cenas.js. Só gera o que falta; "refazer" gera tudo de novo.
# Frase que começa com aspas é fala de personagem e fica de fora.
if __name__=='__main__':
    import sys,re,json,pathlib
    aqui=pathlib.Path(__file__).resolve().parent;m=pathlib.Path(sys.argv[1]);d=aqui/'casos'/sys.argv[2]
    voz=(aqui/json.loads((d/'caso.json').read_text())['saida']).resolve()/'voz'
    bloco=(d/'cenas.js').read_text().split('Object.assign(CASO4.cenas,')[1]
    itens=[]
    for nome,lista in re.findall(r"(\w+):\[((?:\['\w+','[^']*'\],?)+)\]",bloco):
        itens+=[(f'cena_{nome}_{i}',t) for i,(_,t) in enumerate(re.findall(r"\['(\w+)','([^']*)'\]",lista)) if t and t[0]!='“']
    itens=[x for x in itens if 'refazer' in sys.argv or not (voz/(x[0]+'.mp3')).exists()]
    if itens: gerar(itens,str(voz),modelo=str(m/'kokoro-v1.0.onnx'),vozes=str(m/'voices-v1.0.bin'))
    print(len(itens),'cenas')

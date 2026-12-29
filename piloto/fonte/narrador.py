# Narrador do piloto, igual ao do Meia Verdade: Kokoro, pm_santa 60% + am_michael 40%,
# velocidade 0.9 e tom 2 semitons abaixo (asetrate + atempo). Frase inteira, sem cortes.
import subprocess,tempfile,soundfile as sf
from kokoro_onnx import Kokoro
# "Quem foi, como e por quê" mais pausado, sem gerar outra voz: um respiro depois de
# "foi" (aos 2,38 s do áudio) e a pergunta um pouco mais devagar.
def respiro(arq,ini=1.70,corte=2.38,pausa=0.28,ritmo=0.9):
    fc=(f'[0]atrim=0:{ini},asetpts=N/SR/TB[a];'
        f'[0]atrim={ini}:{corte},asetpts=N/SR/TB,atempo={ritmo},afade=t=out:st={(corte-ini)/ritmo-.015:.3f}:d=0.015,apad=pad_dur={pausa}[b];'
        f'[0]atrim={corte},asetpts=N/SR/TB,afade=t=in:d=0.015,atempo={ritmo}[c];[a][b][c]concat=n=3:v=0:a=1')
    with tempfile.NamedTemporaryFile(suffix='.mp3') as t:
        subprocess.run(['ffmpeg','-y','-v','error','-i',arq,'-filter_complex',fc,'-ac','1','-b:a','128k',t.name],check=True)
        open(arq,'wb').write(open(t.name,'rb').read())

def gerar(itens,saida,santa=.6,semitons=2,modelo='kokoro-v1.0.onnx',vozes='voices-v1.0.bin'):
    k=Kokoro(modelo,vozes)
    voz=k.get_voice_style('pm_santa')*santa+k.get_voice_style('am_michael')*(1-santa)
    r=2**(-semitons/12)
    for nome,txt in itens:
        x,sr=k.create(txt,voice=voz,speed=0.9,lang='pt-br')
        with tempfile.NamedTemporaryFile(suffix='.wav') as w:
            sf.write(w.name,x,sr)
            af=(f'asetrate={int(sr*r)},aresample={sr},atempo={1/r:.5f},'
                'loudnorm=I=-16:TP=-1.5:LRA=7,aresample=44100,adelay=250:all=1,apad=pad_dur=0.25')
            subprocess.run(['ffmpeg','-y','-v','error','-i',w.name,'-af',af,'-ar','44100','-ac','1','-b:a','128k',f'{saida}/{nome}.mp3'],check=True)
        if nome=='cena_f3_1': respiro(f'{saida}/{nome}.mp3')

# Uso: python3 narrador.py <pasta com kokoro-v1.0.onnx e voices-v1.0.bin>
# (pip install kokoro-onnx soundfile; modelos nas releases de github.com/thewh1teagle/kokoro-onnx)
# Os textos saem de cenas.js, ao lado deste arquivo.
if __name__=='__main__':
    import sys,re,pathlib
    aqui=pathlib.Path(__file__).parent;m=pathlib.Path(sys.argv[1])
    bloco=(aqui/'cenas.js').read_text().split('Object.assign(CASO4.cenas,')[1]
    itens=[]
    for nome,lista in re.findall(r"(\w+):\[((?:\['\w+','[^']*'\],?)+)\]",bloco):
        itens+=[(f'cena_{nome}_{i}',t) for i,(_,t) in enumerate(re.findall(r"\['(\w+)','([^']*)'\]",lista))]
    gerar(itens,str(aqui.parent/'voz'),modelo=str(m/'kokoro-v1.0.onnx'),vozes=str(m/'voices-v1.0.bin'))
    print(len(itens),'cenas')

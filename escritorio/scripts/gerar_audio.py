#!/usr/bin/env python3
"""Gera uma fala com Gemini TTS e entrega o MP3 já tratado (SISP).

Uso:
  export GEMINI_API_KEY="..."          # ou GEMINI_API_KEYS="chave1,chave2,..." (rodízio)
  python3 gerar_audio.py --texto "Delegado, lembrei de uma coisa." \
      --voz Gacrux --estilo "Voz de senhora idosa de 74 anos, trêmula, ao telefone" \
      --saida c6_r_iracema.mp3 [--delegada] [--lufs -16]

--delegada  também gera <nome>_a.mp3, trocando "Delegado" por "Delegada" no texto.
Falha com mensagem clara se não houver chave. Nunca escreve a chave em arquivo.
"""
import argparse, base64, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.request

MODELO = os.environ.get("GEMINI_TTS_MODEL", "gemini-2.5-flash-preview-tts")
URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODELO}:generateContent"
BASE = ("Voz limpa e seca, sem eco, sem música, sem ruído de fundo, sem efeito de telefone. "
        "Pronuncie 'Delegado' e 'Delegada' com o D bem claro. Fale números por extenso. "
        "Leia exatamente o texto, sem acrescentar nada e sem ler as indicações")

def chaves():
    lista = [c.strip() for c in os.environ.get("GEMINI_API_KEYS", "").split(",") if c.strip()]
    if os.environ.get("GEMINI_API_KEY", "").strip():
        lista.insert(0, os.environ["GEMINI_API_KEY"].strip())
    if not lista:
        sys.exit("ERRO: defina a variável de ambiente GEMINI_API_KEY (ou GEMINI_API_KEYS com várias chaves separadas por vírgula). "
                 "A chave vem de https://aistudio.google.com/apikey e não deve ser escrita em arquivo nem no chat.")
    return lista

def pede_audio(chave, estilo, texto, voz):
    prompt = f"Fale em português do Brasil. {estilo}. {BASE}: {texto}"
    corpo = {"contents": [{"parts": [{"text": prompt}]}],
             "generationConfig": {"responseModalities": ["AUDIO"],
                                  "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voz}}}}}
    req = urllib.request.Request(URL, json.dumps(corpo).encode(),
                                 {"x-goog-api-key": chave, "Content-Type": "application/json"})
    r = json.load(urllib.request.urlopen(req, timeout=120))
    return base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])  # PCM s16le 24 kHz mono

def gera_pcm(estilo, texto, voz, ks):
    i = 0
    while i < len(ks):
        for tent in range(4):
            try:
                return pede_audio(ks[i], estilo, texto, voz)
            except (KeyError, IndexError):          # resposta vazia: tentar de novo
                print("resposta vazia, repetindo...", file=sys.stderr); time.sleep(3)
            except urllib.error.HTTPError as e:
                corpo = e.read().decode(errors="ignore")
                if e.code == 429 and "PerDay" in corpo:
                    print(f"chave {i+1}: cota diária esgotada, passando para a próxima", file=sys.stderr); break
                if e.code in (400, 401, 403):
                    sys.exit(f"ERRO HTTP {e.code}: chave inválida ou pedido recusado: {corpo[:300]}")
                time.sleep(20 * (tent + 1))
            except Exception as e:                  # timeout/rede
                print("falha de rede/timeout:", str(e)[:80], file=sys.stderr); time.sleep(10)
        else:
            sys.exit("ERRO: falha repetida na geração.")
        i += 1
    sys.exit("ERRO: todas as chaves estão sem cota diária (a cota zera por volta das 05:00 no horário de Brasília).")

def trata(pcm, saida, lufs):
    with tempfile.NamedTemporaryFile(suffix=".pcm", delete=False) as f:
        f.write(pcm); raw = f.name
    af = ("silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
          "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
          f"loudnorm=I={lufs}:TP=-1.5:LRA=7,adelay=250:all=1,apad=pad_dur=0.25")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw,
                    "-af", af, "-ar", "44100", "-ac", "1", "-b:a", "128k", saida], check=True, stderr=subprocess.DEVNULL)
    os.remove(raw)

def mede(saida):
    o = subprocess.run(["ffmpeg", "-i", saida, "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    lu = re.findall(r"I:\s+(-?[\d.]+) LUFS", o)[-1]; pk = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", o)[-1]
    d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", saida],
                       capture_output=True, text=True).stdout.strip()
    print(f"{saida}: {float(d):.1f} s | {lu} LUFS | pico {pk} dBFS")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--texto", required=True); ap.add_argument("--voz", required=True)
    ap.add_argument("--estilo", required=True); ap.add_argument("--saida", required=True)
    ap.add_argument("--lufs", type=float, default=-16.0); ap.add_argument("--delegada", action="store_true")
    a = ap.parse_args(); ks = chaves()
    versoes = [(a.saida, a.texto)]
    if a.delegada:
        base, ext = os.path.splitext(a.saida)
        versoes.append((f"{base}_a{ext}", a.texto.replace("Delegado", "Delegada").replace("delegado", "delegada")))
    for saida, texto in versoes:
        trata(gera_pcm(a.estilo, texto, a.voz, ks), saida, a.lufs); mede(saida)

if __name__ == "__main__":
    main()

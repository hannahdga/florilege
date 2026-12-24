"""Gera os áudios que faltam de um idioma com Piper (voz sintética, gratuita, roda no computador).
Uso: python gerar-audio.py fr PASTA_DAS_VOZES [--refazer]    Requer: pip install piper-tts, ffmpeg e node."""
import json, pathlib, re, subprocess, sys, tempfile, wave
from concurrent.futures import ThreadPoolExecutor
from piper import PiperVoice, SynthesisConfig
VOZES = {"fr": ("fr_FR-siwis-medium", None), "it": ("it_IT-paola-medium", None), "es": ("es_ES-sharvard-medium", 1), "ru": ("ru_RU-natasha-medium", None)}
raiz = pathlib.Path(__file__).resolve().parent.parent
idioma, pasta = sys.argv[1], pathlib.Path(sys.argv[2]).resolve()
js = f"import c from './conteudo/{idioma}.js'; import {{chave,falados}} from './js/textos.js'; console.log(JSON.stringify(falados(c).map(t=>[chave(t),t])))"
itens = json.loads(subprocess.run(["node", "--input-type=module", "-e", js], cwd=raiz, capture_output=True, check=True).stdout.decode("utf-8"))
saida = raiz / "audio" / idioma; saida.mkdir(parents=True, exist_ok=True)
atuais = {k for k, _ in itens}
for velho in saida.glob("*.mp3"):
    if velho.stem not in atuais: velho.unlink()
faltam = [(k, t) for k, t in itens if "--refazer" in sys.argv or not (saida / f"{k}.mp3").exists()]
nome, falante = VOZES[idioma]; voz = PiperVoice.load(pasta / f"{nome}.onnx")
with tempfile.TemporaryDirectory() as tmp:
    def mp3(k):
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{tmp}/{k}.wav", "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,loudnorm=I=-18:TP=-2,apad=pad_dur=0.12", "-ac", "1", "-ar", "22050", "-b:a", "40k", "-map_metadata", "-1", str(saida / f"{k}.mp3")], check=True)
    with ThreadPoolExecutor(3) as ex:
        fila = []
        for k, t in faltam:
            t = re.sub(r"\s+([?!;:])", r"\1", t); t = t if t[-1] in ".?!" else t + "."
            with wave.open(f"{tmp}/{k}.wav", "wb") as w: voz.synthesize_wav(t, w, syn_config=SynthesisConfig(speaker_id=falante, length_scale=1.15))
            fila.append(ex.submit(mp3, k))
        for x in fila: x.result()
print(f"{idioma}: {len(faltam)} gerados, {len(itens)} no total")

# 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
# Transcribe clips/raw/*.mp4 → clips/subs/*.json (correr DESDE la carpeta clips/).
#   pip install faster-whisper   ·   cd ../clips && python /ruta/al/repo/edicion/transcribir.py
import json, sys, pathlib, wave, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel('deepdml/faster-whisper-large-v3-turbo-ct2', device='cpu', compute_type='int8', cpu_threads=4)
for f in sorted(pathlib.Path('raw').glob('*.mp4')):
    out = pathlib.Path('subs') / (f.stem + '.json')
    if out.exists(): continue
    wav = pathlib.Path('wav') / (f.stem + '.wav'); wav.parent.mkdir(exist_ok=True)
    if not wav.exists():
        import subprocess; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-ac', '1', '-ar', '16000', str(wav)], check=True)
    w = wave.open(str(pathlib.Path('wav') / (f.stem + '.wav')))
    audio = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    segs, info = m.transcribe(audio, language='es', word_timestamps=True, vad_filter=True, beam_size=5)
    data = [{'start': s.start, 'end': s.end, 'text': s.text.strip(), 'words': [{'w': w.word, 's': w.start, 'e': w.end} for w in s.words]} for s in segs]
    out.write_text(json.dumps(data, ensure_ascii=False, indent=1))
    print('ok', f.stem, flush=True)

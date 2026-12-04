import json, sys, pathlib, wave, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel('deepdml/faster-whisper-large-v3-turbo-ct2', device='cpu', compute_type='int8', cpu_threads=4)
for f in sorted(pathlib.Path('raw').glob('*.mp4')):
    out = pathlib.Path('subs') / (f.stem + '.json')
    if out.exists(): continue
    w = wave.open(str(pathlib.Path('wav') / (f.stem + '.wav')))
    audio = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    segs, info = m.transcribe(audio, language='es', word_timestamps=True, vad_filter=True, beam_size=5)
    data = [{'start': s.start, 'end': s.end, 'text': s.text.strip(), 'words': [{'w': w.word, 's': w.start, 'e': w.end} for w in s.words]} for s in segs]
    out.write_text(json.dumps(data, ensure_ascii=False, indent=1))
    print('ok', f.stem, flush=True)

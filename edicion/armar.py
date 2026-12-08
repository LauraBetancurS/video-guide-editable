# 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
"""Arma el video completo de la monitoria: inicio animado → clips → cierre animado.

Cada clip lleva:
  - el nombre de la persona en una barra Azul Icesi (los primeros segundos),
  - subtítulos (de clips/subs/<archivo>.json, transcritos con faster-whisper; correcciones en CORRECCIONES),
  - transición con la cenefa azul entre clips (clips/stinger/*.png).
Los clips verticales van centrados sobre fondo Azul Icesi. El audio se nivela (loudnorm).

    python3 edicion/armar.py --clips /ruta/a/clips      # salida: out/video-completo.mp4

Necesita: out/video.mp4 (inicio + cierre, `cd app && bun run render`), clips/raw/*.mp4, clips/subs/*.json,
clips/stinger/s000.png…, clips/fonts/PJS-500.ttf y PJS-800.ttf, y edicion/orden.tsv.
"""
import argparse, json, re, subprocess
from pathlib import Path
from PIL import ImageFont

ROOT = Path(__file__).resolve().parent.parent
RECORTES = json.loads((ROOT / 'edicion' / 'recortes.json').read_text(encoding='utf-8')) if (ROOT / 'edicion' / 'recortes.json').exists() else {}
FPS = 30
AZUL = '0x5454E9'
def cortes_animacion():
    """Dónde cortar out/video.mp4, a partir de los tiempos de data/lyrics.json (mismos cálculos que m1_inicio.ts):
    el inicio termina cuando la pantalla ya está negra; el cierre empieza 0,4 s antes de que vuelva el azul."""
    lines = json.loads((ROOT / 'data' / 'lyrics.json').read_text(encoding='utf-8'))['lines']
    fin = next(l for l in lines if 'quienes más te quieren' in l['text'])['end']
    gracias = next(l for l in lines if 'Gracias por enseñarnos' in l['text'])['start']
    return round(fin + 1.8 + 0.75, 3), round(gracias - 0.7 - 0.4, 3)

# Música de fondo: volumen en el inicio/cierre (ALTO) y debajo de las voces (BAJO), con rampas suaves
MUSICA_ALTO, MUSICA_BAJO, RAMPA = 0.75, 0.11, 1.6
ST_N, ST_CUBRE = 36, 19                 # la transición dura 36 cuadros; en el 19 la pantalla está toda azul
NOMBRE_DESDE, NOMBRE_HASTA = 0.7, 5.4   # cuándo se ve el nombre (s desde el inicio del clip)

# Palabras que el transcriptor suele escribir mal
CORRECCIONES = {
    r'\bElena\b': 'Helena', r'\bIcessi\b': 'Icesi', r'\bIcesy\b': 'Icesi', r'\bICESI\b': 'Icesi',
    r'Universidad de Icesi': 'Universidad Icesi', r'\bJohandy\b': 'Joandy', r'\bJohn Candy\b': 'Joandy', 'un hombre inolvidable': 'un nombre inolvidable', r'\bProf\. Helena': 'Profe Helena',
    # errores puntuales de la transcripción
    'a la ausencia': 'a la docencia', 'Rezas por inspirarme': 'Gracias por inspirarme',
    'va a estar muy agradecido': 'voy a estar muy agradecido', 'muchas religiones': 'muchas bendiciones',
    'a forzar otros caminos': 'a forjar otros caminos', 'lo persona, lo profesional': 'la persona, la profesional',
    'para las que necesites': 'para lo que necesites', 'bendiga hoy siempre': 'bendiga hoy y siempre', 'Hola L,': 'Hola, Hele,',
    'Hola mi propia Helena': 'Hola, mi profe Helena', 'para expresarlo mucho': 'para expresar lo mucho',
}

ENC = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', str(FPS),
       '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2']


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(f'ffmpeg falló:\n{" ".join(map(str, cmd))}\n{r.stderr[-3000:]}')


def dur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)]).decode())


def ass_time(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h}:{m:02d}:{s:05.2f}'


def corregir(s):
    for a, b in CORRECCIONES.items():
        s = re.sub(a, b, s)
    return s


def cues(words):
    """Agrupa palabras en subtítulos de máximo 2 líneas (~42 caracteres por línea)."""
    out, cur = [], []
    def flush():
        if cur:
            out.append([cur[0]['s'], cur[-1]['e'], corregir(''.join(w['w'] for w in cur).strip())])
            cur.clear()
    for i, w in enumerate(words):
        if cur:
            txt = ''.join(x['w'] for x in cur).strip()
            gap = w['s'] - cur[-1]['e']
            if len(txt) + len(w['w']) > 80 or gap > 0.8 or w['e'] - cur[0]['s'] > 6.5 or (re.search(r'[.?!]$', txt) and len(txt) > 28):
                flush()
        cur.append(w)
    flush()
    for i, c in enumerate(out):   # que cada uno dure un poco más, sin pisar al siguiente
        nxt = out[i + 1][0] if i + 1 < len(out) else c[1] + 2
        c[1] = min(max(c[1] + 0.35, c[0] + 1.0), nxt - 0.04)
    return out


def dos_lineas(s, maxc=42):
    if len(s) <= maxc:
        return s
    ws = s.split(' '); best, bi = 1e9, 1
    for i in range(1, len(ws)):
        a, b = ' '.join(ws[:i]), ' '.join(ws[i:])
        sc = abs(len(a) - len(b)) + (0 if re.search(r'[,.;:?!]$', a) else 6)
        if sc < best: best, bi = sc, i
    return ' '.join(ws[:bi]) + r'\N' + ' '.join(ws[bi:])


def hacer_ass(path, words, nombre, sub, fonts, invertido=False):
    f800 = ImageFont.truetype(str(fonts / 'PJS-800.ttf'), 60)
    f500 = ImageFont.truetype(str(fonts / 'PJS-500.ttf'), 36)
    rol = [x.strip() for x in sub.split(' / ') if x.strip()] if sub else []
    tw = 0.61 * max([f800.getlength(nombre)] + [f500.getlength(r) for r in rol])   # libass dibuja el texto al ~61% del ancho que mide PIL
    h = 104 + 42 * len(rol)
    x0, y1 = 96, 826
    y0 = y1 - h
    x1 = x0 + 64 + tw + 56
    a, b = ass_time(NOMBRE_DESDE), ass_time(NOMBRE_HASTA)
    caja, tinta, tinta_rol = ('&HFFFFFF&', '\\c&HE95454&', '\\c&HE95454&') if invertido else ('&HE95454&', '', '')
    L = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1920', 'PlayResY: 1080', 'WrapStyle: 2', 'ScaledBorderAndShadow: yes', '',
         '[V4+ Styles]',
         'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
         'Style: Sub,Plus Jakarta Sans Medium,52,&H00FFFFFF,&H00FFFFFF,&H26E95454,&H26E95454,0,0,0,0,100,100,0,0,3,14,0,2,200,200,60,1',
         'Style: Caja,Plus Jakarta Sans ExtraBold,60,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1',
         'Style: Nombre,Plus Jakarta Sans ExtraBold,60,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,1,0,0,0,1',
         'Style: Rol,Plus Jakarta Sans Medium,36,&H0060EBE4,&H0060EBE4,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,1,0,0,0,1',
         '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
    if nombre:
        rect = lambda xa, ya, xb, yb: f'm {xa} {ya} l {xb} {ya} l {xb} {yb} l {xa} {yb}'
        # barra azul que se despliega de izquierda a derecha
        L.append(f'Dialogue: 0,{a},{b},Caja,,0,0,0,,{{\\pos(0,0)\\c{caja}\\fad(0,350)\\clip({x0},{y0},{x0 + 1},{y1})\\t(0,500,0.6,\\clip({x0},{y0},{x1},{y1}))\\p1}}{rect(x0, y0, x1, y1)}{{\\p0}}')
        # acento amarillo a la izquierda
        L.append(f'Dialogue: 1,{a},{b},Caja,,0,0,0,,{{\\pos(0,0)\\c&H60EBE4&\\fad(150,350)\\p1}}{rect(x0, y0, x0 + 14, y1)}{{\\p0}}')
        # cenefa pequeña debajo (barras que engrosan)
        xs, bars = x0, ''
        for i in range(9):
            w = 4 + i * 3
            bars += ' ' + rect(xs, y1 + 14, xs + w, y1 + 24); xs += w + 6
        L.append(f'Dialogue: 1,{ass_time(NOMBRE_DESDE + 0.3)},{b},Caja,,0,0,0,,{{\\pos(0,0)\\c&HFFFFFF&\\fad(300,350)\\p1}}{bars.strip()}{{\\p0}}')
        ty = y0 + 74
        L.append(f'Dialogue: 2,{ass_time(NOMBRE_DESDE + 0.15)},{b},Nombre,,0,0,0,,{{\\move({x0 + 36},{ty},{x0 + 64},{ty},0,450)\\fad(300,350){tinta}}}{nombre}')
        for i, r in enumerate(rol):
            yy = ty + 44 + 42 * i
            L.append(f'Dialogue: 2,{ass_time(NOMBRE_DESDE + 0.3 + 0.1 * i)},{b},Rol,,0,0,0,,{{\\move({x0 + 36},{yy},{x0 + 64},{yy},0,450)\\fad(300,350){tinta_rol}}}{r}')
    for s, e, t in cues(words):
        L.append(f'Dialogue: 0,{ass_time(s)},{ass_time(e)},Sub,,0,0,0,,{{\\fad(120,120)}}{dos_lineas(t)}')
    path.write_text('\n'.join(L) + '\n', encoding='utf-8')


def FOLD(x):
    import unicodedata
    x = re.sub(r'[\u0300-\u036f]', '', unicodedata.normalize('NFD', x)).lower()
    return re.sub(r'[^a-z0-9ñ]', '', x)


def tramos(words, recortes, total):
    """Convierte [["frase inicial", "frase final"], ...] en tramos (inicio, fin, i0, i1) del archivo original."""
    if not recortes:
        return [(0.0, total, 0, len(words) - 1)]
    toks = [FOLD(w['w']) for w in words]
    def buscar(frase, desde, final=False):
        q = [FOLD(x) for x in frase.split() if FOLD(x)]
        for i in range(desde, len(toks) - len(q) + 1):
            if toks[i:i + len(q)] == q:
                return i + len(q) - 1 if final else i
        raise SystemExit(f'no encontré "{frase}" en la transcripción')
    out, desde = [], 0
    for ini, fin in recortes:
        i0 = buscar(ini, desde)
        nq = lambda s: len([x for x in s.split() if FOLD(x)])
        i1 = buscar(fin, max(i0, i0 + nq(ini) - nq(fin)), final=True); desde = i1 + 1
        prev_e = words[i0 - 1]['e'] if i0 > 0 else 0.0
        next_s = words[i1 + 1]['s'] if i1 + 1 < len(words) else total
        s0 = max(prev_e + 0.03, words[i0]['s'] - 0.25, 0.0)
        s1 = min(next_s - 0.03, words[i1]['e'] + 0.4, total)
        out.append((s0, s1, i0, i1))
    s0, _, i0, i1 = out[-1]
    next_s = words[i1 + 1]['s'] if i1 + 1 < len(words) else total
    out[-1] = (s0, min(next_s - 0.03, words[i1]['e'] + 0.85, total), i0, i1)
    return out


def leer_orden():
    grupos = []
    for line in (ROOT / 'edicion' / 'orden.tsv').read_text(encoding='utf-8').splitlines():
        if not line.strip() or line.startswith('#'): continue
        p = line.split('\t')
        if p[0].startswith('+'):
            grupos[-1]['files'].append(p[0][1:])
        else:
            grupos.append({'files': [p[0]], 'nombre': '' if len(p) > 1 and p[1].strip() == '-' else (p[1] if len(p) > 1 else p[0]), 'sub': p[2] if len(p) > 2 else ''})
    return grupos


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--clips', default=str(ROOT.parent / 'clips'))
    ap.add_argument('--musica', default=None, help='mp3 de fondo (por defecto clips/musica.mp3 si existe)')
    ap.add_argument('--solo', type=int, nargs='*', help='armar solo estos clips (1 = el primero), para revisar')
    a = ap.parse_args()
    CL = Path(a.clips); fonts = CL / 'fonts'
    tmp = CL / 'tmp'; tmp.mkdir(exist_ok=True)
    video = ROOT / 'out' / 'video.mp4'
    grupos = leer_orden()
    partes = []

    # inicio (termina en negro) y cierre (empieza en negro → azul), sin sonido
    INTRO_FIN, OUTRO_INICIO = cortes_animacion()
    cortes = {'00_inicio': ['-i', str(video), '-t', str(INTRO_FIN)], '99_cierre': ['-ss', str(OUTRO_INICIO), '-i', str(video)]}
    for nombre, args in cortes.items():
        out = tmp / f'{nombre}.mp4'
        if not out.exists():
            run(['ffmpeg', '-y', '-v', 'error', *args, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
                 '-map', '0:v', '-map', '1:a', '-shortest', *ENC, str(out)])
    partes.append(tmp / '00_inicio.mp4')

    n = len(grupos)
    for gi, g in enumerate(grupos):
        if a.solo and gi + 1 not in a.solo: continue
        out = tmp / f'{gi + 1:02d}.mp4'
        primero, ultimo = gi == 0, gi == n - 1
        # un archivo por persona; de él se toman los tramos de edicion/recortes.json (o todo si no hay)
        f = g['files'][0]
        src = CL / 'raw' / f'{f}.mp4'
        allw = [w for seg in json.loads((CL / 'subs' / f'{f}.json').read_text(encoding='utf-8')) for w in seg['words']]
        tr = tramos(allw, RECORTES.get(f), dur(src))
        words, off = [], 0.0
        for s0, s1, i0, i1 in tr:
            words += [{'w': w['w'], 's': w['s'] - s0 + off, 'e': w['e'] - s0 + off} for w in allw[i0:i1 + 1]]
            off += s1 - s0
        N = int(off * FPS)
        D = N / FPS
        ass = tmp / f'{gi + 1:02d}.ass'
        antes = ass.read_text(encoding='utf-8') if ass.exists() else None
        wh = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', str(src)]).decode().split(',')
        hacer_ass(ass, words, g['nombre'], g['sub'], fonts, invertido=int(wh[1]) > int(wh[0]))
        firma = tmp / f'{gi + 1:02d}.firma'
        clave = f + '|' + json.dumps([t[:2] for t in tr]) + f'|{primero}|{ultimo}'
        if out.exists() and antes == ass.read_text(encoding='utf-8') and firma.exists() and firma.read_text() == clave:
            print(f'[{gi + 1}/{n}] {g["nombre"] or f}: sin cambios ({D:.1f} s)', flush=True)
            partes.append(out); continue
        firma.write_text(clave)
        # filtros: cortar los tramos, unirlos (audio con micro-fundidos para que no chasquee) y normalizar a 1920x1080
        K = len(tr)
        fc = [f'[0:v]split={K}' + ''.join(f'[vs{i}]' for i in range(K)), f'[0:a]asplit={K}' + ''.join(f'[as{i}]' for i in range(K))]
        for i, (s0, s1, _, _) in enumerate(tr):
            fc.append(f'[vs{i}]trim=start={s0:.3f}:end={s1:.3f},setpts=PTS-STARTPTS[v{i}]')
            fc.append(f'[as{i}]atrim=start={s0:.3f}:end={s1:.3f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,'
                      f'afade=t=in:d=0.04,afade=t=out:st={max(0, s1 - s0 - 0.08):.3f}:d=0.08[a{i}]')
        fc.append(''.join(f'[v{i}][a{i}]' for i in range(K)) + f'concat=n={K}:v=1:a=1[vraw][ac]')
        fc.append(f'[vraw]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color={AZUL},setsar=1,fps={FPS},format=yuv420p[vc]')
        ins = [src]
        assp = str(ass).replace(':', r'\:')
        fc.append(f"[vc]ass='{assp}':fontsdir='{fonts}'[vs]")
        fc.append(f'[ac]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,afade=t=in:d=0.15,afade=t=out:st={D - 0.35}:d=0.35,apad,atrim=0:{D}[ao]')
        print(f'[{gi + 1}/{n}] {g["nombre"]} ({D:.1f} s)', flush=True)
        # paso 1: clip normalizado + nombre + subtítulos + audio nivelado
        base = tmp / f'{gi + 1:02d}_base.mp4'
        cmd = ['ffmpeg', '-y', '-v', 'error']
        for f in ins: cmd += ['-i', str(f)]
        cmd += ['-filter_complex', ';'.join(fc), '-map', '[vs]', '-map', '[ao]', '-frames:v', str(N),
                '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '12', '-pix_fmt', 'yuv420p', '-r', str(FPS), '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-ac', '2', str(base)]
        run(cmd)
        # paso 2: transiciones (en un paso aparte: junto con loudnorm el overlay se desincronizaba)
        fc, stin, cur, k = [], [], '0:v', 1
        if not primero:   # la cenefa se abre al empezar
            stin += ['-framerate', str(FPS), '-start_number', str(ST_CUBRE), '-i', str(CL / 'stinger' / 's%03d.png')]
            fc.append(f'[{k}:v]format=rgba[sh]'); fc.append(f'[{cur}][sh]overlay=eof_action=pass[vh]'); k += 1
        else:
            fc.append(f'[{cur}]fade=t=in:st=0:d=0.6[vh]')
        cur = 'vh'
        if not ultimo:    # y se cierra al terminar
            stin += ['-framerate', str(FPS), '-i', str(CL / 'stinger' / 's%03d.png')]
            fc.append(f'[{k}:v]trim=end_frame={ST_CUBRE},format=rgba,setpts=PTS-STARTPTS+{(N - ST_CUBRE) / FPS}/TB[st]')
            fc.append(f'[{cur}][st]overlay=eof_action=pass,format=yuv420p[vt]')
        else:
            fc.append(f'[{cur}]fade=t=out:st={D - 0.8}:d=0.8,format=yuv420p[vt]')
        run(['ffmpeg', '-y', '-v', 'error', '-i', str(base), *stin, '-filter_complex', ';'.join(fc), '-map', '[vt]', '-map', '0:a',
             '-frames:v', str(N), *ENC[:10], '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', str(out)])
        base.unlink()
        partes.append(out)

    partes.append(tmp / '99_cierre.mp4')
    lst = tmp / 'lista.txt'
    lst.write_text(''.join(f"file '{p}'\n" for p in partes))
    final = ROOT / 'out' / ('video-completo.mp4' if not a.solo else 'video-prueba.mp4')
    voz = tmp / 'sin_musica.mp4'
    run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c', 'copy', str(voz)])
    musica = Path(a.musica) if a.musica else CL / 'musica.mp3'
    if musica.exists():
        D = dur(voz)
        ti = dur(partes[0])                      # termina el inicio
        to = D - dur(partes[-1])                 # empieza el cierre
        k = f"max(clip(({ti}+{RAMPA / 2}-t)/{RAMPA},0,1),clip((t-({to}-{RAMPA / 2}))/{RAMPA},0,1))"
        fc = (f"[1:a]atrim=0:{D},asetpts=PTS-STARTPTS,loudnorm=I=-20:TP=-2:LRA=11,aresample=48000,aformat=channel_layouts=stereo,"
              f"volume=eval=frame:volume='{MUSICA_BAJO}+({MUSICA_ALTO}-{MUSICA_BAJO})*{k}',"
              f"afade=t=in:d=1.5,afade=t=out:st={D - 4}:d=4[m];"
              f"[0:a][m]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]")
        run(['ffmpeg', '-y', '-v', 'error', '-i', str(voz), '-stream_loop', '-1', '-i', str(musica), '-filter_complex', fc,
             '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', str(final)])
    else:
        run(['ffmpeg', '-y', '-v', 'error', '-i', str(voz), '-c', 'copy', '-movflags', '+faststart', str(final)])
    print(f'listo: {final} ({dur(final) / 60:.1f} min)')


if __name__ == '__main__':
    main()

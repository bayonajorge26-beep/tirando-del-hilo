# Montaje final de «Las Abducciones Me Aterran…»
# 1) mete el metraje real en las ventanas reservadas (tl_<parte>.json -> clips) de cada bloque
# 2) normaliza intro y CTA y lo une todo en orden (intro · caso 1 · CTA · casos 2-5 · cierre)
# 3) mezcla: voz + efectos + audio de intro/CTA + música ElevenLabs de Rusia (una pista por bloque, sin repetir),
#    constante a ~20 dB bajo la voz y sin ducking; master -16 LUFS.
# Uso: python3 final.py <carpeta_clips> <carpeta_musica> <salida.mp4>
import subprocess, sys, json, os, numpy as np
CLIPS, MUS, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
OUTD = '/tmp/out'; TMP = '/tmp/final'; SR = 48000; os.makedirs(TMP, exist_ok=True)
INTRO = '/mnt/project-files/abducciones_me_aterran/Abducciones_intro_v2.mp4'; CTA = '../../../cta/CTA_Suscribete_TDH_v7.mp4'
ORDEN = ['intro', '01a_schirmer', '01b_schirmer', 'cta', '02_godfrey', '03_llanca', '04_allagash', '05_andreasson', '06_cierrep']
VENC = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', '30']
AENC = ['-c:a', 'pcm_s16le', '-ar', str(SR), '-ac', '2']
def run(c): subprocess.run(c, check=True)
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
X, Y, CW, CH = 320, 150, 1280, 720  # = CLIPR de escenas.js
segs = []
for p in ORDEN:
    o = f'{TMP}/{p}.mkv'
    if p in ('intro', 'cta'):
        src = INTRO if p == 'intro' else CTA
        if not os.path.exists(o): run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', 'scale=1920:1080,fps=30,format=yuv420p', '-af', 'aresample=48000', *VENC, *AENC, o])
        segs.append(o); continue
    src = f'{OUTD}/{p}.mkv'; tl = json.load(open(f'/tmp/fr/tl_{p}.json'))
    cl = [c for c in tl['clips'] if os.path.exists(f"{CLIPS}/{c['id']}.mp4")]
    for c in tl['clips']:
        if c not in cl: print('FALTA CLIP', c['id'])
    if not cl: segs.append(src); continue
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', src]; fc = []; last = '0:v'
    for i, c in enumerate(cl):
        f = f"{CLIPS}/{c['id']}.mp4"; L = dur(f); d = c['d']; sp = max(1.0, d / L)
        cmd += ['-i', f]
        # vídeo del clip estirado si hace falta (cámara lenta suave) + empuje lento de cámara, para que las fotos fijas se muevan
        fc.append(f"[{i+1}:v]setpts={sp:.4f}*(PTS-STARTPTS),fps=30,scale={CW*1.08:.0f}:{CH*1.08:.0f},"
                  f"crop={CW}:{CH}:'(iw-{CW})/2+ (iw-{CW})/2*(t/{d:.2f}-0.5)':'(ih-{CH})/2',"
                  f"fade=t=in:st=0:d=0.3,fade=t=out:st={d-0.3:.2f}:d=0.3,trim=0:{d:.3f},setpts=PTS+{c['t']:.3f}/TB[c{i}]")
        fc.append(f"[{last}][c{i}]overlay={X}:{Y}:eof_action=pass:enable='between(t,{c['t']:.3f},{c['t']+d:.3f})'[v{i}]"); last = f'v{i}'
    o = f'{TMP}/{p}_clips.mkv'
    run(cmd + ['-filter_complex', ';'.join(fc), '-map', f'[{last}]', '-map', '0:a', *VENC, '-c:a', 'copy', o]); segs.append(o)
with open(f'{TMP}/lista.txt', 'w') as fh:
    for s in segs: fh.write(f"file '{s}'\n")
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{TMP}/lista.txt', '-map', '0:v', '-c:v', 'copy', f'{TMP}/video.mkv'])
T0 = {}; t = 0.0
for p, s in zip(ORDEN, segs): T0[p] = t; t += dur(s)
TOTAL = dur(f'{TMP}/video.mkv'); N = int(TOTAL * SR); print('T0', {k: round(v, 2) for k, v in T0.items()}, 'total', round(TOTAL, 2))
json.dump(T0, open(f'{TMP}/t0.json', 'w'))
def load(f, af=None, ss=None, tt=None):
    c = ['ffmpeg', '-v', 'error']
    if ss is not None: c += ['-ss', str(ss)]
    if tt is not None: c += ['-t', str(tt)]
    c += ['-i', f]
    if af: c += ['-af', af]
    c += ['-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.check_output(c), np.float32).reshape(-1, 2).copy()
def save(x, p): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', p], input=np.ascontiguousarray(x, np.float32).tobytes(), check=True)
def lufs(x):
    p = f'{TMP}/m.wav'; save(x, p)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(r[r.rfind('I:'):].split()[1])
def put(buf, x, tt, g=1.0):
    i = int(round(tt * SR)); j = min(N, i + len(x))
    if j > i: buf[i:j] += x[:j - i] * g
voz = np.zeros((N, 2), np.float32)
for p, s in zip(ORDEN, segs): put(voz, load(s), T0[p])  # audio de cada bloque (voz + efectos ya mezclados), intro y CTA
LV = lufs(voz); print('voz', LV)
# una pista distinta por bloque (biblioteca de Rusia, ElevenLabs), tramo estable [a,b] como en Rusia
FLAT = 'highpass=f=35,dynaudnorm=f=500:g=31:p=0.5:m=10,acompressor=threshold=-22dB:ratio=4:attack=10:release=400,alimiter=limit=0.4:attack=3:release=200'
CAMAS = [('00_intro', 28, 110, 0, T0['01a_schirmer']),
         ('01_petrozavodsk', 15, 112, T0['01a_schirmer'], T0['cta'] + 1.5),
         ('02_dalnegorsk', 10, 110, T0['02_godfrey'] - 0.5, T0['03_llanca']),
         ('03_pereslavl', 4, 112, T0['03_llanca'], T0['04_allagash']),
         ('04_mir', 15, 112, T0['04_allagash'], T0['05_andreasson']),
         ('05_voronezh', 35, 100, T0['05_andreasson'], T0['06_cierrep']),
         ('06_cierre', 12, 92, T0['06_cierrep'], TOTAL)]
XF = 4.0; FADE = 3.0; DEBAJO = 20.0
bed = np.zeros((N, 2), np.float32)
for k, (pista, a, b, t0, t1) in enumerate(CAMAS):
    x = load(os.path.join(MUS, pista + '.mp3'), FLAT, a, b - a)[int(2 * SR):]
    first, last = k == 0, k == len(CAMAS) - 1
    s0 = t0 if first else t0 - FADE / 2; s1 = t1 if last else t1 + FADE / 2; L = int((s1 - s0) * SR)
    n = int(XF * SR); w = np.sqrt(np.linspace(0, 1, n))[:, None]; y = x.copy()
    while len(y) < L: y = np.concatenate([y[:-n], y[-n:] * w[::-1] + x[:n] * w, x[n:]])
    y = y[:L]
    fi = int((1.5 if first else FADE) * SR); fo = int((5.0 if last else FADE) * SR)
    y[:fi] *= np.sqrt(np.linspace(0, 1, fi))[:, None]; y[-fo:] *= np.sqrt(np.linspace(1, 0, fo))[:, None]
    g = 10 ** ((LV - DEBAJO - lufs(y[fi:-fo])) / 20); put(bed, y, s0, g); print(pista, round(s0, 1), round(s1, 1))
mix = voz + bed; save(mix, f'{TMP}/mix.wav')
r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f'{TMP}/mix.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
G = -16 - float(r[r.rfind('I:'):].split()[1]) + 0.15
run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/video.mkv', '-i', f'{TMP}/mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
     '-af', f'volume={G:.2f}dB,alimiter=limit=0.74:attack=5:release=50:level=0,aresample={SR}', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', OUT])
print('OK', OUT)

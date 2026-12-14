# Mezcla final de «Rusia Me Aterra…»: voz + efectos del montaje + música y ambientes de fondo muy bajos.
# Uso: python3 mezcla.py <video_unido.mkv> <carpeta_audio> <salida.mp4>
#   carpeta_audio/musica/*.mp3 y carpeta_audio/efectos/*.mp3 (bajados de incompetech y Pixabay)
# La música va con ducking bajo la voz; los ambientes, aún más bajos. Master a -16 LUFS.
import subprocess, sys, json, os, glob
V, A, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
VOZ = '../voz/'
PARTES = ['00_intro', '01a_petrozavodsk', '01b_petrozavodsk', 'cta', '02_dalnegorsk', '03_pereslavl', '04_mir', '05_voronezh', '06_cierre']
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
D = {p: dur(f'/tmp/out/{p}.mkv') for p in PARTES}
T0 = {}; acc = 0
for p in PARTES: T0[p] = acc; acc += D[p]
TOTAL = acc
def lufs(f):  # sonoridad integrada de la pista, para dejar cada cama al nivel objetivo
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(r[r.rfind('I:'):].split()[1])
def m(name):  # busca un archivo de música o efecto por trozo de nombre
    for f in glob.glob(os.path.join(A, '**', '*.mp3'), recursive=True) + glob.glob(os.path.join(A, '**', '*.wav'), recursive=True):
        if name.lower() in os.path.basename(f).lower(): return f
    return None
# (archivo, inicio, fin, nivel objetivo en LUFS antes del master, fade in, fade out)
# La voz sale a ≈ -22,7 LUFS antes del master (+6,6 dB después): -34 deja la música en ≈ -27 sin voz y más baja con el ducking.
MUS = [
    ('Gathering_Darkness', 0, T0['00_intro'] + D['00_intro'], -34, 1.5, 3),
    ('Ice_Flow', T0['01a_petrozavodsk'], T0['cta'], -34, 4, 4),
    ('Unseen_Horrors', T0['02_dalnegorsk'], T0['03_pereslavl'] + 2, -34, 4, 4),
    ('Dark_Fog', T0['03_pereslavl'], T0['04_mir'] + 2, -34, 4, 4),
    ('Lightless_Dawn', T0['04_mir'], T0['05_voronezh'] + 2, -34, 4, 4),
    ('Gathering_Darkness', T0['05_voronezh'], T0['06_cierre'] + 2, -34, 4, 4),
    ('Ossuary_6', T0['06_cierre'], T0['06_cierre'] + 112, -34, 4, 4),
    ('Heartbreaking', T0['06_cierre'] + 110, TOTAL, -31, 2, 3),
]
AMB = [  # ambientes de fondo, todavía más bajos
    ('lago', T0['01a_petrozavodsk'], T0['01a_petrozavodsk'] + 40, -40),
    ('ciudad', T0['01a_petrozavodsk'] + 40, T0['cta'], -42),
    ('viento', T0['02_dalnegorsk'], T0['03_pereslavl'], -40),
    ('radar', T0['03_pereslavl'], T0['03_pereslavl'] + 75, -42),
    ('onda', T0['03_pereslavl'] + 75, T0['04_mir'], -44),
    ('nave', T0['04_mir'], T0['05_voronezh'], -40),
    ('ciudad', T0['05_voronezh'], T0['06_cierre'], -43),
]
ins = ['-i', V]; filt = []; labels = []
def add(f, a, b, g, fi, fo, tag):
    if not f: print('FALTA', tag); return
    if tag in dict((x[0], 1) for x in MUS): g = g - lufs(f)  # nivel objetivo -> ganancia
    i = 1 + ins.count('-stream_loop'); ins.extend(['-stream_loop', '-1', '-i', f]); L = b - a
    filt.append(f'[{i}:a]atrim=0:{L:.3f},asetpts=N/SR/TB,aresample=48000,aformat=channel_layouts=stereo,volume={g}dB,afade=t=in:d={fi},afade=t=out:st={max(0, L - fo):.3f}:d={fo},adelay={int(a * 1000)}|{int(a * 1000)}[m{i}]')
    labels.append(f'[m{i}]')
for n, a, b, g, fi, fo in MUS: add(m(n), a, b, g, fi, fo, n)
for n, a, b, g in AMB: add(m(n), a, b, g, 3, 3, n)
n = len(labels)
filt.append(f'{"".join(labels)}amix=inputs={n}:normalize=0:duration=longest,atrim=0:{TOTAL:.3f}[bed]')
# ducking: la voz (pista del vídeo) comprime la cama de fondo
filt.append('[0:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[vx][sc]')
filt.append('[bed][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400:makeup=1[duck]')
filt.append('[vx][duck]amix=inputs=2:normalize=0:duration=first[mix]')
fc = ';'.join(filt)
def run(extra, out):
    return subprocess.run(['ffmpeg', '-y', '-hide_banner', '-nostats', *ins, '-filter_complex', fc + extra, *out], capture_output=True, text=True)
# pasada 1: medir
r = run(';[mix]loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json[o]', ['-map', '[o]', '-f', 'null', '-'])
assert '"input_i"' in r.stderr, r.stderr[-3000:]
js = r.stderr[r.stderr.rfind('{'):r.stderr.rfind('}') + 1]; me = json.loads(js)
ln = f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={me['input_i']}:measured_TP={me['input_tp']}:measured_LRA={me['input_lra']}:measured_thresh={me['input_thresh']}:offset={me['target_offset']}:linear=true"
r = run(f';[mix]{ln},aresample=48000[o]', ['-map', '0:v', '-map', '[o]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-maxrate', '2200k', '-bufsize', '4400k', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT])
print(r.stderr[-2000:] or 'OK', OUT)

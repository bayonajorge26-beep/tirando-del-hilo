# Remezcla de «Rusia Me Aterra…» con la música de ElevenLabs Music (una pista de 2 min por bloque).
# Música leve y CONSTANTE: tramo estable de cada pista, aplanado (dynaudnorm + compresor + limitador),
# en bucle con fundido cruzado, a un nivel fijo ~20 dB bajo la voz y SIN ducking. Master -16 LUFS.
# Rehace el audio desde la voz (voz/*.mp3), los efectos (sfx.py -> /tmp/fr/sfx_<parte>.wav) y el audio del CTA,
# y lo pone sobre el vídeo final ya renderizado (copia el vídeo, no lo recodifica).
# Uso: python3 mezcla_elevenlabs.py <video_final.mp4> <carpeta_musica> <salida.mp4>
import subprocess, sys, json, os, numpy as np
V, MUS, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
VOZ = '../voz/'; CTA = '../../../cta/CTA_Suscribete_TDH_v7.mp4'; SR = 48000; TMP = '/tmp/mezcla_el'
os.makedirs(TMP, exist_ok=True)
# Inicio de cada parte en el vídeo final (medido por correlación de la voz con el audio del render)
T0 = {'00_intro': 0.0, '01a_petrozavodsk': 62.56, '01b_petrozavodsk': 200.08, 'cta': 357.2, '02_dalnegorsk': 370.505,
      '03_pereslavl': 620.745, '04_mir': 868.425, '05_voronezh': 1071.705, '06_cierre': 1353.785}
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
TOTAL = dur(V); N = int(TOTAL * SR)
def load(f, af=None, ss=None, t=None):
    cmd = ['ffmpeg', '-v', 'error']
    if ss is not None: cmd += ['-ss', str(ss)]
    if t is not None: cmd += ['-t', str(t)]
    cmd += ['-i', f]
    if af: cmd += ['-af', af]
    cmd += ['-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.check_output(cmd), np.float32).reshape(-1, 2).copy()
def lufs(x):
    p = f'{TMP}/m.wav'; save(x, p)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(r[r.rfind('I:'):].split()[1])
def save(x, p):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', p], input=np.ascontiguousarray(x, np.float32).tobytes(), check=True)
def put(buf, x, t, g=1.0):
    i = int(round(t * SR)); j = min(N, i + len(x))
    if j > i: buf[i:j] += x[:j - i] * g
# --- voz + efectos + CTA ---
voz = np.zeros((N, 2), np.float32)
for p, t in T0.items():
    if p == 'cta': put(voz, load(CTA), t); continue
    put(voz, load(VOZ + p + '.mp3'), t)
    s = f'/tmp/fr/sfx_{p}.wav'
    if os.path.exists(s): put(voz, load(s), t)
    else: print('FALTAN EFECTOS', p)
LV = lufs(voz); print('voz', LV)
# --- camas de música: (pista, tramo estable [a,b] s, inicio, fin) ---
FLAT = 'highpass=f=35,dynaudnorm=f=500:g=31:p=0.5:m=10,acompressor=threshold=-22dB:ratio=4:attack=10:release=400,alimiter=limit=0.4:attack=3:release=200'
CAMAS = [('00_intro', 28, 110, 0, T0['01a_petrozavodsk']),
         ('01_petrozavodsk', 15, 112, T0['01a_petrozavodsk'], T0['cta'] + 1.5),
         ('02_dalnegorsk', 10, 110, T0['02_dalnegorsk'] - 0.5, T0['03_pereslavl']),
         ('03_pereslavl', 4, 112, T0['03_pereslavl'], T0['04_mir']),
         ('04_mir', 15, 112, T0['04_mir'], T0['05_voronezh']),
         ('05_voronezh', 35, 100, T0['05_voronezh'], T0['06_cierre']),
         ('06_cierre', 12, 92, T0['06_cierre'], TOTAL)]
XF = 4.0; FADE = 3.0; DEBAJO = 20.0  # fundido del bucle, fundido entre bloques, dB bajo la voz
bed = np.zeros((N, 2), np.float32)
for k, (pista, a, b, t0, t1) in enumerate(CAMAS):
    x = load(os.path.join(MUS, pista + '.mp3'), FLAT, a, b - a)
    x = x[int(2 * SR):]  # el arranque del dynaudnorm/limitador
    first, last = k == 0, k == len(CAMAS) - 1
    s0 = t0 if first else t0 - FADE / 2; s1 = t1 if last else t1 + FADE / 2; L = int((s1 - s0) * SR)
    n = int(XF * SR); w = np.sqrt(np.linspace(0, 1, n))[:, None]; y = x.copy()
    while len(y) < L: y = np.concatenate([y[:-n], y[-n:] * w[::-1] + x[:n] * w, x[n:]])
    y = y[:L]
    fi = int((1.5 if first else FADE) * SR); fo = int((5.0 if last else FADE) * SR)
    y[:fi] *= np.sqrt(np.linspace(0, 1, fi))[:, None]; y[-fo:] *= np.sqrt(np.linspace(1, 0, fo))[:, None]
    g = 10 ** ((LV - DEBAJO - lufs(y[fi:-fo])) / 20); put(bed, y, s0, g); print(pista, round(s0, 1), round(s1, 1))
mix = voz + bed; save(mix, f'{TMP}/mix.wav')
# --- master -16 LUFS: ganancia fija + limitador (loudnorm lineal no cabe por los picos y en dinámico bombea la música) ---
r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f'{TMP}/mix.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
G = -16 - float(r[r.rfind('I:'):].split()[1]) + 0.15
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-i', f'{TMP}/mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                '-af', f'volume={G:.2f}dB,alimiter=limit=0.74:attack=5:release=50:level=0,aresample={SR}', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', OUT], check=True)
print('OK', OUT)

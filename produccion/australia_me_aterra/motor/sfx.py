# Efectos muy bajos con los whooshes reales de Jorge (assets/sonidos). Uso: python3 sfx.py <parte>
# Lee la línea de tiempo /tmp/fr/tl_<parte>.json (escenas, sellos, cifras grandes, notas) que genera tl.mjs.
import numpy as np, wave, json, sys, subprocess
P=sys.argv[1]; SND='../../../assets/sonidos/'
TL=json.load(open(f'/tmp/fr/tl_{P}.json'))
D=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'../voz/{P}.mp3']))
SR=44100; N=int(SR*D)+SR; out=np.zeros(N)
def rd(n):
    w=wave.open(SND+n+'.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    if w.getnchannels()==2: x=x.reshape(-1,2).mean(1)
    if w.getframerate()!=SR: x=np.interp(np.arange(0,len(x),w.getframerate()/SR),np.arange(len(x)),x)
    return x
def core(x,L):
    n=int(L*SR); e=np.convolve(x**2,np.ones(2048),'same'); c=int(np.argmax(e)); a=max(0,c-int(n*.55)); y=x[a:a+n].copy()
    f=int(.04*SR); y[:f]*=np.linspace(0,1,f); y[-int(.2*SR):]*=np.linspace(1,0,int(.2*SR)); return y/(np.abs(y).max()+1e-9),(c-a)/SR
Wh={k:core(rd(k),L) for k,L in [('soundreality-whoosh-velocity-383019',1.0),('soundreality-whoosh-take-flight-384632',1.3),('soundreality-whoosh-end-384629',1.2),('soundreality-whoosh-bamboo-389752',.8),('soundreality-whoosh-large-sub-384631',1.5)]}
tyw=rd('freesound_community-typewriter-machine-64191');tyw/=np.abs(tyw).max()
def add(sig,t,g):
    i=int(t*SR)
    if i<0: sig=sig[-i:];i=0
    j=min(N,i+len(sig))
    if j>i: out[i:j]+=sig[:j-i]*g
def wh(k,t,g): y,pk=Wh[k]; add(y,t-pk,g)
db=lambda d:10**(d/20); ks=list(Wh)[:3]
sc=[s for s in TL['scenes'] if s['tr']]
for n,s in enumerate(sc): wh(ks[n%3],s['a'],db(-27))
for t in sorted(set(TL['stamps'])): wh('soundreality-whoosh-bamboo-389752',t+.05,db(-33))
for t in sorted(set(TL['big'])): wh('soundreality-whoosh-large-sub-384631',t+.05,db(-31))
for t in TL['notes']: seg=tyw[int(2*SR):int(3.2*SR)].copy(); seg[-2000:]*=np.linspace(1,0,2000); add(seg,t+.1,db(-34))
w=wave.open(f'/tmp/fr/sfx_{P}.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(out[:int(SR*D)],-1,1)*32767).astype(np.int16).tobytes()); w.close(); print(P,'escenas',len(sc),'pico',round(float(np.abs(out).max()),3))

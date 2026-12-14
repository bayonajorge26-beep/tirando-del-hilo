# Efectos muy bajos con los whooshes reales de Jorge (assets/sonidos). Uso: python3 sfx.py <parte>
import numpy as np, wave, json, sys, re, subprocess
P=sys.argv[1]; SND='../../../assets/sonidos/'
s=open(f'../voz/words_{P}.js').read(); WD=json.loads(s[s.index('['):s.rindex(']')+1]); T=lambda i:WD[i][1]
D=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'../voz/{P}.mp3']))
SR=44100; N=int(SR*D)+SR; out=np.zeros(N)
def rd(n):
    w=wave.open(SND+n+'.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    if w.getnchannels()==2: x=x.reshape(-1,2).mean(1)
    return x
def core(x,L):
    n=int(L*SR); e=np.convolve(x**2,np.ones(2048),'same'); c=int(np.argmax(e)); a=max(0,c-int(n*.55)); y=x[a:a+n].copy()
    f=int(.04*SR); y[:f]*=np.linspace(0,1,f); y[-int(.2*SR):]*=np.linspace(1,0,int(.2*SR)); return y/(np.abs(y).max()+1e-9),(c-a)/SR
W={k:core(rd(k),L) for k,L in [('soundreality-whoosh-velocity-383019',1.0),('soundreality-whoosh-take-flight-384632',1.3),('soundreality-whoosh-end-384629',1.2),('soundreality-whoosh-bamboo-389752',.8),('soundreality-whoosh-large-sub-384631',1.5)]}
paper=rd('oxidvideos-paper-slide-short-478835');paper/=np.abs(paper).max()
tyw=rd('freesound_community-typewriter-machine-64191');tyw/=np.abs(tyw).max()
def add(sig,t,g):
    i=int(t*SR)
    if i<0: sig=sig[-i:];i=0
    j=min(N,i+len(sig))
    if j>i: out[i:j]+=sig[:j-i]*g
def wh(k,t,g): y,pk=W[k]; add(y,t-pk,g)
db=lambda d:10**(d/20); ks=list(W)[:3]
sc=open({'00_intro':'sc_intro.js','01a_petrozavodsk':'sc_p1a.js','01b_petrozavodsk':'sc_p1b.js','02_dalnegorsk':'sc_p2.js','03_pereslavl':'sc_p3.js','04_mir':'sc_p4.js','05_voronezh':'sc_p5.js','06_cierre':'sc_p6.js'}[P]).read()
starts=[int(m) for m in re.findall(r"\{a:T\((\d+)\),tr:'[LUZ]'",sc)]
for n,i in enumerate(starts): wh(ks[n%3],T(i),db(-27))
# golpes de sello y rótulos: whoosh corto muy bajo
for i in sorted(set(int(m) for m in re.findall(r"stamp\(g,'[^']+',[^;]*?lin\(t,T\((\d+)\)",sc))): wh('soundreality-whoosh-bamboo-389752',T(i),db(-33))
big={'00_intro':[118,182],'01a_petrozavodsk':[116,153],'01b_petrozavodsk':[16,229,442],'02_dalnegorsk':[109,711]}.get(P,[])
for i in big: wh('soundreality-whoosh-large-sub-384631',T(i),db(-30))
papers={'00_intro':[120],'01a_petrozavodsk':[336],'01b_petrozavodsk':[0,58,273,324],'02_dalnegorsk':[168,360,366,535]}.get(P,[])
for i in papers: add(paper,T(i)-.05,db(-30))
typ=[(T(i),L) for i,L in {'00_intro':[(63,1.0)],'01a_petrozavodsk':[(336,1.2)],'01b_petrozavodsk':[(9,1.2),(69,.8),(75,.8),(301,.6),(341,.8)],'02_dalnegorsk':[(420,1.0)]}.get(P,[])]
for t0,L in typ: seg=tyw[int(2*SR):int((2+L)*SR)].copy(); seg[-2000:]*=np.linspace(1,0,2000); add(seg,t0,db(-34))
w=wave.open(f'/tmp/fr/sfx_{P}.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(out[:int(SR*D)],-1,1)*32767).astype(np.int16).tobytes()); w.close(); print(P,'escenas',len(starts),'pico',round(float(np.abs(out).max()),3))

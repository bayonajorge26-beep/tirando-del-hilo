import numpy as np, wave, json
s=open('words.js').read(); WD=json.loads(s[s.index('['):s.index(';\n')]); T=lambda i:WD[i][1]
SR=44100; D=85.6; N=int(SR*D); out=np.zeros(N)
def rd(n):
    w=wave.open('snd/'+n+'.wav'); ch=w.getnchannels(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    if ch==2: x=x.reshape(-1,2).mean(1)
    return x/ (np.abs(x).max()+1e-9)
def core(x,L):
    n=int(L*SR); e=np.convolve(x**2,np.ones(2048),'same'); c=int(np.argmax(e)); a=max(0,c-int(n*.55)); y=x[a:a+n].copy()
    f=int(.04*SR); y[:f]*=np.linspace(0,1,f); y[-int(.2*SR):]*=np.linspace(1,0,int(.2*SR)); return y/(np.abs(y).max()+1e-9),(c-a)/SR
Wh={k:core(rd(k),L) for k,L in [('soundreality-whoosh-velocity-383019',1.0),('soundreality-whoosh-take-flight-384632',1.3),('soundreality-whoosh-end-384629',1.2),('soundreality-whoosh-bamboo-389752',.8),('soundreality-whoosh-large-sub-384631',1.5)]}
paper=rd('oxidvideos-paper-slide-short-478835');scr=rd('freesound_community-scribble-6144');tyw=rd('freesound_community-typewriter-machine-64191')
def add(sig,t,g):
    i=int(t*SR)
    if i<0: sig=sig[-i:]; i=0
    j=min(N,i+len(sig)); out[i:j]+=sig[:j-i]*g
def wh(k,t,g): y,pk=Wh[k]; add(y,t-pk,g)
db=lambda d:10**(d/20); ks=list(Wh)
cuts=[12,17,19,27,29,33,37,44,52,54,59,60,64,69,76,82,85,89,98,107,115,121,129,134,143,154,169,173,178,187,192,196,200,208,217,227]
for n,i in enumerate(cuts): wh(ks[n%3],T(i),db(-28))
wh('soundreality-whoosh-large-sub-384631',T(59),db(-27)); wh('soundreality-whoosh-large-sub-384631',T(60)+.5,db(-28)); wh('soundreality-whoosh-large-sub-384631',T(169),db(-27))
for i in [35,53,142,195]: add(paper,T(i)-.03,db(-30))  # sellos
for i in [30,89,173,184]: add(paper,T(i)-.05,db(-31))   # tarjetas
for i in [134,136,138]: add(scr[:int(.45*SR)],T(i)+.15,db(-32))  # tachados
for t0,L in [(T(33),1.2),(T(48)-.2,1.0),(T(94)-.1,.8),(T(151),.7),(T(223)-.05,.9)]:
    seg=tyw[int(2*SR):int((2+L)*SR)].copy(); seg[-2000:]*=np.linspace(1,0,2000); add(seg,t0,db(-33))
for i in [64,98,129]: wh('soundreality-whoosh-bamboo-389752',T(i),db(-30))
# silencio: nada entre luego y tercer motivo
a,b=int((T(127)+.1)*SR),int(T(129)*SR); out[a:b]=0
w=wave.open('sfx.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes()); w.close(); print('peak',np.abs(out).max())

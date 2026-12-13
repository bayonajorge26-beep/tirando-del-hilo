import numpy as np, wave, json, sys
name,D=sys.argv[1],float(sys.argv[2])
s=open(f'words_{name}.js').read(); WD=json.loads(s[s.index('['):s.rindex(']')+1]); T=lambda i:WD[i][1]
SR=44100; N=int(SR*D); out=np.zeros(N)
def rd(n):
    w=wave.open('snd/'+n+'.wav'); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
def core(x,L):
    n=int(L*SR); e=np.convolve(x**2,np.ones(2048),'same'); c=int(np.argmax(e)); a=max(0,c-int(n*.55)); y=x[a:a+n].copy()
    f=int(.04*SR); y[:f]*=np.linspace(0,1,f); y[-int(.2*SR):]*=np.linspace(1,0,int(.2*SR)); return y/(np.abs(y).max()+1e-9),(c-a)/SR
W={k:core(rd(k),L) for k,L in [('soundreality-whoosh-velocity-383019',1.0),('soundreality-whoosh-take-flight-384632',1.3),('soundreality-whoosh-end-384629',1.2),('soundreality-whoosh-bamboo-389752',.8),('soundreality-whoosh-large-sub-384631',1.5)]}
paper=rd('oxidvideos-paper-slide-short-478835');paper/=np.abs(paper).max()
scr=rd('freesound_community-scribble-6144');scr/=np.abs(scr).max()
tyw=rd('freesound_community-typewriter-machine-64191');tyw/=np.abs(tyw).max()
def add(sig,t,g):
    i=int(t*SR)
    if i<0: sig=sig[-i:];i=0
    j=min(N,i+len(sig))
    if j>i: out[i:j]+=sig[:j-i]*g
def wh(k,t,g): y,pk=W[k]; add(y,t-pk,g)
db=lambda d:10**(d/20); ks=list(W)
if name=='talavera':
    scenes=[16,39,56,82,109,129,154,165,186,228,235,285,299,318,357,392,420,450,457]
    pops=[10,35,41,44,67,71,75,99,104,159,164,175,240,247,263,273,283,309,339,388,402,412,419,463,470,483]
    papers=[357,420]; typ=[(T(428),.5),(T(436),.5),(T(442),.5)]; scrs=[104,293,346,349,351]
    big=[(T(237),-29),(T(500),-30)]
else:
    scenes=[15,85,103,135,161,179,186,220,245,267,301,332,352,390,446,457,508,541,581,610,636]
    pops=[16,31,73,81,93,114,116,118,128,131,134,138,194,203,235,238,249,252,258,264,313,325,330,386,408,455,465,479,490,495,516,569,573,576,583,591,598]
    papers=[267,301,352]; typ=[(T(313),1.2),(T(317),.6)]; scrs=[344,348,351]
    big=[(T(69),-29),(T(231),-29),(T(437),-30),(T(520),-30)]
for n,i in enumerate(scenes): wh(ks[n%3],T(i),db(-27))
for i in pops: wh('soundreality-whoosh-bamboo-389752',T(i),db(-33))
for t,d in big: wh('soundreality-whoosh-large-sub-384631',t,db(d))
for i in papers: add(paper,T(i)-.05,db(-30))
for t0,L in typ: seg=tyw[int(2*SR):int((2+L)*SR)].copy(); seg[-2000:]*=np.linspace(1,0,2000); add(seg,t0,db(-34))
for i in scrs: add(scr[:int(.5*SR)],T(i),db(-33))
w=wave.open(f'sfx_{name}.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes()); w.close(); print(name,'peak',np.abs(out).max())

import re,sys,unicodedata,random
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    return re.sub(r'[^a-z0-9ñ ]','',s).strip()
def q(s): return s.replace("\\","").replace("'","\\'")
CFG={
'01b_knowles':dict(bgs='K4 K5 K6 K7 K8 K2 K3',png='G2 G3 G4a_jeep G17 G18 G5a',card=None),
'02a_rosedale':dict(bgs='R1 R2 R3 R4 R5',png='G7 G13 G14',card=(2,'Los Rosedale','Rosedale, Australia','1980'),map='ro'),
'02b_rosedale':dict(bgs='R5 R6 R7 R3 R2 R4',png='G7 G10a G13',card=None),
'03a_westall':dict(bgs='W1 W2 W3 W4 W5 W6',png='G6 G12 G19 G20',card=(3,'Westall','Melbourne, Australia','1966'),map='we'),
'03b_westall':dict(bgs='W6 W7 W8 W5_alt W6_alt W7_alt',png='G6 G12 G20',card=None),
'04_boianai':dict(bgs='B1 B2 B3 B4 B5 B1_alt',png='G8 G15 G16 G11',card=(4,'Boianai','Papúa, 1959','Junio de 1959'),map='bo'),
'05_cahill':dict(bgs='C1 C2 C3 C4 C5 C6 C7',png='G9 G10a G10b G19 G3',card=(5,'Kelly Cahill','Dandenong, Australia','Abril de 1993'),map='da'),
'06_cierre':dict(bgs='K1 R2 W3 B4 C5',png='',card=None),
}
P=sys.argv[1]; c=CFG[P]; out=sys.argv[2]
w=re.findall(r'\["([^"]+)", ([\d.]+), ([\d.]+)\]',open(f'../voz/words_{P}.js').read())
words=[a for a,_,_ in w]; times=[float(b) for _,b,_ in w]
# sentences
sents=[];cur=[]
for i,a in enumerate(words):
    cur.append(i)
    if re.search(r'[.!?…]$',a): sents.append(cur);cur=[]
if cur: sents.append(cur)
# group to scenes >=5s
groups=[];g=[]
for s in sents:
    g.append(s)
    st=times[g[0][0]]; en=times[s[-1]]
    if en-st>=3.2: groups.append(g);g=[]
if g:
    if groups and times[g[-1][-1][-1]]-times[g[0][0]]<3 if False else False: pass
    groups.append(g)
random.seed(P)
bgs=c['bgs'].split(); pngs=c['png'].split() if c['png'] else []
lines=[f'// {P} · generado automáticamente a partir de la voz']
if c.get('card'):
    n,nm,pl,dt=c['card']; lines.append(f"S(0,{{tr:null,pre(g,t,lt){{expCard(g,t,lt,{n},'{q(nm)}','{q(pl)}','{q(dt)}')}}}});")
    if c.get('map'):
        pass
used=set()
def cue(idx):
    k=3
    while k<8:
        ph=' '.join(norm(x) for x in words[idx:idx+k]).strip()
        ph=re.sub(r' +',' ',ph)
        if ph not in used and len(ph)>=8: used.add(ph); return ph
        k+=1
    return ' '.join(norm(x) for x in words[idx:idx+8])
def pick_caption(g):
    ss=[[words[i] for i in s] for s in g]
    best=min(ss,key=lambda s:abs(len(s)-6))
    t=' '.join(best[:8]).rstrip('.,;:!?…')
    return t
def keyword(g,idxs):
    for i in idxs:
        pass
for gi,g in enumerate(groups):
    first=g[0][0]
    if gi==0 and c.get('card'): first=g[0][0]
    cu=cue(first)
    txt=' '.join(words[i] for s in g for i in s)
    cap=q(pick_caption(g))
    # cue for caption: first words of caption sentence
    sent=[s for s in g if ' '.join(words[i] for i in s).rstrip('.,;:!?…').startswith(pick_caption(g)[:20])]
    capidx=sent[0][0] if sent else first
    capcue=cue(capidx) if capidx!=first else 0
    # number/huge
    nums=re.findall(r'\b(\d[\d.]*)\b',txt)
    bg=bgs[gi%len(bgs)]
    z0,z1=random.choice([(1.05,1.3),(1.3,1.05),(1.1,1.4),(1.4,1.1)])
    fx,fy=random.choice([(.5,.5),(.4,.55),(.6,.5),(.5,.65),(.45,.4)])
    mode=gi%4
    els=[]
    if 'según' in txt.lower() or 'segun' in txt.lower():
        m=re.search(r'[Ss]egún [^,.]{2,22}',txt)
        stamp=(m.group(0).upper() if m else 'SEGÚN LOS TESTIGOS')
        scue=cue(next(i for s in g for i in s if norm(words[i])=='segun'))
        els.append(f"['s','{q(stamp)}',1470,300,'{scue}',40,{{rot:.05}}]")
    if mode==1:
        sc=f"S('{cu}',{{blur:['{bg}',14,.6],el:[['t','{cap}',W/2,H/2-30,{repr(capcue) if capcue else 0},60]"+(','+','.join(els) if els else '')+"]});"
    elif mode==3 and gi%8==3:
        DK=random.choice(['28,28,32','36,28,28','26,32,34'])
        kk=q(' '.join(words[first:first+3]))
        sc=f"S('{cu}',{{dark:'{DK}',el:[['k','{kk}',W/2,H/2-90,0,30],['r','{cap}',W/2,H/2+20,{repr(capcue) if capcue else 0},62]"+(','+','.join(els) if els else '')+"]});"
    else:
        pe=''
        if pngs and gi%5==2:
            pn=random.choice(pngs); pe=f",['p','{pn}',W-420,1040,.5,520,{{from:'r'}}]"
        sc=f"S('{cu}',{{bg:['{bg}',{z0},{z1},{fx},{fy}],shade:.2,el:[['r','{cap}',W/2,930,{repr(capcue) if capcue else 0},54]"+pe+(','+','.join(els) if els else '')+"]});"
    lines.append(sc)
if P=='06_cierre':
    lines=lines[:1]
lines.append('const SC=BUILD();')
open(out,'w').write('\n'.join(lines)+'\n')
print(P,len(groups),'escenas')

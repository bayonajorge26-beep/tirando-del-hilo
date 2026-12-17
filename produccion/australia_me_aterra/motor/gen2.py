import re,sys,unicodedata,random
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    return re.sub(r'[^a-z0-9 ]','',s).strip()
def q(s): return s.replace("\\","").replace("'","\\'")
BG={
'K':[('K1','carretera asfalto nullarbor recta llanura horizonte'),('K6','mundrabilla gasolinera servicio madrugada'),('K3','luz huevo brillante amarillenta'),('K4','levant vibr techo'),('K5','perros matorral arbust oscuras'),('K7','policia comisaria abolladur polvo laboratorio analisis arcilla'),('K8','camion retrovisor camionero'),('K2','telstar coche familia madre hijos conduc sean faye')],
'R':[('R1','granja granjero casa rosedale gippsland valla george blackwell'),('R2','vacas caballo ganado animales'),('R3','cupula domo objeto ventanillas'),('R4','prado posado moto tubo'),('R5','anillo circulo hierba aplastad rueda'),('R6','deposito barro algas agua vacio'),('R7','reloj hora')],
'W':[('W2','cuenco plateado platillo objeto'),('W3','avionetas avioneta aviones pilotos'),('W4','grange pinos claro marcas'),('W5','director profesores despacho directores interrogad traje'),('W6','militares ejercito acordon policia soldados camiones silencio'),('W7','globo hibal meteorologico'),('W8','parque escultura monumento memorial'),('W1','colegio instituto alumnos patio escuela westall clase campo valla')],
'B':[('B1','boianai mision papua gill padre iglesia anglicana'),('B3','figuras cuatro cubierta humanoides'),('B4','saludan saludo brazos linterna saludar'),('B5','cuaderno firmas notas libreta informe firmado'),('B2','disco enorme luna rayo haz')],
'C':[('C3','cegadora deslumbr faros'),('C2','nave redonda ventanas silenciosa'),('C5','figuras siluetas ojos altas negras'),('C6','segundo ciento'),('C7','tercer hombre sombra desconocid'),('C4','posada coches'),('C1','dandenong carretera bosque curva invierno kelly cahill')],
}
PNG={
'K':[('G1','telstar'),('G17','perros perro'),('G18','camion camionero'),('G3','policia'),('G19','matorral arbustos')],
'R':[('G2','moto motocicleta'),('G13','deposito'),('G7','cupula domo'),('G16','reloj'),('G12','traje')],
'W':[('G6','cuenco plateado platillo'),('G5','avioneta avionetas'),('G20','pinos'),('G12','traje trajes'),('G4a_jeep','jeep jeeps'),('G4b_camion','camiones'),('G14','globo'),('G3','policia')],
'B':[('G8','disco'),('G15','cuaderno'),('G11','saludan brazos saludo')],
'C':[('G9','nave'),('G10a','figuras siluetas altas'),('G3','policia')],
}
CFG={'01b_knowles':'K','02a_rosedale':'R','02b_rosedale':'R','03a_westall':'W','03b_westall':'W','04_boianai':'B','05_cahill':'C'}
DEF={'K':['K1','K8','K2'],'R':['R1','R5','R3'],'W':['W1','W4','W6'],'B':['B1','B2','B4'],'C':['C1','C4','C3']}
CARD={'02a_rosedale':(2,'Los Rosedale','Rosedale, Australia','1980'),'03a_westall':(3,'Westall','Melbourne, Australia','1966'),'04_boianai':(4,'Boianai','Papúa, 1959','Junio de 1959'),'05_cahill':(5,'Kelly Cahill','Dandenong, Australia','Abril de 1993')}
U={'cero':0,'uno':1,'dos':2,'tres':3,'cuatro':4,'cinco':5,'seis':6,'siete':7,'ocho':8,'nueve':9,'diez':10,'once':11,'doce':12,'trece':13,'catorce':14,'quince':15,'dieciseis':16,'diecisiete':17,'dieciocho':18,'diecinueve':19,'veinte':20,'veintiuno':21,'veintidos':22,'veintitres':23,'veinticuatro':24,'veinticinco':25,'veintiseis':26,'veintisiete':27,'veintiocho':28,'veintinueve':29,'treinta':30,'cuarenta':40,'cincuenta':50,'sesenta':60,'setenta':70,'ochenta':80,'noventa':90,'cien':100,'ciento':100,'doscientos':200,'trescientos':300,'cuatrocientos':400,'quinientos':500,'seiscientos':600,'setecientos':700,'ochocientos':800,'novecientos':900,'mil':1000}
def parse_num(toks):
    tot=0;cur=0
    for t in toks:
        if t=='y': continue
        v=U[t]
        if v==1000: cur=(cur or 1)*1000; tot+=cur; cur=0
        else: cur+=v
    return tot+cur
STOP=set('de la el en y a que los las un una se su sus por con del al lo es no pero como para mas ya le me ni o si hay fue era son'.split())
P=sys.argv[1]; out=sys.argv[2]; K=CFG[P]
w=re.findall(r'\["([^"]+)", ([\d.]+), ([\d.]+)\]',open(f'../voz/words_{P}.js').read())
words=[a for a,_,_ in w]; T=[float(b) for _,b,_ in w]; NW=[norm(a) for a in words]
N=len(words)
def find(ph,frm):
    tk=norm(ph).split()
    for i in range(frm,N-len(tk)+1):
        if NW[i:i+len(tk)]==tk: return i
    return -1
def cue(idx,frm):
    for k in range(3,12):
        ph=' '.join(NW[idx:idx+k])
        if len(ph)>=11 and find(ph,frm)==idx: return ph
    return ' '.join(NW[idx:idx+12])
# beats: cortes en . ? ! y , ; : con mínimo 4 palabras
beats=[];cur=[]
for i,a in enumerate(words):
    cur.append(i)
    if re.search(r'[.!?…]$',a) or (re.search(r'[,;:]$',a) and len(cur)>=5): beats.append(cur);cur=[]
if cur: beats.append(cur)
# escenas: juntar beats hasta >=3.4 s
scenes=[];sc=[]
for b in beats:
    sc.append(b)
    if T[sc[-1][-1]]-T[sc[0][0]]>=2.5: scenes.append(sc);sc=[]
if sc:
    if scenes and T[sc[-1][-1]]-T[sc[0][0]]<2: scenes[-1]+=sc
    else: scenes.append(sc)
random.seed(P)
lines=[f'// {P} · v2: imágenes y PNG según lo que dice la voz']
if P in CARD:
    n,nm,pl,dt=CARD[P]; lines.append(f"S(0,{{tr:null,pre(g,t,lt){{expCard(g,t,lt,{n},'{q(nm)}','{q(pl)}','{q(dt)}')}}}});")
curbg=DEF[K][0]; prevbg=None; pngcool={}; rot={'G5':0,'G10a':0}; side=0; used_from=0; ci=0
for si,s in enumerate(scenes):
    idxs=[i for b in s for i in b]; first=idxs[0]
    if si==0 and P in CARD: pass
    cu=cue(first,used_from); used_from=first
    t0=T[first]
    # fondo según palabras
    found=None
    for i in idxs:
        for img,keys in BG[K]:
            if any(NW[i].startswith(k) for k in keys.split()):
                found=img;break
        if found:break
    if found: curbg=found
    else:
        if si%4==0: curbg=DEF[K][(si//4)%3]
    bg=curbg
    same=(bg==prevbg); prevbg=bg
    z0,z1=random.choice([(1.05,1.35),(1.35,1.05),(1.1,1.45),(1.45,1.1)]); fx=random.choice([.35,.5,.65]); fy=random.choice([.4,.5,.6])
    els=[]
    # PNG por palabra
    for i in idxs:
        pn=None
        for img,keys in PNG[K]:
            if any(NW[i].startswith(k) for k in keys.split()): pn=img;break
        if pn and t0+0>=pngcool.get(pn,-99):
            nm=pn
            if pn=='G5': nm='G5'+'abcd'[rot['G5']%4]; rot['G5']+=1
            if pn=='G10a': nm='G10'+'abc'[rot['G10a']%3]; rot['G10a']+=1
            pngcool[pn]=T[i]+14
            sd='r' if side%2==0 else 'l'; side+=1
            x=1920-430 if sd=='r' else 430
            c=cue(i,first)
            els.append(f"['p','{nm}',{x},1050,'{c}',540,{{from:'{sd}',out:3.2}}]")
            break
    # número en cifras
    j=0
    while j<len(idxs):
        i=idxs[j]
        if NW[i] in U and NW[i] not in('uno',) :
            k=j;toks=[]
            while k<len(idxs) and (NW[idxs[k]] in U or (NW[idxs[k]]=='y' and k+1<len(idxs) and NW[idxs[k+1]] in U)):
                toks.append(NW[idxs[k]]);k+=1
            try:
                v=parse_num(toks)
                if v>=2 and not(len(toks)==1 and v<4 and False):
                    c=cue(i,first)
                    txt=str(v) if v<1000 or v>=1900 else f'{v:,}'.replace(',','.')
                    els.append(f"['h','{txt}',W/2,H/2-120,'{c}',240,{{out:2.4}}]"); break
            except Exception: pass
            j=k
        else: j+=1
    # sello
    for i in idxs:
        if NW[i]=='segun':
            m=' '.join(words[i:i+3]).rstrip('.,;:')
            els.append(f"['s','{q(m.upper())}',1470,300,'{cue(i,first)}',40,{{rot:.05}}]"); break
    # textos clave por beat (no todos)
    for b in s:
        ws=[(i,len(NW[i])) for i in b if NW[i] not in STOP]
        if len(b)<4: continue
        best=None;bs=-1
        for st in range(len(b)-2):
            win=b[st:st+4] if len(b)-st>=4 else b[st:]
            sc_=sum(len(NW[i]) for i in win if NW[i] not in STOP)
            if sc_>bs: bs=sc_;best=win
        if bs<14: continue
        txt=' '.join(words[i] for i in best).strip('.,;:!?…¿¡ ')
        txt=txt[0].upper()+txt[1:]
        c=0 if best[0]==first else cue(best[0],first)
        y=930 if ci%2==0 else 820; ci+=1
        endb=b[-1]
        els.append(f"['r','{q(txt)}',W/2,{y},{repr(c) if c else 0},52,{{out:{round(min(3.0,T[endb]-T[best[0]]+0.5),2)}}}]")
    els=els[:5]
    mode=si%5
    if mode==3 and not found:
        sc=f"S('{cu}',{{blur:['{bg}',14,.6],el:[{','.join(els)}]}});"
    else:
        sc=f"S('{cu}',{{bg:['{bg}',{z0},{z1},{fx},{fy}],shade:.18,el:[{','.join(els)}]}});"
    lines.append(sc)
lines.append('const SC=BUILD();')
open(out,'w').write('\n'.join(lines)+'\n'); print(P,len(scenes),'escenas')

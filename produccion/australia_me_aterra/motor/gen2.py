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
CL={'K':'A1 A3 A4 A2','R':'A6 A7 A5 A2','W':'A8 A9 A7 A5','B':'A10 A11 A2 A10','C':'A12 A3 A6 A13'}
clipn=0
CFG={'01b_knowles':'K','01a_knowles':'K','02a_rosedale':'R','02b_rosedale':'R','03a_westall':'W','03b_westall':'W','04_boianai':'B','05_cahill':'C'}
DEF={'K':['K1','K8','K2'],'R':['R1','R5','R3'],'W':['W1','W4','W6'],'B':['B1','B2','B4'],'C':['C1','C4','C3']}
CARD={'01a_knowles':(1,'Los Knowles','Nullarbor, Australia','Enero de 1988'),'02a_rosedale':(2,'Los Rosedale','Rosedale, Australia','1980'),'03a_westall':(3,'Westall','Melbourne, Australia','1966'),'04_boianai':(4,'Boianai','Papúa, 1959','Junio de 1959'),'05_cahill':(5,'Kelly Cahill','Dandenong, Australia','Abril de 1993')}
U={'cero':0,'uno':1,'dos':2,'tres':3,'cuatro':4,'cinco':5,'seis':6,'siete':7,'ocho':8,'nueve':9,'diez':10,'once':11,'doce':12,'trece':13,'catorce':14,'quince':15,'dieciseis':16,'diecisiete':17,'dieciocho':18,'diecinueve':19,'veinte':20,'veintiuno':21,'veintidos':22,'veintitres':23,'veinticuatro':24,'veinticinco':25,'veintiseis':26,'veintisiete':27,'veintiocho':28,'veintinueve':29,'treinta':30,'cuarenta':40,'cincuenta':50,'sesenta':60,'setenta':70,'ochenta':80,'noventa':90,'cien':100,'ciento':100,'doscientos':200,'trescientos':300,'cuatrocientos':400,'quinientos':500,'seiscientos':600,'setecientos':700,'ochocientos':800,'novecientos':900,'mil':1000}
def parse_num(toks):
    tot=0;cur=0
    for t in toks:
        if t=='y': continue
        v=U[t]
        if v==1000: cur=(cur or 1)*1000; tot+=cur; cur=0
        else: cur+=v
    return tot+cur
ICONS=[('eye','vieron vio ver mirando mirar ojos observ testigos'),('clock','reloj hora madrugada minutos'),('search','pruebas analisis investig busc'),('alert','miedo peligro panico'),('doc','informe documento expediente archivo registr'),('pin','lugar pueblo zona ciudad'),('light','luz luces brill resplandor foco')]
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
if P in CARD:
    flat=[b for sc_ in scenes for b in sc_]
    flat=[b for b in flat if T[b[0]]>=1.8]
    scenes=[];sc=[]
    for b in flat:
        sc.append(b)
        if T[sc[-1][-1]]-T[sc[0][0]]>=2.5: scenes.append(sc);sc=[]
    if sc: scenes[-1]+=sc if scenes else []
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
    # texto cinético / números / lista / icono
    nb=len(s); short=[b for b in s if len(b)<=5]
    hasnum=any(e.startswith("['h'") for e in els)
    keys=[]
    for b in s:
        ws=[(i,len(NW[i])) for i in b if NW[i] not in STOP]
        if len(b)<2: continue
        best=None;bs=-1
        for st in range(max(1,len(b)-2)):
            win=b[st:st+4]
            sc_=sum(len(NW[i]) for i in win if NW[i] not in STOP)
            if sc_>bs: bs=sc_;best=win
        while best and NW[best[-1]] in STOP: best=best[:-1]
        while best and NW[best[0]] in STOP: best=best[1:]
        if bs>=6 and len(best)>=2:
            txt=' '.join(words[i] for i in best).strip('.,;:!?…¿¡ ')
            keys.append((best[0],txt,b))
    pat=si%4
    ic=None
    for i in idxs:
        for it,kk in ICONS:
            if any(NW[i].startswith(k_) for k_ in kk.split()): ic=(it,i);break
        if ic:break
    if hasnum:
        # contador grande: sustituye la h estática
        m=[e for e in els if e.startswith("['h'")][0]; els.remove(m)
        v=re.search(r"'h','([^']+)'",m).group(1); cu_=re.search(r"',W/2,H/2-120,'([^']+)'",m).group(1)
        vv=v.replace('.','')
        els.append(f"['x',(g,t,lt,k,vv,e)=>countUp(g,0,{vv},'',W/2,H/2-140,cl((t-e.t0)/1.2),280,'#fff'),0,0,'{cu_}',0,{{out:2.6}}]")
        if keys: els.append(f"['k','{q(keys[0][1])}',W/2,H/2+50,'{cue(keys[0][0],first) if keys[0][0]!=first else 0}',30,{{out:2.8}}]".replace("'0'","0"))
    elif nb>=3 and len(short)>=3:
        for n_,(i0,txt,b) in enumerate(keys[:3]):
            c=0 if i0==first else cue(i0,first)
            els.append(f"['r','{q(txt[0].upper()+txt[1:])}',150,{300+n_*120},{repr(c) if c else 0},52,{{al:'left',out:{round(max(1.2,T[s[-1][-1]]-T[i0]+.4),2)}}}]")
    elif keys:
        i0,txt,b=keys[0]; c=0 if i0==first else cue(i0,first); dur=round(min(3.2,T[b[-1]]-T[i0]+.6),2)
        if pat in(0,2):
            els.append(f"['x',(g,t,lt,k,v,e)=>KIN(g,'{q(txt)}',W/2,{330 if pat==0 else 760},k,t,e.t0,{78 if len(txt)<24 else 64}),0,0,{repr(c) if c else 0},0,{{out:{dur}}}]")
        elif pat==1:
            els.append(f"['x',(g,t,lt,k,v,e)=>KIN(g,'{q(txt)}',150,500,k,t,e.t0,{70 if len(txt)<24 else 58},'left'),0,0,{repr(c) if c else 0},0,{{out:{dur}}}]")
        else:
            els.append(f"['k','{q(' '.join(words[i] for i in b[:3]).strip(chr(44)+chr(46)))}',W/2,H/2-100,0,30,{{out:{dur}}}]")
            els.append(f"['t','{q(txt)}',W/2,H/2,{repr(c) if c else 0},70,{{out:{dur}}}]")
        if len(keys)>1:
            i1,t1,b1=keys[1]; c1=cue(i1,first)
            els.append(f"['r','{q(t1[0].upper()+t1[1:])}',W/2,930,'{c1}',50,{{out:{round(min(3,T[b1[-1]]-T[i1]+.5),2)}}}]")
    if ic and not hasnum and ic[0]:
        c=cue(ic[1],first); xx=1650 if si%2==0 else 270
        els.append(f"['x',(g,t,lt,k,v,e)=>ICON(g,'{ic[0]}',{xx},300,1.2,k,t),0,0,'{c}',0,{{out:2.6}}]")
    els=els[:6]
    if si%6==4 and si>1 and not any(e.startswith("['p'") or e.startswith("['x',(g,t,lt,k,vv") for e in els):
        cid=CL[K].split()[clipn%4]; clipn+=1
        txt=keys[0][1] if keys else ''
        els=[f"['c','',0,0,0,0,{{id:'{cid}'}}]"]
        if txt: els.append(f"['r','{q(txt[0].upper()+txt[1:])}',W/2,975,0,50,{{out:3.5}}]")
        lines.append(f"S('{cu}',{{dark:'24,26,30',el:[{','.join(els)}]}});"); continue
    fxs=['','fog','flick','',''][si%5]
    mode=si%5
    if mode==3 and not found:
        sc=f"S('{cu}',{{blur:['{bg}',14,.6],el:[{','.join(els)}]}});"
    else:
        sc=f"S('{cu}',{{bg:['{bg}',{z0},{z1},{fx},{fy}],shade:.18,fx:'{fxs}',el:[{','.join(els)}]}});"
    lines.append(sc)
lines.append('const SC=BUILD();')
open(out,'w').write('\n'.join(lines)+'\n'); print(P,len(scenes),'escenas')

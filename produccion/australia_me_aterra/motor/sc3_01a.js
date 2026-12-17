// EXPEDIENTE 1/5 · LOS KNOWLES (parte A) · 162 s · escenas a mano, ancladas a la voz
let _qi=0;const Q=(ph,d=0)=>{const i=FIND(ph,_qi);_qi=i;return TT(i)+d};
const V={};[
 ['carretera','entender la carretera'],['nul','El Nullarbor es'],['llan','llanura del sur'],['media','tan grande como media'],['arbol','sin un solo arbol'],['latin','del latin'],['ning','ningun arbol'],
 ['cruza','La cruza una'],['eyre','la Eyre'],['recta','completamente recta'],['146','ciento cuarenta'],['curva','Ni una curva'],['noche','De noche no'],['casas','no hay casas'],['cob','no hay cobertura'],
 ['area','Entre un area'],['cien','mas de cien'],['nada','kilometros de nada'],['conducir','Es como conducir'],['mar','mar seco'],['pasa','Si te pasa'],['nadie','nadie va a'],['amanezca','hasta que amanezca'],
 ['enero','Enero de mil'],['faye','Faye Knowles'],['perth','madre de Perth'],['cruzap','cruza el pais'],['melb','hacia Melbourne'],['hijos','con sus tres hijos'],['patrick','Patrick'],['sean','Sean y'],['wayne','Wayne'],
 ['ford','Van en un Ford'],['perros','dos perros'],['trece','mas de trece horas'],['conduce','Conduce Sean'],['entre2','entre las dos'],['cerca','estan cerca de'],['frontera','en la frontera'],['occ','Occidental'],['sur','Australia del Sur'],
 ['luz','Primero ven una luz'],['horiz','en el horizonte'],['camion','Piensan que es'],['pero','Pero la luz'],['segfam','Segun la familia'],['rapido','demasiado rapido'],['altura','a la altura'],['detras','aparece detras'],
 ['desc','Faye la describe'],['huevo','un huevo dentro'],['brill','Brillante'],['amar','amarillenta'],['metro','un metro de ancho'],
 ['pisa','Sean pisa'],['segrel','Segun su relato'],['200','casi doscientos'],['nolo','Y no lo consigue'],['sigue','La luz les sigue'],
 ['entonces','Y entonces'],['golpe','un golpe seco'],['techo','en el techo'],['posado','Algo se ha posado'],['vent','Faye baja la ventanilla'],['toca','y toca'],
 ['blando','era blando'],['esponja','de esponja'],['caliente','estaba caliente'],['mete','Cuando mete'],['polvo','un polvo negro'],['ceniza','como ceniza'],
 ['viene','Lo que viene despues'],['famoso','hecho famoso'],['seg4','Segun los cuatro'],['vibrar','empieza a vibrar'],['levanta','se levanta del'],
 ['olor','Un olor horrible'],['cadaver','como a cadaver'],['humo','especie de humo'],['zumb','un zumbido grave'],['hablar','intentan hablar'],['raras','suenan raras'],['cinta','como una cinta'],
 ['patr2','Patrick lo conto'],['frase','una frase que'],['cerebro','sacando el cerebro'],['cae','el coche cae'],['rueda','Revienta una rueda'],['frenar','Sean consigue frenar'],['corriendo','salen corriendo'],['matorr','entre los matorrales'],
 ['esperan','Esperan ahi'],['oscuras','a oscuras'],['quince','Unos quince'],['vuelven','Despues vuelven'],['rueda2','cambian la rueda'],['punto','siguiente punto con luz'],['mund','el area de servicio']
].forEach(([k,ph])=>V[k]=Q(ph));
const HITS={big:[V['146'],V.trece,V['200'],V.golpe,V.cae,V.quince],stamps:[V.segfam,V.segrel,V.seg4,V.cadaver,V.humo,V.zumb,V.raras],notes:[V.cerebro-1.2]};
const NB=[V.nul,V.carretera];
const SC=[
// 0 · expediente 1/5
{a:0,tr:null,draw(g,t,lt){expCard(g,t,lt,1,'Los Knowles','Nullarbor, Australia','Enero de 1988');kick(g,'primero tienes que entender la carretera',W/2,H-140,lin(t,V.carretera-.9,V.carretera-.6),22,'center','#d8d2c4')}},
// 1 · el Nullarbor en el mapa, del tamaño de media España
{a:V.nul-.1,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3315,1505,1.85),wcam(3268,1500,3.1),lin(lt,0,2.2));auMap(g,c);const [x,y]=P2(c,'nul');
  spainOn(g,c,AUP.nul[0]+6,AUP.nul[1]-14,.71,lin(t,V.media,V.media+.6));{const [sx,sy]=c.P(AUP.nul[0]+6,AUP.nul[1]-60);kick(g,'media España',sx,sy,lin(t,V.media+.4,V.media+.7),22)}pinC(g,x,y,lin(lt,1.6,1.9));pulse(g,x,y,t,lin(lt,1.6,1.9)*(1-lin(t,V.media,V.media+.3)));
  leak(g,lt);title(g,'Nullarbor',W/2,150,lin(t,V.nul+.3,V.nul+.6),88);swapBox(g,[[V.llan,'una llanura del sur de Australia'],[V.media,'tan grande como media España']],t,W/2,250,48);vign(g,.45)}},
// 2 · sin un solo árbol: el nombre en latín
{a:V.arbol-.1,tr:'L',draw(g,t,lt){bg(g,'K1',1.04,1.18,.5,.62,lt,7);shade(g,.35);const p=eo(lin(lt,0,7));cut(g,'G19a',lerp(330,260,p),H+20,300,{sh:0});cut(g,'G19c',lerp(1620,1700,p),H+30,360,{sh:0,flip:true});
  const ks=lin(t,V.latin,V.latin+.6);const k0=lin(lt,0,.35);
  if(ks<=0){kick(g,'Sin un solo árbol',W/2,H/2-120,k0,32);huge(g,'NULLARBOR',W/2,H/2,k0,180,'#fff')}
  else{const e=eo(ks),sep=e*170;huge(g,'NULL',W/2-330-sep,H/2,1,180,'#fff');huge(g,'ARBOR',W/2+250+sep,H/2,1,180,'#fff');
   kick(g,'del latín',W/2,H/2-150,ks,30);const kt=lin(t,V.ning,V.ning+.4);kick(g,'ninguno',W/2-330-sep,H/2+120,kt,30,'center','#ff6b6b');kick(g,'árbol',W/2+250+sep,H/2+120,kt,30,'center','#ff6b6b')}
  vign(g,.55)}},
// 3 · una única carretera, recta 146 km, ni una curva
{a:V.cruza-.1,tr:'Z',draw(g,t,lt){const v=bg(g,'K1',1.1,1.75,.5,.6,lt,9);shade(g,.12);const p=eo(lin(lt,0,9));
  cut(g,'G19b',lerp(280,-300,p),H+60,lerp(300,700,p),{sh:0});cut(g,'G19c',lerp(1660,2250,p),H+60,lerp(300,700,p),{sh:0,flip:true});
  cap(g,'La cruza una única carretera','Eyre Highway',120,150,lin(t,V.eyre,V.eyre+.4),50);
  const kn=lin(t,V['146'],V['146']+1.4);if(t<V.curva){countUp(g,0,146,' KM',W/2,H/2-20,kn,220,'#fff');kick(g,'en línea recta',W/2,H/2+110,lin(t,V['146']+.4,V['146']+.8),32)}
  else{huge(g,'NI UNA CURVA',W/2,H/2,lin(t,V.curva,V.curva+.3),150,'#fff')}vign(g,.55)}},
// 4 · de noche: sin farolas, sin casas, sin cobertura (cada «no hay» apaga más la escena)
{a:V.noche-.1,tr:'L',draw(g,t,lt){clipSeq(g,'c1',lt,{s0:1.12,s1:1.02,dur:4.3});const d=.15+.18*(t>V.casas)+.18*(t>V.cob);shade(g,d);flick(g,t);
  kick(g,'De noche',W/2,H/2-80,lin(t,V.noche,V.noche+.3),34);swapBox(g,[[V.noche+.5,'no hay farolas'],[V.casas,'no hay casas'],[V.cob,'no hay cobertura']],t,W/2,H/2+20,80);vign(g,.6)}},
// 5 · más de cien kilómetros de nada entre dos áreas de servicio
{a:V.area-.1,tr:'U',draw(g,t,lt){bgBlur(g,'K1',lt,12,.6);const y=H/2+60,x0=300,x1=1620,k=lin(lt,.2,.6),kr=lin(t,V.cien-.3,V.nada+.4);
  g.save();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=8;g.setLineDash([40,26]);g.lineDashOffset=-t*80;g.beginPath();g.moveTo(x0,y);g.lineTo(lerp(x0,x1,eo(kr)),y);g.stroke();g.restore();
  pinC(g,x0,y,k);kick(g,'área de servicio',x0,y+70,k,20);pinC(g,x1,y,lin(t,V.nada,V.nada+.3));kick(g,'la siguiente',x1,y+70,lin(t,V.nada,V.nada+.3),20);
  countUp(g,0,100,' KM',W/2,y-150,lin(t,V.cien,V.cien+1),170,'#fff');kick(g,'de nada',W/2,y-40,lin(t,V.nada,V.nada+.3),30);vign(g,.5)}},
// 6 · el fondo de un mar seco · nadie va a enterarse
{a:V.conducir-.1,tr:'Z',draw(g,t,lt){bg(g,'K2',1.05,1.4,.5,.6,lt,6.5);coldGrade(g,.6);shade(g,.15);const kA=1-lin(t,V.pasa-.2,V.pasa);
  kick(g,'Es como conducir',W/2,820,lin(t,V.conducir,V.conducir+.3)*kA,30);rbox(g,'por el fondo de un mar seco',W/2,900,lin(t,V.mar-.4,V.mar)*kA,60);
  kick(g,'Si te pasa algo ahí',W/2,820,lin(t,V.pasa,V.pasa+.3),30);rbox(g,'nadie va a enterarse hasta que amanezca',W/2,900,lin(t,V.nadie,V.nadie+.4),56);vign(g,.6)}},
// 7 · enero de 1988
{a:V.enero-.1,tr:'Z',draw(g,t,lt){irisDate(g,'K1',lt,'ENERO','1988');vign(g,.5)}},
// 8 · Faye Knowles, de Perth a Melbourne
{a:V.faye-.1,tr:'L',draw(g,t,lt){const c=wLerp(wcam(3200,1530,3.2),wcam(3245,1545,2.4),lin(t,V.cruzap,V.cruzap+1.5));auMap(g,c);const [px,py]=P2(c,'perth'),[mx,my]=P2(c,'mel');
  pinC(g,px,py,lin(t,V.perth,V.perth+.3));kick(g,'Perth',px+20,py+60,lin(t,V.perth,V.perth+.3),22);
  thread(g,[[px,py],[(px+mx)/2,(py+my)/2+40],[mx,my]],lin(t,V.cruzap,V.melb+.6));pinC(g,mx,my,lin(t,V.melb,V.melb+.3));kick(g,'Melbourne',mx,my+60,lin(t,V.melb,V.melb+.3),22);
  ficha(g,'Faye Knowles','Madre · de Perth\nCruza el país en coche',W/2,850,lin(t,V.faye,V.faye+.45)*(1-lin(t,V.hijos-.3,V.hijos)),{head:'Testigo'});vign(g,.45)}},
// 9 · con sus tres hijos, ya adultos
{a:V.hijos-.1,tr:'U',draw(g,t,lt){bgBlur(g,'K2',lt,14,.55);kick(g,'Con sus tres hijos, ya adultos',W/2,170,lin(t,V.hijos,V.hijos+.3),30);
  [['Patrick',V.patrick,-.04],['Sean',V.sean,.03],['Wayne',V.wayne,-.02]].forEach(([n,t0,r],i)=>ficha(g,n,'Hijo de Faye',W/2+(i-1)*560,H/2+60,lin(t,t0-.15,t0+.3),{head:'Testigo',w:500,rot:r}));vign(g,.5)}},
// 10 · el Ford Telstar y los dos perros expuestos sobre negro (flotan y giran un poco)
{a:V.ford-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,32,38');spot(g,W/2-180,560,950,1);exhibit(g,'G1',W/2-200,580,1020,t,lin(lt,0,.6));
  const kd=lin(t,V.perros,V.perros+.6);spot(g,1600,640,420,kd);exhibit(g,'G17',1500,650,230,t,kd,{ph:1,f:'brightness(.95)'});exhibit(g,'G17',1720,670,210,t,lin(t,V.perros+.15,V.perros+.75),{ph:2,flip:1,f:'brightness(.95)'});
  tag(g,W/2-420,430,210,210,'Ford Telstar',lin(t,V.ford+.3,V.ford+.9));kick(g,'los dos perros de la familia',1610,900,lin(t,V.perros+.3,V.perros+.6),22);leak(g,lt);vign(g,.5)}},
// 11 · más de trece horas de viaje · conduce Sean · entre las 2 y las 4
{a:V.trece-.1,tr:'L',draw(g,t,lt){bgBlur(g,'K2',lt,12,.55);const kv=1-lin(t,V.conduce-.3,V.conduce+.2);if(kv>0){g.save();g.globalAlpha=kv;clipSeq(g,'c2',lt,{s0:1.04,s1:1.1});shade(g,.3);g.restore()}const kA=1-lin(t,V.conduce-.15,V.conduce+.1);countUp(g,0,13,' H',W/2,H/2-40,lin(t,V.trece,V.trece+.8)*kA,240,'#fff');kick(g,'de viaje',W/2,H/2+100,lin(t,V.trece+.4,V.trece+.7)*kA,32);
  const kc=lin(t,V.conduce,V.conduce+.4);clockMiss(g,W/2-380,H/2,230,10,10*cl(lin(t,V.entre2,V.entre2+1.6)),kc,t);kick(g,'Conduce Sean',W/2+330,H/2-80,kc,30);rbox(g,'entre las 2 y las 4',W/2+330,H/2+10,lin(t,V.entre2,V.entre2+.4),60);kick(g,'de la madrugada',W/2+330,H/2+95,lin(t,V.entre2+.6,V.entre2+.9),24);vign(g,.55)}},
// 12 · cerca de Mundrabilla, en la frontera entre dos estados
{a:V.cerca-.1,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3245,1545,2.4),wcam(3250,1480,4.4),lin(lt,0,1.8));auMap(g,c);const [x,y]=P2(c,'mun');
  const kb=lin(t,V.frontera,V.frontera+1);if(kb>0){const [ax,ay]=P2(c,'b129n'),[bx,by]=P2(c,'b129s');g.save();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4;g.setLineDash([18,12]);g.beginPath();g.moveTo(bx+4,by);g.lineTo(lerp(bx+4,ax,eo(kb)),lerp(by,ay,eo(kb)));g.stroke();g.restore()}
  pinC(g,x,y,lin(lt,1.4,1.7));pulse(g,x,y,t,lin(lt,1.4,1.7));title(g,'Mundrabilla',W/2,150,lin(t,V.cerca+.4,V.cerca+.8),84);
  kick(g,'Australia Occidental',x-330,y-260,lin(t,V.occ,V.occ+.3),22);kick(g,'Australia del Sur',x+330,y-260,lin(t,V.sur,V.sur+.3),22);vign(g,.45)}},
// 13 · primero ven una luz delante · piensan que es un camión
{a:V.luz-.1,tr:'L',draw(g,t,lt){const v=bg(g,'K1',1.15,1.4,.5,.6,lt,5.5);shade(g,.4);coldGrade(g,.4);const [hx,hy]=v.P(.5,.5);egg(g,hx,hy,lerp(10,22,lin(lt,0,5)),lin(t,V.luz+.5,V.luz+1),t);
  kick(g,'Primero ven una luz',W/2,150,lin(t,V.luz,V.luz+.3),32);rbox(g,'en el horizonte',W/2,230,lin(t,V.horiz,V.horiz+.4),60);
  const kt=lin(t,V.camion,V.camion+.5);if(kt>0){cut(g,'G18',1500,960,420*eo(kt),{a:kt*.85,f:'brightness(.45) saturate(.6)'});title(g,'¿un camión?',1500,520,kt,56)}vign(g,.55)}},
// 14 · ESQUEMA 3D: carretera en perspectiva, el coche en volumen y la luz que le da la vuelta (1 se acerca, 2 a su altura, 3 detrás)
{a:V.pero-.1,tr:'Z',draw(g,t,lt){const TK=[[V.pero,V.rapido+1.1],[V.altura-.2,V.altura+.9],[V.detras-.5,V.detras+.8]];
  const P=[[5200,300,0],[1500,230,-40],[60,230,-430],[-1150,210,0]];
  const pos=tt=>{let p=P[0];TK.forEach(([a,b],i)=>{const e=eio(lin(tt,a,b));p=p.map((v,j)=>lerp(v,P[i+1][j],e))});return p};
  const u=lin(lt,0,V.detras+2-(V.pero-.1));const c=cam3([0,90,0],lerp(Math.PI+.62,Math.PI-.42,eio(u)),lerp(.36,.52,eio(u)),lerp(1900,1550,eio(u)),1300);
  ground3(g,c,t*1400);car3(g,c);
  g.save();g.strokeStyle='rgba(255,215,120,.6)';g.lineWidth=4;g.setLineDash([14,12]);g.beginPath();let first=true;for(let tt=TK[0][0];tt<=t;tt+=.05){const q=c.P(pos(tt).map((v,j)=>j==1?3:v));if(!q)continue;first?g.moveTo(q[0],q[1]):g.lineTo(q[0],q[1]);first=false}g.stroke();g.restore();
  light3(g,c,pos(t),t,eo(lin(lt,.1,.6)),60);
  [[1,V.rapido,'se acerca'],[2,V.altura,'a su altura'],[3,V.detras,'detrás']].forEach(([n,t0,l],i)=>{const q=c.P([P[i+1][0],3,P[i+1][2]]);if(!q)return;const k=lin(t,t0+.4,t0+.7);g.save();g.strokeStyle=`rgba(227,18,27,${cl(k*2)})`;g.lineWidth=3;g.setLineDash([6,6]);const q2=c.P(P[i+1]);if(q2){g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q2[0],q2[1]);g.stroke()}g.restore();stepN(g,n,q[0],q[1]+40,k);kick(g,l,q[0],q[1]+100,k,20)});
  stamp(g,'SEGÚN LA FAMILIA',1500,960,.04,lin(t,V.segfam,V.segfam+.3),40);
  swapBox(g,[[V.pero,'la luz no se comporta como un camión'],[V.rapido-.2,'se acerca demasiado rápido'],[V.altura,'se pone a la altura del coche'],[V.detras-.2,'y luego aparece detrás']],t,W/2,150,54);vign(g,.5)}},
// 15 · un huevo dentro de una huevera
{a:V.desc-.1,tr:'L',draw(g,t,lt){const v=bg(g,'K3',1.08,1.6,.4,.42,lt,5.5);shade(g,.12);const [ex,ey]=v.P(.405,.415);egg(g,ex,ey,v.S(32),.85,t);tag(g,ex,ey-v.S(30),ex+420,ey-v.S(30)-170,'la luz',lin(t,V.desc+.5,V.desc+1.1));
  kick(g,'Faye la describe con una imagen muy concreta',W/2,860,lin(t,V.desc,V.desc+.3),26);rbox(g,'«un huevo dentro de una huevera»',W/2,945,lin(t,V.huevo,V.huevo+.4),58);vign(g,.55)}},
// 16 · brillante, amarillenta, de un metro de ancho
{a:V.brill-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,28,22');const s=lerp(1,1.08,lin(lt,0,5));egg(g,W/2,H/2-20,170*s,eo(lin(lt,0,.5)),t);
  swapBox(g,[[V.brill,'brillante'],[V.amar,'amarillenta']],t,W/2,150,60);dim(g,W/2-170*s*.85,H/2+230,W/2+170*s*.85,H/2+230,lin(t,V.metro,V.metro+.6),'≈ 1 M',90);vign(g,.45)}},
// 17 · Sean pisa el acelerador: casi 200 km/h
{a:V.pisa-.1,tr:'U',draw(g,t,lt){const [dx,dy]=shk(t,V.pisa+.3,4.5,7);g.save();camWrap(g,dx,dy,1.03);clipSeq(g,'c3',lt,{sp:.62,s0:1.05,s1:1.2,dur:6.5,f:'brightness(.8)'});shade(g,.25);g.restore();
  const [vx,vy]=[W/2,H*.48];streaks(g,vx,vy,t,lin(t,V.pisa+.2,V.pisa+.8));stamp(g,'SEGÚN SU RELATO',1500,260,.05,lin(t,V.segrel,V.segrel+.3),40);
  kick(g,'Sean pisa el acelerador',W/2,H/2-150,lin(t,V.pisa,V.pisa+.3),32);countUp(g,0,200,' KM/H',W/2,H/2,lin(t,V['200'],V['200']+1.3),190,'#fff');kick(g,'para quitársela de encima',W/2,H/2+120,lin(t,V['200']+1.4,V['200']+1.7),28);vign(g,.6)}},
// 18 · y no lo consigue · la luz les sigue (retrovisor)
{a:V.nolo-.1,tr:'Z',draw(g,t,lt){const v=bg(g,'K8',1.1,1.3,.53,.32,lt,4);shade(g,.1);const [mx,my]=v.P(.545,.245);egg(g,mx,my,v.S(16),.9,t);tag(g,mx+40,my,mx+460,my+40,'la luz, detrás',lin(t,V.sigue,V.sigue+.6));
  rbox(g,'y no lo consigue',W/2,830,lin(t,V.nolo,V.nolo+.4),60);kick(g,'La luz les sigue',W/2,920,lin(t,V.sigue,V.sigue+.3),32);vign(g,.55)}},
// 19 · un golpe seco en el techo
{a:V.entonces-.1,tr:'L',draw(g,t,lt){const [dx,dy]=shk(t,V.golpe,.7,40);g.save();camWrap(g,dx,dy,1.05);bg(g,'K3',1.3,1.15,.6,.45,lt,4.5,3);shade(g,.4);g.restore();flash(g,t,V.golpe,.6,.35);
  stamp(g,'SEGÚN LA FAMILIA',W/2,260,-.04,lin(t,V.entonces+.4,V.entonces+.7),42);huge(g,'UN GOLPE SECO',W/2,H/2+40,lin(t,V.golpe,V.golpe+.2),150,'#fff');kick(g,'en el techo',W/2,H/2+160,lin(t,V.techo,V.techo+.3),34);vign(g,.6)}},
// 20 · algo se ha posado encima: el coche expuesto sobre negro con la luz en el techo
{a:V.posado-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,30,36');spot(g,W/2,560,950,1);const r=exhibit(g,'G1',W/2,640,1150,t,lin(lt,0,.6));
  if(r)egg(g,W/2+40,r.top+30,70,eo(lin(lt,.3,.9)),t);
  title(g,'algo se ha posado encima',W/2,140,lin(t,V.posado,V.posado+.35),66);swapBox(g,[[V.vent,'Faye baja la ventanilla'],[V.toca,'saca la mano y toca lo que hay arriba']],t,W/2,230,46);vign(g,.5)}},
// 21 · blando, como de esponja, y caliente
{a:V.blando-.4,tr:'L',draw(g,t,lt){bgBlur(g,'K3',lt,9,.35);const warm=lin(t,V.caliente,V.caliente+1);g.save();g.globalCompositeOperation='overlay';g.fillStyle=`rgba(255,120,40,${.35*warm})`;g.fillRect(0,0,W,H);g.restore();
  kick(g,'Según Faye, era',W/2,H/2-110,lin(lt,0,.3),32);swapBox(g,[[V.blando,'blando'],[V.esponja,'como de esponja'],[V.caliente,'y estaba caliente']],t,W/2,H/2,92);vign(g,.55)}},
// 22 · un polvo negro, como ceniza
{a:V.mete-.1,tr:'Z',draw(g,t,lt){bg(g,'K3',1.3,1.1,.45,.45,lt,5,8);shade(g,.3);ash(g,t,lin(t,V.polvo,V.polvo+.8));
  kick(g,'Cuando mete la mano',W/2,H/2-100,lin(t,V.mete,V.mete+.3),32);rbox(g,'cubierta de un polvo negro',W/2,H/2,lin(t,V.polvo,V.polvo+.4),70);kick(g,'como ceniza',W/2,H/2+100,lin(t,V.ceniza,V.ceniza+.3),32);vign(g,.6)}},
// 23 · lo que viene después: el recorte real de The Canberra Times (21 ene 1988) con la frase subrayada
{a:V.viene-.1,tr:'U',draw(g,t,lt){doc(g,'D1',t,lt,{keys:[[V.viene-.1,344,330,.62],[V.famoso-.2,344,330,.62],[V.famoso+.9,400,370,1.45]],hl:[[V.famoso,325,650,361,26],[V.famoso+.35,62,330,379,26]],src:'THE CANBERRA TIMES · 21 DE ENERO DE 1988'});
  rbox(g,'lo que ha hecho famoso este caso',W/2,H-150,lin(t,V.famoso-.3,V.famoso+.1),56)}},
// 24 · el coche vibra y se levanta del suelo
{a:V.seg4-.1,tr:'Z',draw(g,t,lt){const [dx,dy]=shk(t,V.vibrar,3,9);g.save();camWrap(g,dx,dy+lerp(0,-60,eio(lin(t,V.levanta,V.levanta+2))),1.08);bg(g,'K4',1.05,1.2,.55,.5,lt,5);shade(g,.1);g.restore();
  stamp(g,'SEGÚN LOS CUATRO',1480,220,.05,lin(t,V.seg4,V.seg4+.3),42);swapBox(g,[[V.vibrar,'el coche empieza a vibrar'],[V.levanta,'y se levanta del suelo']],t,W/2,940,62);vign(g,.55)}},
// 25 · TABLERO: lo que pasa dentro del coche (olor, humo, zumbido, voces)
{a:V.olor-.1,tr:'L',draw(g,t,lt){const KF=[[V.olor,1000,780,.82],[V.cadaver+.2,1250,620,.95],[V.humo+.2,1450,780,.95],[V.zumb+.2,1350,900,.85],[V.raras+.2,1550,960,.88],[V.cinta+.4,1250,1000,.95]];
  let c=bCam(KF[0][1],KF[0][2],KF[0][3]);for(let i=1;i<KF.length;i++)c=bLerp(c,bCam(KF[i][1],KF[i][2],KF[i][3]),lin(t,KF[i][0]-.6,KF[i][0]+.6));board(g,c,t);
  const PH=[700,700],N=[['olor a\ncadáver',1430,430,.03,V.cadaver],['humo\nnegro',1960,760,-.04,V.humo],['zumbido\ngrave',1380,1130,.025,V.zumb],['voces lentas\ny más graves',2010,1250,-.03,V.raras]];
  N.forEach(([,x,y,,t0],i)=>{const from=i?[N[i-1][1],N[i-1][2]-60]:[PH[0],PH[1]-250];bThread(g,c,[from,[x,y-60]],lin(t,t0-.1,t0+.5))});
  polaroid(g,c,'K8',PH[0],PH[1],600,-.04,lin(lt,0,.5),'dentro del coche');N.forEach(([tx,x,y,r,t0])=>bNote(g,c,tx,x,y,r,lin(t,t0,t0+.4),50));
  bClip(g,c,'D1',[50,955,610,85],950,1330,760,.02,lin(t,V.raras+.2,V.raras+.6),t,[[V.cinta,62,650,981,26],[V.cinta+.35,62,330,1008,26]]);
  kick(g,'Un olor horrible llena el interior',W/2,90,lin(t,V.olor,V.olor+.3)*(1-lin(t,V.zumb-.3,V.zumb)),26);kick(g,'como una cinta que va a menos velocidad',W/2,H-70,lin(t,V.cinta,V.cinta+.3),26);vign(g,.5)}},
// 27 · Patrick: como si le estuvieran sacando el cerebro
{a:V.patr2-.1,tr:'L',draw(g,t,lt){bgBlur(g,'K8',lt,14,.6);ficha(g,'Patrick Knowles','Hijo de Faye\nIba en el coche',560,H/2,lin(lt,0,.45),{head:'Testigo',w:600});
  kick(g,'Una frase que da escalofríos',1300,300,lin(t,V.frase,V.frase+.3),26);note(g,'«Sintió como si le\nestuvieran sacando\nel cerebro»',1320,H/2+60,lin(t,V.cerebro-1.2,V.cerebro-.8),t,V.cerebro-1.2,40,{head:'Su relato',cps:34,w:660});vign(g,.5)}},
// 28 · de golpe el coche cae · revienta una rueda
{a:V.cae-.6,tr:'Z',draw(g,t,lt){const [dx,dy]=shk(t,V.cae+.25,.8,40);g.save();camWrap(g,dx,dy,1.04);bgDark(g,t,'30,30,34');spot(g,W/2,700,950,1);
  const lift=lerp(260,0,eio(lin(t,V.cae-.3,V.cae+.25)));dust(g,W/2,980,t,V.cae+.25,1.3);car(g,W/2,980,1000,{lift,lights:1});g.restore();flash(g,t,V.cae+.25,.5,.3);flash(g,t,V.rueda+.3,.35,.25);leak(g,lt,.5,false);
  title(g,'de golpe, el coche cae',W/2,150,lin(t,V.cae,V.cae+.3),70);rbox(g,'revienta una rueda trasera',W/2,240,lin(t,V.rueda,V.rueda+.4),54);vign(g,.55)}},
// 29 · 2.5D: travelling lateral con matorrales en tres capas y niebla entre ellas
{a:V.frenar-.1,tr:'L',draw(g,t,lt){const p=eio(lin(lt,0,5.8));bg(g,'K5',1.18,1.18,lerp(.38,.62,p),.55,lt,5.8);shade(g,.15);
  cut(g,'G19a',lerp(900,640,p),H-150,180,{sh:0,f:'brightness(.55)'});cut(g,'G19b',lerp(1300,980,p),H-110,230,{sh:0,flip:true,f:'brightness(.6)'});fog(g,t,.35);
  cut(g,'G19b',lerp(420,-60,p),H+30,420,{sh:0,f:'brightness(.5)'});cut(g,'G19c',lerp(1750,1150,p),H+40,520,{sh:0,flip:true,f:'brightness(.45)'});
  g.save();g.filter='blur(7px)';cut(g,'G19c',lerp(380,-700,p),H+160,900,{sh:0,f:'brightness(.3) blur(7px)'});cut(g,'G19b',lerp(2300,1300,p),H+160,820,{sh:0,flip:true,f:'brightness(.3) blur(7px)'});g.restore();
  kick(g,'Sean consigue frenar en el arcén',W/2,150,lin(t,V.frenar,V.frenar+.3),28);swapBox(g,[[V.corriendo,'los cuatro salen corriendo'],[V.matorr-.3,'a esconderse entre los matorrales']],t,W/2,235,56);vign(g,.55)}},
// 30 · esperan a oscuras · unos quince minutos
{a:V.esperan-.1,tr:'Z',draw(g,t,lt){bg(g,'K5',1.3,1.15,.4,.5,lt,5.5,9);shade(g,.55);const kc=lin(t,V.quince-.2,V.quince+.3);
  kick(g,'Esperan ahí, a oscuras',W/2,150,lin(t,V.esperan,V.esperan+.3),30);rbox(g,'a que la luz se vaya',W/2,235,lin(t,V.oscuras+.5,V.oscuras+.9),58);
  clockMiss(g,W/2-260,H/2+150,190,0,15*cl(lin(t,V.quince,V.quince+1.5)),kc,t);huge(g,'15 MIN',W/2+250,H/2+150,lin(t,V.quince+.3,V.quince+.6),150,'#fff');vign(g,.55)}},
// 31 · ESQUEMA de flujo sobre negro: vuelven → cambian la rueda → Mundrabilla
{a:V.vuelven-.1,tr:'L',draw(g,t,lt){bgDark(g,t,'34,34,40');g.save();camWrap(g,0,0,lerp(1.06,1,eo(lin(lt,0,7))));
  const C=[['K5',330,'vuelven al coche',V.vuelven],['K2',960,'cambian la rueda',V.rueda2],['K6',1590,'Mundrabilla',V.punto]];
  C.forEach(([n,x,l,t0],i)=>{flowCard(g,n,x,560,480,lin(t,t0,t0+.45),l,(i-1)*.02);if(i)arrowR(g,C[i-1][1]+260,560,x-262,lin(t,t0-.35,t0+.1))});g.restore();
  swapBox(g,[[V.vuelven,'Después'],[V.punto-.6,'hasta el siguiente punto con luz']],t,W/2,170,30,'k');rbox(g,'el área de servicio de Mundrabilla',W/2,930,lin(t,V.mund,V.mund+.4),54);vign(g,.45)}},
];

// EXPEDIENTE 3/5 · WESTALL (parte A) · 173 s · escenas a mano, ancladas a la voz
// Regla: los alumnos (menores) NUNCA salen en imagen: solo cifras y lugares.
let _qi=0;const Q=(ph,d=0)=>{const i=FIND(ph,_qi);_qi=i;return TT(i)+d};
const V={};[
 ['fecha','Seis de abril'],['mier','Un miercoles'],['wes','en Westall'],['barrio','un barrio obrero'],['mel','de Melbourne'],['diez','las diez y cuarto'],
 ['inst','En el instituto'],['gim','clase de gimnasia'],['campo','el campo de deportes'],['otro','Al otro lado'],['valla','de la valla'],['descamp','descampados'],['pinos','unos pinos'],['matorral','zona de matorral'],['grange','The Grange'],
 ['prof','Una profesora'],['muir','Jeanette Muir'],['primera','la primera adulta'],['algo','Algo cruza'],['bajo','bajo y en silencio'],['alumnos','los alumnos empiezan'],['senalar','a senalar'],
 ['segun','Segun los testigos'],['plateado','plateado'],['metal','metalico'],['cuenco','forma de cuenco'],['tam','Del tamano'],['coches','dos coches'],
 ['vent','No tiene ventanas'],['mot','ni motores'],['alas','ni alas'],['luces','ni luces'],['marcas','ni marcas'],['ruido','ningun ruido'],
 ['mueve','se mueve'],['sentido','no tiene sentido'],['quieto','se queda quieto'],['desliza','se desliza'],['gira','y gira'],['imposible','velocidad imposible'],
 ['entonces','Y entonces aparecen'],['avion','las avionetas'],['varios','Segun varios testigos'],['cinco','cinco aparatos'],['helice','de helice'],['llegan','llegan volando'],['vueltas','dar vueltas'],['rodear','intentaran rodearlo'],['perseg','o perseguirlo'],['consig','No lo consiguen'],
 ['cuatro','A cuatro kilometros'],['moor','Moorabbin'],['salen','de donde salen'],['todos','todos los dias'],
 ['para','Para entonces'],['colegio','todo el colegio'],['n485','cuatrocientos ochenta y cinco'],['n300','unos trescientos'],['fuera','acaban fuera'],['cielo','mirando al cielo'],
 ['esto','Esto no es'],['granjero','un granjero solo'],['entero','un colegio entero'],['luz','plena luz'],
 ['baja','El objeto baja'],['detras','detras de los pinos'],['m400','unos cuatrocientos metros'],['saltan','saltan la valla'],['corren','corren hacia'],['encuentran','lo que encuentran'],['famosa','mas famosa'],
 ['hierba','En la hierba'],['circulo','un circulo aplastado'],['espiral','en espiral'],['anillo','un anillo como'],['quemado','quemado'],
 ['segal','Segun algunos testigos'],['tres','tres marcas'],['alrededor','Y alrededor'],['huella','ninguna huella'],['ruedas','de ruedas'],['animales','de animales'],['personas','de personas'],
 ['carp','profesor de carpinteria'],['gerry','Gerry Shepherd'],['ojos','propios ojos'],['ciencias','profesor de ciencias'],['andrew','Andrew Greenwood'],['defendio','defendio lo que vio'],['vida','su vida'],
 ['hasta','Hasta aqui'],['masivo','avistamiento masivo'],['pero','Pero lo que paso'],['sesenta','sesenta anos'],['hable','se hable de Westall'],
 ['tarde','Esa misma tarde'],['director','el director'],['frank','Frank Samblebe'],['platillos','los platillos volantes'],['existen','no existen'],['prohib','tienen prohibido'],['prensa','con la prensa'],
 ['green2','A Greenwood'],['alumna','una alumna'],['periodista','un periodista'],['bronca','la bronca'],
 ['muchos','Segun muchos testigos'],['hombres','hombres de traje'],['uniforme','de uniforme azul'],['gob','del Gobierno'],['interr','son interrogados'],['despacho','el despacho'],
 ['n24','Veinticuatro testigos'],['policias','policias o militares'],['relatos','Segun varios relatos'],['soldados','hubo soldados'],['jeeps','con jeeps'],['camiones','camiones'],['geiger','contadores Geiger'],['detect','detectores de metales']
].forEach(([k,ph])=>V[k]=Q(ph));
const HITS={big:[V.algo,V.avion,V.n300,V.baja,V.famosa,V.pero,V.hombres],stamps:[V.segun,V.varios,V.segal,V.prohib,V.muchos,V.relatos],notes:[V.green2]};
const MEL=[3377.3,1601.3],WES=[3378.3,1602.9];
// ---- el sitio en 3D (esquema, no a escala): instituto · campo de deportes · valla · The Grange (pinos)
function box3(g,c,x0,x1,z0,z1,h,col){const F=[[[x0,0,z1],[x1,0,z1],[x1,h,z1],[x0,h,z1],[0,0,1],.85],[[x1,0,z0],[x0,0,z0],[x0,h,z0],[x1,h,z0],[0,0,-1],.6],[[x0,0,z0],[x0,0,z1],[x0,h,z1],[x0,h,z0],[-1,0,0],.7],[[x1,0,z1],[x1,0,z0],[x1,h,z0],[x1,h,z1],[1,0,0],.75],[[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0],[0,1,0],1]];
 F.forEach(([a,b,cc,d,n,l])=>{const ctr=[(a[0]+cc[0])/2,(a[1]+cc[1])/2,(a[2]+cc[2])/2];if(dot3(n,[c.C[0]-ctr[0],c.C[1]-ctr[1],c.C[2]-ctr[2]])<=0)return;poly3(g,c,[a,b,cc,d],`rgb(${col[0]*l|0},${col[1]*l|0},${col[2]*l|0})`,'rgba(0,0,0,.35)',1.5)})}
const PINES=[];for(let i=0;i<26;i++)PINES.push([2600+rnd(i*1.3)*1800,(rnd(i*2.7)-.5)*2600,['G20a','G20b','G20c'][i%3],380+rnd(i*4.1)*260]);PINES.sort((a,b)=>a[1]-b[1]);
function site3(g,c,o={}){field3(g,c,{day:1,nofence:1});
 quad3(g,c,[-1800,1,-1000],[800,1,-1000],[800,1,1000],[-1800,1,1000],'#4c6b3c',8,6);
 g.save();g.globalAlpha=.6;[[-1800,-1000,800,-1000],[800,-1000,800,1000],[800,1000,-1800,1000],[-1800,1000,-1800,-1000],[-500,-1000,-500,1000]].forEach(([a,b,cc,d])=>line3(g,c,[a,3,b],[cc,3,d],'#e8eee6',2));g.restore();
 box3(g,c,-3300,-2100,-900,900,320,[150,96,76]);
 for(let i=-8;i<=8;i++){const a=c.P([1000,0,i*190]),b=c.P([1000,150,i*190]);if(a&&b){g.strokeStyle='rgba(200,205,210,.8)';g.lineWidth=2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
 [50,145].forEach(y=>line3(g,c,[1000,y,-1520],[1000,y,1520],'rgba(210,215,220,.7)',2));
 if(o.ring)ring3(g,c,3400,0,300,0,o.ring,0,0);
 PINES.forEach(([x,z,n,w])=>bill3(g,c,n,[x,0,z],w,1,{f:'brightness(.85) saturate(.8)',sh:0}))}
// el objeto en el cielo del esquema
const DSC=t=>{const A=[-4200,1500,-400],B=[-200,1150,0],Cc=[900,1150,250],D=[3400,0,0];let p=A;
 [[V.algo-.4,V.bajo+.6,B],[V.desliza-.1,V.gira+.6,Cc],[V.baja-.2,V.detras+.6,D]].forEach(([a,b,P])=>{const e=eio(lin(t,a,b));p=p.map((v,j)=>lerp(v,P[j],e))});return p};
const SC=[
// 0 · expediente 3/5
{a:0,tr:null,draw(g,t,lt){expCard(g,t,lt,3,'Westall','Melbourne, Australia','6 de abril de 1966')}},
// 1 · un miércoles cualquiera: Westall, barrio obrero en las afueras de Melbourne
{a:V.mier-.1,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3378,1600,5),wcam(3378,1602,16),lin(lt,0,3.5));auMap(g,c);const [mx,my]=c.P(...MEL),[wx,wy]=c.P(...WES);
  pinC(g,mx,my,1,'#fff');kick(g,'Melbourne',mx-30,my-50,1,22,'right');const kw=lin(t,V.wes-.2,V.wes+.3);pinC(g,wx,wy,kw);pulse(g,wx,wy,t,kw);title(g,'Westall',wx+60,wy+10,kw,70,'left');
  kick(g,'un miércoles cualquiera',W/2,150,lin(t,V.mier,V.mier+.3),28);rbox(g,'un barrio obrero en las afueras de Melbourne',W/2,950,lin(t,V.barrio,V.barrio+.3),54);vign(g,.45)}},
// 2 · las diez y cuarto de la mañana · el instituto · clase de gimnasia
{a:V.diez-.3,tr:'L',draw(g,t,lt){bg(g,'W1',1.18,1.04,.5,.5,lt,6);shade(g,.15);const k1=1-lin(t,V.inst-.1,V.inst+.2);huge(g,'10:15',W/2,H/2-40,lin(t,V.diez,V.diez+.3)*k1,240,'#fff');kick(g,'de la mañana',W/2,H/2+110,lin(t,V.diez+.4,V.diez+.7)*k1,30);
  cap(g,'Instituto de Westall','clase de gimnasia',120,150,lin(t,V.inst,V.gim+.2),56);vign(g,.5)}},
// 3 · ESQUEMA 3D del sitio: campo de deportes · la valla · descampados, pinos, matorral: The Grange
{a:V.campo-.4,tr:'Z',draw(g,t,lt){const u=lin(lt,0,7);const c=cam3([300,200,0],lerp(2.35,2.02,eio(u)),lerp(.75,.42,eio(u)),lerp(5200,6800,eio(u)),1300);site3(g,c);
  {const q=c.P([-500,0,600]);if(q)tag(g,q[0],q[1],q[0]-200,q[1]+190,'campo de deportes',lin(t,V.campo,V.campo+.4),'right')}
  {const q=c.P([-2700,320,0]);if(q)tag(g,q[0],q[1],q[0]+120,q[1]-260,'el instituto',lin(t,V.campo+.5,V.campo+.9))}
  {const q=c.P([1000,150,-1300]);if(q)tag(g,q[0],q[1],q[0]+60,q[1]-230,'la valla',lin(t,V.valla-.2,V.valla+.3))}
  {const q=c.P([3400,600,0]);if(q)title(g,'The Grange',q[0],q[1]-80,lin(t,V.grange-.2,V.grange+.2),64)}
  swapBox(g,[[V.descamp,'descampados'],[V.pinos,'unos pinos'],[V.matorral,'y una zona de matorral']],t,W/2,960,54);vign(g,.4)}},
// 4 · la profesora Jeanette Muir, la primera adulta en darse cuenta
{a:V.prof-.1,tr:'L',draw(g,t,lt){bgBlur(g,'W1',lt,16,.55);ficha(g,'Jeanette Muir','profesora',W/2,480,lin(t,V.muir-.4,V.muir+.1),{head:'Testigo'});rbox(g,'la primera adulta en darse cuenta',W/2,880,lin(t,V.primera,V.primera+.4),56);vign(g,.55)}},
// 5 · algo cruza el cielo, bajo y en silencio · los alumnos gritan y señalan
{a:V.algo-.2,tr:'Z',draw(g,t,lt){bg(g,'W2',1.02,1.2,.58,.35,lt,6);shade(g,.1);rbox(g,'algo cruza el cielo',W/2,920,lin(t,V.algo,V.algo+.3)*(1-lin(t,V.bajo-.2,V.bajo)),60);
  swapBox(g,[[V.bajo,'bajo y en silencio'],[V.alumnos,'los alumnos empiezan a gritar'],[V.senalar-.2,'y a señalar']],t,W/2,920,60);vign(g,.45)}},
// 6 · según los testigos: plateado o blanco, metálico, cuenco boca abajo · del tamaño de uno o dos coches
{a:V.segun-.2,tr:'L',draw(g,t,lt){bgDark(g,t,'34,36,40');spot(g,W/2,520,900,1);const w=lerp(1100,900,lin(t,V.tam-.3,V.tam+.3));exhibit(g,'G6',W/2,520,w,t,lin(lt,0,.5),{f:'brightness(1)'});
  stamp(g,'SEGÚN LOS TESTIGOS',1520,160,.05,lin(t,V.segun,V.segun+.3),40);
  tag(g,W/2-180,420,W/2-720,250,'plateado o blanco',lin(t,V.plateado-.2,V.plateado+.4));tag(g,W/2+300,470,W/2+640,300,'metálico',lin(t,V.metal-.2,V.metal+.4),'right');
  title(g,'un cuenco boca abajo',W/2,880,lin(t,V.cuenco,V.cuenco+.4)*(1-lin(t,V.tam-.3,V.tam)),60);
  dim(g,W/2-450,760,W/2+450,760,lin(t,V.tam,V.tam+.6),'1-2 COCHES',64);vign(g,.5)}},
// 7 · no tiene ventanas, ni motores, ni alas, ni luces, ni marcas · ningún ruido
{a:V.vent-.2,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,32,36');g.save();g.globalAlpha=.25;exhibit(g,'G6',W/2,540,1400,t,1);g.restore();
  [[V.vent,'ventanas'],[V.mot,'motores'],[V.alas,'alas'],[V.luces,'luces'],[V.marcas,'marcas']].forEach(([t0,s],i)=>{const k=lin(t,t0-.1,t0+.25);if(k<=0)return;const x=W/2+(i-2)*350,y=500;title(g,s,x,y,k,44);g.save();g.globalAlpha=cl(k*2);g.strokeStyle=RED;g.lineWidth=8;const e=eo(cl(k*1.5-.3));g.beginPath();g.moveTo(x-125,y);g.lineTo(x-125+250*e,y);g.stroke();g.restore()});
  kick(g,'no tiene',W/2,380,lin(t,V.vent,V.vent+.3),28);huge(g,'NINGÚN RUIDO',W/2,780,lin(t,V.ruido-.2,V.ruido+.2),120,'#fff');vign(g,.5)}},
// 8 · ESQUEMA 3D del movimiento: se queda quieto · se desliza de lado · gira a una velocidad imposible
{a:V.mueve-.4,tr:'L',draw(g,t,lt){const c=cam3([300,800,0],lerp(2.15,1.95,lin(lt,0,7)),.18,4200,1300);site3(g,c);const P=DSC(t);
  const tr=[];for(let s=V.algo-.4;s<=t;s+=.1)tr.push(DSC(s));g.save();g.setLineDash([12,10]);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.beginPath();tr.forEach((p,i)=>{const q=c.P(p);if(q)i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.stroke();g.restore();
  const spin=lin(t,V.gira,V.imposible+.8);const b=bill3(g,c,'G6',P,620,1,{sh:0,f:'brightness(1.05)',rot:Math.sin(t*30)*.12*spin});
  if(b&&spin>0){g.save();g.strokeStyle=`rgba(255,255,255,${.6*spin})`;g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.ellipse(b[0],b[1]+b[3]/2,b[2]*.62+i*16,b[3]*.5+i*8,0,t*8+i,t*8+i+2.2);g.stroke()}g.restore()}
  swapBox(g,[[V.sentido-.5,'se mueve de una forma que no tiene sentido'],[V.quieto,'se queda quieto'],[V.desliza,'se desliza de lado'],[V.gira,'y gira a una velocidad imposible']],t,W/2,140,52);vign(g,.4)}},
// 9 · y entonces aparecen las avionetas
{a:V.entonces-.1,tr:'Z',draw(g,t,lt){bg(g,'W3',1.2,1.04,.55,.3,lt,5);shade(g,.12);kick(g,'Y entonces',W/2,800,lin(t,V.entonces,V.entonces+.3),30);rbox(g,'aparecen las avionetas',W/2,890,lin(t,V.avion-.2,V.avion+.1),64);vign(g,.5)}},
// 10 · ESQUEMA 3D: cinco avionetas de hélice dan vueltas alrededor del objeto · no lo consiguen
{a:V.varios-.2,tr:'L',draw(g,t,lt){const T=[500,1150,0];const c=cam3([500,1000,0],2.05+lt*.04,.16,3300,1300);site3(g,c);
  const ka=lin(t,V.llegan-.4,V.vueltas+.4),esc=lin(t,V.consig,V.consig+1.4);const P=[T[0]+esc*2400,T[1]+esc*900,T[2]];
  const L=[];for(let i=0;i<5;i++){const R=lerp(3800,900+i*90,eio(ka)),a=t*.55+i/5*Math.PI*2,h=T[1]+Math.sin(t*.9+i)*120+(i-2)*40;const f=s=>[T[0]+Math.cos(a+s)*R,h,T[2]+Math.sin(a+s)*R];L.push([f(0),f(.05),i])}
  const ds=L.map(([p])=>c.P(p)),dd=c.P(P);const order=L.map((l,i)=>[ds[i]?ds[i][2]:1e9,i]).sort((a,b)=>b[0]-a[0]);let drawn=false;
  const drawD=()=>{bill3(g,c,'G6',P,620,1,{sh:0})};order.forEach(([z,i])=>{if(!drawn&&dd&&z<dd[2]){drawD();drawn=true}const [p,p2]=L[i];const q=c.P(p),q2=c.P(p2);if(!q||!q2)return;const right=q2[0]>q[0];bill3(g,c,right?['G5b','G5c'][i%2]:['G5a','G5d'][i%2],p,360,cl(ka*3),{sh:0,f:'brightness(.95)'})});if(!drawn)drawD();
  stamp(g,'SEGÚN VARIOS TESTIGOS',1500,280,.05,lin(t,V.varios,V.varios+.3),38);
  swapBox(g,[[V.cinco-.2,'cinco aparatos pequeños, de hélice'],[V.llegan,'llegan volando bajo'],[V.vueltas-.2,'dan vueltas alrededor del objeto'],[V.rodear-.2,'como si intentaran rodearlo'],[V.perseg-.2,'o perseguirlo'],[V.consig,'no lo consiguen']],t,W/2,140,52);vign(g,.4)}},
// 11 · a cuatro kilómetros: el aeropuerto de Moorabbin
{a:V.cuatro-.2,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,34,38');const ax=W/2-480,bx=W/2+480,y=560;const k1=lin(t,V.cuatro,V.cuatro+.3),k2=lin(t,V.moor-.3,V.moor+.2);
  g.save();g.globalAlpha=.3;g.strokeStyle='#fff';g.lineWidth=1;for(let i=0;i<16;i++){g.beginPath();g.moveTo(0,i*72);g.lineTo(W,i*72);g.stroke();g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,H);g.stroke()}g.restore();
  pinC(g,ax,y,k1);title(g,'Westall',ax,y+90,k1,52);pinC(g,bx,y,k2,'#fff');title(g,'aeropuerto de Moorabbin',bx,y+90,k2,52);dim(g,ax,y-120,bx,y-120,lin(t,V.cuatro+.3,V.cuatro+.9),'4 KM',80);
  const kp=lin(t,V.salen-.2,V.todos+.5);for(let i=0;i<3;i++){const u=((t-V.salen)*.35+i/3)%1;if(kp<=0||t<V.salen)break;const x=lerp(bx,ax-100,u),yy=y-260-Math.sin(u*Math.PI)*120-i*30;g.save();g.globalAlpha=kp*Math.sin(u*Math.PI);const im=I['G5a'];g.drawImage(im,x-90,yy-42,180,180*im.height/im.width);g.restore()}
  rbox(g,'de donde salen avionetas así todos los días',W/2,930,lin(t,V.salen-.2,V.salen+.2),54);vign(g,.5)}},
// 12 · la noticia corre: de 485 alumnos, unos 300 acaban fuera mirando al cielo
{a:V.para-.1,tr:'L',draw(g,t,lt){bgBlur(g,'W1',lt,18,.6);kick(g,'la noticia ha corrido por todo el colegio',W/2,180,lin(t,V.para,V.para+.3),26);
  const kA=lin(t,V.n485-.2,V.n485+.8)*(1-lin(t,V.n300-.4,V.n300-.1));countUp(g,0,485,'',W/2,H/2-40,kA,260,'#fff');kick(g,'alumnos en el instituto',W/2,H/2+120,kA,30);
  const kB=lin(t,V.n300-.2,V.n300+.7);countUp(g,0,300,'',W/2,H/2-40,kB,260,RED);rbox(g,'acaban fuera, mirando al cielo',W/2,H/2+140,lin(t,V.fuera,V.fuera+.3),56);vign(g,.55)}},
// 13 · esto no es un granjero solo a la una de la madrugada: es un colegio entero, a plena luz del día
{a:V.esto-.1,tr:'Z',draw(g,t,lt){const kB=lin(t,V.entero-.3,V.entero+.2);const sx=lerp(W,W/2,eio(kB));
  g.save();g.beginPath();g.rect(0,0,sx,H);g.clip();bg(g,'R1',1.1,1.18,.45,.5,lt,6);coldGrade(g,.5);shade(g,.3);g.restore();
  if(kB>0){g.save();g.beginPath();g.rect(sx,0,W-sx,H);g.clip();bg(g,'W1',1.25,1.12,.5,.5,lt,6);shade(g,.1);g.restore();g.fillStyle='#fff';g.fillRect(sx-3,0,6,H)}
  rbox(g,'un granjero solo · 1:00',lerp(W/2,W/4,eio(kB)),900,lin(t,V.granjero-.2,V.granjero+.2),50);rbox(g,'un colegio entero · de día',W*.75,900,lin(t,V.entero,V.luz+.2),50);
  kick(g,'Esto no es',W/2,150,lin(t,V.esto,V.esto+.3)*(1-kB),28);vign(g,.5)}},
// 14 · ESQUEMA 3D: baja y desaparece detrás de los pinos, a unos 400 m · algunos saltan la valla y corren
{a:V.baja-.3,tr:'L',draw(g,t,lt){const c=cam3([800,300,0],lerp(2.2,2.0,lin(lt,0,8)),lerp(.55,.42,lin(lt,0,8)),6200,1300);site3(g,c);const P=DSC(t);bill3(g,c,'G6',P,620,1-lin(t,V.detras+.2,V.detras+.6),{sh:0});
  PINES.filter(p=>p[0]<3300).forEach(([x,z,n,w])=>bill3(g,c,n,[x,0,z],w,1,{f:'brightness(.85) saturate(.8)',sh:0}));
  {const a=c.P([-500,20,0]),b=c.P([3400,20,0]);if(a&&b)dim(g,a[0],a[1],b[0],b[1],lin(t,V.m400-.2,V.m400+.6),'≈ 400 M',70)}
  const kr=lin(t,V.saltan-.2,V.corren+.6);if(kr>0){g.save();g.setLineDash([16,12]);g.strokeStyle=`rgba(255,60,60,${kr})`;g.lineWidth=6;g.beginPath();const s=[];for(let u=0;u<=kr;u+=.02)s.push(c.P([lerp(200,3000,u),5,lerp(500,150,u)]));s.forEach((q,i)=>q&&(i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])));g.stroke();g.restore();const e=s[s.length-1];if(e)arrowR(g,e[0]-1,e[1],e[0],1)}
  swapBox(g,[[V.baja,'el objeto baja'],[V.detras-.4,'y desaparece detrás de los pinos'],[V.saltan-.2,'algunos alumnos saltan la valla'],[V.corren,'y corren hacia allí']],t,W/2,140,52);vign(g,.4)}},
// 15 · lo que encuentran: la parte más famosa del caso
{a:V.encuentran-.1,tr:'Z',draw(g,t,lt){bgBlur(g,'W4',lt,14,.55);kick(g,'Y lo que encuentran',W/2,H/2-140,lin(t,V.encuentran,V.encuentran+.3),30);huge(g,'LA PARTE MÁS FAMOSA',W/2,H/2,lin(t,V.famosa-.2,V.famosa+.2),120,'#fff');kick(g,'del caso',W/2,H/2+110,lin(t,V.famosa+.4,V.famosa+.7),30);vign(g,.55)}},
// 16 · en la hierba: círculo aplastado, hierba retorcida en espiral, anillo quemado o descolorido
{a:V.hierba-.1,tr:'L',draw(g,t,lt){bg(g,'W4',1.04,1.22,.45,.62,lt,7);shade(g,.15);
  swapBox(g,[[V.circulo,'un círculo aplastado'],[V.espiral-.4,'hierba retorcida en espiral'],[V.anillo,'un anillo quemado o descolorido']],t,W/2,940,60);vign(g,.5)}},
// 17 · ESQUEMA 3D del círculo: tres marcas hundidas (según algunos testigos) · alrededor, ninguna huella
{a:V.segal-.2,tr:'Z',draw(g,t,lt){const c=cam3([0,0,0],lerp(-.9,-.3,lin(lt,0,9)),lerp(1.15,.8,lin(lt,0,9)),2100,1300);field3(g,c,{day:1,nofence:1});ring3(g,c,0,0,380,t,1,0,0);
  const km=lin(t,V.tres-.1,V.tres+.6);[0,1,2].forEach(i=>{const a=i/3*Math.PI*2+.5,p=c.P([Math.cos(a)*190,2,Math.sin(a)*190]);if(!p||km<=0)return;const s=c.f/p[2];g.save();g.globalAlpha=cl(km*3-i);g.fillStyle='#100d08';g.beginPath();g.ellipse(p[0],p[1],38*s,20*s,0,0,7);g.fill();g.strokeStyle=RED;g.lineWidth=3;g.stroke();g.restore()});
  {const p=c.P([Math.cos(.5)*190,2,Math.sin(.5)*190]);if(p)tag(g,p[0],p[1],p[0]+380,p[1]-200,'tres marcas hundidas',km)}
  stamp(g,'SEGÚN ALGUNOS TESTIGOS',440,280,-.05,lin(t,V.segal,V.segal+.3),38);
  const kh=lin(t,V.alrededor-.1,V.alrededor+.6);if(kh>0){g.save();g.setLineDash([12,10]);g.strokeStyle=`rgba(255,255,255,${.8*kh})`;g.lineWidth=3;g.beginPath();for(let i=0;i<=64;i++){const a=i/64*Math.PI*2;const p=c.P([Math.cos(a)*720,3,Math.sin(a)*720]);if(p)i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke();g.restore()}
  [[V.ruedas,'ruedas'],[V.animales,'animales'],[V.personas,'personas']].forEach(([t0,s],i)=>{const k=lin(t,t0-.1,t0+.25);if(k<=0)return;const x=W/2+(i-1)*360,y=950;title(g,s,x,y,k,48);g.save();g.globalAlpha=cl(k*2);g.strokeStyle=RED;g.lineWidth=7;g.beginPath();g.moveTo(x-110,y);g.lineTo(x-110+220*eo(cl(k*1.5-.3)),y);g.stroke();g.restore()});
  rbox(g,'ninguna huella',W/2,140,lin(t,V.huella-.3,V.huella),58);vign(g,.45)}},
// 18 · los profesores: Gerry Shepherd lo vio · Andrew Greenwood lo defendió toda su vida
{a:V.carp-.3,tr:'L',draw(g,t,lt){bgDark(g,t,'34,32,30');ficha(g,'Gerry Shepherd','profesor de carpintería',W/2-400,460,lin(t,V.gerry-.4,V.gerry+.1),{head:'Testigo',rot:-.04});kick(g,'lo vio con sus propios ojos',W/2-400,720,lin(t,V.ojos-.3,V.ojos),26);
  ficha(g,'Andrew Greenwood','profesor de ciencias',W/2+400,500,lin(t,V.andrew-.4,V.andrew+.1),{head:'Testigo',rot:.03});rbox(g,'lo defendió el resto de su vida',W/2+400,780,lin(t,V.defendio,V.defendio+.4),46);vign(g,.5)}},
// 19 · hasta aquí, un avistamiento masivo
{a:V.hasta-.1,tr:'Z',draw(g,t,lt){bg(g,'W2',1.25,1.12,.6,.35,lt,4);shade(g,.2);kick(g,'Hasta aquí',W/2,800,lin(t,V.hasta,V.hasta+.3),30);rbox(g,'un avistamiento masivo',W/2,890,lin(t,V.masivo-.4,V.masivo),64);vign(g,.5)}},
// 20 · pero lo que pasó después: sesenta años más tarde, todavía se habla de Westall
{a:V.pero-.1,tr:'U',draw(g,t,lt){bgBlur(g,'W1',lt,20,.75);kick(g,'Pero lo que pasó después',W/2,H/2-170,lin(t,V.pero,V.pero+.3),30);countUp(g,0,60,' AÑOS',W/2,H/2-20,lin(t,V.sesenta-.2,V.sesenta+.9),200,'#fff');
  rbox(g,'y en Australia todavía se habla de Westall',W/2,H/2+150,lin(t,V.hable-.8,V.hable-.4),54);vign(g,.6)}},
// 21 · esa misma tarde: el director, Frank Samblebe · «los platillos volantes no existen» · prohibido hablar con la prensa
{a:V.tarde-.1,tr:'L',draw(g,t,lt){bg(g,'W5',1.05,1.18,.5,.45,lt,9);shade(g,.4);kick(g,'Esa misma tarde',W/2,150,lin(t,V.tarde,V.tarde+.3)*(1-lin(t,V.frank-.2,V.frank)),28);
  const kf=1-lin(t,V.platillos-.3,V.platillos);ficha(g,'Frank Samblebe','director del instituto',W/2,480,lin(t,V.director-.2,V.frank+.2)*kf,{head:'Director'});
  rbox(g,'«los platillos volantes no existen»',W/2,H/2-40,lin(t,V.platillos-.2,V.platillos+.2)*(1-lin(t,V.prohib-.3,V.prohib)),62);stamp(g,'PROHIBIDO HABLAR CON LA PRENSA',W/2,H/2+60,-.04,lin(t,V.prohib,V.prohib+.3),62);vign(g,.6)}},
// 22 · TABLERO: Greenwood y una alumna hablaron con un periodista: les echan la bronca
{a:V.green2-.1,tr:'Z',draw(g,t,lt){const KF=[[V.green2,900,700,.85],[V.periodista,1300,760,.75],[V.bronca+.3,1250,800,.68]];let c=bCam(KF[0][1],KF[0][2],KF[0][3]);for(let i=1;i<KF.length;i++)c=bLerp(c,bCam(KF[i][1],KF[i][2],KF[i][3]),lin(t,KF[i][0]-.6,KF[i][0]+.6));board(g,c,t);
  bNote(g,c,'Andrew Greenwood\nprofesor',780,620,-.04,lin(t,V.green2,V.green2+.4),50);bNote(g,c,'una alumna',800,1000,.03,lin(t,V.alumna,V.alumna+.4),50);bNote(g,c,'hablaron con\nun periodista',1650,780,-.02,lin(t,V.periodista,V.periodista+.4),56,'#f3e9a8');
  bThread(g,c,[[780,560],[1650,700]],lin(t,V.periodista,V.periodista+.6));bThread(g,c,[[800,960],[1650,700]],lin(t,V.periodista+.2,V.periodista+.8));
  stamp(g,'BRONCA',W/2,H-200,-.05,lin(t,V.bronca-.1,V.bronca+.2),90);vign(g,.5)}},
// 23 · según muchos testigos: hombres de traje oscuro o uniforme azul, «del Gobierno» · interrogatorios en el despacho del director
{a:V.muchos-.2,tr:'L',draw(g,t,lt){bg(g,'W5',1.2,1.04,.45,.5,lt,10);shade(g,.25);stamp(g,'SEGÚN MUCHOS TESTIGOS',1480,170,.05,lin(t,V.muchos,V.muchos+.3),38);
  swapBox(g,[[V.hombres,'hombres de traje oscuro'],[V.uniforme-.2,'o de uniforme azul oscuro'],[V.gob-.3,'que dicen venir «del Gobierno»'],[V.interr-.3,'algunos alumnos son interrogados'],[V.despacho,'en el despacho del director']],t,W/2,930,58);vign(g,.6)}},
// 24 · veinticuatro testigos recuerdan policías o militares
{a:V.n24-.1,tr:'Z',draw(g,t,lt){bgBlur(g,'W6',lt,16,.6);countUp(g,0,24,'',W/2,H/2-60,lin(t,V.n24,V.n24+.8),300,'#fff');kick(g,'testigos recuerdan haber visto',W/2,H/2+120,lin(t,V.n24+.6,V.n24+.9),30);rbox(g,'policías o militares',W/2,H/2+210,lin(t,V.policias-.3,V.policias),60);vign(g,.55)}},
// 25 · según varios relatos: soldados con jeeps, camiones, contadores Geiger y detectores de metales
{a:V.relatos-.2,tr:'L',draw(g,t,lt){const v=bg(g,'W6',1.04,1.2,.4,.6,lt,7);shade(g,.1);stamp(g,'SEGÚN VARIOS RELATOS',1480,170,.05,lin(t,V.relatos,V.relatos+.3),38);
  swapBox(g,[[V.soldados,'soldados'],[V.jeeps,'jeeps'],[V.camiones,'camiones'],[V.geiger-.1,'contadores Geiger'],[V.detect-.1,'y detectores de metales']],t,W/2,940,62);vign(g,.5)}}
];

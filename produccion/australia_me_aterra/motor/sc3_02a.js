// EXPEDIENTE 2/5 · ROSEDALE (parte A) · 164 s · escenas a mano, ancladas a la voz
let _qi=0;const Q=(ph,d=0)=>{const i=FIND(ph,_qi);_qi=i;return TT(i)+d};
const V={};[
 ['fecha','Treinta de septiembre'],['rose','Rosedale, un pueblo'],['gipps','de Gippsland'],['vic','Victoria'],['dosh','dos horas de Melbourne'],['una','Es la una'],['finca','En una finca'],['white','White Acres'],['ocho','ocho kilometros'],
 ['duerme','duerme el hombre'],['george','George Blackwell'],['54','cincuenta y cuatro'],['acosto','Se acosto'],['despierta','Le despierta'],['silbido','Un silbido agudo'],['chirr','chirriante'],['nada','a nada'],
 ['debajo','Y debajo'],['vacas','las vacas'],['bram','Estan bramando'],['caballo','El caballo corre'],['panico','presa del panico'],['sale','Blackwell sale'],['valla','a una valla'],['segrel','segun su relato'],['pasar','ve pasar'],['tres','tres metros del suelo'],
 ['cupula','forma de cupula'],['arriba','La parte de arriba'],['naranja','mas ancha, naranja'],['luces','luces naranjas'],['vent','ventanillas redondas'],['alas','Ni alas'],['diam','ocho metros de diametro'],['alto','casi cinco de alto'],['casa','una casa pequena'],
 ['cruza','cruza el prado'],['quieto','se queda quieto'],['deposito','encima del deposito'],['hormigon','de hormigon'],['45','cuarenta y cinco mil'],['minuto','un minuto'],['baja','despues baja'],['posa','se posa en'],
 ['aqui','Aqui Blackwell'],['poca','muy poca gente'],['moto','Coge su moto'],['suzuki','Suzuki roja'],['quince','unos quince metros'],['entonces','Y entonces'],['raro','algo muy raro'],['temblar','sentirse temblar'],['flan','como un flan'],
 ['ruido','El ruido es'],['oidos','taparse los oidos'],['tresmin','unos tres minutos'],['sube','el silbido sube'],['chillido','chillido horrible'],['tubo','tubo negro'],['explosion','una explosion'],['rafaga','una rafaga'],['tira','casi le tira'],
 ['eleva','se eleva'],['este','hacia el este'],['caen','caen cosas'],['piedras','piedras'],['hierbas','hierbas'],['excr','excrementos'],['trozo','un trozo del prado'],['reloj','mira su reloj'],['parado','Esta parado'],['diez','y diez'],
 ['normal','Lo normal'],['todo','quedo todo'],['amanecer','Al amanecer'],['circulo','un circulo'],['ochom','ocho metros y medio'],['espiral','en espiral'],['contrario','sentido contrario'],['quemada','parece quemada'],
 ['dentro','Dentro del circulo'],['seis','seis marcas'],['rueda','de una rueda'],['intacta','esta intacta'],['flores','Las flores amarillas'],['desap','han desaparecido'],['rastro','un rastro de piedras'],['esteb','hacia el este']
].forEach(([k,ph])=>V[k]=Q(ph));
const HITS={big:[V.silbido,V.cupula,V.posa,V.explosion,V.parado,V.todo],stamps:[V.segrel,V.entonces+.6,V.tubo-.4],notes:[]};
const ROS=[3393.7,1605.6];
// mundo 3D de la granja: depósito en el origen, punto de aterrizaje L, la moto a 15 m de L (1 unidad = 1 cm)
const LND=[1500,0,700],MOTO=[600,0,-300];
function ufoPos(t){const A=[-5200,330,-300],B=[0,520,0],C=[LND[0],0,LND[2]],D=[5400,1500,700];let p=A;
 const seg=[[V.cruza-.4,V.quieto+.4,B],[V.baja-.2,V.posa+.6,C],[V.eleva-.2,V.este+1.4,D]];seg.forEach(([a,b,P])=>{const e=eio(lin(t,a,b));p=p.map((v,j)=>lerp(v,P[j],e))});
 const hov=t>V.quieto&&t<V.baja?Math.sin(t*2.2)*14:0;return[p[0],p[1]+hov,p[2]]}
function farm3(g,t,c,o={}){field3(g,c,o);const zt=c.P([0,0,0]),zm=c.P(MOTO),mb=o.moto&&zt&&zm&&zm[2]>zt[2];if(mb)bill3(g,c,'G2',MOTO,190,o.moto,{f:'brightness(.75)'});cyl3(g,c,0,0,210,360);const P=ufoPos(t);const k=o.ufo??1;
 const q=c.P([P[0],2,P[2]]);if(q&&k>0){g.save();g.globalCompositeOperation='screen';const s=c.f/q[2];const gr=g.createRadialGradient(q[0],q[1],0,q[0],q[1],700*s);gr.addColorStop(0,`rgba(255,150,60,${.35*k})`);gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(q[0]-700*s,q[1]-700*s,1400*s,1400*s);g.restore()}
 if(o.moto&&!mb)bill3(g,c,'G2',MOTO,190,o.moto,{f:'brightness(.75)'});
 const b=k>0?bill3(g,c,'G7',P,800,k,{f:'brightness(.95)',glow:'rgba(255,150,70,.8)',sh:P[1]<60?1:0}):null;return{P,b}}
const SC=[
// 0 · expediente 2/5
{a:0,tr:null,draw(g,t,lt){expCard(g,t,lt,2,'Rosedale','Victoria, Australia','30 de septiembre de 1980')}},
// 1 · el mapa: Rosedale, Gippsland, a dos horas de Melbourne
{a:V.rose-.1,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3330,1560,2.6),wcam(3388,1600,9),lin(lt,0,2.4));auMap(g,c);const [mx,my]=P2(c,'mel'),[rx,ry]=c.P(...ROS);
  pinC(g,rx,ry,lin(t,V.rose,V.rose+.3));pulse(g,rx,ry,t,lin(t,V.rose,V.rose+.3));title(g,'Rosedale',rx,ry-120,lin(t,V.rose+.2,V.rose+.6),76);kick(g,'un pueblo ganadero de Gippsland',rx,ry+80,lin(t,V.gipps,V.gipps+.3),22);
  const kd=lin(t,V.dosh-.3,V.dosh+.9);pinC(g,mx,my,kd);kick(g,'Melbourne',mx,my+60,kd,22);thread(g,[[mx,my],[(mx+rx)/2,(my+ry)/2-50],[rx,ry]],kd);rbox(g,'a dos horas de Melbourne',W/2,950,lin(t,V.dosh,V.dosh+.4),52);vign(g,.45)}},
// 2 · la una de la madrugada · la finca White Acres · duerme George Blackwell
{a:V.una-.1,tr:'L',draw(g,t,lt){bg(g,'R1',1.04,1.2,.35,.45,lt,9);coldGrade(g,.4);shade(g,.2);
  const k1=1-lin(t,V.finca-.2,V.finca+.1);clockMiss(g,W/2,H/2-30,210,0,0,lin(t,V.una,V.una+.4)*k1,t);rbox(g,'la una de la madrugada',W/2,H/2+250,lin(t,V.una+.2,V.una+.5)*k1,56);
  cap(g,'Una finca a 8 km del pueblo','White Acres',120,150,lin(t,V.white-.3,V.white+.2)*(1-lin(t,V.duerme-.3,V.duerme)),56);
  ficha(g,'George Blackwell','54 años · cuida la finca',W/2+420,820,lin(t,V.george-.2,V.george+.3),{head:'Testigo'});vign(g,.55)}},
// 3 · se acostó a las 22:30 · le despierta un ruido
{a:V.acosto-.1,tr:'Z',draw(g,t,lt){bgBlur(g,'R1',lt,18,.7);const kd=1-lin(t,V.despierta-.2,V.despierta+.1);huge(g,'22:30',W/2,H/2-30,lin(t,V.acosto,V.acosto+.3)*kd,220,'#fff');kick(g,'se acostó',W/2,H/2+110,lin(t,V.acosto,V.acosto+.3)*kd,30);
  const kr=lin(t,V.despierta,V.despierta+.25);flash(g,t,V.despierta+.3,.35);const [dx,dy]=shk(t,V.despierta+.3,.5,16);g.save();g.translate(dx,dy);huge(g,'UN RUIDO',W/2,H/2,kr,200,'#fff');g.restore();vign(g,.6)}},
// 4 · un silbido agudo, chirriante, que no se parece a nada
{a:V.silbido-.1,tr:'U',draw(g,t,lt){bgDark(g,t,'30,30,36');wave(g,H/2,t,lerp(9,14,lin(lt,0,4)),70,eo(lin(lt,0,.4)),'255,255,255');
  swapBox(g,[[V.silbido,'un silbido agudo'],[V.chirr,'chirriante'],[V.nada-.6,'que no se parece a nada']],t,W/2,830,66);vign(g,.5)}},
// 5 · las vacas bramando · el caballo, presa del pánico
{a:V.debajo-.1,tr:'L',draw(g,t,lt){const [dx,dy]=shk(t,V.bram,2.5,7);g.save();camWrap(g,dx,dy,1);bg(g,'R2',1.03,1.18,lerp(.4,.7,lin(lt,0,9)),.5,lt,9);g.restore();coldGrade(g,.3);shade(g,.2);
  kick(g,'Y debajo, otro sonido que sí conoce',W/2,160,lin(t,V.debajo,V.debajo+.3)*(1-lin(t,V.caballo-.3,V.caballo)),26);swapBox(g,[[V.vacas,'las vacas'],[V.bram,'bramando, desesperadas'],[V.caballo,'el caballo corre de un lado a otro'],[V.panico,'presa del pánico']],t,W/2,920,58);vign(g,.6)}},
// 6 · sale, se sube a una valla · y según su relato ve pasar el objeto a tres metros del suelo
{a:V.sale-.1,tr:'Z',draw(g,t,lt){const v=bg(g,'R3',1.25,1.05,.5,.35,lt,10);shade(g,.12);
  kick(g,'Blackwell sale por la puerta de atrás',W/2,160,lin(t,V.sale,V.sale+.3)*(1-lin(t,V.valla+.6,V.valla+.9)),26);rbox(g,'y se sube a una valla para ver mejor',W/2,240,lin(t,V.valla-.4,V.valla)*(1-lin(t,V.pasar,V.pasar+.3)),50);
  stamp(g,'SEGÚN SU RELATO',1500,170,.05,lin(t,V.segrel,V.segrel+.3),40);const [ax,ay]=v.P(.5,.55),[bx,by]=v.P(.5,.86);dim(g,ax+v.S(330),ay,bx+v.S(330),by,lin(t,V.tres,V.tres+.6),'3 M',70);vign(g,.55)}},
// 7 · la cúpula expuesta sobre negro: blanca arriba, naranja abajo, luces, ventanillas, ni alas ni cola
{a:V.cupula-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'34,30,28');spot(g,W/2,560,1000,1);exhibit(g,'G7',W/2,560,1150,t,lin(lt,0,.6),{f:'brightness(.95)'});
  title(g,'un objeto con forma de cúpula',W/2,140,lin(t,V.cupula,V.cupula+.35),62);
  tag(g,W/2-60,430,W/2-520,300,'blanca',lin(t,V.arriba,V.arriba+.6),'right');tag(g,W/2+380,650,W/2+640,820,'más ancha, naranja',lin(t,V.naranja-.3,V.naranja+.3),'right');
  tag(g,W/2+400,560,W/2+720,400,'luces naranjas y azules',lin(t,V.luces,V.luces+.6),'right');tag(g,W/2-200,470,W/2-560,830,'ventanillas redondas',lin(t,V.vent-.3,V.vent+.3),'right');
  stamp(g,'NI ALAS NI COLA',W/2,960,-.03,lin(t,V.alas,V.alas+.3),50);vign(g,.5)}},
// 8 · el tamaño: 8 m de diámetro, casi 5 de alto, como una casa pequeña
{a:V.diam-.5,tr:'L',draw(g,t,lt){bgDark(g,t,'30,30,36');spot(g,W/2,600,900,1);const w=1050;exhibit(g,'G7',W/2,580,w,t,1,{f:'brightness(.9)'});
  dim(g,W/2-w/2,880,W/2+w/2,880,lin(t,V.diam,V.diam+.6),'≈ 8 M',80);dim(g,W/2+w/2+70,320,W/2+w/2+70,820,lin(t,V.alto,V.alto+.6),'≈ 5 M',70);
  rbox(g,'el tamaño de una casa pequeña',W/2,150,lin(t,V.casa-.3,V.casa+.1),58);vign(g,.5)}},
// 9 · ESQUEMA 3D: cruza el prado, se queda quieto sobre el depósito (≈1 minuto) y se posa en la hierba
{a:V.cruza-.6,tr:'Z',draw(g,t,lt){const u=lin(lt,0,13);const c=cam3([600,250,200],lerp(-1.05,-.35,eio(u)),lerp(.42,.3,eio(u)),lerp(4600,3700,eio(u)),1300);const {P,b}=farm3(g,t,c);
  const kt=lin(t,V.hormigon-.2,V.hormigon+.4);{const q=c.P([0,360,0]);if(q)tag(g,q[0],q[1],q[0]-420,q[1]+200,'depósito · 45.000 litros',kt,'right')}
  const km=lin(t,V.minuto-.3,V.minuto+.2)*(1-lin(t,V.baja-.3,V.baja));if(km>0&&b){countUp(g,0,1,' MIN',b[0],b[1]-90,km,90,'#fff')}
  const kl=lin(t,V.posa,V.posa+.5);{const q=c.P([LND[0],2,LND[2]]);if(q){pinC(g,q[0],q[1],kl);kick(g,'se posa en la hierba',q[0],q[1]+60,kl,22)}}
  swapBox(g,[[V.cruza,'cruza el prado'],[V.quieto,'se queda quieto, flotando'],[V.deposito,'encima del depósito de agua'],[V.minuto-.4,'más o menos un minuto'],[V.baja,'y después baja']],t,W/2,140,54);vign(g,.45)}},
// 10 · aquí Blackwell hace algo que muy poca gente haría
{a:V.aqui-.1,tr:'L',draw(g,t,lt){bg(g,'R4',1.14,1.04,.35,.6,lt,6);shade(g,.35);kick(g,'Aquí Blackwell hace algo',W/2,820,lin(t,V.aqui,V.aqui+.3),28);rbox(g,'que muy poca gente haría',W/2,905,lin(t,V.poca-.2,V.poca+.2),60);vign(g,.6)}},
// 11 · coge su moto, una pequeña Suzuki roja
{a:V.moto-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'36,28,28');spot(g,W/2,600,900,1);exhibit(g,'G2',W/2,600,1050,t,lin(lt,0,.6));kick(g,'Coge su moto',W/2,150,lin(t,V.moto,V.moto+.3),30);tag(g,W/2+150,470,W/2+640,280,'una pequeña Suzuki roja',lin(t,V.suzuki-.3,V.suzuki+.3),'right');vign(g,.5)}},
// 12 · ESQUEMA 3D: para a unos quince metros
{a:V.quince-.9,tr:'L',draw(g,t,lt){const c=cam3([750,150,700],lerp(-1.9,-1.55,eio(lin(lt,0,4))),.3,2600,1300);farm3(g,t,c,{moto:eo(lin(lt,0,.4))});
  const k=lin(t,V.quince-.2,V.quince+.6);{const a=c.P([MOTO[0],10,MOTO[2]]),b=c.P([LND[0],10,LND[2]]);if(a&&b)dim(g,a[0],a[1]+40,b[0],b[1]+40,k,'15 M',70)}
  {const q=c.P([MOTO[0],200,MOTO[2]]);if(q)tag(g,q[0],q[1],q[0]+280,q[1]-160,'Blackwell',lin(lt,.2,.7))}vign(g,.45)}},
// 13 · algo muy raro en el cuerpo: temblar por dentro, como un flan · el ruido · tres minutos
{a:V.entonces-.1,tr:'Z',draw(g,t,lt){const [dx,dy]=[Math.sin(t*41)*4*lin(t,V.temblar,V.temblar+.5),Math.cos(t*37)*4*lin(t,V.temblar,V.temblar+.5)];g.save();camWrap(g,dx,dy,1.02);bg(g,'R4',1.05,1.2,.62,.5,lt,12);g.restore();shade(g,.3);
  stamp(g,'SEGÚN CUENTA',1500,170,.05,lin(t,V.entonces+.6,V.entonces+.9),40);kick(g,'nota algo muy raro en el cuerpo',W/2,170,lin(t,V.raro,V.raro+.3)*(1-lin(t,V.temblar-.3,V.temblar)),26);
  const kA=1-lin(t,V.ruido-.3,V.ruido);kick(g,'sentirse temblar por dentro',W/2,820,lin(t,V.temblar,V.temblar+.3)*kA,30);rbox(g,'«como un flan en un plato»',W/2,905,lin(t,V.flan,V.flan+.4)*kA,60);
  const kB=lin(t,V.ruido,V.ruido+.3);rbox(g,'tiene que taparse los oídos',W/2,905,kB*(1-lin(t,V.tresmin-.2,V.tresmin)),60);clockMiss(g,W/2,H/2-60,170,0,3*cl(lin(t,V.tresmin,V.tresmin+1.2)),lin(t,V.tresmin-.2,V.tresmin+.2),t);
  kick(g,'unos tres minutos',W/2,H/2+170,lin(t,V.tresmin+.3,V.tresmin+.6),28);vign(g,.6)}},
// 14 · el silbido sube y se convierte en un chillido
{a:V.sube-.6,tr:'U',draw(g,t,lt){bgDark(g,t,'40,22,22');const ka=lin(t,V.sube,V.chillido+.4);wave(g,H/2,t,lerp(8,26,ka),lerp(60,170,ka),eo(lin(lt,0,.3)),ka>.6?'255,70,70':'255,255,255');
  swapBox(g,[[V.sube-.3,'el silbido sube'],[V.chillido-.5,'y se convierte en un chillido horrible']],t,W/2,880,58);vign(g,.5)}},
// 15 · un tubo negro, una explosión, una ráfaga de aire caliente
{a:V.tubo-.6,tr:'Z',draw(g,t,lt){const [dx,dy]=shk(t,V.explosion,1.2,30);g.save();camWrap(g,dx,dy,lerp(1,1.08,lin(t,V.explosion,V.explosion+.3)));bg(g,'R4',1.2,1.32,.6,.55,lt,6);g.restore();shade(g,.2);flash(g,t,V.explosion,.7,.5);dust(g,W/2,H*.8,t,V.rafaga,1,70);
  stamp(g,'SEGÚN SU RELATO',1500,170,.05,lin(t,V.tubo-.4,V.tubo-.1),40);swapBox(g,[[V.tubo-.2,'debajo se hincha un tubo negro'],[V.explosion,'una explosión'],[V.rafaga,'una ráfaga de aire caliente'],[V.tira-.2,'casi le tira de la moto']],t,W/2,920,58);vign(g,.6)}},
// 16 · ESQUEMA 3D: se eleva y se marcha hacia el este · caen piedras, hierbas, excrementos
{a:V.eleva-.6,tr:'L',draw(g,t,lt){const c=cam3([2200,600,500],lerp(1.95,2.2,eio(lin(lt,0,9))),.28,4200,1300);const {P,b}=farm3(g,t,c,{moto:1});
  {const a=c.P([2600,30,700]),e=c.P([5200,30,700]);const k=lin(t,V.este-.4,V.este+.4);if(a&&e&&k>0){arrowR(g,a[0],a[1],e[0],k);kick(g,'ESTE',e[0]+40,e[1],k,26,'left')}}
  const kf=lin(t,V.caen,V.caen+.5);if(kf>0&&b){g.save();for(let i=0;i<60;i++){const s=rnd(i*3.3),u=((t-V.caen)*1.3+s)%1;const x=b[0]+(rnd(i*7.1)-.5)*b[2]*.6,y=b[1]+b[3]*.8+u*500;g.globalAlpha=kf*(1-u);g.fillStyle=i%3?'#3a2f22':'#6a6a52';g.fillRect(x,y,5+s*8,5+s*6)}g.restore()}
  swapBox(g,[[V.eleva,'se eleva y se marcha hacia el este'],[V.caen,'y de debajo caen cosas'],[V.piedras,'piedras, hierbas'],[V.excr,'excrementos de vaca'],[V.trozo-.5,'como si se hubiera llevado un trozo del prado']],t,W/2,140,52);vign(g,.45)}},
// 17 · mira su reloj: parado a la una y diez
{a:V.reloj-.2,tr:'Z',draw(g,t,lt){bgDark(g,t,'34,32,30');spot(g,W/2,540,800,1);exhibit(g,'G16',W/2,540,360,t,lin(lt,0,.6));kick(g,'Blackwell mira su reloj',W/2,150,lin(t,V.reloj,V.reloj+.3),28);
  rbox(g,'parado a la 1:10',W/2,960,lin(t,V.parado,V.parado+.4),70);vign(g,.5)}},
// 18 · lo normal es que no quede nada · pero aquí quedó todo
{a:V.normal-.1,tr:'L',draw(g,t,lt){bg(g,'R5',1.2,1.08,.5,.6,lt,6.5);shade(g,.35);kick(g,'Lo normal en una historia así',W/2,820,lin(t,V.normal,V.normal+.3)*(1-lin(t,V.todo-.6,V.todo-.3)),28);rbox(g,'es que al día siguiente no quede nada',W/2,905,lin(t,V.normal+1.2,V.normal+1.6)*(1-lin(t,V.todo-.6,V.todo-.3)),52);
  huge(g,'PERO QUEDÓ TODO',W/2,H/2,lin(t,V.todo-.3,V.todo),150,'#fff');vign(g,.6)}},
// 19 · al amanecer: el círculo en el prado
{a:V.amanecer-.1,tr:'Z',draw(g,t,lt){const v=bg(g,'R5',1.02,1.25,.45,.62,lt,7);coldGrade(g,.2);shade(g,.15);kick(g,'Al amanecer',W/2,150,lin(t,V.amanecer,V.amanecer+.3),30);
  const [ax,ay]=v.P(.12,.6),[bx,by]=v.P(.88,.6);dim(g,ax,ay+v.S(140),bx,by+v.S(140),lin(t,V.ochom,V.ochom+.6),'8,5 M',80);rbox(g,'hierba aplastada en espiral',W/2,240,lin(t,V.espiral-.4,V.espiral),52);vign(g,.55)}},
// 20 · ESQUEMA 3D del anillo: espiral antihoraria, quemada, seis radios intactos, flores fuera, rastro hacia el este
{a:V.contrario-.5,tr:'Z',draw(g,t,lt){const u=lin(lt,0,18);const c=cam3([0,0,0],lerp(-1.3,-.3,eio(u)),lerp(1.2,.62,eio(u)),lerp(2300,2600,eio(u)),1300);field3(g,c,{dawn:1});
  g.save();for(let i=0;i<260;i++){const a=rnd(i*1.7)*Math.PI*2,r=520+rnd(i*3.9)*1300;const p=c.P([Math.cos(a)*r,3,Math.sin(a)*r]);if(!p)continue;const ka=1;g.fillStyle=`rgba(230,200,60,${.8*ka})`;g.beginPath();g.arc(p[0],p[1],Math.max(1.5,6*c.f/p[2]),0,7);g.fill()}g.restore();
  const ks=lin(t,V.seis,V.seis+1.6);ring3(g,c,0,0,425,t,eo(lin(lt,0,.6)),6,ks);
  const ka=lin(t,V.contrario,V.contrario+1.2);if(ka>0){g.save();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=5;g.beginPath();const s=[];for(let i=0;i<=30*ka;i++){const a=-i/30*Math.PI*1.5;const p=c.P([Math.cos(a)*520,6,Math.sin(a)*520]);if(p)s.push(p)}s.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();if(s.length>2){const [x1,y1]=s[s.length-1],[x0,y0]=s[s.length-3];const an=Math.atan2(y1-y0,x1-x0);g.fillStyle='#fff';g.beginPath();g.moveTo(x1+Math.cos(an)*18,y1+Math.sin(an)*18);g.lineTo(x1+Math.cos(an+2.5)*18,y1+Math.sin(an+2.5)*18);g.lineTo(x1+Math.cos(an-2.5)*18,y1+Math.sin(an-2.5)*18);g.fill()}g.restore()}
  const kr=lin(t,V.rastro,V.rastro+1.2);if(kr>0){g.save();for(let i=0;i<50*kr;i++){const x=440+i*36+(rnd(i)-.5)*60,z=(rnd(i*2.3)-.5)*120;const p=c.P([x,4,z]);if(!p)continue;g.fillStyle='#4a3e30';g.beginPath();g.arc(p[0],p[1],Math.max(2,9*c.f/p[2]),0,7);g.fill()}g.restore();const e=c.P([2400,4,0]);if(e)kick(g,'hacia el este',e[0],e[1]-50,lin(t,V.esteb,V.esteb+.3),22)}
  swapBox(g,[[V.contrario,'en sentido contrario a las agujas del reloj'],[V.quemada-.4,'tan oscura que parece quemada'],[V.seis-.2,'seis marcas como los radios de una rueda'],[V.intacta-.3,'donde la hierba está intacta'],[V.flores,'las flores amarillas'],[V.desap-.3,'han desaparecido de dentro del anillo'],[V.rastro-.2,'y un rastro de piedras y restos hacia el este']],t,W/2,140,50);vign(g,.45)}}
];

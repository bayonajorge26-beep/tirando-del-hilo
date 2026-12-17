// EXPEDIENTE 2/5 · ROSEDALE (parte B) · 155 s · escenas a mano, ancladas a la voz
let _qi=0;const Q=(ph,d=0)=>{const i=FIND(ph,_qi);_qi=i;return TT(i)+d};
const V={};[
 ['dep','Y luego esta el deposito'],['vacio','Esta vacio'],['45','cuarenta y cinco mil'],['fondo','En el fondo'],['barro','barro en el centro'],['algas','hay algas'],['subido','hubiera subido'],['desap','desaparecer'],
 ['idea','Para que te hagas'],['grifo','por el grifo'],['tresd','tres dias'],['noche','Esa noche se vacio'],['hora','menos de una hora'],
 ['dueno','El dueno de la finca'],['calla','no se lo calla'],['sig','Al dia siguiente'],['oct','primero de octubre'],['gt','el Gippsland Times'],['portada','en portada'],['foto','con una foto'],['senal','senalando la marca'],
 ['unico','no fue el unico'],['camion','Un camionero'],['madr','de la madrugada'],['seguido','le habia seguido'],['tra','desde Traralgon'],['ros','hasta Rosedale'],['decir','Es decir'],['finca','hacia la finca'],['hora2','justo a esa hora'],
 ['dias','En los dias siguientes'],['malo','se pone malo'],['dolor','Dolores de cabeza'],['misma','a la misma hora'],['sudor','sudores'],['insom','insomnio'],['vomit','vomitos'],['semana','una semana larga'],
 ['reloj','Su reloj'],['tresd2','tres dias'],['mesa','encima de la mesa'],['para','se para cada vez'],['muneca','en la muneca'],['vacas','las vacas no quieren'],['circulo','al circulo'],['reunir','consiguen reunirlas'],
 ['invest','Investigadores de ovnis'],['toda','de toda Australia'],['chalker','Bill Chalker'],['keith','Keith Basterfield'],['seish','seis horas'],['muestras','muestras de tierra'],
 ['meses','Tres meses despues'],['anillo','el anillo sigue'],['calva','una calva'],['crecer','vuelve a crecer'],
 ['toca','Toca ser honestos'],['anal','Los analisis del suelo'],['concl','nada concluyente'],['rad','Ni radiacion'],['mat','ningun material'],
 ['vaciado','Del vaciado'],['demostrar','podido demostrar'],['tampoco','pero tampoco'],['fuga','una fuga'],['alguien','o alguien'],
 ['testigo','Y del testigo principal'],['palabra','su palabra'],['inv2','Los investigadores de la epoca'],['mentia','que mentia'],['gano','no gano nada'],
 ['prensa','Segun la prensa local'],['burlas','burlas'],['marcha','acabo marchandose'],
 ['hoy','A dia de hoy'],['listas','todas las listas'],['fisicas','pruebas fisicas'],['meses2','en los meses siguientes'],['granjas','otras granjas'],['marcas','mas marcas'],['depos','mas depositos'],
 ['enros','En Rosedale el testigo'],['solo','un hombre solo'],['denoche','de noche'],['granja','una granja'],
 ['pero','Pero catorce'],['antes','anos antes'],['barrio','un barrio de Melbourne'],['parecida','cosa parecida'],['luz','plena luz del dia'],['diez','las diez de la manana'],['cientos','cientos de personas']
].forEach(([k,ph])=>V[k]=Q(ph));
const HITS={big:[V.vacio,V.hora,V.unico,V.semana,V.toca,V.pero],stamps:[V.seguido,V.dolor-.3,V.concl,V.prensa],notes:[V.portada,V.senal]};
const ROS=[3393.7,1605.6],TRA=[3390.9,1606.1],WES=[3378.3,1602.9];
// depósito en corte: se ve el agua por dentro (nivel 0..1), el barro del fondo y las algas de arriba
function tank3(g,c,lvl,o={}){const R=210,Hh=360,N=40;const P=(a,y,r=R)=>c.P([Math.cos(a)*r,y,Math.sin(a)*r]);const ring=(y,r=R)=>{const s=[];for(let i=0;i<=N;i++)s.push(P(i/N*Math.PI*2,y,r));return s};
 const poly=(s,fill)=>{if(s.some(p=>!p))return;g.fillStyle=fill;g.beginPath();s.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 const vis=a=>{const nx=Math.cos(a),nz=Math.sin(a);return nx*c.C[0]+nz*c.C[2]>R};
 poly(ring(0),'#1b1a17');
 // pared interior del fondo
 for(let i=0;i<N;i++){const a0=i/N*Math.PI*2,a1=(i+1)/N*Math.PI*2;if(vis((a0+a1)/2))continue;const l=.5+.25*Math.sin(a0);poly([P(a0,0),P(a1,0),P(a1,Hh),P(a0,Hh)],`rgb(${95*l|0},${95*l|0},${90*l|0})`);
  if(o.alg>0){g.globalAlpha=o.alg;poly([P(a0,Hh*.8),P(a1,Hh*.8),P(a1,Hh*.93),P(a0,Hh*.93)],'rgb(58,92,48)');g.globalAlpha=1}}
 // barro en el centro
 if(o.mud>0){const s=ring(4,R*.55);g.globalAlpha=o.mud;poly(s,'#3b2c1d');poly(ring(22,R*.3),'#4e3a26');g.globalAlpha=1}
 // agua
 if(lvl>.005){const y=Hh*lvl;g.save();g.globalAlpha=.55;for(let i=0;i<N;i++){const a0=i/N*Math.PI*2,a1=(i+1)/N*Math.PI*2;if(!vis((a0+a1)/2))continue;poly([P(a0,0),P(a1,0),P(a1,y),P(a0,y)],'#2f5f78')}poly(ring(y),'#4b86a3');g.restore();
  const s=ring(y);g.strokeStyle='rgba(170,220,240,.6)';g.lineWidth=2;g.beginPath();s.forEach((p,i)=>p&&(i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])));g.stroke()}
 // pared delantera: casi transparente, solo el canto
 g.save();g.globalAlpha=.16;for(let i=0;i<N;i++){const a0=i/N*Math.PI*2,a1=(i+1)/N*Math.PI*2;if(!vis((a0+a1)/2))continue;poly([P(a0,0),P(a1,0),P(a1,Hh),P(a0,Hh)],'#cfcfc8')}g.restore();
 g.strokeStyle='rgba(230,230,225,.8)';g.lineWidth=3;[0,Hh].forEach(y=>{const s=ring(y);g.beginPath();s.forEach((p,i)=>p&&(i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])));g.stroke()});
 if(o.leak>0){const a=-1.2;const p=P(a,40);if(p){g.save();g.strokeStyle=`rgba(255,60,60,${o.leak})`;g.lineWidth=4;g.setLineDash([10,8]);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+60,p[1]+30);g.stroke();g.restore()}}}
// barra de vaciado (comparación grifo / esa noche)
function drain(g,x,y,w,h,v,col,k){if(k<=0)return;g.save();g.globalAlpha=cl(k*2);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=4;g.strokeRect(x-w/2,y-h,w,h);g.fillStyle=col;const hh=h*cl(v);g.fillRect(x-w/2+6,y-hh+(hh>6?6:0),w-12,Math.max(0,hh-12));g.restore()}
// carretera 3D Traralgon → Rosedale (eje X), con el camión y la luz que le sigue
function road3(g,c){field3(g,c);quad3(g,c,[-9000,1,-160],[9000,1,-160],[9000,1,160],[-9000,1,160],'#1d1d1f',30,1);
 g.save();g.globalAlpha=.7;for(let i=-45;i<45;i++)quad3(g,c,[i*200,2,-6],[i*200+100,2,-6],[i*200+100,2,6],[i*200,2,6],'#d8c76a',1,1);g.restore()}
const TRK=t=>lerp(-5200,4200,lin(t,V.camion-.3,V.hora2+.4));
const SC=[
// 0 · y luego está el depósito: vacío
{a:0,tr:null,draw(g,t,lt){const v=bg(g,'R6',1.22,1.06,.5,.55,lt,4);coldGrade(g,.3);shade(g,.25);kick(g,'Y luego está el depósito',W/2,170,lin(t,V.dep,V.dep+.3)*(1-lin(t,V.vacio-.2,V.vacio)),30);
  huge(g,'VACÍO',W/2,H/2,lin(t,V.vacio,V.vacio+.25),210,'#fff');vign(g,.6)}},
// 1 · ESQUEMA 3D del depósito en corte: 45.000 litros · barro en el centro · algas arriba · como si el agua hubiera subido
{a:V['45']-.3,tr:'Z',draw(g,t,lt){const u=lin(lt,0,11);const c=cam3([0,150,0],lerp(-.9,-.2,eio(u)),lerp(.55,.75,eio(u)),lerp(1500,1250,eio(u)),1300);field3(g,c);
  const up=lin(t,V.subido-.2,V.subido+.6),dn=lin(t,V.desap-.2,V.desap+.9);const lvl=.72*(1-eio(lin(t,V['45']+.6,V.fondo)))+.95*eio(up)*(1-eio(dn));
  tank3(g,c,lvl,{mud:lin(t,V.fondo,V.barro+.3),alg:lin(t,V.algas,V.algas+.5)});
  const kn=lin(t,V['45'],V['45']+.3)*(1-lin(t,V.fondo-.2,V.fondo));huge(g,Math.round(lerp(45000,0,lin(t,V['45']+.4,V.fondo-.2))).toLocaleString('es-ES')+' L',W/2,170,kn,96,'#fff');
  {const q=c.P([0,26,0]);if(q)tag(g,q[0],q[1],q[0]+380,q[1]+170,'barro en el centro',lin(t,V.barro-.2,V.barro+.4))}
  {const q=c.P([Math.cos(-2.4)*210,310,Math.sin(-2.4)*210]);if(q)tag(g,q[0],q[1],q[0]-380,q[1]-160,'algas en lo alto',lin(t,V.algas,V.algas+.5),'right')}
  swapBox(g,[[V.subido-.5,'como si el agua hubiera subido'],[V.desap-.1,'antes de desaparecer']],t,W/2,980,54);vign(g,.45)}},
// 2 · comparación: por el grifo ≈ 3 días · esa noche, menos de 1 hora
{a:V.idea-.1,tr:'L',draw(g,t,lt){bgDark(g,t,'32,34,38');kick(g,'Para que te hagas una idea',W/2,130,lin(t,V.idea,V.idea+.3),26);
  const kA=lin(t,V.grifo-.4,V.grifo),kB=lin(t,V.noche-.3,V.noche);const xA=W/2-380,xB=W/2+380,yb=800;
  drain(g,xA,yb,260,420,1-.12*lin(t,V.grifo,V.grifo+6),'#3f7a96',kA);drain(g,xB,yb,260,420,1-lin(t,V.hora-.2,V.hora+1),'#3f7a96',kB);
  title(g,'por el grifo',xA,yb+70,kA,44);huge(g,'≈ 3 DÍAS',xA,300,lin(t,V.tresd,V.tresd+.3),96,'#fff');
  title(g,'esa noche',xB,yb+70,kB,44);huge(g,'< 1 HORA',xB,300,lin(t,V.hora,V.hora+.3),96,RED);vign(g,.5)}},
// 3 · TABLERO: el dueño no se lo calla · Gippsland Times, 1 de octubre, en portada · foto señalando la marca
{a:V.dueno-.1,tr:'Z',draw(g,t,lt){const KF=[[V.dueno,1250,820,.6],[V.gt,820,620,.95],[V.foto+.2,1560,760,.9],[V.senal+.8,1250,820,.62]];
  let c=bCam(KF[0][1],KF[0][2],KF[0][3]);for(let i=1;i<KF.length;i++)c=bLerp(c,bCam(KF[i][1],KF[i][2],KF[i][3]),lin(t,KF[i][0]-.6,KF[i][0]+.6));board(g,c,t);
  polaroid(g,c,'R1',1560,560,520,.04,lin(t,V.dueno,V.dueno+.5),'White Acres');bNote(g,c,'el dueño\nno se lo calla',820,1080,-.04,lin(t,V.calla,V.calla+.4),46);
  bNote(g,c,'GIPPSLAND TIMES\n1 de octubre de 1980\nen portada',820,600,-.03,lin(t,V.gt,V.gt+.4),56);polaroid(g,c,'R5',1600,1060,560,-.05,lin(t,V.foto,V.foto+.5),'la marca del suelo');
  bThread(g,c,[[820,500],[1560,400]],lin(t,V.portada,V.portada+.6));bThread(g,c,[[820,500],[1600,920]],lin(t,V.senal,V.senal+.6));
  kick(g,'Al día siguiente',W/2,80,lin(t,V.sig,V.sig+.3)*(1-lin(t,V.gt,V.gt+.3)),24);vign(g,.5)}},
// 4 · Blackwell no fue el único
{a:V.unico-1,tr:'L',draw(g,t,lt){bgBlur(g,'R3',lt,16,.55);kick(g,'Y Blackwell',W/2,H/2-140,lin(lt,0,.3),30);huge(g,'NO FUE EL ÚNICO',W/2,H/2,lin(t,V.unico-.1,V.unico+.2),150,'#fff');kick(g,'que vio algo esa noche',W/2,H/2+140,lin(t,V.unico+.6,V.unico+.9),30);vign(g,.6)}},
// 5 · ESQUEMA 3D: un camionero, a la una de la madrugada, seguido por un objeto de Traralgon a Rosedale
{a:V.camion-.1,tr:'Z',draw(g,t,lt){const x=TRK(t);const c=cam3([x+600,150,0],lerp(1.89,2.14,lin(lt,0,10)),.22,2600,1300);road3(g,c);
  [[-4300,'TRARALGON'],[4600,'ROSEDALE']].forEach(([px,n])=>{const a=c.P([px,0,-260]),b=c.P([px,420,-260]);if(a&&b){g.strokeStyle='#ddd';g.lineWidth=3;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();title(g,n,b[0],b[1]-20,1,40)}});
  bill3(g,c,'G18',[x,0,40],620,1,{f:'brightness(.7)'});glow3(g,c,[x+330,90,40],170,'255,240,200',.55);
  const ko=lin(t,V.seguido-.3,V.seguido+.3);const L=[x-650+Math.sin(t*1.7)*60,520+Math.sin(t*2.3)*40,40];glow3(g,c,L,320,'255,170,90',.45*ko);glow3(g,c,L,110,'255,250,235',ko);
  clockMiss(g,260,260,110,0,0,lin(t,V.madr-.6,V.madr)*(1-lin(t,V.decir,V.decir+.3)),t);kick(g,'1:00',260,410,lin(t,V.madr-.4,V.madr)*(1-lin(t,V.decir,V.decir+.3)),30);
  stamp(g,'SEGÚN SU TESTIMONIO',1520,180,.05,lin(t,V.seguido,V.seguido+.3),38);
  swapBox(g,[[V.camion,'un camionero'],[V.seguido-.2,'un objeto le había seguido'],[V.tra,'desde Traralgon hasta Rosedale'],[V.decir+.3,'justo hacia la finca'],[V.hora2-.1,'y justo a esa hora']],t,W/2,960,56);vign(g,.45)}},
// 6 · se pone malo: los síntomas, uno a uno
{a:V.dias-.1,tr:'L',draw(g,t,lt){bgBlur(g,'R1',lt,20,.75);kick(g,'En los días siguientes',W/2,150,lin(t,V.dias,V.dias+.3),26);title(g,'Blackwell se pone malo',W/2,230,lin(t,V.malo-.2,V.malo+.2),62);
  [[V.dolor,'dolores de cabeza'],[V.misma,'cada día a la misma hora'],[V.sudor,'sudores'],[V.insom,'insomnio'],[V.vomit,'vómitos después del desayuno']].forEach(([t0,s],i)=>{const k=lin(t,t0-.15,t0+.25);if(k<=0)return;const y=380+i*96;g.save();g.globalAlpha=cl(k*2);g.fillStyle=RED;g.fillRect(560,y-14,28,28);g.restore();title(g,s,620,y,k,48,'left')});
  stamp(g,'UNA SEMANA LARGA',W/2,930,-.04,lin(t,V.semana,V.semana+.3),56);stamp(g,'SEGÚN SU RELATO',1560,330,.06,lin(t,V.dolor-.3,V.dolor),34);vign(g,.55)}},
// 7 · el reloj: en la mesa funciona, en la muñeca se para (tres días)
{a:V.reloj-.2,tr:'Z',draw(g,t,lt){const sw=lin(t,V.para-.4,V.para);g.save();g.globalAlpha=1;bg(g,'R7',1.04,1.18,.6,.55,lt,7);g.restore();shade(g,lerp(.2,.45,sw));
  kick(g,'Su reloj',W/2,150,lin(t,V.reloj,V.reloj+.3),30);huge(g,'3 DÍAS',W/2,260,lin(t,V.tresd2,V.tresd2+.3)*(1-lin(t,V.mesa-.2,V.mesa)),110,'#fff');
  swapBox(g,[[V.mesa-.4,'encima de la mesa: funciona'],[V.para,'en la muñeca: se para']],t,W/2,940,60);vign(g,.55)}},
// 8 · ESQUEMA 3D: las vacas no quieren acercarse al círculo
{a:V.vacas-.3,tr:'L',draw(g,t,lt){const c=cam3([0,0,0],lerp(-.8,-.4,lin(lt,0,6)),lerp(.9,.75,lin(lt,0,6)),2900,1300);field3(g,c,{dawn:1});ring3(g,c,0,0,425,t,1,6,1);
  const kz=lin(t,V.circulo-.3,V.circulo+.3);if(kz>0){g.save();g.setLineDash([14,10]);g.strokeStyle=`rgba(255,60,60,${.9*kz})`;g.lineWidth=4;g.beginPath();for(let i=0;i<=60;i++){const a=i/60*Math.PI*2;const p=c.P([Math.cos(a)*900,4,Math.sin(a)*900]);if(p)i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke();g.restore()}
  for(let i=0;i<14;i++){const a=rnd(i*2.1)*Math.PI*2+t*.05*(i%2?1:-1),r=1150+rnd(i*4.4)*900;const p=c.P([Math.cos(a)*r,0,Math.sin(a)*r]);if(!p)continue;const s=c.f/p[2];g.fillStyle='rgba(235,230,220,.9)';g.beginPath();g.ellipse(p[0],p[1]-14*s,46*s,18*s,0,0,7);g.fill()}
  {const p=c.P([1700,0,-900]);if(p)tag(g,p[0],p[1]-20,p[0]+120,p[1]-260,'las vacas',lin(lt,.3,.8))}
  swapBox(g,[[V.vacas,'las vacas no quieren acercarse al círculo'],[V.reunir-.8,'pasan días hasta que consiguen reunirlas']],t,W/2,140,52);vign(g,.45)}},
// 9 · investigadores de toda Australia van a la finca
{a:V.invest-.1,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3330,1560,2.2),wcam(3370,1590,3.4),lin(lt,0,3.5));auMap(g,c);const [rx,ry]=c.P(...ROS);pinC(g,rx,ry,1);pulse(g,rx,ry,t,1);
  ['syd','adl','perth','mel'].forEach((k,i)=>{const [x,y]=P2(c,k);const kk=lin(t,V.toda-.2+i*.25,V.toda+.5+i*.25);pinC(g,x,y,kk,'#fff');thread(g,[[x,y],[(x+rx)/2,(y+ry)/2-60],[rx,ry]],kk)});
  title(g,'Investigadores de ovnis',W/2,140,lin(t,V.invest,V.invest+.3),62);kick(g,'de toda Australia van a la finca',W/2,220,lin(t,V.toda,V.toda+.3),28);vign(g,.45)}},
// 10 · Chalker, Basterfield y otros: seis horas de entrevista · muestras de tierra y piedras
{a:V.chalker-.2,tr:'L',draw(g,t,lt){bgDark(g,t,'34,32,30');const kf=1-lin(t,V.seish-.3,V.seish);
  ficha(g,'Bill Chalker','investigador',W/2-380,520,lin(t,V.chalker,V.chalker+.3)*kf,{head:'Investigador',rot:-.04});ficha(g,'Keith Basterfield','investigador',W/2+380,560,lin(t,V.keith,V.keith+.3)*kf,{head:'Investigador',rot:.03});
  countUp(g,0,6,' HORAS',W/2,H/2-60,lin(t,V.seish-.2,V.seish+.8),200,'#fff');kick(g,'entrevistando a Blackwell',W/2,H/2+90,lin(t,V.seish+.4,V.seish+.7)*(1-lin(t,V.muestras-.3,V.muestras)),30);
  rbox(g,'y se llevan muestras de tierra y piedras',W/2,H/2+120,lin(t,V.muestras,V.muestras+.3),56);vign(g,.5)}},
// 11 · tres meses después: el anillo sigue ahí, una calva de ocho metros
{a:V.meses-.1,tr:'Z',draw(g,t,lt){const v=bg(g,'R5',1.25,1.05,.5,.6,lt,7);coldGrade(g,.15);shade(g,.25);cap(g,'Tres meses después','el anillo sigue ahí',120,150,lin(t,V.meses,V.anillo+.3),56);
  const [ax,ay]=v.P(.12,.6),[bx,by]=v.P(.88,.6);dim(g,ax,ay+v.S(140),bx,by+v.S(140),lin(t,V.calva,V.calva+.6),'8 M',80);rbox(g,'casi no vuelve a crecer nada',W/2,960,lin(t,V.crecer-.4,V.crecer),56);vign(g,.55)}},
// 12 · toca ser honestos
{a:V.toca-.15,tr:'U',draw(g,t,lt){bgDark(g,t,'30,30,34');huge(g,'TOCA SER HONESTOS',W/2,H/2,lin(lt,.05,.35),140,'#fff');vign(g,.5)}},
// 13 · los análisis del suelo: nada concluyente · ni radiación extraña · ni material desconocido
{a:V.anal-.1,tr:'L',draw(g,t,lt){bgDark(g,t,'30,32,34');title(g,'Los análisis del suelo',W/2,190,lin(t,V.anal,V.anal+.3),64);
  [[V.rad,'radiación extraña'],[V.mat,'material desconocido']].forEach(([t0,s],i)=>{const k=lin(t,t0-.1,t0+.3);if(k<=0)return;const y=440+i*150;g.save();g.globalAlpha=cl(k*2);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(560,y-34,68,68);g.strokeStyle=RED;g.lineWidth=9;g.beginPath();g.moveTo(574,y-20);g.lineTo(614,y+20);g.moveTo(614,y-20);g.lineTo(574,y+20);g.stroke();g.restore();title(g,s,670,y,k,58,'left')});
  stamp(g,'NADA CONCLUYENTE',W/2,850,-.04,lin(t,V.concl,V.concl+.3),70);vign(g,.5)}},
// 14 · ESQUEMA 3D: el vaciado del depósito sin demostrar · una fuga · o alguien que lo vaciara
{a:V.vaciado-.1,tr:'Z',draw(g,t,lt){const c=cam3([0,150,0],lerp(.6,1.2,lin(lt,0,9)),.5,1350,1300);field3(g,c);tank3(g,c,0,{mud:1,alg:1,leak:lin(t,V.fuga-.2,V.fuga+.3)});
  const kq=lin(t,V.demostrar,V.demostrar+.4)*(1-lin(t,V.tampoco-.3,V.tampoco));{const q=c.P([0,440,0]);if(q)huge(g,'?',q[0],q[1]+20,kq,150,'#fff')}
  {const k=lin(t,V.fuga-.2,V.fuga+.3);const q=c.P([Math.cos(-1.2)*210,40,Math.sin(-1.2)*210]);if(q)tag(g,q[0]+60,q[1]+30,q[0]+380,q[1]+200,'una fuga',k)}
  {const k=lin(t,V.alguien-.1,V.alguien+.3);const q=c.P([Math.cos(2.2)*210,360,Math.sin(2.2)*210]);if(q)tag(g,q[0],q[1],q[0]+420,q[1]-120,'alguien que lo vaciara',k)}
  swapBox(g,[[V.vaciado,'nadie ha podido demostrar cómo pasó'],[V.tampoco,'pero tampoco que fuera imposible'],[V.fuga-.6,'por causas normales']],t,W/2,140,54);vign(g,.45)}},
// 15 · del testigo principal solo tenemos su palabra
{a:V.testigo-.1,tr:'L',draw(g,t,lt){bg(g,'R1',1.05,1.2,.4,.45,lt,6);coldGrade(g,.4);shade(g,.35);ficha(g,'George Blackwell','testigo principal',W/2,500,lin(t,V.testigo,V.testigo+.4),{head:'Testigo'});
  stamp(g,'SOLO SU PALABRA',W/2,880,-.04,lin(t,V.palabra-.2,V.palabra+.1),70);vign(g,.6)}},
// 16 · los investigadores no encontraron motivos para pensar que mentía · no ganó nada
{a:V.inv2-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'32,32,36');kick(g,'Los investigadores que le entrevistaron',W/2,H/2-170,lin(t,V.inv2,V.inv2+.3)*(1-lin(t,V.gano-.3,V.gano)),28);
  rbox(g,'no encontraron motivos para pensar que mentía',W/2,H/2-60,lin(t,V.inv2+1.2,V.inv2+1.6)*(1-lin(t,V.gano-.3,V.gano)),56);huge(g,'NO GANÓ NADA',W/2,H/2+20,lin(t,V.gano,V.gano+.3),140,'#fff');vign(g,.5)}},
// 17 · según la prensa local: burlas · acabó marchándose de la zona
{a:V.prensa-.1,tr:'L',draw(g,t,lt){const off=lin(t,V.marcha,V.marcha+1.5);bg(g,'R1',1.15,1.02,.42,.5,lt,6);coldGrade(g,.5);shade(g,lerp(.3,.7,off));
  stamp(g,'SEGÚN LA PRENSA LOCAL',1460,190,.05,lin(t,V.prensa,V.prensa+.3),40);huge(g,'BURLAS',W/2,H/2,lin(t,V.burlas,V.burlas+.25)*(1-lin(t,V.marcha-.3,V.marcha)),180,'#fff');
  rbox(g,'tantas que acabó marchándose de la zona',W/2,930,lin(t,V.marcha-.4,V.marcha),56);vign(g,.6)}},
// 18 · a día de hoy: en casi todas las listas de casos con más pruebas físicas del mundo
{a:V.hoy-.1,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3393,1605,6),wcam(1920,1000,.5),lin(lt,0,4.5));auMap(g,c,{red:.8});const [rx,ry]=c.P(...ROS);pinC(g,rx,ry,1);pulse(g,rx,ry,t,1);kick(g,'Rosedale',rx,ry+60,1,22);
  kick(g,'A día de hoy',W/2,150,lin(t,V.hoy,V.hoy+.3),28);rbox(g,'en casi todas las listas',W/2,880,lin(t,V.listas-.3,V.listas)*(1-lin(t,V.fisicas-.4,V.fisicas-.1)),54);
  rbox(g,'de casos con más pruebas físicas del mundo',W/2,880,lin(t,V.fisicas-.3,V.fisicas),54);vign(g,.45)}},
// 19 · en los meses siguientes, en otras granjas de Gippsland: más marcas, más depósitos sin agua
{a:V.meses2-.3,tr:'L',draw(g,t,lt){const c=wLerp(wcam(3393,1604,10),wcam(3394,1604.5,16),lin(lt,0,7.5));auMap(g,c);const [rx,ry]=c.P(...ROS);
  const kz=lin(t,V.granjas-.2,V.granjas+.8);if(kz>0){g.save();g.globalCompositeOperation='screen';const gr=g.createRadialGradient(rx+60,ry-20,0,rx+60,ry-20,420);gr.addColorStop(0,`rgba(255,120,60,${.45*kz})`);gr.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
  pinC(g,rx,ry,1);kick(g,'Rosedale',rx,ry+60,1,22);title(g,'otras granjas de Gippsland',W/2,150,lin(t,V.granjas,V.granjas+.3),58);
  swapBox(g,[[V.marcas,'más marcas en la hierba'],[V.depos,'más depósitos que se quedaban sin agua']],t,W/2,900,54);stamp(g,'SIN CONFIRMAR',1500,280,.05,lin(t,V.marcas+.4,V.marcas+.7),40);vign(g,.45)}},
// 20 · en Rosedale: un hombre solo, de noche, en una granja
{a:V.enros-.1,tr:'Z',draw(g,t,lt){bg(g,'R1',1.2,1.05,.45,.5,lt,6);coldGrade(g,.5);shade(g,.4);kick(g,'En Rosedale, el testigo principal era',W/2,170,lin(t,V.enros,V.enros+.3),26);
  [[V.solo,'un hombre solo',-1],[V.denoche,'de noche',0],[V.granja,'en una granja',1]].forEach(([t0,s,i])=>rbox(g,s,W/2+i*520,920,lin(t,t0-.1,t0+.2),54));vign(g,.65)}},
// 21 · puente: catorce años antes, un barrio de Melbourne
{a:V.pero-.1,tr:'L',draw(g,t,lt){const c=wLerp(wcam(3393,1605,14),wcam(3380,1602.5,22),lin(lt,0,4.5));auMap(g,c);const [rx,ry]=c.P(...ROS),[wx,wy]=c.P(...WES);
  pinC(g,rx,ry,1);kick(g,'Rosedale · 1980',rx,ry+60,1,22);const kw=lin(t,V.barrio-.2,V.barrio+.4);pinC(g,wx,wy,kw,'#fff');pulse(g,wx,wy,t,kw);thread(g,[[rx,ry],[(rx+wx)/2,(ry+wy)/2-80],[wx,wy]],kw);kick(g,'un barrio de Melbourne',wx,wy+60,kw,22);
  const yr=Math.round(lerp(1980,1966,eio(lin(t,V.pero+.2,V.antes+.4))));huge(g,String(yr),W/2,200,lin(t,V.pero,V.pero+.3),150,'#fff');kick(g,'catorce años antes',W/2,310,lin(t,V.antes-.2,V.antes+.1),28);vign(g,.45)}},
// 22 · una cosa parecida, a plena luz del día · a las diez de la mañana · delante de cientos de personas
{a:V.parecida-.2,tr:'Z',draw(g,t,lt){bg(g,'W1',1.02,1.16,.5,.5,lt,6);shade(g,.2);kick(g,'una cosa parecida apareció',W/2,170,lin(t,V.parecida,V.parecida+.3)*(1-lin(t,V.luz-.2,V.luz)),28);
  rbox(g,'a plena luz del día',W/2,930,lin(t,V.luz-.2,V.luz+.1)*(1-lin(t,V.diez-.2,V.diez)),60);huge(g,'10:00',W/2,H/2-40,lin(t,V.diez-.1,V.diez+.3)*(1-lin(t,V.cientos-.4,V.cientos-.1)),220,'#fff');
  rbox(g,'a las 10 de la mañana',W/2,930,lin(t,V.diez,V.diez+.3)*(1-lin(t,V.cientos-.4,V.cientos-.1)),60);huge(g,'CIENTOS DE PERSONAS',W/2,H/2,lin(t,V.cientos-.3,V.cientos),120,'#fff');vign(g,.55)}}
];

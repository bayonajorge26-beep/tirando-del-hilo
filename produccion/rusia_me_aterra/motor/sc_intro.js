// INTRO · 62,56 s · un plano cada 2-4 s, todo entra desde el primer fotograma del plano
function carousel(g,t,lt,names,k){const N=names.length,R=620;const rot=-lt*.55;const arr=names.map((n,i)=>{const a=rot+i/N*Math.PI*2;return{n,i,z:Math.cos(a),x:Math.sin(a)}}).sort((p,q)=>p.z-q.z);
 for(const c of arr){const s=lerp(.55,1.05,(c.z+1)/2)*lerp(.6,1,eo(k));const im=I[c.n];const w=520*s,h=w*.6;g.save();g.globalAlpha=cl(k*2)*lerp(.35,1,(c.z+1)/2);g.translate(W/2+c.x*R*eo(k),H/2+60);
  g.transform(1,c.x*.12,0,1,0,0);g.scale(Math.max(.25,Math.cos(Math.asin(cl(c.x,-1,1))*.6)),1);g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=40;g.fillStyle='#efeae0';g.fillRect(-w/2-12,-h/2-12,w+24,h+24);g.shadowColor='transparent';
  const sc=Math.max(w/im.width,h/im.height);g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();g.drawImage(im,-im.width*sc/2,-im.height*sc/2,im.width*sc,im.height*sc);g.restore()}}
function caseShot(g,t,lt,n,num,txt,fx=.5,fy=.5){bg(g,n,1.28,1.08,fx,fy,lt,3);shade(g,.25);kick(g,'Expediente '+num+'/5',W/2,H-210,lin(lt,0,.3),26);rbox(g,txt,W/2,H-140,lin(lt,.05,.4),52);vign(g,.55)}
const SC=[
// 0 el parque, la fecha
{a:0,tr:null,draw(g,t,lt){const v=bg(g,'I1',1.32,1.1,.6,.3,lt,4,lerp(16,0,eo(lin(lt,0,.5))));shade(g,.15);const [sx,sy]=v.P(.62,.22);glow(g,'G2',sx,sy,v.S(330)*(1+.05*Math.sin(t*5)),.55+.2*Math.sin(t*3));
  kick(g,'Unión Soviética',W/2,H/2+80,lin(t,.1,.5),28);title(g,'27 Septiembre 1989',W/2,H/2,lin(t,0,.35),96);vign(g,.6)}},
// 1 globo 3D hasta Vorónezh
{a:T(9),tr:'Z',draw(g,t,lt){const c=camLerp(cam(700,840,2.1,MW),cam(764,900,9,MW),lin(lt,.2,2.4));ruMap(g,c);const [px,py]=mpin(g,c,lin(lt,1.6,1.9),'voro');pulse(g,px,py,t,lin(lt,1.6,1.9));
  kick(g,'Europa',W/2,150,lin(lt,0,.3)*(1-lin(lt,1.2,1.5)),28);cyr(g,'ВОРОНЕЖ','VORÓNEZH',px,py-110,lin(lt,1.7,2),lin(lt,1.9,2.4),80);kick(g,'Sur de Rusia',px,py+80,lin(t,T(14),T(14)+.3),28);vign(g,.5)}},
// 2 la bola roja en la hierba
{a:T(18),tr:'L',draw(g,t,lt){const v=bg(g,'I2',1.7,1.45,.43,.62,lt,4);shade(g,.1);const [bx,by]=v.P(.475,.6);glow(g,'G2',bx,by,v.S(280)*(1+.04*Math.sin(t*6)),.45);
  kick(g,'Unos chicos aseguran que',W/2,150,lin(lt,0,.3),26);rbox(g,'una bola roja se posó en la hierba',W/2,230,lin(t,T(22),T(22)+.4),54);
  stamp(g,'SEGÚN LOS TESTIGOS',bx+420,by+150,-.06,lin(t,T(25),T(25)+.3),50);vign(g,.55)}},
// 3 la figura de tres metros (recorte en capas)
{a:T(31),tr:'Z',draw(g,t,lt){bgBlur(g,'V2',lt,8,.45);const k=eo(lin(lt,0,.6));const hF=lerp(820,940,lin(lt,0,5));const x=W/2+250+lerp(80,0,k),y=H+30;
  g.save();g.globalAlpha=.6;g.filter='blur(30px)';g.fillStyle='#ff2a2a';g.beginPath();g.ellipse(x-30,H-120,220,60,0,0,7);g.fill();g.restore();pic(g,'G5',x,y,hF,k);
  kick(g,'Y de ella salió',560,330,lin(lt,0,.3),26);title(g,'una figura',560,410,lin(lt,.1,.4),84);
  const kr=lin(t,T(40),T(40)+.5);if(kr>0){const top=y-hF*.98;g.save();g.globalAlpha=kr;g.strokeStyle='#fff';g.setLineDash([14,10]);g.lineWidth=4;g.beginPath();g.moveTo(x-260,y-40);g.lineTo(x-260,lerp(y-40,top,eo(kr)));g.stroke();g.restore();huge(g,'3 m',x-420,(y+top)/2,kr,110,'#fff')}
  const ko=lin(t,T(48),T(48)+.4);if(ko>0){callout(g,x+330,y-hF*.98+40,x+14,y-hF*.955,ko,'#ffd0d0');title(g,'tres ojos',x+340,y-hF*.98,ko,44,'left')}vign(g,.55)}},
// 4 no es una revista de misterio
{a:T(50),tr:'U',draw(g,t,lt){bgBlur(g,'I3',lt,16,.55);kick(g,'Y quien se lo cuenta al mundo',W/2,H/2-80,lin(lt,0,.3),38);rbox(g,'no es una revista de misterio',W/2,H/2+10,lin(t,T(57),T(57)+.4),64);vign(g,.5)}},
// 5 TASS
{a:T(63),tr:'Z',draw(g,t,lt){bg(g,'I3',1.06,1.3,.62,.55,lt,9);shade(g,.35);huge(g,'TASS',W/2,H/2-40,lin(lt,0,.3),260,'#fff');kick(g,'Agencia oficial de la Unión Soviética',W/2,H/2+120,lin(t,T(66),T(66)+.4),28);
  teletypeBar(g,'ТАСС  ВОРОНЕЖ  ...  НЛО  ...',t,T(63),1);vign(g,.6)}},
// 6 lo que casi nadie sabe
{a:T(72),tr:'L',draw(g,t,lt){bg(g,'C1',1.05,1.4,.5,.62,lt,3.5);shade(g,.3);kick(g,'Lo que casi nadie sabe',W/2,H/2,lin(lt,0,.3),42);vign(g,.6)}},
// 7 más de diez años en secreto
{a:T(81),tr:'Z',draw(g,t,lt){const c=camLerp(cam(560,500,2.4),CAM_RU,lin(lt,0,4.5));ruMap(g,c);redNet(g,c,lin(lt,0,4)*.35,t);
  kick(g,'El Estado soviético llevaba',W/2,250,lin(lt,0,.3),28);const kn=lin(t,T(85),T(88));huge(g,'+'+Math.max(1,Math.round(10*eo(kn)))+' AÑOS',W/2,H/2,cl(lt*3),190,'#fff');
  rbox(g,'investigando en secreto',W/2,H/2+150,lin(t,T(89),T(89)+.4),52);stamp(g,'SECRETO',W/2+520,H/2-150,.1,lin(t,T(93),T(93)+.3),64);vign(g,.5)}},
// 8 militares, científicos, 20 organismos
{a:T(94),tr:'U',draw(g,t,lt){bg(g,'P6',1.25,1.05,.45,.6,lt,4);shade(g,.4);
  const k1=eo(lin(lt,0,.4)),k2=eo(lin(t,T(96),T(96)+.4));picGlow(g,'G12b_soldado',380,H+40,720*lerp(.9,1,k1),k1);picGlow(g,'G12d_investigador',1540,H+40,700*lerp(.9,1,k2),k2,true);
  title(g,'militares',380,300,lin(lt,0,.3),48);title(g,'científicos',1540,300,lin(t,T(96),T(96)+.3),48);
  const kn=lin(t,T(98),T(99)+.3);huge(g,String(Math.max(1,Math.round(20*eo(kn)))),W/2,H/2-30,kn,230);kick(g,'organismos a la vez',W/2,H/2+120,kn,30);vign(g,.55)}},
// 9 La Red
{a:T(104),tr:'Z',draw(g,t,lt){const c=camLerp(cam(700,480,1.7),CAM_RU,lin(lt,0,5));ruMap(g,c,{ra:.8});redNet(g,c,lin(lt,0,4.5),t);
  kick(g,'Aquel programa tenía un nombre',W/2,200,lin(lt,0,.3),28);rbox(g,'que parece escogido para este canal',W/2,270,lin(t,T(110),T(110)+.4),46);
  cyr(g,'«СЕТКА»','«LA RED»',W/2,H/2+60,lin(t,T(116),T(116)+.3),lin(t,T(118),T(119)+.3),170);vign(g,.45)}},
// 10 cinco expedientes (carrusel 3D)
{a:T(120),tr:'L',draw(g,t,lt){bgDark(g,t);carousel(g,t,lt,['P2','D3','Z4','foto_mir','I2'],lin(lt,0,.6));huge(g,'5',W/2,170,lin(lt,0,.3),150);kick(g,'Expedientes',W/2,270,lin(lt,.1,.4),30);vign(g,.4)}},
{a:T(126),tr:'Z',draw(g,t,lt){caseShot(g,t,lt,'P2',1,'una luz que cubrió una ciudad',.5,.35)}},
{a:T(133),tr:'L',draw(g,t,lt){caseShot(g,t,lt,'D3',2,'algo se estrelló contra una montaña',.5,.4)}},
{a:T(140),tr:'L',draw(g,t,lt){caseShot(g,t,lt,'Z4',3,'un caza tras un objeto',.5,.35)}},
{a:T(148),tr:'L',draw(g,t,lt){caseShot(g,t,lt,'foto_mir',4,'una grabación desde el espacio',.5,.5)}},
{a:T(154),tr:'L',draw(g,t,lt){caseShot(g,t,lt,'I2',5,'unas figuras en un parque',.55,.5)}},
// 16 la promesa
{a:T(160),tr:'Z',draw(g,t,lt){bg(g,'C1',1.05,1.3,.5,.62,lt,5);shade(g,.3);kick(g,'Y al final vas a saber',W/2,H/2-50,lin(lt,0,.3),30);rbox(g,'qué concluyó de verdad',W/2,H/2+30,lin(t,T(166),T(166)+.4),60);vign(g,.6)}},
{a:T(170),tr:'L',draw(g,t,lt){const c=camLerp(CAM_RU,cam(960,540,1.15),lin(lt,0,5));ruMap(g,c,{ra:.85});redNet(g,c,1,t);title(g,'el programa secreto',W/2,H/2-30,lin(lt,0,.3),80);
  kick(g,'Que la Unión Soviética montó para investigar todo esto',W/2,H/2+70,lin(t,T(173),T(173)+.4),24);stamp(g,'SECRETO',W/2,H/2+220,-.05,lin(t,T(177),T(177)+.3),60);vign(g,.5)}},
// 18 vamos a tirar del hilo (como en Brasil)
{a:T(182),tr:'Z',draw(g,t,lt){bgDark(g,t);const k=lin(lt,0,1.2);g.save();g.strokeStyle='#e3121b';g.lineWidth=5;g.shadowColor='rgba(255,0,0,.9)';g.shadowBlur=18;g.beginPath();g.moveTo(0,H/2+70);g.lineTo(W*eo(k),H/2+70);g.stroke();g.restore();
  kick(g,'Vamos a tirar del hilo',W/2,H/2-20,lin(lt,0,.4),40);vign(g,.4)}},
];

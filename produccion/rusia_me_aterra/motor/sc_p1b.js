// EXPEDIENTE 1/5 · PETROZAVODSK (parte B) · 157,12 s
function paperTxt(g,title,lines,t,t0,k,o={}){if(k<=0)return;const w=o.w||1100,h=o.h||620;g.save();g.globalAlpha=cl(k*3);g.translate(W/2,H/2+(o.dy||0));g.rotate(o.rot??-.02);g.scale(lerp(.9,1,back(cl(k))),lerp(.9,1,back(cl(k))));
 g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=50;g.shadowOffsetY=18;g.fillStyle='#e9e2d0';g.fillRect(-w/2,-h/2,w,h);g.shadowColor='transparent';g.fillStyle='#2a2420';g.font='34px SE';g.textAlign='left';g.textBaseline='middle';g.fillText(title,-w/2+50,-h/2+60);g.fillRect(-w/2+50,-h/2+90,w*.5,3);
 g.font='44px SE';lines.forEach(([txt,ti,col],i)=>{if(t<ti)return;g.fillStyle=col||'#2a2420';g.fillText(tw(txt,t,ti,30),-w/2+70,-h/2+180+i*90)});g.restore()}
function cycle(g,t,items){const cx=W/2,cy=H/2+30,R=330;items.forEach(([txt,ti],i)=>{const a=-Math.PI/2+i*Math.PI/2;const k=lin(t,ti,ti+.4);if(k<=0)return;const x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R*.78;
 cap(g,'',txt,x,y-30,k,40,'center');const nk=items[(i+1)%4][1];const ka=lin(t,nk-.5,nk);if(ka>0){const a2=a+Math.PI/2*eo(ka)*.8,a1=a+.25;g.save();g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.ellipse(cx,cy,R,R*.78,0,a1,a1+(a2-a1));g.stroke();g.restore()}})}
const SC=[
// 0 alguien está escuchando: el teletipo real era una copia interceptada
{a:0,tr:null,draw(g,t,lt){const im=I['fbis_petrozavodsk-1'];const z=eio(lin(t,T(9),T(16)));bgDark(g,t);
  if(z<1){g.save();g.globalAlpha=1-z;docZoom(g,im,.06,.6,.88,1);g.restore()}
  const d=docPage(g,im,lerp(W/2,640,z),H/2+lerp(300,40,z),lerp(1700,740,z),lerp(0,-.03,z),z,{redact:[.05,.06,.9,.07,lin(t,T(15),T(16))],box:[[.08,.6,.84,.3,lin(t,T(19),T(22))]]});
  stamp(g,'COPIA INTERCEPTADA',1390,420,.07,lin(t,T(16),T(16)+.3),48);serif(g,'alguien está escuchando',1390,620,76,lin(t,T(17),T(17)+.4));
  const kq=lin(t,T(26),T(26)+.4);if(kq>0&&d){const [x,y]=d.P(.5,.095);bubble(g,'¿Quién?',x,y-30,kq,48)}teletypeBar(g,'SEÑAL CAPTADA AL OTRO LADO DEL TELÓN DE ACERO',t,T(9),lin(t,T(9),T(9)+.3));vign(g,.5)}},
// 1 los vecinos piden explicaciones, Moscú pregunta
{a:T(35),tr:'L',draw(g,t,lt){const c=camLerp(CAM_FI,cam(735,820,5,MW),lin(lt,0,8));ruMap(g,c,{fi:1});
  const [hx,hy]=c.P(...MW.helsinki);bubble(g,'¿Qué ha sido eso?',hx-60,hy-40,lin(t,T(38),T(38)+.3),36);
  const [mx,my]=mpin(g,c,lin(t,T(42),T(42)+.3),'moscu');pulse(g,mx,my,t,lin(t,T(42),T(42)+.3));cyr(g,'МОСКВА','MOSCÚ',mx,my+70,lin(t,T(42),T(42)+.3),lin(t,T(43),T(44)),52);
  cap(g,'Moscú pregunta a','Academia de Ciencias',mx+60,my-140,lin(t,T(55),T(55)+.4),44);vign(g,.5)}},
// 2 la respuesta de los científicos
{a:T(58),tr:'Z',draw(g,t,lt){desktop(g,t);const w=win(g,330,150,1260,780,'ACADEMIA_DE_CIENCIAS_1977.doc',lin(t,T(58),T(58)+.35));
  if(w){g.fillStyle='#efe6d2';g.fillRect(40,80,1180,660);g.fillStyle='#2a2420';g.font='34px SE';g.textAlign='left';g.textBaseline='middle';g.fillText('DICTAMEN',80,130);g.fillRect(80,155,360,3);g.font='40px SE';g.fillText(tw('> ¿Qué pasó en Petrozavodsk?',t,T(58)+.3),110,240);g.font='46px SE';
   if(t>T(69))g.fillText(tw('Fenómeno físico real',t,T(69)),110,360);if(t>T(75))g.fillText(tw('Hay que seguir estudiándolo',t,T(75)),110,470);w.done()}
  stamp(g,'NO ES UN BULO',1380,820,-.1,lin(t,T(72),T(72)+.3),56);scan(g,.06);vign(g,.5)}},
// 3 1978: nace La Red
{a:T(80),tr:'U',draw(g,t,lt){bg(g,'P6',1.04,1.2,.5,.6,lt,20);shade(g,.3);kick(g,'Y ahí empieza todo',W/2,H/2-140,lin(lt,0,.3)*(1-lin(t,T(104)-.3,T(104))),34);bigDate(g,'1978','',lin(t,T(84),T(84)+.35),lin(t,T(104)-.3,T(104)));
  cap(g,'Dirigen','Ministerio de Defensa',110,140,lin(t,T(107),T(107)+.4),44);cap(g,'','Academia de Ciencias',110,250,lin(t,T(112),T(112)+.4),44);
  ficha(g,'Yuli Plátov','Astrofísico\nAl frente del programa',1380,760,lin(t,T(121),T(121)+.4),{head:'DIRECTOR'});vign(g,.55)}},
// 4 La Red cubre el país
{a:T(124),tr:'Z',draw(g,t,lt){const c=camLerp(cam(900,520,1.3),CAM_RU,lin(lt,0,6));ruMap(g,c,{ra:.8});redNet(g,c,lin(t,T(124),T(130)),t);
  cyr(g,'«СЕТКА»','«LA RED»',W/2,H/2,lin(t,T(125),T(125)+.3),lin(t,T(127),T(129)),150);
  for(let i=0;i<9;i++){const p=NET.pts[i*5];const [x,y]=c.P(p[0],p[1]);const ki=lin(t,T(136)+i*.35,T(136)+i*.35+.3);if(ki>0){figure(g,'G12b_soldado',x,y,60*back(cl(ki)),ki)}}
  label(g,'Orden: informar de todo',W/2,880,lin(t,T(138),T(138)+.4),42,'center');label(g,'Sobre todo si afecta a los equipos',W/2,960,lin(t,T(151),T(151)+.4),36,'center');vign(g,.5)}},
// 5 Plátov: lo que no se entiende es un posible enemigo
{a:T(158),tr:'L',draw(g,t,lt){bg(g,'P2',1.2,1.06,.5,.3,lt,10,3);shade(g,.45);const cx=W/2,cy=330;const k=lin(t,T(177),T(178)+.4);
  if(k>0){g.save();g.globalAlpha=k;g.strokeStyle=RED;g.lineWidth=4;const r=lerp(320,150,eo(k));g.beginPath();g.arc(cx,cy,r,0,7);g.moveTo(cx-r-60,cy);g.lineTo(cx-r+40,cy);g.moveTo(cx+r-40,cy);g.lineTo(cx+r+60,cy);g.moveTo(cx,cy-r-60);g.lineTo(cx,cy-r+40);g.moveTo(cx,cy+r-40);g.lineTo(cx,cy+r+60);g.stroke();g.restore()}
  serif(g,'«Lo que no se entiende…',W/2,760,74,lin(t,T(168),T(168)+.4));cap(g,'',' Posible objetivo ',W/2,840,lin(t,T(178),T(178)+.4),46,'center');cap(g,'',' o posible enemigo »',W/2,940,lin(t,T(182),T(182)+.4),46,'center');
  kick(g,'Plátov lo explicó años después',W/2,120,lin(lt,0,.3),28);title(g,'Yuli Plátov',W/2,200,lin(lt,.05,.35),56);vign(g,.55)}},
// 6 aquí toca ser honestos: Oberg
{a:T(184),tr:'Z',draw(g,t,lt){const k=lin(t,T(184),T(187));bg(g,'P2',1.06,1.1,.5,.4,lt,8,2);coldGrade(g,k);shade(g,.4);cracks(g,lin(t,T(185),T(188)),3);
  bigT(g,'AQUÍ TOCA SER HONESTOS',200,lin(t,T(184),T(184)+.3)*(1-lin(t,T(193),T(193)+.3)),74);
  ficha(g,'James Oberg','Ingeniero de control\nde misiones · NASA',W/2,560,lin(t,T(194),T(194)+.4),{head:'VERSIÓN ESCÉPTICA'});
  label(g,'Revisa los lanzamientos soviéticos de esa noche',W/2,880,lin(t,T(200),T(200)+.4),38,'center');vign(g,.55)}},
// 7 Plesetsk, 03:58, a 350 km
{a:T(207),tr:'L',draw(g,t,lt){const c=camLerp(cam(738,784,20,MW),cam(741,781,15,MW),lin(lt,0,8));ruMap(g,c,{ra:.9});coldGrade(g,.35);
  bigT(g,'03:58',170,lin(t,T(210),T(210)+.3),130);const [px,py]=mpin(g,c,1,'petro');label(g,'Petrozavodsk',px-30,py+56,1,32,'right');
  const [qx,qy]=mpin(g,c,lin(t,T(217),T(217)+.3),'plesetsk','#ffcc33');pulse(g,qx,qy,t,lin(t,T(217),T(217)+.3),'255,200,50');cyr(g,'ПЛЕСЕЦК','PLESETSK',qx,qy+76,lin(t,T(217),T(217)+.3),lin(t,T(218),T(219)),52);
  stamp(g,'COSMÓDROMO MILITAR SECRETO',W/2,930,-.03,lin(t,T(219),T(219)+.3),46);
  const kd=lin(t,T(223),T(226)+.4);if(kd>0){g.save();g.strokeStyle='#fff';g.setLineDash([14,10]);g.lineWidth=4;g.beginPath();g.moveTo(qx,qy);g.lineTo(lerp(qx,px,eo(kd)),lerp(qy,py,eo(kd)));g.stroke();g.restore();label(g,'≈ 350 km',(px+qx)/2+60,(py+qy)/2+50,kd,40,'left')}
  rocket(g,qx,qy-20,qx+120,qy-900,lin(t,T(229),T(232)),60);vign(g,.5)}},
// 8 Kosmos-955
{a:T(232),tr:'Z',draw(g,t,lt){bg(g,'P7',1.04,1.2,.6,.5,lt,10);shade(g,.1);cap(g,'Satélite','Kosmos-955',120,140,lin(t,T(236),T(236)+.4),56);stamp(g,'DESPEGUE 03:58',1500,900,-.05,lin(t,T(233),T(233)+.3),48);vign(g,.55)}},
// 9 los gases forman una medusa
{a:T(241),tr:'U',draw(g,t,lt){bgBlur(g,'P7',lt,18,.65);const k=lin(t,T(241),T(252));rocket(g,W/2-200,H+40,W/2+60,260,k,46);
  const km=eo(lin(t,T(253),T(262)+.6));glow(g,'G1',W/2+60,330,lerp(200,1200,km),km);kick(g,'Los gases del cohete',W/2,900,lin(lt,0,.3),30);rbox(g,'a muchísima altura y en plena noche',W/2,980,lin(t,T(245),T(245)+.4),50);
  stamp(g,'VERSIÓN OFICIAL',1480,200,.08,lin(t,T(265),T(265)+.3),56);vign(g,.45)}},
// 10 Krat, Púlkovo, 1977
{a:T(273),tr:'L',draw(g,t,lt){desktop(g,t);ficha(g,'Vladímir Krat','Astrónomo\nObservatorio de Púlkovo',700,330,lin(t,T(286),T(286)+.4),{head:'1977'});
  paperTxt(g,'PRENSA SOVIÉTICA · 1977',[['¿Un cohete?',T(301)],['¿Un satélite cayendo?',T(303)]],t,0,lin(t,T(296),T(296)+.4),{w:760,h:380,dx:0,dy:250,rot:.03});
  label(g,'No era una idea nueva',W/2,120,lin(t,T(274),T(274)+.4),40,'center');vign(g,.5)}},
// 11 Plesetsk oficialmente no existía
{a:T(308),tr:'Z',draw(g,t,lt){const c=cam(741,781,15,MW);ruMap(g,c,{ra:.9});coldGrade(g,.35);mpin(g,c,1,'petro');const ke=lin(t,T(320),T(323));const [qx,qy]=c.P(...MW.plesetsk);
  if(ke<1){g.save();g.globalAlpha=1-ke;pinC(g,qx,qy,1,'#ffcc33');cyr(g,'','PLESETSK',qx,qy+76,1,1,52);g.restore()}
  if(ke>0){g.fillStyle='#050505';g.fillRect(qx-170,qy+40,340*eo(ke),70)}stamp(g,'NO EXISTE',qx,qy-120,-.08,lin(t,T(322),T(322)+.3),70);
  label(g,'Nadie podía decir de qué cohete se trataba',W/2,960,lin(t,T(310),T(310)+.4),38,'center');vign(g,.5)}},
// 12 la explicación vaga
{a:T(324),tr:'U',draw(g,t,lt){bgDark(g,t,'44,36,32');kick(g,'Así que, dos años después',W/2,150,lin(lt,0,.3),30);
  paperTxt(g,'EXPLICACIÓN PUBLICADA',[['La explicación oficial:',T(329)],['«Cambios físicos en la',T(341)],['parte alta de la atmósfera»',T(345)]],t,0,lin(t,T(329),T(329)+.4),{w:1200,h:520,dy:60});
  stamp(g,'VAGA',1500,800,-.1,lin(t,T(339),T(339)+.3),90);vign(g,.5)}},
// 13 puente a España Me Aterra: la miniatura del vídeo, como en YouTube
{a:T(351),tr:'Z',draw(g,t,lt){bgDark(g,t,'52,22,22');const k=eo(lin(lt,0,.5));const w=lerp(820,900,lin(lt,0,8)),h=w*9/16,x=W/2-w/2,y=H/2-h/2-90+(1-k)*60;
  kick(g,'Si viste',W/2,y-50,lin(lt,0,.3),28);g.save();g.globalAlpha=k;g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=50;g.shadowOffsetY=18;g.beginPath();g.roundRect(x,y,w,h,18);g.fillStyle='#111';g.fill();g.shadowColor='transparent';g.clip();
  if(I.mini_espana){const im=I.mini_espana,sc=Math.max(w/im.width,h/im.height);g.drawImage(im,x+w/2-im.width*sc/2,y+h/2-im.height*sc/2,im.width*sc,im.height*sc)}g.restore();
  if(k>0){g.save();g.globalAlpha=k;g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';g.font=`800 40px ${MS}`;g.fillText('España Me Aterra…',x,y+h+48);g.font=`500 26px ${PO}`;g.fillStyle='#c9c9c9';g.fillText('Tirando del Hilo · Vídeos sobre 3 casos ovni sin explicación en España',x,y+h+96);g.restore()}
  rbox(g,'Canarias: los misiles de un submarino',W/2,H-90,lin(t,T(362),T(362)+.4),46);vign(g,.45)}},
// 14 a día de hoy
{a:T(373),tr:'L',draw(g,t,lt){bg(g,'P5',1.02,1.12,.5,.45,lt,8);shade(g,.3);label(g,'A día de hoy',110,110,lin(t,T(373),T(373)+.4),40);
  cap(g,'Explicación del cohete','La más aceptada',W/2,H/2-60,lin(t,T(383),T(383)+.4),56,'center');label(g,'Hay quien la discute',W/2,H/2+110,lin(t,T(386),T(386)+.4),40,'center');vign(g,.6)}},
// 15 la paradoja
{a:T(390),tr:'Z',draw(g,t,lt){bgDark(g,t);kick(g,'Lo que no se puede negar',W/2,90,lin(lt,0,.3),26);title(g,'la paradoja',W/2,160,lin(lt,.05,.35),70);
  cycle(g,t,[['Lanzamiento secreto',T(401)],['Programa secreto',T(408)],['Investiga luces',T(412)],['Sus propios cohetes',T(419)]]);vign(g,.5)}},
// 16 solo miraron al cielo
{a:T(422),tr:'U',draw(g,t,lt){bg(g,'P3',1.04,1.14,.5,.4,lt,8);shade(g,.2);serif(g,'solo miró al cielo',W/2,980,96,lin(t,T(426),T(426)+.4));vign(g,.55)}},
// 17 nueve años después: Dalnegorsk
{a:T(430),tr:'L',draw(g,t,lt){const c=camLerp(CAM_RU,cam(1300,760,1.6),lin(t,T(434),T(440)));ruMap(g,c);const [px,py]=mpin(g,c,1,'petro');
  bigDate(g,'1986','',lin(t,T(430),T(430)+.3),lin(t,T(434),T(434)+.3),180);const [dx,dy]=c.P(...MR.dalne);thread(g,[[px,py],[dx,dy]],lin(t,T(434),T(439)));
  const kb=lin(t,T(439),T(442));if(kb>0&&kb<1)glow(g,'G2',lerp(dx+500,dx,ei(kb)),lerp(dy-500,dy,ei(kb)),120,1);
  const kh=lin(t,T(442),T(442)+.25);if(kh>0){pinC(g,dx,dy,kh);pulse(g,dx,dy,t,1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(1-lin(t,T(442),T(445)))*.8;const gr=g.createRadialGradient(dx,dy,0,dx,dy,400);gr.addColorStop(0,'rgba(255,160,80,1)');gr.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
  cap(g,'Esta vez','Dejó restos',dx-520,dy-200,lin(t,T(449),T(449)+.4),56);vign(g,.5)}},
];

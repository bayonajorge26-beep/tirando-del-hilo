// EXPEDIENTE 1/5 · PETROZAVODSK (parte A) · 137,52 s
function stadium(g,t,k,split){// foco de estadio que se deshilacha en hilos de luz
 const x=W/2,y=170;g.save();g.globalCompositeOperation='lighter';
 if(k>0){const gr=g.createRadialGradient(x,y,0,x,y,170);gr.addColorStop(0,`rgba(235,250,255,${k})`);gr.addColorStop(1,'rgba(160,210,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,170,0,7);g.fill();
  const cone=k*(1-split);if(cone>0){const cg=g.createLinearGradient(0,y,0,H);cg.addColorStop(0,`rgba(200,230,255,${.55*cone})`);cg.addColorStop(1,'rgba(200,230,255,0)');g.fillStyle=cg;g.beginPath();g.moveTo(x-60,y);g.lineTo(x+60,y);g.lineTo(x+620,H);g.lineTo(x-620,H);g.closePath();g.fill()}
  if(split>0){for(let i=0;i<120;i++){const u=rnd(i*2.3),dx=(u-.5)*1300*eo(split);g.strokeStyle=`rgba(200,235,255,${.5*split*(.4+.6*rnd(i*5.1))})`;g.lineWidth=1.5+rnd(i)*2;g.beginPath();g.moveTo(x+(u-.5)*100,y+40);g.quadraticCurveTo(x+dx*.4,y+300,x+dx+Math.sin(t*2+i)*8,H);g.stroke()}}}
 g.restore()}
const SC=[
// 0 expediente 1/5 y fecha
{a:0,tr:null,draw(g,t,lt){bg(g,'P1',1.25,1.08,.5,.5,lt,3.5,lerp(12,0,eo(lin(lt,0,.5))));shade(g,.3);
  kick(g,'Expediente 1/5',W/2,H/2-110,lin(t,0,.3),30);title(g,'20 Septiembre 1977',W/2,H/2,lin(t,0,.35),96);stamp(g,'LA RED',W/2,H/2+170,-.05,lin(t,.3,.6),50);vign(g,.55)}},
// 0b globo 3D hasta Petrozavodsk
{a:T(9),tr:'Z',draw(g,t,lt){const c=camLerp(cam(740,840,2.4,MW),CAM_NW,lin(lt,.2,2.6));ruMap(g,c,{fi:lin(t,T(29),T(29)+.4)});const [px,py]=mpin(g,c,lin(lt,1.8,2.1),'petro');pulse(g,px,py,t,lin(lt,1.8,2.1));
  cyr(g,'ПЕТРОЗАВОДСК','PETROZAVODSK',W/2,170,lin(lt,0,.3),lin(lt,.6,1.4),90);kick(g,'Noroeste de Rusia',W/2,250,lin(t,T(13),T(13)+.3),26);
  cap(g,'Karelia','Lago Onega',px+50,py+30,lin(t,T(20),T(20)+.4),40);const [fx,fy]=c.P(662,792);title(g,'Finlandia',fx,fy,lin(t,T(29),T(29)+.4),48);vign(g,.5)}},
// 1 las 4 de la madrugada
{a:T(32),tr:'Z',draw(g,t,lt){bg(g,'P1',1.05,1.2,.45,.55,lt,14);shade(g,.2);
  huge(g,'04:00',W/2,H/2-60,lin(lt,0,.3),230,'#fff');kick(g,'de la madrugada',W/2,H/2+70,lin(lt,.1,.4),30);rbox(g,'la ciudad duerme, pero no toda',W/2,H/2+160,lin(t,T(40),T(40)+.4),52);vign(g,.6)}},
// 2 estibadores
{a:T(46),tr:'L',draw(g,t,lt){bgBlur(g,'P1',lt,10,.45);const k=eo(lin(lt,0,.4));picGlow(g,'G12a_estibador',W/2+380,H+40,760,k);picGlow(g,'G12a_estibador',W/2+620,H+60,640,k*.8,true);
  kick(g,'En el puerto',560,420,lin(lt,0,.3),28);title(g,'estibadores',560,500,lin(lt,.05,.35),72);vign(g,.55)}},
// 2b policías
{a:T(54),tr:'L',draw(g,t,lt){bgBlur(g,'P4',lt,10,.45);const k=eo(lin(lt,0,.4));picGlow(g,'G12c_policia',W/2-420,H+40,760,k);
  kick(g,'De patrulla',1300,420,lin(lt,0,.3),28);title(g,'policías',1300,500,lin(lt,.05,.35),72);vign(g,.55)}},
// 2c la ambulancia (foto)
{a:T(58),tr:'Z',draw(g,t,lt){bg(g,'P4',1.35,1.15,.25,.6,lt,4);shade(g,.2);kick(g,'Volviendo de un aviso',W/2,150,lin(lt,0,.3),28);title(g,'una ambulancia',W/2,230,lin(lt,.05,.35),72);vign(g,.55)}},
// 2d el periodista de TASS
{a:T(65),tr:'L',draw(g,t,lt){bgBlur(g,'I3',lt,12,.5);const k=eo(lin(lt,0,.4));picGlow(g,'G12d_investigador',430,H+40,780,k);
  kick(g,'Y sigue despierto',1200,260,lin(lt,0,.3),28);title(g,'un periodista de TASS',1200,340,lin(t,T(74),T(74)+.3),60);ficha(g,'Nikolái Mílov','Periodista\nAgencia oficial TASS',1220,640,lin(t,T(80),T(80)+.4),{head:'Testigo'});vign(g,.55)}},
// 3 una estrella enorme que crece
{a:T(83),tr:'Z',draw(g,t,lt){const v=bg(g,'P1',1.12,1.04,.5,.35,lt,22);shade(g,.25);const [sx,sy]=v.P(.5,.16);
  const ks=lin(t,T(93),T(94)+.4);const kg=eo(lin(t,T(111),T(116)+.5));glow(g,'G1',sx,sy+kg*120,lerp(60,1100,kg)*(.9+.1*Math.sin(t*9)),ks);
  if(ks>0&&kg<.3){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(sx,sy,0,sx,sy,90);gr.addColorStop(0,`rgba(255,255,255,${ks})`);gr.addColorStop(1,'rgba(180,220,255,0)');g.fillStyle=gr;g.beginPath();g.arc(sx,sy,90,0,7);g.fill();g.restore()}
  kick(g,'Según el relato de Mílov',W/2,880,lin(lt,0,.3),30);rbox(g,'una estrella enorme',W/2,960,lin(t,T(97),T(97)+.4),56);stamp(g,'SEGÚN EL TESTIGO',sx+380,sy+40,.06,lin(t,T(84),T(84)+.3),44);vign(g,.6)}},
// 4 lloviendo luz
{a:T(117),tr:'Z',draw(g,t,lt){bg(g,'P2',1.04,1.22,.5,.45,lt,14);shade(g,.05);
  kick(g,'Haces de luz muy finos',W/2,880,lin(lt,0,.3),30);rbox(g,'como si lloviera luz',W/2,960,lin(t,T(131),T(131)+.4),60);vign(g,.55)}},
// 5 una palabra
{a:T(136),tr:'U',draw(g,t,lt){bg(g,'P3',1.15,1.04,.5,.4,lt,8);shade(g,.15);kick(g,'Los testigos lo describen con una palabra',W/2,180,lin(lt,0,.3),28);rbox(g,'que se repite en todos los informes',W/2,260,lin(t,T(146),T(146)+.4),48);vign(g,.55)}},
// 5b MEDUSA (recorte sobre la ciudad)
{a:T(152),tr:'Z',draw(g,t,lt){bgBlur(g,'P2',lt,12,.5);const k=eo(lin(lt,0,.6));glow(g,'G1',W/2,lerp(420,380,lin(lt,0,3)),lerp(900,1250,lin(lt,0,3.5)),k);huge(g,'MEDUSA',W/2,H-230,lin(lt,0,.3),190,'#fff');kick(g,'Suspendida sobre Petrozavodsk',W/2,H-110,lin(t,T(157),T(157)+.4),28);vign(g,.5)}},
// 6 analogía del foco de estadio
{a:T(160),tr:'L',draw(g,t,lt){bgDark(g,t,'24,30,38');kick(g,'Para que te hagas una idea',W/2,H-120,lin(lt,0,.3)*(1-lin(t,T(182),T(182)+.3)),30);stadium(g,t,lin(lt,0,.6),lin(t,T(182),T(186)));
  title(g,'un foco de estadio',W/2,560,lin(t,T(171),T(171)+.4)*(1-lin(t,T(181),T(181)+.3)),56);serif(g,'cientos de hilos de luz',W/2,980,88,lin(t,T(184),T(184)+.4));vign(g,.45)}},
// 7 semicírculo hacia el lago, 10-12 min
{a:T(189),tr:'Z',draw(g,t,lt){const tr=lin(t,T(198),T(201));if(tr<1){g.save();g.globalAlpha=1-tr;bg(g,'P2',1.15,1.25,.5,.4,lt,8);g.restore()}if(tr>0){g.save();g.globalAlpha=tr;bg(g,'P5',1.05,1.18,.5,.45,lt,30);g.restore()}shade(g,.15);
  kick(g,'La medusa se queda sobre la ciudad',W/2,130,lin(lt,0,.3)*(1-lin(t,T(198),T(198)+.3)),28);title(g,'varios minutos',W/2,210,lin(t,T(196),T(196)+.3)*(1-lin(t,T(198),T(198)+.3)),60);
  cap(g,'Después','Semicírculo brillante',120,140,lin(t,T(203),T(203)+.4),46);cap(g,'','Hacia el lago',120,250,lin(t,T(207),T(207)+.4),46);
  const kn=lin(t,T(222),T(226));if(kn>0){g.save();g.globalAlpha=cl(kn*3);g.font='800 150px Slab';g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=30;g.fillStyle='#fff';g.fillText('10-12 MIN',W/2,H/2+60);g.restore();stamp(g,'SEGÚN LAS CRÓNICAS',W/2,H/2+200,-.03,lin(t,T(219),T(219)+.3),40)}vign(g,.6)}},
// 8 no lo ve una persona sola
{a:T(227),tr:'U',draw(g,t,lt){bgDark(g,t);const one=1-lin(t,T(251),T(251)+.3);
  kick(g,'Lo primero que me llamó la atención',W/2,150,lin(lt,0,.3)*one,28);if(one>0){picGlow(g,'G12a_estibador',W/2,H+40,700,one*eo(lin(lt,0,.4)));rbox(g,'no lo ve una persona sola',W/2,250,lin(t,T(241),T(241)+.4)*one,56)}
  const L=[[253,'Estibadores','G12a_estibador'],[254,'Marineros','G12a_estibador'],[258,'Ambulancia',null],[259,'Militares','G12b_soldado'],[262,'Aeropuerto',null],[264,'Astrónomos','G12d_investigador']];
  L.forEach(([i,tx,n],j)=>{const k=eo(lin(t,T(i),T(i)+.35));if(k<=0)return;if(n)picGlow(g,n,1080+j*150,H+60,520+ (j%2)*60,k*.9,j%2==1);rbox(g,tx,330,250+j*110,k,48,'left')});vign(g,.45)}},
// 9 avisos desde Finlandia
{a:T(266),tr:'L',draw(g,t,lt){const c=camLerp(CAM_NW,CAM_FI,lin(lt,0,6));ruMap(g,c,{fi:1});const [px,py]=mpin(g,c,1,'petro');pulse(g,px,py,t);
  const [hx,hy]=c.P(...MW.helsinki),[tx,ty]=c.P(...MW.turku);
  thread(g,[[px,py],[hx,hy]],lin(t,T(281),T(284)));pinC(g,hx,hy,lin(t,T(285),T(285)+.3),'#6fa8ff');label(g,'Helsinki · bola luminosa',hx-40,hy+60,lin(t,T(287),T(287)+.4),34,'right');
  thread(g,[[hx,hy],[tx,ty]],lin(t,T(290),T(292)));pinC(g,tx,ty,lin(t,T(292),T(292)+.3),'#6fa8ff');
  const kr=lin(t,T(299),T(301)+.5);if(kr>0){g.save();g.globalAlpha=kr;g.translate(tx-160,ty-150);g.rotate(t*3);g.strokeStyle='#fff';g.lineWidth=18;g.beginPath();g.ellipse(0,0,60,22,0,0,7);g.stroke();g.strokeStyle=RED;g.setLineDash([24,24]);g.stroke();g.restore()}
  label(g,'Turku · objeto que giraba',tx-40,ty-70,lin(t,T(301),T(301)+.4),34,'right');stamp(g,'SEGÚN LA PRENSA',1500,180,.06,lin(t,T(274),T(274)+.3),44);vign(g,.5)}},
// 10 pero esto no es lo más raro
{a:T(306),tr:'Z',draw(g,t,lt){bgDark(g,t);kick(g,'Pero esto no es lo más raro',W/2,H/2-70,lin(lt,0,.3),40);rbox(g,'lo más raro es quién lo cuenta',W/2,H/2+30,lin(t,T(313),T(313)+.4),64);vign(g,.6)}},
// 11 la prensa publica lo que el Estado permite
{a:T(320),tr:'L',draw(g,t,lt){bgBlur(g,'P6',lt,14,.55);kick(g,'En la Unión Soviética de los años setenta',W/2,H/2-90,lin(lt,0,.3),30);rbox(g,'la prensa publicaba lo que el Estado permitía',W/2,H/2,lin(t,T(328),T(328)+.4),56);
  stamp(g,'CENSURA',W/2,H/2+170,-.06,lin(t,T(335),T(335)+.3),70);vign(g,.5)}},
// 12 el teletipo real de TASS
{a:T(336),tr:'Z',draw(g,t,lt){const im=I['fbis_petrozavodsk-1'];g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);
  docZoom(g,im,.06,lerp(.595,.6,lin(lt,0,12)),.88,1);shade(g,.05);
  const k1=lin(t,T(342),T(345));if(k1>0){g.fillStyle='rgba(255,220,0,.33)';g.fillRect(170,92,960*eo(k1),50)}
  const k2=lin(t,T(350),T(355));if(k2>0){g.save();g.strokeStyle=RED;g.lineWidth=6;g.beginPath();g.rect(80,600,1700*eo(k2),100);g.stroke();g.restore()}
  teletypeBar(g,'TASS · 22 SEP 1977 · PETROZAVODSK',t,T(336),1);label(g,'Agencia oficial',W/2,1000,lin(t,T(339),T(339)+.4),40,'center');scan(g,.05);vign(g,.45)}},
// 13 la historia crece sola
{a:T(356),tr:'U',draw(g,t,lt){bgBlur(g,'P2',lt,14,.6);kick(g,'La nota sale en los grandes periódicos',W/2,200,lin(lt,0,.3),30);
  [['Pravda',T(359)],['Izvéstia',T(361)],['Trud',T(363)]].forEach(([n,t0],i)=>title(g,n,W/2+(i-1)*440,H/2-40,lin(t,t0,t0+.3),78));rbox(g,'y la historia crece sola',W/2,H/2+170,lin(t,T(371),T(371)+.4),60);vign(g,.5)}},
// 14 ventanas agujereadas, ambulancia que no responde
{a:T(374),tr:'Z',draw(g,t,lt){const v=bg(g,'P4',1.04,1.18,.4,.55,lt,14);shade(g,.15);
  kick(g,'Un periódico llega a decir que',W/2,130,lin(lt,0,.3),28);rbox(g,'los rayos agujerearon ventanas y aceras',W/2,210,lin(t,T(381),T(381)+.4),52);
  const [ax,ay]=v.P(.24,.62);callout(g,ax+360,ay-160,ax+40,ay-40,lin(t,T(395),T(395)+.4));title(g,'la ambulancia deja de responder',ax+380,ay-200,lin(t,T(396),T(396)+.4),42,'left');
  stamp(g,'SEGÚN LA PRENSA',1500,900,-.05,lin(t,T(399),T(399)+.3),56);vign(g,.6)}},
];

function photoFrame(g,n,x,y,w,h,rot,k,u0,v0,uw){if(k<=0)return;const im=I[n];const s=lerp(.85,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(x,y);g.rotate(rot);g.scale(s,s);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle='#eee9de';g.fillRect(-w/2-22,-h/2-22,w+44,h+90);g.shadowColor='transparent';
 const sw=im.width*uw,sh=sw*h/w;g.filter='grayscale(.5) contrast(1.1) brightness(.9)';g.drawImage(im,im.width*u0,im.height*v0,sw,sh,-w/2,-h/2,w,h);g.filter='none';g.restore()}
// CIERRE · 137 s: lo que concluyó La Red, «Tú decides», comentarios y puente a Manises
const N300=(()=>{const pts=[];const P=new Path2D(MR.ru),c=new OffscreenCanvas(1,1).getContext('2d');let i=0;while(pts.length<300&&i<30000){const x=260+rnd(i*2.7+5)*1450,y=120+rnd(i*4.1+9)*760;i++;if(c.isPointInPath(P,x,y))pts.push([x,y,rnd(i*6.3)])}return pts})();
function knots(g,c,k,t,col='255,230,120'){if(k<=0)return;g.save();for(const [x,y,r] of N300){const f=cl(k*1.5-r*.5);if(f<=0)continue;const [sx,sy]=c.P(x,y);g.globalAlpha=f*(.6+.4*Math.sin(t*3+r*30));g.fillStyle=`rgb(${col})`;g.shadowColor=`rgba(${col},.9)`;g.shadowBlur=10;g.beginPath();g.arc(sx,sy,4,0,7);g.fill()}g.restore()}
function recap(n,txt,i,tr,o={}){return {a:T(i),tr,draw(g,t,lt){const v=bg(g,n,1.06,1.2,o.fx??.5,o.fy??.45,lt,5);shade(g,.3);if(o.fn)o.fn(g,t,lt,v);rbox(g,txt,W/2,940,lin(lt,0,.35),56);vign(g,.55)}}}
const SC=[
// 0 la promesa del principio
{a:0,tr:null,draw(g,t,lt){const c=camLerp(cam(700,480,1.6),CAM_RU,lin(lt,0,4));ruMap(g,c,{ra:.8});redNet(g,c,lin(lt,0,2),t);kick(g,'Y ahora sí',W/2,H/2-70,lin(lt,0,.3),32);title(g,'la promesa del principio',W/2,H/2+20,lin(t,T(4),T(4)+.4),76);vign(g,.5)}},
// 1 ¿qué concluyó La Red?
{a:T(7),tr:'Z',draw(g,t,lt){ruMap(g,CAM_RU,{ra:.75});redNet(g,CAM_RU,1,t);cyr(g,'СЕТКА','LA RED',W/2,H/2-60,lin(lt,0,.3),lin(lt,.3,1),150);rbox(g,'¿qué concluyó?',W/2,H/2+90,lin(t,T(9),T(9)+.4),70);vign(g,.5)}},
// 2 1990: el informe final
{a:T(11),tr:'L',draw(g,t,lt){bg(g,'C1',1.15,1.04,.5,.55,lt,8);shade(g,.35);bigDate(g,'1990','después de 13 años',lin(t,T(13),T(13)+.3),0,330);rbox(g,'el programa entrega su informe final',W/2,820,lin(t,T(21),T(21)+.4),56);vign(g,.55)}},
// 3 3.000 avisos
{a:T(25),tr:'Z',draw(g,t,lt){bgBlur(g,'C1',lt,10,.6);huge(g,'3.000',W/2,H/2-40,lin(t,T(28),T(28)+.3),280,'#fff');rbox(g,'avisos de toda la Unión Soviética',W/2,H/2+170,lin(t,T(31),T(31)+.4),56);vign(g,.55)}},
// 4 la conclusión
{a:T(36),tr:'U',draw(g,t,lt){bgDark(g,t);stamp(g,'CONCLUSIÓN',W/2,260,-.04,lin(lt,0,.3),70);rbox(g,'ninguna prueba sólida',W/2,H/2+20,lin(t,T(42),T(42)+.4),72);title(g,'de visitas extraterrestres',W/2,H/2+140,lin(t,T(46),T(46)+.4),58);vign(g,.55)}},
// 5 la mayoría tenía explicación
{a:T(49),tr:'Z',draw(g,t,lt){bgBlur(g,'C1',lt,14,.65);picGlow(g,'G11',330,H+80,900,eo(lin(t,T(54),T(55))));kick(g,'La gran mayoría tenía explicación',W/2,150,lin(lt,0,.3),30);
  [[55,'lanzamientos de cohetes'],[57,'globos sonda'],[59,'fenómenos de la atmósfera']].forEach(([i,s],j)=>rbox(g,s,820,380+j*130,lin(t,T(i),T(i)+.35),54,'left'));vign(g,.5)}},
// 6 la propia Unión Soviética
{a:T(63),tr:'L',draw(g,t,lt){ruMap(g,camLerp(CAM_RU,cam(960,540,1.15),lin(lt,0,4)));kick(g,'Es decir, muchas veces',W/2,H/2-80,lin(lt,0,.3),32);rbox(g,'la propia Unión Soviética',W/2,H/2+20,lin(t,T(67),T(67)+.4),80);vign(g,.5)}},
// 7 dos historias
{a:T(71),tr:'Z',draw(g,t,lt){bgBlur(g,'C1',lt,14,.65);huge(g,'2',W/2,H/2-90,lin(t,T(77),T(77)+.3),260);kick(g,'historias que lo resumen muy bien',W/2,H/2+110,lin(t,T(78),T(78)+.3),30);vign(g,.55)}},
// 8 el primer aviso: un ovni despegando cerca de Moscú
{a:T(83),tr:'U',draw(g,t,lt){const c=cam(MR.moscu[0]+60,MR.moscu[1]-20,2.2);ruMap(g,c);const [mx,my]=mpin(g,c,lin(lt,.2,.5),'moscu');pulse(g,mx,my,t);
  kick(g,'El primer aviso que investigó La Red',W/2,130,lin(lt,0,.3),28);rbox(g,'un ovni despegando cerca de Moscú',W/2,230,lin(t,T(96),T(96)+.4),56);
  stamp(g,'SEGÚN PLÁTOV',1500,700,.05,lin(t,T(108),T(108)+.3),50);rbox(g,'reconoció que se lo había inventado',W/2,950,lin(t,T(117),T(117)+.4),56);vign(g,.5)}},
// 9 Zíguel y la energía extraña
{a:T(122),tr:'Z',draw(g,t,lt){bgBlur(g,'D4',lt,12,.6);kick(g,'En otra ocasión, el equipo salió al campo con',W/2,120,lin(lt,0,.3),26);
  ficha(g,'Félix Zíguel','Investigador aficionado\nmuy conocido',W/2,400,lin(t,T(137),T(137)+.4),{head:'Ufólogo'});rbox(g,'pedía caminar hasta notar',W/2,760,lin(t,T(143),T(143)+.4),52);rbox(g,'una energía extraña',W/2,870,lin(t,T(150),T(150)+.4),56);vign(g,.55)}},
// 10 vendarle los ojos
{a:T(154),tr:'L',draw(g,t,lt){bgDark(g,t);kick(g,'Cuando por fin dijo que la notaba, un científico comentó',W/2,260,lin(lt,0,.3),24);rbox(g,'la próxima vez, habrá que vendarle los ojos',W/2,H/2-20,lin(t,T(165),T(165)+.4),60);
  title(g,'Zíguel dejó de colaborar poco después',W/2,H/2+200,lin(t,T(175),T(175)+.4),44);vign(g,.55)}},
// 11 la cifra que casi nunca se cuenta: 300
{a:T(183),tr:'Z',draw(g,t,lt){bgDark(g,t,'50,40,20');kick(g,'Pero hay una cifra que casi nunca se cuenta',W/2,160,lin(lt,0,.3),28);huge(g,'300',W/2,H/2,lin(t,T(193),T(193)+.3),330,'#fff');
  title(g,'uno de cada diez',W/2,H/2+210,lin(t,T(196),T(196)+.4),56);stamp(g,'ANÓMALOS',1500,H/2+60,.08,lin(t,T(202),T(202)+.3),80);vign(g,.5)}},
// 12 300 nudos que no supieron desatar
{a:T(204),tr:'U',draw(g,t,lt){const c=camLerp(cam(960,540,1.3),CAM_RU,lin(lt,0,6));ruMap(g,c,{ra:.7});redNet(g,c,1,t);knots(g,c,lin(lt,0,2.5),t);
  kick(g,'Trescientos nudos de la red',W/2,110,lin(lt,0,.3),30);rbox(g,'que militares y científicos no supieron desatar',W/2,980,lin(t,T(210),T(210)+.4),52);vign(g,.45)}},
// 13-17 recapitulación rápida
recap('P2','una medusa sobre una ciudad',218,'Z'),
recap('D3','algo que se estrella contra una montaña',223,'L',{fx:.7,fy:.3}),
recap('Z5','un disco que deja atrás a un caza',230,'U'),
recap('M1','un objeto junto a una estación espacial',238,'Z'),
recap('V2','y unas figuras en un parque',245,'L',{fn:(g,t,lt)=>{const im=I.G5,h=560,w=im.width*h/im.height;g.save();g.globalAlpha=.85;g.filter='brightness(.4)';g.drawImage(im,W*.7-w/2,820-h,w,h);g.restore()}}),
// 18 lo más inquietante
{a:T(251),tr:'Z',draw(g,t,lt){bgDark(g,t);kick(g,'Quizá lo más inquietante',W/2,H/2-70,lin(lt,0,.3),34);rbox(g,'no es lo que había en el cielo',W/2,H/2+30,lin(t,T(256),T(256)+.4),70);vign(g,.55)}},
// 19 un país que lo vigilaba todo
{a:T(263),tr:'L',draw(g,t,lt){const c=camLerp(cam(960,540,1.25),CAM_RU,lin(lt,0,7));ruMap(g,c);for(let i=0;i<14;i++){const p=NET.pts[i*3];const [x,y]=c.P(p[0],p[1]);pulse(g,x,y,t+i*.37,lin(t,T(272)+i*.05,T(272)+i*.05+.3),'120,255,150')}
  kick(g,'Un país que lo vigilaba todo',W/2,120,lin(t,T(266),T(266)+.3),30);title(g,'cada radar y cada periódico',W/2,200,lin(t,T(273),T(273)+.4),50);rbox(g,'tampoco supo explicarlo todo',W/2,980,lin(t,T(279),T(279)+.4),60);vign(g,.45)}},
// 20 para unos
{a:T(283),tr:'Z',draw(g,t,lt){bgBlur(g,'P7',lt,14,.6);kick(g,'Para unos, todo tiene explicación',W/2,200,lin(lt,0,.3),30);
  [[288,'cohetes secretos'],[290,'piezas sueltas'],[292,'prensa con ganas de vender']].forEach(([i,s],j)=>rbox(g,s,W/2,380+j*140,lin(t,T(i),T(i)+.35),60));vign(g,.55)}},
// 21 para otros
{a:T(297),tr:'U',draw(g,t,lt){const c=CAM_RU;ruMap(g,c,{ra:.6});knots(g,c,1,t);kick(g,'Para otros, esos 300 casos siguen siendo',W/2,180,lin(lt,0,.3),28);title(g,'lo que dice el informe',W/2,260,lin(t,T(304),T(304)+.4),52);
  rbox(g,'algo que nadie pudo identificar',W/2,960,lin(t,T(310),T(310)+.4),66);vign(g,.45)}},
// 22 Tú decides
{a:T(315),tr:'Z',draw(g,t,lt){bgDark(g,t,'30,20,20');const k=lin(lt,0,.3);if(I.logo){const s=lerp(.8,1,eo(cl(k)));g.save();g.globalAlpha=cl(k*2);g.globalCompositeOperation='screen';const w=300*s;g.drawImage(I.logo,W/2-w/2,190,w,w);g.restore()}huge(g,'Tú decides.',W/2,640,k,160,'#fff');vign(g,.5)}},
// 23 te leo en comentarios
{a:T(317),tr:'L',draw(g,t,lt){bgDark(g,t);const k=lin(lt,0,.4);if(k>0){g.save();g.globalAlpha=cl(k*2);const x=360,y=200,w=1200,h=680;g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.fillStyle='#181818';g.beginPath();g.roundRect(x,y,w,h,24);g.fill();g.shadowColor='transparent';
   g.font=`800 44px ${MS}`;g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';g.fillText('Ahora te toca a ti',x+60,y+80);g.font=`500 30px ${PO}`;g.fillStyle='#aaa';g.fillText('¿Cuál de los cinco expedientes es el que menos te encaja?',x+60,y+140);
   ['Petrozavodsk','Dalnegorsk','Pereslavl-Zalesski','La estación Mir','Vorónezh'].forEach((s,i)=>{const kk=lin(t,T(326)+i*.25,T(326)+i*.25+.3);g.globalAlpha=cl(kk*2);g.fillStyle='#262626';g.beginPath();g.roundRect(x+60,y+200+i*90,w-120,70,14);g.fill();g.fillStyle='#e3121b';g.font=`900 34px ${MS}`;g.fillText(String(i+1),x+90,y+236+i*90);g.fillStyle='#fff';g.font=`600 32px ${PO}`;g.fillText(s,x+140,y+236+i*90)});g.restore()}
  kick(g,'Te leo en comentarios',W/2,120,lin(lt,0,.3),28);vign(g,.45)}},
// 24 el general soviético y el disco
{a:T(333),tr:'Z',draw(g,t,lt){bgBlur(g,'Z5',lt,10,.5);const k=lin(lt,0,6);const im=I.G7,w=700,h=w*im.height/im.width;g.save();g.translate(lerp(300,800,k),700);g.drawImage(im,-w/2,-h/2,w,h);g.restore();
  kick(g,'Si te ha impresionado que un general soviético',W/2,110,lin(lt,0,.3),26);rbox(g,'hablara de un disco que dejaba atrás a sus cazas',W/2,200,lin(t,T(340),T(340)+.4),50);
  title(g,'en España pasó algo muy parecido',W/2,900,lin(t,T(350),T(350)+.4),56);huge(g,'11 AÑOS ANTES',W/2,1000,lin(t,T(357),T(357)+.3),70,'#fff');vign(g,.5)}},
// 25 tarjeta del vídeo de Manises
{a:T(361),tr:'L',draw(g,t,lt){bgDark(g,t,'24,24,30');const k=lin(lt,0,.5);const w=880,h=495,x=900,y=200;if(k>0){const s=lerp(.9,1,back(cl(k)));g.save();g.globalAlpha=cl(k*2);g.translate(x+w/2,y+h/2);g.scale(s,s);g.translate(-x-w/2,-y-h/2);
   g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=50;g.shadowOffsetY=18;g.beginPath();g.roundRect(x,y,w,h,18);g.fillStyle='#111';g.fill();g.shadowColor='transparent';g.clip();const im=I.mini_manises;if(im){const sc=Math.max(w/im.width,h/im.height);g.drawImage(im,x+w/2-im.width*sc/2,y+h/2-im.height*sc/2,im.width*sc,im.height*sc)}g.restore();
   g.save();g.globalAlpha=cl(k*2);g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';g.font=`800 42px ${MS}`;g.fillText('El caso OVNI más misterioso de España',x,y+h+50);g.font=`500 26px ${PO}`;g.fillStyle='#c9c9c9';g.fillText('Tirando del Hilo · Manises, 1979',x,y+h+98);g.restore()}
  rbox(g,'109 pasajeros',90,300,lin(t,T(364),T(364)+.4),50,'left');rbox(g,'aterrizaje de emergencia',90,410,lin(t,T(369),T(369)+.4),46,'left');rbox(g,'en Valencia',90,520,lin(t,T(374),T(374)+.4),50,'left');rbox(g,'un Mirage a por lo que lo seguía',90,630,lin(t,T(382),T(382)+.4),40,'left');
  const ka=lin(t,T(388),T(389));if(ka>0){g.save();g.globalAlpha=ka;g.strokeStyle='#e3121b';g.lineWidth=10;g.lineCap='round';const bx=x+w/2,by=y+h+150+Math.sin(t*5)*10;g.beginPath();g.moveTo(bx,by+70);g.lineTo(bx,by);g.moveTo(bx-30,by+30);g.lineTo(bx,by);g.lineTo(bx+30,by+30);g.stroke();g.restore();kick(g,'Te lo dejo aquí',x+w/2,y+h+260,ka,26)}vign(g,.45)}},
];

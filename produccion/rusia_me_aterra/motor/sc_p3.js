// EXPEDIENTE 3/5 · PERESLAVL-ZALESSKI · 247,7 s
function blink(g,x,y,r,t,ph=0,a=1){if(a<=0)return;const b=.35+.65*Math.max(0,Math.sin(t*5+ph));g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,255,255,${a*b})`);gr.addColorStop(.25,`rgba(210,230,255,${a*b*.6})`);gr.addColorStop(1,'rgba(150,190,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}
function disc(g,x,y,w,a=1,spin=0,t=0){if(a<=0)return;const im=I.G4,h=w*im.height/im.width;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(1,1+.06*Math.sin(spin));g.shadowColor='rgba(180,210,255,.6)';g.shadowBlur=30;g.drawImage(im,-w/2,-h/2,w,h);g.restore();blink(g,x-w*.44,y,w*.09,t,0,a);blink(g,x+w*.44,y,w*.09,t,1.7,a)}
function jet(g,x,y,w,a=1,flip=false){if(a<=0)return;const im=I.G7,h=w*im.height/im.width;g.save();g.globalAlpha=a;g.translate(x,y);if(flip)g.scale(-1,1);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=30;g.drawImage(im,-w/2,-h/2,w,h);g.restore()}
const PCAM=cam(MR.peres[0]-10,MR.peres[1],4);
const SC=[
// 0 expediente 3/5 y fecha
{a:0,tr:null,draw(g,t,lt){bg(g,'Z1',1.25,1.08,.5,.45,lt,3.5,lerp(12,0,eo(lin(lt,0,.5))));shade(g,.3);
  kick(g,'Expediente 3/5',W/2,H/2-110,lin(t,0,.3),30);title(g,'21 Marzo 1990',W/2,H/2,lin(t,0,.35),96);vign(g,.55)}},
// 1 mapa: Pereslavl, a 140 km de Moscú
{a:T(7),tr:'Z',draw(g,t,lt){const c=camLerp(CAM_RU,PCAM,lin(lt,0,2.4));ruMap(g,c);const [mx,my]=mpin(g,c,lin(lt,1.2,1.5),'moscu','#6fa8ff');const [px,py]=mpin(g,c,lin(lt,1.6,1.9),'peres');pulse(g,px,py,t,lin(lt,1.6,1.9));
  cyr(g,'ПЕРЕСЛАВЛЬ-ЗАЛЕССКИЙ','PERESLAVL-ZALESSKI',W/2,150,lin(lt,0,.3),lin(lt,.6,1.5),78);kick(g,'Una ciudad antigua',W/2,230,lin(t,T(10),T(10)+.3),24);
  thread(g,[[mx,my],[px,py]],lin(t,T(12),T(15)));label(g,'Moscú',mx-40,my+60,lin(lt,1.2,1.6),40,'right');rbox(g,'≈ 140 km',(mx+px)/2+60,(my+py)/2+20,lin(t,T(14),T(14)+.4),40,'left');vign(g,.5)}},
// 2 la URSS en sus últimos meses
{a:T(20),tr:'L',draw(g,t,lt){bgBlur(g,'Z6',lt,16,.7);kick(g,'La Unión Soviética vive',W/2,240,lin(lt,0,.3),28);title(g,'sus últimos meses',W/2,320,lin(t,T(24),T(24)+.4),72);
  [[29,'huelgas'],[30,'colas'],[35,'libertad de prensa']].forEach(([i,s],j)=>rbox(g,s,W/2+(j-1)*460,H/2+120,lin(t,T(i),T(i)+.35),54));vign(g,.55)}},
// 2b los periódicos publican lo que era secreto
{a:T(38),tr:'Z',draw(g,t,lt){bg(g,'Z6',1.04,1.18,.6,.5,lt,12);shade(g,.25);rbox(g,'los periódicos publican',W/2,840,lin(lt,0,.4),56);title(g,'lo que hasta hacía poco era secreto',W/2,950,lin(t,T(46),T(46)+.4),46);vign(g,.55)}},
// 3 radares de la Defensa Aérea
{a:T(50),tr:'U',draw(g,t,lt){bg(g,'Z2',1.15,1.04,.55,.4,lt,8);shade(g,.15);stamp(g,'SEGÚN LOS DOCUMENTOS',W/2,140,-.04,lin(t,T(53),T(53)+.3),46);
  rbox(g,'varios puestos de radar',W/2,850,lin(t,T(59),T(59)+.4),58);title(g,'de la Defensa Aérea detectan algo',W/2,960,lin(t,T(64),T(64)+.4),46);vign(g,.55)}},
// 4 dos luces que laten
{a:T(72),tr:'Z',draw(g,t,lt){bg(g,'Z1',1.05,1.2,.5,.35,lt,10);shade(g,.2);const k=lin(t,T(78),T(80));disc(g,W/2,300,760,k*.9,t*2,t);
  kick(g,'Desde el suelo, varios testigos ven',W/2,820,lin(lt,0,.3),28);rbox(g,'dos luces que laten a los lados',W/2,910,lin(t,T(82),T(82)+.4),58);stamp(g,'SEGÚN LOS TESTIGOS',1520,560,.05,lin(t,T(75),T(75)+.3),40);vign(g,.55)}},
// 5 21:38 despega un interceptor
{a:T(88),tr:'L',draw(g,t,lt){bgBlur(g,'Z2',lt,12,.6);huge(g,'21:38',W/2,300,lin(t,T(89),T(89)+.3),200,'#fff');const k=lin(t,T(96),T(100)+.5);jet(g,lerp(-500,W*.62,eo(k)),lerp(800,640,eo(k)),900,cl(k*4));
  rbox(g,'despega un interceptor',W/2,960,lin(t,T(97),T(97)+.4),56);vign(g,.55)}},
// 6 el piloto: Semenchenko
{a:T(101),tr:'Z',draw(g,t,lt){bgBlur(g,'Z4',lt,10,.5);ficha(g,'A. A. Semenchenko','Teniente coronel\nPiloto del interceptor',W/2,380,lin(t,T(102),T(102)+.4),{head:'Piloto'});
  rbox(g,'objetivo cerca de Pereslavl',W/2,760,lin(t,T(114),T(114)+.4),54);huge(g,'2.000 M',W/2,900,lin(t,T(123),T(123)+.3),120,'#fff');vign(g,.55)}},
// 7 22:05: dos luces blancas parpadeando
{a:T(128),tr:'U',draw(g,t,lt){const v=bg(g,'Z4',1.05,1.25,.52,.32,lt,10);shade(g,.1);const [ax,ay]=v.P(.475,.285),[bx,by]=v.P(.565,.29);const kb=lin(t,T(138),T(139));blink(g,ax,ay,90,t,0,kb);blink(g,bx,by,90,t,1.7,kb);
  huge(g,'22:05',W/2,140,lin(t,T(130),T(130)+.3),150,'#fff');stamp(g,'SEGÚN EL INFORME',1560,280,.05,lin(t,T(133),T(133)+.3),42);rbox(g,'dos luces blancas parpadeando',W/2,980,lin(t,T(138),T(138)+.4),56);vign(g,.55)}},
// 8 identificación amigo o enemigo
{a:T(142),tr:'Z',draw(g,t,lt){bgDark(g,t,'24,40,30');const R=lin(lt,0,9);g.save();g.strokeStyle='rgba(120,255,150,.25)';g.lineWidth=2;for(let i=1;i<5;i++){g.beginPath();g.arc(W/2,H/2+40,i*110,0,7);g.stroke()}g.strokeStyle='rgba(120,255,150,.7)';g.lineWidth=4;const a=t*2.2;g.beginPath();g.moveTo(W/2,H/2+40);g.lineTo(W/2+Math.cos(a)*440,H/2+40+Math.sin(a)*440);g.stroke();g.restore();
  for(let i=0;i<3;i++){const p=((lt*.7+i/3)%1);g.save();g.globalAlpha=(1-p)*lin(lt,.2,.5);g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(W/2,H/2+40,40+p*400,0,7);g.stroke();g.restore()}
  kick(g,'El piloto lanza la señal de identificación',W/2,110,lin(lt,0,.3),26);title(g,'amigo o enemigo',W/2,190,lin(t,T(148),T(148)+.4),64);rbox(g,'todo avión soviético debe contestar en segundos',W/2,980,lin(t,T(155),T(155)+.4),46);vign(g,.5)}},
// 8b no hay respuesta
{a:T(162),tr:'L',draw(g,t,lt){bgBlur(g,'Z4',lt,14,.65);huge(g,'SIN RESPUESTA',W/2,H/2,lin(lt,0,.3),150);vign(g,.55)}},
// 9 el radar de tierra
{a:T(165),tr:'Z',draw(g,t,lt){const v=bg(g,'Z3',1.06,1.22,.62,.45,lt,10);const out=lin(t,T(190),T(191));shade(g,.15);const [rx,ry]=v.P(.645,.36);blink(g,rx+lerp(-60,40,lin(lt,0,6)),ry-20,50,t,0,(1-out)*lin(lt,.3,.6));
  kick(g,'En el registro del radar de tierra',W/2,110,lin(lt,0,.3),26);huge(g,'22:03',W/2,230,lin(t,T(176),T(176)+.3),130,'#fff');kick(g,'el caza se acerca al objetivo',W/2,330,lin(t,T(178),T(178)+.3),24);
  rbox(g,'y el objeto desaparece',W/2,980,lin(t,T(190),T(190)+.4),58);vign(g,.55)}},
// 10 piénsalo: hasta aquí lo contaban…
{a:T(193),tr:'U',draw(g,t,lt){bgDark(g,t);kick(g,'Y ahora piénsalo un momento',W/2,150,lin(lt,0,.3),30);kick(g,'Hasta aquí lo contaban',W/2,300,lin(t,T(199),T(199)+.3),26);
  [[208,'vecinos'],[209,'periodistas'],[210,'investigadores aficionados']].forEach(([i,s],j)=>title(g,s,W/2,420+j*110,lin(t,T(i),T(i)+.3),60));vign(g,.55)}},
// 10b esto no
{a:T(212),tr:'Z',draw(g,t,lt){bgDark(g,t,'50,20,20');huge(g,'ESTO NO',W/2,H/2-40,lin(lt,0,.25),200);title(g,'¿por qué alguien con mucho que perder',W/2,H/2+140,lin(t,T(216),T(216)+.4),46);title(g,'iba a contarlo en público?',W/2,H/2+220,lin(t,T(226),T(226)+.4),46);vign(g,.5)}},
// 11 Rabóchaya Tribuna
{a:T(232),tr:'L',draw(g,t,lt){bg(g,'Z6',1.15,1.04,.45,.5,lt,8);shade(g,.35);bigDate(g,'19 Abril 1990','',lin(lt,0,.3),0,300);
  cyr(g,'РАБОЧАЯ ТРИБУНА','RABÓCHAYA TRIBUNA',W/2,560,lin(t,T(238),T(238)+.3),lin(t,T(240),T(242)),84);kick(g,'Periódico de Moscú',W/2,640,lin(t,T(238),T(238)+.3),26);rbox(g,'publica los documentos de esa noche',W/2,900,lin(t,T(243),T(243)+.4),54);vign(g,.55)}},
// 12 no es un testigo cualquiera
{a:T(248),tr:'Z',draw(g,t,lt){bgBlur(g,'Z3',lt,16,.65);kick(g,'Y quien los aporta',W/2,H/2-70,lin(lt,0,.3),32);rbox(g,'no es un testigo cualquiera',W/2,H/2+30,lin(t,T(252),T(252)+.4),70);vign(g,.55)}},
// 13 el coronel general Máltsev
{a:T(257),tr:'U',draw(g,t,lt){bgBlur(g,'Z3',lt,12,.55);kick(g,'Es el coronel general',W/2,160,lin(lt,0,.3),30);
  ficha(g,'Ígor Máltsev','Coronel general\nJefe del Estado Mayor\nDefensa Aérea de la URSS',W/2,560,lin(t,T(260),T(260)+.4),{head:'Fuente oficial',w:760});vign(g,.5)}},
// 14 el hombre que decide qué hacer con lo que aparece en los radares
{a:T(277),tr:'Z',draw(g,t,lt){const c=camLerp(cam(820,520,1.4),CAM_RU,lin(lt,0,5));ruMap(g,c);for(let i=0;i<14;i++){const p=NET.pts[i*3];const [x,y]=c.P(p[0],p[1]);pulse(g,x,y,t+i*.37,lin(lt,.2+i*.08,.5+i*.08),'120,255,150')}
  kick(g,'El hombre que, literalmente,',W/2,120,lin(lt,0,.3),28);rbox(g,'decide qué hacer con lo que aparece',W/2,210,lin(t,T(281),T(281)+.4),52);title(g,'en los radares del país',W/2,310,lin(t,T(288),T(288)+.4),50);vign(g,.5)}},
// 15 una confirmación sustancial
{a:T(293),tr:'L',draw(g,t,lt){bg(g,'Z6',1.3,1.15,.4,.6,lt,8);shade(g,.4);stamp(g,'SEGÚN EL PERIÓDICO',W/2,200,-.04,lin(lt,0,.3),46);rbox(g,'una confirmación sustancial',W/2,H/2+40,lin(t,T(298),T(298)+.4),62);title(g,'de que esos objetos existen',W/2,H/2+160,lin(t,T(302),T(302)+.4),50);vign(g,.55)}},
// 16 difícil de encajar
{a:T(307),tr:'Z',draw(g,t,lt){bgDark(g,t);kick(g,'Y lo que describe Máltsev',W/2,H/2-70,lin(lt,0,.3),32);rbox(g,'es difícil de encajar',W/2,H/2+30,lin(t,T(312),T(312)+.4),72);vign(g,.55)}},
// 17 un disco de 100-200 metros
{a:T(316),tr:'U',draw(g,t,lt){const v=bg(g,'Z5',1.1,1.02,.5,.4,lt,12);shade(g,.05);const [ax,ay]=v.P(.255,.33),[bx,by]=v.P(.79,.33);const kl=lin(t,T(337),T(338));blink(g,ax,ay,110,t,0,kl);blink(g,bx,by,110,t,1.7,kl);
  stamp(g,'SEGÚN MÁLTSEV',W/2,120,.03,lin(t,T(318),T(318)+.3),46);rbox(g,'un objeto en forma de disco',W/2,760,lin(t,T(324),T(324)+.4),54);huge(g,'100-200 M',W/2,900,lin(t,T(330),T(330)+.3),130,'#fff');title(g,'dos luces pulsantes',W/2,1010,lin(t,T(338),T(338)+.4),38);vign(g,.55)}},
// 18 cómo se movía
{a:T(342),tr:'Z',draw(g,t,lt){bgDark(g,t,'22,26,36');const u=lin(t,T(346),T(352));const still=t>T(352)&&t<T(360);const x=still?W*.66:lerp(W*.5,W*.8,u),y=still?430:430+Math.sin(u*Math.PI*2)*140;disc(g,x,y,620,lin(lt,0,.3),t*6,t);
  if(u>0){g.save();g.strokeStyle='rgba(255,255,255,.35)';g.setLineDash([12,12]);g.lineWidth=3;g.beginPath();for(let s=0;s<=Math.min(u,1);s+=.02){const xx=lerp(W*.5,W*.8,s),yy=430+Math.sin(s*Math.PI*2)*140;s?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke();g.restore()}
  [[342,'giraba sobre sí mismo'],[346,'maniobras en forma de S'],[355,'a veces se quedaba quieto'],[361,'sin ningún ruido']].forEach(([i,s],j)=>rbox(g,s,120,330+j*120,lin(t,T(i),T(i)+.35),46,'left'));vign(g,.5)}},
// 19 dos o tres veces un caza
{a:T(364),tr:'L',draw(g,t,lt){bgBlur(g,'Z1',lt,14,.6);const k=lin(lt,0,7);jet(g,lerp(300,700,k),760,620,1);disc(g,lerp(200,W+500,ei(lin(t,T(369),T(376)))),420,520,1,t*6,t);
  stamp(g,'SEGÚN EL GENERAL',1500,140,.04,lin(t,T(368),T(368)+.3),42);huge(g,'×2 · ×3',W/2,220,lin(t,T(372),T(372)+.3),150,'#fff');rbox(g,'la velocidad de un caza moderno',W/2,980,lin(t,T(378),T(378)+.4),52);vign(g,.55)}},
// 20 alturas y velocidad al ritmo de las luces
{a:T(382),tr:'Z',draw(g,t,lt){bgDark(g,t,'20,24,34');const x0=300,y0=920,y1=160;g.save();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=3;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0,y1);g.stroke();g.font=`600 26px ${PO}`;g.fillStyle='#fff';g.textAlign='right';g.textBaseline='middle';
   [1000,3000,5000,7000].forEach(m=>{const y=lerp(y0,y1,(m-1000)/6000);g.fillRect(x0-14,y-2,28,4);g.fillText(m.toLocaleString('es-ES')+' m',x0-30,y)});g.restore();
  const yy=lerp(y0,y1,.5+.5*Math.sin(lt*.9));disc(g,W*.55,yy,520,lin(lt,0,.3),t*6,t);
  kick(g,'Lo vieron a alturas de',W*.55,110,lin(lt,0,.3),26);rbox(g,'entre 1.000 y 7.000 metros',W*.55,190,lin(t,T(386),T(386)+.4),52);rbox(g,'su velocidad cambiaba al ritmo de sus luces',W*.55,1000,lin(t,T(399),T(399)+.4),44);vign(g,.5)}},
// 21 analogía: dos campos de fútbol
{a:T(409),tr:'U',draw(g,t,lt){bg(g,'Z1',1.02,1.12,.5,.6,lt,12);shade(g,.3);disc(g,W/2,330,lerp(600,1500,eo(lin(t,T(414),T(422)))),1,t*3,t);
  kick(g,'Para que te hagas una idea',W/2,700,lin(lt,0,.3),28);rbox(g,'200 metros = dos campos de fútbol',W/2,790,lin(t,T(415),T(415)+.4),56);title(g,'flotando en silencio sobre una ciudad',W/2,900,lin(t,T(427),T(427)+.4),44);title(g,'y dejando atrás a un caza',W/2,980,lin(t,T(434),T(434)+.4),44);vign(g,.55)}},
// 22 un detalle más inquietante
{a:T(439),tr:'Z',draw(g,t,lt){bgBlur(g,'Z5',lt,14,.6);kick(g,'Y hay un detalle',W/2,H/2-70,lin(lt,0,.3),32);rbox(g,'que lo hace todavía más inquietante',W/2,H/2+30,lin(t,T(444),T(444)+.4),62);vign(g,.55)}},
// 23 la gravedad
{a:T(449),tr:'L',draw(g,t,lt){bgDark(g,t,'22,26,36');disc(g,W/2,380+Math.sin(t*1.5)*30,700,lin(lt,0,.4),t*4,t);stamp(g,'SEGÚN MÁLTSEV',1560,150,.05,lin(lt,.1,.4),42);
  kick(g,'Parecía que aquello había resuelto',W/2,720,lin(t,T(452),T(452)+.3),28);rbox(g,'el problema de la gravedad',W/2,810,lin(t,T(457),T(457)+.4),62);title(g,'como si la gravedad no fuera con él',W/2,930,lin(t,T(465),T(465)+.4),46);vign(g,.5)}},
// 24 lo más curioso de todo
{a:T(473),tr:'Z',draw(g,t,lt){bgDark(g,t);kick(g,'Pero aquí está',W/2,H/2-70,lin(lt,0,.3),32);rbox(g,'lo más curioso de todo',W/2,H/2+30,lin(t,T(476),T(476)+.4),72);vign(g,.55)}},
// 25 no se quedó en Moscú
{a:T(481),tr:'U',draw(g,t,lt){const c=camLerp(PCAM,cam(560,560,1.3),lin(lt,0,4));ruMap(g,c);const [mx,my]=mpin(g,c,1,'moscu','#6fa8ff');thread(g,[[mx,my],[mx-700,my-120],[-200,my-200]],lin(t,T(492),T(496)));
  kick(g,'Lo que un general soviético contó',W/2,120,lin(lt,0,.3),28);title(g,'a un periódico de Moscú',W/2,200,lin(t,T(487),T(487)+.4),50);rbox(g,'no se quedó en Moscú',W/2,980,lin(t,T(493),T(493)+.4),60);vign(g,.5)}},
// 26 alguien estaba escuchando
{a:T(497),tr:'Z',draw(g,t,lt){bgBlur(g,'Z6',lt,16,.7);kick(g,'¿Recuerdas?',W/2,200,lin(lt,0,.3),30);rbox(g,'al otro lado del telón alguien escuchaba',W/2,300,lin(t,T(500),T(500)+.4),54);
  title(g,'servicio de escucha de prensa extranjera',W/2,H/2+120,lin(t,T(511),T(511)+.4),46);rbox(g,'Gobierno de Estados Unidos',W/2,H/2+230,lin(t,T(517),T(517)+.4),52);vign(g,.55)}},
// 27 traducido palabra por palabra
{a:T(520),tr:'L',draw(g,t,lt){bgDark(g,t,'36,32,28');const im=I['cia_pereslavl-1'];docPage(g,im,W/2+300,H/2+lerp(80,40,lin(lt,0,8)),640,.03,lin(lt,0,.4),{hl:[[.15,.235,.62,.03,lin(t,T(524),T(526))]]});
  kick(g,'Lo tradujo al inglés',480,380,lin(lt,0,.3),28,'center');rbox(g,'palabra por palabra',480,470,lin(t,T(523),T(523)+.4),54);rbox(g,'y lo archivó',480,580,lin(t,T(527),T(527)+.4),54);vign(g,.5)}},
// 28 la CIA lo desclasificó
{a:T(530),tr:'Z',draw(g,t,lt){bgDark(g,t,'36,32,28');const im=I['cia_pereslavl-1'];docPage(g,im,W/2,H/2+40,700,-.02,1,{});shade(g,.25);
  kick(g,'Décadas después',W/2,90,lin(lt,0,.3),28);stamp(g,'DESCLASIFICADO',W/2,H/2,-.08,lin(t,T(534),T(534)+.3),110);title(g,'por la CIA',W/2,H-90,lin(t,T(534),T(534)+.4),56);vign(g,.5)}},
// 29 el informe completo
{a:T(537),tr:'U',draw(g,t,lt){const im=I['cia_pereslavl-1'];g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);docZoom(g,im,.06,.505,.88,1);shade(g,.05);
  const hl=(u,v,w,k)=>{if(k>0){g.fillStyle='rgba(255,220,0,.33)';g.fillRect(u,v,w*eo(k),42)}};hl(1200,250,165,lin(t,T(546),T(548)));hl(1035,171,535,lin(t,T(549),T(551)));hl(280,56,480,lin(t,T(553),T(556)));
  rbox(g,'las horas',1780,700,lin(t,T(548),T(548)+.4),46,'right');rbox(g,'las alturas',1780,810,lin(t,T(551),T(551)+.4),46,'right');rbox(g,'el nombre del piloto',1780,920,lin(t,T(554),T(554)+.4),46,'right');scan(g,.05);vign(g,.45)}},
// 30 ser honestos
{a:T(557),tr:'Z',draw(g,t,lt){bgDark(g,t,'30,36,44');cracks(g,lin(lt,0,1.2),5);kick(g,'Aquí toca',W/2,H/2-80,lin(lt,0,.3),34);huge(g,'SER HONESTOS',W/2,H/2+30,lin(lt,.1,.4),140,'#fff');vign(g,.5)}},
// 31 no soy especialista
{a:T(561),tr:'L',draw(g,t,lt){const im=I['cia_pereslavl-4'];g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);docZoom(g,im,.06,lerp(.68,.69,lin(lt,0,6)),.88,1);shade(g,.05);
  const k=lin(t,T(566),T(570));if(k>0){g.fillStyle='rgba(255,220,0,.33)';g.fillRect(140,44,1640*eo(k),44)}
  kick(g,'El propio Máltsev empezó diciendo',W/2,620,lin(lt,0,.3),26,'center','#111');rbox(g,'no soy especialista en ovnis',W/2,740,lin(t,T(568),T(568)+.4),58);rbox(g,'es mi opinión personal',W/2,860,lin(t,T(577),T(577)+.4),58);vign(g,.45)}},
// 32 ni fotos ni radar
{a:T(581),tr:'Z',draw(g,t,lt){bgBlur(g,'Z3',lt,16,.65);title(g,'ninguna foto',W/2,H/2-120,lin(t,T(583),T(583)+.3),70);title(g,'ningún registro de radar',W/2,H/2,lin(t,T(587),T(587)+.3),70);stamp(g,'NO SE PUBLICARON',W/2,H/2+170,-.05,lin(t,T(589),T(589)+.3),64);vign(g,.55)}},
// 33 dos luces de noche pueden ser muchas cosas
{a:T(591),tr:'U',draw(g,t,lt){const v=bg(g,'Z4',1.2,1.1,.52,.3,lt,10);shade(g,.35);const [ax,ay]=v.P(.475,.285),[bx,by]=v.P(.565,.29);blink(g,ax,ay,70,t,0,.8);blink(g,bx,by,70,t,1.7,.8);
  stamp(g,'VERSIÓN ESCÉPTICA',W/2,110,.04,lin(lt,0,.3),44);rbox(g,'dos luces de noche pueden ser muchas cosas',W/2,780,lin(t,T(595),T(595)+.4),50);
  rbox(g,'sin saber la distancia',W/2,890,lin(t,T(606),T(606)+.4),50);title(g,'calcular el tamaño es casi imposible',W/2,990,lin(t,T(613),T(613)+.4),44);vign(g,.55)}},
// 34 los ovnis vendían
{a:T(618),tr:'Z',draw(g,t,lt){bg(g,'Z6',1.04,1.2,.55,.5,lt,10);shade(g,.35);bigDate(g,'1990','',lin(lt,0,.3),0,260);kick(g,'la prensa soviética descubría que',W/2,560,lin(t,T(622),T(622)+.3),28);rbox(g,'los ovnis vendían',W/2,660,lin(t,T(628),T(628)+.4),70);vign(g,.55)}},
// 35 lo que no se puede negar
{a:T(639),tr:'L',draw(g,t,lt){bgDark(g,t);kick(g,'Pero lo que no se puede negar',W/2,130,lin(lt,0,.3),30);
  [[647,'hubo radares'],[650,'hubo un caza en el aire'],[656,'hubo un objetivo que no contestó'],[663,'y el máximo responsable lo contó en público']].forEach(([i,s],j)=>rbox(g,s,W/2,300+j*150,lin(t,T(i),T(i)+.35),52));vign(g,.5)}},
// 36 a día de hoy
{a:T(678),tr:'Z',draw(g,t,lt){bg(g,'Z3',1.02,1.12,.5,.45,lt,8);shade(g,.4);label(g,'A día de hoy',110,110,lin(lt,0,.4),40);
  rbox(g,'ningún documento oficial ruso',W/2,H/2-30,lin(t,T(682),T(682)+.4),58);title(g,'ha explicado qué vio aquel piloto',W/2,H/2+90,lin(t,T(686),T(686)+.4),50);vign(g,.6)}},
// 37 se le escapó a un caza
{a:T(692),tr:'U',draw(g,t,lt){bgBlur(g,'Z1',lt,12,.55);const k=lin(lt,0,3);jet(g,lerp(500,800,k),700,700,1);disc(g,lerp(900,W+600,ei(lin(t,T(697),T(701)))),380,520,1,t*6,t);
  kick(g,'En Pereslavl, el objeto',W/2,120,lin(lt,0,.3),28);rbox(g,'se le escapó a un caza',W/2,200,lin(t,T(697),T(697)+.4),62);vign(g,.55)}},
// 38 un año después: donde no hay a dónde escapar
{a:T(702),tr:'Z',draw(g,t,lt){bg(g,'M1',1.2,1.04,.4,.45,lt,9);shade(g,.25);kick(g,'Un año después',W/2,120,lin(lt,0,.3),28);rbox(g,'donde no hay a dónde escapar',W/2,210,lin(t,T(709),T(709)+.4),58);
  title(g,'junto a una estación espacial',W/2,880,lin(t,T(717),T(717)+.4),56);kick(g,'a cientos de kilómetros sobre la Tierra',W/2,970,lin(t,T(722),T(722)+.3),28);vign(g,.5)}},
];

// EXPEDIENTE 2/5 · DALNEGORSK · 250,3 s
function snow(g,t,a=1,n=140){if(a<=0)return;g.save();g.fillStyle='#fff';for(let i=0;i<n;i++){const s=.6+rnd(i*1.9)*2.2;const x=(rnd(i*3.1)*W+Math.sin(t*.7+i)*30+t*14*s)%W,y=(rnd(i*7.3)*H+t*(30+40*s))%H;g.globalAlpha=a*(.25+.5*rnd(i*5.7));g.beginPath();g.arc(x,y,s,0,7);g.fill()}g.restore()}
function tvStatic(g,x,y,w,h,t,a=1){if(a<=0)return;g.save();g.globalAlpha=a;g.beginPath();g.rect(x,y,w,h);g.clip();const f=Math.floor(t*30);for(let i=0;i<260;i++){const v=Math.floor(rnd(i*1.3+f*7.7)*255);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x+rnd(i*2.1+f)*w,y+rnd(i*4.3+f*3)*h,6+rnd(i)*20,3)}g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x,y+((t*200)%h),w,8);g.restore()}
function photoFrame(g,n,x,y,w,h,rot,k,u0,v0,uw){if(k<=0)return;const im=I[n];const s=lerp(.85,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(x,y);g.rotate(rot);g.scale(s,s);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle='#eee9de';g.fillRect(-w/2-22,-h/2-22,w+44,h+90);g.shadowColor='transparent';
 const sw=im.width*uw,sh=sw*h/w;g.filter='grayscale(.5) contrast(1.1) brightness(.9)';g.drawImage(im,im.width*u0,im.height*v0,sw,sh,-w/2,-h/2,w,h);g.filter='none';g.restore()}
const DCAM=cam(MR.dalne[0]-40,MR.dalne[1]-60,3.2);
const SC=[
// 0 expediente 2/5 y fecha
{a:0,tr:null,draw(g,t,lt){bg(g,'D1',1.25,1.08,.5,.45,lt,3.5,lerp(12,0,eo(lin(lt,0,.5))));shade(g,.3);snow(g,t,.7);
  kick(g,'Expediente 2/5',W/2,H/2-110,lin(t,0,.3),30);title(g,'29 Enero 1986',W/2,H/2,lin(t,0,.35),96);vign(g,.55)}},
// 1 mapa: Dalnegorsk, extremo oriente
{a:T(9),tr:'Z',draw(g,t,lt){const c=camLerp(CAM_RU,DCAM,lin(lt,0,2.6));ruMap(g,c);const [px,py]=mpin(g,c,lin(lt,1.6,1.9),'dalne');pulse(g,px,py,t,lin(lt,1.6,1.9));
  cyr(g,'ДАЛЬНЕГОРСК','DALNEGORSK',W/2,150,lin(lt,0,.3),lin(lt,.6,1.4),90);kick(g,'Ciudad minera · extremo oriente',W/2,230,lin(t,T(13),T(13)+.3),24);
  label(g,'Océano Pacífico',px+120,py+150,lin(t,T(19),T(19)+.4),40);vign(g,.5)}},
// 2 invierno, casi las ocho
{a:T(22),tr:'L',draw(g,t,lt){bg(g,'D1',1.05,1.18,.35,.6,lt,14);shade(g,.25);snow(g,t,.9,200);
  kick(g,'Invierno · nieve por todas partes',W/2,H/2-150,lin(lt,0,.3),28);huge(g,'20:00',W/2,H/2-10,lin(t,T(31),T(31)+.3),210,'#fff');kick(g,'casi las ocho de la tarde',W/2,H/2+120,lin(t,T(33),T(33)+.3),26);vign(g,.6)}},
// 3 la esfera rojiza
{a:T(37),tr:'Z',draw(g,t,lt){const v=bg(g,'D2',1.18,1.04,.45,.35,lt,8);shade(g,.1);const [sx,sy]=v.P(.53,.38);glow(g,'G2',sx,sy,260*(1+.05*Math.sin(t*6)),.55);
  stamp(g,'SEGÚN LOS VECINOS',sx+420,sy-120,.05,lin(t,T(39),T(39)+.3),46);kick(g,'Desde el sureste',W/2,860,lin(t,T(43),T(43)+.3),28);rbox(g,'una esfera rojiza',W/2,940,lin(t,T(47),T(47)+.4),60);
  label(g,'≈ 3 metros',sx-380,sy+40,lin(t,T(51),T(51)+.4),40);title(g,'sin ningún ruido',W/2,1020,lin(t,T(55),T(55)+.4),34);vign(g,.55)}},
// 4 en paralelo al suelo
{a:T(57),tr:'U',draw(g,t,lt){bgBlur(g,'D1',lt,8,.35);snow(g,t,.5);const x=lerp(-200,W+200,lin(lt,0,13));glow(g,'G2',x,620,300,1);
  g.save();g.strokeStyle='rgba(255,255,255,.55)';g.setLineDash([18,14]);g.lineWidth=4;g.beginPath();g.moveTo(0,800);g.lineTo(W,800);g.stroke();g.beginPath();g.moveTo(x-260,660);g.lineTo(x-140,660);g.stroke();g.restore();
  rbox(g,'no va alta',W/2,170,lin(lt,0,.4),64);kick(g,'despacio · en paralelo al suelo',W/2,260,lin(t,T(60),T(60)+.3),28);title(g,'como si buscara algo',W/2,900,lin(t,T(67),T(67)+.4),54);vign(g,.55)}},
// 5 el monte Izvestkovaya, Altura 611
{a:T(71),tr:'L',draw(g,t,lt){bg(g,'D1',1.08,1.5,.78,.3,lt,10);shade(g,.2);snow(g,t,.5);
  kick(g,'Una colina que todos conocen',560,200,lin(t,T(77),T(77)+.3),26);cap(g,'Monte','Izvestkovaya',220,260,lin(t,T(83),T(83)+.4),58);
  const k=lin(t,T(88),T(88)+.3);kick(g,'En los mapas militares',W/2,H/2+120,k,26);huge(g,'ALTURA 611',W/2,H/2+230,lin(t,T(93),T(93)+.3),150,'#fff');vign(g,.55)}},
// 6 dos sacudidas y cae
{a:T(96),tr:'Z',draw(g,t,lt){const v=bg(g,'D3',1.25,1.12,.7,.3,lt,6);const kfire=lin(t,T(113),T(115));shade(g,.55-.35*kfire);const [hx,hy]=v.P(.72,.2);
  const sh=lin(t,T(103),T(109)),fall=lin(t,T(109),T(113));const bx=hx-220+Math.sin(t*40)*14*(sh>0&&sh<1)+fall*220,by=hy-260+ei(fall)*260;if(fall<1)glow(g,'G2',bx,by,240,1);
  stamp(g,'SEGÚN LOS TESTIGOS',420,180,-.05,lin(t,T(98),T(98)+.3),46);rbox(g,'un par de sacudidas',W/2,900,lin(t,T(103),T(103)+.4)*(1-lin(t,T(108),T(108)+.2)),54);rbox(g,'y cae como una piedra',W/2,900,lin(t,T(109),T(109)+.4),58);vign(g,.55)}},
// 7 sin explosión, sin estruendo
{a:T(116),tr:'U',draw(g,t,lt){bgBlur(g,'D3',lt,14,.6);title(g,'sin explosión',W/2,H/2-70,lin(t,T(116),T(116)+.3),86);title(g,'sin estruendo',W/2,H/2+70,lin(t,T(119),T(119)+.3),86);vign(g,.55)}},
// 8 ardiendo en el borde del acantilado
{a:T(121),tr:'Z',draw(g,t,lt){const v=bg(g,'D3',1.08,1.3,.72,.22,lt,22);shade(g,.08);const [fx,fy]=v.P(.72,.18);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.25+.12*Math.sin(t*11)+.08*Math.sin(t*23);const gr=g.createRadialGradient(fx,fy,0,fx,fy,420);gr.addColorStop(0,'rgba(255,170,90,1)');gr.addColorStop(1,'rgba(255,80,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore();
  cap(g,'En el borde','del acantilado',140,220,lin(t,T(125),T(125)+.4),56);kick(g,'Ardiendo con una luz muy intensa',140,420,lin(t,T(131),T(131)+.3),24,'left');huge(g,'≈ 1 HORA',W/2,860,lin(t,T(136),T(136)+.3),170,'#fff');vign(g,.55)}},
// 9 analogía: una farola que cae del cielo
{a:T(140),tr:'L',draw(g,t,lt){bgBlur(g,'D1',lt,16,.65);const k=lin(t,T(153),T(158));glow(g,'G3',lerp(W*.3,W*.62,ei(k)),lerp(-100,620,ei(k)),lerp(160,260,k),.95);
  kick(g,'Para que te hagas una idea',W/2,150,lin(lt,0,.3),28);rbox(g,'una farola encendida',W/2,240,lin(t,T(147),T(147)+.4),60);rbox(g,'que cae del cielo',W/2,860,lin(t,T(153),T(153)+.4),56);title(g,'y se queda brillando en la montaña',W/2,960,lin(t,T(157),T(157)+.4),40);vign(g,.5)}},
// 10 Dvuzhilni sube a la colina
{a:T(162),tr:'Z',draw(g,t,lt){bg(g,'D4',1.15,1.04,.35,.45,lt,10);shade(g,.2);snow(g,t,.4);kick(g,'Dos días después',W/2,120,lin(lt,0,.3),28);
  ficha(g,'Valeri Dvuzhilni','Comité regional de\nfenómenos anómalos',1380,760,lin(t,T(168),T(168)+.4),{head:'Investigador'});vign(g,.55)}},
// 11 lo primero que ve no tiene sentido
{a:T(183),tr:'U',draw(g,t,lt){bgBlur(g,'D4',lt,10,.5);kick(g,'Y lo primero que ve',W/2,H/2-60,lin(lt,0,.3),30);rbox(g,'no tiene sentido',W/2,H/2+30,lin(t,T(187),T(187)+.4),76);vign(g,.55)}},
// 12 la mancha sin nieve
{a:T(191),tr:'Z',draw(g,t,lt){const v=bg(g,'D4',1.02,1.32,.62,.62,lt,10);shade(g,.1);const [cx,cy]=v.P(.6,.62);
  kick(g,'Todo el monte nevado',W/2,110,lin(lt,0,.3),28);const k=lin(t,T(203),T(205));if(k>0){g.save();g.strokeStyle='#e3121b';g.lineWidth=8;g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=16;g.beginPath();g.ellipse(cx,cy,330,150,-.05,-1.6,-1.6+6.3*eo(k));g.stroke();g.restore()}
  callout(g,cx+420,cy-280,cx+250,cy-110,lin(t,T(206),T(206)+.4));title(g,'una mancha limpia, sin nieve',cx+300,cy-330,lin(t,T(206),T(206)+.4),46,'center');vign(g,.55)}},
// 13 rocas, tocón, olor
{a:T(210),tr:'L',draw(g,t,lt){bg(g,'D4',1.4,1.5,.72,.7,lt,10,0);shade(g,.35);
  rbox(g,'rocas astilladas y ahumadas',140,330,lin(t,T(210),T(210)+.4),50,'left');rbox(g,'un tocón quemado',140,450,lin(t,T(217),T(217)+.4),50,'left');rbox(g,'olor químico',140,570,lin(t,T(222),T(222)+.4),50,'left');vign(g,.55)}},
// 14 lo que encuentran por el suelo
{a:T(225),tr:'Z',draw(g,t,lt){const v=bg(g,'D5',1.04,1.14,.5,.55,lt,14);shade(g,.3);kick(g,'Y por el suelo encuentran',W/2,100,lin(lt,0,.3),28);
  const L=[[232,'metal plateado'],[236,'bolitas'],[238,'gotas como de plomo'],[243,'algo parecido al vidrio'],[250,'una malla diminuta']];L.forEach(([i,s],j)=>rbox(g,s,1800,250+j*112,lin(t,T(i),T(i)+.35),44,'right'));vign(g,.5)}},
// 15 pero esto no es lo más raro
{a:T(254),tr:'U',draw(g,t,lt){bgDark(g,t);kick(g,'Pero esto no es lo más raro',W/2,H/2-70,lin(lt,0,.3),36);rbox(g,'lo raro empieza en los laboratorios',W/2,H/2+30,lin(t,T(263),T(263)+.4),64);vign(g,.6)}},
// 16 la malla: hilos más finos que un pelo… y oro
{a:T(271),tr:'Z',draw(g,t,lt){bg(g,'D5',1.2,1.7,.68,.55,lt,12);shade(g,.25);stamp(g,'SEGÚN LOS INVESTIGADORES',W/2,140,-.03,lin(t,T(273),T(273)+.3),42);
  rbox(g,'hilos más finos que un pelo',W/2,800,lin(t,T(283),T(283)+.4)*(1-lin(t,T(290),T(290)+.2)),52);rbox(g,'trenzados con fibras aún más finas',W/2,800,lin(t,T(291),T(291)+.4)*(1-lin(t,T(300),T(300)+.2)),52);
  kick(g,'y entre ellas',W/2,800,lin(t,T(300),T(300)+.3),30);huge(g,'HILOS DE ORO',W/2,920,lin(t,T(303),T(303)+.3),120,'#f0c040');vign(g,.55)}},
// 17 cada bolita, una composición
{a:T(305),tr:'L',draw(g,t,lt){bg(g,'D5',1.5,1.6,.45,.45,lt,8,6);shade(g,.45);kick(g,'Las bolitas de metal',W/2,H/2-60,lin(lt,0,.3),30);rbox(g,'cada una con una composición distinta',W/2,H/2+30,lin(t,T(309),T(309)+.4),56);vign(g,.55)}},
// 18 fundir en vacío
{a:T(315),tr:'Z',draw(g,t,lt){bgDark(g,t,'60,34,20');const k=lin(lt,0,6);g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(W/2,H/2+40,0,W/2,H/2+40,520);gr.addColorStop(0,`rgba(255,150,60,${.35+.2*k})`);gr.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore();
  kick(g,'Al fundir algunas muestras en vacío',W/2,180,lin(lt,0,.3),30);stamp(g,'SEGÚN CONTARON',1500,320,.05,lin(t,T(322),T(322)+.3),42);
  rbox(g,'unos elementos desaparecen',W/2,H/2,lin(t,T(325),T(325)+.4),56);rbox(g,'y aparece otro que no estaba',W/2,H/2+120,lin(t,T(329),T(329)+.4),56);vign(g,.55)}},
// 19 analogía de la tarta
{a:T(334),tr:'U',draw(g,t,lt){bgDark(g,t);kick(g,'Es como',W/2,300,lin(lt,0,.3),36);rbox(g,'meter una tarta en el horno',W/2,420,lin(t,T(337),T(337)+.4),62);title(g,'y sacar una con ingredientes',W/2,600,lin(t,T(343),T(343)+.4),56);title(g,'que nunca pusiste',W/2,700,lin(t,T(346),T(346)+.4),56);vign(g,.55)}},
// 20 y todavía hay más
{a:T(350),tr:'Z',draw(g,t,lt){bgBlur(g,'D3',lt,16,.65);title(g,'y todavía hay más',W/2,H/2,lin(lt,0,.3),90);vign(g,.6)}},
// 21 las fotos salieron sin la colina
{a:T(354),tr:'L',draw(g,t,lt){bgBlur(g,'D1',lt,14,.55);stamp(g,'SEGÚN LOS INVESTIGADORES',W/2,120,.03,lin(lt,.1,.4),40);
  photoFrame(g,'D1',W/2-330,H/2+40,560,380,-.06,lin(t,T(360),T(360)+.4),.45,.05,.55);photoFrame(g,'D6',W/2+330,H/2+60,560,380,.05,lin(t,T(366),T(366)+.4),.45,.0,.55);
  rbox(g,'sin la colina',W/2+330,H/2+330,lin(t,T(369),T(369)+.4),54);vign(g,.5)}},
// 22 linternas e insectos
{a:T(372),tr:'Z',draw(g,t,lt){const fl=(t>T(376)&&t<T(379))?(rnd(Math.floor(t*14))>.5?.75:.2):0;bg(g,'D4',1.1,1.2,.4,.5,lt,10);shade(g,.4+fl);
  rbox(g,'las linternas dejan de funcionar',W/2,H/2-60,lin(t,T(373),T(373)+.4),56);rbox(g,'los insectos evitan la zona',W/2,H/2+70,lin(t,T(380),T(380)+.4),56);vign(g,.55)}},
// 23 nueve días después, dos esferas
{a:T(385),tr:'L',draw(g,t,lt){const v=bg(g,'D6',1.04,1.16,.5,.4,lt,14);shade(g,.1);const [cx,cy]=v.P(.5,.27);
  const ko=lin(t,T(394),T(395)+.5);[0,Math.PI].forEach(o=>{const a=t*1.3+o;glow(g,'G3',cx+Math.cos(a)*420,cy+Math.sin(a)*70,110,ko)});
  kick(g,'Nueve días después del impacto',W/2,110,lin(lt,0,.3),28);rbox(g,'dos esferas amarillentas',W/2,190,lin(t,T(393),T(393)+.4),56);
  huge(g,'4 VUELTAS',W/2,800,lin(t,T(399),T(399)+.3),130,'#fff');title(g,'como si buscaran lo que se había caído',W/2,920,lin(t,T(409),T(409)+.4),40);vign(g,.55)}},
// 24 la expedición de 1988 (escritorio)
{a:T(417),tr:'Z',draw(g,t,lt){desktop(g,t,['EXPEDIENTES','DALNEGORSK_86','ALTURA_611','GEOLOGOS_88']);stamp(g,'SEGÚN LOS INVESTIGADORES',1480,150,.04,lin(t,T(418),T(418)+.3),36);
  const w=win(g,420,200,1180,640,'Academia de Ciencias · rama siberiana',lin(t,T(420),T(420)+.4));if(w){g.save();g.translate(w.cx,w.cy);
   g.fillStyle='#111';g.font=`900 170px ${MS}`;g.textAlign='left';g.textBaseline='top';g.fillText('1988',60,30);g.font=`600 46px ${PO}`;g.fillStyle='#222';g.fillText('Expedición de geólogos a la Altura 611',60,230);g.fillText('Estudian las rocas del impacto',60,300);g.restore();
   rbox(g,'dan por buena la trayectoria',450+40,200+44+400,lin(t,T(450),T(450)+.4),48,'left');rbox(g,'que describieron los testigos',450+40,200+44+500,lin(t,T(455),T(455)+.4),48,'left');w.done()}}},
// 25 noviembre de 1987
{a:T(460),tr:'L',draw(g,t,lt){const c=camLerp(DCAM,cam(MR.dalne[0],MR.dalne[1],6),lin(lt,0,6));ruMap(g,c);const [px,py]=mpin(g,c,1,'dalne');
  for(let i=0;i<5;i++){const k=lin(t,T(476)+i*.25,T(476)+i*.25+.3);pulse(g,px+(rnd(i*3)-.5)*500,py+(rnd(i*7)-.5)*300,t+i*.3,k,'255,200,80')}
  bigDate(g,'Noviembre 1987','un año después',lin(t,T(466),T(466)+.3));rbox(g,'la región vuelve a llenarse de avisos',W/2,H-160,lin(t,T(476),T(476)+.4),52);vign(g,.5)}},
// 26 quién lo ve
{a:T(481),tr:'Z',draw(g,t,lt){bgBlur(g,'D1',lt,10,.45);snow(g,t,.4);const k1=eo(lin(t,T(481),T(481)+.4)),k2=eo(lin(t,T(487),T(487)+.4)),k3=eo(lin(t,T(492),T(492)+.4));
  picGlow(g,'G12c_policia',1150,H+40,720,k1);picGlow(g,'G12a_estibador',1450,H+60,660,k2,true);picGlow(g,'G12a_estibador',1720,H+60,600,k3);
  rbox(g,'agentes del Ministerio del Interior',140,330,k1,46,'left');rbox(g,'trabajadores de una cantera',140,450,k2,46,'left');rbox(g,'vecinos de Dalnegorsk',140,570,k3,46,'left');vign(g,.5)}},
// 27 luces sobre la ciudad, forma de cigarro
{a:T(496),tr:'U',draw(g,t,lt){bg(g,'D1',1.12,1.04,.5,.3,lt,10);shade(g,.3);const k=eo(lin(t,T(503),T(503)+.6));glow(g,'G3',600+Math.sin(t)*40,260,90,lin(lt,0,.4));glow(g,'G3',1350,200+Math.sin(t*1.3)*20,70,lin(lt,.2,.6));
  if(k>0){const im=I.G4,w=1000,h=w*im.height/im.width,x=lerp(W+600,W/2+250,k);g.save();g.globalAlpha=k;g.shadowColor='rgba(200,225,255,.5)';g.shadowBlur=40;g.drawImage(im,x-w/2,420-h/2,w,h);g.restore()}title(g,'objetos luminosos sobre la ciudad',W/2,880,lin(lt,0,.3),48);rbox(g,'uno con forma de cigarro',W/2,980,lin(t,T(504),T(504)+.4),54);vign(g,.55)}},
// 28 fallan la tele y el telégrafo
{a:T(508),tr:'Z',draw(g,t,lt){const v=bg(g,'M4',1.5,1.9,.585,.44,lt,8);const [x0,y0]=v.P(.487,.345),[x1,y1]=v.P(.6,.505);tvStatic(g,x0,y0,x1-x0,y1-y0,t,lin(t,T(512),T(513)));shade(g,.15);
  stamp(g,'SEGÚN LOS TESTIGOS',W/2,140,-.04,lin(lt,0,.3),44);rbox(g,'fallan la televisión',W/2,850,lin(t,T(513),T(513)+.4),56);rbox(g,'y el telégrafo',W/2,960,lin(t,T(516),T(516)+.4),56);vign(g,.6)}},
// 29 momento de honestidad
{a:T(519),tr:'L',draw(g,t,lt){bgDark(g,t,'30,36,44');cracks(g,lin(t,T(520),T(522)),3);kick(g,'Aquí toca',W/2,H/2-80,lin(lt,0,.3),34);huge(g,'SER HONESTOS',W/2,H/2+30,lin(t,T(521),T(521)+.3),140,'#fff');vign(g,.5)}},
// 30 de dónde sale casi todo
{a:T(523),tr:'Z',draw(g,t,lt){bgBlur(g,'D4',lt,14,.6);kick(g,'Casi todo lo que se sabe viene de',W/2,120,lin(lt,0,.3),26);ficha(g,'Valeri Dvuzhilni','Investigador del comité\nregional',600,430,lin(t,T(535),T(535)+.4),{head:'Fuente'});
  rbox(g,'e investigadores aficionados',1250,430,lin(t,T(539),T(539)+.4),46);kick(g,'Su conclusión',W/2,800,lin(t,T(543),T(543)+.3),26);rbox(g,'una sonda extraterrestre averiada',W/2,880,lin(t,T(545),T(545)+.4),56);vign(g,.55)}},
// 31 sin informe oficial
{a:T(549),tr:'U',draw(g,t,lt){bgBlur(g,'D5',lt,16,.65);rbox(g,'ningún informe oficial lo confirma',W/2,H/2-90,lin(lt,0,.4),56);stamp(g,'SIN CONFIRMAR',W/2,H/2+60,-.05,lin(t,T(553),T(553)+.3),76);
  title(g,'los análisis nunca salieron en una revista científica',W/2,H/2+230,lin(t,T(558),T(558)+.4),38);vign(g,.55)}},
// 32 fundir metal en vacío cambia su composición
{a:T(568),tr:'Z',draw(g,t,lt){bgDark(g,t,'44,34,28');stamp(g,'VERSIÓN ESCÉPTICA',W/2,180,.04,lin(lt,0,.3),48);title(g,'fundir metal en vacío',W/2,H/2-30,lin(lt,.05,.35),70);rbox(g,'cambia su composición',W/2,H/2+80,lin(t,T(573),T(573)+.4),60);
  kick(g,'algunos elementos se evaporan',W/2,H/2+200,lin(t,T(576),T(576)+.3),28);vign(g,.55)}},
// 33 algo mucho más terrestre
{a:T(580),tr:'L',draw(g,t,lt){bgBlur(g,'D3',lt,12,.6);kick(g,'Los restos encajan con algo más terrestre',W/2,130,lin(lt,0,.3),26);
  const k=lin(t,T(590),T(590)+.6);if(k>0)picGlow(g,'G11',300,H+80,900,eo(k));
  rbox(g,'una pieza de cohete',1000,360,lin(t,T(591),T(591)+.4),52,'left');rbox(g,'una sonda',1000,480,lin(t,T(594),T(594)+.4),52,'left');rbox(g,'un artefacto militar',1000,600,lin(t,T(598),T(598)+.4),52,'left');
  stamp(g,'NO SALÍA EN LA PRENSA',1350,800,-.05,lin(t,T(603),T(603)+.3),44);vign(g,.5)}},
// 34 a día de hoy
{a:T(608),tr:'Z',draw(g,t,lt){bg(g,'D5',1.02,1.14,.55,.55,lt,10);shade(g,.4);label(g,'A día de hoy',110,110,lin(lt,0,.4),40);
  kick(g,'Los fragmentos de Dalnegorsk',W/2,H/2-60,lin(t,T(612),T(612)+.3),30);rbox(g,'el resto físico más famoso de la ufología rusa',W/2,H/2+30,lin(t,T(618),T(618)+.4),52);vign(g,.6)}},
// 35 nadie lo ha cerrado
{a:T(627),tr:'U',draw(g,t,lt){bgBlur(g,'D5',lt,14,.6);title(g,'ningún análisis independiente',W/2,H/2-60,lin(lt,0,.3),62);stamp(g,'CASO ABIERTO',W/2,H/2+100,.05,lin(t,T(635),T(635)+.3),80);vign(g,.55)}},
// 36 la pregunta
{a:T(638),tr:'L',draw(g,t,lt){bgDark(g,t);kick(g,'La pregunta sigue en el aire',W/2,180,lin(lt,0,.3),30);
  title(g,'si era un trozo de cohete',W/2,400,lin(t,T(646),T(646)+.4),56);rbox(g,'¿de qué cohete era?',W/2,500,lin(t,T(653),T(653)+.4),64);
  title(g,'y si no lo era',W/2,680,lin(t,T(657),T(657)+.4),56);rbox(g,'¿por qué nadie fue a reclamarlo?',W/2,780,lin(t,T(662),T(662)+.4),64);vign(g,.5)}},
// 37 aficionados con un contador y una cámara
{a:T(668),tr:'Z',draw(g,t,lt){bg(g,'D4',1.3,1.1,.25,.5,lt,8);shade(g,.3);snow(g,t,.4);kick(g,'En Dalnegorsk investigaban',W/2,120,lin(lt,0,.3),28);rbox(g,'aficionados',W/2,210,lin(t,T(673),T(673)+.4),64);
  rbox(g,'con un contador de radiación',1780,780,lin(t,T(677),T(677)+.4),46,'right');rbox(g,'y una cámara',1780,890,lin(t,T(681),T(681)+.4),46,'right');vign(g,.55)}},
// 38 siguiente expediente: el jefe de la Defensa Aérea
{a:T(683),tr:'L',draw(g,t,lt){const c=camLerp(DCAM,cam(900,620,1.3),lin(lt,0,3));ruMap(g,c);const [px,py]=mpin(g,c,1,'dalne');const [mx,my]=c.P(...MR.peres);thread(g,[[px,py],[mx,my]],lin(lt,.3,2.6));pinC(g,mx,my,lin(lt,2.5,2.8));pulse(g,mx,my,t,lin(lt,2.5,2.8));
  kick(g,'En el siguiente expediente habla',W/2,130,lin(lt,0,.3),28);rbox(g,'el jefe del Estado Mayor',W/2,220,lin(t,T(692),T(692)+.4),56);title(g,'de la Defensa Aérea soviética',W/2,320,lin(t,T(698),T(698)+.4),48);vign(g,.5)}},
// 39 no una bola de tres metros: un disco de doscientos
{a:T(701),tr:'Z',draw(g,t,lt){bgDark(g,t,'22,26,36');const kb=lin(lt,0,.3)*(1-lin(t,T(709),T(709)+.3));glow(g,'G2',W/2,H/2-60,140,kb);title(g,'una bola de 3 metros',W/2,H/2+120,kb,48);
  const kd=eo(lin(t,T(711),T(712)+.5));if(kd>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=kd*.5;const gr=g.createRadialGradient(W/2,H/2-80,0,W/2,H/2-80,900);gr.addColorStop(0,'rgba(120,160,220,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore();const w=lerp(600,2300,kd);const im=I.G4;g.save();g.globalAlpha=kd;g.drawImage(im,W/2-w/2,H/2-80-w*im.height/im.width/2,w,w*im.height/im.width);g.restore()}
  huge(g,'200 METROS',W/2,H-180,lin(t,T(714),T(714)+.3),160,'#fff');vign(g,.5)}},
];

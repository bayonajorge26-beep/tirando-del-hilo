// EXPEDIENTE 4/5 · LA ESTACIÓN MIR · 203,3 s
// vídeo real de Manárov (Vremia, 1991): recorte sin la mosca del canal, con aspecto de señal de TV
const CP=[[188, 145], [188, 148], [188, 148], [189, 152], [190, 151], [191, 150], [193, 149], [193, 149], [196, 149], [198, 148], [199, 148], [198, 147], [198, 147], [196, 149], [195, 149], [195, 150], [195, 151], [195, 151], [196, 155], [197, 156], [198, 157], [197, 157], [197, 157], [195, 155], [194, 155], [194, 153], [195, 151], [195, 151], [196, 147], [196, 145], [196, 144], [196, 143], [196, 143], [193, 141], [191, 142], [190, 142], [188, 144], [188, 144], [187, 149], [186, 153], [185, 156], [184, 160], [184, 160], [182, 167], [181, 171], [179, 174], [178, 180], [178, 180], [180, 190], [180, 193], [181, 195], [181, 196], [181, 196], [183, 195], [183, 194], [182, 194], [180, 193], [180, 193], [173, 190], [168, 187], [164, 186], [161, 185], [161, 185], [159, 183], [158, 183], [157, 183], [156, 182], [156, 182], [153, 180], [150, 177], [147, 174], [144, 164], [144, 164], [139, 161], [137, 157], [135, 154], [132, 148], [132, 148], [130, 141], [129, 138], [129, 136], [128, 133], [128, 133], [126, 132], [126, 133], [127, 135], [127, 136], [127, 136], [128, 140], [130, 143], [133, 144], [135, 146], [135, 146], [139, 149], [142, 153], [145, 154], [148, 154], [148, 154], [154, 151], [159, 149], [164, 145], [170, 142], [170, 142], [179, 135], [181, 133], [184, 129], [185, 127], [185, 127], [189, 123], [190, 121], [190, 120], [189, 120], [189, 120], [184, 119], [181, 118], [177, 117], [173, 115], [173, 115], [165, 111], [162, 108], [160, 106], [158, 104], [158, 104], [156, 102], [156, 100], [156, 100], [157, 100], [157, 100], [160, 103], [163, 105], [164, 108], [166, 111], [166, 111], [167, 117], [167, 119], [168, 122], [168, 124], [168, 124], [168, 127], [168, 129], [169, 130], [170, 130], [170, 130], [172, 127], [174, 125], [177, 122], [180, 119], [180, 119], [189, 112], [192, 110]];
function clipFrame(t){const n=150,f=Math.floor(t*30)%(2*n-2);return 1+(f<n?f:2*n-2-f)}
function clipTV(g,t,cx,cy,w,k=1,o={}){if(k<=0)return;const im=I['clip'+clipFrame(t)];if(!im)return;const sx=20,sy=60,sw=240,sh=176,h=w*sh/sw;const s=lerp(.9,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(cx,cy);g.rotate(o.rot||0);g.scale(s,s);
 g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=50;g.fillStyle='#000';g.fillRect(-w/2-14,-h/2-14,w+28,h+28);g.shadowColor='transparent';g.imageSmoothingQuality='high';g.filter='contrast(1.15) saturate(1.1)';g.drawImage(im,sx,sy,sw,sh,-w/2,-h/2,w,h);g.filter='none';
 g.globalAlpha=.16;g.fillStyle='#000';for(let y=-h/2;y<h/2;y+=4)g.fillRect(-w/2,y,w,2);g.globalAlpha=1;
 if(o.circ){const kc=o.circ;const p=CP[clipFrame(t)-1];const [ox,oy]=[(p[0]-sx)/sw*w-w/2,(p[1]-sy)/sh*h-h/2];g.strokeStyle='#e3121b';g.lineWidth=7;g.beginPath();g.arc(ox,oy,w*.09,-1.6,-1.6+6.3*eo(cl(kc)));g.stroke()}
 g.restore();if(o.credit!==false)kick(g,'Imágenes reales · Vremia, TV Central de la URSS, 1991',cx,cy+h/2+50,k,18)}
function stars(g,t){g.fillStyle='#03050a';g.fillRect(0,0,W,H);g.save();for(let i=0;i<260;i++){const x=(rnd(i*3.3)*W+t*4*(rnd(i)+.2))%W,y=rnd(i*7.9)*H;g.globalAlpha=.25+.6*rnd(i*1.7)*(.8+.2*Math.sin(t*2+i));g.fillStyle='#fff';g.fillRect(x,y,1.5+rnd(i)*1.5,1.5+rnd(i)*1.5)}g.restore()}
function png(g,n,x,y,w,rot=0,a=1){if(a<=0)return;const im=I[n],h=w*im.height/im.width;g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(rot);g.drawImage(im,-w/2,-h/2,w,h);g.restore()}
function photoFrame(g,n,x,y,w,h,rot,k,u0,v0,uw){if(k<=0)return;const im=I[n];const s=lerp(.85,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(x,y);g.rotate(rot);g.scale(s,s);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle='#eee9de';g.fillRect(-w/2-22,-h/2-22,w+44,h+90);g.shadowColor='transparent';
 const sw=im.width*uw,sh=sw*h/w;g.filter='grayscale(.5) contrast(1.1) brightness(.9)';g.drawImage(im,im.width*u0,im.height*v0,sw,sh,-w/2,-h/2,w,h);g.filter='none';g.restore()}
const SC=[
// 0 expediente 4/5 y fecha
{a:0,tr:null,draw(g,t,lt){bg(g,'M1',1.25,1.08,.5,.45,lt,3.5,lerp(12,0,eo(lin(lt,0,.5))));shade(g,.3);
  kick(g,'Expediente 4/5',W/2,H/2-110,lin(t,0,.3),30);title(g,'Mayo 1991',W/2,H/2,lin(t,0,.35),96);vign(g,.55)}},
// 1 la Mir da una vuelta cada hora y media
{a:T(7),tr:'Z',draw(g,t,lt){bg(g,'foto_mir',1.05,1.2,.5,.5,lt,10);shade(g,.3);kick(g,'A cientos de kilómetros sobre nuestras cabezas',W/2,110,lin(lt,0,.3),26);
  cyr(g,'МИР','MIR',W/2,220,lin(t,T(18),T(18)+.3),lin(t,T(20),T(21)),110);kick(g,'Estación espacial soviética',W/2,310,lin(t,T(18),T(18)+.3),24);
  huge(g,'90 MIN',W/2,850,lin(t,T(25),T(25)+.3),150,'#fff');title(g,'una vuelta completa a la Tierra',W/2,960,lin(t,T(25),T(25)+.4),40);vign(g,.55)}},
// 2 los dos cosmonautas
{a:T(30),tr:'L',draw(g,t,lt){bgBlur(g,'M2',lt,12,.55);kick(g,'Dentro hay dos cosmonautas',W/2,120,lin(lt,0,.3),28);
  ficha(g,'Víktor Afanásiev','Comandante',520,520,lin(t,T(33),T(33)+.4),{head:'Cosmonauta',img:I.foto_afa,dy:30,rot:-.04});ficha(g,'Musa Manárov','Ingeniero de vuelo',1400,560,lin(t,T(38),T(38)+.4),{head:'Cosmonauta',rot:.03});
  kick(g,'Foto: NASA',520,720,lin(t,T(33),T(33)+.4),16);vign(g,.5)}},
// 3 cinco meses allí arriba
{a:T(45),tr:'Z',draw(g,t,lt){bg(g,'M2',1.04,1.18,.4,.45,lt,10);shade(g,.35);kick(g,'Allí arriba desde diciembre',W/2,110,lin(lt,0,.3),28);huge(g,'+5 MESES',W/2,230,lin(t,T(50),T(50)+.3),130,'#fff');
  [[55,'comiendo de tubos'],[58,'durmiendo atados a la pared'],[64,'mirando la Tierra por una ventanilla']].forEach(([i,s],j)=>rbox(g,s,120,560+j*120,lin(t,T(i),T(i)+.35),46,'left'));vign(g,.55)}},
// 4 20 de mayo
{a:T(69),tr:'U',draw(g,t,lt){bgBlur(g,'M3',lt,12,.5);bigDate(g,'20 Mayo 1991','un día especial',lin(lt,0,.3));vign(g,.55)}},
// 5 llega la Soyuz
{a:T(77),tr:'Z',draw(g,t,lt){bg(g,'M3',1.1,1.3,.5,.45,lt,8);shade(g,.15);rbox(g,'llega una nave Soyuz',W/2,120,lin(lt,0,.4),56);
  title(g,'con la tripulación de relevo',W/2,880,lin(t,T(84),T(84)+.4),46);rbox(g,'y la primera astronauta británica',W/2,980,lin(t,T(92),T(92)+.4),50);vign(g,.55)}},
// 6 el acoplamiento
{a:T(100),tr:'L',draw(g,t,lt){stars(g,t);const k=ei(lin(lt,0,7));png(g,'G8',W*.62,H/2+30,1100,0,1);png(g,'G9',lerp(-300,W*.62-640,k),lerp(H/2+140,H/2+40,k),560,-.05,1);
  rbox(g,'el acoplamiento',W/2,110,lin(lt,0,.4),60);title(g,'una de las maniobras más delicadas',W/2,980,lin(t,T(106),T(106)+.4),46);vign(g,.45)}},
// 7 Manárov lo graba todo
{a:T(113),tr:'Z',draw(g,t,lt){bg(g,'M2',1.15,1.04,.6,.5,lt,8);shade(g,.15);kick(g,'Así que Manárov hace lo de siempre',W/2,110,lin(lt,0,.3),28);
  const kr=lin(t,T(122),T(122)+.3);if(kr>0){g.save();g.globalAlpha=kr;g.fillStyle=(Math.floor(t*2)%2)?'#e3121b':'rgba(227,18,27,.35)';g.beginPath();g.arc(140,200,18,0,7);g.fill();g.font=`800 40px ${MS}`;g.fillStyle='#fff';g.textBaseline='middle';g.fillText('REC',175,202);g.restore()}
  rbox(g,'coge la cámara',W/2,860,lin(t,T(121),T(121)+.4),56);rbox(g,'y lo graba todo',W/2,970,lin(t,T(125),T(125)+.4),56);vign(g,.55)}},
// 8 el vídeo real: un objeto que no debería estar ahí
{a:T(128),tr:'U',draw(g,t,lt){bgDark(g,t,'20,24,30');clipTV(g,lt,W/2,H/2-40,1000,lin(lt,0,.4),{circ:lin(t,T(136),T(138))});
  kick(g,'Y en esa grabación aparece algo',W/2,90,lin(lt,0,.3),26);rbox(g,'un objeto que no debería estar ahí',W/2,1000,lin(t,T(141),T(141)+.4),52);vign(g,.4)}},
// 9 Vremia lo emite
{a:T(147),tr:'Z',draw(g,t,lt){const v=bg(g,'M4',1.5,1.75,.585,.44,lt,10);const [x0,y0]=v.P(.487,.345),[x1,y1]=v.P(.6,.505);const im=I['clip'+clipFrame(lt)];if(im){g.save();g.globalAlpha=lin(lt,.2,.5);g.drawImage(im,20,60,240,176,x0,y0,x1-x0,y1-y0);g.restore()}shade(g,.3);
  bigDate(g,'21 Mayo 1991','al día siguiente',lin(lt,0,.3),0,170);cyr(g,'ВРЕМЯ','VREMIA',520,560,lin(t,T(160),T(160)+.3),lin(t,T(162),T(163)),100);
  title(g,'el informativo principal',520,680,lin(t,T(163),T(163)+.4),40);kick(g,'TV Central soviética',520,760,lin(t,T(156),T(156)+.3),22);vign(g,.55)}},
// 10 analogía del telediario
{a:T(166),tr:'L',draw(g,t,lt){bgBlur(g,'M4',lt,16,.65);kick(g,'Para que te hagas una idea',W/2,200,lin(lt,0,.3),28);title(g,'es como si el telediario de la noche',W/2,330,lin(t,T(174),T(174)+.4),54);
  rbox(g,'abriera con un vídeo de la Estación Espacial',W/2,460,lin(t,T(182),T(182)+.4),54);rbox(g,'y dijera que no sabe qué es',W/2,590,lin(t,T(191),T(191)+.4),54);vign(g,.55)}},
// 11 y eso es lo que dicen
{a:T(200),tr:'U',draw(g,t,lt){bgDark(g,t);rbox(g,'y eso es exactamente lo que dicen',W/2,H/2,lin(lt,0,.4),66);vign(g,.55)}},
// 12 la transcripción
{a:T(207),tr:'Z',draw(g,t,lt){const im=I['cia_mir_objeto-1'];g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);docZoom(g,im,.08,.41,.8,1);shade(g,.05);
  const hl=(y,x,w,k)=>{if(k>0){g.fillStyle='rgba(255,220,0,.35)';g.fillRect(x,y,w*eo(k),40)}};hl(HL.size[0],HL.size[1],HL.size[2],lin(t,T(216),T(219)));hl(HL.soyuz[0],HL.soyuz[1],HL.soyuz[2],lin(t,T(222),T(226)));hl(HL.clear[0],HL.clear[1],HL.clear[2],lin(t,T(229),T(233)));
  stamp(g,'SEGÚN LA TRANSCRIPCIÓN',1500,90,.04,lin(t,T(208),T(208)+.3),40);
  rbox(g,'de un tamaño considerable',1820,700,lin(t,T(217),T(217)+.4),46,'right');rbox(g,'no formaba parte de la Soyuz',1820,810,lin(t,T(223),T(223)+.4),46,'right');rbox(g,'todavía no estaba claro qué era',1820,920,lin(t,T(230),T(230)+.4),46,'right');scan(g,.05);vign(g,.45)}},
// 13 esperaremos a tener más información
{a:T(234),tr:'L',draw(g,t,lt){const im=I['cia_mir_objeto-1'];g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);docZoom(g,im,.08,.41,.8,1);shade(g,.05);const k=lin(t,T(240),T(244));if(k>0){g.fillStyle='rgba(255,220,0,.35)';g.fillRect(HL.wait[1],HL.wait[0],HL.wait[2]*eo(k),40)}
  kick(g,'El presentador cerró la noticia',W/2,780,lin(lt,0,.3),26,'center');rbox(g,'esperaremos a tener más información',W/2,880,lin(t,T(240),T(240)+.4),56);scan(g,.05);vign(g,.45)}},
// 14 lo mismo que en Pereslavl: FBIS y CIA
{a:T(246),tr:'Z',draw(g,t,lt){bgDark(g,t,'36,32,28');docPage(g,I['cia_mir_1991_blackvault-1'],W/2+330,H/2+40,560,.03,lin(lt,.1,.5),{});teletypeBar(g,'FBIS · 21 MAY 1991 · VREMYA NEWSCAST',t,T(254),1);
  kick(g,'Y aquí pasa lo mismo que en Pereslavl',520,260,lin(lt,0,.3),24,'center');rbox(g,'la tradujo el servicio',520,400,lin(t,T(257),T(257)+.4),48);rbox(g,'de escucha estadounidense',520,500,lin(t,T(262),T(262)+.4),48);
  stamp(g,'ARCHIVOS DE LA CIA',W/2+330,H/2+220,-.06,lin(t,T(270),T(270)+.3),60);vign(g,.5)}},
// 15 el caso perfecto
{a:T(274),tr:'U',draw(g,t,lt){bgBlur(g,'foto_mir',lt,12,.55);kick(g,'Un ovni',W/2,170,lin(lt,0,.3),30);
  [[276,'grabado por un cosmonauta'],[281,'emitido en el informativo del Estado'],[288,'archivado por la inteligencia del enemigo']].forEach(([i,s],j)=>rbox(g,s,W/2,330+j*140,lin(t,T(i),T(i)+.35),54));
  title(g,'sobre el papel, el caso perfecto',W/2,900,lin(t,T(297),T(297)+.4),56);vign(g,.5)}},
// 15b pero no lo es
{a:T(302),tr:'Z',draw(g,t,lt){bgDark(g,t,'50,20,20');huge(g,'PERO NO LO ES',W/2,H/2,lin(lt,0,.25),170);vign(g,.5)}},
// 16 el giro lo da el propio testigo
{a:T(306),tr:'L',draw(g,t,lt){bgBlur(g,'M2',lt,12,.55);picGlow(g,'G12e_cosmonauta',420,H+40,820,eo(lin(lt,0,.4)));kick(g,'Y esta vez el giro',1200,400,lin(lt,0,.3),30);rbox(g,'lo da el propio testigo',1200,500,lin(t,T(312),T(312)+.4),62);vign(g,.5)}},
// 17 mirar por la ventanilla
{a:T(316),tr:'Z',draw(g,t,lt){bg(g,'M2',1.1,1.35,.72,.4,lt,8);shade(g,.3);kick(g,'Primero hay que entender un problema',W/2,110,lin(lt,0,.3),28);rbox(g,'mirar por la ventanilla de una nave',W/2,960,lin(t,T(322),T(322)+.4),54);vign(g,.55)}},
// 18 no hay referencias
{a:T(331),tr:'U',draw(g,t,lt){stars(g,t);kick(g,'En el espacio',W/2,H/2-90,lin(lt,0,.3),34);huge(g,'NO HAY REFERENCIAS',W/2,H/2+20,lin(t,T(335),T(335)+.3),120,'#fff');vign(g,.45)}},
// 19 analogía: la bolsa junto a la ventanilla
{a:T(337),tr:'Z',draw(g,t,lt){stars(g,t);const sp=lin(t,T(353),T(354));kick(g,'Es como ir en coche',W/2,110,lin(lt,0,.3)*(1-sp),30);rbox(g,'y ver una bolsa volando junto a la ventanilla',W/2,200,lin(t,T(343),T(343)+.4)*(1-sp),50);
  if(sp<1)png(g,'G10',W/2,H/2+80,420,Math.sin(t)*.2,1-sp);
  if(sp>0){g.save();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(W/2-2,120,4,H-240);g.restore();png(g,'G10',W/4,H/2,360,Math.sin(t)*.2,sp);png(g,'G10',W*3/4,H/2,360,-Math.sin(t)*.2,sp);
   rbox(g,'pequeña, a 1 metro',W/4,H/2+300,lin(t,T(362),T(362)+.4),50);rbox(g,'gigante, a 1 kilómetro',W*3/4,H/2+300,lin(t,T(371),T(371)+.4),50);kick(g,'Sin nada para comparar',W/2,90,sp,28)}vign(g,.45)}},
// 20 desde la Mir: algo diminuto parece un edificio
{a:T(377),tr:'L',draw(g,t,lt){bg(g,'foto_mir',1.02,1.1,.5,.5,lt,10);shade(g,.2);const k=eo(lin(lt,.5,2));png(g,'G10',lerp(W+300,W*.7,k),H/2+60,lerp(200,760,k),Math.sin(t*.8)*.25,1);
  kick(g,'Desde la Mir',W/2,90,lin(lt,0,.3),28);rbox(g,'algo diminuto a pocos metros',520,820,lin(t,T(380),T(380)+.4),50);rbox(g,'parece una nave del tamaño de un edificio',W/2,940,lin(t,T(386),T(386)+.4),50);vign(g,.5)}},
// 21 ser honestos
{a:T(394),tr:'Z',draw(g,t,lt){bgDark(g,t,'30,36,44');cracks(g,lin(lt,0,1.2),7);kick(g,'Aquí toca',W/2,H/2-80,lin(lt,0,.3),34);huge(g,'SER HONESTOS',W/2,H/2+30,lin(lt,.1,.4),140,'#fff');vign(g,.5)}},
// 22 Manárov vio cómo se separaba de la nave
{a:T(398),tr:'U',draw(g,t,lt){const im=I['cia_mir_objeto-1'];g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);docZoom(g,im,.08,.41,.8,1);shade(g,.05);const k=lin(t,T(405),T(412));if(k>0){g.fillStyle='rgba(255,220,0,.35)';g.fillRect(HL.off[1],HL.off[0],HL.off[2]*eo(k),40)}
  stamp(g,'SEGÚN LA MISMA EMISIÓN',1500,90,.04,lin(lt,0,.3),40);rbox(g,'Manárov vio cómo el objeto',W/2,800,lin(t,T(403),T(403)+.4),52);rbox(g,'se separaba de la nave que se acoplaba',W/2,910,lin(t,T(410),T(410)+.4),52);scan(g,.05);vign(g,.45)}},
// 23 una pieza de la Soyuz
{a:T(419),tr:'Z',draw(g,t,lt){stars(g,t);png(g,'G9',W*.36,H/2-40,900,-.05,1);const k=lin(t,T(428),T(434));png(g,'G10',lerp(W*.42,W*.78,ei(k)),lerp(H/2-20,H/2-160,ei(k)),lerp(60,240,k),t*.6,cl(k*5));
  stamp(g,'LO MÁS PROBABLE',W/2,110,-.04,lin(t,T(420),T(420)+.3),48);rbox(g,'una pieza que se desprendió de la Soyuz',W/2,860,lin(t,T(426),T(426)+.4),52);
  title(g,'una tapa · un trozo de aislante · algo pequeño y cercano',W/2,970,lin(t,T(434),T(434)+.4),38);vign(g,.45)}},
// 24 pasa constantemente
{a:T(445),tr:'L',draw(g,t,lt){bgBlur(g,'foto_mir',lt,10,.55);rbox(g,'en el espacio pasa constantemente',W/2,160,lin(lt,0,.4),56);kick(g,'Los astronautas ven flotando',W/2,330,lin(t,T(450),T(450)+.3),28);
  [[453,'tornillos'],[455,'cristales de hielo'],[459,'restos de pintura']].forEach(([i,s],j)=>title(g,s,W/2,H/2-20+j*120,lin(t,T(i),T(i)+.35),60));vign(g,.5)}},
// 25 a día de hoy
{a:T(466),tr:'Z',draw(g,t,lt){bgDark(g,t,'20,24,30');label(g,'A día de hoy',110,110,lin(lt,0,.4),40);clipTV(g,lt,W/2,H/2-30,720,lin(lt,.1,.5),{rot:-.02});
  rbox(g,'«el ovni de la estación Mir»',W/2,170,lin(t,T(478),T(478)+.4),50);rbox(g,'nadie ha dicho qué pieza era',W/2,1000,lin(t,T(485),T(485)+.4),50);vign(g,.45)}},
// 26 siete meses después
{a:T(490),tr:'U',draw(g,t,lt){ruMap(g,CAM_RU);kick(g,'Siete meses después',W/2,120,lin(lt,0,.3),30);rbox(g,'el país que había emitido ese vídeo',W/2,830,lin(t,T(495),T(495)+.4),52);title(g,'ya no existía',W/2,950,lin(t,T(500),T(500)+.4),66);vign(g,.5)}},
// 27 diciembre de 1991: la URSS se disuelve
{a:T(504),tr:'Z',draw(g,t,lt){ruMap(g,CAM_RU,{ra:lerp(1,.18,lin(t,T(514),T(517)+.4))});cracks(g,lin(t,T(514),T(516)),9);bigDate(g,'Diciembre 1991','',lin(lt,0,.3),0,200);rbox(g,'la Unión Soviética se disuelve',W/2,940,lin(t,T(513),T(513)+.4),60);vign(g,.5)}},
// 28 Manárov ya no tenía país
{a:T(517),tr:'L',draw(g,t,lt){bgBlur(g,'foto_mir',lt,12,.6);picGlow(g,'G12e_cosmonauta',1450,H+40,840,eo(lin(lt,0,.4)));
  rbox(g,'despegó como cosmonauta soviético',140,420,lin(t,T(520),T(520)+.4),50,'left');rbox(g,'y al volver, ese país ya no estaba',140,560,lin(t,T(528),T(528)+.4),50,'left');vign(g,.5)}},
// 29 lo que el caso deja claro
{a:T(534),tr:'Z',draw(g,t,lt){bgDark(g,t);kick(g,'Pero el caso deja algo claro',W/2,H/2,lin(lt,0,.3),36);vign(g,.55)}},
// 29b el sitio más vigilado
{a:T(540),tr:'U',draw(g,t,lt){bg(g,'M1',1.04,1.15,.5,.5,lt,10);shade(g,.3);kick(g,'Hasta en el sitio más vigilado y tecnológico',W/2,120,lin(lt,0,.3),26);
  title(g,'la primera reacción',W/2,830,lin(t,T(554),T(554)+.4),54);rbox(g,'fue la misma que en Petrozavodsk',W/2,940,lin(t,T(558),T(558)+.4),54);vign(g,.55)}},
// 30 no sabemos qué es
{a:T(563),tr:'Z',draw(g,t,lt){bgBlur(g,'P2',lt,12,.6);huge(g,'NO SABEMOS QUÉ ES',W/2,H/2,lin(lt,0,.25),130,'#fff');vign(g,.55)}},
// 31 recapitulación: luces, restos, discos, un objeto en el espacio
{a:T(567),tr:'L',draw(g,t,lt){bgDark(g,t);kick(g,'Hasta aquí hemos visto',W/2,110,lin(lt,0,.3),28);
  [['P2','luces',572],['D5','restos',573],['Z5','discos',575],['M1','un objeto en el espacio',577]].forEach(([n,s,i],j)=>{const k=lin(t,T(i),T(i)+.4);if(k<=0)return;const x=260+j*467,y=H/2+20;photoFrame(g,n,x,y,400,260,(j%2?.04:-.04),k,.15,.1,.7);rbox(g,s,x,y+240,k,36)});vign(g,.5)}},
// 32 nadie dice haber visto quién iba dentro
{a:T(580),tr:'Z',draw(g,t,lt){bgDark(g,t,'40,24,24');kick(g,'Pero en ninguno de estos casos',W/2,H/2-80,lin(lt,0,.3),32);rbox(g,'alguien dice haber visto quién iba dentro',W/2,H/2+20,lin(t,T(586),T(586)+.4),60);vign(g,.55)}},
// 33 en el último expediente, sí
{a:T(593),tr:'U',draw(g,t,lt){const v=bgBlur(g,'V2',lt,4,.55);const k=lin(t,T(596),T(597)+.5);g.save();g.globalAlpha=k*.85;g.filter='brightness(.35)';const im=I.G5;const h=760,w=im.width*h/im.height;g.drawImage(im,W*.7-w/2,H-80-h,w,h);g.restore();
  kick(g,'En el último expediente',560,380,lin(lt,0,.3),30);huge(g,'SÍ',560,500,lin(t,T(597),T(597)+.3),180);rbox(g,'y otra vez lo contó la agencia oficial',W/2,960,lin(t,T(602),T(602)+.4),52);vign(g,.55)}},
];
// coordenadas de subrayado en la transcripción (y, x, ancho) sobre el documento ampliado
const HL={size:[195,1107,813],soyuz:[237,1147,690],clear:[455,320,1013],wait:[540,287,933],off:[152,133,1147]};

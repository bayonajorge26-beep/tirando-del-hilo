function paperTxt(g,title,lines,t,t0,k,o={}){if(k<=0)return;const w=o.w||1100,h=o.h||620;g.save();g.globalAlpha=cl(k*3);g.translate(W/2,H/2+(o.dy||0));g.rotate(o.rot??-.02);g.scale(lerp(.9,1,back(cl(k))),lerp(.9,1,back(cl(k))));
 g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=50;g.shadowOffsetY=18;g.fillStyle='#e9e2d0';g.fillRect(-w/2,-h/2,w,h);g.shadowColor='transparent';g.fillStyle='#2a2420';g.font='34px SE';g.textAlign='left';g.textBaseline='middle';g.fillText(title,-w/2+50,-h/2+60);g.fillRect(-w/2+50,-h/2+90,w*.5,3);
 g.font='44px SE';lines.forEach(([txt,ti,col],i)=>{if(t<ti)return;g.fillStyle=col||'#2a2420';g.fillText(tw(txt,t,ti,30),-w/2+70,-h/2+180+i*90)});g.restore()}
// EXPEDIENTE 5/5 · VORÓNEZH · 282,1 s (los testigos eran menores: nunca salen ni se dan edades)
const VCAM=cam(MR.voro[0]+20,MR.voro[1]-40,4.2);
const FX=1250,FB=1040,FH=940;// criatura: posición de los pies y altura
function creature(g,k,x=FX,b=FB,h=FH,dark=0){if(k<=0)return;picGlow(g,'G5',x,b,h,k);if(dark>0){g.save();g.globalAlpha=dark;g.globalCompositeOperation='source-atop';g.restore()}}
function flash(g,k){if(k<=0)return;g.save();g.globalAlpha=k;g.fillStyle='#fff';g.fillRect(0,0,W,H);g.restore()}
const SC=[
// 0 expediente 5/5: volvamos al principio
{a:0,tr:null,draw(g,t,lt){bg(g,'V2',1.25,1.08,.5,.45,lt,3,lerp(12,0,eo(lin(lt,0,.5))));shade(g,.35);kick(g,'Expediente 5/5',W/2,H/2-110,lin(t,0,.3),30);title(g,'Volvamos al principio',W/2,H/2,lin(t,0,.35),86);vign(g,.55)}},
// 1 mapa: Vorónezh
{a:T(3),tr:'Z',draw(g,t,lt){const c=camLerp(CAM_RU,VCAM,lin(lt,0,2.2));ruMap(g,c);const [mx,my]=mpin(g,c,lin(lt,1.4,1.7),'moscu','#6fa8ff');const [vx,vy]=mpin(g,c,lin(lt,1.2,1.5),'voro');pulse(g,vx,vy,t,lin(lt,1.2,1.5));
  cyr(g,'ВОРОНЕЖ','VORÓNEZH',W/2,150,lin(lt,0,.3),lin(lt,.5,1.3),96);huge(g,'≈ 900.000',W/2,280,lin(t,T(9),T(9)+.3),90,'#fff');kick(g,'habitantes',W/2,350,lin(t,T(12),T(12)+.3),24);
  thread(g,[[vx,vy],[mx,my]],lin(t,T(15),T(18)));label(g,'Moscú',mx+40,my-50,lin(t,T(18),T(18)+.4),40);rbox(g,'≈ 500 km',(mx+vx)/2+50,(my+vy)/2,lin(t,T(16),T(16)+.4),40,'left');vign(g,.5)}},
// 2 una ciudad normal
{a:T(21),tr:'L',draw(g,t,lt){bg(g,'V1',1.05,1.18,.5,.5,lt,8);shade(g,.25);[[21,'fábricas'],[22,'bloques de viviendas'],[24,'universidades']].forEach(([i,s],j)=>rbox(g,s,120,250+j*110,lin(t,T(i),T(i)+.3),46,'left'));
  title(g,'no es un pueblo perdido en la taiga',W/2,960,lin(t,T(27),T(27)+.4),50);vign(g,.55)}},
// 3 1989: la prensa puede contar
{a:T(34),tr:'Z',draw(g,t,lt){bgBlur(g,'V1',lt,14,.6);bigDate(g,'1989','',lin(t,T(36),T(36)+.3),0,330);title(g,'se respira un ambiente nuevo',W/2,520,lin(t,T(47),T(47)+.4),54);rbox(g,'la prensa puede contar lo que antes estaba prohibido',W/2,680,lin(t,T(53),T(53)+.4),50);vign(g,.55)}},
// 4 27 de septiembre, cae la tarde
{a:T(61),tr:'U',draw(g,t,lt){bg(g,'V2',1.15,1.04,.5,.55,lt,6);shade(g,.2);bigDate(g,'27 Septiembre','',lin(lt,0,.3),0,300);kick(g,'Cae la tarde en un parque del sur de la ciudad',W/2,420,lin(t,T(65),T(65)+.3),26);vign(g,.55)}},
// 5 el cielo se vuelve rosado
{a:T(76),tr:'Z',draw(g,t,lt){bg(g,'V2',1.04,1.2,.5,.35,lt,12);const p=lin(t,T(89),T(94));g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=p*.8;g.fillStyle='#ff5aa8';g.fillRect(0,0,W,H);g.restore();shade(g,.15);
  kick(g,'Un grupo juega al fútbol',W/2,110,lin(lt,0,.3),28);stamp(g,'SEGÚN SU RELATO',1520,260,.05,lin(t,T(84),T(84)+.3),44);rbox(g,'el cielo se vuelve rosado',W/2,960,lin(t,T(89),T(89)+.4),60);vign(g,.55)}},
// 6 la bola roja
{a:T(95),tr:'L',draw(g,t,lt){const v=bg(g,'V2',1.08,1.18,.5,.4,lt,12);shade(g,.15);const stop=lin(t,T(120),T(124));const a=lt*1.1;const on=(t>T(113)&&t<T(118))?(Math.sin(t*9)>0?1:0):1;
  const x=lerp(W/2+Math.cos(a)*520,W/2,stop),y=lerp(330+Math.sin(a)*90,300,stop);glow(g,'G2',x,y,lerp(220,300,stop),on*lin(t,T(96),T(97)));
  rbox(g,'una bola de un rojo intenso',W/2,800,lin(t,T(97),T(97)+.4),56);label(g,'≈ 3 metros',x+170,y+10,lin(t,T(104),T(104)+.4)*(1-lin(t,T(110),T(110)+.3)),36);
  title(g,'desaparece y vuelve a aparecer',W/2,910,lin(t,T(112),T(112)+.4)*(1-lin(t,T(120),T(120)+.3)),46);title(g,'se queda suspendida sobre el parque',W/2,910,lin(t,T(121),T(121)+.4),46);vign(g,.55)}},
// 7 se abre una escotilla y sale una figura
{a:T(126),tr:'Z',draw(g,t,lt){bgBlur(g,'V2',lt,6,.5);const kb=1;glow(g,'G2',W*.32,300,340,kb);const kh=lin(t,T(133),T(135));if(kh>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=kh*.7;const gr=g.createRadialGradient(W*.32,330,0,W*.32,330,120*kh);gr.addColorStop(0,'rgba(255,240,220,1)');gr.addColorStop(1,'rgba(255,120,80,0)');g.fillStyle=gr;g.beginPath();g.arc(W*.32,330,120*kh,0,7);g.fill();g.restore()}
  const kf=eo(lin(t,T(139),T(141)));creature(g,kf,FX,FB,lerp(500,FH,kf));
  stamp(g,'SEGÚN LOS TESTIGOS',W/2,110,-.04,lin(t,T(127),T(127)+.3),46);rbox(g,'se abre una especie de escotilla',560,760,lin(t,T(133),T(133)+.4),48);rbox(g,'y sale una figura',560,870,lin(t,T(139),T(139)+.4),54);vign(g,.55)}},
// 8 tres metros, cabeza pequeña, tres ojos
{a:T(142),tr:'U',draw(g,t,lt){bgBlur(g,'V2',lt,10,.55);creature(g,1);const top=FB-FH;
  const kh=lin(t,T(143),T(145));if(kh>0){g.save();g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(FX-330,FB);g.lineTo(FX-330,lerp(FB,top,eo(kh)));g.moveTo(FX-350,FB);g.lineTo(FX-310,FB);g.moveTo(FX-350,top);g.lineTo(FX-310,top);g.stroke();g.restore()}
  huge(g,'≈ 3 M',FX-560,FB-FH/2,lin(t,T(144),T(144)+.3),120,'#fff');callout(g,560,240,FX-40,top+60,lin(t,T(148),T(148)+.4));rbox(g,'cabeza muy pequeña',440,200,lin(t,T(148),T(148)+.4),46);rbox(g,'tres ojos',440,320,lin(t,T(152),T(152)+.4),56);vign(g,.5)}},
// 8b traje plateado, botas de bronce, disco en el pecho
{a:T(154),tr:'Z',draw(g,t,lt){bgBlur(g,'V2',lt,10,.55);const top=FB-FH,s=lerp(1,1.08,lin(lt,0,5));g.save();g.translate(FX,FB);g.scale(s,s);g.translate(-FX,-FB);creature(g,1);g.restore();
  callout(g,620,560,FX-70,top+FH*.45,lin(t,T(155),T(155)+.4));rbox(g,'traje plateado',380,560,lin(t,T(155),T(155)+.4),48);
  callout(g,620,820,FX-50,FB-40,lin(t,T(158),T(158)+.4));rbox(g,'botas de color bronce',380,820,lin(t,T(158),T(158)+.4),48);
  callout(g,620,240,FX-10,top+FH*.15,lin(t,T(163),T(163)+.4));rbox(g,'un disco en el pecho',380,240,lin(t,T(163),T(163)+.4),48);vign(g,.5)}},
// 9 un robot pequeño
{a:T(168),tr:'L',draw(g,t,lt){bgBlur(g,'V2',lt,8,.5);creature(g,1,FX+120);picGlow(g,'G6',FX-380,FB,lerp(0,380,eo(lin(t,T(172),T(173)+.3))),lin(t,T(172),T(173)));
  stamp(g,'DICEN',560,220,-.06,lin(t,T(170),T(170)+.3),60);rbox(g,'una especie de robot pequeño',560,420,lin(t,T(173),T(173)+.4),50);vign(g,.5)}},
// 10 da unos pasos y vuelve a la bola
{a:T(179),tr:'Z',draw(g,t,lt){bg(g,'V2',1.04,1.1,.5,.5,lt,8);shade(g,.3);const back_=lin(t,T(194),T(198));const x=lerp(lerp(700,1300,lin(lt,0,3)),500,back_);glow(g,'G2',380,330,280,1);creature(g,1-back_*.8,x,920,520);
  rbox(g,'da unos pasos por el parque',W/2,120,lin(t,T(181),T(181)+.4),50);title(g,'como si estuviera mirando el lugar',W/2,220,lin(t,T(187),T(187)+.4),42);rbox(g,'y vuelve a la bola',W/2,1000,lin(t,T(194),T(194)+.4),50);vign(g,.55)}},
// 11 pero esto no es lo más raro
{a:T(199),tr:'U',draw(g,t,lt){bgDark(g,t,'40,24,30');kick(g,'Pero esto',W/2,H/2-70,lin(lt,0,.3),34);rbox(g,'no es lo más raro',W/2,H/2+30,lin(t,T(202),T(202)+.4),72);vign(g,.55)}},
// 12 el tubo
{a:T(206),tr:'Z',draw(g,t,lt){bgBlur(g,'V2',lt,8,.65);creature(g,1,FX,FB,FH);flash(g,(1-lin(t,T(231),T(232)+.3))*lin(t,T(230),T(231)));
  stamp(g,'SEGÚN EL RELATO',520,160,-.05,lin(lt,0,.3),46);rbox(g,'apuntó con un objeto parecido a un tubo',560,520,lin(t,T(214),T(214)+.4),44);rbox(g,'y uno de ellos desapareció',560,640,lin(t,T(229),T(229)+.4),50);vign(g,.55)}},
// 13 reapareció
{a:T(233),tr:'L',draw(g,t,lt){bg(g,'V2',1.1,1.04,.5,.45,lt,6);shade(g,.4);const kb=1-lin(t,T(236),T(239));glow(g,'G2',lerp(W/2,W+200,1-kb),lerp(300,-200,1-kb),300,kb);
  rbox(g,'reapareció cuando la bola se marchó',W/2,820,lin(lt,0,.4),54);stamp(g,'SEGÚN LOS TESTIGOS',W/2,H/2-60,-.04,lin(t,T(239),T(239)+.3),80);vign(g,.55)}},
// 13b el miedo les duró días
{a:T(245),tr:'Z',draw(g,t,lt){bgBlur(g,'V2',lt,14,.6);kick(g,'Según contaron después',W/2,H/2-70,lin(lt,0,.3),30);rbox(g,'el miedo les duró varios días',W/2,H/2+30,lin(t,T(249),T(249)+.4),66);vign(g,.55)}},
// 14 historia de patio de colegio
{a:T(255),tr:'U',draw(g,t,lt){bgBlur(g,'V1',lt,14,.6);kick(g,'Hasta aquí, podría ser',W/2,H/2-70,lin(lt,0,.3),32);rbox(g,'una historia de patio de colegio',W/2,H/2+30,lin(t,T(262),T(262)+.4),66);vign(g,.55)}},
// 15 pero no se queda ahí
{a:T(271),tr:'Z',draw(g,t,lt){bgDark(g,t,'50,20,20');huge(g,'NO SE QUEDA AHÍ',W/2,H/2,lin(lt,0,.25),140);vign(g,.5)}},
// 16 el teniente Matvéyev
{a:T(276),tr:'L',draw(g,t,lt){bg(g,'V3',1.12,1.04,.4,.45,lt,10);shade(g,.2);ficha(g,'Serguéi Matvéyev','Teniente de policía\nVorónezh',1360,380,lin(t,T(281),T(281)+.4),{head:'Testigo'});
  rbox(g,'él también vio algo volando',1360,700,lin(t,T(288),T(288)+.4),48);title(g,'en el cielo de la ciudad',1360,800,lin(t,T(294),T(294)+.4),40);vign(g,.55)}},
// 17 el Ministerio del Interior: enviaría tropas
{a:T(299),tr:'Z',draw(g,t,lt){bgBlur(g,'V1',lt,12,.6);const k=eo(lin(t,T(311),T(312)+.3));[0,1,2,3].forEach(i=>picGlow(g,'G12b_soldado',1100+i*190,H+40,640-i*30,k*(1-i*.12),i%2==1));
  kick(g,'El Ministerio del Interior llegó a decir',560,300,lin(lt,0,.3),24,'center');rbox(g,'si el objeto vuelve',560,420,lin(t,T(306),T(306)+.4),54);rbox(g,'enviará tropas',560,540,lin(t,T(311),T(311)+.4),64);vign(g,.5)}},
// 18 TASS publica
{a:T(314),tr:'L',draw(g,t,lt){bgDark(g,t,'36,32,28');teletypeBar(g,'TASS · 09 OCT 1989 · VORONEZH',t,T(314),1);
  paperTxt(g,'TASS · 9 de octubre de 1989',[['CIENTÍFICOS SOVIÉTICOS',T(327)],['CONFIRMAN QUE UN OVNI',T(331)],['ATERRIZÓ EN UN PARQUE',T(337)],['DE VORÓNEZH',T(341),'#b00']],t,T(320),lin(t,T(319),T(319)+.4),{dy:60});
  kick(g,'Y entonces llega la noticia',W/2,150,lin(lt,0,.3)*(1-lin(t,T(319),T(319)+.3)),28);vign(g,.5)}},
// 19 piénsalo
{a:T(344),tr:'Z',draw(g,t,lt){bgDark(g,t);kick(g,'Piénsalo un momento',W/2,160,lin(lt,0,.3),30);title(g,'la agencia oficial de un Estado',W/2,330,lin(t,T(348),T(348)+.4),52);title(g,'que durante décadas lo había negado todo',W/2,420,lin(t,T(353),T(353)+.4),46);
  rbox(g,'anunciando al mundo',W/2,600,lin(t,T(360),T(360)+.4),58);rbox(g,'extraterrestres de paseo por un parque',W/2,720,lin(t,T(365),T(365)+.4),58);vign(g,.5)}},
// 20 Génrij Sílanov
{a:T(375),tr:'U',draw(g,t,lt){bg(g,'V5',1.12,1.04,.45,.45,lt,10);shade(g,.3);kick(g,'En la nota aparece un científico',W/2,110,lin(lt,0,.3),28);ficha(g,'Génrij Sílanov','Director del laboratorio\nde geofísica de Vorónezh',W/2,560,lin(t,T(380),T(380)+.4),{head:'Científico',w:760});vign(g,.55)}},
// 21 el punto del aterrizaje
{a:T(390),tr:'Z',draw(g,t,lt){const v=bg(g,'V4',1.04,1.16,.5,.55,lt,12);shade(g,.15);const [cx,cy]=v.P(.48,.62);stamp(g,'SEGÚN SÍLANOV',1520,120,.05,lin(lt,0,.3),44);
  const ke=lin(t,T(401),T(404));if(ke>0){g.save();g.strokeStyle='#e3121b';g.lineWidth=7;g.setLineDash([22,14]);g.beginPath();g.ellipse(cx,cy,560,200,0,-1.6,-1.6+6.3*eo(ke));g.stroke();g.restore()}
  huge(g,'≈ 20 M',W/2,200,lin(t,T(403),T(403)+.3),130,'#fff');rbox(g,'cuatro marcas profundas',W/2,880,lin(t,T(407),T(407)+.4),54);title(g,'como si algo muy pesado se apoyara en cuatro patas',W/2,990,lin(t,T(411),T(411)+.4),38);vign(g,.55)}},
// 22 las dos piedras
{a:T(421),tr:'L',draw(g,t,lt){bg(g,'V5',1.15,1.45,.42,.62,lt,10);shade(g,.2);rbox(g,'dos piedras de color rojo oscuro',W/2,130,lin(lt,0,.4),54);stamp(g,'SEGÚN LA NOTA',1500,300,.05,lin(t,T(430),T(430)+.3),46);
  title(g,'el material no se encontraba en la Tierra',W/2,880,lin(t,T(437),T(437)+.4),50);kick(g,'aunque harían falta más pruebas',W/2,970,lin(t,T(446),T(446)+.3),28);vign(g,.55)}},
// 23 la noticia da la vuelta al mundo
{a:T(451),tr:'Z',draw(g,t,lt){bg(g,'V6',1.04,1.16,.5,.45,lt,10);shade(g,.25);rbox(g,'la noticia sale en las agencias de medio mundo',W/2,860,lin(lt,0,.4),50);title(g,'y llega a las portadas de Estados Unidos',W/2,970,lin(t,T(461),T(461)+.4),44);vign(g,.55)}},
// 24 TASS no rectifica
{a:T(468),tr:'U',draw(g,t,lt){bgBlur(g,'V6',lt,12,.55);kick(g,'Los periodistas extranjeros piden explicaciones',W/2,H/2-90,lin(lt,0,.3),26);huge(g,'TASS NO RECTIFICA',W/2,H/2+30,lin(t,T(473),T(473)+.3),110,'#fff');vign(g,.55)}},
// 24b al contrario, añade detalles
{a:T(477),tr:'Z',draw(g,t,lt){bgBlur(g,'V2',lt,10,.55);creature(g,1,FX+100);kick(g,'Al contrario, añade detalles',600,300,lin(lt,0,.3),28,'center');rbox(g,'trajes plateados',600,440,lin(t,T(482),T(482)+.4),52);rbox(g,'botas de bronce',600,560,lin(t,T(486),T(486)+.4),52);vign(g,.5)}},
// 25 más avisos
{a:T(489),tr:'L',draw(g,t,lt){bg(g,'V1',1.12,1.04,.5,.3,lt,8);shade(g,.3);for(let i=0;i<5;i++){const k=lin(t,T(492)+i*.3,T(492)+i*.3+.3);glow(g,'G2',300+i*330,200+rnd(i*5)*160,60+rnd(i)*30,k*.8)}
  kick(g,'En las semanas siguientes',W/2,860,lin(lt,0,.3),28);rbox(g,'llegan más avisos desde la ciudad',W/2,950,lin(t,T(493),T(493)+.4),54);vign(g,.55)}},
// 26 el negocio: 59 rublos
{a:T(499),tr:'Z',draw(g,t,lt){bgDark(g,t,'50,40,24');kick(g,'Y alguien ve el negocio',W/2,180,lin(lt,0,.3),30);rbox(g,'excursiones a la tierra de los extraterrestres',W/2,360,lin(t,T(507),T(507)+.4),56);huge(g,'59 RUBLOS',W/2,600,lin(t,T(516),T(516)+.3),190);vign(g,.5)}},
// 27 ser honestos
{a:T(521),tr:'U',draw(g,t,lt){bgDark(g,t,'30,36,44');cracks(g,lin(lt,0,1.2),11);kick(g,'Aquí toca',W/2,H/2-110,lin(lt,0,.3),34);huge(g,'SER HONESTOS',W/2,H/2,lin(lt,.1,.4),140,'#fff');kick(g,'y en este caso hay mucho que contar',W/2,H/2+120,lin(t,T(526),T(526)+.3),28);vign(g,.5)}},
// 28 lo primero: biolocalización
{a:T(533),tr:'Z',draw(g,t,lt){bgBlur(g,'V4',lt,12,.6);huge(g,'1',260,H/2,lin(lt,0,.3),400);kick(g,'Cómo localizó el punto exacto',1100,330,lin(lt,0,.3),28);rbox(g,'biolocalización',1100,450,lin(t,T(545),T(545)+.4),70);
  title(g,'buscar con varillas',1100,600,lin(t,T(549),T(549)+.4),56);title(g,'como quien busca agua',1100,690,lin(t,T(553),T(553)+.4),56);stamp(g,'SIN BASE CIENTÍFICA',1100,860,-.04,lin(t,T(554),T(554)+.3),50);vign(g,.5)}},
// 29 lo segundo: las piedras eran hematites
{a:T(557),tr:'L',draw(g,t,lt){bg(g,'V5',1.3,1.4,.42,.62,lt,8);shade(g,.45);huge(g,'2',260,H/2,lin(lt,0,.3),400);kick(g,'Las piedras',1100,200,lin(lt,0,.3),28);stamp(g,'LO DIJO EL PROPIO SÍLANOV',1100,320,.03,lin(t,T(562),T(562)+.3),40);
  rbox(g,'hematites',1100,470,lin(t,T(567),T(567)+.4),80);title(g,'un mineral de hierro de lo más corriente',1100,600,lin(t,T(571),T(571)+.4),42);rbox(g,'TASS no publicó todo lo que él contó',1100,800,lin(t,T(579),T(579)+.4),46);vign(g,.5)}},
// 30 lo tercero: los análisis
{a:T(591),tr:'Z',draw(g,t,lt){bgDark(g,t);huge(g,'3',260,H/2,lin(lt,0,.3),400);kick(g,'Los análisis',1100,180,lin(lt,0,.3),28);stamp(g,'SEGÚN UNA AGENCIA FRANCESA',1100,290,-.03,lin(t,T(596),T(596)+.3),40);
  [[607,'radiación'],[609,'suelo'],[611,'microbios'],[613,'químicas']].forEach(([i,s],j)=>rbox(g,s,820+(j%2)*560,450+Math.floor(j/2)*110,lin(t,T(i),T(i)+.3),48,'left'));huge(g,'NADA ANÓMALO',1100,800,lin(t,T(616),T(616)+.3),110,'#fff');vign(g,.5)}},
// 31 un poco de cesio: Chernóbil
{a:T(619),tr:'U',draw(g,t,lt){bgBlur(g,'V4',lt,12,.6);rbox(g,'solo un poco más de cesio de lo normal',W/2,H/2-60,lin(lt,0,.4),56);title(g,'algo habitual en la zona después de Chernóbil',W/2,H/2+70,lin(t,T(627),T(627)+.4),46);vign(g,.55)}},
// 32 Pózner no encuentra testigos
{a:T(637),tr:'Z',draw(g,t,lt){bg(g,'V6',1.12,1.04,.4,.45,lt,10);shade(g,.3);kick(g,'Y hay más',W/2,100,lin(lt,0,.3),30);ficha(g,'Vladímir Pózner','Periodista de televisión',560,420,lin(t,T(643),T(643)+.4),{head:'Periodista'});
  rbox(g,'buscó testigos en Vorónezh',1300,700,lin(t,T(650),T(650)+.4),48);rbox(g,'y solo encontró a los chicos',1300,810,lin(t,T(657),T(657)+.4),48);vign(g,.55)}},
// 33 el parecido con una revista de misterio
{a:T(664),tr:'L',draw(g,t,lt){bgBlur(g,'V6',lt,16,.65);kick(g,'Algunos investigadores señalaron',W/2,H/2-120,lin(lt,0,.3),28);rbox(g,'el relato se parecía mucho',W/2,H/2-20,lin(t,T(668),T(668)+.4),58);title(g,'a historias de una revista estadounidense de misterio',W/2,H/2+100,lin(t,T(674),T(674)+.4),42);vign(g,.55)}},
// 34 la revista TIME
{a:T(684),tr:'Z',draw(g,t,lt){bgDark(g,t,'40,24,24');huge(g,'TIME',W/2,260,lin(t,T(686),T(686)+.3),200);kick(g,'lo explicó con el contexto',W/2,400,lin(t,T(689),T(689)+.3),28);
  title(g,'en 1989 la prensa soviética',W/2,580,lin(t,T(694),T(694)+.4),52);rbox(g,'probaba hasta dónde podía llegar',W/2,690,lin(t,T(701),T(701)+.4),56);vign(g,.5)}},
// 34b una forma de escapar
{a:T(707),tr:'U',draw(g,t,lt){bgBlur(g,'V2',lt,12,.55);title(g,'en un país lleno de malas noticias',W/2,H/2-80,lin(t,T(709),T(709)+.4),54);rbox(g,'unos extraterrestres eran una forma de escapar',W/2,H/2+50,lin(t,T(717),T(717)+.4),54);vign(g,.55)}},
// 35 algo nuevo con lo que soñar
{a:T(726),tr:'Z',draw(g,t,lt){bg(g,'V2',1.04,1.14,.5,.3,lt,10);shade(g,.3);stamp(g,'FUENTE SOVIÉTICA A TIME',W/2,200,-.04,lin(lt,0,.3),44);kick(g,'por lo menos, aquello les daba',W/2,800,lin(t,T(733),T(733)+.3),28);rbox(g,'algo nuevo con lo que soñar',W/2,900,lin(t,T(740),T(740)+.4),64);vign(g,.55)}},
// 36 a día de hoy
{a:T(747),tr:'L',draw(g,t,lt){bg(g,'V2',1.15,1.05,.5,.45,lt,10);shade(g,.4);label(g,'A día de hoy',110,110,lin(lt,0,.4),40);rbox(g,'el aterrizaje más famoso',W/2,H/2-40,lin(t,T(753),T(753)+.4),62);title(g,'de la historia soviética',W/2,H/2+80,lin(t,T(758),T(758)+.4),54);vign(g,.6)}},
// 37 ninguna prueba física
{a:T(762),tr:'Z',draw(g,t,lt){bgBlur(g,'V4',lt,14,.6);title(g,'ninguna prueba física',W/2,H/2-60,lin(lt,0,.3),70);stamp(g,'SIN PRUEBAS',W/2,H/2+100,.05,lin(t,T(766),T(766)+.3),90);vign(g,.55)}},
// 38 lo que ningún análisis puede borrar
{a:T(775),tr:'U',draw(g,t,lt){bgDark(g,t);kick(g,'Pero hay algo',W/2,H/2-70,lin(lt,0,.3),34);rbox(g,'que ningún análisis puede borrar',W/2,H/2+30,lin(t,T(778),T(778)+.4),66);vign(g,.55)}},
// 38b tres cosas
{a:T(783),tr:'Z',draw(g,t,lt){bgBlur(g,'V2',lt,12,.6);[[783,'unos chicos contaron que vieron algo'],[788,'un policía dijo haber visto algo'],[796,'y la agencia oficial de la URSS']].forEach(([i,s],j)=>rbox(g,s,W/2,280+j*150,lin(t,T(i),T(i)+.35),54));
  huge(g,'SE LO CONTÓ AL MUNDO',W/2,880,lin(t,T(803),T(803)+.3),100,'#fff');vign(g,.5)}},
];

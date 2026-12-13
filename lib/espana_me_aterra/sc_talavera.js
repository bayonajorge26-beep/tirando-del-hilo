const SC=[
// 0 fecha + expediente 2/3
{a:0,tr:null,draw(g,t,lt){const v=view(I.ronda,lerp(1.15,1.05,eo(lin(lt,0,6))),.5,.5);drawView(g,I.ronda,v,lerp(12,0,eo(lin(lt,0,.6))));shade(g,.3);
  stamp(g,'EXPEDIENTE 2/3',1560,150,.06,lin(t,0,.3),50);bigDate(g,'12 Noviembre','1976',lin(t,0,.35),lin(t,T(9)-.35,T(9)));
  const km=lin(t,T(9)-.25,T(9)+.15);if(km>0){g.save();g.globalAlpha=km;spainMap(g,t,lt);g.restore();g.save();g.globalAlpha=km;pin(g,M1.TA[0],M1.TA[1],lin(t,T(10),T(10)+.3));g.restore();
   bigT(g,'BASE AÉREA DE TALAVERA LA REAL',900,lin(t,T(10),T(10)+.4)*km,84);g.save();g.globalAlpha=km*lin(t,T(15),T(15)+.3);g.font='700 50px Osw';g.fillStyle=RED;g.textAlign='center';g.fillText('BADAJOZ',W/2,990);g.restore()}
  vign(g,.55)}},
// 1 1:30 de la madrugada
{a:T(16),tr:'Z',draw(g,t,lt){const v=view(I.ronda,lerp(1.05,1.15,lin(lt,0,8)),.5,.55);drawView(g,I.ronda,v);shade(g,.2);
  bigT(g,'01:30',H/2-40,lin(t,T(16),T(16)+.3)*(1-lin(t,T(24)-.4,T(24)-.1)),150);
  const kj=lin(t,T(35),T(38)+.8);if(kj>0&&kj<1){const w=560,h=I.jet.height*w/I.jet.width;g.save();g.translate(lerp(-400,W+400,kj),lerp(300,160,kj));g.scale(-1,1);g.rotate(.08);g.drawImage(I.jet,-w/2,-h/2,w,h);g.restore()}
  label(g,'Escuela de pilotos de caza',70,980,lin(t,T(35),T(35)+.4),38);vign(g,.55)}},
// 2 vigilado, armado
{a:T(39),tr:'U',draw(g,t,lt){g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);for(let i=0;i<3;i++){const k=eo(lin(t,T(39)+i*.15,T(39)+i*.15+.4));muneco(g,640+i*320,650+(1-k)*300,1.1,{cap:true,expr:'neutral',a:k})}
  stamp(g,'VIGILADO',620,250,-.08,lin(t,T(41),T(41)+.3),56);stamp(g,'ARMADOS',1300,250,.07,lin(t,T(44),T(44)+.3),56);
  bubble(g,'Aquí no pasa nada',960,480,lin(t,T(49),T(49)+.3),40);vign(g,.5)}},
// 3 dos soldados de guardia
{a:T(56),tr:'L',draw(g,t,lt){const v=view(I.ronda,1.08+.03*lin(lt,0,12),.5,.6);drawView(g,I.ronda,v);shade(g,.15);const ts=step(t,10);
  const px=lerp(.40,.47,lin(ts,T(63),T(81)));const [x1,y1]=v.P(px,.95),[x2,y2]=v.P(px+.08,.93);const k=lin(t,T(63),T(63)+.3);
  pic(g,'sol0',x1,y1,v.S(330),k);pic(g,'sol0',x2,y2,v.S(310),k);
  callout(g,x1-200,y1-v.S(420),x1,y1-v.S(330),lin(t,T(67),T(67)+.4));label(g,'José María Trejo',x1-470,y1-v.S(420)-20,lin(t,T(67)+.1,T(67)+.5),34);
  callout(g,x2+220,y2-v.S(430),x2,y2-v.S(310),lin(t,T(71),T(71)+.4));label(g,'Juan Carrizosa',x2+230,y2-v.S(430)-20,lin(t,T(71)+.1,T(71)+.5),34);
  label(g,'Ronda por el perímetro',70,90,lin(t,T(75),T(75)+.4),34);serif(g,'silencio',W/2,200,90,lin(t,T(81),T(81)+.4));vign(g,.6)}},
// 4 interferencia de radio
{a:T(82),tr:'Z',draw(g,t,lt){g.fillStyle='#070404';g.fillRect(0,0,W,H);const ts=step(t,12);
  obj(g,I.radio,W/2,560+(rnd(Math.floor(ts*12))-.5)*6,760,0,lin(t,T(88),T(88)+.3));
  g.save();g.strokeStyle='rgba(255,60,60,.8)';g.lineWidth=3;g.beginPath();for(let x=0;x<W;x+=8){const y=170+(rnd(x*.13+Math.floor(t*20))-.5)*120*lin(t,T(92),T(92)+.5);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.restore();
  label(g,'Estática',W/2,320,lin(t,T(99),T(99)+.3),40,'center');redX(g,W/2,560,360,lin(t,T(104),T(104)+.4));serif(g,'sale del aire',W/2,950,96,lin(t,T(106),T(106)+.4));vign(g,.5)}},
// 5 pitido
{a:T(109),tr:'U',draw(g,t,lt){g.fillStyle='#050505';g.fillRect(0,0,W,H);const f=lerp(.01,.12,eio(lin(t,T(112),T(118)+.3)));const amp=lerp(200,90,lin(t,T(112),T(118)));
  g.save();g.strokeStyle='#ff2a2a';g.lineWidth=5;g.shadowColor='rgba(255,0,0,.9)';g.shadowBlur=18;g.beginPath();for(let x=0;x<=W;x+=4){const y=H/2+Math.sin(x*f+t*20)*amp*(t<T(125)?1:1-lin(t,T(125),T(126)))+(rnd(x+Math.floor(t*25))-.5)*40*(1-lin(t,T(112),T(118)));x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.restore();
  bigT(g,'PIIIII…',200,lin(t,T(118),T(118)+.3)*(1-lin(t,T(125),T(125)+.3)),90,RED);
  const km=lin(t,T(121),T(121)+.3);if(km>0){g.save();g.globalAlpha=km;g.font='800 110px Slab';g.textAlign='center';g.fillStyle='#fff';g.fillText(String(Math.round(5*eo(lin(t,T(121),T(124))))).padStart(2,'0')+' MIN',W/2,900);g.restore()}
  serif(g,'silencio',W/2,H/2,110,lin(t,T(126),T(126)+.3));vign(g,.5)}},
// 6 luz en el cielo, se miran
{a:T(129),tr:'Z',draw(g,t,lt){const v=view(I.ronda,1.12,.45,.4);drawView(g,I.ronda,v);shade(g,.2);
  const [ox,oy]=v.P(.42,.18);const ka=eo(lin(t,T(133),T(135)+.3))*(1-lin(t,T(142),T(143)+.2));orb(g,ox,oy,lerp(4,20,ka),ka,t);
  const ks=lin(t,T(144),T(144)+.3);const [sx,sy]=v.P(.5,1.0);pic(g,'sol1',sx-110,sy,v.S(420),ks);pic(g,'sol2',sx+110,sy,v.S(420),ks);
  serif(g,'no dicen nada',W/2,180,80,lin(t,T(148),T(148)+.3));vign(g,.6)}},
// 7 tercer guardia con perro
{a:T(154),tr:'L',draw(g,t,lt){const v=view(I.ronda,1.1,.5,.62);drawView(g,I.ronda,v);shade(g,.15);const ts=step(t,10);
  const [x,y]=v.P(.5,.97);pic(g,'sol0',x-260,y,v.S(330),1);pic(g,'sol0',x-120,y-10,v.S(320),1);
  const k=eo(lin(ts,T(158),T(161)+.3));pic(g,'sol0',lerp(W+200,x+120,k),y,v.S(330),1,true);pic(g,'dog1',lerp(W+400,x+300,eo(lin(ts,T(162),T(164)+.3))),y,v.S(150),1,true);
  label(g,'Tercer guardia',x+40,y-v.S(360),lin(t,T(159),T(159)+.4),34);label(g,'+ perro',x+260,y-v.S(190),lin(t,T(164),T(164)+.4),34);vign(g,.6)}},
// 8 ramas que se rompen
{a:T(165),tr:'Z',draw(g,t,lt){const [sx,sy]=[ (rnd(Math.floor(t*30))-.5)*16*(lin(t,T(169),T(169)+.1)-lin(t,T(172),T(172)+.4)), (rnd(Math.floor(t*30)+.5)-.5)*10*(lin(t,T(169),T(169)+.1)-lin(t,T(172),T(172)+.4))];
  g.save();g.translate(sx,sy);const v=view(I.valla,lerp(1.1,1.35,ei(lin(lt,0,7))),.45,.4);drawView(g,I.valla,v);g.restore();shade(g,.25);
  label(g,'Eucaliptos',70,980,lin(t,T(175),T(175)+.4),38);serif(g,'algo se mueve',W/2,180,96,lin(t,T(180),T(180)+.4));vign(g,.7)}},
// 9 el perro va y vuelve
{a:T(186),tr:'U',draw(g,t,lt){const v=view(I.valla,1.12,.5,.5);drawView(g,I.valla,v);shade(g,.2);const ts=step(t,10);const [gx,gy]=v.P(.5,.98);
  const r1=lin(ts,T(188),T(193)+.5);if(r1>0&&r1<1)pic(g,'dog0',lerp(200,gx+300,r1),gy,v.S(160),1-lin(ts,T(193),T(193)+.5));
  const b1=lin(ts,T(197),T(199)+.5);if(b1>0&&b1<1)pic(g,'dog2',lerp(gx+300,300,b1),gy,v.S(150),cl(b1*4),true);
  const r2=lin(ts,T(202),T(204)+.4);if(r2>0&&r2<1)pic(g,'dog0',lerp(300,gx+250,r2),gy,v.S(160),1-lin(ts,T(204),T(204)+.4));
  const b2=lin(ts,T(206),T(208)+.4);if(b2>0&&b2<1)pic(g,'dog2',lerp(gx+250,350,b2),gy,v.S(150),cl(b2*4),true);
  if(t>T(209)){pic(g,'sol0',gx-160,gy,v.S(330),1);pic(g,'sol0',gx,gy,v.S(320),1);pic(g,'sol0',gx+160,gy,v.S(330),1,true);const a=(t-T(209))*3.2;pic(g,'dog1',gx+Math.cos(a)*300,gy+Math.sin(a)*20,v.S(140),1,Math.sin(a)>0)}
  pic(g,'sol0',260,gy,v.S(330),t<T(209)?1:0);label(g,'Asustado',W/2,160,lin(t,T(200),T(200)+.3)*(1-lin(t,T(209),T(209)+.3)),40,'center');label(g,'Protegiéndolos',W/2,160,lin(t,T(226),T(226)+.3),40,'center');vign(g,.65)}},
// 10 pero esto no es lo más raro
{a:T(228),tr:'Z',draw(g,t,lt){g.fillStyle='#0b0b0d';g.fillRect(0,0,W,H);const P=[[228,'Pero',-420,-120],[229,'esto',-140,40],[230,'no es',200,-160],[233,'lo más',360,120],[234,'raro.',-60,250]];
  for(const[i,w,x,y]of P){const k=wIn(t,i,.25);serif(g,w,W/2+x+lt*10*Math.sign(x),H/2+y,100,k,'#fff',(1-k)*10)}vign(g,.6)}},
// 11 la figura de luz
{a:T(235),tr:'Z',draw(g,t,lt){const v=view(I.valla,lerp(1.05,1.2,ei(lin(lt,0,13))),.55,.45);drawView(g,I.valla,v);shade(g,.25);const [fx,fy]=v.P(.56,.80);const FH=v.S(430);
  lightFig(g,fx,fy,FH,t,lin(t,T(237),T(239)));
  const kr=lin(t,T(247),T(247)+.5);if(kr>0){g.save();g.globalAlpha=kr;g.strokeStyle='#fff';g.setLineDash([12,10]);g.lineWidth=3;g.beginPath();g.moveTo(fx+FH*.3,fy);g.lineTo(fx+FH*.3,lerp(fy,fy-FH,eo(kr)));g.stroke();g.setLineDash([]);g.restore();label(g,'≈ 3 m',fx+FH*.3+30,fy-FH/2,kr,40)}
  callout(g,fx-FH*.7,fy-FH*.55,fx-FH*.08,fy-FH*.55,lin(t,T(263),T(263)+.4),'#bfffd2');label(g,'Puntos de luz',fx-FH*.7-260,fy-FH*.55-40,lin(t,T(263)+.1,T(263)+.5),34);
  callout(g,fx-FH*.6,fy-FH*1.05,fx-FH*.03,fy-FH*.93,lin(t,T(273),T(273)+.4),'#bfffd2');label(g,'Cabeza pequeña · casco',fx-FH*.6-380,fy-FH*1.05-40,lin(t,T(273)+.1,T(273)+.5),34);
  callout(g,fx-FH*.6,fy-FH*.15,fx-FH*.16,fy-FH*.32,lin(t,T(283),T(283)+.4),'#bfffd2');label(g,'Brazos larguísimos',fx-FH*.6-300,fy-FH*.15-40,lin(t,T(283)+.1,T(283)+.5),34);
  stamp(g,'SEGÚN SU DECLARACIÓN',W/2,130,-.03,lin(t,T(240),T(240)+.3),46);vign(g,.65)}},
// 12 analogía contraluz
{a:T(285),tr:'L',draw(g,t,lt){g.fillStyle='#070707';g.fillRect(0,0,W,H);const lampOff=lin(t,T(292),T(292)+.4);
  const lx=W/2+260,ly=380;if(lampOff<1){g.save();g.globalAlpha=1-lampOff;const gr=g.createRadialGradient(lx,ly,0,lx,ly,520);gr.addColorStop(0,'rgba(255,240,200,.95)');gr.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
  g.save();g.shadowColor='rgba(180,255,200,.9)';g.shadowBlur=40;muneco(g,W/2,520,1.6,{col:'#0b0b0b',expr:'neutral'});g.restore();
  redX(g,lx,ly,200,lin(t,T(293),T(293)+.4));serif(g,'sin luz detrás',W/2,920,86,lin(t,T(296),T(296)+.4));vign(g,.5)}},
// 13 se desmaya, disparos, desaparece
{a:T(299),tr:'Z',draw(g,t,lt){const v=view(I.valla,1.1,.5,.55);drawView(g,I.valla,v);shade(g,.3);const [gx,gy]=v.P(.5,.98);const [fx,fy]=v.P(.62,.80);
  lightFig(g,fx,fy,v.S(330),t,1-lin(t,T(316),T(317)+.4));
  pic(g,'sol4',300,gy,v.S(110),lin(t,T(300),T(300)+.3));
  const kf=lin(t,T(302),T(302)+.3);pic(g,'sol3',560,gy,v.S(330),kf);pic(g,'sol3',820,gy-6,v.S(320),kf);
  const firing=t>T(304)&&t<T(316);if(firing&&Math.floor(t*14)%2===0){[[560,820]].flat().forEach(x=>{g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x+v.S(220),gy-v.S(250),0,x+v.S(220),gy-v.S(250),90);gr.addColorStop(0,'rgba(255,230,160,1)');gr.addColorStop(1,'rgba(255,120,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()})}
  label(g,'Decenas de disparos',W/2,140,lin(t,T(309),T(309)+.4),40,'center');serif(g,'desaparece',fx,fy-v.S(380),90,lin(t,T(317),T(317)+.3));vign(g,.65)}},
// 14 a la mañana siguiente: nada
{a:T(318),tr:'U',draw(g,t,lt){const v=view(I.manana,lerp(1.05,1.15,lin(lt,0,17)),.45,.5);drawView(g,I.manana,v);shade(g,.2);
  label(g,'A la mañana siguiente',70,90,lin(t,T(318),T(318)+.4),36);stamp(g,'SEGÚN ALGUNAS VERSIONES',W/2,240,-.04,lin(t,T(339),T(339)+.3),46);
  rowsX(g,[['Ni huellas',T(345),T(346)+.2],['Ni ramas rotas',T(347),T(349)],['Ni rastro',T(350),T(351)+.2]],640,520,t,60);vign(g,.55)}},
// 15 Ejército del Aire
{a:T(357),tr:'L',draw(g,t,lt){desktop(g,t);const w=win(g,360,150,1200,780,'761112_TALAVERA_LA_REAL.pdf',lin(t,T(357),T(357)+.35));
  if(w){g.fillStyle='#efe6d2';g.fillRect(40,80,1120,660);g.fillStyle='#2a2420';g.font='34px SE';g.textAlign='left';g.textBaseline='middle';g.fillText('EJÉRCITO DEL AIRE · INFORME',80,130);g.fillRect(80,155,520,3);
   g.font='36px SE';g.fillText('¿Se lo inventaron?',110,260);g.fillStyle=RED;if(t>T(374))g.fillText('NO',600,260);g.fillStyle='#2a2420';g.fillText('Disparos:',110,370);g.fillStyle=RED;if(t>T(379))g.fillText('CONFIRMADOS',360,370);
   g.fillStyle='#2a2420';g.fillText('Explicación:',110,480);if(t>T(387))g.fillText('—',420,480);w.done()}
  stamp(g,'SIN EXPLICACIÓN',1370,820,-.1,lin(t,T(388),T(388)+.3),60);scan(g,.07);vign(g,.5)}},
// 16 alucinación
{a:T(392),tr:'Z',draw(g,t,lt){g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);for(let i=0;i<3;i++){const sh=(rnd(Math.floor(t*12)+i)-.5)*8*lin(t,T(408),T(409));muneco(g,640+i*320+sh,650,1.1,{cap:true,expr:'shock'})}
  bubble(g,'¿Alucinación?',960,420,lin(t,T(402),T(402)+.3),46);label(g,'Pánico contagioso',W/2,960,lin(t,T(412),T(412)+.4),40,'center');
  stamp(g,'POSIBLE',1480,260,.08,lin(t,T(419),T(419)+.3),56);vign(g,.5)}},
// 17 preguntas sin respuesta
{a:T(420),tr:'U',draw(g,t,lt){desktop(g,t);const w=win(g,360,160,1200,760,'NOTAS_DEL_INVESTIGADOR.txt',lin(t,T(420),T(420)+.35));
  if(w){g.font='44px SE';g.fillStyle='#e8d8d0';g.textAlign='left';g.textBaseline='middle';
   if(t>T(428)){g.fillText(tw('> ¿Qué era el pitido?',t,T(428)),60,150);obj(g,I.radio,980,170,200,0,lin(t,T(428),T(428)+.3),0)}
   if(t>T(436)){g.fillText(tw('> ¿Y la luz en el cielo?',t,T(436)),60,330);orb(g,980,330,9,1,t)}
   if(t>T(442)){g.fillText(tw('> ¿Qué vio el perro?',t,T(442)),60,510);pic(g,'dog1',980,580,140,lin(t,T(444),T(444)+.3))}w.done()}
  scan(g,.07);vign(g,.5)}},
// 18 a día de hoy
{a:T(450),tr:'Z',draw(g,t,lt){const v=view(I.valla,lerp(1.0,1.1,lin(lt,0,6)),.55,.5);drawView(g,I.valla,v);shade(g,.35);serif(g,'Nadie lo sabe',W/2,H/2,110,lin(t,T(454),T(454)+.4));vign(g,.7)}},
// 19 puente a Canarias
{a:T(457),tr:'L',draw(g,t,lt){spainMap(g,t,lt);pin(g,M1.TA[0],M1.TA[1],1);label(g,'Talavera · 3 soldados y un perro',M1.TA[0]-280,M1.TA[1]+70,lin(t,T(463),T(463)+.4),32);
  thread(g,[M1.TA,M1.GC],lin(t,T(468),T(470)+.6));pin(g,M1.GC[0],M1.GC[1],lin(t,T(470),T(470)+.3));
  const kc=lin(t,T(483),T(485)+.3);if(kc>0)bigT(g,'CIENTOS DE TESTIGOS',200,kc,90);
  const ke=lin(t,T(500),T(510));if(ke>0){g.save();g.globalAlpha=ke;g.fillStyle='#000';g.fillRect(0,0,W,H);g.restore();glow(g,'esfera',W/2,H/2,lerp(300,700,ke),ke*.9)}
  const fo=lin(t,T(510)+.5,T(510)+1.0);if(fo>0){g.fillStyle=`rgba(0,0,0,${fo})`;g.fillRect(0,0,W,H)}vign(g,.5)}},
];

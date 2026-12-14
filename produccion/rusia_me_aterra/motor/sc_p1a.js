// EXPEDIENTE 1/5 · PETROZAVODSK (parte A) · 137,52 s
function stadium(g,t,k,split){// foco de estadio que se deshilacha en hilos de luz
 const x=W/2,y=170;g.save();g.globalCompositeOperation='lighter';
 if(k>0){const gr=g.createRadialGradient(x,y,0,x,y,170);gr.addColorStop(0,`rgba(235,250,255,${k})`);gr.addColorStop(1,'rgba(160,210,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,170,0,7);g.fill();
  const cone=k*(1-split);if(cone>0){const cg=g.createLinearGradient(0,y,0,H);cg.addColorStop(0,`rgba(200,230,255,${.55*cone})`);cg.addColorStop(1,'rgba(200,230,255,0)');g.fillStyle=cg;g.beginPath();g.moveTo(x-60,y);g.lineTo(x+60,y);g.lineTo(x+620,H);g.lineTo(x-620,H);g.closePath();g.fill()}
  if(split>0){for(let i=0;i<120;i++){const u=rnd(i*2.3),dx=(u-.5)*1300*eo(split);g.strokeStyle=`rgba(200,235,255,${.5*split*(.4+.6*rnd(i*5.1))})`;g.lineWidth=1.5+rnd(i)*2;g.beginPath();g.moveTo(x+(u-.5)*100,y+40);g.quadraticCurveTo(x+dx*.4,y+300,x+dx+Math.sin(t*2+i)*8,H);g.stroke()}}}
 g.restore()}
const SC=[
// 0 expediente 1/5, fecha y mapa
{a:0,tr:null,draw(g,t,lt){bg(g,'P1',1.15,1.05,.5,.5,lt,4,lerp(12,0,eo(lin(lt,0,.6))));shade(g,.35);
  stamp(g,'EXPEDIENTE 1/5',1560,150,.06,lin(t,0,.3),50);bigDate(g,'20 Septiembre','1977',lin(t,0,.35),lin(t,T(9)-.35,T(9)));
  const km=lin(t,T(9)-.25,T(9)+.15);if(km>0){const c=camLerp(cam(760,780,2.2,MW),CAM_NW,lin(t,T(9),T(13)));g.save();g.globalAlpha=km;ruMap(g,c,{fi:lin(t,T(29),T(29)+.4)});g.restore();
   const [px,py]=mpin(g,c,lin(t,T(10),T(10)+.3),'petro');pulse(g,px,py,t,km);
   cyr(g,'ПЕТРОЗАВОДСК','PETROZAVODSK',W/2,170,km*lin(t,T(9),T(9)+.3),lin(t,T(10),T(11)+.3),96);
   cap(g,'Karelia · URSS','Lago Onega',px+40,py+40,lin(t,T(20),T(20)+.4),38);
   const [fx,fy]=c.P(662,792);label(g,'FINLANDIA',fx,fy,lin(t,T(31),T(31)+.4),40,'center')}
  vign(g,.55)}},
// 1 las 4 de la madrugada
{a:T(32),tr:'Z',draw(g,t,lt){bg(g,'P1',1.05,1.2,.45,.55,lt,14);shade(g,.2);
  bigT(g,'04:00',H/2-40,lin(t,T(35),T(35)+.3)*(1-lin(t,T(42),T(42)+.3)),170);serif(g,'pero no toda',W/2,H/2,100,lin(t,T(43),T(43)+.4)*(1-lin(t,T(46)-.3,T(46))));vign(g,.6)}},
// 2 quién sigue despierto
{a:T(46),tr:'L',draw(g,t,lt){g.fillStyle='#0b0d10';g.fillRect(0,0,W,H);const gl=g.createRadialGradient(W/2,H,100,W/2,H,1100);gl.addColorStop(0,'rgba(60,90,120,.35)');gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
  const F=[['G12a_estibador',T(50),'Estibadores',330],['G12c_policia',T(55),'Policías',760],['G12d_investigador',T(75),'Periodista de TASS',1590]];
  F.forEach(([n,t0,tx,x],i)=>{const k=eo(lin(t,t0,t0+.4));figure(g,n,x,1080+(1-k)*200,640,k,i%2==1);label(g,tx,x,300,lin(t,t0,t0+.4),38,'center')});
  const ka=eo(lin(t,T(58),T(60)+.3));if(ka>0){g.save();g.globalAlpha=ka;g.translate(1180,760);g.fillStyle='#e8e8e8';g.beginPath();g.roundRect(-150,-110,300,160,18);g.fill();g.fillStyle=RED;g.fillRect(-20,-80,40,100);g.fillRect(-50,-50,100,40);g.fillStyle='#111';g.beginPath();g.arc(-90,55,34,0,7);g.arc(90,55,34,0,7);g.fill();g.restore();label(g,'Ambulancia',1180,300,ka,38,'center')}
  ficha(g,'Nikolái Mílov','Periodista\nAgencia TASS',1240,560,lin(t,T(81),T(81)+.4)*(1-lin(t,T(83)-.2,T(83))),{head:'TESTIGO'});vign(g,.5)}},
// 3 una estrella enorme que crece
{a:T(83),tr:'Z',draw(g,t,lt){const v=bg(g,'P1',1.12,1.04,.5,.35,lt,22);shade(g,.25);const [sx,sy]=v.P(.5,.16);
  const ks=lin(t,T(93),T(94)+.4);const kg=eo(lin(t,T(111),T(116)+.5));glow(g,'G1',sx,sy+kg*120,lerp(60,1100,kg)*(.9+.1*Math.sin(t*9)),ks);
  if(ks>0&&kg<.3){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(sx,sy,0,sx,sy,90);gr.addColorStop(0,`rgba(255,255,255,${ks})`);gr.addColorStop(1,'rgba(180,220,255,0)');g.fillStyle=gr;g.beginPath();g.arc(sx,sy,90,0,7);g.fill();g.restore()}
  stamp(g,'SEGÚN EL RELATO DE MÍLOV',560,960,-.03,lin(t,T(83),T(83)+.3),42);label(g,'No se queda quieta',W/2,980,lin(t,T(106),T(106)+.4)*(1-lin(t,T(111),T(111)+.3)),40,'center');vign(g,.6)}},
// 4 lloviendo luz
{a:T(117),tr:'Z',draw(g,t,lt){bg(g,'P2',1.04,1.22,.5,.45,lt,14);shade(g,.05);
  serif(g,'como si lloviera luz',W/2,950,90,lin(t,T(131),T(131)+.4));vign(g,.55)}},
// 5 una medusa
{a:T(136),tr:'U',draw(g,t,lt){bg(g,'P3',1.15,1.04,.5,.4,lt,10);shade(g,.1);
  bigT(g,'MEDUSA',190,lin(t,T(153),T(153)+.3),150);label(g,'La palabra de todos los informes',W/2,310,lin(t,T(147),T(147)+.4),36,'center');vign(g,.55)}},
// 6 analogía del foco de estadio
{a:T(160),tr:'L',draw(g,t,lt){g.fillStyle='#04060a';g.fillRect(0,0,W,H);stadium(g,t,lin(t,T(170),T(172)+.3),lin(t,T(182),T(186)));
  label(g,'Un foco de estadio',W/2,560,lin(t,T(172),T(172)+.4)*(1-lin(t,T(181),T(181)+.3)),42,'center');serif(g,'cientos de hilos de luz',W/2,980,88,lin(t,T(184),T(184)+.4));vign(g,.45)}},
// 7 semicírculo hacia el lago, 10-12 min
{a:T(189),tr:'Z',draw(g,t,lt){const tr=lin(t,T(198),T(201));if(tr<1){g.save();g.globalAlpha=1-tr;bg(g,'P2',1.15,1.25,.5,.4,lt,8);g.restore()}if(tr>0){g.save();g.globalAlpha=tr;bg(g,'P5',1.05,1.18,.5,.45,lt,30);g.restore()}shade(g,.15);
  label(g,'Varios minutos',W/2,120,lin(t,T(195),T(195)+.4)*(1-lin(t,T(198),T(198)+.3)),40,'center');
  cap(g,'Después','Semicírculo brillante',120,140,lin(t,T(203),T(203)+.4),46);cap(g,'','Hacia el lago',120,250,lin(t,T(207),T(207)+.4),46);
  const kn=lin(t,T(222),T(226));if(kn>0){g.save();g.globalAlpha=cl(kn*3);g.font='800 150px Slab';g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=30;g.fillStyle='#fff';g.fillText('10-12 MIN',W/2,H/2+60);g.restore();stamp(g,'SEGÚN LAS CRÓNICAS',W/2,H/2+200,-.03,lin(t,T(219),T(219)+.3),40)}vign(g,.6)}},
// 8 no lo ve una persona sola
{a:T(227),tr:'U',draw(g,t,lt){g.fillStyle='#0a0a0c';g.fillRect(0,0,W,H);
  const one=1-lin(t,T(251),T(251)+.3);if(one>0){muneco(g,W/2,560,1.4,{a:one,expr:'neutral'});redX(g,W/2,600,420,lin(t,T(242),T(242)+.4));label(g,'Una persona sola',W/2,900,lin(t,T(245),T(245)+.4)*one,40,'center')}
  const L=[[253,'Estibadores'],[254,'Marineros'],[258,'Ambulancia'],[259,'Militares'],[262,'Aeropuerto'],[264,'Astrónomos']];
  L.forEach(([i,tx],j)=>{const k=eo(lin(t,T(i),T(i)+.35));if(k<=0)return;const x=260+j*280,y=560;muneco(g,x,y+(1-k)*200,.9,{a:k,expr:'shock',cap:tx==='Militares'});label(g,tx,x,y+250,k,32,'center')});
  vign(g,.5)}},
// 9 avisos desde Finlandia
{a:T(266),tr:'L',draw(g,t,lt){const c=camLerp(CAM_NW,CAM_FI,lin(lt,0,6));ruMap(g,c,{fi:1});const [px,py]=mpin(g,c,1,'petro');pulse(g,px,py,t);
  const [hx,hy]=c.P(...MW.helsinki),[tx,ty]=c.P(...MW.turku);
  thread(g,[[px,py],[hx,hy]],lin(t,T(281),T(284)));pinC(g,hx,hy,lin(t,T(285),T(285)+.3),'#6fa8ff');label(g,'Helsinki · bola luminosa',hx-40,hy+60,lin(t,T(287),T(287)+.4),34,'right');
  thread(g,[[hx,hy],[tx,ty]],lin(t,T(290),T(292)));pinC(g,tx,ty,lin(t,T(292),T(292)+.3),'#6fa8ff');
  const kr=lin(t,T(299),T(301)+.5);if(kr>0){g.save();g.globalAlpha=kr;g.translate(tx-160,ty-150);g.rotate(t*3);g.strokeStyle='#fff';g.lineWidth=18;g.beginPath();g.ellipse(0,0,60,22,0,0,7);g.stroke();g.strokeStyle=RED;g.setLineDash([24,24]);g.stroke();g.restore()}
  label(g,'Turku · objeto que giraba',tx-40,ty-70,lin(t,T(301),T(301)+.4),34,'right');stamp(g,'SEGÚN LA PRENSA',1500,180,.06,lin(t,T(274),T(274)+.3),44);vign(g,.5)}},
// 10 pero esto no es lo más raro
{a:T(306),tr:'Z',draw(g,t,lt){g.fillStyle='#0b0b0d';g.fillRect(0,0,W,H);const o=1-lin(t,T(313)-.3,T(313));
  if(o>0){g.save();g.globalAlpha=o;words(g,[[306,'Pero',-420,-120],[307,'esto',-140,40],[308,'no es',200,-160],[310,'lo más',360,120],[312,'raro.',-60,250]],t);g.restore()}
  serif(g,'¿quién lo cuenta?',W/2,H/2,120,lin(t,T(317),T(317)+.4));vign(g,.6)}},
// 11 la prensa publica lo que el Estado permite
{a:T(320),tr:'L',draw(g,t,lt){g.fillStyle='#120c0a';g.fillRect(0,0,W,H);
  for(let i=0;i<4;i++){const k=eo(lin(t,T(328)+i*.12,T(328)+i*.12+.4));g.save();g.globalAlpha=k;g.translate(W/2-420+i*270,H/2+40+(1-k)*80);g.rotate((i-1.5)*.05);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=30;g.fillStyle='#e8e0cc';g.fillRect(-170,-240,340,480);g.shadowColor='transparent';
   g.fillStyle='#222';g.font='800 44px Slab';g.textAlign='center';g.fillText(['ПРАВДА','ИЗВЕСТИЯ','ТРУД','ТАСС'][i],0,-170);g.fillRect(-150,-140,300,4);for(let r=0;r<12;r++)g.fillRect(-150,-110+r*28,rnd(i*20+r)*120+170,8);g.restore()}
  stamp(g,'PERMITIDO',W/2,H/2+40,-.08,lin(t,T(335),T(335)+.3),90);vign(g,.5)}},
// 12 el teletipo real de TASS
{a:T(336),tr:'Z',draw(g,t,lt){const im=I['fbis_petrozavodsk-1'];g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);
  docZoom(g,im,.06,lerp(.595,.6,lin(lt,0,12)),.88,1);shade(g,.05);
  const k1=lin(t,T(342),T(345));if(k1>0){g.fillStyle='rgba(255,220,0,.33)';g.fillRect(170,92,960*eo(k1),50)}
  const k2=lin(t,T(350),T(355));if(k2>0){g.save();g.strokeStyle=RED;g.lineWidth=6;g.beginPath();g.rect(80,600,1700*eo(k2),100);g.stroke();g.restore()}
  teletypeBar(g,'TASS · 22 SEP 1977 · PETROZAVODSK',t,T(336),1);label(g,'Agencia oficial',W/2,1000,lin(t,T(339),T(339)+.4),40,'center');scan(g,.05);vign(g,.45)}},
// 13 la historia crece sola
{a:T(356),tr:'U',draw(g,t,lt){g.fillStyle='#100b09';g.fillRect(0,0,W,H);const N=Math.floor(lin(t,T(358),T(373))*14);
  for(let i=0;i<N+1;i++){const x=240+rnd(i*3.1)*1440,y=200+rnd(i*7.3)*680,k=eo(lin(t,T(358)+i*.9,T(358)+i*.9+.3));if(k<=0)continue;g.save();g.globalAlpha=k;g.translate(x,y);g.rotate((rnd(i)-.5)*.4);g.scale(lerp(1.4,1,k),lerp(1.4,1,k));g.fillStyle='#e8e0cc';g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=20;g.fillRect(-150,-100,300,200);g.shadowColor='transparent';g.fillStyle='#222';g.fillRect(-130,-80,200,14);for(let r=0;r<6;r++)g.fillRect(-130,-50+r*20,240,6);g.restore()}
  serif(g,'la historia crece sola',W/2,H/2,110,lin(t,T(371),T(371)+.4));vign(g,.55)}},
// 14 ventanas agujereadas, ambulancia que no responde
{a:T(374),tr:'Z',draw(g,t,lt){const v=bg(g,'P4',1.04,1.18,.4,.55,lt,14);shade(g,.15);
  cap(g,'Según un periódico','Ventanas y aceras agujereadas',110,140,lin(t,T(385),T(385)+.4),46);
  const [ax,ay]=v.P(.24,.62);callout(g,ax+360,ay-260,ax+40,ay-40,lin(t,T(395),T(395)+.4));label(g,'La ambulancia deja de responder',ax+370,ay-300,lin(t,T(396),T(396)+.4),36);
  stamp(g,'SEGÚN LA PRENSA',1500,900,-.05,lin(t,T(399),T(399)+.3),56);vign(g,.6)}},
];

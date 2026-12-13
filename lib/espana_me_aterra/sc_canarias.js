const SC=[
// 0 fecha + 3/3
{a:0,tr:null,draw(g,t,lt){const v=view(I.corbeta,lerp(1.15,1.05,eo(lin(lt,0,5))),.4,.6);drawView(g,I.corbeta,v,lerp(12,0,eo(lin(lt,0,.6))));shade(g,.3);
  stamp(g,'EXPEDIENTE 3/3',1560,150,.06,lin(t,0,.3),50);bigDate(g,'22 Junio','1976',lin(t,0,.35),lin(t,T(9)-.3,T(9)));bigT(g,'21:27',H/2,lin(t,T(9),T(9)+.3),150);vign(g,.55)}},
// 1 corbeta + luz que sube + haz + halo
{a:T(15),tr:'L',draw(g,t,lt){const v=view(I.corbeta,lerp(1.05,1.12,lin(lt,0,15)),.45,.55);drawView(g,I.corbeta,v);shade(g,.12);
  label(g,'Corbeta Atrevida · Armada',70,980,lin(t,T(16),T(16)+.4),36);label(g,'Fuerteventura',v.P(.75,.62)[0],v.P(.75,.62)[1]+60,lin(t,T(31),T(31)+.4),32);
  const [sx,sy]=v.P(.58,.68),[hx,hy]=v.P(.58,.30);const up=eio(lin(t,T(42),T(48)));const lx=sx,ly=lerp(sy,hy,up);
  const ko=lin(t,T(41),T(42));const hk=eo(lin(t,T(69),T(72)+.8));
  glow(g,'halo',hx,hy,lerp(80,1300,hk),hk*.85);
  if(t>T(55)&&t<T(69)+.5){g.save();g.globalCompositeOperation='lighter';g.translate(hx,hy);g.rotate((t-T(55))*1.6);const gr=g.createLinearGradient(0,0,700,0);gr.addColorStop(0,'rgba(255,240,200,.55)');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.globalAlpha=cl(lin(t,T(55),T(56)))*(1-lin(t,T(69),T(69)+.5));g.beginPath();g.moveTo(0,0);g.lineTo(700,-40);g.lineTo(700,40);g.fill();g.restore()}
  if(ko>0)orb(g,lx,ly,10,ko*(1-hk*.5),t);
  label(g,'Amarillo y azulado',hx+300,hy+330,lin(t,T(73),T(73)+.4),34);
  const km=lin(t,T(81),T(81)+.3);if(km>0){g.save();g.globalAlpha=km;g.font='800 100px Slab';g.textAlign='center';g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=20;g.fillText(String(Math.round(40*eo(lin(t,T(81),T(84))))).padStart(2,'0')+' MIN',W/2,150);g.restore()}
  vign(g,.55)}},
// 2 radar
{a:T(85),tr:'Z',draw(g,t,lt){g.fillStyle='#020604';g.fillRect(0,0,W,H);const cx=W/2,cy=H/2-20,r=400;g.save();g.strokeStyle='rgba(60,255,120,.45)';g.lineWidth=2;for(let i=1;i<=4;i++){g.beginPath();g.arc(cx,cy,r*i/4,0,7);g.stroke()}g.beginPath();g.moveTo(cx-r,cy);g.lineTo(cx+r,cy);g.moveTo(cx,cy-r);g.lineTo(cx,cy+r);g.stroke();
  const a=t*3;for(let k=0;k<30;k++){g.strokeStyle=`rgba(80,255,140,${.5*(1-k/30)})`;g.lineWidth=6;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a-k*.03)*r,cy+Math.sin(a-k*.03)*r);g.stroke()}g.restore();
  label(g,'Radar del barco',70,90,lin(t,T(89),T(89)+.4),34);stamp(g,'SIN ECO',W/2,cy+r+90,0,lin(t,T(93),T(93)+.3),64);scan(g,.1);vign(g,.55)}},
// 3 mapa Canarias, avisos
{a:T(103),tr:'U',draw(g,t,lt){canMap(g);const [sx,sy]=M3.SEA;glow(g,'halo',sx,sy-40,lerp(200,420,lin(lt,0,12)),.55);
  const P=[[M3.GA,'Gáldar',T(114)],[M3.AG,'Agaete',T(116)],[M3.LR,'Las Rosas',T(118)],[M3.TF,'Tenerife',T(128)],[M3.LP,'La Palma',T(131)],[M3.LG,'La Gomera',T(134)]];
  P.forEach(([p,n,t0],i)=>{pin(g,p[0],p[1],lin(t,t0-.1,t0+.2));label(g,n,p[0]+(i===1?-150:25),p[1]+(i<3?50+i*42:55),lin(t,t0,t0+.4),30)});
  label(g,'Avisos desde Gran Canaria',70,90,lin(t,T(108),T(108)+.4),36);vign(g,.45)}},
// 4 pueblo + halo + vecinos
{a:T(135),tr:'Z',draw(g,t,lt){const v=view(I.pueblo,lerp(1.05,1.12,lin(lt,0,9)),.55,.55);drawView(g,I.pueblo,v);shade(g,.1);const [hx,hy]=v.P(.72,.28);
  glow(g,'halo',hx,hy,lerp(500,640,lin(lt,0,9)),.8);const gy=H+20;
  [['civ0',260,0],['civ1',470,.15],['civ2',660,.3],['civ3',880,.45],['civ4',1090,.6]].forEach(([n,x,d])=>pic(g,n,x,gy,330,lin(t,T(135)+d,T(135)+d+.3)));
  label(g,'Civiles y militares',1250,980,lin(t,T(138),T(138)+.4),36);serif(g,'una gran burbuja de luz',W/2,140,76,lin(t,T(151),T(151)+.4));vign(g,.55)}},
// 5 analogía balcones
{a:T(161),tr:'L',draw(g,t,lt){g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);g.fillStyle='#1b1b1b';g.fillRect(300,300,1000,700);
  const tgt=[1650,160];for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=420+c*300,y=420+r*300,k=lin(t,T(166)+(r*3+c)*.12,T(166)+(r*3+c)*.12+.3);g.fillStyle=`rgba(255,216,138,${.15+.75*k})`;g.fillRect(x,y,200,200);g.fillStyle='#333';g.fillRect(x-20,y+190,240,16);
   if(k>0){muneco(g,x+100,y+150,.55,{expr:'shock',a:k});const kp=lin(t,T(175),T(175)+.4);if(kp>0){g.save();g.strokeStyle='rgba(255,255,255,.6)';g.setLineDash([10,10]);g.lineWidth=3;g.beginPath();g.moveTo(x+100,y+60);g.lineTo(lerp(x+100,tgt[0],eo(kp)),lerp(y+60,tgt[1],eo(kp)));g.stroke();g.restore()}}}
  if(t>T(175))orb(g,tgt[0],tgt[1],10,lin(t,T(176),T(176)+.3),t);label(g,'Medio país al balcón',W/2,90,lin(t,T(164),T(164)+.4),36,'center');vign(g,.5)}},
// 6 no es lo más raro
{a:T(179),tr:'Z',draw(g,t,lt){g.fillStyle='#0b0b0d';g.fillRect(0,0,W,H);const P=[[179,'Pero',-420,-120],[180,'esto',-140,40],[181,'no es',200,-160],[184,'lo más',360,120],[185,'raro.',-60,250]];
  for(const[i,w,x,y]of P){const k=wIn(t,i,.25);serif(g,w,W/2+x+lt*10*Math.sign(x),H/2+y,100,k,'#fff',(1-k)*10)}vign(g,.6)}},
// 7 taxi + médico
{a:T(186),tr:'U',draw(g,t,lt){const br=lin(t,T(219),T(219)+.1)*(1-lin(t,T(219)+.6,T(219)+1));const [sx,sy]=[(rnd(Math.floor(t*30))-.5)*12*br,(rnd(Math.floor(t*30)+.5)-.5)*8*br];
  g.save();g.translate(sx,sy);const v=view(I.taxi,lerp(1.04,1.12,lin(lt,0,11)),.55,.55);drawView(g,I.taxi,v);g.restore();shade(g,.12);
  label(g,'Carretera a Las Rosas · Gran Canaria',70,90,lin(t,T(194),T(194)+.4),34);
  const w=win(g,120,560,520,380,'TESTIGO_01',lin(t,T(203),T(203)+.35));if(w){g.fillStyle='#efe6d2';g.fillRect(2,46,516,332);pic(g,'civ5',120,370,300,1);g.fillStyle='#2a2420';g.font='30px SE';g.textAlign='left';g.fillText('Francisco',240,140);g.fillText('Padrón León',240,190);g.fillStyle=RED;g.fillText('MÉDICO',240,260);w.done()}
  if(br>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=br;const gr=g.createRadialGradient(1420,775,0,1420,775,260);gr.addColorStop(0,'rgba(255,40,40,.9)');gr.addColorStop(1,'rgba(255,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
  serif(g,'frena',1400,400,100,lin(t,T(219),T(219)+.3));vign(g,.55)}},
// 8 la esfera delante
{a:T(220),tr:'Z',draw(g,t,lt){const v=view(I.taxi,1.12+.05*lin(lt,0,25),.5,.5);drawView(g,I.taxi,v);shade(g,.2);
  const k=eo(lin(t,T(231),T(233)+.6));glow(g,'esfera',v.P(.38,.42)[0],v.P(.38,.42)[1],lerp(100,820,k),k);
  label(g,'Transparente',150,240,lin(t,T(235),T(235)+.4),36);label(g,'Azul eléctrico',150,310,lin(t,T(238),T(238)+.4),36);label(g,'Como de cristal',150,380,lin(t,T(243),T(243)+.4),36);
  stamp(g,'SEGÚN SU DECLARACIÓN',W/2+300,140,-.03,lin(t,T(220),T(220)+.3),46);vign(g,.55)}},
// 9 dentro de la esfera
{a:T(245),tr:'Z',draw(g,t,lt){g.fillStyle='#000';g.fillRect(0,0,W,H);const s=lerp(1.0,1.15,ei(lin(lt,0,22)));const w=1400*s;glow(g,'esfera',W/2,H/2+30,w,1);
  const S=w/1536,cx=W/2,cy=H/2+30,P=(x,y)=>[cx+(x-768)*S,cy+(y-512)*S];
  const pl=P(1100,600),co=P(1030,500),f1=P(680,460),f2=P(840,460);
  callout(g,pl[0]+260,pl[1]+120,pl[0],pl[1],lin(t,T(249),T(249)+.4));label(g,'Plataforma metálica',pl[0]+270,pl[1]+120,lin(t,T(249)+.1,T(249)+.5),34);
  callout(g,co[0]+250,co[1]-150,co[0],co[1],lin(t,T(252),T(252)+.4));label(g,'Consolas',co[0]+260,co[1]-150,lin(t,T(252)+.1,T(252)+.5),34);
  callout(g,f1[0]-300,f1[1]-180,f1[0],f1[1],lin(t,T(258),T(258)+.4));callout(g,f1[0]-300,f1[1]-180,f2[0],f2[1],lin(t,T(258),T(258)+.4));label(g,'Dos figuras · casi 3 m',f1[0]-640,f1[1]-180,lin(t,T(258)+.1,T(258)+.5),34);
  label(g,'Vestidas de rojo',W/2,1000,lin(t,T(264),T(264)+.4),40,'center');vign(g,.4)}},
// 10 testigos
{a:T(267),tr:'L',draw(g,t,lt){desktop(g,t);const w=win(g,360,150,1200,780,'760622_CANARIAS.pdf · TESTIGOS',lin(t,T(267),T(267)+.35));
  if(w){g.fillStyle='#efe6d2';g.fillRect(40,80,1120,660);g.fillStyle='#2a2420';g.font='34px SE';g.textAlign='left';g.textBaseline='middle';g.fillText('RELACIÓN DE TESTIGOS',80,130);g.fillRect(80,155,420,3);
   const L=[['Médico','Esfera + dos figuras',T(267),'civ5'],['Taxista','Lo mismo',T(268),'civ4'],['Mujer de la casa','«No del todo segura»',T(273),'civ1']];
   L.forEach(([r,p,t0,n],i)=>{const y=270+i*150;const k=lin(t,t0,t0+.3);if(k<=0)return;g.globalAlpha=k;g.fillStyle='#2a2420';g.font='36px SE';g.fillText((i+1)+'.  '+r,110,y);g.fillStyle=i===2?RED:'#5a4a40';g.font='30px SE';g.fillText(p,140,y+50);g.globalAlpha=1;pic(g,n,1040,y+70,130,k)});w.done()}
  scan(g,.07);vign(g,.5)}},
// 11 general ordena investigación
{a:T(301),tr:'U',draw(g,t,lt){desktop(g,t);const w=win(g,300,150,1320,780,'ZONA AÉREA DE CANARIAS · ORDEN',lin(t,T(301),T(301)+.35));
  if(w){g.font='38px SE';g.fillStyle='#e8d8d0';g.textAlign='left';g.textBaseline='middle';g.fillText(tw('> Ordena: Gral. Carlos Dolz de Espejo',t,T(313)),60,130);g.fillText(tw('> Abrir investigación',t,T(317)),60,210);
   const k1=lin(t,T(325),T(325)+.3),k2=lin(t,T(330),T(330)+.3);g.font='800 120px Slab';g.fillStyle='#fff';g.textAlign='center';if(k1>0){g.globalAlpha=k1;g.fillText('+'+Math.round(100*eo(lin(t,T(325),T(328)))),380,450);g.font='700 40px Osw';g.fillText('PÁGINAS',380,550)}
   g.font='800 120px Slab';if(k2>0){g.globalAlpha=k2;g.fillStyle=RED;g.fillText(String(Math.round(14*eo(lin(t,T(330),T(331)+.5)))),940,450);g.font='700 40px Osw';g.fillText('TESTIGOS',940,550)}g.globalAlpha=1;w.done()}
  scan(g,.07);vign(g,.5)}},
// 12 descarte
{a:T(332),tr:'Z',draw(g,t,lt){g.fillStyle='#0b0606';g.fillRect(0,0,W,H);label(g,'El juez descarta',W/2,180,lin(t,T(336),T(336)+.4),40,'center');
  rowsX(g,[['¿Un avión?',T(342),T(344)],['¿Un globo meteorológico?',T(345),T(348)],['¿Un meteorito?',T(349),T(351)]],560,420,t,64);vign(g,.5)}},
// 13 conclusión
{a:T(352),tr:'L',draw(g,t,lt){g.fillStyle='#1a1410';g.fillRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.rotate(-.02);const s=lerp(1.0,1.07,ei(lin(lt,0,12)));g.scale(s,s);
  g.fillStyle='#efe6d2';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=50;g.fillRect(-560,-460,1120,920);g.shadowColor='transparent';g.fillStyle='#2a2420';g.textAlign='left';g.textBaseline='middle';
  g.font='34px SE';g.fillText('INFORME DEL JUEZ INSTRUCTOR',-480,-380);g.font='30px SE';g.fillText('Figuras: posible influencia',-480,-260);g.fillText('entre testigos.',-480,-215);
  const hk=lin(t,T(368),T(380)+.3);g.fillStyle='rgba(227,18,27,.3)';g.fillRect(-490,-130,900*eo(hk),110);g.fillStyle='#2a2420';g.fillText('Sin la menor duda',-480,-110);g.fillText('de que son sinceros.',-480,-60);
  g.font='30px SE';g.fillText('CONCLUSIÓN:',-480,60);g.restore();
  stamp(g,'FENÓMENO AÉREO NO IDENTIFICADO',W/2,700,-.04,lin(t,T(386),T(386)+.35),54);label(g,'Recreación',60,1020,1,26);vign(g,.5)}},
// 14 el general lo ve
{a:T(390),tr:'Z',draw(g,t,lt){const v=view(I.avint,lerp(1.05,1.18,ei(lin(lt,0,25))),.55,.45);drawView(g,I.avint,v);shade(g,.1);
  bigDate(g,'19 Noviembre','1976',lin(t,T(398),T(398)+.35),lin(t,T(407)-.3,T(407)),H/2);
  label(g,'Gral. Dolz de Espejo · el que ordenó investigar',70,90,lin(t,T(408),T(408)+.4),34);label(g,'Avión del Ejército del Aire',70,980,lin(t,T(422),T(422)+.4),34);
  const [wx,wy]=v.P(.555,.37);const r=v.S(260);const kh=eo(lin(t,T(437),T(439)+.6));if(kh>0){g.save();g.beginPath();g.arc(wx,wy,r,0,7);g.clip();glow(g,'halo',wx,wy-r*.2,lerp(60,r*1.6,kh),kh);g.restore()}
  vign(g,.55)}},
// 15 se convirtió en testigo
{a:T(446),tr:'Z',draw(g,t,lt){g.fillStyle='#0b0b0d';g.fillRect(0,0,W,H);serif(g,'El hombre que firmaba los expedientes…',W/2,H/2-80,74,lin(t,T(446),T(446)+.4));
  stamp(g,'TESTIGO',W/2,H/2+120,-.05,lin(t,T(455),T(455)+.3),90);vign(g,.6)}},
// 16 misil Poseidon
{a:T(457),tr:'L',draw(g,t,lt){const v=view(I.misil,lerp(1.05,1.2,ei(lin(lt,0,28))),.55,.45);drawView(g,I.misil,v);shade(g,.12);
  label(g,'Aquí toca ser honestos',70,90,lin(t,T(457),T(457)+.4),34);label(g,'Manuel Borraz · V. J. Ballester Olmos',70,980,lin(t,T(465),T(465)+.4),34);
  bigT(g,'MISILES POSEIDON',220,lin(t,T(479),T(479)+.3)*(1-lin(t,T(494),T(494)+.3)),90);
  stamp(g,'COINCIDÍAN CASI AL MINUTO',1350,600,-.06,lin(t,T(490),T(490)+.3)*(1-lin(t,T(494),T(494)+.3)),42);
  const kp=lin(t,T(495),T(495)+.4);if(kp>0){const w=win(g,1060,620,760,300,'REVISTA · MINISTERIO DE DEFENSA',kp);if(w){g.font='800 110px Slab';g.fillStyle='#fff';g.textAlign='center';g.fillText('2001',380,190);w.done()}}vign(g,.55)}},
// 17 explicación: combustible iluminado por el sol
{a:T(508),tr:'U',draw(g,t,lt){sky(g,'#02040a','#14243f');g.fillStyle='#03060c';g.fillRect(0,820,W,260);g.fillStyle='rgba(255,140,60,.25)';g.fillRect(0,812,W,8);
  const k=eio(lin(t,T(509),T(514)));const x0=700,y0=820,x1=980,y1=250;g.save();g.strokeStyle='rgba(255,230,190,.8)';g.lineWidth=6;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(760,500,lerp(x0,x1,k),lerp(y0,y1,k));g.stroke();g.restore();
  const hk=eo(lin(t,T(520),T(524)+.5));glow(g,'halo',x1,y1,lerp(60,700,hk),hk*.9);
  const sk=lin(t,T(516),T(519)+.3);if(sk>0){g.save();g.globalAlpha=sk;g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(1800,880,0,1800,880,500);gr.addColorStop(0,'rgba(255,170,80,.8)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,200,120,.6)';g.setLineDash([14,12]);g.lineWidth=3;g.beginPath();g.moveTo(1800,860);g.lineTo(x1+120,y1+40);g.stroke();g.restore()}
  label(g,'Iluminado por el sol',1330,520,lin(t,T(516),T(516)+.4),34);label(g,'Gran altura',x1+60,y1-300,lin(t,T(513),T(513)+.4),34);
  stamp(g,'EXPLICACIÓN SERIA',W/2,1000,0,lin(t,T(530),T(530)+.3),48);vign(g,.45)}},
// 18 lo que un misil no explica
{a:T(541),tr:'Z',draw(g,t,lt){const v=view(I.taxi,1.15,.5,.5);drawView(g,I.taxi,v);shade(g,.3);glow(g,'esfera',v.P(.38,.42)[0],v.P(.38,.42)[1],760,.95);
  redX(g,1500,200,0,0);label(g,'Esfera de cristal',140,700,lin(t,T(569),T(569)+.4),40);label(g,'Plataforma',140,780,lin(t,T(573),T(573)+.4),40);label(g,'Dos figuras de rojo',140,860,lin(t,T(576),T(576)+.4),40);
  serif(g,'un misil no explica esto',W/2,130,80,lin(t,T(546),T(546)+.4));vign(g,.55)}},
// 19 resumen 3 expedientes
{a:T(581),tr:'L',draw(g,t,lt){spainMap(g,t,lt);const P=[M1.SJ,M1.TA,M1.GC];const L=['San Javier · 1962','Talavera · 1976','Canarias · 1976'];const tt=[T(583),T(591),T(598)];
  thread(g,[M1.SJ,M1.TA,M1.GC],lin(t,T(583),T(600)));P.forEach((p,i)=>{pin(g,p[0],p[1],lin(t,tt[i]-.2,tt[i]+.1));label(g,L[i],p[0]+(i===1?-260:30),p[1]+60,lin(t,tt[i],tt[i]+.4),32)});
  bigT(g,'TRES EXPEDIENTES',180,lin(t,T(581),T(581)+.3),90);vign(g,.5)}},
// 20 dos posturas
{a:T(610),tr:'Z',draw(g,t,lt){g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(W/2-2,200,4,680);
  bigT(g,'',0,0);g.save();g.font='800 64px Slab';g.textAlign='center';g.fillStyle='#fff';g.globalAlpha=lin(t,T(610),T(610)+.3);g.fillText('EXPLICACIÓN',W/2-480,260);g.globalAlpha=lin(t,T(621),T(621)+.3);g.fillStyle=RED;g.fillText('NO IDENTIFICADO',W/2+480,260);g.restore();
  [['el miedo',T(616)],['un misil',T(618)],['un error',T(620)]].forEach(([s,t0],i)=>serif(g,s,W/2-480,420+i*130,70,lin(t,t0,t0+.3)));
  serif(g,'algo que nadie',W/2+480,470,70,lin(t,T(631),T(631)+.3));serif(g,'pudo identificar',W/2+480,580,70,lin(t,T(634),T(634)+.3));vign(g,.5)}},
// 21 tú decides + logo
{a:T(636),tr:'Z',draw(g,t,lt){g.fillStyle='#050505';g.fillRect(0,0,W,H);bigT(g,'Tú decides.',H/2,lin(t,T(636),T(636)+.3)*(1-lin(t,T(638)-.1,T(638)+.3)),140);
  const kl=lin(t,T(639),T(639)+.6);if(kl>0){g.save();g.globalAlpha=kl;g.font='800 90px Slab';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('tirando del hilo',W/2,H/2);const tw_=g.measureText('tirando del hilo').width;g.fillStyle=RED;g.beginPath();g.arc(W/2+tw_/2+22,H/2+22,13,0,7);g.fill();g.restore()}
  const fo=lin(t,T(658),T(658)+.6);if(fo>0){g.fillStyle=`rgba(0,0,0,${fo})`;g.fillRect(0,0,W,H)}vign(g,.5)}},
];

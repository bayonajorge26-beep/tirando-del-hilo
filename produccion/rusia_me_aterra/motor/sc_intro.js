// INTRO · 62,56 s
function polaroid(g,n,x,y,w,rot,k,txt){if(k<=0)return;const im=I[n];const h=w*.62;const s=lerp(1.4,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(x,y);g.rotate(rot);g.scale(s,s);g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=40;g.shadowOffsetY=14;g.fillStyle='#efeae0';g.fillRect(-w/2-16,-h/2-16,w+32,h+90);g.shadowColor='transparent';
 const sc=Math.max(w/im.width,h/im.height);g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();g.drawImage(im,-im.width*sc/2,-im.height*sc/2,im.width*sc,im.height*sc);g.restore();
 g.fillStyle='#222';g.font='30px SE';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,h/2+38);g.fillStyle=RED;g.beginPath();g.arc(0,-h/2-4,10,0,7);g.fill();g.restore()}
const SC=[
// 0 parque de Vorónezh, fecha y topónimo
{a:0,tr:null,draw(g,t,lt){bg(g,'I1',1.18,1.04,.55,.4,lt,8,lerp(14,0,eo(lin(lt,0,.7))));shade(g,.25);
  bigDate(g,'27 Septiembre','1989',lin(t,0,.35),lin(t,T(9)-.3,T(9)));
  cyr(g,'ВОРОНЕЖ','VORÓNEZH',W/2,H/2-30,lin(t,T(12),T(12)+.3),lin(t,T(13),T(13)+.6),120);
  cap(g,'Rusia · 1989','Sur de Rusia',W/2,H/2+70,lin(t,T(15),T(15)+.4),40,'center');
  const ko=1-lin(t,T(18)-.4,T(18)-.1);g.globalAlpha=1;vign(g,.6)}},
// 1 la bola y la figura
{a:T(18),tr:'Z',draw(g,t,lt){const v=bg(g,'I2',1.05,1.35,.5,.55,lt,9);shade(g,.1);
  const [bx,by]=v.P(.475,.6);callout(g,bx-260,by+160,bx-40,by+20,lin(t,T(23),T(23)+.4));label(g,'Bola roja',bx-460,by+190,lin(t,T(23)+.1,T(23)+.5),36);
  stamp(g,'SEGÚN LOS TESTIGOS',560,130,-.04,lin(t,T(20),T(20)+.3),46);
  const [fx,fy]=v.P(.565,.68),[hx,hy]=v.P(.565,.18);const kr=lin(t,T(40),T(40)+.5);if(kr>0){g.save();g.globalAlpha=kr;g.strokeStyle='#fff';g.setLineDash([12,10]);g.lineWidth=3;g.beginPath();g.moveTo(fx+v.S(70),fy);g.lineTo(fx+v.S(70),lerp(fy,hy,eo(kr)));g.stroke();g.setLineDash([]);g.restore();label(g,'≈ 3 m',fx+v.S(70)+24,(fy+hy)/2,kr,40)}
  callout(g,hx+300,hy-20,hx+v.S(8),hy+v.S(18),lin(t,T(48),T(48)+.4),'#ffd5d5');label(g,'Tres ojos',hx+310,hy-60,lin(t,T(48)+.1,T(48)+.5),36);vign(g,.6)}},
// 2 no es una revista de misterio
{a:T(50),tr:'L',draw(g,t,lt){g.fillStyle='#0b0909';g.fillRect(0,0,W,H);const k=lin(t,T(57),T(57)+.4);
  g.save();g.translate(W/2,H/2+20);g.rotate(-.05+lt*.01);g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=50;g.fillStyle='#e5d34a';g.fillRect(-300,-400,600,800);g.shadowColor='transparent';g.fillStyle='#111';g.font='800 92px Slab';g.textAlign='center';g.fillText('MISTERIO',0,-290);
  g.font='700 40px Osw';g.fillText('¡EXTRATERRESTRES',0,-200);g.fillText('ENTRE NOSOTROS!',0,-150);g.drawImage(I.G5,-110,-110,220,330);g.restore();
  redX(g,W/2,H/2,520,k);label(g,'Revista de misterio',W/2,980,lin(t,T(59),T(59)+.4),40,'center');vign(g,.55)}},
// 3 TASS
{a:T(63),tr:'Z',draw(g,t,lt){const v=bg(g,'I3',1.04,1.2,.62,.55,lt,9);shade(g,.3);
  bigT(g,'TASS',H/2-80,lin(t,T(64),T(64)+.3),190,'#fff');cap(g,'ТАСС · 1989','Agencia oficial de la Unión Soviética',W/2,H/2+60,lin(t,T(66),T(66)+.4),46,'center');
  teletypeBar(g,'ТАСС  ВОРОНЕЖ  ...  НЛО  ...',t,T(63),lin(t,T(63),T(63)+.3));vign(g,.6)}},
// 4 diez años en secreto
{a:T(72),tr:'U',draw(g,t,lt){const c=camLerp(cam(960,560,1.12),CAM_RU,lin(lt,0,9));ruMap(g,c);
  const kn=lin(t,T(87),T(88)+.3);if(kn>0){g.save();g.globalAlpha=cl(kn*2);g.font='800 210px Slab';g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=40;g.fillStyle='#fff';g.fillText('+'+Math.round(10*eo(kn))+' AÑOS',W/2,H/2-40);g.restore()}
  label(g,'Investigando en secreto',W/2,H/2+120,lin(t,T(89),T(89)+.4),44,'center');stamp(g,'SECRETO',1500,220,.08,lin(t,T(93),T(93)+.3),66);vign(g,.55)}},
// 5 militares, científicos, 20 organismos
{a:T(94),tr:'L',draw(g,t,lt){bg(g,'P6',1.05,1.18,.45,.6,lt,10);shade(g,.35);
  figure(g,'G12b_soldado',560,1080,620,lin(t,T(95),T(95)+.3));figure(g,'G12d_investigador',1360,1080,600,lin(t,T(96),T(96)+.3),true);
  label(g,'Militares',560,420,lin(t,T(95),T(95)+.3),40,'center');label(g,'Científicos',1360,420,lin(t,T(96),T(96)+.3),40,'center');
  const kn=lin(t,T(98),T(99)+.2);if(kn>0){g.save();g.globalAlpha=cl(kn*2);g.font='800 150px Slab';g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=30;g.fillStyle='#fff';g.fillText(Math.round(20*eo(kn)),W/2,H/2-60);g.font='700 54px Osw';g.fillText('ORGANISMOS A LA VEZ',W/2,H/2+50);g.restore()}vign(g,.55)}},
// 6 La Red
{a:T(104),tr:'Z',draw(g,t,lt){const c=camLerp(cam(800,480,1.5),CAM_RU,lin(lt,0,6));ruMap(g,c,{ra:.8});redNet(g,c,lin(t,T(106),T(116)),t);
  cyr(g,'«СЕТКА»','«LA RED»',W/2,H/2,lin(t,T(117),T(117)+.3),lin(t,T(118),T(119)+.3),150);vign(g,.5)}},
// 7 cinco expedientes
{a:T(120),tr:'U',draw(g,t,lt){desktop(g,t);bigT(g,'5 EXPEDIENTES',150,lin(t,T(122),T(122)+.3),70);
  const P=[['P2',T(126),'Una luz',360,420,-.06],['D3',T(133),'Una montaña',960,400,.04],['Z4',T(140),'Un caza',1560,430,-.03],['M1',T(148),'El espacio',650,780,.05],['I2',T(155),'Un parque',1270,790,-.05]];
  P.forEach(([n,t0,tx,x,y,r],i)=>polaroid(g,n,x+Math.sin(lt*.5+i)*4,y,380,r,lin(t,t0,t0+.4),(i+1)+'/5 · '+tx));scan(g,.06);vign(g,.5)}},
// 8 qué concluyó de verdad
{a:T(160),tr:'Z',draw(g,t,lt){bg(g,'C1',1.02,1.25,.5,.6,lt,22);shade(g,.3);serif(g,'qué concluyó de verdad',W/2,H/2-40,96,lin(t,T(166),T(166)+.4));
  stamp(g,'SECRETO',W/2,H/2+120,-.05,lin(t,T(172),T(172)+.3),56);vign(g,.65)}},
// 9 vamos a tirar del hilo
{a:T(182),tr:'Z',draw(g,t,lt){g.fillStyle='#070505';g.fillRect(0,0,W,H);const k=lin(t,T(182),T(186)+.3);
  g.save();g.strokeStyle='#ff2a2a';g.lineWidth=6;g.shadowColor='rgba(255,0,0,.9)';g.shadowBlur=16;g.beginPath();for(let x=0;x<=W*eo(k);x+=8){const y=H/2+80+Math.sin(x*.01+t*2)*18;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.restore();
  bigT(g,'Vamos a tirar del hilo',H/2-30,lin(t,T(182),T(182)+.4),96);vign(g,.5)}},
];

// EXPEDIENTE 1/5 · LOS KNOWLES (parte B) · 148 s · escenas a mano, ancladas a la voz, con los recortes reales de la prensa de 1988-1989
let _qi=0;const Q=(ph,d=0)=>{const i=FIND(ph,_qi);_qi=i;return TT(i)+d};
const V={};[
 ['aqui','Y aqui empieza'],['familia','de una familia asustada'],['porque','Porque en Mundrabilla'],['camion','hay camioneros'],['cron','segun las cronicas'],['uno','al menos uno'],['retro','por el retrovisor'],['faros','de sus propios faros'],
 ['aviso','no es el unico aviso'],['dias','En los dias siguientes'],['prensa','la prensa australiana'],['atun','barco atunero'],['costa','frente a la costa'],['raro','visto algo raro'],
 ['ceduna','hasta Ceduna'],['sur','Australia del Sur'],['denuncia','lo denuncia'],['policia','la policia no se rie'],['agentes','Segun los agentes'],['abol','abolladuras en el techo'],['rueda','la rueda reventada'],['hollin','un hollin negro'],
 ['portavoz','Un portavoz'],['levant','levantado el coche'],['broma','fuera una broma'],['forense','Un agente forense'],['muestras','tomo muestras'],['treinta','Treinta y seis horas'],['tele','en el telediario'],['mundo','da la vuelta al mundo'],
 ['otro','Ahora toca mirar'],['tiene','que lo tiene'],['anal','se analizaron'],['aus','en Australia'],['eeuu','Estados Unidos'],['arcilla','arcilla'],['sal','sal y'],['segundo','un segundo analisis'],['frenos','polvo de frenos'],['nada','Nada que no pueda'],['desierto','en el desierto'],
 ['tipo','La rueda era'],['180','ciento ochenta'],['rapido','iban mas rapido'],['sola','pudo reventar sola'],['escep','Los escepticos'],['espej','como un espejismo'],['frec','algo frecuente'],['capas','las capas de aire'],['flotar','parezcan flotar'],
 ['voz','la voz grave'],['horas','horas y horas'],['cans','y cansancio'],['miedo','Con el miedo'],['agot','el agotamiento'],['osc','la oscuridad'],['grupo','un grupo pequeno'],['asi','no ha pasado asi'],
 ['pero','Pero hay cosas'],['cerrar','no termina de cerrar'],['cuatro','Cuatro adultos'],['mismo','cuentan lo mismo'],['unapol','Una policia que'],['tomo','no lo tomo a broma'],['testigos','Y testigos'],['mar','en el mar'],['luces','hablaron de luces'],
 ['hoy','A dia de hoy'],['desdicho','nunca se ha desdicho'],['famoso','mas famoso'],['persec','una persecucion'],['veloc','a toda velocidad'],['ocho','Pero ocho anos'],['granja','en una granja'],['quieto','quedarse quieto'],['posarse','Posarse'],['pruebas','dejo pruebas']
].forEach(([k,ph])=>V[k]=Q(ph));
const HITS={big:[V.policia,V.treinta,V.otro,V['180'],V.pero,V.ocho],stamps:[V.cron,V.agentes,V.escep],notes:[]};
const AU2={ceduna:[3292.3,1530],rosedale:[3393.7,1605.6]};
const WC={usa:[939.6,638.3],uk:[1906,472.6],spain:[1883.2,620.8],japan:[3317.3,675.8],brazil:[1408.8,1324.8],germany:[2017.7,488.2],canada:[1142.6,579.8],safrica:[2212.7,1452.9],india:[2721.3,768.9]};
const SC=[
// 0 · algo más que una familia asustada: el área de servicio al amanecer
{a:0,tr:null,draw(g,t,lt){bg(g,'K6',1.02,1.16,.5,.55,lt,6.4);coldGrade(g,.35);shade(g,.25);leak(g,lt,.8);
  kick(g,'Y aquí empieza lo que convierte esto',W/2,820,lin(t,V.aqui,V.aqui+.3),26);rbox(g,'en algo más que una familia asustada',W/2,905,lin(t,V.familia-.6,V.familia-.2),58);vign(g,.55)}},
// 1 · en Mundrabilla hay camioneros: el camión expuesto sobre negro
{a:V.porque-.1,tr:'L',draw(g,t,lt){bgDark(g,t,'32,32,36');spot(g,W/2,600,1000,1);exhibit(g,'G18',W/2,620,1250,t,lin(lt,0,.6));
  title(g,'en Mundrabilla hay camioneros',W/2,150,lin(t,V.camion-.3,V.camion+.1),62);stamp(g,'SEGÚN LAS CRÓNICAS',1480,900,-.05,lin(t,V.cron,V.cron+.3),40);
  kick(g,'al menos uno cuenta que esa noche, en la misma carretera...',W/2,1000,lin(t,V.uno,V.uno+.3),22);vign(g,.5)}},
// 2 · una luz extraña en el retrovisor, encima de sus propios faros
{a:V.uno+1.8,tr:'Z',draw(g,t,lt){const v=bg(g,'K8',1.06,1.3,.5,.45,lt,5);shade(g,.18);const [ex,ey]=v.P(.5,.36);egg(g,ex,ey,v.S(26),lin(lt,.2,.7),t);
  tag(g,ex,ey-v.S(26),ex+430,ey-200,'una luz extraña',lin(t,V.retro,V.retro+.6));rbox(g,'encima de sus propios faros',W/2,930,lin(t,V.faros-.3,V.faros+.1),56);vign(g,.55)}},
// 3 · PRENSA: Port Lincoln Times, 21 ene 1988: los pescadores del atunero
{a:V.aviso-.1,tr:'U',draw(g,t,lt){doc(g,'D2',t,lt,{rot:.01,keys:[[V.aviso,705,270,1.15],[V.prensa,705,270,1.15],[V.atun,420,420,1.75],[V.raro,560,420,1.75]],
  hl:[[V.atun,262,508,496,20],[V.atun+.3,262,508,514,20],[V.costa,538,800,331,20]],src:'PORT LINCOLN TIMES · 21 DE ENERO DE 1988'});
  kick(g,'Y no es el único aviso',W/2,90,lin(t,V.aviso,V.aviso+.3)*(1-lin(t,V.atun-.3,V.atun)),26);rbox(g,'un barco atunero también había visto algo',W/2,H-150,lin(t,V.atun,V.atun+.4),50)}},
// 4 · mapa: de Mundrabilla a Ceduna y a la comisaría
{a:V.ceduna-.6,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3262,1540,4.6),wcam(3268,1534,5.2),lin(lt,0,6));auMap(g,c);const [mx,my]=P2(c,'mun'),[cx,cy]=c.P(...AU2.ceduna);
  pinC(g,mx,my,lin(lt,0,.3));kick(g,'Mundrabilla',mx,my+60,lin(lt,0,.3),22);thread(g,[[mx,my],[(mx+cx)/2,(my+cy)/2-60],[cx,cy]],lin(t,V.ceduna-.4,V.ceduna+1.2));
  pinC(g,cx,cy,lin(t,V.ceduna+.8,V.ceduna+1.1));pulse(g,cx,cy,t,lin(t,V.ceduna+.8,V.ceduna+1.1));title(g,'Ceduna',cx,cy-120,lin(t,V.ceduna+.8,V.ceduna+1.2),70);
  kick(g,'Australia del Sur',cx,cy+70,lin(t,V.sur,V.sur+.3),22);rbox(g,'lo denuncian en comisaría',W/2,950,lin(t,V.denuncia,V.denuncia+.4),56);vign(g,.45)}},
// 5 · la policía no se ríe
{a:V.policia-.1,tr:'L',draw(g,t,lt){const [dx,dy]=shk(t,V.policia,.4,10);g.save();camWrap(g,dx,dy,1);bg(g,'K7',1.12,1.02,.5,.5,lt,3);g.restore();coldGrade(g,.3);shade(g,.3);
  huge(g,'LA POLICÍA NO SE RÍE',W/2,H/2,lin(t,V.policia,V.policia+.25),130,'#fff');vign(g,.6)}},
// 6 · el coche según los agentes: abolladuras, rueda reventada, hollín negro (objeto sobre negro con etiquetas)
{a:V.agentes-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,30,34');spot(g,W/2,560,1000,1);const r=exhibit(g,'G1',W/2,640,1150,t,lin(lt,0,.6));ash(g,t,lin(t,V.hollin,V.hollin+.8)*.8,120);
  stamp(g,'SEGÚN LOS AGENTES',W/2,140,-.03,lin(t,V.agentes,V.agentes+.3),44);
  tag(g,W/2+60,r?r.top+20:420,W/2+300,250,'abolladuras en el techo',lin(t,V.abol,V.abol+.6));
  tag(g,W/2-330,r?r.top+330:760,W/2-420,950,'rueda reventada',lin(t,V.rueda,V.rueda+.6),'right');
  tag(g,W/2+380,r?r.top+230:640,W/2+560,930,'hollín negro',lin(t,V.hollin,V.hollin+.6));vign(g,.5)}},
// 7 · PRENSA: The Canberra Times, 21 ene 1988: «lo levantó de la carretera» y «demasiados testigos»
{a:V.portavoz-.1,tr:'U',draw(g,t,lt){doc(g,'D1',t,lt,{keys:[[V.portavoz,350,860,.95],[V.levant,350,860,1.5],[V.broma-.6,360,1400,1.5]],
  hl:[[V.levant-.2,62,650,858,26],[V.broma-.5,62,650,1372,26],[V.broma,400,650,1425,26],[V.broma+.3,62,180,1452,26]],src:'THE CANBERRA TIMES · 21 DE ENERO DE 1988'});
  kick(g,'Un portavoz de la policía',W/2,90,lin(t,V.portavoz,V.portavoz+.3),26);rbox(g,'no tenían motivos para pensar que fuera una broma',W/2,H-150,lin(t,V.broma-.5,V.broma),46)}},
// 8 · PRENSA: muestras del polvo del techo para los forenses
{a:V.forense-.1,tr:'L',draw(g,t,lt){doc(g,'D2',t,lt,{rot:.015,keys:[[V.forense,1240,400,1.3],[V.muestras+1,1240,420,1.9]],hl:[[V.muestras,1108,1370,405,20],[V.muestras+.4,1108,1370,423,20],[V.muestras+.7,1108,1370,441,20]],src:'PORT LINCOLN TIMES · 21 DE ENERO DE 1988'});
  rbox(g,'muestras del polvo del techo',W/2,H-150,lin(t,V.muestras,V.muestras+.4),54)}},
// 9 · 36 horas después: en el telediario
{a:V.treinta-.1,tr:'Z',draw(g,t,lt){bg(g,'K2',1.1,1.25,.5,.55,lt,4);coldGrade(g,.5);shade(g,.5);vhs(g,t,.8);
  countUp(g,0,36,' H',W/2,H/2-40,lin(t,V.treinta,V.treinta+.9),240,'#fff');kick(g,'después',W/2,H/2+100,lin(t,V.treinta+.5,V.treinta+.8),30);rbox(g,'los Knowles están en el telediario',W/2,H/2+210,lin(t,V.tele-.4,V.tele),54);vign(g,.6)}},
// 10 · el caso da la vuelta al mundo: ondas desde Australia a otros países
{a:V.mundo-.6,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3000,1300,1.2),wcam(1920,1000,.55),lin(lt,0,2.2));worldMap(g,c,{'036':1});const [ax,ay]=P2(c,'mun');pulse(g,ax,ay,t,1);
  Object.values(WC).forEach((p,i)=>{const [x,y]=c.P(...p);const k=lin(lt,.9+i*.13,1.3+i*.13);if(k<=0)return;thread(g,[[ax,ay],[(ax+x)/2,Math.min(ay,y)-120],[x,y]],k);pinC(g,x,y,lin(k,.7,1))});
  title(g,'el caso da la vuelta al mundo',W/2,150,lin(t,V.mundo,V.mundo+.4),62);vign(g,.45)}},
// 11 · el otro lado: PRENSA, The Canberra Times, 23 ene 1988, «Sceptic gives theory on UFO sighting»
{a:V.otro-.1,tr:'U',draw(g,t,lt){doc(g,'D5',t,lt,{tint:'30,32,38',keys:[[V.otro,415,110,1.25],[V.tiene+.2,415,110,1.25],[V.anal-.2,240,245,1.9]],hl:[[V.tiene,70,400,228,24],[V.tiene+.3,70,400,251,24]],src:'THE CANBERRA TIMES · 23 DE ENERO DE 1988'});
  rbox(g,'ahora toca mirar el otro lado',W/2,H-150,lin(t,V.otro,V.otro+.4),56)}},
// 12 · ESQUEMA: la muestra del techo → laboratorios → arcilla, sal, polvo de frenos
{a:V.anal-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'34,34,40');const cx=420,cy=560,k0=eo(lin(lt,0,.5));
  g.save();g.globalAlpha=k0;g.beginPath();g.arc(cx,cy,190,0,7);g.fillStyle='#7d766b';g.fill();g.clip();ash(g,t,1,260);g.restore();g.save();g.globalAlpha=k0;g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(cx,cy,190,0,7);g.stroke();g.restore();
  kick(g,'muestra del techo',cx,cy+250,k0,22);
  [['AUSTRALIA',V.aus,cy-130],['EE. UU.',V.eeuu,cy+130]].forEach(([l,t0,y])=>{const k=lin(t,t0,t0+.4);arrowR(g,cx+210,y,cx+470,k);rbox(g,l,cx+640,y,lin(t,t0+.3,t0+.6),40)});
  const R=[['ARCILLA',V.arcilla,330],['SAL',V.sal,560],['POLVO DE FRENOS',V.frenos,790]];R.forEach(([l,t0,y])=>{const k=lin(t,t0-.2,t0+.3);thread(g,[[1060,cy],[1170,y]],k);huge(g,l,1520,y,lin(t,t0,t0+.3),72,'#fff')});
  stamp(g,'2º ANÁLISIS',1600,900,.06,lin(t,V.segundo,V.segundo+.3),34);vign(g,.45)}},
// 13 · nada que no pueda acabar encima de un coche en el desierto
{a:V.nada-.1,tr:'L',draw(g,t,lt){bg(g,'K1',1.08,1.25,.5,.6,lt,4);shade(g,.3);dust(g,W/2,H*.75,t,V.nada-.1,1,50);
  kick(g,'Nada que no pueda acabar',W/2,820,lin(t,V.nada,V.nada+.3),28);rbox(g,'encima de un coche en el desierto',W/2,905,lin(t,V.desierto-.6,V.desierto-.2),58);vign(g,.55)}},
// 14 · la rueda: pensada para 180 km/h, y ellos iban más rápido
{a:V.tipo-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'36,30,30');const v=t<V['180']?lerp(0,170,eo(lin(lt,0,1.2))):t<V.rapido?180:lerp(180,198,eo(lin(t,V.rapido,V.rapido+.8)));
  gauge(g,W/2-300,H/2+40,330,v,220,eo(lin(lt,0,.4)),180);kick(g,'La rueda estaba pensada para',W/2+380,H/2-140,lin(t,V.tipo,V.tipo+.3),24);
  countUp(g,0,180,' KM/H',W/2+380,H/2-30,lin(t,V['180'],V['180']+.8),120,'#fff');rbox(g,'y ellos iban más rápido',W/2+380,H/2+90,lin(t,V.rapido-.3,V.rapido+.1),44);
  const ks=lin(t,V.sola-.3,V.sola+.1);flash(g,t,V.sola,.25);huge(g,'PUDO REVENTAR SOLA',W/2,920,ks,90);vign(g,.5)}},
// 15 · PRENSA: The Canberra Times, 15 oct 1989: «Flying saucers of Nullarbor just an illusion»
{a:V.escep-.1,tr:'U',draw(g,t,lt){doc(g,'D4',t,lt,{keys:[[V.escep,325,440,.95],[V.espej,325,440,.95],[V.frec,170,765,2.1]],hl:[[V.frec,18,305,757,17],[V.frec+.3,18,275,773,17]],src:'THE CANBERRA TIMES · 15 DE OCTUBRE DE 1989'});
  stamp(g,'LOS ESCÉPTICOS',1560,900,.05,lin(t,V.escep,V.escep+.3),40);rbox(g,'un espejismo',W/2,H-150,lin(t,V.espej,V.espej+.4),60)}},
// 16 · ESQUEMA 3D del espejismo: aire frío abajo, caliente arriba, los faros lejanos parecen flotar
{a:V.capas-.6,tr:'Z',draw(g,t,lt){const u=lin(lt,0,7);const c=cam3([1700,330,0],lerp(Math.PI/2+.85,Math.PI/2+.55,eio(u)),lerp(.12,.17,eio(u)),lerp(3600,3100,eio(u)),1300);
  ground3(g,c,t*300);car3(g,c,{lights:.4});const TX=4300;
  glow3(g,c,[TX,60,-50],60,'255,240,200',1);glow3(g,c,[TX,60,50],60,'255,240,200',1);
  const kl=lin(t,V.capas,V.capas+.8);g.save();g.globalAlpha=kl;quad3(g,c,[-1500,700,-1500],[6500,700,-1500],[6500,700,1500],[-1500,700,1500],'rgba(255,140,60,.10)',16,8);quad3(g,c,[-1500,700,1500],[6500,700,1500],[6500,560,1500],[-1500,560,1500],'rgba(255,130,50,.28)',16,2);quad3(g,c,[-1500,560,1500],[6500,560,1500],[6500,0,1500],[-1500,0,1500],'rgba(90,150,255,.10)',16,3);g.restore();
  {const p=c.P([600,760,1500]);if(p)kick(g,'aire caliente',p[0],p[1],kl,22,'center','#ffb27a');const q=c.P([600,300,1500]);if(q)kick(g,'aire frío',q[0],q[1],kl,22,'center','#9cc4ff')}
  const kp=lin(t,V.capas+.6,V.flotar);if(kp>0){g.save();g.strokeStyle='rgba(255,230,160,.85)';g.lineWidth=4;g.setLineDash([12,10]);g.beginPath();let f=true;for(let i=0;i<=40*kp;i++){const s=i/40;const x=lerp(TX,0,s),y=60+560*Math.sin(Math.PI*s)*(1-s*.15);const p=c.P([x,y,0]);if(!p)continue;f?g.moveTo(p[0],p[1]):g.lineTo(p[0],p[1]);f=false}g.stroke();g.restore()}
  const kf=lin(t,V.flotar-.3,V.flotar+.5);glow3(g,c,[TX,520,0],140,'255,225,150',kf);{const p=c.P([TX,520,0]);if(p)tag(g,p[0],p[1],p[0]-420,p[1]-90,'lo que se ve',lin(t,V.flotar,V.flotar+.6),'right')}
  swapBox(g,[[V.capas,'capas de aire caliente y frío'],[V.flotar-.6,'unos faros lejanos parecen flotar']],t,W/2,150,52);vign(g,.45)}},
// 17 · la voz grave: horas de aire seco y cansancio
{a:V.voz-.05,tr:'L',draw(g,t,lt){bgBlur(g,'K2',lt,16,.6);const kw=eo(lin(lt,0,.6));wave(g,H/2,t,lerp(6,2.2,lin(lt,0,5)),lerp(70,110,lin(lt,0,5)),kw*.9);
  kick(g,'La voz grave puede venir de',W/2,170,lin(t,V.voz,V.voz+.3),26);swapBox(g,[[V.horas,'horas y horas de aire seco'],[V.cans,'y cansancio']],t,W/2,860,60);vign(g,.6)}},
// 18 · el miedo, el agotamiento y la oscuridad · un grupo pequeño puede convencerse
{a:V.miedo-.2,tr:'Z',draw(g,t,lt){bg(g,'K5',1.04,1.15,.5,.55,lt,6);shade(g,.45);coldGrade(g,.4);
  [['EL MIEDO',V.miedo,-1],['EL AGOTAMIENTO',V.agot,0],['LA OSCURIDAD',V.osc,1]].forEach(([l,t0,i])=>huge(g,l,W/2+i*560,H/2-120,lin(t,t0,t0+.3)*(1-lin(t,V.grupo-.3,V.grupo)),70,'#fff'));
  rbox(g,'un grupo pequeño puede convencerse a la vez',W/2,H/2+40,lin(t,V.grupo,V.grupo+.4),52);kick(g,'de algo que no ha pasado así',W/2,H/2+140,lin(t,V.asi-.6,V.asi-.3),26);vign(g,.6)}},
// 19 · TABLERO: lo que la explicación no termina de cerrar
{a:V.pero-.1,tr:'L',draw(g,t,lt){const KF=[[V.pero,1300,800,.62],[V.cuatro+.2,800,640,.95],[V.unapol+.2,1500,560,.95],[V.testigos+.4,1500,1100,.95],[V.luces+.6,1300,820,.66]];
  let c=bCam(KF[0][1],KF[0][2],KF[0][3]);for(let i=1;i<KF.length;i++)c=bLerp(c,bCam(KF[i][1],KF[i][2],KF[i][3]),lin(t,KF[i][0]-.6,KF[i][0]+.6));board(g,c,t);
  bNote(g,c,'cuatro adultos\nmismo relato',780,620,-.03,lin(t,V.cuatro,V.cuatro+.4),54);polaroid(g,c,'K7',1500,540,560,.04,lin(t,V.unapol,V.unapol+.5),'Ceduna, esa misma mañana');
  bNote(g,c,'no lo tomó\na broma',1980,800,-.04,lin(t,V.tomo,V.tomo+.4),46);bClip(g,c,'D2',[230,205,1180,330],1500,1150,900,-.02,lin(t,V.testigos,V.testigos+.5),t,[[V.mar,538,800,331,20]]);
  bThread(g,c,[[780,560],[1500,330]],lin(t,V.unapol,V.unapol+.6));bThread(g,c,[[1500,330],[1500,1000]],lin(t,V.testigos,V.testigos+.6));bThread(g,c,[[780,560],[1050,1000]],lin(t,V.luces,V.luces+.6));
  kick(g,'Pero hay cosas que esa explicación no termina de cerrar',W/2,80,lin(t,V.pero,V.pero+.3)*(1-lin(t,V.cuatro,V.cuatro+.3)),24);vign(g,.5)}},
// 20 · a día de hoy, nunca se ha desdicho
{a:V.hoy-.1,tr:'Z',draw(g,t,lt){bg(g,'K2',1.18,1.05,.5,.55,lt,6);coldGrade(g,.6);shade(g,.3);
  kick(g,'A día de hoy',W/2,800,lin(t,V.hoy,V.hoy+.3),28);rbox(g,'la familia Knowles nunca se ha desdicho',W/2,885,lin(t,V.desdicho-.6,V.desdicho-.2),56)*(1);
  const kf=lin(t,V.famoso-1.6,V.famoso-1.2);if(kf>0){shade(g,.5*kf);title(g,'el encuentro en carretera',W/2,H/2-60,kf,70);rbox(g,'más famoso de Australia',W/2,H/2+40,lin(t,V.famoso-.3,V.famoso+.1),60)}vign(g,.6)}},
// 21 · una persecución en movimiento, a toda velocidad
{a:V.persec-1.2,tr:'L',draw(g,t,lt){clipSeq(g,'c3',lt,{sp:1,s0:1.04,s1:1.12,dur:5});streaks(g,W/2,H/2,t,.7);shade(g,.25);
  kick(g,'Lo de los Knowles fue',W/2,170,lin(t,V.persec-1,V.persec-.7),26);rbox(g,'una persecución en movimiento',W/2,880,lin(t,V.persec,V.persec+.4),60);kick(g,'a toda velocidad',W/2,970,lin(t,V.veloc,V.veloc+.3),28);vign(g,.6)}},
// 22 · ocho años antes, en una granja del sureste: el mapa salta de Mundrabilla a Rosedale
{a:V.ocho-.1,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3260,1545,3.2),wcam(3380,1590,4.6),lin(t,V.granja-.4,V.granja+1.2));auMap(g,c);const [mx,my]=P2(c,'mun'),[rx,ry]=c.P(...AU2.rosedale);
  pinC(g,mx,my,1-lin(t,V.granja,V.granja+.6));const yr=Math.round(lerp(1988,1980,eio(lin(t,V.ocho,V.ocho+1.2))));huge(g,String(yr),W/2,170,lin(lt,0,.3),130,'#fff');
  pinC(g,rx,ry,lin(t,V.granja+.6,V.granja+.9));pulse(g,rx,ry,t,lin(t,V.granja+.6,V.granja+.9));kick(g,'una granja del sureste',rx,ry+70,lin(t,V.granja+.6,V.granja+.9),22);vign(g,.45)}},
// 23 · algo parecido que se queda quieto · se posa · y deja pruebas en el suelo
{a:V.quieto-.6,tr:'L',draw(g,t,lt){const v=bg(g,'R5',1.15,1.02,.5,.55,lt,6);coldGrade(g,.4);shade(g,.25);
  swapBox(g,[[V.quieto-.3,'esta vez se queda quieto'],[V.posarse,'se posa']],t,W/2,150,58);rbox(g,'y deja pruebas en el suelo',W/2,930,lin(t,V.pruebas,V.pruebas+.4),62);vign(g,.55)}}
];

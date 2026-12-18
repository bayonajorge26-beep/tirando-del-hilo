// EXPEDIENTE 3/5 · WESTALL (parte B) · 155 s · escenas a mano, ancladas a la voz
// Regla: los alumnos (menores) NUNCA salen en imagen.
let _qi=0;const Q=(ph,d=0)=>{const i=FIND(ph,_qi);_qi=i;return TT(i)+d};
const V={};[
 ['sig','Al dia siguiente'],['acord','esta acordonada'],['period','Un periodista'],['cordon','un cordon'],['common','de la Commonwealth'],['federal','la policia federal'],
 ['semana','una semana despues'],['noesta','ya no esta'],['quemada','ha sido quemada'],['pruebas','lo de las pruebas'],
 ['tarde','Esa tarde'],['canal','el Canal Nueve'],['graba','graba en la puerta'],['emite','y emite'],['hoy','Hoy, esa grabacion'],['archivos','los archivos'],
 ['foto','Un fotografo'],['fotog','habia fotografiado'],['nunca','nunca se publicaron'],['grupo','Un grupo de investigadores'],['viernes','el viernes siguiente'],['notas','tomo notas'],['asoc','Esa asociacion'],['noenc','no encuentra'],
 ['cuando','Y cuando periodistas'],['colegio','el colegio'],['aero','el aeropuerto'],['dep','el Departamento del Aire'],['ejer','el Ejercito'],['nada','no sabian nada'],
 ['piensa','Piensalo asi'],['cientos','cientos de personas'],['acc','un accidente'],['diasig','al dia siguiente'],['limpia','estuviera limpia'],['camaras','las camaras'],['cinta','la cinta'],['unif','de uniforme'],['pasado','no ha pasado nada'],
 ['toca','Toca mirar la otra cara'],['expl','La explicacion mas seria'],['keith','Keith Basterfield'],['2014','dos mil catorce'],['prog','un programa secreto'],['hibal','HIBAL'],
 ['entre','Entre mil'],['aus','Australia y Estados Unidos'],['globos','lanzaron globos'],['mild','desde Mildura'],['medir','para medir'],['nucl','pruebas nucleares'],
 ['uno','Uno de esos globos'],['caer','pudo caer'],['explic','explicaria'],['plat','el objeto plateado'],['avion','las avionetas'],['discr','la discrecion'],
 ['otros','Otros proponen'],['senuelo','un senuelo'],['remolc','remolcan'],['tiro','practicas de tiro'],
 ['recuerda','hay quien recuerda'],['memoria','la memoria'],['mezcla','se mezcla'],['contagia','se contagia'],
 ['pero','Pero ni el globo'],['movia','como se movia'],['papel','un solo papel'],['grange','The Grange'],
 ['hoy2','A dia de hoy'],['mas','con mas testigos'],['hist','historia de Australia'],['mayores','ya mayores'],['aniv','aniversarios'],
 ['sitio','En el sitio'],['parque','un parque'],['platillo','un platillo volante'],['2026','dos mil veintiseis'],['sesenta','sesenta anos'],['piden','siguen pidiendo'],['vieron','que vieron'],
 ['enw','En Westall'],['nave','una nave'],['nadie','Pero nadie'],['dentro','iba dentro'],
 ['para','Para eso'],['siete','siete anos'],['orilla','la otra orilla'],['mision','una mision'],['selva','la selva'],['38','treinta y ocho'],['nave2','vieron una nave'],['trip','su tripulacion']
].forEach(([k,ph])=>V[k]=Q(ph));
const HITS={big:[V.acord,V.quemada,V.hoy,V.nada,V.hibal,V.pero,V.trip],stamps:[V.archivos,V.nunca,V.noenc,V.papel],notes:[V.grupo,V.asoc]};
const WES=[3378.3,1602.9],MIL=[3369.1,1555.9],BOI=[3531.7,1251.8];
const SC=[
// 0 · al día siguiente: la zona está acordonada (esquema 3D con el cordón)
{a:0,tr:null,draw(g,t,lt){const c=cam3([3400,0,0],lerp(2.2,1.95,lin(lt,0,9)),lerp(.62,.45,lin(lt,0,9)),lerp(4200,3600,lin(lt,0,9)),1300);site3(g,c,{ring:1});
  const kc=lin(t,V.acord-.4,V.acord+.8);if(kc>0){g.save();g.setLineDash([16,12]);g.strokeStyle='rgba(255,40,40,.95)';g.lineWidth=5;g.beginPath();for(let i=0;i<=80*kc;i++){const a=i/80*Math.PI*2;const p=c.P([3400+Math.cos(a)*1100,60,Math.sin(a)*1100]);if(p)i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke();g.restore()}
  const kp=lin(t,V.cordon-.3,V.cordon+.5);[[-.6,'G3'],[.4,'G3'],[2.6,'G3']].forEach(([a,n],i)=>bill3(g,c,n,[3400+Math.cos(a)*1300,0,Math.sin(a)*1300],430,cl(kp*3-i),{f:'brightness(.85)',flip:i%2}));
  kick(g,'Al día siguiente',W/2,130,lin(t,V.sig,V.sig+.3)*(1-lin(t,V.cordon-.3,V.cordon)),28);rbox(g,'la zona está acordonada',W/2,960,lin(t,V.acord-.3,V.acord+.1)*(1-lin(t,V.cordon-.3,V.cordon)),58);
  swapBox(g,[[V.cordon,'un cordón de la Policía de la Commonwealth'],[V.federal,'la policía federal']],t,W/2,960,54);kick(g,'un periodista intenta acercarse',W/2,130,lin(t,V.period,V.period+.3),26);vign(g,.4)}},
// 1 · una semana después el círculo ya no está: la hierba ha sido quemada
{a:V.semana-.6,tr:'Z',draw(g,t,lt){const c=cam3([0,0,0],-.6+lt*.05,.9,1900,1300);field3(g,c,{day:1,nofence:1});const kb=lin(t,V.quemada-.4,V.quemada+.8);ring3(g,c,0,0,380,t,1-kb*.8,0,0);
  if(kb>0){g.save();g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=40;g.fillStyle=`rgba(20,14,9,${.92*cl(kb*2)})`;g.beginPath();for(let i=0;i<=72;i++){const a=i/72*Math.PI*2,r=560*eo(kb)*(1+.05*Math.sin(a*5)+.03*Math.sin(a*11+1));const p=c.P([Math.cos(a)*r,3,Math.sin(a)*r]);if(p)i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.closePath();g.fill();g.restore();dust(g,W/2,H*.55,t,V.quemada,kb*.6,40)}
  kick(g,'Una semana después',W/2,130,lin(t,V.semana,V.semana+.3),28);swapBox(g,[[V.noesta-.4,'el círculo ya no está'],[V.quemada-.5,'la hierba de esa zona ha sido quemada']],t,W/2,960,58);vign(g,.45)}},
// 2 · y ahora, lo de las pruebas
{a:V.pruebas-.8,tr:'U',draw(g,t,lt){bgDark(g,t,'30,30,34');kick(g,'Y ahora',W/2,H/2-130,lin(lt,0,.3),30);huge(g,'LAS PRUEBAS',W/2,H/2,lin(t,V.pruebas-.1,V.pruebas+.2),170,'#fff');vign(g,.5)}},
// 3 · el Canal Nueve graba en la puerta del colegio y lo emite esa noche · hoy, la grabación no aparece
{a:V.tarde-.1,tr:'L',draw(g,t,lt){const gl=lin(t,V.hoy+.3,V.hoy+.7);bg(g,'W1',1.02,1.14,.5,.5,lt,8);shade(g,.15);
  g.save();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4;[[90,90,1],[W-90,90,-1]].forEach(([x,y,s])=>{g.beginPath();g.moveTo(x,y+70);g.lineTo(x,y);g.lineTo(x+70*s,y);g.stroke()});[[90,H-90,1],[W-90,H-90,-1]].forEach(([x,y,s])=>{g.beginPath();g.moveTo(x,y-70);g.lineTo(x,y);g.lineTo(x+70*s,y);g.stroke()});
  if(Math.floor(t*2)%2){g.fillStyle=RED;g.beginPath();g.arc(160,160,16,0,7);g.fill()}g.font=`700 34px ${MS}`;g.fillStyle='#fff';g.textBaseline='middle';g.fillText('REC',190,162);g.textAlign='right';g.fillText('06·04·1966',W-150,162);g.restore();
  if(gl>0){g.save();g.globalAlpha=gl;for(let i=0;i<2600;i++){g.fillStyle=`rgba(${rnd(i+t*99)*255|0},${rnd(i*2+t*77)*255|0},${rnd(i*3+t*55)*255|0},1)`;const v=rnd(i*7+t*31)*200|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(rnd(i*1.1+t*13)*W,rnd(i*1.7+t*17)*H,18,6)}g.restore()}
  swapBox(g,[[V.canal-.2,'el Canal Nueve de Melbourne graba en el colegio'],[V.emite,'y emite la noticia esa misma noche']],t,W/2,930,52);
  stamp(g,'NO APARECE EN LOS ARCHIVOS',W/2,H/2,-.05,lin(t,V.archivos-.3,V.archivos),70);vign(g,.5)}},
// 4 · TABLERO: las fotos del fotógrafo, nunca publicadas · las fotos y notas de los investigadores: no las encuentran
{a:V.foto-.1,tr:'Z',draw(g,t,lt){const KF=[[V.foto,900,700,.85],[V.grupo,1500,700,.8],[V.asoc+.2,1250,820,.62]];let c=bCam(KF[0][1],KF[0][2],KF[0][3]);for(let i=1;i<KF.length;i++)c=bLerp(c,bCam(KF[i][1],KF[i][2],KF[i][3]),lin(t,KF[i][0]-.6,KF[i][0]+.6));board(g,c,t);
  polaroid(g,c,'W4',850,640,560,-.04,lin(t,V.fotog-.3,V.fotog+.3),'el círculo');bNote(g,c,'un fotógrafo\ndel periódico local',820,1080,.03,lin(t,V.foto,V.foto+.4),44);
  bNote(g,c,'investigadores de ovnis\nel viernes siguiente\nfotos y notas',1620,640,-.03,lin(t,V.grupo,V.grupo+.4),48);bThread(g,c,[[850,420],[1620,540]],lin(t,V.grupo,V.grupo+.6));
  const [ax,ay]=c.P(850,640),[bx,by]=c.P(1620,640);stamp(g,'NUNCA SE PUBLICARON',ax,ay+40*c.s,-.08,lin(t,V.nunca-.3,V.nunca),56*c.s/.8);stamp(g,'NO LAS ENCUENTRAN',bx,by+260*c.s,.06,lin(t,V.noenc-.2,V.noenc+.1),56*c.s/.8);vign(g,.5)}},
// 5 · colegio, aeropuerto, Departamento del Aire, Ejército: «no sabemos nada»
{a:V.cuando-.1,tr:'L',draw(g,t,lt){bgDark(g,t,'32,32,36');kick(g,'Cuando periodistas y científicos preguntaron',W/2,170,lin(t,V.cuando,V.cuando+.3),26);
  [[V.colegio,'el colegio'],[V.aero,'el aeropuerto'],[V.dep,'el Departamento del Aire'],[V.ejer,'el Ejército']].forEach(([t0,s],i)=>title(g,s,W/2,330+i*110,lin(t,t0-.1,t0+.25),60));
  stamp(g,'NO SABÍAN NADA',W/2,860,-.04,lin(t,V.nada-.2,V.nada+.1),90);vign(g,.5)}},
// 6 · piénsalo así: cientos de personas ven un accidente en una plaza · al día siguiente: plaza limpia, cámaras sin cinta, «no ha pasado nada»
{a:V.piensa-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,32,36');const k2=lin(t,V.diasig-.3,V.diasig);kick(g,'Piénsalo así',W/2,140,lin(t,V.piensa,V.piensa+.3),28);
  huge(g,'DÍA 1',W/2,H/2-60,lin(t,V.cientos-.4,V.cientos)*(1-k2),160,'#fff');rbox(g,'cientos de personas ven un accidente en una plaza',W/2,H/2+90,lin(t,V.acc-.6,V.acc-.2)*(1-k2),50);
  huge(g,'DÍA 2',W/2,280,k2,140,RED);[[V.limpia-.3,'la plaza, limpia'],[V.camaras,'las cámaras, sin cinta'],[V.unif-.5,'«aquí no ha pasado nada»']].forEach(([t0,s],i)=>title(g,s,W/2,480+i*130,lin(t,t0,t0+.3),60));vign(g,.5)}},
// 7 · toca mirar la otra cara
{a:V.toca-.15,tr:'U',draw(g,t,lt){bgBlur(g,'W7',lt,18,.7);huge(g,'LA OTRA CARA',W/2,H/2,lin(lt,.05,.35),160,'#fff');kick(g,'toca mirar',W/2,H/2-130,lin(lt,0,.3),30);vign(g,.6)}},
// 8 · la explicación más seria: Keith Basterfield, 2014 · un programa secreto: HIBAL
{a:V.expl-.1,tr:'L',draw(g,t,lt){bgDark(g,t,'32,34,36');kick(g,'La explicación más seria',W/2,150,lin(t,V.expl,V.expl+.3),28);const kf=1-lin(t,V.prog-.3,V.prog);
  ficha(g,'Keith Basterfield','investigador · 2014',W/2,500,lin(t,V.keith-.3,V['2014'])*kf,{head:'La propuso'});kick(g,'un programa secreto',W/2,H/2-150,lin(t,V.prog,V.prog+.3),30);huge(g,'HIBAL',W/2,H/2,lin(t,V.hibal-.2,V.hibal+.2),240,'#fff');vign(g,.5)}},
// 9 · mapa: 1961-1969, Australia y EE. UU. lanzan globos desde Mildura para medir la radiación de las pruebas nucleares
{a:V.entre-.1,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3372,1568,6),wcam(3373,1569,8.5),lin(lt,0,12));auMap(g,c);const [mx,my]=c.P(...MIL),[wx,wy]=c.P(...WES);
  pinC(g,wx,wy,1,'#fff');kick(g,'Westall',wx+40,wy+20,1,22,'left');const km=lin(t,V.mild-.3,V.mild+.3);pinC(g,mx,my,km);title(g,'Mildura',mx+60,my,km,56,'left');
  const yr=Math.round(lerp(1961,1969,lin(t,V.entre+.4,V.aus)));huge(g,String(yr),W/2,120,lin(t,V.entre,V.entre+.3),120,'#fff');kick(g,'1961 – 1969',W/2,215,lin(t,V.entre+1,V.entre+1.3),26);
  const kg=lin(t,V.globos-.2,V.globos+3);if(kg>0){const im=I['G14'];const h=200,w=h*im.width/im.height;g.save();g.globalAlpha=cl(kg*4);g.drawImage(im,mx-w/2-160,my-h-lerp(0,140,eo(kg)),w,h);g.restore()}
  swapBox(g,[[V.aus,'Australia y Estados Unidos'],[V.globos,'lanzan globos a gran altura'],[V.medir,'para medir la radiación'],[V.nucl-.3,'de las pruebas nucleares en la atmósfera']],t,W/2,960,52);vign(g,.45)}},
// 10 · uno de esos globos pudo caer cerca de Westall: explicaría el objeto, las avionetas y la discreción
{a:V.uno-.1,tr:'L',draw(g,t,lt){bg(g,'W7',1.04,1.2,.55,.5,lt,10);shade(g,.3);stamp(g,'HIPÓTESIS',1560,170,.05,lin(t,V.uno,V.uno+.3),46);
  rbox(g,'uno de esos globos pudo caer cerca de Westall',W/2,940,lin(t,V.caer-.6,V.caer-.2)*(1-lin(t,V.explic-.2,V.explic)),52);
  [[V.plat,'el objeto plateado'],[V.avion,'las avionetas buscándolo'],[V.discr,'la discreción de los militares']].forEach(([t0,s],i)=>{const k=lin(t,t0-.1,t0+.3);if(k<=0)return;const y=420+i*130;g.save();g.globalAlpha=cl(k*2);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(500,y-50,920,100);g.strokeStyle='#5fd16a';g.lineWidth=9;g.beginPath();g.moveTo(540,y);g.lineTo(565,y+25);g.lineTo(610,y-25);g.stroke();g.restore();title(g,s,650,y,k,52,'left')});
  kick(g,'explicaría a la vez',W/2,300,lin(t,V.explic,V.explic+.3),28);vign(g,.55)}},
// 11 · otros: un señuelo de tela que remolcan los aviones para hacer prácticas de tiro
{a:V.otros-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'34,38,44');const u=lin(lt,0,5.5),x=lerp(W+300,-500,u),y=420+Math.sin(lt*1.3)*20;const im=I['G5a'],w=420,h=w*im.height/im.width;g.drawImage(im,x-w/2,y-h/2,w,h);
  const sx=x+w/2+380,sy=y+40;g.save();g.setLineDash([8,8]);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;g.beginPath();g.moveTo(x+w*.3,y);g.lineTo(sx,sy);g.stroke();g.restore();
  g.save();g.translate(sx,sy);g.fillStyle='#e9e6dc';g.beginPath();g.moveTo(0,-30);g.lineTo(260,-18);g.lineTo(260,18);g.lineTo(0,30);g.closePath();g.fill();g.restore();
  {const k=lin(t,V.senuelo,V.senuelo+.4);if(k>0)tag(g,sx+130,sy+20,sx-40,sy+220,'señuelo de tela',k,'right')}
  kick(g,'Otros proponen',W/2,150,lin(t,V.otros,V.otros+.3),28);rbox(g,'el que remolcan los aviones para prácticas de tiro',W/2,940,lin(t,V.remolc-.4,V.remolc),50);vign(g,.5)}},
// 12 · la memoria de muchas personas se mezcla y se contagia
{a:V.recuerda-.4,tr:'L',draw(g,t,lt){bgDark(g,t,'30,30,34');const N=34,pts=[];for(let i=0;i<N;i++)pts.push([W/2+(rnd(i*1.3)-.5)*1300,H/2+(rnd(i*2.9)-.5)*560]);const km=lin(t,V.mezcla-.3,V.contagia+1);
  g.save();for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const d=Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1]);if(d>260)continue;const k=cl(km*3-(rnd(i*j)*2));if(k<=0)continue;g.strokeStyle=`rgba(255,60,60,${.6*k})`;g.lineWidth=2;g.beginPath();g.moveTo(...pts[i]);g.lineTo(...pts[j]);g.stroke()}
  pts.forEach(([x,y],i)=>{const red=cl(km*3-rnd(i*5.5)*2);g.fillStyle=red>.5?RED:'#fff';g.beginPath();g.arc(x,y,9,0,7);g.fill()});g.restore();
  kick(g,'con los años, la memoria de muchas personas',W/2,140,lin(t,V.memoria-.3,V.memoria),26);swapBox(g,[[V.mezcla,'se mezcla'],[V.contagia,'y se contagia']],t,W/2,960,64);vign(g,.5)}},
// 13 · pero ni el globo explica cómo se movía
{a:V.pero-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'32,34,38');spot(g,W/2,560,800,1);exhibit(g,'G14',W/2,600,420,t,lin(lt,0,.5));kick(g,'Pero ni el globo explica',W/2,150,lin(t,V.pero,V.pero+.3),28);
  rbox(g,'por qué el objeto se movía como se movía',W/2,950,lin(t,V.movia-.8,V.movia-.4),54);[['quieto',-1],['de lado',0],['girando',1]].forEach(([s,i])=>{const k=lin(t,V.movia+i*.2,V.movia+.3+i*.2);title(g,s,W/2+i*540,820,k,50)});vign(g,.5)}},
// 14 · ni un solo papel oficial que diga qué cayó en The Grange
{a:V.movia+.6,tr:'L',draw(g,t,lt){bg(g,'W5',1.15,1.03,.4,.55,lt,6);shade(g,.4);kick(g,'nadie ha encontrado',W/2,150,lin(lt,0,.3),28);stamp(g,'NI UN SOLO PAPEL OFICIAL',W/2,H/2,-.05,lin(t,V.papel-.2,V.papel+.2),80);rbox(g,'que diga qué cayó ese día en The Grange',W/2,920,lin(t,V.grange-1.2,V.grange-.8),52);vign(g,.6)}},
// 15 · a día de hoy: el avistamiento con más testigos de la historia de Australia
{a:V.hoy2-.1,tr:'Z',draw(g,t,lt){bg(g,'W2',1.2,1.04,.6,.35,lt,5);shade(g,.2);kick(g,'A día de hoy',W/2,780,lin(t,V.hoy2,V.hoy2+.3),28);rbox(g,'el avistamiento con más testigos',W/2,870,lin(t,V.mas-.3,V.mas),62);kick(g,'de la historia de Australia',W/2,950,lin(t,V.hist-.2,V.hist+.1),28);vign(g,.5)}},
// 16 · los testigos, ya mayores, se reúnen en los aniversarios
{a:V.mayores-1.1,tr:'L',draw(g,t,lt){bgBlur(g,'W1',lt,14,.55);rbox(g,'los testigos, ya mayores',W/2,H/2-40,lin(t,V.mayores-.5,V.mayores),60);kick(g,'se reúnen cada pocos años en los aniversarios',W/2,H/2+70,lin(t,V.aniv-1.2,V.aniv-.9),30);vign(g,.55)}},
// 17 · en el sitio del círculo hoy hay un parque con un platillo volante en el suelo
{a:V.sitio-.1,tr:'Z',draw(g,t,lt){bg(g,'W8',1.03,1.18,.6,.6,lt,6);shade(g,.1);kick(g,'Donde estaba el círculo',W/2,150,lin(t,V.sitio,V.sitio+.3),28);swapBox(g,[[V.parque-.2,'hoy hay un parque'],[V.platillo-.2,'con un platillo volante en el suelo']],t,W/2,940,60);vign(g,.45)}},
// 18 · 2026, sesenta años después: siguen pidiendo que alguien les diga qué vieron
{a:V['2026']-.2,tr:'L',draw(g,t,lt){bgBlur(g,'W8',lt,18,.65);const yr=Math.round(lerp(1966,2026,eio(lin(t,V['2026'],V.sesenta+.6))));huge(g,String(yr),W/2,H/2-80,lin(t,V['2026'],V['2026']+.3),220,'#fff');kick(g,'sesenta años después',W/2,H/2+60,lin(t,V.sesenta,V.sesenta+.3),30);
  rbox(g,'que alguien les diga qué vieron',W/2,H/2+170,lin(t,V.piden+.6,V.piden+1),58);vign(g,.55)}},
// 19 · en Westall vieron una nave · nadie vio a quién iba dentro
{a:V.enw-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'26,28,32');spot(g,W/2,520,900,1);exhibit(g,'G6',W/2,520,1000,t,lin(lt,0,.5)*(1-lin(t,V.nadie-.2,V.nadie+.3)*.7));
  kick(g,'En Westall, cientos de personas vieron',W/2,150,lin(t,V.enw,V.enw+.3)*(1-lin(t,V.nadie-.3,V.nadie)),26);rbox(g,'una nave',W/2,900,lin(t,V.nave-.2,V.nave+.1)*(1-lin(t,V.nadie-.3,V.nadie)),64);
  huge(g,'¿QUIÉN IBA DENTRO?',W/2,H/2,lin(t,V.dentro-.6,V.dentro-.2),120,'#fff');kick(g,'pero nadie vio',W/2,H/2-110,lin(t,V.nadie,V.nadie+.3),30);vign(g,.55)}},
// 20 · puente: siete años antes, al otro lado del mar, una misión perdida en la selva
{a:V.para-.1,tr:'L',draw(g,t,lt){const c=wLerp(wcam(3400,1520,3),wcam(3500,1300,4),lin(lt,0,5));auMap(g,c,{png:lin(t,V.orilla-.3,V.orilla+.5)});const [wx,wy]=c.P(...WES),[bx,by]=c.P(...BOI);
  pinC(g,wx,wy,1,'#fff');kick(g,'Westall · 1966',wx,wy+60,1,22);const kb=lin(t,V.mision-.3,V.mision+.4);pinC(g,bx,by,kb);pulse(g,bx,by,t,kb);thread(g,[[wx,wy],[(wx+bx)/2+160,(wy+by)/2],[bx,by]],lin(t,V.orilla-.3,V.mision+.3));
  title(g,'una misión perdida en la selva',bx,by+100,lin(t,V.selva-.4,V.selva),50);const yr=Math.round(lerp(1966,1959,eio(lin(t,V.siete-.2,V.siete+1.2))));huge(g,String(yr),W/2,120,lin(t,V.para,V.para+.3),120,'#fff');kick(g,'siete años antes',W/2,215,lin(t,V.siete,V.siete+.3),26);vign(g,.45)}},
// 21 · treinta y ocho personas vieron una nave… y a su tripulación
{a:V['38']-.3,tr:'Z',draw(g,t,lt){const k3=lin(t,V.trip-.5,V.trip-.1);bg(g,k3>.5?'B3':'B2',1.04,1.16,.5,.4,lt,4);shade(g,.2);countUp(g,0,38,'',W/2,H/2-60,lin(t,V['38'],V['38']+.8)*(1-k3),240,'#fff');kick(g,'personas vieron una nave',W/2,H/2+100,lin(t,V.nave2-.3,V.nave2)*(1-k3),30);
  rbox(g,'y a su tripulación',W/2,930,k3,70);vign(g,.5)}}
];

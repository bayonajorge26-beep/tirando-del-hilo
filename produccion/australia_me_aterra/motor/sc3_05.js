// EXPEDIENTE 5/5 · KELLY CAHILL (Dandenong) · 255 s · escenas a mano, ancladas a la voz
let _qi=0;const Q=(ph,d=0)=>{const i=FIND(ph,_qi);_qi=i;return TT(i)+d};
const V={};[
 ['fecha','Ocho de agosto'],['media','Pasada la medianoche'],['kelly','Kelly Cahill'],['madre','es madre'],['vuelve','vuelve a casa'],['marido','con su marido'],['amiga','una amiga'],['dand','montanas Dandenong'],['este','al este de Melbourne'],
 ['inv','Es invierno'],['frio','hace frio'],['serp','baja serpenteando'],['afueras','las afueras'],['narre','Narre Warren North'],
 ['curva','En una curva'],['ven','ven algo'],['encima','encima de la carretera'],
 ['segk','Segun Kelly'],['redonda','una nave redonda'],['silen','silenciosa'],['vent','ventanas de cristal'],['luces','luces de colores'],['sil','ver siluetas'],['tras','detras de las ventanas'],
 ['aleja','se aleja'],['siguen','Siguen conduciendo'],['repente','de repente'],['luz','una luz cegadora'],['sinsaber','sin saber como'],['adelante','mas adelante'],
 ['dice','Kelly le dice'],['grab','queda grabado'],['ido','se ha ido'],['contesta','le contesta'],['si','que si'],
 ['llegan','Cuando llegan'],['cuadra','no cuadra'],['falta','Les falta'],['hora','una hora'],
 ['olor','un olor'],['vomito','a vomito'],['dolor','dolor de estomago'],['marca','una marca triangular'],['ombligo','del ombligo'],['semanas','durante semanas'],['todo','eso es todo'],
 ['pero','Pero los recuerdos'],['trozos','a trozos'],['primero','El primero'],['barb','una barbacoa'],['sept','en septiembre'],['gordo','Y el gordo'],['oct','en octubre'],['misma','la misma carretera'],
 ['recuerda','Lo que Kelly recuerda'],['noido','no se habia ido'],['posada','Estaba posada'],['campo','en un campo'],['enorme','era enorme'],['casa','una casa grande'],['50','cincuenta metros'],
 ['paran','Paran el coche'],['bajan','Se bajan'],['mas','mas coches'],['gente','mas gente'],
 ['figuras','aparecen las figuras'],['altas','Altas'],['dos','dos metros'],['negras','completamente negras'],['sombras','como sombras'],['ojos','ojos rojos'],['brillan','que brillan'],
 ['nocam','No caminan'],['desl','se deslizan'],['hacia','hacia ellos'],['sintio','sintio que'],['malas','eran malas'],['luz2','la luz'],
 ['hosp','En el hospital'],['ingresan','la ingresan'],['segrel','Segun su relato'],['medicos','los medicos'],['emb','un embarazo'],['oper','una operacion'],['notenido','no habia tenido'],
 ['hasta','Hasta aqui'],['tiempo','tiempo perdido'],['convierte','lo que convierte'],['import','mas importante'],['noes','no es lo que'],['otros','recordaron otros'],
 ['chalker','Bill Chalker'],['ros','en Rosedale'],['grupo','otro grupo'],['tres','Tres personas'],['otrocoche','en otro coche'],['150','ciento cincuenta'],['misma2','misma noche'],['noconoc','No conocian'],
 ['segch','Segun Chalker'],['mujeres','las dos mujeres'],['nave','recordaron la nave'],['figs','las figuras altas'],['una','Una de ellas'],['marcas','marcas en el cuerpo'],['hombre','El hombre'],['olores','olores y ruidos'],
 ['tercer','un tercer coche'],['dentro','un hombre dentro'],['nunca','nunca ha sido'],['ident','identificado'],
 ['enc','Y en el campo'],['marca2','una marca en el suelo'],['anom','anomalia magnetica'],
 ['libro','en un libro'],['cara','y su cara'],['meses','durante meses'],['suenos','suenos'],['fallos','fallos electricos'],['anillos','unos anillos'],['enero','en enero'],['paro','todo se paro'],
 ['toca','Toca mirar el otro lado'],['fuertes','Los recuerdos mas fuertes'],['nosalen','no salen la misma noche'],['semdesp','semanas despues'],['algunos','algunos testigos'],['hipn','de hipnosis'],['rellenar','rellenar huecos'],
 ['informe','nunca publico'],['lament','acabo lamentando'],['tercero','el tercer testigo'],['sinap','sin aparecer'],
 ['cerrar','ha conseguido cerrar'],['dosg','Dos grupos'],['noseconoc','no se conocian'],['dosc','Dos coches'],['dosm','las dos mujeres'],['separado','por separado'],['negras2','unas figuras negras'],['altis','altisimas'],['deslizaban','se deslizaban'],
 ['hoy','A dia de hoy'],['mant','sigue manteniendo'],['palabra','cada palabra']
].forEach(([k,ph])=>V[k]=Q(ph));
const HITS={big:[V.luz,V.falta,V.noido,V.figuras,V.ojos,V.luz2,V.otros,V.tercer],stamps:[V.segk,V.segrel,V.segch,V.nunca],notes:[V.barb,V.oct]};
const MEL=[3377.3,1601.3],DAN=[3380.7,1602.4];
function road5(g,c){field3(g,c,{nofence:1});quad3(g,c,[-9000,1,-160],[9000,1,-160],[9000,1,160],[-9000,1,160],'#1c1c1e',30,1);g.save();g.globalAlpha=.7;for(let i=-45;i<45;i++)quad3(g,c,[i*200,2,-6],[i*200+100,2,-6],[i*200+100,2,6],[i*200,2,6],'#d8d8d0',1,1);g.restore()}
function carMark(g,c,x,z,lab,k,col='#fff'){const p=c.P([x,0,z]);if(!p||k<=0)return;glow3(g,c,[x+150,60,z],260,'255,240,210',.5*k);glow3(g,c,[x-150,60,z],160,'255,40,40',.4*k);pinC(g,p[0],p[1],k,col);if(lab)kick(g,lab,p[0],p[1]+50,k,22)}
const SC=[
// 0 · expediente 5/5
{a:0,tr:null,draw(g,t,lt){expCard(g,t,lt,5,'Dandenong','Victoria, Australia','8 de agosto de 1993');kick(g,'pasada la medianoche',W/2,H-160,lin(t,V.media,V.media+.3),26)}},
// 1 · Kelly Cahill vuelve a casa con su marido después de visitar a una amiga
{a:V.kelly-.2,tr:'Z',draw(g,t,lt){bgBlur(g,'C1',lt,16,.6);ficha(g,'Kelly Cahill','27 años',W/2,470,lin(t,V.kelly-.2,V.kelly+.3),{head:'Testigo'});
  swapBox(g,[[V.vuelve-.2,'vuelve a casa en coche con su marido'],[V.amiga-.3,'después de visitar a una amiga']],t,W/2,860,54);vign(g,.55)}},
// 2 · mapa: montañas Dandenong, al este de Melbourne
{a:V.dand-.6,tr:'L',draw(g,t,lt){const c=wLerp(wcam(3378,1600,10),wcam(3380,1602,24),lin(lt,0,2.4));auMap(g,c);const [mx,my]=c.P(...MEL),[dx,dy]=c.P(...DAN);
  pinC(g,mx,my,1,'#fff');kick(g,'Melbourne',mx-30,my-50,1,22,'right');const kd=lin(t,V.dand-.2,V.dand+.3);pinC(g,dx,dy,kd);pulse(g,dx,dy,t,kd);title(g,'montañas Dandenong',dx+50,dy-20,kd,56,'left');
  rbox(g,'al este de Melbourne',W/2,950,lin(t,V.este,V.este+.3),54);vign(g,.45)}},
// 3 · invierno, frío, la carretera baja serpenteando entre bosques · Narre Warren North
{a:V.inv-.2,tr:'Z',draw(g,t,lt){bg(g,'C1',1.03,1.2,.55,.6,lt,8);shade(g,.1);cap(g,'invierno','hace frío',120,150,lin(t,V.inv,V.frio+.2),56);
  swapBox(g,[[V.serp-.4,'la carretera baja serpenteando entre bosques'],[V.narre-.6,'cerca de Narre Warren North']],t,W/2,940,54);vign(g,.55)}},
// 4 · en una curva ven algo encima de la carretera
{a:V.curva-.1,tr:'L',draw(g,t,lt){bg(g,'C2',1.25,1.06,.6,.35,lt,4);shade(g,.1);kick(g,'En una curva',W/2,800,lin(t,V.curva,V.curva+.3),30);rbox(g,'ven algo encima de la carretera',W/2,890,lin(t,V.ven,V.ven+.3),60);vign(g,.5)}},
// 5 · según Kelly: redonda, silenciosa, ventanas de cristal, luces de colores, siluetas detrás de las ventanas
{a:V.segk-.2,tr:'Z',draw(g,t,lt){bgDark(g,t,'26,26,32');spot(g,W/2,560,900,1);const w=lerp(1150,1500,eio(lin(t,V.sil-.3,V.tras+.6)));exhibit(g,'G9',W/2,lerp(560,640,eio(lin(t,V.sil-.3,V.tras+.6))),w,t,lin(lt,0,.5));
  stamp(g,'SEGÚN KELLY',1580,900,.05,lin(t,V.segk,V.segk+.3),44);
  tag(g,W/2-60,380,W/2-380,220,'redonda, silenciosa',lin(t,V.redonda-.2,V.silen+.2),'right');tag(g,W/2+160,420,W/2+700,230,'ventanas de cristal',lin(t,V.vent-.3,V.vent+.3),'right');
  tag(g,W/2+80,700,W/2+640,880,'luces de colores por debajo',lin(t,V.luces-.2,V.luces+.4),'right');rbox(g,'le parece ver siluetas detrás de las ventanas',W/2,980,lin(t,V.sil-.2,V.sil+.2),52);vign(g,.5)}},
// 6 · la nave se aleja · siguen conduciendo
{a:V.aleja-.3,tr:'L',draw(g,t,lt){bg(g,'C6',1.04,1.2,.5,.6,lt,3);shade(g,.2);swapBox(g,[[V.aleja-.2,'la nave se aleja'],[V.siguen,'siguen conduciendo']],t,W/2,930,60);vign(g,.55)}},
// 7 · de repente, una luz cegadora · sin saber cómo, ya están más adelante
{a:V.repente-.2,tr:'Z',draw(g,t,lt){const kf=lin(t,V.luz-.2,V.luz+.4);const [dx,dy]=shk(t,V.luz,.6,14);g.save();camWrap(g,dx,dy,lerp(1,1.12,kf));bg(g,'C3',1.03,1.12,.5,.5,lt,4);g.restore();
  g.save();g.globalCompositeOperation='screen';g.fillStyle=`rgba(230,240,255,${.85*kf*(1-lin(t,V.sinsaber-.2,V.sinsaber+.6))})`;g.fillRect(0,0,W,H);g.restore();
  kick(g,'Y de repente',W/2,800,lin(t,V.repente,V.repente+.3)*(1-kf),30);huge(g,'UNA LUZ CEGADORA',W/2,H/2,lin(t,V.luz,V.luz+.2)*(1-lin(t,V.sinsaber-.3,V.sinsaber)),120,'#111');
  rbox(g,'sin saber cómo, ya están más adelante',W/2,920,lin(t,V.sinsaber,V.sinsaber+.3),56);vign(g,.5)}},
// 8 · «me parece que el ovni se ha ido» · «sí»
{a:V.dice-.1,tr:'L',draw(g,t,lt){bgBlur(g,'C6',lt,18,.7);kick(g,'algo que se le queda grabado',W/2,200,lin(t,V.grab-.3,V.grab),28);title(g,'«me parece que el ovni se ha ido»',W/2,H/2-40,lin(t,V.ido-1.4,V.ido-1),66);
  title(g,'«sí»',W/2,H/2+90,lin(t,V.si-.3,V.si),80);kick(g,'y siguen',W/2,H/2+190,lin(t,V.si+.4,V.si+.7),30);vign(g,.6)}},
// 9 · al llegar a casa el reloj no cuadra: falta una hora
{a:V.llegan-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,30,34');clockMiss(g,W/2,H/2-60,240,0,60,lin(t,V.falta-.3,V.hora+.6),t);kick(g,'cuando llegan a casa, el reloj no cuadra',W/2,150,lin(t,V.llegan,V.llegan+.3),26);
  rbox(g,'les falta aproximadamente una hora',W/2,900,lin(t,V.hora-.4,V.hora),58);vign(g,.5)}},
// 10 · olor a vómito, dolor de estómago, una marca triangular bajo el ombligo · durante semanas, eso es todo
{a:V.olor-.6,tr:'L',draw(g,t,lt){bgBlur(g,'C7',lt,20,.75);kick(g,'esa noche',W/2,150,lin(lt,0,.3),28);
  [[V.olor,'un olor como a vómito'],[V.dolor-.4,'los dos, dolor de estómago'],[V.marca,'ella, una marca triangular bajo el ombligo']].forEach(([t0,s],i)=>{const k=lin(t,t0-.1,t0+.3);if(k<=0)return;const y=380+i*110;g.save();g.globalAlpha=cl(k*2);g.fillStyle=RED;g.fillRect(420,y-14,28,28);g.restore();title(g,s,480,y,k,52,'left')});
  {const k=lin(t,V.marca,V.marca+.5);if(k>0){g.save();g.globalAlpha=k;g.strokeStyle=RED;g.lineWidth=8;g.beginPath();g.moveTo(W/2,640);g.lineTo(W/2+70,760);g.lineTo(W/2-70,760);g.closePath();g.stroke();g.restore()}}
  stamp(g,'DURANTE SEMANAS, ESO ES TODO',W/2,920,-.03,lin(t,V.semanas,V.todo),56);vign(g,.55)}},
// 11 · los recuerdos vuelven a trozos: septiembre (barbacoa) · octubre (la misma carretera)
{a:V.pero-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'28,30,34');const y=560,x0=360,x1=W-360;g.save();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=4;g.beginPath();g.moveTo(x0,y);g.lineTo(lerp(x0,x1,lin(lt,0,.8)),y);g.stroke();g.restore();
  title(g,'los recuerdos vuelven a trozos',W/2,200,lin(t,V.pero,V.trozos+.2),60);
  [[x0,'8 de agosto','la noche',V.pero],[W/2,'septiembre','una barbacoa: un comentario del marido',V.barb-.2],[x1,'octubre','vuelven a pasar por la misma carretera',V.oct-.2]].forEach(([x,a,b,t0],i)=>{const k=lin(t,t0,t0+.3);pinC(g,x,y,k,i==2?RED:'#fff');title(g,a,x,y+90,k,50);kick(g,b,x,y+160,lin(t,t0+.3,t0+.6),20)});
  rbox(g,'y el gordo',x1,y-120,lin(t,V.gordo-.2,V.gordo+.1)*(1-lin(t,V.recuerda-.5,V.recuerda)),50);vign(g,.5)}},
// 12 · ESQUEMA 3D: la nave no se había ido: posada en un campo junto a la carretera, enorme, ≈ 50 m
{a:V.recuerda-.1,tr:'L',draw(g,t,lt){const u=lin(lt,0,12);const c=cam3([0,300,-2400],lerp(2.5,2.15,eio(u)),lerp(.22,.32,eio(u)),lerp(6200,7600,eio(u)),1300);road5(g,c);
  const kn=lin(t,V.noido-.3,V.noido+.4);const b=bill3(g,c,'G9',[0,0,-2900],5000,kn,{f:'brightness(.85)',glow:'rgba(255,170,80,.5)'});carMark(g,c,-1400,0,'su coche',lin(t,V.recuerda,V.recuerda+.4));
  {const a=c.P([-2500,10,-4300]),e=c.P([2500,10,-4300]);if(a&&e)dim(g,a[0],a[1]+30,e[0],e[1]+30,lin(t,V['50']-.4,V['50']+.4),'≈ 50 M',80)}
  swapBox(g,[[V.noido-.2,'la nave no se había ido'],[V.posada-.1,'estaba posada en un campo junto a la carretera'],[V.enorme-.2,'era enorme'],[V.casa-.6,'del tamaño de una casa grande']],t,W/2,140,52);stamp(g,'SEGÚN ELLA',1560,280,.05,lin(t,V.enorme+.4,V.enorme+.7),40);vign(g,.4)}},
// 13 · paran el coche, se bajan · en el campo hay más coches parados y más gente
{a:V.paran-.2,tr:'Z',draw(g,t,lt){bg(g,'C4',1.03,1.18,.5,.55,lt,6);shade(g,.1);swapBox(g,[[V.paran-.1,'paran el coche'],[V.bajan,'se bajan'],[V.mas-.6,'en el campo hay más coches parados'],[V.gente-.3,'y más gente']],t,W/2,940,58);vign(g,.5)}},
// 14 · aparecen las figuras: altas, más de dos metros, completamente negras, sombras con volumen
{a:V.figuras-.8,tr:'L',draw(g,t,lt){bgDark(g,t,'14,14,18');const k=lin(t,V.figuras-.3,V.figuras+.5);const im=I['G10a'],h=820,w=h*im.width/im.height,x=W/2+180;g.save();g.globalAlpha=k;g.filter='brightness(.7)';g.drawImage(im,x-w/2,H-60-h,w,h);g.restore();
  dim(g,x+w/2+60,H-60-h,x+w/2+60,H-60,lin(t,V.dos-.4,V.dos+.3),'> 2 M',70);kick(g,'Y entonces',W/2-420,300,lin(lt,0,.3)*(1-lin(t,V.altas-.3,V.altas)),30);
  [[V.figuras-.1,'aparecen las figuras'],[V.altas,'altas'],[V.negras-.3,'completamente negras'],[V.sombras,'como sombras con volumen']].forEach(([t0,s],i)=>{});
  swapBox(g,[[V.figuras-.1,'aparecen las figuras'],[V.altas,'altas, de más de dos metros'],[V.negras-.3,'completamente negras'],[V.sombras,'como sombras con volumen']],t,W/2-420,540,52);vign(g,.6)}},
// 15 · ojos rojos que brillan · no caminan: se deslizan sobre la hierba, hacia ellos (3D)
{a:V.ojos-.5,tr:'Z',draw(g,t,lt){const c=cam3([0,250,0],2.2,.06,2600,1300);field3(g,c,{nofence:1});const ad=lin(t,V.desl-.3,V.hacia+1.2);
  [['G10a',-500,-1600],['G10c',150,-2000],['G10b',700,-1500]].forEach(([n,x,z],i)=>{const zz=lerp(z,z+1300,ad),yy=20+Math.sin(t*1.5+i)*8;bill3(g,c,n,[x*lerp(1,.6,ad),yy,zz],230,1,{f:'brightness(.55)',sh:0});const p=c.P([x*lerp(1,.6,ad),yy+215,zz]);if(p){glow3(g,c,[x*lerp(1,.6,ad),yy+215,zz],40,'255,30,30',.9)}});
  g.save();g.globalAlpha=.35;const fg=g.createLinearGradient(0,H*.5,0,H);fg.addColorStop(0,'rgba(120,130,140,0)');fg.addColorStop(1,'rgba(120,130,140,.6)');g.fillStyle=fg;g.fillRect(0,0,W,H);g.restore();
  swapBox(g,[[V.ojos-.2,'con ojos rojos que brillan'],[V.nocam,'no caminan'],[V.desl,'se deslizan sobre la hierba'],[V.hacia-.1,'hacia ellos']],t,W/2,140,56);vign(g,.6)}},
// 16 · sintió que esas cosas eran malas · y otra vez, la luz
{a:V.sintio-.5,tr:'L',draw(g,t,lt){bg(g,'C5',1.18,1.04,.55,.4,lt,4);shade(g,.25);const kl=lin(t,V.luz2-.2,V.luz2+.3);kick(g,'Kelly sintió que esas cosas',W/2,800,lin(t,V.sintio,V.sintio+.3)*(1-kl),30);rbox(g,'eran malas',W/2,890,lin(t,V.malas-.2,V.malas+.1)*(1-kl),70);
  g.save();g.globalCompositeOperation='screen';g.fillStyle=`rgba(230,240,255,${.9*kl})`;g.fillRect(0,0,W,H);g.restore();huge(g,'Y DE NUEVO, LA LUZ',W/2,H/2,kl,110,'#111');vign(g,.55)}},
// 17 · en el hospital, semanas después: según su relato, le preguntan por un embarazo o una operación que no había tenido
{a:V.hosp-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,34,38');kick(g,'Semanas después, en el hospital',W/2,170,lin(t,V.hosp,V.hosp+.3),28);stamp(g,'SEGÚN SU RELATO',W/2,330,.05,lin(t,V.segrel,V.segrel+.3),40);
  swapBox(g,[[V.ingresan-.2,'la ingresan por una infección'],[V.medicos-.2,'los médicos le preguntan por un embarazo'],[V.oper-.3,'o una operación ginecológica reciente']],t,W/2,H/2-30,56);
  huge(g,'QUE NO HABÍA TENIDO',W/2,H/2+120,lin(t,V.notenido-.4,V.notenido),90,RED);vign(g,.5)}},
// 18 · hasta aquí, otra historia de tiempo perdido · lo importante no es lo que ella recordó, es lo que recordaron OTROS
{a:V.hasta-.1,tr:'L',draw(g,t,lt){bgBlur(g,'C4',lt,18,.7);const k2=lin(t,V.convierte-.3,V.convierte);kick(g,'Hasta aquí',W/2,H/2-100,lin(t,V.hasta,V.hasta+.3)*(1-k2),30);rbox(g,'una historia más de tiempo perdido',W/2,H/2,lin(t,V.tiempo-.4,V.tiempo)*(1-k2),58);
  kick(g,'el caso de abducción más importante de Australia',W/2,200,lin(t,V.import-.6,V.import-.3),26);rbox(g,'no es lo que ella recordó',W/2,H/2-60,lin(t,V.noes,V.noes+.3)*(1-lin(t,V.otros-1.2,V.otros-.9)),58);
  huge(g,'ES LO QUE RECORDARON OTROS',W/2,H/2+20,lin(t,V.otros-.9,V.otros-.5),100,'#fff');vign(g,.55)}},
// 19 · ESQUEMA 3D: Chalker encuentra otro grupo: tres personas en otro coche, 150 m más abajo, esa misma noche · no conocían a Kelly
{a:V.chalker-.2,tr:'Z',draw(g,t,lt){const c=cam3([0,0,0],lerp(2.6,2.3,lin(lt,0,12)),.5,6500,1300);road5(g,c);bill3(g,c,'G9',[-600,0,-2600],3600,.7,{f:'brightness(.6)'});
  const kf=1-lin(t,V.grupo-.3,V.grupo);ficha(g,'Bill Chalker','investigador',W/2,480,lin(t,V.chalker-.2,V.chalker+.3)*kf,{head:'Investigador'});kick(g,'el mismo que había estado en Rosedale',W/2,760,lin(t,V.ros-.4,V.ros)*kf,26);
  const kc=lin(t,V.tres-.2,V.tres+.4);carMark(g,c,-1200,0,'Kelly y su marido',lin(t,V.grupo,V.grupo+.4));carMark(g,c,1500,0,'3 personas',kc,RED);
  {const a=c.P([-1200,10,260]),e=c.P([1500,10,260]);if(a&&e)dim(g,a[0],a[1]+90,e[0],e[1]+90,lin(t,V['150']-.3,V['150']+.4),'≈ 150 M',70)}
  swapBox(g,[[V.grupo,'encuentra a otro grupo de testigos'],[V.tres,'tres personas en otro coche'],[V['150']-.2,'unos 150 metros más abajo'],[V.misma2-.6,'esa misma noche'],[V.noconoc,'no conocían a Kelly de nada']],t,W/2,140,52);vign(g,.4)}},
// 20 · TABLERO: lo que recordó el otro grupo
{a:V.segch-.2,tr:'L',draw(g,t,lt){const KF=[[V.segch,900,700,.85],[V.una,1550,700,.85],[V.hombre,1300,1050,.8],[V.olores+.6,1250,820,.62]];let c=bCam(KF[0][1],KF[0][2],KF[0][3]);for(let i=1;i<KF.length;i++)c=bLerp(c,bCam(KF[i][1],KF[i][2],KF[i][3]),lin(t,KF[i][0]-.6,KF[i][0]+.6));board(g,c,t);
  polaroid(g,c,'C4',850,560,560,-.04,lin(t,V.nave-.3,V.nave+.3),'la nave');polaroid(g,c,'C5',850,1080,560,.03,lin(t,V.figs-.3,V.figs+.3),'figuras altas y negras');
  bNote(g,c,'las dos mujeres\nrecordaron',1450,520,-.03,lin(t,V.mujeres-.2,V.mujeres+.3),50);bNote(g,c,'una tuvo marcas\ny problemas parecidos',1650,820,.03,lin(t,V.una,V.una+.4),34);bNote(g,c,'el hombre:\nsolo olores y ruidos',1500,1150,-.02,lin(t,V.hombre,V.hombre+.4),46,'#f3e9a8');
  bThread(g,c,[[1450,440],[850,340]],lin(t,V.nave,V.nave+.6));bThread(g,c,[[1450,440],[850,860]],lin(t,V.figs,V.figs+.6));
  const [sx,sy]=c.P(1300,300);stamp(g,'SEGÚN CHALKER',sx,sy,-.05,lin(t,V.segch,V.segch+.3),50*c.s/.8);vign(g,.5)}},
// 21 · un tercer coche, con al menos un hombre dentro, que nunca ha sido identificado
{a:V.tercer-.4,tr:'Z',draw(g,t,lt){bg(g,'C7',1.04,1.22,.55,.5,lt,7);shade(g,.2);swapBox(g,[[V.tercer-.2,'hubo además un tercer coche'],[V.dentro-.4,'con al menos un hombre dentro'],[V.nunca-.4,'que estuvo allí…']],t,W/2,940,58);
  stamp(g,'NUNCA IDENTIFICADO',W/2,H/2-60,-.04,lin(t,V.ident-.3,V.ident),80);vign(g,.55)}},
// 22 · en el campo: una marca en el suelo y una pequeña anomalía magnética
{a:V.enc-.1,tr:'L',draw(g,t,lt){const c=cam3([0,0,0],-.6+lt*.06,.95,2000,1300);field3(g,c,{nofence:1});ring3(g,c,0,0,420,t,lin(t,V.marca2-.3,V.marca2+.4),0,0);
  {const p=c.P([300,0,-200]);if(p)tag(g,p[0],p[1],p[0]-380,p[1]-220,'una marca en el suelo',lin(t,V.marca2-.2,V.marca2+.4),'right')}
  const ka=lin(t,V.anom-.6,V.anom);gauge(g,W/2-520,620,170,lerp(10,10+12*Math.abs(Math.sin(t*3)),ka),100,ka,0);kick(g,'anomalía magnética',W/2-520,830,ka,24);
  kick(g,'según el grupo de investigación que analizó la zona',W/2,140,lin(t,V.enc,V.enc+.3),24);vign(g,.45)}},
// 23 · lo contó en un libro con su nombre · siguieron pasando cosas · en enero de 1994 todo se paró
{a:V.libro-1.4,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,28,30');const k2=lin(t,V.meses-.3,V.meses);title(g,'Kelly contó su historia en un libro',W/2,H/2-60,lin(t,V.libro-1,V.libro-.6)*(1-k2),62);kick(g,'con su nombre y su cara',W/2,H/2+40,lin(t,V.cara-.6,V.cara-.3)*(1-k2),30);
  stamp(g,'SEGÚN ELLA',W/2,300,.05,lin(t,V.meses,V.meses+.3),40);kick(g,'durante meses siguieron pasando cosas',W/2,200,k2*(1-lin(t,V.enero-.3,V.enero)),28);
  [[V.suenos,'sueños'],[V.fallos,'fallos eléctricos en el coche'],[V.anillos,'unos anillos que desaparecieron de casa']].forEach(([t0,s],i)=>title(g,s,W/2,380+i*120,lin(t,t0-.1,t0+.3)*(1-lin(t,V.enero-.3,V.enero)),56));
  huge(g,'ENERO DE 1994',W/2,H/2-40,lin(t,V.enero,V.enero+.3),140,'#fff');rbox(g,'todo se paró',W/2,H/2+90,lin(t,V.paro-.3,V.paro),62);vign(g,.5)}},
// 24 · toca mirar el otro lado
{a:V.toca-.15,tr:'U',draw(g,t,lt){bgBlur(g,'C1',lt,18,.75);kick(g,'toca mirar',W/2,H/2-130,lin(lt,0,.3),30);huge(g,'EL OTRO LADO',W/2,H/2,lin(lt,.05,.35),160,'#fff');vign(g,.6)}},
// 25 · los recuerdos más fuertes salen semanas después · algunos se completaron con hipnosis, que puede rellenar huecos
{a:V.fuertes-.1,tr:'L',draw(g,t,lt){bgDark(g,t,'30,30,34');const k2=lin(t,V.algunos-.3,V.algunos);
  rbox(g,'los recuerdos más fuertes',W/2,H/2-120,lin(t,V.fuertes,V.fuertes+.3)*(1-k2),58);kick(g,'la nave posada · las figuras',W/2,H/2-30,lin(t,V.fuertes+.8,V.fuertes+1.1)*(1-k2),28);
  huge(g,'SEMANAS DESPUÉS',W/2,H/2+90,lin(t,V.semdesp-.4,V.semdesp)*(1-k2),110,'#fff');
  rbox(g,'algunos testigos los completaron con hipnosis',W/2,H/2-60,k2,56);stamp(g,'PUEDE RELLENAR HUECOS',W/2,H/2+80,-.04,lin(t,V.rellenar-.4,V.rellenar),66);vign(g,.5)}},
// 26 · el informe nunca se publicó entero · Chalker lamentó haberles pasado el caso · el tercer testigo sigue sin aparecer
{a:V.informe-1.2,tr:'Z',draw(g,t,lt){bgDark(g,t,'32,30,30');[[V.informe-1,'el informe con las pruebas del suelo','nunca se publicó completo'],[V.lament-.4,'Chalker','acabó lamentando haberles pasado el caso'],[V.tercero-.2,'el tercer testigo','sigue sin aparecer']].forEach(([t0,a,b],i)=>{const k=lin(t,t0,t0+.3);if(k<=0)return;const y=300+i*230;kick(g,a,W/2,y-50,k,26);rbox(g,b,W/2,y+20,lin(t,t0+.3,t0+.6),52)});vign(g,.5)}},
// 27 · lo que ninguna explicación ha conseguido cerrar: dos grupos, dos coches, dos mujeres por separado → lo mismo
{a:V.cerrar-1.2,tr:'L',draw(g,t,lt){bgDark(g,t,'20,20,26');kick(g,'lo que ninguna explicación ha conseguido cerrar',W/2,120,lin(lt,0,.3),26);
  const L=W/2-520,R=W/2+520;[[V.dosg,'dos grupos','que no se conocían'],[V.dosc,'dos coches','distintos'],[V.dosm,'dos mujeres','hablando por separado']].forEach(([t0,a,b],i)=>{const k=lin(t,t0-.1,t0+.3);if(k<=0)return;const y=320+i*140;title(g,a,L,y,k,52);title(g,a,R,y,k,52);kick(g,b,W/2,y,k,22)});
  const kj=lin(t,V.negras2-.4,V.deslizaban+.6);if(kj>0){g.save();g.strokeStyle=`rgba(255,40,40,${kj})`;g.lineWidth=4;g.beginPath();g.moveTo(L,700);g.quadraticCurveTo(L,820,W/2,860);g.moveTo(R,700);g.quadraticCurveTo(R,820,W/2,860);g.stroke();g.restore();
   ['G10a','G10c','G10b'].forEach((n,i)=>{const im=I[n],h=200,w=h*im.width/im.height;g.save();g.globalAlpha=kj;g.filter='brightness(.8)';g.drawImage(im,W/2+(i-1)*90-w/2,870,w,h);g.restore()})}
  swapBox(g,[[V.negras2-.2,'unas figuras negras'],[V.altis-.2,'altísimas'],[V.deslizaban-.2,'que se deslizaban por un campo de Dandenong']],t,W/2,780,52);vign(g,.5)}},
// 28 · a día de hoy, Kelly Cahill sigue manteniendo cada palabra
{a:V.hoy-.2,tr:'Z',draw(g,t,lt){bg(g,'C2',1.15,1.04,.55,.4,lt,4);shade(g,.25);kick(g,'A día de hoy',W/2,800,lin(t,V.hoy,V.hoy+.3),28);rbox(g,'Kelly Cahill sigue manteniendo cada palabra',W/2,890,lin(t,V.mant-.6,V.mant-.2),58);vign(g,.55)}}
];

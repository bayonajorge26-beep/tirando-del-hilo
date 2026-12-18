// EXPEDIENTE 4/5 · BOIANAI · 275 s · escenas a mano, ancladas a la voz
let _qi=0;const Q=(ph,d=0)=>{const i=FIND(ph,_qi);_qi=i;return TT(i)+d};
const V={};[
 ['antes','Antes de nada'],['acl','una aclaracion'],['boi','Boianai esta en Papua'],['mitad','la mitad oriental'],['hoy','Hoy es otro pais'],['png','Papua Nueva Guinea'],
 ['pero','Pero en mil'],['terr','territorio australiano'],['canb','desde Canberra'],['poreso','Por eso este caso'],['arch','los archivos de Australia'],['video','en este video'],
 ['mision','una mision anglicana'],['costa','en la costa'],['selva','entre la selva'],['carr','sin carreteras'],['elec','sin electricidad'],
 ['frente','Al frente'],['gill','William Gill'],['sacerdote','un sacerdote australiano'],['serio','serio y metodico'],['anos','lleva anos'],['noes','No es alguien'],['platillos','platillos volantes'],
 ['hasta','Hasta el veintiseis'],['siete','las siete menos cuarto'],['anoch','empieza a anochecer'],
 ['sale','Gill sale'],['luz','una luz brillante'],['noroeste','al noroeste'],['grande','un objeto grande'],['disco','forma de disco'],['acerca','se acerca'],['flotando','se queda flotando'],['nubes','las nubes bajas'],
 ['segun','Segun Gill'],['abajo','desde abajo'],['cinco','cinco lunas'],['fila','en fila'],
 ['avisa','Gill avisa'],['prof','los profesores'],['moi','Stephen Moi'],['ana','Ananias Rarata'],['vecinos','mas vecinos'],
 ['loque','lo que ven'],['estud','mas estudiados'],
 ['encima','Encima del objeto'],['todos','segun todos ellos'],['cubierta','una cubierta'],['figuras','hay figuras'],['cuatro','Cuatro siluetas'],['humana','forma humana'],['mueven','se mueven'],['agachan','se agachan'],['trabajar','parecen trabajar'],['van','Van y vienen'],['desap','desaparecen'],
 ['haz','un haz de luz azul'],['diag','en diagonal'],['hora','casi una hora'],['mete','se mete entre'],['vuelve','Vuelve mas tarde'],['peq','objetos mas pequenos'],['once','casi las once'],['tapan','lo tapan todo'],
 ['aqui','Y aqui esta'],['dif','diferente'],['memoria','de memoria'],['apunta','Lo apunta todo'],['exactas','horas exactas'],['informe','en un informe'],['firman','firman veinticinco'],
 ['inq','lo mas inquietante'],['sig','la noche siguiente'],['27','Veintisiete de junio'],['seis','las seis de la tarde'],['vuelve2','el objeto grande vuelve'],['dos','con dos pequenos'],['otra','otra vez, las figuras'],['pie','estar de pie'],['mirando','mirando hacia abajo'],['ellos','Hacia ellos'],
 ['entonces','Y entonces Gill'],['humano','muy humano'],['levanta','Levanta el brazo'],['saluda','y saluda'],['segrel','segun su relato'],['devuelve','le devuelve el saludo'],
 ['ana2','Ananias levanta'],['dosf','Dos figuras'],['avez','a la vez'],['cuatrof','las cuatro figuras'],['contestan','contestan'],
 ['linterna','una linterna'],['encienden','la encienden'],['segt','segun los testigos'],['balancea','se balancea'],['pendulo','un pendulo'],['responde','si respondiera'],
 ['imagina','Imagina la escena'],['decenas','decenas de personas'],['claro','un claro'],['anoch2','al anochecer'],['saludando','saludando con la mano'],['flota','algo que flota'],['algo','y algo, desde'],['saludandoles','saludandoles'],
 ['llega','Y llega la parte'],['atacar','para atacar'],['a7','A las siete'],['va','se va'],['misa','a la misa'],['cuando','Cuando sale'],['745','las siete y cuarenta'],['ido','se ha ido'],['mismo','El mismo lo conto'],['escond','sin esconderlo'],
 ['explico','explico anos despues'],['aparato','algun aparato nuevo'],['amer','quiza americano'],['saltarse','para saltarse la misa'],
 ['nosequedo','El caso no se quedo'],['llego','llego a las autoridades'],['fuerza','la Fuerza Aerea'],['vuelta','la vuelta al mundo'],
 ['honest','Momento de honestidad'],['astro','El astronomo'],['menzel','Donald Menzel'],['esceptico','el gran esceptico'],['venus','el planeta Venus'],['brillante','muy brillante'],['miope','era miope'],['astig','astigmatismo'],['corriente','la corriente'],
 ['problema','hay un problema'],['gafas','llevaba gafas'],['correcta','correcta'],['invest','un investigador'],['senalado','habia senalado'],['separado','por separado'],['otro','otro punto'],['venus2','Y Venus no tiene'],['linterna2','a una linterna'],
 ['catorce','Catorce anos despues'],['hynek','Allen Hynek'],['usaf','Estados Unidos'],['entrev','volvio a entrevistar'],['seist','seis de los testigos'],['mant','Todos mantenian'],
 ['hoy2','A dia de hoy'],['pocos','los pocos casos'],['tripu','la tripulacion de una nave'],['unico','el unico'],['saludo','les saludo'],
 ['enb','En Boianai las figuras'],['arriba','se quedaron arriba'],['mirar','limitaron a mirar'],['ultimo','el ultimo caso'],['34','treinta y cuatro'],['vic','el estado de Victoria'],['bajaron','las figuras bajaron'],['gente','hacia la gente']
].forEach(([k,ph])=>V[k]=Q(ph));
const HITS={big:[V.boi,V.luz,V.figuras,V.haz,V.firman,V.devuelve,V.cuatrof,V.ido,V.honest,V.bajaron],stamps:[V.segun,V.todos,V.segrel,V.segt,V.explico],notes:[V.moi,V.ana]};
const BOI=[3531.7,1251.8],CAN=[3434.1,1569.6],DAN=[3380.7,1602.4];
// posiciones (fracción del PNG G8) de las cuatro figuras de la cubierta
const FIG=[[.41,.30],[.45,.30],[.54,.30],[.59,.30]];
function figGlow(g,b,n,t,k=1){if(!b||k<=0)return;for(let i=0;i<n;i++){const [fx,fy]=FIG[i];const x=b[0]-b[2]/2+b[2]*fx,y=b[1]+b[3]*fy;const p=.6+.4*Math.sin(t*6+i);g.save();g.globalCompositeOperation='screen';const r=Math.max(12,b[2]*.018);const gr=g.createRadialGradient(x,y,0,x,y,r*2.2);gr.addColorStop(0,`rgba(255,240,180,${.9*k*p})`);gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(x-r*2.2,y-r*2.2,r*4.4,r*4.4);g.restore()}}
// claro de la selva al anochecer en 3D: casa de la misión, la gente (G11) y el objeto encima
function clear3(g,c,o={}){field3(g,c,{dawn:1,nofence:1});box3(g,c,-1700,-900,-400,400,300,[150,140,120]);if(o.people)bill3(g,c,'G11',[0,0,500],900,o.people,{f:'brightness(.6)'});
 if(o.ufo){const b=bill3(g,c,'G8',o.ufo,o.w||1600,1,{sh:0,f:'brightness(.95)',rot:o.rot||0});return b}return null}
const SC=[
// 0 · antes de nada, una aclaración
{a:0,tr:null,draw(g,t,lt){bgDark(g,t,'30,30,34');kick(g,'Antes de nada',W/2,H/2-90,lin(t,V.antes,V.antes+.3),30);title(g,'una aclaración',W/2,H/2+10,lin(t,V.acl-.1,V.acl+.3),90);vign(g,.5)}},
// 1 · Boianai está en Papúa, la mitad oriental de Nueva Guinea · hoy es otro país
{a:V.boi-.2,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3470,1380,2.6),wcam(3528,1262,6),lin(lt,0,6));auMap(g,c,{red:.35,png:lin(t,V.mitad-.3,V.mitad+.5)});const [bx,by]=c.P(...BOI);
  pinC(g,bx,by,lin(t,V.boi,V.boi+.3));pulse(g,bx,by,t,1);title(g,'Boianai',bx+50,by-30,lin(t,V.boi+.2,V.boi+.5),70,'left');kick(g,'Papúa · la mitad oriental de Nueva Guinea',W/2,950,lin(t,V.mitad-.4,V.mitad),26);
  rbox(g,'hoy: Papúa Nueva Guinea',W/2,170,lin(t,V.hoy,V.hoy+.3),54);vign(g,.45)}},
// 2 · pero en 1959 era territorio australiano, gobernado desde Canberra
{a:V.pero-.1,tr:'L',draw(g,t,lt){const c=wLerp(wcam(3520,1290,4.5),wcam(3480,1420,2.6),lin(lt,0,4));auMap(g,c,{red:1,png:1});const [bx,by]=c.P(...BOI),[cx,cy]=c.P(...CAN);
  huge(g,'1959',W/2,820,lin(t,V.pero,V.pero+.3),120,'#fff');pinC(g,bx,by,1);rbox(g,'territorio australiano',W/2,930,lin(t,V.terr-.3,V.terr+.1),54);
  const kc=lin(t,V.canb-.4,V.canb+.4);pinC(g,cx,cy,kc,'#fff');kick(g,'Canberra',cx+40,cy+20,kc,22,'left');thread(g,[[cx,cy],[(cx+bx)/2+150,(cy+by)/2],[bx,by]],kc);vign(g,.45)}},
// 3 · por eso está en los archivos de Australia… y en este vídeo
{a:V.poreso-.1,tr:'Z',draw(g,t,lt){bgBlur(g,'B1',lt,18,.65);kick(g,'Por eso este caso está',W/2,H/2-120,lin(t,V.poreso,V.poreso+.3),30);stamp(g,'EN LOS ARCHIVOS DE AUSTRALIA',W/2,H/2,-.04,lin(t,V.arch-.3,V.arch),70);kick(g,'…y en este vídeo',W/2,H/2+140,lin(t,V.video-.5,V.video-.2),30);vign(g,.6)}},
// 4 · la misión anglicana de Boianai: entre la selva y el mar, sin carreteras ni electricidad
{a:V.mision-1,tr:'L',draw(g,t,lt){bg(g,'B1',1.02,1.18,.6,.5,lt,7);shade(g,.12);cap(g,'Boianai','una misión anglicana',120,150,lin(t,V.mision-.2,V.mision+.3),56);
  swapBox(g,[[V.costa,'en la costa'],[V.selva,'entre la selva y el mar'],[V.carr,'sin carreteras'],[V.elec,'sin electricidad']],t,W/2,940,60);vign(g,.5)}},
// 5 · el padre William Gill: sacerdote australiano, serio y metódico · no buscaba platillos volantes
{a:V.frente-.1,tr:'Z',draw(g,t,lt){bgBlur(g,'B1_alt',lt,16,.6);ficha(g,'William Gill','sacerdote australiano',W/2,470,lin(t,V.gill-.4,V.gill+.1),{head:'Testigo principal'});
  swapBox(g,[[V.serio,'serio y metódico'],[V.anos,'lleva años allí'],[V.noes,'no es alguien que vaya buscando platillos volantes']],t,W/2,870,54);vign(g,.55)}},
// 6 · hasta el 26 de junio de 1959 · las siete menos cuarto · empieza a anochecer
{a:V.hasta-.1,tr:'L',draw(g,t,lt){bg(g,'B1',1.16,1.04,.55,.45,lt,7);shade(g,lerp(.1,.45,lin(lt,0,7)));const k1=1-lin(t,V.siete-.3,V.siete);
  huge(g,'26 · 06 · 1959',W/2,H/2-30,lin(t,V.hasta+.3,V.hasta+.7)*k1,150,'#fff');huge(g,'18:45',W/2,H/2-40,lin(t,V.siete,V.siete+.3),220,'#fff');kick(g,'empieza a anochecer',W/2,H/2+110,lin(t,V.anoch,V.anoch+.3),30);vign(g,.55)}},
// 7 · ESQUEMA 3D: una luz al noroeste, un disco grande que se acerca y se queda flotando a la altura de las nubes bajas
{a:V.sale-.1,tr:'Z',draw(g,t,lt){const u=lin(lt,0,12);const c=cam3([0,700,0],lerp(2.3,2.05,eio(u)),lerp(.12,.2,eio(u)),lerp(5200,4200,eio(u)),1300);
  const e=eio(lin(t,V.luz,V.flotando+.8));const P=[lerp(-4800,0,e),lerp(1250,1050,e)+Math.sin(t*1.3)*20,lerp(-2200,0,e)];
  field3(g,c,{dawn:1,nofence:1});box3(g,c,-1700,-900,-400,400,300,[150,140,120]);
  const kn=lin(t,V.nubes-.4,V.nubes+.6);if(kn>0){g.save();g.globalAlpha=.22*kn;quad3(g,c,[-9000,1450,-9000],[9000,1450,-9000],[9000,1450,9000],[-9000,1450,9000],'#c8cdd8',10,10);g.restore()}
  const kd=lin(t,V.grande-.4,V.grande+.2);glow3(g,c,P,600,'255,250,230',lin(t,V.luz-.3,V.luz+.3)*(1-kd));if(kd>0){bill3(g,c,'G8',P,1500,kd,{sh:0});glow3(g,c,[P[0],P[1]-80,P[2]],900,'190,210,255',.25*kd)}
  {const q=c.P([-1300,300,0]);if(q)tag(g,q[0],q[1],q[0]+220,q[1]+220,'la casa de la misión',lin(t,V.sale,V.sale+.4))}
  {const q=c.P([-4800,1250,-2200]);if(q)kick(g,'NOROESTE',q[0],q[1]+80,lin(t,V.noroeste-.2,V.noroeste+.2)*(1-e),26)}
  {const a=c.P([2600,0,0]),bq=c.P([2600,1250,0]);if(a&&bq)dim(g,a[0],a[1],bq[0],bq[1],kn,'nubes bajas',52)}
  swapBox(g,[[V.luz-.3,'una luz brillante en el cielo'],[V.grande,'un objeto grande'],[V.disco-.2,'con forma de disco'],[V.acerca,'se acerca'],[V.flotando,'y se queda flotando sobre la misión']],t,W/2,140,52);vign(g,.4)}},
// 8 · según Gill, visto desde abajo, tan grande como cinco lunas llenas en fila
{a:V.segun-.2,tr:'L',draw(g,t,lt){bgDark(g,t,'22,26,36');stamp(g,'SEGÚN GILL',1520,170,.05,lin(t,V.segun,V.segun+.3),44);const km=lin(t,V.cinco-.3,V.fila);
  for(let i=0;i<5;i++){const k=cl(km*5-i);if(k<=0)continue;const x=W/2+(i-2)*230,y=520;g.save();g.globalAlpha=k;g.shadowColor='rgba(230,235,255,.8)';g.shadowBlur=40;const gr=g.createRadialGradient(x-30,y-30,10,x,y,105);gr.addColorStop(0,'#f4f1e6');gr.addColorStop(1,'#bdb8a8');g.fillStyle=gr;g.beginPath();g.arc(x,y,100,0,7);g.fill();g.restore()}
  dim(g,W/2-560,780,W/2+560,780,lin(t,V.fila-.2,V.fila+.4),'5 LUNAS',70);kick(g,'visto desde abajo',W/2,300,lin(t,V.abajo,V.abajo+.3),28);vign(g,.5)}},
// 9 · avisa a todos: los profesores Stephen Moi y Ananias Rarata · van llegando vecinos
{a:V.avisa-.1,tr:'Z',draw(g,t,lt){bgBlur(g,'B4',lt,16,.6);kick(g,'Gill avisa a todo el mundo',W/2,150,lin(t,V.avisa,V.avisa+.3),28);
  ficha(g,'Stephen Moi','profesor de la misión',W/2-380,500,lin(t,V.moi-.3,V.moi+.2),{head:'Testigo',rot:-.04});ficha(g,'Ananias Rarata','profesor de la misión',W/2+380,540,lin(t,V.ana-.3,V.ana+.2),{head:'Testigo',rot:.03});
  rbox(g,'y van llegando más vecinos',W/2,900,lin(t,V.vecinos-.3,V.vecinos+.1),56);vign(g,.55)}},
// 10 · lo que ven: uno de los casos más estudiados del mundo
{a:V.loque-.4,tr:'L',draw(g,t,lt){bg(g,'B2',1.2,1.05,.5,.35,lt,5);shade(g,.2);kick(g,'lo que ven convierte este caso',W/2,800,lin(t,V.loque,V.loque+.3),28);rbox(g,'en uno de los más estudiados del mundo',W/2,890,lin(t,V.estud-.4,V.estud),58);vign(g,.5)}},
// 11 · la cubierta y las figuras: cuatro siluetas humanas que se mueven, se agachan, parecen trabajar
{a:V.encima-.2,tr:'Z',draw(g,t,lt){bgDark(g,t,'24,28,36');const z=lerp(1,2.2,eio(lin(t,V.figuras-.3,V.figuras+1.2)));const w=1300*z,cy=lerp(560,830,eio(lin(t,V.figuras-.3,V.figuras+1.2)));spot(g,W/2,cy-200,900,1);
  const im=I['G8'],h=w*im.height/im.width,b=[W/2,cy-h/2,w,h];g.save();g.shadowColor='rgba(170,200,255,.5)';g.shadowBlur=60;g.drawImage(im,W/2-w/2,cy-h/2,w,h);g.restore();
  stamp(g,'SEGÚN TODOS ELLOS',1520,170,.05,lin(t,V.todos,V.todos+.3),40);const kf=lin(t,V.cuatro-.2,V.cuatro+.8);figGlow(g,b,Math.ceil(kf*4),t,kf);
  {const k=lin(t,V.cubierta-.2,V.cubierta+.4)*(1-lin(t,V.figuras-.4,V.figuras));if(k>0)tag(g,W/2-w*.08,cy-h*.22,W/2-640,cy-h*.6,'una cubierta',k,'right')}
  swapBox(g,[[V.figuras-.1,'figuras'],[V.cuatro,'cuatro siluetas con forma humana'],[V.mueven,'se mueven'],[V.agachan,'se agachan'],[V.trabajar,'parecen trabajar en algo'],[V.van,'van y vienen'],[V.desap,'desaparecen y vuelven a salir']],t,W/2,960,56);vign(g,.5)}},
// 12 · de vez en cuando, un haz de luz azul hacia el cielo, en diagonal
{a:V.haz-1.8,tr:'L',draw(g,t,lt){bg(g,'B2',1.04,1.18,.62,.25,lt,5);shade(g,.08);rbox(g,'un haz de luz azul hacia el cielo',W/2,920,lin(t,V.haz-.3,V.haz+.1)*(1-lin(t,V.diag-.2,V.diag)),56);rbox(g,'en diagonal',W/2,920,lin(t,V.diag,V.diag+.3),56);vign(g,.45)}},
// 13 · LÍNEA DE TIEMPO de la primera noche: 18:45 → casi una hora → nubes → vuelve con objetos pequeños → casi las 23:00
{a:V.hora-.6,tr:'Z',draw(g,t,lt){bgDark(g,t,'26,28,34');const x0=260,x1=W-260,y=560,HX={18.75:0,19.7:.25,19.9:.45,20.6:.7,22.9:1},X=h=>lerp(x0,x1,HX[h]);const kl=lin(lt,0,.8);
  g.save();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=4;g.beginPath();g.moveTo(x0,y);g.lineTo(lerp(x0,x1,kl),y);g.stroke();g.restore();
  [[18.75,'18:45',V.hora-.6],[19.7,'≈ 1 hora',V.hora],[19.9,'entre las nubes',V.mete],[20.6,'vuelve con objetos más pequeños',V.vuelve],[22.9,'≈ 23:00',V.once]].forEach(([h,s,t0],i)=>{const k=lin(t,t0-.1,t0+.3);if(k<=0)return;const x=X(h);pinC(g,x,y,k,i==4?RED:'#fff');title(g,s,x,y+(i%2?-80:110),k,i%2?40:48)});
  const kb=lin(t,V.hora-.2,V.hora+.6);if(kb>0){g.save();g.fillStyle=`rgba(227,18,27,${.5*kb})`;g.fillRect(X(18.75),y-12,(X(19.7)-X(18.75))*eo(kb),24);g.restore()}
  rbox(g,'hasta que las nubes lo tapan todo',W/2,900,lin(t,V.tapan-.6,V.tapan-.2),54);kick(g,'26 de junio',W/2,170,1,28);vign(g,.5)}},
// 14 · lo que hace este caso diferente: no lo cuenta de memoria, lo apunta esa misma noche, con horas exactas, en un informe
{a:V.aqui-.1,tr:'L',draw(g,t,lt){bg(g,'B5',1.04,1.2,.6,.45,lt,10);shade(g,.3);kick(g,'Y aquí está lo que hace este caso diferente',W/2,150,lin(t,V.aqui,V.aqui+.3),26);
  swapBox(g,[[V.memoria-.6,'no lo cuenta de memoria al día siguiente'],[V.apunta,'lo apunta todo esa misma noche'],[V.exactas-.3,'con horas exactas'],[V.informe-.2,'en un informe']],t,W/2,920,56);vign(g,.55)}},
// 15 · al final del informe firman veinticinco testigos
{a:V.firman-1.2,tr:'Z',draw(g,t,lt){bgDark(g,t,'32,30,28');countUp(g,0,25,'',W/2,H/2-80,lin(t,V.firman,V.firman+.9),280,'#fff');kick(g,'testigos firman el informe',W/2,H/2+110,lin(t,V.firman+.4,V.firman+.7),32);
  g.save();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;for(let i=0;i<25;i++){const k=cl(lin(t,V.firman,V.firman+1.4)*25-i);if(k<=0)continue;const x=260+(i%13)*108,y=820+Math.floor(i/13)*70;g.beginPath();for(let j=0;j<=20*k;j++){const u=j/20;g.lineTo(x+u*80,y+Math.sin(u*14+i)*8*(1-u*.5))}g.stroke()}g.restore();vign(g,.5)}},
// 16 · lo más inquietante pasa la noche siguiente: 27 de junio, 18:00
{a:V.inq-.6,tr:'L',draw(g,t,lt){bgBlur(g,'B3',lt,18,.65);rbox(g,'lo más inquietante',W/2,H/2-150,lin(t,V.inq-.3,V.inq+.1)*(1-lin(t,V['27']-.3,V['27'])),60);kick(g,'pasa la noche siguiente',W/2,H/2-60,lin(t,V.sig-.3,V.sig)*(1-lin(t,V['27']-.3,V['27'])),30);
  huge(g,'27 DE JUNIO',W/2,H/2-40,lin(t,V['27'],V['27']+.3),150,'#fff');kick(g,'18:00 · todavía con algo de luz',W/2,H/2+90,lin(t,V.seis,V.seis+.3),30);vign(g,.6)}},
// 17 · vuelve con dos pequeños · otra vez las figuras · una de pie, mirando hacia abajo… hacia ellos
{a:V.vuelve2-.3,tr:'Z',draw(g,t,lt){const v=bg(g,'B3',1.02,lerp(1.02,1.4,eio(lin(t,V.pie-.3,V.ellos+.6))),.52,.2,lt,1);shade(g,.12);
  swapBox(g,[[V.vuelve2,'el objeto grande vuelve'],[V.dos,'con dos pequeños'],[V.otra,'y otra vez, las figuras'],[V.pie,'una parece estar de pie'],[V.mirando,'mirando hacia abajo']],t,W/2,940,58);huge(g,'HACIA ELLOS',W/2,H/2+80,lin(t,V.ellos-.1,V.ellos+.2),130,'#fff');vign(g,.5)}},
// 18 · ESQUEMA 3D del saludo: Gill saluda · una figura devuelve el saludo · Ananias · dos figuras · las cuatro figuras contestan
{a:V.entonces-.1,tr:'L',draw(g,t,lt){const c=cam3([0,850,0],lerp(2.45,2.25,lin(lt,0,18)),lerp(.08,.14,lin(lt,0,18)),3200,1300);const b=clear3(g,c,{people:1,ufo:[0,1050,-600],w:1500});
  const n=t>V.cuatrof-.1?4:t>V.dosf-.1?2:t>V.devuelve-.1?1:0;figGlow(g,b,n,t,1);
  stamp(g,'SEGÚN SU RELATO',1500,250,.05,lin(t,V.segrel,V.segrel+.3),40);
  {const q=c.P([0,700,500]);const k=lin(t,V.levanta-.2,V.levanta+.3);if(q&&k>0&&b){g.save();g.setLineDash([10,10]);g.strokeStyle=`rgba(255,255,255,${.7*k})`;g.lineWidth=3;g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(b[0]-b[2]*.09,b[1]+b[3]*.35);g.stroke();g.restore()}}
  swapBox(g,[[V.entonces,'Gill hace algo muy humano'],[V.levanta,'levanta el brazo y saluda'],[V.devuelve-.4,'la figura le devuelve el saludo'],[V.ana2,'Ananias levanta los dos brazos'],[V.dosf,'dos figuras hacen lo mismo'],[V.avez-.6,'Gill y Ananias, a la vez'],[V.cuatrof,'y contestan las cuatro figuras']],t,W/2,140,52);vign(g,.4)}},
// 19 · una linterna encendida y apagada · el objeto se balancea como un péndulo, como si respondiera
{a:V.linterna-.4,tr:'Z',draw(g,t,lt){const sw=lin(t,V.balancea-.3,V.balancea+.3);const on=t>V.encienden&&Math.floor((t-V.encienden)*2.5)%2==0;
  if(sw<1){bg(g,'B4',1.04,1.12,.6,.6,lt,6);shade(g,.2);if(on){g.save();g.globalCompositeOperation='screen';const gr=g.createRadialGradient(W*.76,H*.66,0,W*.76,H*.66,420);gr.addColorStop(0,'rgba(255,220,150,.75)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}}
  if(sw>0){g.save();g.globalAlpha=sw;bgDark(g,t,'22,26,36');const r=Math.sin((t-V.balancea)*3.2)*.22;g.translate(W/2,300);g.rotate(r);const im=I['G8'],w=1100,h=w*im.height/im.width;g.drawImage(im,-w/2,120,w,h);g.restore();
   g.save();g.globalAlpha=sw*.6;g.setLineDash([10,10]);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(W/2,300,560,Math.PI/2-.3,Math.PI/2+.3);g.stroke();g.restore()}
  stamp(g,'SEGÚN LOS TESTIGOS',1500,170,.05,lin(t,V.segt,V.segt+.3),40);swapBox(g,[[V.linterna-.2,'alguien trae una linterna'],[V.encienden,'la encienden y apagan hacia la nave'],[V.balancea,'el objeto se balancea'],[V.pendulo-.2,'como un péndulo'],[V.responde-.2,'como si respondiera']],t,W/2,950,56);vign(g,.5)}},
// 20 · imagina la escena: decenas de personas en un claro, al anochecer, saludando a algo que flota… y algo que les saluda
{a:V.imagina-.1,tr:'L',draw(g,t,lt){const u=lin(lt,0,12);const c=cam3([0,900,0],2.2+u*.1,lerp(.06,.2,eio(u)),lerp(2600,3800,eio(u)),1300);const b=clear3(g,c,{people:1,ufo:[0,1150,-600],w:1500});figGlow(g,b,4,t,lin(t,V.algo,V.algo+.5));
  kick(g,'Imagina la escena',W/2,140,lin(t,V.imagina,V.imagina+.3)*(1-lin(t,V.decenas-.3,V.decenas)),28);
  swapBox(g,[[V.decenas-.1,'decenas de personas en un claro de la selva'],[V.anoch2,'al anochecer'],[V.saludando-.2,'saludando a algo que flota encima de ellos'],[V.algo,'y algo, desde allí arriba'],[V.saludandoles,'saludándoles a ellos']],t,W/2,960,54);vign(g,.5)}},
// 21 · la parte más usada para atacar el caso
{a:V.llega-.1,tr:'U',draw(g,t,lt){bgDark(g,t,'30,30,34');kick(g,'Y llega la parte que más se ha usado',W/2,H/2-110,lin(t,V.llega,V.llega+.3),30);huge(g,'PARA ATACAR EL CASO',W/2,H/2+10,lin(t,V.atacar-.2,V.atacar+.2),120,RED);vign(g,.5)}},
// 22 · a las siete Gill se va a misa · a las 19:45 el objeto se ha ido · él mismo lo contó
{a:V.a7-.2,tr:'L',draw(g,t,lt){bg(g,'B1',1.25,1.08,.62,.45,lt,10);shade(g,.4);const k2=lin(t,V.cuando-.2,V.cuando+.1);
  huge(g,'19:00',W/2,H/2-60,lin(t,V.a7,V.a7+.3)*(1-k2),220,'#fff');rbox(g,'Gill se va… a misa',W/2,H/2+110,lin(t,V.misa-.6,V.misa-.2)*(1-k2),62);
  huge(g,'19:45',W/2,H/2-60,k2,220,RED);rbox(g,'el objeto se ha ido',W/2,H/2+110,lin(t,V.ido-.3,V.ido),62);kick(g,'él mismo lo contó sin esconderlo',W/2,950,lin(t,V.mismo,V.mismo+.3),28);vign(g,.55)}},
// 23 · según explicó años después: pensó que sería un aparato nuevo, quizá americano · no era motivo para saltarse la misa
{a:V.explico-.6,tr:'Z',draw(g,t,lt){bgBlur(g,'B1_alt',lt,16,.6);stamp(g,'SEGÚN EXPLICÓ AÑOS DESPUÉS',W/2,200,-.03,lin(t,V.explico-.4,V.explico),46);
  swapBox(g,[[V.aparato-.6,'pensó que podía ser un aparato nuevo'],[V.amer,'quizá americano'],[V.saltarse-.8,'y no le pareció motivo para saltarse la misa']],t,W/2,H/2+40,58);vign(g,.55)}},
// 24 · el informe llega a las autoridades australianas, a los archivos de la Fuerza Aérea y da la vuelta al mundo
{a:V.nosequedo-.1,tr:'L',draw(g,t,lt){const kw=lin(t,V.vuelta-.3,V.vuelta+1.2);const c=wLerp(wLerp(wcam(3500,1330,4),wcam(3470,1450,3),lin(lt,0,3)),wcam(1920,1000,.5),kw);auMap(g,c,{red:1,png:1});const [bx,by]=c.P(...BOI),[cx,cy]=c.P(...CAN);
  pinC(g,bx,by,1);const kc=lin(t,V.llego-.2,V.llego+.6);pinC(g,cx,cy,kc,'#fff');thread(g,[[bx,by],[(cx+bx)/2+120,(cy+by)/2],[cx,cy]],kc);
  if(kw>0)[[939.6,638.3],[1906,472.6],[1883.2,620.8],[3317.3,675.8],[2017.7,488.2],[1408.8,1324.8]].forEach(([x,y],i)=>{const [px,py]=c.P(x,y),k=cl(kw*6-i);pinC(g,px,py,k,'#fff');thread(g,[[cx,cy],[(cx+px)/2,(cy+py)/2-200],[px,py]],k)});
  swapBox(g,[[V.nosequedo,'el caso no se quedó en la selva'],[V.llego-.3,'llegó a las autoridades australianas'],[V.fuerza-.6,'a los archivos de la Fuerza Aérea'],[V.vuelta-.3,'y dio la vuelta al mundo']],t,W/2,960,54);vign(g,.45)}},
// 25 · momento de honestidad
{a:V.honest-.15,tr:'U',draw(g,t,lt){bgDark(g,t,'30,30,34');huge(g,'MOMENTO DE HONESTIDAD',W/2,H/2,lin(lt,.05,.35),120,'#fff');vign(g,.5)}},
// 26 · Donald Menzel, astrónomo de Harvard: Venus, miopía y astigmatismo, los demás le siguieron la corriente
{a:V.astro-.1,tr:'L',draw(g,t,lt){bgDark(g,t,'18,22,32');const kv=lin(t,V.venus-.3,V.venus+.3);const kf=1-lin(t,V.venus-.4,V.venus-.1);
  ficha(g,'Donald Menzel','astrónomo de Harvard',W/2,480,lin(t,V.menzel-.4,V.menzel+.1)*kf,{head:'Escéptico'});kick(g,'el gran escéptico de los ovnis de la época',W/2,760,lin(t,V.esceptico,V.esceptico+.3)*kf,26);
  if(kv>0){for(let i=0;i<120;i++){g.fillStyle=`rgba(255,255,255,${.5*kv*rnd(i*2.2)})`;g.fillRect(rnd(i*1.3)*W,rnd(i*3.7)*H*.7,2,2)}glowDot(g,1250,330,kv)}
  {const q=lin(t,V.venus,V.venus+.4);if(q>0)tag(g,1250,330,1000,540,'el planeta Venus',q,'right')}
  swapBox(g,[[V.brillante-.4,'muy brillante esos días'],[V.miope-.3,'Gill era miope'],[V.astig-.3,'y tenía astigmatismo'],[V.corriente-1.2,'los demás le siguieron la corriente']],t,W/2,930,56);stamp(g,'SU EXPLICACIÓN',440,200,-.05,lin(t,V.venus,V.venus+.3),40);vign(g,.5)}},
// 27 · el problema: gafas con su graduación · había señalado a Venus por separado · Venus no tiene figuras ni responde a una linterna
{a:V.problema-.1,tr:'Z',draw(g,t,lt){bgDark(g,t,'18,22,32');for(let i=0;i<120;i++){g.fillStyle=`rgba(255,255,255,${.5*rnd(i*2.2)})`;g.fillRect(rnd(i*1.3)*W,rnd(i*3.7)*H*.7,2,2)}
  const ks=lin(t,V.senalado-.2,V.separado+.4);glowDot(g,1500,260,1);{const im=I['G8'],w=lerp(0,560,eo(ks)),h=w*im.height/im.width;if(ks>0){g.save();g.globalAlpha=ks;g.drawImage(im,520-w/2,420-h/2,w,h);g.restore()}}
  if(ks>0){title(g,'Venus',1500,170,ks,44);title(g,'el objeto',520,560,ks,44);g.save();g.setLineDash([10,10]);g.strokeStyle=`rgba(255,255,255,${.6*ks})`;g.lineWidth=3;g.beginPath();g.moveTo(800,400);g.lineTo(1420,280);g.stroke();g.restore();kick(g,'otro punto del cielo',1110,300,lin(t,V.otro-.2,V.otro+.2),22)}
  kick(g,'Pero hay un problema',W/2,150,lin(t,V.problema,V.problema+.3)*(1-ks),28);
  swapBox(g,[[V.gafas-.3,'Gill llevaba gafas con su graduación correcta'],[V.invest-.3,'según un investigador que estuvo allí'],[V.senalado-.3,'había señalado a Venus por separado'],[V.venus2,'y Venus no tiene figuras en la cubierta'],[V.linterna2-.6,'ni responde a una linterna']],t,W/2,920,52);vign(g,.5)}},
// 28 · catorce años después, Allen Hynek vuelve a entrevistar a Gill y a seis testigos: todos mantenían lo mismo
{a:V.catorce-.1,tr:'L',draw(g,t,lt){bgDark(g,t,'32,32,36');const yr=Math.round(lerp(1959,1973,eio(lin(t,V.catorce,V.catorce+.8))));huge(g,String(yr),W/2,170,lin(t,V.catorce,V.catorce+.3),120,'#fff');
  ficha(g,'J. Allen Hynek','astrónomo · Fuerza Aérea de EE. UU.',W/2,480,lin(t,V.hynek-.4,V.hynek+.1),{head:'Investigador',w:760});
  rbox(g,'vuelve a entrevistar a Gill y a seis testigos',W/2,800,lin(t,V.entrev-.2,V.entrev+.2)*(1-lin(t,V.mant-.3,V.mant)),52);stamp(g,'TODOS MANTENÍAN LO MISMO',W/2,820,-.04,lin(t,V.mant,V.mant+.3),64);vign(g,.5)}},
// 29 · a día de hoy: de los pocos casos con decenas de testigos que vieron a la tripulación · el único en que les saludó
{a:V.hoy2-.1,tr:'Z',draw(g,t,lt){bg(g,'B3',1.18,1.04,.52,.25,lt,8);shade(g,.15);kick(g,'A día de hoy',W/2,780,lin(t,V.hoy2,V.hoy2+.3)*(1-lin(t,V.unico-.4,V.unico-.1)),28);
  rbox(g,'decenas de testigos vieron a la tripulación',W/2,870,lin(t,V.tripu-.8,V.tripu-.4)*(1-lin(t,V.unico-.4,V.unico-.1)),56);huge(g,'Y LES SALUDÓ',W/2,H/2,lin(t,V.saludo-.6,V.saludo-.2),150,'#fff');kick(g,'el único caso en el que, según ellos',W/2,H/2-110,lin(t,V.unico,V.unico+.3),28);vign(g,.5)}},
// 30 · en Boianai se quedaron arriba, mirando · en el último caso, 34 años después, en Victoria, las figuras bajaron
{a:V.enb-.1,tr:'L',draw(g,t,lt){const k2=lin(t,V.ultimo-.3,V.ultimo+.3);if(k2<1){const c=cam3([0,1000,0],2.25,.18,3000,1300);const b=clear3(g,c,{ufo:[0,1400,-600],w:1500});figGlow(g,b,4,t,1-k2);
   swapBox(g,[[V.enb,'en Boianai las figuras se quedaron arriba'],[V.mirar-.5,'y se limitaron a mirar']],t,W/2,940,54)}
  if(k2>0){g.save();g.globalAlpha=k2;const c=wLerp(wcam(3520,1290,3),wcam(3385,1598,9),lin(t,V.ultimo,V['34']+1.2));auMap(g,c,{red:1,png:1});const [bx,by]=c.P(...BOI),[dx,dy]=c.P(...DAN);pinC(g,bx,by,1,'#fff');pinC(g,dx,dy,lin(t,V.vic-.3,V.vic+.2));pulse(g,dx,dy,t,1);
   const yr=Math.round(lerp(1959,1993,eio(lin(t,V['34']-.2,V['34']+1))));huge(g,String(yr),W/2,140,1,120,'#fff');kick(g,'otra vez en el estado de Victoria',W/2,235,lin(t,V.vic-.3,V.vic),26);g.restore()}
  vign(g,.45)}},
// 31 · las figuras bajaron · y fueron hacia la gente
{a:V.bajaron-.4,tr:'Z',draw(g,t,lt){bgDark(g,t,'14,14,18');const u=lin(lt,0,3.5);[['G10a',-380,.0],['G10c',0,.15],['G10b',380,.3]].forEach(([n,dx,d])=>{const k=lin(t,V.bajaron-.2+d,V.bajaron+.4+d);if(k<=0)return;const im=I[n],h=lerp(620,900,eio(u)),w=h*im.width/im.height;g.save();g.globalAlpha=k*.95;g.filter='brightness(.55)';g.drawImage(im,W/2+dx*lerp(1,1.25,u)-w/2,H-80-h+lerp(40,0,k),w,h);g.restore()});
  rbox(g,'las figuras bajaron',W/2,140,lin(t,V.bajaron-.2,V.bajaron+.1)*(1-lin(t,V.gente-.3,V.gente)),60);rbox(g,'y fueron hacia la gente',W/2,140,lin(t,V.gente-.2,V.gente+.1),60);vign(g,.7)}}
];
// punto brillante (Venus)
function glowDot(g,x,y,k){if(k<=0)return;g.save();g.globalAlpha=k;g.globalCompositeOperation='screen';const gr=g.createRadialGradient(x,y,0,x,y,90);gr.addColorStop(0,'rgba(255,255,240,1)');gr.addColorStop(.15,'rgba(255,250,220,.8)');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.fillRect(x-90,y-90,180,180);g.restore()}

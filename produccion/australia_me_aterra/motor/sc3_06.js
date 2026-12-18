// CIERRE · recap en el mapa + «Tú decides.» con logo · 61,3 s de voz + 4 s de cola · escenas a mano
let _qi=0;const Q=(ph,d=0)=>{const i=FIND(ph,_qi);_qi=i;return TT(i)+d};
const V={};[
 ['fam','Una familia'],['gran','Un granjero'],['cole','Un colegio entero'],['38','Treinta y ocho personas'],['dos','Y dos coches'],
 ['cinco','Cinco casos'],['34','Treinta y cuatro'],['1959','cincuenta y nueve'],['1993','noventa y tres'],
 ['todos','Y en todos'],['nunca','nunca fue'],['sola','persona sola'],
 ['madre','Una madre'],['camion','Un granjero y un camionero'],['alumnos','Cientos de alumnos'],['firmas','veinticinco firmas'],['grupos','Dos grupos'],
 ['fijate','fijate en otra cosa'],['pruebas','las pruebas'],['medias','a medias'],
 ['polvo','Un polvo'],['arcilla','arcilla'],['suelo','Un suelo'],['result','resultados'],['grab','Una grabacion'],['aparece','no aparece'],['informe','Un informe'],['publico','se publico'],
 ['unos','Para unos'],['equiv','se equivocan'],['otros','Para otros'],['miedo','el miedo'],['memoria','la memoria'],['mismo','lo mismo'],
 ['tu','Tu decides']
].forEach(([k,ph])=>V[k]=Q(ph));
const HITS={big:[V.fam,V.cinco,V.nunca,V.tu],stamps:[V.arcilla,V.result,V.aparece,V.publico],notes:[V.gran,V.cole,V['38'],V.dos]};
// los cinco casos en el mapa: punto, foto y texto (sin menores: «una familia»)
const CASOS=[
 {p:AUP.nul,n:'K2',txt:'una familia en la carretera más recta del mundo',t:'fam',cam:[3254,1515,4.2]},
 {p:AUP.ro,n:'R4',txt:'un granjero ante un depósito vacío',t:'gran',cam:[3393,1605,9]},
 {p:AUP.we,n:'W3',txt:'un colegio entero mirando al cielo',t:'cole',cam:[3378,1603,9]},
 {p:AUP.bo,n:'B4',txt:'38 personas saludando en la selva',t:'38',cam:[3531,1255,6]},
 {p:AUP.da,n:'C4',txt:'dos coches de desconocidos en Dandenong',t:'dos',cam:[3381,1602,9]}];
const ALL=wcam(3520,1440,1.7);
function mapCam(t){let c=wcam(3200,1450,1.1);for(let i=0;i<CASOS.length;i++){const C=CASOS[i],t0=V[C.t];const [x,y,s]=C.cam;
  const cc=wcam(x+(960-560)/s,y,s);if(t>=t0-.5)c=wLerp(c,cc,lin(t,t0-.5,t0+.4))}return c}
function pins(g,c,t,n,kk=1){const pts=CASOS.slice(0,n).map(C=>c.P(...C.p));thread(g,pts,lin(t,V[CASOS[Math.max(1,n-1)].t]-.4,V[CASOS[Math.max(1,n-1)].t]+.3)*kk);
  CASOS.slice(0,n).forEach((C,i)=>{const [x,y]=c.P(...C.p);pinC(g,x,y,lin(t,V[C.t]-.3,V[C.t])*kk)})}
const SC=[
// 0 · los cinco casos, uno a uno, sobre el mapa (cada uno con su foto)
{a:0,tr:null,draw(g,t,lt){const c=mapCam(t);auMap(g,c,{red:1,png:lin(t,V['38']-.6,V['38']),dim:.25});
  const n=CASOS.filter(C=>t>=V[C.t]-.3).length;pins(g,c,t,n);
  CASOS.forEach((C,i)=>{const t0=V[C.t],t1=i<4?V[CASOS[i+1].t]-.25:V.cinco-.25;const k=lin(t,t0-.1,t0+.35)*(1-lin(t,t1-.2,t1));
   if(k>0){frameCard(g,C.n,1320,430,760,i%2?.02:-.02,k,{dx:300,z:lerp(1.04,1.12,lin(t,t0,t1))});rbox(g,C.txt,1320,870,k,42)}});vign(g,.45)}},
// 1 · cinco casos · 34 años · 1959 → 1993
{a:V.cinco-.2,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(3520,1440,2.6),ALL,lin(lt,0,1.4));auMap(g,c,{red:1,png:1,dim:.5});
  const pts=CASOS.map(C=>c.P(...C.p));thread(g,pts,1);pts.forEach(([x,y])=>pinC(g,x,y,1));
  title(g,'5 CASOS',1450,430,lin(t,V.cinco,V.cinco+.3),120);
  const ky=lin(t,V['34']-.1,V['34']+.3);if(ky>0){const yr=Math.round(lerp(1959,1993,eio(lin(t,V['1959'],V['1993']+.2))));
   kick(g,'34 años',1450,560,ky,30);title(g,'1959 → '+(t<V['1959']?'····':yr),1450,660,ky,84)}vign(g,.5)}},
// 2 · en todos: nunca fue una persona sola (una silueta que se multiplica)
{a:V.todos-.15,tr:'U',draw(g,t,lt){bgDark(g,t,'36,36,42');kick(g,'en todos',W/2,150,lin(t,V.todos,V.todos+.3),30);
  cut(g,'G12b',W/2,H-40,620,{a:eo(lin(lt,0,.5)),glow:'rgba(200,225,255,.6)'});
  [['G12a',-430,560,0],['G12c',430,560,1],['G12a',-760,480,1],['G12c',760,480,0]].forEach(([n,dx,h,fl],i)=>{const k=eo(lin(t,V.nunca+i*.12,V.nunca+.35+i*.12));if(k>0)cut(g,n,W/2+dx*k,H-40,h,{a:k,flip:fl,glow:'rgba(200,225,255,.5)'})});
  rbox(g,'nunca una sola persona',W/2,250,lin(t,V.nunca,V.nunca+.35),64);vign(g,.5)}},
// 3 · los testigos de cada caso, sobre su propia foto
{a:V.madre-.2,tr:'L',draw(g,t,lt){const L=[[V.madre,'K2','una familia'],[V.camion,'R4','un granjero y un camionero'],[V.alumnos,'W3','cientos de alumnos'],[V.firmas-.9,'B4','un sacerdote y 25 firmas'],[V.grupos,'C4','dos grupos que no se conocían']];
  let i=0;L.forEach((l,j)=>{if(t>=l[0]-.25)i=j});const p=L[i];bg(g,p[1],1.06,1.14,.5,.5,t-p[0]+.25,3);shade(g,.45);
  const kn=lin(t,p[0]-.25,p[0]);if(kn<1){g.fillStyle=`rgba(255,255,255,${.18*(1-kn)})`;g.fillRect(0,0,W,H)}
  kick(g,'los testigos',W/2,H-250,lin(lt,0,.3),28);swapBox(g,L.map(l=>[l[0]-.2,l[2]]),t,W/2,H-170,58);
  [0,1,2,3,4].forEach(j=>{const x=W/2-160+j*80;g.fillStyle=j<=i?RED:'rgba(255,255,255,.25)';g.beginPath();g.arc(x,H-80,j===i?11:8,0,7);g.fill()});vign(g,.5)}},
// 4 · y otra cosa que se repite: las pruebas se quedaron a medias
{a:V.fijate-.15,tr:'Z',draw(g,t,lt){bgDark(g,t,'30,30,36');kick(g,'y otra cosa que se repite',W/2,H/2-110,lin(t,V.fijate,V.fijate+.3),32);
  title(g,'las pruebas que podían cerrarlo',W/2,H/2-10,lin(t,V.pruebas,V.pruebas+.35),66);rbox(g,'se quedaron a medias',W/2,H/2+100,lin(t,V.medias-.3,V.medias+.1),58);vign(g,.5)}},
// 5 · un polvo que resultó ser arcilla (recorte real: Port Lincoln Times)
{a:V.polvo-.15,tr:'U',draw(g,t,lt){doc(g,'D2',t,lt,{rot:.015,keys:[[V.polvo,1240,400,1.3],[V.arcilla+.6,1240,420,1.9]],hl:[[V.polvo+.3,1108,1370,405,20],[V.polvo+.6,1108,1370,423,20]],src:'PORT LINCOLN TIMES · 21 DE ENERO DE 1988'});
  stamp(g,'ARCILLA',W/2+420,H/2+260,-.06,lin(t,V.arcilla,V.arcilla+.25),80)}},
// 6 · un suelo que no dio resultados
{a:V.suelo-.15,tr:'L',draw(g,t,lt){bg(g,'W4',1.05,1.16,.5,.6,lt,3);shade(g,.4);kick(g,'el suelo del campo',W/2,180,lin(t,V.suelo,V.suelo+.3),30);
  stamp(g,'SIN RESULTADOS',W/2,H/2+80,-.05,lin(t,V.result-.2,V.result+.1),86);vign(g,.55)}},
// 7 · una grabación de televisión que ya no aparece
{a:V.grab-.15,tr:'L',draw(g,t,lt){bg(g,'W1',1.04,1.12,.5,.5,lt,3);shade(g,.3);
  {const k=lin(t,V.aparece-.3,V.aparece+.3);if(k>0){g.fillStyle=`rgba(0,0,0,${.55*k})`;g.fillRect(0,0,W,H);for(let i=0;i<260*k;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.25})`;g.fillRect(Math.random()*W,Math.random()*H,3+Math.random()*30,2)}}}
  kick(g,'la grabación de la televisión',W/2,180,lin(t,V.grab,V.grab+.3),30);stamp(g,'NO APARECE',W/2,H/2+60,-.04,lin(t,V.aparece-.1,V.aparece+.2),96);vign(g,.55)}},
// 8 · un informe que nunca se publicó
{a:V.informe-.15,tr:'L',draw(g,t,lt){bgBlur(g,'C4',lt,16,.62);kick(g,'el informe con las pruebas',W/2,H/2-120,lin(t,V.informe,V.informe+.3),30);
  stamp(g,'NUNCA SE PUBLICÓ',W/2,H/2+10,-.04,lin(t,V.publico-.1,V.publico+.2),96);vign(g,.55)}},
// 9 · para unos: tantos testigos a la vez no se equivocan
{a:V.unos-.2,tr:'Z',draw(g,t,lt){const c=wLerp(ALL,wcam(3520,1440,1.9),lin(lt,0,3.5));auMap(g,c,{red:1,png:1,dim:.5});
  const pts=CASOS.map(C=>c.P(...C.p));thread(g,pts,1);pts.forEach(([x,y],i)=>{pinC(g,x,y,1);const k=lin(t,V.unos+.6+i*.25,V.unos+.9+i*.25);if(k>0){g.save();g.globalAlpha=.35*k;g.fillStyle='#fff';g.beginPath();g.arc(x,y,30+60*k,0,7);g.fill();g.restore()}});
  kick(g,'para unos',1450,430,lin(t,V.unos,V.unos+.3),32);rbox(g,'tantos testigos no se equivocan',1450,520,lin(t,V.unos+.5,V.unos+.9),44);vign(g,.5)}},
// 10 · para otros: el miedo, la noche y la memoria
{a:V.otros-.2,tr:'L',draw(g,t,lt){bg(g,'K1',1.08,1.2,.5,.5,lt,6,lerp(2,14,lin(t,V.memoria,V.mismo)));shade(g,.5);
  kick(g,'para otros',W/2,H/2-120,lin(t,V.otros,V.otros+.3),32);swapBox(g,[[V.miedo-.1,'el miedo'],[V.noche??(V.miedo+.6),'el miedo, la noche'],[V.memoria-.1,'el miedo, la noche y la memoria']],t,W/2,H/2-20,64);
  title(g,'pueden convencer a un grupo entero',W/2,H/2+100,lin(t,V.memoria+.7,V.memoria+1.1),44);vign(g,.55)}},
// 11 · Tú decides. + logo
{a:V.tu-.25,tr:'Z',draw(g,t,lt){g.fillStyle='#050505';g.fillRect(0,0,W,H);bigT(g,'Tú decides.',H/2,lin(t,V.tu,V.tu+.3)*(1-lin(t,V.tu+1.5,V.tu+1.9)),140);
  const kl=lin(t,V.tu+1.8,V.tu+2.6);if(kl>0){const l=I.LOGO,s=lerp(.94,1,eo(kl));g.save();g.globalAlpha=kl;g.drawImage(l,W/2-260*s,H/2-330*s,520*s,520*s);g.restore();
   kick(g,'tirando del hilo',W/2,H/2+260,lin(t,V.tu+2.3,V.tu+2.8),40)}
  const fo=lin(t,V.tu+4.2,V.tu+4.9);if(fo>0){g.fillStyle=`rgba(0,0,0,${fo})`;g.fillRect(0,0,W,H)}vign(g,.4)}},
];

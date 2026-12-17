// INTRO v3 (a mano) · 58,2 s · un plano cada 1,5-4 s, todo anclado a la voz
const HITS={big:[0.15,9.44,15.24,17.28,40.04,52.64],stamps:[13.6,44.4],notes:[]};
function carousel3(g,t,lt,names,k){const N=names.length,R=640;const rot=-lt*.6;const arr=names.map((n,i)=>{const a=rot+i/N*Math.PI*2;return{n,z:Math.cos(a),x:Math.sin(a)}}).sort((p,q)=>p.z-q.z);
 for(const c of arr){const s=lerp(.55,1.05,(c.z+1)/2)*lerp(.6,1,eo(k));const im=I[c.n];const w=540*s,h=w*9/16;g.save();g.globalAlpha=cl(k*2)*lerp(.35,1,(c.z+1)/2);g.translate(W/2+c.x*R*eo(k),H/2+90);
  g.transform(1,c.x*.12,0,1,0,0);g.scale(Math.max(.25,Math.cos(Math.asin(cl(c.x,-1,1))*.6)),1);g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=40;g.fillStyle='#ece7dc';g.fillRect(-w/2-12,-h/2-12,w+24,h+24);g.shadowColor='transparent';
  const sc=Math.max(w/im.width,h/im.height);g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();g.drawImage(im,-im.width*sc/2,-im.height*sc/2,im.width*sc,im.height*sc);g.restore()}}
// plano de expediente: foto enmarcada que entra sobre su propio fondo desenfocado
function caseCard(g,t,lt,n,num,txt,t0,o={}){bgBlur(g,n,lt,18,.55);const k=lin(lt,0,.45);const kn=o.n2?lin(t,o.t2,o.t2+.4):0;
 frameCard(g,n,W/2,455,1060,num%2?-.025:.025,k,{dx:num%2?-500:500,z:lerp(1.04,1.12,lin(lt,0,4)),n2:o.n2,k2:kn});
 kick(g,'Expediente '+num+'/5',W/2,840,lin(lt,.1,.4),26);
 if(o.alt)swapBox(g,[[t0,txt],[o.t2,o.alt]],t,W/2,925,52);else rbox(g,txt,W/2,925,lin(t,t0,t0+.4),52);vign(g,.5)}
const SC=[
// 0 · la miniatura en VHS: «Enero de 1988»
{a:0,tr:null,draw(g,t,lt){bg(g,'mini',1.22,1.04,.62,.45,lt,2.6,lerp(14,0,eo(lin(lt,0,.5))));shade(g,.2);vhs(g,t);
  kick(g,'Australia',520,440,lin(t,.15,.45),30);title(g,'Enero 1988',520,530,lin(t,.15,.5),104);flash(g,t,0,.5,.4);vign(g,.6)}},
// 1 · una carretera recta en mitad del desierto (empuje por la carretera con matorrales en primer plano)
{a:2.55,tr:'Z',draw(g,t,lt){bg(g,'K1',1.06,1.5,.5,.6,lt,3.3);shade(g,.1);const p=eo(lin(lt,0,3.3));
  cut(g,'G19c',lerp(260,-200,p),H+40,lerp(380,640,p),{sh:0});cut(g,'G19b',lerp(1640,2150,p),H+40,lerp(330,600,p),{sh:0,flip:true});
  kick(g,'Una carretera recta',W/2,170,lin(t,2.64,2.94),30);rbox(g,'en mitad del desierto',W/2,250,lin(t,3.84,4.2),64);vign(g,.55)}},
// 2 · las cuatro de la madrugada
{a:5.68,tr:'L',draw(g,t,lt){bgBlur(g,'K2',lt,10,.5);const k=lin(t,5.76,6.0);g.save();camWrap(g,0,0,lerp(1.08,1,eo(lin(lt,0,1.6))));
  huge(g,Math.floor(t*2)%2?'04:00':'04 00',W/2,H/2-40,k,250,'#fff');kick(g,'de la madrugada',W/2,H/2+110,lin(t,6.64,6.9),34);g.restore();vign(g,.6)}},
// 3 · una madre y sus tres hijos (el coche cruzando)
{a:7.44,tr:'U',draw(g,t,lt){const v=bg(g,'K2',1.12,1.75,.48,.61,lt,2.2,lerp(8,0,eo(lin(lt,0,.4))));shade(g,.12);const [cx,cy]=v.P(.48,.61);
  g.save();g.globalCompositeOperation='screen';const r=v.S(60)*(1+.15*Math.sin(t*7));const gr=g.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,'rgba(255,40,30,.35)');gr.addColorStop(1,'rgba(255,0,0,0)');g.fillStyle=gr;g.fillRect(cx-r,cy-r,r*2,r*2);g.restore();
  kick(g,'Una madre',W/2,140,lin(t,7.52,7.82),32);rbox(g,'y sus tres hijos',W/2,220,lin(t,8.4,8.75),64);vign(g,.55)}},
// 4 · solos, a cientos de kilómetros
{a:9.36,tr:'Z',draw(g,t,lt){bg(g,'K1',1.55,1.05,.5,.6,lt,3.7);shade(g,.3);coldGrade(g,.4);
  huge(g,'SOLOS',W/2,H/2-60,lin(t,9.44,9.7),200,'#fff');kick(g,'a cientos de km del pueblo más cercano',W/2,H/2+90,lin(t,10.32,10.6),30);vign(g,.6)}},
// 5 · según ellos algo se posa sobre el techo del coche
{a:13.05,tr:'L',draw(g,t,lt){const [dx,dy]=shk(t,15.24,.6,26);g.save();camWrap(g,dx,dy,1.03);const v=bg(g,'K3',1.12,1.34,.36,.45,lt,4);shade(g,.1);
  const [ex,ey]=v.P(.405,.415);egg(g,ex,ey,v.S(34),.9,t);g.restore();
  stamp(g,'SEGÚN ELLOS',1500,200,.05,lin(t,13.6,13.9),46);kick(g,'algo se posa',W/2,860,lin(t,14.64,14.94),32);rbox(g,'sobre el techo del coche',W/2,940,lin(t,15.92,16.3),60);
  flash(g,t,15.24,.35,.3);vign(g,.55)}},
// 6 · y lo levanta del asfalto (capas: haz de luz, coche que sube y vibra, polvo)
{a:16.98,tr:null,draw(g,t,lt){const [dx,dy]=shk(t,17.0,1.9,10);g.save();camWrap(g,dx,dy,lerp(1.04,1.12,lin(lt,0,2)));bgBlur(g,'K4',lt,7,.5);
  beam(g,W/2,-40,940,240,820,eo(lin(lt,0,.4)),t);dust(g,W/2,960,t,17.1,1);const lift=lerp(0,190,eio(lin(t,17.28,18.6)));car(g,W/2,960,900,{lift,rot:Math.sin(t*31)*.006});g.restore();
  title(g,'lo levanta del asfalto',W/2,140,lin(t,17.28,17.6),78);flash(g,t,16.98,.6,.3);vign(g,.55)}},
// 7 · Australia: enorme, vacía y oscura
{a:18.88,tr:'Z',draw(g,t,lt){const c=wLerp(wcam(2900,1300,.9),AUCAM,lin(lt,0,2.2));auMap(g,c,{red:lin(lt,.5,1.1),dim:.55*lin(t,21.68,22.4)});
  kick(g,'Australia',W/2,140,lin(t,18.96,19.3),34);swapBox(g,[[19.76,'enorme'],[20.72,'vacía'],[21.68,'y de noche'],[23.2,'de las más oscuras del planeta']],t,W/2,225,62);vign(g,.5)}},
// 8 · pero lo que me aterra no es eso
{a:24.55,tr:'U',draw(g,t,lt){bgBlur(g,'K2',lt,16,.6);kick(g,'Pero lo que me aterra de este país',W/2,H/2-70,lin(t,24.62,24.95),36);rbox(g,'no es eso',W/2,H/2+30,lin(t,26.24,26.6),96);vign(g,.55)}},
// 9 · casi nunca hay un solo testigo (una silueta que se multiplica)
{a:27.18,tr:'L',draw(g,t,lt){bgDark(g,t,'36,36,42');const k0=eo(lin(lt,0,.5));cut(g,'G12b',W/2,H-40,640,{a:k0,glow:'rgba(200,225,255,.6)'});
  [['G12a',-430,560,0],['G12c',430,560,1],['G12a',-760,480,1],['G12c',760,480,0]].forEach(([n,dx,h,fl],i)=>{const k=eo(lin(t,31.6+i*.12,31.95+i*.12));if(k>0)cut(g,n,W/2+dx*k,H-40,h,{a:k,flip:fl,glow:'rgba(200,225,255,.5)'})});
  kick(g,'En sus casos más famosos',W/2,150,lin(t,28.88,29.2),30);rbox(g,'casi nunca hay un solo testigo',W/2,235,lin(t,30.36,30.75),60);vign(g,.5)}},
// 10-14 · los cinco expedientes
{a:32.8,tr:'Z',draw(g,t,lt){caseCard(g,t,lt,'K4',1,'una familia entera',33.12)}},
{a:34.32,tr:'L',draw(g,t,lt){caseCard(g,t,lt,'R2',2,'una granja con las vacas enloquecidas',34.64)}},
{a:36.72,tr:'L',draw(g,t,lt){caseCard(g,t,lt,'W2',3,'cientos de alumnos y profesores',36.8)}},
{a:39.98,tr:'L',draw(g,t,lt){bg(g,'B4',1.08,1.22,.5,.5,lt,6);const kb=lin(t,42.84,43.4);if(kb>0){g.save();g.globalAlpha=kb;bg(g,'B3',1.04,1.18,.5,.45,t-42.84,3);g.restore()}shade(g,.2);
  kick(g,'Expediente 4/5',W/2,130,lin(lt,0,.3),26);const kc=lin(t,40.04,40.5)*(1-lin(t,42.5,42.84));countUp(g,0,38,'',W/2,H/2-30,kc,300,'#fff');
  swapBox(g,[[41.28,'personas que saludan a unas figuras'],[44.4,'y las figuras les devuelven el saludo']],t,W/2,930,54);stamp(g,'SEGÚN LOS TESTIGOS',1480,300,.05,lin(t,44.4,44.7),42);vign(g,.55)}},
{a:45.72,tr:'L',draw(g,t,lt){caseCard(g,t,lt,'C5',5,'siluetas de casi tres metros',46.88,{n2:'C4',t2:50.0,alt:'que vieron a la vez dos coches'})}},
// 15 · cinco expedientes (carrusel)
{a:52.55,tr:'Z',draw(g,t,lt){bgDark(g,t);carousel3(g,t,lt,['K4','R3','W2','B2','C5'],lin(lt,0,.6));huge(g,'5',W/2,170,lin(t,52.64,52.9),150);kick(g,'Expedientes',W/2,270,lin(t,53.04,53.3),30);vign(g,.4)}},
// 16 · ninguno lo vivió una persona sola
{a:54.0,tr:'U',draw(g,t,lt){bg(g,'B2',1.15,1.04,.5,.35,lt,3,6);shade(g,.35);const k=eo(lin(lt,0,.5));cut(g,'G11',W/2,H+30,lerp(560,600,lin(lt,0,2.6)),{a:k,sh:0});
  kick(g,'Ninguno lo vivió',W/2,150,lin(t,54.08,54.4),32);rbox(g,'una persona sola',W/2,235,lin(t,55.28,55.65),72);vign(g,.55)}},
// 17 · vamos a tirar del hilo (como en Brasil, Rusia y Abducciones)
{a:56.76,tr:'Z',draw(g,t,lt){bgDark(g,t);const k=lin(lt,0,1.2);g.save();g.strokeStyle='#e3121b';g.lineWidth=5;g.shadowColor='rgba(255,0,0,.9)';g.shadowBlur=18;g.beginPath();g.moveTo(0,H/2+70);g.lineTo(W*eo(k),H/2+70);g.stroke();g.restore();
  kick(g,'Vamos a tirar del hilo',W/2,H/2-20,lin(lt,0,.4),40);vign(g,.4)}},
];

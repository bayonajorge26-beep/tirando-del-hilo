// INTRO v2 · «Las Abducciones Me Aterran…» · 33 s de voz · estilo de la serie (motor de Rusia)
// Tiempos de la voz (eleven_v4, YT Hilo), en segundos
const V={fen:.32,mundo:2.36,br:3.12,br_y:3.92,us:6.0,us_y:7.12,ar:9.66,gb:10.11,au:11.04,gente:12.24,nada:13.6,paises:14.32,ver:16.0,segun:17.07,exact:18.32,mismo:19.28,
 luz:20.16,cielo:20.64,nave:21.48,seres:22.40,llevan:23.12,horas:23.92,desap:24.48,reloj:25.28,llaman:26.24,abd:26.72,hoy:27.80,cinco:28.32,ultimo:29.52,familia:30.40,vamos:31.68,hilo:32.56,fin:33.04};
// ---------- mapa del mundo con el mismo estilo que el de Rusia
const PW={};function wp(id){return PW[id]||(PW[id]=new Path2D(MWW[id]))}
function wcam(x,y,s){return{x,y,s,P:(px,py)=>[W/2+(px-x)*s,H/2+(py-y)*s]}}
function wLerp(a,b,k){const e=eio(cl(k));const s=Math.exp(lerp(Math.log(a.s),Math.log(b.s),e));return wcam(lerp(a.x,b.x,e),lerp(a.y,b.y,e),s)}
function worldMap(g,c,red={}){g.fillStyle='#06080b';g.fillRect(0,0,W,H);const gr=g.createRadialGradient(W/2,H/2,100,W/2,H/2,1100);gr.addColorStop(0,'rgba(90,6,6,.30)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.save();g.strokeStyle='rgba(255,255,255,.035)';g.lineWidth=1;g.beginPath();for(let x=0;x<W;x+=80){g.moveTo(x,0);g.lineTo(x,H)}for(let y=0;y<H;y+=80){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();g.restore();
 g.save();g.translate(W/2,H/2);g.scale(c.s,c.s);g.translate(-c.x,-c.y);
 g.fillStyle='#17191d';g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=1.2/c.s;for(const id in MWW){const p=wp(id);g.fill(p);g.stroke(p)}
 for(const [id,a] of Object.entries(red)){if(a<=0)continue;const p=wp(id);g.globalAlpha=a;const rg=g.createLinearGradient(c.x-800,c.y-500,c.x+800,c.y+500);rg.addColorStop(0,'#c81818');rg.addColorStop(1,'#5e0505');g.fillStyle=rg;g.fill(p);
  g.strokeStyle='rgba(255,140,140,.8)';g.lineWidth=7/c.s;g.globalAlpha=.25*a;g.stroke(p);g.globalAlpha=a;g.lineWidth=1.6/c.s;g.stroke(p)}
 g.restore()}
const WIDE=wcam(1920,1060,.52),WIDE2=wcam(1920,1000,.58);
const STOPS=[['br','076',V.br,1.15,'Brasil','1957'],['ma','840',V.us,1.25,'Estados Unidos','1961'],['ar','032',V.ar,1.05,'Argentina',''],['gb','826',V.gb,1.6,'Inglaterra',''],['au','036',V.au,1.0,'Australia','']];
function mapCam(t){let c=wLerp(WIDE,WIDE2,lin(t,0,3));for(const [k,,t0,s] of STOPS){const [x,y]=MWP[k];c=wLerp(c,wcam(x,y-60/s,s),lin(t,t0-.25,t0+.35))}
 return wLerp(c,WIDE,lin(t,V.gente-.1,V.gente+.9))}
function mapScene(g,t,lt){const c=mapCam(t);const red={};STOPS.forEach(([k,id,t0])=>red[id]=lin(t,t0,t0+.35));worldMap(g,c,red);
 const pts=STOPS.map(([k,,t0])=>{const [x,y]=c.P(...MWP[k]);pinC(g,x,y,lin(t,t0+.1,t0+.4));pulse(g,x,y,t,lin(t,t0+.1,t0+.4)*(1-lin(t,V.gente,V.gente+.5))*.8);return [x,y]});
 thread(g,pts,lin(t,V.gente+.6,V.ver));
 // nombre y año de cada país mientras la cámara está en él
 STOPS.forEach(([k,,t0,s,name,yr],i)=>{const t1=i<4?STOPS[i+1][2]-.15:V.gente-.1;const k1=lin(t,t0,t0+.35)*(1-lin(t,t1-.2,t1));if(k1<=0)return;const [x,y]=pts[i];
  title(g,name,x,y-140,k1,78);if(yr)kick(g,yr,x,y+70,lin(t,i===0?V.br_y:V.us_y,(i===0?V.br_y:V.us_y)+.3)*(1-lin(t,t1-.2,t1)),40)});
 // textos del arranque y del final del mapa (máximo dos a la vez)
 const kA=1-lin(t,V.br-.3,V.br);kick(g,'Hay un fenómeno',W/2,H/2-70,lin(t,.1,.4)*kA,34);rbox(g,'que se repite por todo el mundo',W/2,H/2+10,lin(t,1.0,1.4)*kA,60);
 const kB=lin(t,V.gente,V.gente+.3)*(1-lin(t,V.paises-.2,V.paises));kick(g,'Gente que no se conoce',W/2,150,kB,30);rbox(g,'de nada',W/2,230,lin(t,V.nada,V.nada+.3)*(1-lin(t,V.paises-.2,V.paises)),56);
 const kC=lin(t,V.paises,V.paises+.3);kick(g,'En países que',W/2,150,kC,30);rbox(g,'no tienen nada que ver',W/2,230,lin(t,15.1,15.5),56);
 vign(g,.5)}
function carousel(g,t,lt,names,k){const N=names.length,R=620;const rot=-lt*.55;const arr=names.map((n,i)=>{const a=rot+i/N*Math.PI*2;return{n,i,z:Math.cos(a),x:Math.sin(a)}}).sort((p,q)=>p.z-q.z);
 for(const c of arr){const s=lerp(.55,1.05,(c.z+1)/2)*lerp(.6,1,eo(k));const im=I[c.n];const w=520*s,h=im.height*w/im.width;g.save();g.globalAlpha=cl(k*2)*lerp(.35,1,(c.z+1)/2);g.translate(W/2+c.x*R*eo(k),H/2+80);
  g.transform(1,c.x*.12,0,1,0,0);g.scale(Math.max(.25,Math.cos(Math.asin(cl(c.x,-1,1))*.6)),1);g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=40;g.drawImage(im,-w/2,-h/2,w,h);g.restore()}}
const SC=[
// 0 · mapa del mundo: el fenómeno, los cinco países y el hilo que los une
{a:0,tr:null,draw:mapScene},
// 1 · según ellos, cuentan lo mismo
{a:16.45,tr:'Z',draw(g,t,lt){bgBlur(g,'F3',lt,10,.5);stamp(g,'SEGÚN LOS TESTIGOS',W/2+430,H/2-170,-.06,lin(t,V.segun,V.segun+.3),50);
  kick(g,'Y todos cuentan',W/2,H/2-20,lin(t,V.exact-.4,V.exact),36);title(g,'exactamente lo mismo',W/2,H/2+70,lin(t,V.mismo-.2,V.mismo+.2),92);vign(g,.55)}},
// 2 · una luz en el cielo, una nave
{a:V.luz-.15,tr:'L',draw(g,t,lt){bg(g,'F3',1.1,1.22,.5,.5,lt,3);shade(g,.15);const k=eo(lin(lt,0,1.6));const w=lerp(520,760,eo(lin(lt,0,2)));
  g.save();g.globalAlpha=k;g.shadowColor='rgba(200,225,255,.6)';g.shadowBlur=60;const im=I.U,h=im.height*w/im.width;g.drawImage(im,W/2-w/2-120,lerp(-h,90,k),w,h);g.restore();
  kick(g,'Una luz en el cielo',W/2+330,H-250,lin(lt,0,.3),30);rbox(g,'una nave',W/2+330,H-170,lin(t,V.nave,V.nave+.35),64);vign(g,.55)}},
// 3 · unos seres que se los llevan
{a:V.seres-.2,tr:'L',draw(g,t,lt){bg(g,'F2',1.08,1.2,.5,.45,lt,2.5);shade(g,.2);
  const k=eo(lin(lt,0,.6));picGlow(g,'S2',W*.22,H+40,780*lerp(.92,1,k),k);picGlow(g,'S3',W*.80,H+40,760*lerp(.92,1,k),eo(lin(lt,.2,.8)),true);
  const fy=lerp(H*.92,H*.70,eio(lin(lt,0,2.2)));picGlow(g,'FL',W/2,fy,430,eo(lin(lt,.1,.6)));
  kick(g,'Unos seres',W/2,150,lin(lt,0,.3),30);rbox(g,'que se los llevan',W/2,230,lin(t,V.llevan-.1,V.llevan+.3),60);vign(g,.55)}},
// 4 · y horas que desaparecen del reloj
{a:V.horas-.15,tr:'Z',draw(g,t,lt){bgBlur(g,'F1',lt,12,.5);const kn=lin(t,V.horas,V.desap+.4);huge(g,'HORAS',W/2,H/2-40,cl(lt*3),190,'#fff');
  rbox(g,'que desaparecen del reloj',W/2,H/2+120,lin(t,V.desap,V.desap+.4),58);stamp(g,'SIN EXPLICACIÓN',W/2+520,H/2-210,.08,lin(t,V.reloj+.2,V.reloj+.5),50);vign(g,.55)}},
// 5 · lo llaman abducción (la escena de la miniatura)
{a:V.llaman-.2,tr:'U',draw(g,t,lt){bg(g,'F3',1.25,1.1,.6,.5,lt,2);shade(g,.1);const im=I.U,w=640,h=im.height*w/im.width;g.save();g.shadowColor='rgba(200,225,255,.6)';g.shadowBlur=60;g.drawImage(im,W*.32-w/2,70+Math.sin(t*1.4)*6,w,h);g.restore();
  picGlow(g,'FL',W*.32,lerp(H*.86,H*.80,lin(lt,0,1.6)),360,1);
  kick(g,'Lo llaman',W*.7,H/2-70,lin(lt,0,.3),34);huge(g,'ABDUCCIÓN',W*.7,H/2+30,lin(t,V.abd-.05,V.abd+.3),130);vign(g,.55)}},
// 6 · cinco expedientes (carrusel 3D como en Rusia)
{a:V.hoy-.1,tr:'L',draw(g,t,lt){bgDark(g,t);carousel(g,t,lt,['A1','A2','A3','A4','A5'],lin(lt,0,.6));huge(g,'5',W/2,170,lin(t,V.cinco-.1,V.cinco+.2),150);kick(g,'Expedientes',W/2,270,lin(t,V.cinco+.1,V.cinco+.4),30);vign(g,.4)}},
// 7 · el último, una familia entera
{a:V.ultimo-.15,tr:'Z',draw(g,t,lt){bgBlur(g,'F3',lt,14,.55);const k=eo(lin(lt,0,.5));obj(g,I.A5,W/2,H/2+40,lerp(760,820,lin(lt,0,2.2)),-.04,k);
  kick(g,'Expediente 5/5',W/2,120,lin(lt,0,.3),26);rbox(g,'el último: una familia entera',W/2,195,lin(t,V.familia-.1,V.familia+.3),56);vign(g,.5)}},
// 8 · vamos a tirar del hilo (como en Brasil y Rusia)
{a:V.vamos-.15,tr:'Z',draw(g,t,lt){bgDark(g,t);const k=lin(lt,0,1.2);g.save();g.strokeStyle='#e3121b';g.lineWidth=5;g.shadowColor='rgba(255,0,0,.9)';g.shadowBlur=18;g.beginPath();g.moveTo(0,H/2+70);g.lineTo(W*eo(k),H/2+70);g.stroke();g.restore();
  kick(g,'Vamos a tirar del hilo',W/2,H/2-20,lin(lt,0,.4),40);vign(g,.4)}},
];

// Piezas de «Australia Me Aterra…» v3 (escenas a mano). Se carga después de aus.js.
// Coordenadas reales en el mapa del mundo (Natural Earth 1, 3840x2000, mismas que mapmundi.js)
const AUP={perth:[3110.2,1527.7],mel:[3377.3,1601.3],mun:[3235.4,1526.2],nul:[3254.4,1515.8],syd:[3463,1551.9],adl:[3329,1565.2],
 b129n:[3298.5,1313.5],b129s:[3246.2,1524.6],ro:[3393.6,1605.6],we:[3378.3,1602.9],da:[3380.8,1602.2],bo:[3530.8,1254.7]};
const ESC=[1885.2,621.2]; // centro de la España peninsular
const AUCAM=wcam(3315,1505,1.85);
// cámara: temblor y empuje sobre toda la escena
function camWrap(g,dx,dy,s){g.translate(W/2+dx,H/2+dy);g.scale(s,s);g.translate(-W/2,-H/2)}
function shk(t,t0,dur=.5,amp=22){const k=1-lin(t,t0,t0+dur);if(t<t0||k<=0)return[0,0];const a=amp*k*k;return[a*(rnd(Math.floor(t*60))-.5)*2,a*(rnd(Math.floor(t*60)+7)-.5)*2]}
function flash(g,t,t0,a=.55,d=.35){const k=1-lin(t,t0,t0+d);if(t<t0||k<=0)return;g.save();g.globalCompositeOperation='screen';g.fillStyle=`rgba(255,250,235,${a*k})`;g.fillRect(0,0,W,H);g.restore()}
// la luz: un «huevo dentro de una huevera», amarillenta
function egg(g,x,y,r,a,t){if(a<=0)return;const f=1+.04*Math.sin(t*13)+.03*Math.sin(t*29);g.save();g.globalCompositeOperation='screen';g.globalAlpha=cl(a);
 let gr=g.createRadialGradient(x,y,0,x,y,r*4*f);gr.addColorStop(0,'rgba(255,236,170,.55)');gr.addColorStop(.35,'rgba(255,200,90,.18)');gr.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=gr;g.fillRect(x-r*4.2,y-r*4.2,r*8.4,r*8.4);
 gr=g.createRadialGradient(x,y-r*.1,0,x,y,r*1.05);gr.addColorStop(0,'rgba(255,255,245,1)');gr.addColorStop(.55,'rgba(255,240,180,.95)');gr.addColorStop(1,'rgba(255,210,110,0)');g.fillStyle=gr;
 g.beginPath();g.ellipse(x,y,r*.78*f,r*1.0*f,0,0,7);g.fill();
 g.globalAlpha=cl(a)*.22;g.strokeStyle='rgba(255,220,140,.9)';g.lineWidth=r*.12;g.beginPath();g.ellipse(x,y+r*.42,r*1.05,r*.32,0,0,Math.PI);g.stroke();g.restore()}
// coche (G1, mira a la izquierda) apoyado en y; o.lights: faros; o.lift: sombra que se separa
function car(g,x,y,w,o={}){const im=I.G1,h=im.height*w/im.width;const lift=o.lift||0;g.save();g.globalAlpha=o.a??1;
 const sa=cl(1-lift/400)*.7;g.fillStyle=`rgba(0,0,0,${sa})`;g.filter='blur(14px)';g.beginPath();g.ellipse(x,y-6,w*.48*(1+lift/900),h*.07,0,0,7);g.fill();g.filter='none';
 if(o.lights){g.save();g.globalCompositeOperation='screen';g.filter='blur(16px)';const hx=x-w*.47,hy=y-lift-h*.36;const gr=g.createLinearGradient(hx,0,hx-w*1.1,0);gr.addColorStop(0,'rgba(255,245,210,.55)');gr.addColorStop(1,'rgba(255,245,210,0)');g.fillStyle=gr;g.beginPath();g.moveTo(hx,hy-14);g.lineTo(hx-w*1.1,hy-120);g.lineTo(hx-w*1.1,hy+200);g.lineTo(hx,hy+18);g.closePath();g.fill();
  const r=g.createRadialGradient(hx,hy,0,hx,hy,60);r.addColorStop(0,'rgba(255,255,240,.95)');r.addColorStop(1,'rgba(255,240,200,0)');g.filter='none';g.fillStyle=r;g.fillRect(hx-60,hy-60,120,120);
  const tx=x+w*.48,ty=y-lift-h*.5;const rr=g.createRadialGradient(tx,ty,0,tx,ty,45);rr.addColorStop(0,'rgba(255,40,30,.9)');rr.addColorStop(1,'rgba(255,0,0,0)');g.fillStyle=rr;g.fillRect(tx-45,ty-45,90,90);g.restore()}
 g.translate(x,y-lift);g.rotate(o.rot||0);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=30;g.filter=o.grade||'brightness(.58) contrast(1.08) saturate(.55)';g.drawImage(im,-w/2,-h,w,h);g.filter='none';g.restore();return{top:y-lift-h,h}}
// recorte genérico con base en (x,y), sombra en el suelo
function cut(g,n,x,y,h,o={}){const im=I[n];const w=im.width*h/im.height;g.save();g.globalAlpha=o.a??1;if(o.sh!==0){g.fillStyle='rgba(0,0,0,.55)';g.filter='blur(12px)';g.beginPath();g.ellipse(x,y-4,w*.42,h*.035+6,0,0,7);g.fill();g.filter='none'}
 g.translate(x,y);if(o.flip)g.scale(-1,1);if(o.glow){g.shadowColor=o.glow;g.shadowBlur=40}if(o.f)g.filter=o.f;g.drawImage(im,-w/2,-h,w,h);g.restore();return w}
// foto con marco claro (tarjeta de expediente)
function frameCard(g,n,cx,cy,w,rot,k,o={}){if(k<=0)return;const im=I[n],h=w*9/16;const e=back(cl(k));g.save();g.globalAlpha=cl(k*3);g.translate(cx+(1-eo(cl(k)))*(o.dx||0),cy);g.rotate(rot*(2-e));g.scale(lerp(.8,1,e),lerp(.8,1,e));
 g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=60;g.shadowOffsetY=24;g.fillStyle='#ece7dc';g.fillRect(-w/2-16,-h/2-16,w+32,h+32);g.shadowColor='transparent';
 const sc=Math.max(w/im.width,h/im.height)*(o.z||1);g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();g.drawImage(im,-im.width*sc/2+(o.px||0),-im.height*sc/2+(o.py||0),im.width*sc,im.height*sc);
 if(o.n2&&o.k2>0){const i2=I[o.n2];const s2=Math.max(w/i2.width,h/i2.height)*(o.z||1);g.globalAlpha=cl(o.k2);g.drawImage(i2,-i2.width*s2/2,-i2.height*s2/2,i2.width*s2,i2.height*s2)}g.restore()}
// VHS: líneas, franjas desplazadas y bordes
function vhs(g,t,a=1){g.save();g.globalAlpha=.16*a;g.fillStyle='#000';for(let y=0;y<H;y+=3)g.fillRect(0,y,W,1);g.restore();
 const n=Math.floor(t*12);for(let i=0;i<3;i++){if(rnd(n*3+i)>.55)continue;const y=rnd(n*7+i)*H,hh=4+rnd(n+i*9)*18;g.save();g.globalAlpha=.35*a;g.fillStyle=i%2?'rgba(180,220,255,.5)':'rgba(255,255,255,.35)';g.fillRect(0,y,W,hh);g.restore()}
 g.save();g.globalAlpha=.9*a;g.font=`600 30px ${PO}`;g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';sh(g,8);if(Math.floor(t*2)%2)g.fillText('● REC',70,80);g.textAlign='right';g.fillText('JAN 1988',W-70,H-80);g.restore()}
// partículas: polvo del suelo, ceniza que cae, humo negro
function dust(g,x,y,t,t0,a=1,n=60){if(t<t0||a<=0)return;const u=t-t0;g.save();for(let i=0;i<n;i++){const r=rnd(i*3.3),s=rnd(i*5.1);const px=x+(r-.5)*900*eo(cl(u*.6+s*.2)),py=y-s*220*eo(cl(u*.5))+u*10;const rr=40+s*90;const gr=g.createRadialGradient(px,py,0,px,py,rr);gr.addColorStop(0,`rgba(170,160,140,${a*(1-cl(u/3.5))*(.10+.18*s)})`);gr.addColorStop(1,'rgba(170,160,140,0)');g.fillStyle=gr;g.fillRect(px-rr,py-rr,rr*2,rr*2)}g.restore()}
function ash(g,t,a=1,n=180){if(a<=0)return;g.save();for(let i=0;i<n;i++){const s=.5+rnd(i*1.7)*2.5;const x=(rnd(i*3.1)*W+Math.sin(t*.9+i)*40)%W,y=(rnd(i*7.3)*H+t*(25+30*s))%H;g.globalAlpha=a*(.35+.5*rnd(i*5.7));g.fillStyle=i%3?'#0c0c0c':'#2a2624';g.beginPath();g.ellipse(x,y,s*2.2,s*1.4,rnd(i)*3,0,7);g.fill()}g.restore()}
function smoke(g,t,a=1){if(a<=0)return;g.save();for(let i=0;i<9;i++){const p=rnd(i*2.7);const x=(i%2?W*.1:W*.9)+Math.sin(t*.5+i)*120+(i%2?1:-1)*t*30,y=H*(.2+p*.7);const r=380+p*300;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(8,8,8,${.6*a})`);gr.addColorStop(1,'rgba(8,8,8,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}g.restore()}
// estelas de velocidad hacia el punto de fuga
function streaks(g,cx,cy,t,a=1){if(a<=0)return;g.save();g.globalCompositeOperation='screen';for(let i=0;i<70;i++){const an=rnd(i*3.9)*Math.PI*2,p=(rnd(i*1.3)+t*1.8)%1;const r0=120+p*1400,r1=r0+120+p*500;g.strokeStyle=`rgba(255,255,255,${a*.35*p})`;g.lineWidth=1+p*3;g.beginPath();g.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0*.6);g.lineTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1*.6);g.stroke()}g.restore()}
// onda de sonido (zumbido grave / voces lentas)
function wave(g,y,t,freq,amp,a=1,col='255,255,255'){if(a<=0)return;g.save();g.strokeStyle=`rgba(${col},${a})`;g.lineWidth=5;g.shadowColor=`rgba(${col},.8)`;g.shadowBlur=18;g.beginPath();for(let x=0;x<=W;x+=6){const u=x/W;const env=Math.sin(u*Math.PI);const v=Math.sin(u*freq*Math.PI*2-t*6)*amp*env+Math.sin(u*freq*5.3-t*9)*amp*.25*env;x?g.lineTo(x,y+v):g.moveTo(x,y+v)}g.stroke();g.restore()}
// cota de medida con flechas
function dim(g,x0,y0,x1,y1,k,txt,size=70){if(k<=0)return;const e=eo(cl(k));const mx=(x0+x1)/2,my=(y0+y1)/2;const xa=lerp(mx,x0,e),ya=lerp(my,y0,e),xb=lerp(mx,x1,e),yb=lerp(my,y1,e);g.save();g.strokeStyle='#fff';g.lineWidth=4;g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=10;g.setLineDash([16,10]);g.beginPath();g.moveTo(xa,ya);g.lineTo(xb,yb);g.stroke();g.setLineDash([]);
 const an=Math.atan2(y1-y0,x1-x0);[[xa,ya,an+Math.PI],[xb,yb,an]].forEach(([x,y,a])=>{g.beginPath();g.moveTo(x,y);g.lineTo(x-Math.cos(a-.4)*24,y-Math.sin(a-.4)*24);g.moveTo(x,y);g.lineTo(x-Math.cos(a+.4)*24,y-Math.sin(a+.4)*24);g.stroke()});g.restore();
 huge(g,txt,mx+(Math.abs(y1-y0)>Math.abs(x1-x0)?-140:0),my+(Math.abs(y1-y0)>Math.abs(x1-x0)?0:-70),cl(k*1.5-.3),size,'#fff')}
// texto que cambia: cada frase entra cuando le toca y sale cuando llega la siguiente
function swapBox(g,list,t,x,y,size=56,kind='r'){let cur=-1;list.forEach(([t0],i)=>{if(t>=t0)cur=i});if(cur<0)return;const [t0,txt]=list[cur];const t1=list[cur+1]?.[0];const k=lin(t,t0,t0+.35)*(t1?1-lin(t,t1-.12,t1):1);
 if(kind==='r')rbox(g,txt,x,y,k,size);else if(kind==='t')title(g,txt,x,y,k,size);else kick(g,txt,x,y,k,size)}
// España superpuesta (misma escala del mapa) sobre otro punto
function spainOn(g,c,cx,cy,sc,k){if(k<=0)return;const p=wp('724');g.save();g.translate(W/2,H/2);g.scale(c.s,c.s);g.translate(-c.x,-c.y);g.translate(cx,cy);g.scale(sc,sc);g.translate(-ESC[0],-ESC[1]);
 g.globalAlpha=cl(k*2)*.35;g.fillStyle='#ffffff';g.fill(p);g.globalAlpha=cl(k*2);g.strokeStyle='#fff';g.lineWidth=3/(c.s*sc);g.setLineDash([10/(c.s*sc),7/(c.s*sc)]);g.stroke(p);g.restore()}
// mapa de Australia (cámara, país en rojo, chinchetas)
function auMap(g,c,o={}){worldMap(g,c,{'036':o.red??1,'598':o.png??0});if(o.dim){g.fillStyle=`rgba(0,0,0,${o.dim})`;g.fillRect(0,0,W,H)}}
function P2(c,k){return c.P(...AUP[k])}
// ---------------- tablero de corcho (textura generada una vez) con polaroids, notas, chinchetas e hilo rojo
let CORK=null;const BW=2600,BH=1600;
function corkTex(){if(CORK)return CORK;const c=document.createElement('canvas');c.width=BW;c.height=BH;const g=c.getContext('2d');
 g.fillStyle='#a8784a';g.fillRect(0,0,BW,BH);
 for(let i=0;i<90000;i++){const x=rnd(i*1.13)*BW,y=rnd(i*2.71)*BH,r=1+rnd(i*3.7)*3.2,v=rnd(i*5.3);const l=v<.5?`rgba(70,40,18,${.25+v*.5})`:`rgba(215,170,120,${(v-.5)*.6})`;g.fillStyle=l;g.beginPath();g.ellipse(x,y,r,r*(.5+rnd(i)*.6),rnd(i*7)*3,0,7);g.fill()}
 const gr=g.createRadialGradient(BW/2,BH/2,300,BW/2,BH/2,1600);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=gr;g.fillRect(0,0,BW,BH);
 // marco de madera
 const fw=60;const wg=g.createLinearGradient(0,0,0,fw);wg.addColorStop(0,'#4a2c16');wg.addColorStop(1,'#2a170a');g.fillStyle=wg;g.fillRect(0,0,BW,fw);g.fillRect(0,BH-fw,BW,fw);g.fillRect(0,0,fw,BH);g.fillRect(BW-fw,0,fw,BH);
 g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=6;g.strokeRect(fw,fw,BW-fw*2,BH-fw*2);CORK=c;return c}
// cámara del tablero: bc={x,y,s} centro en coordenadas del tablero
function bCam(x,y,s){return{x,y,s,P:(px,py)=>[W/2+(px-x)*s,H/2+(py-y)*s]}}
function bLerp(a,b,k){const e=eio(cl(k));return bCam(lerp(a.x,b.x,e),lerp(a.y,b.y,e),lerp(a.s,b.s,e))}
function board(g,c,t){g.fillStyle='#120c08';g.fillRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.scale(c.s,c.s);g.translate(-c.x,-c.y);g.drawImage(corkTex(),0,0);g.restore();
 g.save();g.globalCompositeOperation='multiply';const gr=g.createRadialGradient(W*.45,H*.35,100,W/2,H/2,1200);gr.addColorStop(0,'rgba(255,240,215,1)');gr.addColorStop(1,'rgba(90,70,60,1)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
function bPin(g,x,y,s,k,col=RED){if(k<=0)return;g.save();g.translate(x,y);g.scale(s,s);pinC(g,0,8,k,col);g.restore()}
function polaroid(g,c,n,x,y,w,rot,k,cap){if(k<=0)return;const [sx,sy]=c.P(x,y),sw=w*c.s,im=I[n],ih=sw*.72,pad=sw*.05;const e=back(cl(k));
 g.save();g.globalAlpha=cl(k*3);g.translate(sx,sy);g.rotate(rot);g.scale(lerp(1.4,1,e),lerp(1.4,1,e));g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=30*c.s;g.shadowOffsetY=14*c.s;
 const fh=ih+pad*2+sw*.16;g.fillStyle='#f3efe6';g.fillRect(-sw/2-pad,-fh/2,sw+pad*2,fh);g.shadowColor='transparent';
 const scl=Math.max(sw/im.width,ih/im.height);g.save();g.beginPath();g.rect(-sw/2,-fh/2+pad,sw,ih);g.clip();g.filter='sepia(.25) contrast(1.05)';g.drawImage(im,-im.width*scl/2,-fh/2+pad+ih/2-im.height*scl/2,im.width*scl,im.height*scl);g.restore();
 if(cap){g.font=`${Math.round(sw*.07)}px SE`;g.fillStyle='#222';g.textAlign='center';g.textBaseline='middle';g.fillText(cap,0,fh/2-sw*.085)}g.restore();
 bPin(g,sx,sy-(fh/2-6*c.s),c.s*1.1,lin(k,.4,.8))}
function bNote(g,c,txt,x,y,rot,k,size=46,col='#efe6c8'){if(k<=0)return;const [sx,sy]=c.P(x,y);const fs=size*c.s;g.save();g.font=`800 ${fs}px ${MS}`;const lines=txt.split('\n');const w=Math.max(...lines.map(l=>g.measureText(l).width))+fs*1.2,h=lines.length*fs*1.25+fs*.9;const e=back(cl(k));
 g.globalAlpha=cl(k*3);g.translate(sx,sy);g.rotate(rot);g.scale(lerp(1.4,1,e),lerp(1.4,1,e));g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=24*c.s;g.shadowOffsetY=10*c.s;g.fillStyle=col;g.fillRect(-w/2,-h/2,w,h);g.shadowColor='transparent';
 g.fillStyle='#1a1410';g.textAlign='center';g.textBaseline='middle';lines.forEach((l,i)=>g.fillText(l.toUpperCase(),0,-h/2+fs*.45+fs*1.25*(i+.5)+fs*.05));g.restore();bPin(g,sx,sy-h/2+8*c.s,c.s*1.1,lin(k,.4,.8))}
function bThread(g,c,pts,k){thread(g,pts.map(p=>c.P(...p)),k)}
// ---------------- esquema visto desde arriba (carretera, coche, luz) sobre el fondo oscuro
function topRoad(g,y,h,t,speed=0){g.save();g.fillStyle='#2a2b2f';g.fillRect(0,y-h/2,W,h);g.fillStyle='rgba(255,255,255,.75)';g.fillRect(0,y-h/2+6,W,4);g.fillRect(0,y+h/2-10,W,4);
 const off=(t*speed)%140;for(let x=-140+off;x<W+140;x+=140)g.fillRect(x,y-3,70,6);g.restore()}
function topCar(g,x,y,w,a=1){const h=w*.46;g.save();g.globalAlpha=a;g.translate(x,y);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=20;g.fillStyle='#e9e6df';g.beginPath();g.roundRect(-w/2,-h/2,w,h,h*.35);g.fill();g.shadowColor='transparent';
 g.fillStyle='#2b3440';g.beginPath();g.roundRect(-w*.28,-h*.38,w*.2,h*.76,8);g.fill();g.beginPath();g.roundRect(w*.12,-h*.36,w*.16,h*.72,8);g.fill();
 g.save();g.globalCompositeOperation='screen';const gr=g.createLinearGradient(-w/2,0,-w/2-w*1.4,0);gr.addColorStop(0,'rgba(255,245,200,.45)');gr.addColorStop(1,'rgba(255,245,200,0)');g.fillStyle=gr;g.beginPath();g.moveTo(-w/2,-h*.35);g.lineTo(-w/2-w*1.4,-h*1.2);g.lineTo(-w/2-w*1.4,h*1.2);g.lineTo(-w/2,h*.35);g.closePath();g.fill();g.restore();g.restore()}
function stepN(g,n,x,y,k){if(k<=0)return;const e=back(cl(k));g.save();g.translate(x,y);g.scale(e,e);g.globalAlpha=cl(k*3);g.fillStyle=RED;g.beginPath();g.arc(0,0,34,0,7);g.fill();g.fillStyle='#fff';g.font=`900 40px ${MS}`;g.textAlign='center';g.textBaseline='middle';g.fillText(n,0,2);g.restore()}
// ---------------- recursos v3b (referencia «Detrás del Enigma»)
// clip de la biblioteca como secuencia de fotogramas (c1_01..c1_96, 24 fps)
function clipSeq(g,key,lt,o={}){const n=o.n||96;const f=Math.min(n,1+Math.floor(lt*24*(o.sp||1)));const im=I[key+'_'+String(f).padStart(2,'0')];if(!im)return;const s=lerp(o.s0||1.05,o.s1||1.12,lin(lt,0,o.dur||4));const w=W*s,h=H*s;g.save();if(o.f)g.filter=o.f;g.drawImage(im,(W-w)/2,(H-h)/2,w,h);g.restore()}
// destello / quemado de película al entrar en un plano
function leak(g,lt,d=.6,warm=true){const k=1-lin(lt,0,d);if(k<=0)return;g.save();g.globalCompositeOperation='screen';const x=lerp(-200,W+300,lin(lt,0,d)),y=H*.45;
 const gr=g.createRadialGradient(x,y,0,x,y,900);gr.addColorStop(0,warm?`rgba(255,190,110,${.75*k})`:`rgba(220,235,255,${.7*k})`);gr.addColorStop(.4,warm?`rgba(255,120,40,${.35*k})`:`rgba(150,190,255,${.3*k})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle=`rgba(255,240,220,${.25*k*k})`;g.fillRect(0,0,W,H);g.restore()}
// bandera de Australia (dibujada una vez) y barrido de pincel
let FLAG=null;function star(g,x,y,r,n=7,ri=.45){g.beginPath();for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,rr=i%2?r*ri:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill()}
function flagTex(){if(FLAG)return FLAG;const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#012169';g.fillRect(0,0,W,H);const cw=W/2,ch=H/2;
 g.save();g.beginPath();g.rect(0,0,cw,ch);g.clip();g.strokeStyle='#fff';g.lineWidth=ch*.2;g.beginPath();g.moveTo(0,0);g.lineTo(cw,ch);g.moveTo(cw,0);g.lineTo(0,ch);g.stroke();g.strokeStyle='#C8102E';g.lineWidth=ch*.067;g.beginPath();g.moveTo(0,0);g.lineTo(cw,ch);g.moveTo(cw,0);g.lineTo(0,ch);g.stroke();
 g.fillStyle='#fff';g.fillRect(cw/2-ch*.167,0,ch*.333,ch);g.fillRect(0,ch/2-ch*.167,cw,ch*.333);g.fillStyle='#C8102E';g.fillRect(cw/2-ch*.1,0,ch*.2,ch);g.fillRect(0,ch/2-ch*.1,cw,ch*.2);g.restore();
 g.fillStyle='#fff';star(g,cw/2,ch*1.5,ch*.3);[[W*.75,H*.8,.06],[W*.62,H*.42,.06],[W*.75,H*.15,.06],[W*.87,H*.35,.06],[W*.81,H*.53,.035]].forEach(([x,y,r],i)=>star(g,x,y,H*r,i==4?5:7));
 const d=g.getImageData(0,0,W,H);for(let i=0;i<d.data.length;i+=4){const v=(rnd(i*.37)-.5)*26;d.data[i]+=v;d.data[i+1]+=v;d.data[i+2]+=v}g.putImageData(d,0,0);FLAG=c;return c}
function flagSwipe(g,lt,t0=0,d=1.1){const p=lin(lt,t0,t0+d);if(p<=0||p>=1)return;const e=eio(p);const x0=lerp(-1400,W+200,e);g.save();g.beginPath();g.moveTo(x0,-60);
 for(let y=-60;y<=H+60;y+=40)g.lineTo(x0+900+Math.sin(y*.05)*30+rnd(y)*40+y*.25,y);for(let y=H+60;y>=-60;y-=40)g.lineTo(x0+Math.sin(y*.07)*30-rnd(y+3)*50+y*.25,y);g.closePath();g.clip();g.drawImage(flagTex(),0,0);g.restore()}
// fecha grande vista a través de un círculo que se abre
function irisDate(g,n,lt,l1,l2){bgDark(g,0);const r=lerp(60,520,eo(lin(lt,0,.9)));g.save();g.beginPath();g.arc(W/2,H/2,r,0,7);g.clip();bg(g,n,1.35,1.12,.5,.45,lt,2.6);shade(g,.3);g.restore();
 g.save();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;g.beginPath();g.arc(W/2,H/2,r,0,7);g.stroke();g.restore();
 const k=lin(lt,.3,.7);if(k>0){g.save();g.globalAlpha=cl(k*2);g.translate(W/2,H/2);const s=lerp(1.2,1,eo(k));g.scale(s,s);g.textAlign='center';g.textBaseline='middle';sh(g,30);g.font=`800 70px ${MS}`;g.letterSpacing='18px';g.fillStyle='#fff';g.fillText(l1,9,-95);g.letterSpacing='0px';
  const gr=g.createLinearGradient(0,-60,0,120);gr.addColorStop(0,'#ffe9a8');gr.addColorStop(.5,'#e2b04a');gr.addColorStop(1,'#a8741f');g.font='800 230px Slab';g.fillStyle=gr;g.fillText(l2,0,50);g.restore()}}
// objeto expuesto sobre negro: foco desde arriba, flota, gira un poco (2.5D) y destello
function spot(g,x,y,w,a=1){if(a<=0)return;g.save();g.globalCompositeOperation='screen';const gr=g.createRadialGradient(x,y,0,x,y,w);gr.addColorStop(0,`rgba(200,215,235,${.22*a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-w,y-w,w*2,w*2);g.restore()}
function exhibit(g,n,x,y,w,t,k,o={}){if(k<=0)return;const im=I[n],h=im.height*w/im.width;const e=eo(cl(k));const yaw=Math.cos(t*.6+(o.ph||0))*.08;const bob=Math.sin(t*1.3+(o.ph||0))*10;
 g.save();g.globalAlpha=cl(k*2);g.fillStyle='rgba(0,0,0,.6)';g.filter='blur(18px)';g.beginPath();g.ellipse(x,y+h*.55+40,w*.4*(1-bob/200),18,0,0,7);g.fill();g.filter='none';
 g.translate(x,y+bob+(1-e)*80);g.scale((1-Math.abs(yaw))*(o.flip?-1:1),1);g.transform(1,yaw*.6,0,1,0,0);g.filter=o.f||'brightness(.85) contrast(1.05)';g.shadowColor='rgba(170,200,255,.35)';g.shadowBlur=50;g.drawImage(im,-w/2,-h/2,w,h);g.restore();return{top:y+bob-h/2,h}}
function flare(g,x,y,s,a){if(a<=0)return;g.save();g.globalCompositeOperation='screen';const gr=g.createRadialGradient(x,y,0,x,y,s);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(.2,`rgba(200,220,255,${a*.4})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-s,y-s,s*2,s*2);
 g.fillStyle=`rgba(220,235,255,${a*.6})`;g.fillRect(x-s*2.2,y-2,s*4.4,4);g.restore()}
// etiqueta con línea fina (callout) estilo documental
function tag(g,x2,y2,x1,y1,txt,k,al){if(k<=0)return;callout(g,x1,y1,x2,y2,k);title(g,txt,x1+(al==='right'?-14:14),y1-34,lin(k,.4,1),40,al||'left')}
// tarjeta de foto para esquemas de flujo (sobre negro)
function flowCard(g,n,x,y,w,k,label,rot=0){if(k<=0)return;const im=I[n],h=w*.62;const e=back(cl(k));g.save();g.globalAlpha=cl(k*3);g.translate(x,y);g.rotate(rot);g.scale(lerp(.7,1,e),lerp(.7,1,e));g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=40;g.fillStyle='#ece7dc';g.fillRect(-w/2-12,-h/2-12,w+24,h+24+56);g.shadowColor='transparent';
 const sc=Math.max(w/im.width,h/im.height);g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();g.drawImage(im,-im.width*sc/2,-im.height*sc/2,im.width*sc,im.height*sc);g.restore();
 g.font=`800 30px ${MS}`;g.fillStyle='#1a1410';g.textAlign='center';g.textBaseline='middle';g.fillText(label.toUpperCase(),0,h/2+30);g.restore()}
function arrowR(g,x0,y,x1,k){if(k<=0)return;const x=lerp(x0,x1,eo(cl(k)));g.save();g.strokeStyle=RED;g.fillStyle=RED;g.lineWidth=6;g.shadowColor='rgba(255,0,0,.6)';g.shadowBlur=12;g.beginPath();g.moveTo(x0,y);g.lineTo(x,y);g.stroke();if(k>.3){g.beginPath();g.moveTo(x+4,y);g.lineTo(x-22,y-16);g.lineTo(x-22,y+16);g.closePath();g.fill()}g.restore()}

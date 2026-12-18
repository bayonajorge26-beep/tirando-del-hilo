// aus3.js · piezas v4: recortes de prensa reales con subrayado y esquema 3D de la carretera
// ---------------- RECORTE DE PRENSA: papel sobre fondo oscuro, cámara que viaja por el texto y rotulador amarillo
// o.keys=[[t,cx,cy,zoom]] en píxeles de la imagen (zoom = px de pantalla por px de imagen)
// o.hl=[[t0,x0,x1,y,h]] subrayados en píxeles de la imagen; o.src = pie con periódico y fecha
function docCam(keys,t){let c=keys[0].slice(1);for(let i=1;i<keys.length;i++){const k=eio(lin(t,keys[i-1][0],keys[i][0]));if(t>keys[i-1][0])c=c.map((v,j)=>lerp(keys[i-1][j+1],keys[i][j+1],k))}return c}
function paperGrain(g,a=.08){g.save();g.globalAlpha=a;for(let i=0;i<500;i++){g.fillStyle=i%2?'#000':'#fff';g.fillRect(rnd(i*2.1)*W,rnd(i*4.7)*H,1+rnd(i)*2,1+rnd(i*9)*2)}g.restore()}
function doc(g,n,t,lt,o={}){bgDark(g,t,o.tint||'38,36,34');const im=I[n];const [cx,cy,z]=docCam(o.keys,t);const rot=(o.rot??-.012)+Math.sin(t*.4)*.002;
 const k=eo(lin(lt,0,.45));g.save();g.translate(W/2+(1-k)*-120,H/2+(1-k)*60);g.rotate(rot*(1+(1-k)*2));g.scale(z,z);g.translate(-cx,-cy);
 g.globalAlpha=cl(k*2);g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=60/z;g.shadowOffsetY=24/z;g.fillStyle='#e9e4d8';g.fillRect(-14,-14,im.width+28,im.height+28);g.shadowColor='transparent';
 g.filter=o.f||'sepia(.35) contrast(1.08) brightness(.97)';g.drawImage(im,0,0);g.filter='none';
 (o.hl||[]).forEach(([t0,x0,x1,y,h])=>{const p=eio(lin(t,t0,t0+.55));if(p<=0)return;g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgba(255,214,0,.82)';g.beginPath();g.roundRect(x0-6,y-h/2,(x1-x0+12)*p,h,4);g.fill();g.restore()});
 g.restore();paperGrain(g,.05);
 if(o.src)kick(g,o.src,70,H-60,lin(lt,.3,.7),20,'left','#cfc8b8');vign(g,.5)}

// ---------------- ESQUEMA 3D: carretera en perspectiva, coche en volumen, la luz que se mueve alrededor
function cam3(T,az,el,d,f=1400){const C=[T[0]+d*Math.cos(el)*Math.cos(az),T[1]+d*Math.sin(el),T[2]+d*Math.cos(el)*Math.sin(az)];
 const F=norm3([T[0]-C[0],T[1]-C[1],T[2]-C[2]]);const R=norm3(cross3(F,[0,1,0]));const U=cross3(R,F);
 return{C,F,R,U,f,P(p){const r=[p[0]-C[0],p[1]-C[1],p[2]-C[2]];const z=dot3(r,F);if(z<20)return null;return[W/2+dot3(r,R)*f/z,H/2-dot3(r,U)*f/z,z]}}}
function norm3(v){const l=Math.hypot(...v)||1;return v.map(x=>x/l)}function cross3(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}function dot3(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function poly3(g,c,pts,fill,stroke,lw=2){const s=pts.map(p=>c.P(p));if(s.some(p=>!p))return false;g.beginPath();s.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}return true}
// suelo del desierto, carretera infinita (scroll = metros recorridos) y matorrales
function ground3(g,c,scroll){g.fillStyle='#0d0e10';g.fillRect(0,0,W,H);
 const sky=g.createLinearGradient(0,0,0,H*.45);sky.addColorStop(0,'#05060a');sky.addColorStop(1,'#141821');g.fillStyle=sky;g.fillRect(0,0,W,H*.5);
 poly3(g,c,[[-9000,0,-9000],[9000,0,-9000],[9000,0,9000],[-9000,0,9000]],'#17161a');
 g.save();g.globalAlpha=.22;for(let i=-24;i<=24;i++){const x=i*400-((scroll%400)+400)%400;poly3(g,c,[[x,0,-6000],[x+6,0,-6000],[x+6,0,6000],[x,0,6000]],'#5d5a55')}
 for(let j=-14;j<=14;j++){const z=j*400;poly3(g,c,[[-9000,0,z],[9000,0,z],[9000,0,z+6],[-9000,0,z+6]],'#5d5a55')}g.restore();
 poly3(g,c,[[-9000,1,-150],[9000,1,-150],[9000,1,150],[-9000,1,150]],'#2b2c31');
 [[-150,-138],[138,150]].forEach(([a,b])=>poly3(g,c,[[-9000,2,a],[9000,2,a],[9000,2,b],[-9000,2,b]],'rgba(235,235,230,.8)'));
 for(let i=-30;i<=30;i++){const x=i*300-((scroll%300)+300)%300;poly3(g,c,[[x,2,-6],[x+150,2,-6],[x+150,2,6],[x,2,6]],'rgba(240,200,90,.85)')}
 for(let i=0;i<70;i++){const z=(rnd(i*3.1)>.5?1:-1)*(260+rnd(i*7.7)*2600);const x=((rnd(i*1.9)*14000-scroll)%14000+14000)%14000-7000;const p=c.P([x,40,z]);if(!p)continue;const r=Math.max(2,60*c.f/p[2]);g.fillStyle='rgba(30,30,28,.9)';g.beginPath();g.ellipse(p[0],p[1],r*1.4,r*.8,0,0,7);g.fill()}}
// cabina con lunas inclinadas (trapecio): base x0..x1, techo más corto
function cabin(x0,x1,hw,yb,h){const t0=x0+(x1-x0)*.2,t1=x1-(x1-x0)*.28,tw=hw*.86,y1=yb+h;const G=[70,82,96],B=[176,172,164];
 return[{pts:[[x1,yb,-hw],[x1,yb,hw],[t1,y1,tw],[t1,y1,-tw]],nrm:norm3([h,x1-t1,0]),lum:1,col:G},{pts:[[x0,yb,hw],[x0,yb,-hw],[t0,y1,-tw],[t0,y1,tw]],nrm:norm3([-h,t0-x0,0]),lum:.8,col:G},
 {pts:[[x0,yb,-hw],[x1,yb,-hw],[t1,y1,-tw],[t0,y1,-tw]],nrm:[0,0,-1],lum:.75,col:G},{pts:[[x1,yb,hw],[x0,yb,hw],[t0,y1,tw],[t1,y1,tw]],nrm:[0,0,1],lum:.75,col:G},{pts:[[t0,y1,-tw],[t1,y1,-tw],[t1,y1,tw],[t0,y1,tw]],nrm:[0,1,0],lum:1,col:B}]}
// coche en volumen: carrocería + cabina, caras ordenadas, faros y pilotos encendidos
function car3(g,c,o={}){const L=460,Wd=190,Hb=70,y0=o.y||0;const box=(x0,x1,z0,z1,ya,yb,col)=>{const v=(x,y,z)=>[x,y,z];
  const F=[[[x1,ya,z0],[x1,ya,z1],[x1,yb,z1],[x1,yb,z0],[1,0,0],.95],[[x0,ya,z1],[x0,ya,z0],[x0,yb,z0],[x0,yb,z1],[-1,0,0],.55],[[x0,ya,z0],[x1,ya,z0],[x1,yb,z0],[x0,yb,z0],[0,0,-1],.7],[[x1,ya,z1],[x0,ya,z1],[x0,yb,z1],[x1,yb,z1],[0,0,1],.7],[[x0,yb,z0],[x1,yb,z0],[x1,yb,z1],[x0,yb,z1],[0,1,0],1]];
  return F.map(([a,b,cc,d,nrm,lum])=>({pts:[a,b,cc,d],nrm,lum,col}))};
 const faces=[...box(-L/2,L/2,-Wd/2,Wd/2,y0+28,y0+28+Hb,[214,210,200]),...cabin(-L*.3,L*.22,Wd*.44,y0+28+Hb,62)];
 faces.forEach(f=>{const ctr=f.pts.reduce((a,p)=>a.map((v,i)=>v+p[i]/4),[0,0,0]);f.vis=dot3(f.nrm,[c.C[0]-ctr[0],c.C[1]-ctr[1],c.C[2]-ctr[2]])>0;const p=c.P(ctr);f.z=p?p[2]:1e9});
 // sombra
 g.save();g.filter='blur(14px)';poly3(g,c,[[-L/2-30,3,-Wd/2-30],[L/2+30,3,-Wd/2-30],[L/2+30,3,Wd/2+30],[-L/2-30,3,Wd/2+30]],`rgba(0,0,0,${.6*(1-cl(y0/400))})`);g.restore();
 // conos de luz de los faros sobre el asfalto
 g.save();g.globalCompositeOperation='screen';g.filter='blur(10px)';poly3(g,c,[[L/2,3,-70],[L/2+1300,3,-330],[L/2+1300,3,330],[L/2,3,70]],`rgba(255,240,200,${.16*(o.lights??1)})`);g.restore();
 faces.filter(f=>f.vis).sort((a,b)=>b.z-a.z).forEach(f=>{const [r,gg,b]=f.col;const l=f.lum*(o.lit??1);poly3(g,c,f.pts,`rgb(${r*l|0},${gg*l|0},${b*l|0})`,'rgba(0,0,0,.35)',1.5)});
 [[-1,-60],[-1,60]].forEach(([s,z])=>{const p=c.P([-L/2-2,y0+70,z]);if(p){g.save();g.globalCompositeOperation='screen';const gr=g.createRadialGradient(p[0],p[1],0,p[0],p[1],30);gr.addColorStop(0,'rgba(255,40,40,.95)');gr.addColorStop(1,'rgba(255,0,0,0)');g.fillStyle=gr;g.fillRect(p[0]-30,p[1]-30,60,60);g.restore()}});
 [[60],[-60]].forEach(([z])=>{const p=c.P([L/2+2,y0+60,z]);if(p){g.save();g.globalCompositeOperation='screen';const gr=g.createRadialGradient(p[0],p[1],0,p[0],p[1],38);gr.addColorStop(0,'rgba(255,250,230,1)');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.fillRect(p[0]-38,p[1]-38,76,76);g.restore()}})}
// la luz en 3D: huevo + charco de luz en el suelo bajo ella
function light3(g,c,P,t,a=1,r=60){const p=c.P(P);if(!p||a<=0)return null;const s=c.f/p[2];
 g.save();g.globalCompositeOperation='screen';const N=24,pts=[];for(let i=0;i<N;i++){const an=i/N*Math.PI*2;pts.push([P[0]+Math.cos(an)*420,2,P[2]+Math.sin(an)*420])}
 const q=c.P([P[0],2,P[2]]);if(q){const gr=g.createRadialGradient(q[0],q[1],0,q[0],q[1],420*s);gr.addColorStop(0,`rgba(255,220,130,${.35*a})`);gr.addColorStop(1,'rgba(255,200,100,0)');g.fillStyle=gr;poly3(g,c,pts,null);g.fill()}
 g.restore();egg(g,p[0],p[1],r*s,a,t);return p}
// recorte de periódico clavado en el tablero (trozo sx,sy,sw,sh de la imagen) con subrayados hl=[[t0,x0,x1,y,h]] en px de la imagen
function bClip(g,c,n,crop,x,y,w,rot,k,t,hl=[]){if(k<=0)return;const [sx,sy,sw,sh]=crop,im=I[n];const [px,py]=c.P(x,y),s=w*c.s/sw,e=back(cl(k));
 g.save();g.globalAlpha=cl(k*3);g.translate(px,py);g.rotate(rot);g.scale(lerp(1.4,1,e),lerp(1.4,1,e));g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=26*c.s;g.shadowOffsetY=12*c.s;
 g.fillStyle='#e9e4d8';g.fillRect(-sw*s/2-8*c.s,-sh*s/2-8*c.s,sw*s+16*c.s,sh*s+16*c.s);g.shadowColor='transparent';g.filter='sepia(.4) contrast(1.08)';g.drawImage(im,sx,sy,sw,sh,-sw*s/2,-sh*s/2,sw*s,sh*s);g.filter='none';
 hl.forEach(([t0,x0,x1,yy,h])=>{const p=eio(lin(t,t0,t0+.5));if(p<=0)return;g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgba(255,214,0,.82)';g.fillRect((x0-sx)*s-sw*s/2,(yy-h/2-sy)*s-sh*s/2,(x1-x0)*s*p,h*s);g.restore()});
 g.restore();bPin(g,px,py-sh*s/2+4*c.s,c.s*1.1,lin(k,.4,.8))}
// velocímetro sobre negro: aguja hasta val (km/h), marca roja en mark
function gauge(g,x,y,r,val,max,k,mark){if(k<=0)return;const a0=Math.PI*.8,a1=Math.PI*2.2,A=v=>lerp(a0,a1,v/max);g.save();g.globalAlpha=cl(k*2);g.translate(x,y);
 g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=26;g.beginPath();g.arc(0,0,r,a0,a1);g.stroke();
 if(mark){g.strokeStyle=RED;g.beginPath();g.arc(0,0,r,A(mark),a1);g.stroke()}
 g.strokeStyle='#fff';g.lineWidth=4;for(let v=0;v<=max;v+=20){const a=A(v),l=v%40?18:34;g.beginPath();g.moveTo(Math.cos(a)*(r-40),Math.sin(a)*(r-40));g.lineTo(Math.cos(a)*(r-40-l),Math.sin(a)*(r-40-l));g.stroke();
  if(v%40==0){g.font=`700 28px ${MS}`;g.fillStyle='rgba(255,255,255,.8)';g.textAlign='center';g.textBaseline='middle';g.fillText(v,Math.cos(a)*(r-100),Math.sin(a)*(r-100))}}
 const a=A(val);g.strokeStyle=val>mark?RED:'#fff';g.lineWidth=10;g.shadowColor='rgba(255,0,0,.6)';g.shadowBlur=val>mark?24:0;g.beginPath();g.moveTo(-Math.cos(a)*30,-Math.sin(a)*30);g.lineTo(Math.cos(a)*(r-60),Math.sin(a)*(r-60));g.stroke();
 g.fillStyle='#fff';g.beginPath();g.arc(0,0,22,0,7);g.fill();g.restore()}
// pequeño resplandor 3D (faros lejanos)
function glow3(g,c,P,r,col,a=1){const p=c.P(P);if(!p||a<=0)return;const s=r*c.f/p[2];g.save();g.globalCompositeOperation='screen';const gr=g.createRadialGradient(p[0],p[1],0,p[0],p[1],s);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(p[0]-s,p[1]-s,s*2,s*2);g.restore()}
// cuadrilátero 3D troceado en baldosas (así no desaparece cuando una esquina queda detrás de la cámara)
function quad3(g,c,a,b,cc,d,fill,n=12,m=4){g.fillStyle=fill;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const L=(u,v)=>{const p=[0,1,2].map(k=>{const top=lerp(a[k],b[k],u),bot=lerp(d[k],cc[k],u);return lerp(top,bot,v)});return p};
 const q=[L(i/n,j/m),L((i+1)/n,j/m),L((i+1)/n,(j+1)/m),L(i/n,(j+1)/m)].map(p=>c.P(p));if(q.some(p=>!p))continue;g.beginPath();q.forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}}
// ---------------- granja en 3D (Rosedale): prado, valla, depósito, objeto, moto
function field3(g,c,o={}){const sky=g.createLinearGradient(0,0,0,H*.55);sky.addColorStop(0,o.day?'#5d7186':o.dawn?'#1b2433':'#05070b');sky.addColorStop(1,o.day?'#aab4b8':o.dawn?'#4a4a4f':'#121a1c');g.fillStyle=sky;g.fillRect(0,0,W,H);
 quad3(g,c,[-6000,0,-6000],[6000,0,-6000],[6000,0,6000],[-6000,0,6000],o.day?'#3c5532':o.dawn?'#1f2a1d':'#111a13',14,14);
 g.save();g.globalAlpha=.16;for(let i=-15;i<=15;i++){quad3(g,c,[i*400,1,-6000],[i*400+8,1,-6000],[i*400+8,1,6000],[i*400,1,6000],'#7a9a78',1,14);quad3(g,c,[-6000,1,i*400],[6000,1,i*400],[6000,1,i*400+8],[-6000,1,i*400+8],'#7a9a78',14,1)}g.restore();
 // valla
 if(o.nofence)return;
 for(let i=-12;i<=12;i++){const x=i*200;const a=c.P([x,0,-900]),b=c.P([x,130,-900]);if(a&&b){g.strokeStyle='#4a3c2c';g.lineWidth=Math.max(1,6*c.f/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
 [60,115].forEach(y=>{const s=[];for(let i=-12;i<=12;i++){const p=c.P([i*200,y,-900]);if(p)s.push(p)}g.strokeStyle='rgba(120,100,80,.8)';g.lineWidth=2;g.beginPath();s.forEach(([x,yy],k)=>k?g.lineTo(x,yy):g.moveTo(x,yy));g.stroke()})}
function cyl3(g,c,x,z,r,h,col=[150,150,145]){const N=36,top=[],bot=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2;top.push(c.P([x+Math.cos(a)*r,h,z+Math.sin(a)*r]));bot.push(c.P([x+Math.cos(a)*r,0,z+Math.sin(a)*r]))}
 if(top.some(p=>!p)||bot.some(p=>!p))return;for(let i=0;i<N;i++){const j=(i+1)%N;const a=i/N*Math.PI*2;const nx=Math.cos(a+Math.PI/N),nz=Math.sin(a+Math.PI/N);const vis=nx*(c.C[0]-x)+nz*(c.C[2]-z)>0;if(!vis)continue;const l=.55+.45*Math.max(0,nx*-.6+nz*.8);
  g.fillStyle=`rgb(${col[0]*l|0},${col[1]*l|0},${col[2]*l|0})`;g.beginPath();g.moveTo(...bot[i].slice(0,2));g.lineTo(...bot[j].slice(0,2));g.lineTo(...top[j].slice(0,2));g.lineTo(...top[i].slice(0,2));g.closePath();g.fill()}
 g.fillStyle=`rgb(${col[0]*.8|0},${col[1]*.8|0},${col[2]*.8|0})`;g.beginPath();top.forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1.5;g.stroke()}
// imagen PNG como objeto en el mundo 3D (anclada por la base, ancho en unidades del mundo)
function bill3(g,c,n,P,w,a=1,o={}){const p=c.P(P);if(!p||a<=0)return null;const im=I[n],s=c.f/p[2],ww=w*s,hh=ww*im.height/im.width;g.save();g.globalAlpha=cl(a);
 if(o.sh!==0){const q=c.P([P[0],1,P[2]]);if(q){g.fillStyle=`rgba(0,0,0,${.5*cl(a)})`;g.filter='blur(10px)';g.beginPath();g.ellipse(q[0],q[1],ww*.4,ww*.07,0,0,7);g.fill();g.filter='none'}}
 g.filter=o.f||'brightness(.9)';if(o.glow){g.shadowColor=o.glow;g.shadowBlur=60}if(o.flip){g.translate(p[0],0);g.scale(-1,1);g.translate(-p[0],0)}if(o.rot){g.translate(p[0],p[1]-hh/2);g.rotate(o.rot);g.translate(-p[0],-(p[1]-hh/2))}g.drawImage(im,p[0]-ww/2,p[1]-hh,ww,hh);g.restore();return[p[0],p[1]-hh,ww,hh]}
// anillo de hierba aplastada en el suelo: espiral antihoraria + radios intactos
function ring3(g,c,x,z,R,t,k,spokes=6,ks=1){if(k<=0)return;g.save();const ring=(rr)=>{const s=[];for(let i=0;i<=64;i++){const a=i/64*Math.PI*2;s.push(c.P([x+Math.cos(a)*rr,2,z+Math.sin(a)*rr]))}return s};
 const o=ring(R),inn=ring(R*.25);if(o.some(p=>!p))return g.restore();g.globalAlpha=cl(k);g.fillStyle='rgba(8,10,6,.9)';g.beginPath();o.forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.closePath();g.fill();
 g.strokeStyle='rgba(60,70,45,.9)';g.lineWidth=2;for(let j=0;j<26;j++){const s=[];for(let i=0;i<=40;i++){const u=i/40;const a=-(j/26*Math.PI*2+u*2.4)-t*.15,rr=R*(.2+.8*u);s.push(c.P([x+Math.cos(a)*rr,3,z+Math.sin(a)*rr]))}g.beginPath();s.forEach((p,i)=>p&&(i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])));g.stroke()}
 for(let i=0;i<spokes;i++){const kk=cl(ks*spokes-i);if(kk<=0)continue;const a=i/spokes*Math.PI*2+.3;const p0=c.P([x+Math.cos(a)*R*.25,4,z+Math.sin(a)*R*.25]),p1=c.P([x+Math.cos(a)*R*lerp(.25,.98,eo(kk)),4,z+Math.sin(a)*R*lerp(.25,.98,eo(kk))]);if(!p0||!p1)continue;g.strokeStyle='rgba(95,140,70,.95)';g.lineWidth=Math.max(3,26*c.f/p0[2]);g.lineCap='round';g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke()}
 g.restore()}
function line3(g,c,A,B,col,lw=3,dash){const a=c.P(A),b=c.P(B);if(!a||!b)return;g.save();g.strokeStyle=col;g.lineWidth=lw;if(dash)g.setLineDash(dash);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.restore()}

// ---- el sitio en 3D (esquema, no a escala): instituto · campo de deportes · valla · The Grange (pinos)
function box3(g,c,x0,x1,z0,z1,h,col){const F=[[[x0,0,z1],[x1,0,z1],[x1,h,z1],[x0,h,z1],[0,0,1],.85],[[x1,0,z0],[x0,0,z0],[x0,h,z0],[x1,h,z0],[0,0,-1],.6],[[x0,0,z0],[x0,0,z1],[x0,h,z1],[x0,h,z0],[-1,0,0],.7],[[x1,0,z1],[x1,0,z0],[x1,h,z0],[x1,h,z1],[1,0,0],.75],[[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0],[0,1,0],1]];
 F.forEach(([a,b,cc,d,n,l])=>{const ctr=[(a[0]+cc[0])/2,(a[1]+cc[1])/2,(a[2]+cc[2])/2];if(dot3(n,[c.C[0]-ctr[0],c.C[1]-ctr[1],c.C[2]-ctr[2]])<=0)return;poly3(g,c,[a,b,cc,d],`rgb(${col[0]*l|0},${col[1]*l|0},${col[2]*l|0})`,'rgba(0,0,0,.35)',1.5)})}
const PINES=[];for(let i=0;i<26;i++)PINES.push([2600+rnd(i*1.3)*1800,(rnd(i*2.7)-.5)*2600,['G20a','G20b','G20c'][i%3],380+rnd(i*4.1)*260]);PINES.sort((a,b)=>a[1]-b[1]);
function site3(g,c,o={}){field3(g,c,{day:1,nofence:1});
 quad3(g,c,[-1800,1,-1000],[800,1,-1000],[800,1,1000],[-1800,1,1000],'#4c6b3c',8,6);
 g.save();g.globalAlpha=.6;[[-1800,-1000,800,-1000],[800,-1000,800,1000],[800,1000,-1800,1000],[-1800,1000,-1800,-1000],[-500,-1000,-500,1000]].forEach(([a,b,cc,d])=>line3(g,c,[a,3,b],[cc,3,d],'#e8eee6',2));g.restore();
 box3(g,c,-3300,-2100,-900,900,320,[150,96,76]);
 for(let i=-8;i<=8;i++){const a=c.P([1000,0,i*190]),b=c.P([1000,150,i*190]);if(a&&b){g.strokeStyle='rgba(200,205,210,.8)';g.lineWidth=2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
 [50,145].forEach(y=>line3(g,c,[1000,y,-1520],[1000,y,1520],'rgba(210,215,220,.7)',2));
 if(o.ring)ring3(g,c,3400,0,300,0,o.ring,0,0);
 PINES.forEach(([x,z,n,w])=>(o.ring&&Math.hypot(x-3400,z)<700)||bill3(g,c,n,[x,0,z],w,1,{f:'brightness(.85) saturate(.8)',sh:0}))}

// Piezas nuevas de «Rusia Me Aterra…» (sobre core.js, que es el motor de la serie)
// ---------------- mapa de Rusia (proyección cónica, datos en mapru.js)
const PRU={};function rp(k,D=MR){const kk=(D===MR?'R':'W')+k;return PRU[kk]||(PRU[kk]=new Path2D(D[k]))}
function cam(x,y,s,d=MR){return{x,y,s,d,P:(px,py)=>[W/2+(px-x)*s,H/2+(py-y)*s]}}
const CAM_RU=cam(960,540,1),CAM_NW=cam(712,795,6.5,MW),CAM_FI=cam(700,800,8.5,MW);
function camLerp(a,b,k){const e=eio(cl(k));const s=Math.exp(lerp(Math.log(a.s),Math.log(b.s),e));return cam(lerp(a.x,b.x,e),lerp(a.y,b.y,e),s,a.d)}
function ruMap(g,c,o={}){const D=c.d;g.fillStyle='#06080b';g.fillRect(0,0,W,H);const gr=g.createRadialGradient(W/2,H/2,100,W/2,H/2,1100);gr.addColorStop(0,'rgba(90,6,6,.30)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.save();g.translate(W/2,H/2);g.scale(c.s,c.s);g.translate(-c.x,-c.y);
 g.fillStyle='#17191d';g.fill(rp('nb',D));g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=1.2/c.s;g.stroke(rp('nb',D));
 if(o.fi){g.fillStyle=`rgba(80,120,170,${.55*o.fi})`;g.fill(rp('fi',D));g.strokeStyle=`rgba(160,200,255,${.8*o.fi})`;g.lineWidth=2/c.s;g.stroke(rp('fi',D))}
 const rg=g.createLinearGradient(300,200,1600,900);rg.addColorStop(0,'#c81818');rg.addColorStop(1,'#5e0505');g.fillStyle=rg;g.globalAlpha=o.ra??1;g.fill(rp('ru',D));
 g.strokeStyle='rgba(255,140,140,.8)';g.lineWidth=7/c.s;g.globalAlpha=.25*(o.ra??1);g.stroke(rp('ru',D));g.globalAlpha=o.ra??1;g.lineWidth=1.6/c.s;g.stroke(rp('ru',D));g.restore();
 // retícula fina, deriva lenta
 g.save();g.strokeStyle='rgba(255,255,255,.035)';g.lineWidth=1;g.beginPath();for(let x=0;x<W;x+=80){g.moveTo(x,0);g.lineTo(x,H)}for(let y=0;y<H;y+=80){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();g.restore()}
function mpin(g,c,k,key,col){const [x,y]=c.P(...c.d[key]);pinC(g,x,y,k,col);return [x,y]}
function pinC(g,x,y,k,col=RED){if(k<=0)return;const s=back(cl(k));g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(6,16,14,6,0,0,7);g.fill();g.strokeStyle='#ddd';g.lineWidth=4;g.beginPath();g.moveTo(0,0);g.lineTo(0,14);g.stroke();g.fillStyle=col;g.strokeStyle='#300';g.lineWidth=2;g.beginPath();g.arc(0,-8,17,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(-6,-14,5,0,7);g.fill();g.restore()}
function pulse(g,x,y,t,a=1,col='255,60,60'){if(a<=0)return;g.save();for(let i=0;i<3;i++){const p=((t*.8+i/3)%1);g.globalAlpha=a*(1-p);g.strokeStyle=`rgb(${col})`;g.lineWidth=3;g.beginPath();g.arc(x,y,10+p*70,0,7);g.stroke()}g.restore()}
// ---------------- La Red: hilos rojos que unen puntos del mapa
const NET=(()=>{const pts=[];let i=0;while(pts.length<46&&i<4000){const x=260+rnd(i*1.7)*1400,y=150+rnd(i*3.3)*700;i++;if(new OffscreenCanvas(1,1).getContext('2d').isPointInPath(new Path2D(MR.ru),x,y))pts.push([x,y,rnd(i*9.1)])}
 const ed=[];pts.forEach((p,a)=>{const d=pts.map((q,b)=>[Math.hypot(q[0]-p[0],q[1]-p[1]),b]).sort((u,v)=>u[0]-v[0]);for(let j=1;j<=2;j++)if(a<d[j][1]||true)ed.push([a,d[j][1],p[2]])});return{pts,ed}})();
function redNet(g,c,k,t){if(k<=0)return;g.save();g.lineCap='round';
 for(const [a,b,r] of NET.ed){const f=cl(k*1.6-r*.6);if(f<=0)continue;const [x0,y0]=c.P(NET.pts[a][0],NET.pts[a][1]),[x1,y1]=c.P(NET.pts[b][0],NET.pts[b][1]);g.strokeStyle='rgba(255,40,40,.85)';g.shadowColor='rgba(255,0,0,.9)';g.shadowBlur=10;g.lineWidth=2.5;g.beginPath();g.moveTo(x0,y0);g.lineTo(lerp(x0,x1,eo(f)),lerp(y0,y1,eo(f)));g.stroke()}
 g.shadowBlur=0;for(const [x,y,r] of NET.pts){const f=cl(k*1.6-r*.6);if(f<=0)continue;const [sx,sy]=c.P(x,y);g.fillStyle='#fff';g.globalAlpha=f;g.beginPath();g.arc(sx,sy,4+2*Math.sin(t*3+r*20),0,7);g.fill();g.globalAlpha=1}g.restore()}
// ---------------- topónimo en cirílico que se traduce
const CYR='АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ';
function cyr(g,ru,es,x,y,k,km,size=64,align='center'){if(k<=0)return;let s;if(km<=0)s=ru;else if(km>=1)s=es;else{const n=es.length;s='';for(let i=0;i<n;i++){const ki=cl(km*1.4-i/n*.4);s+=ki>=1?es[i]:(ki>0?CYR[Math.floor(rnd(i+Math.floor(km*40))*CYR.length)]:(ru[i]||''))}}
 g.save();g.globalAlpha=cl(k*2);g.font=`800 ${size}px Slab`;g.textAlign=align;g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=24;g.fillStyle='#fff';g.fillText(s,x,y);g.restore()}
// ---------------- rótulo rojo con antetítulo pequeño (estilo Brasil)
function cap(g,kick,txt,x,y,k,size=44,align='left'){if(k<=0)return;g.save();g.globalAlpha=cl(k*2);g.font=`700 ${size}px Osw`;const w=g.measureText(txt).width+40;const xx=align==='center'?x-w/2:x;
 g.fillStyle=RED;g.fillRect(xx,y,w*eo(cl(k*1.3)),size*1.45);g.save();g.beginPath();g.rect(xx,y,w*eo(cl(k*1.3)),size*1.45);g.clip();g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';g.fillText(txt,xx+20,y+size*.75);g.restore();
 if(kick){g.font='700 22px Osw';g.fillStyle='#fff';g.globalAlpha=cl(k*2)*.85;const sp=kick.split('').join(String.fromCharCode(8202));g.fillText(sp.toUpperCase(),xx+2,y-18)}g.restore()}
// ---------------- documento real (PDF en PNG) sobre la mesa, con marcador
function docPage(g,img,cx,cy,w,rot,k,o={}){if(k<=0)return;const h=img.height*w/img.width;const s=lerp(.9,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(cx,cy);g.rotate(rot);g.scale(s,s);
 g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=60;g.shadowOffsetY=24;g.fillStyle='#e9e2d0';g.fillRect(-w/2,-h/2,w,h);g.shadowColor='transparent';
 g.filter='sepia(.25) contrast(1.05)';g.drawImage(img,-w/2,-h/2,w,h);g.filter='none';
 if(o.hl){for(const [u,v,uw,vh,kk] of o.hl){if(kk<=0)continue;g.fillStyle='rgba(255,220,0,.38)';g.fillRect(-w/2+u*w,-h/2+v*h,uw*w*eo(cl(kk)),vh*h)}}
 if(o.box){for(const [u,v,uw,vh,kk] of o.box){if(kk<=0)continue;g.strokeStyle=RED;g.lineWidth=5;const p=eo(cl(kk));g.beginPath();g.rect(-w/2+u*w,-h/2+v*h,uw*w*p,vh*h);g.stroke()}}
 if(o.redact){const [u,v,uw,vh,kk]=o.redact;if(kk>0){g.fillStyle='#050505';g.fillRect(-w/2+u*w,-h/2+v*h,uw*w*eo(cl(kk)),vh*h)}}
 g.restore();return {P:(u,v)=>{const x=-w/2+u*w,y=-h/2+v*h,c=Math.cos(rot),sn=Math.sin(rot);return[cx+(x*c-y*sn)*s,cy+(x*sn+y*c)*s]}}}
// vista ampliada de un trozo del documento (u0,v0 = esquina, uw = ancho relativo visible)
function docZoom(g,img,u0,v0,uw,k=1){const sw=img.width*uw,sh=sw*H/W;g.save();g.globalAlpha=k;g.fillStyle='#e9e2d0';g.fillRect(0,0,W,H);g.filter='sepia(.3) contrast(1.1)';g.drawImage(img,img.width*u0,img.height*v0,sw,sh,0,0,W,H);g.filter='none';g.restore()}
// ---------------- teletipo: cabecera de transmisión interceptada
function teletypeBar(g,txt,t,t0,k){if(k<=0)return;g.save();g.globalAlpha=cl(k*2);g.fillStyle='rgba(8,12,10,.92)';g.fillRect(0,0,W,96);g.fillStyle='#39ff7a';g.fillRect(0,96,W,3);g.font='34px SE';g.fillStyle='#8dffb0';g.textBaseline='middle';g.textAlign='left';
 g.fillText(tw(txt,t,t0,30)+(Math.floor(t*3)%2?'▌':''),40,50);g.beginPath();g.fillStyle=Math.floor(t*2)%2?'#ff3030':'#5a0000';g.arc(W-60,48,12,0,7);g.fill();g.restore()}
// ---------------- ficha de persona real (sin foto libre: silueta)
function ficha(g,name,role,x,y,k,o={}){if(k<=0)return;const w=o.w||660,h=300;const s=lerp(.8,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(x,y);g.rotate(o.rot??-.03);g.scale(s,s);
 g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle='#ece4cf';g.fillRect(-w/2,-h/2,w,h);g.shadowColor='transparent';
 g.strokeStyle='rgba(180,40,40,.5)';g.lineWidth=2;g.beginPath();g.moveTo(-w/2,-h/2+62);g.lineTo(w/2,-h/2+62);g.stroke();g.strokeStyle='rgba(60,90,160,.25)';for(let i=1;i<6;i++){g.beginPath();g.moveTo(-w/2,-h/2+62+i*40);g.lineTo(w/2,-h/2+62+i*40);g.stroke()}
 const px=-w/2+30,py=-h/2+82,pw=150,ph=190;g.fillStyle='#2a2a2a';g.fillRect(px,py,pw,ph);
 if(o.img){const im=o.img;const sc=Math.max(pw/im.width,ph/im.height);g.save();g.beginPath();g.rect(px,py,pw,ph);g.clip();g.filter='grayscale(1) contrast(1.1)';g.drawImage(im,px+pw/2-im.width*sc/2+(o.dx||0),py+ph/2-im.height*sc/2+(o.dy||0),im.width*sc,im.height*sc);g.restore()}
 else{g.fillStyle='#0d0d0d';g.beginPath();g.arc(px+pw/2,py+70,36,0,7);g.fill();g.beginPath();g.moveTo(px+20,py+ph);g.quadraticCurveTo(px+pw/2,py+90,px+pw-20,py+ph);g.fill()}
 g.fillStyle='#222';g.font='26px SE';g.textAlign='left';g.textBaseline='middle';g.fillText(o.head||'FICHA',-w/2+24,-h/2+32);
 g.font='800 40px Slab';g.fillStyle='#111';g.fillText(name,px+pw+24,py+40);g.font='28px SE';g.fillStyle='#333';role.split('\n').forEach((r,i)=>g.fillText(r,px+pw+24,py+100+i*38));
 g.restore()}
// ---------------- grietas de la versión escéptica
function cracks(g,k,seed=1){if(k<=0)return;g.save();g.strokeStyle='rgba(235,245,255,.85)';g.shadowColor='rgba(150,200,255,.8)';g.shadowBlur=8;g.lineWidth=2.2;
 for(let b=0;b<7;b++){let x=W*.5+(rnd(seed+b)-.5)*200,y=H*.5+(rnd(seed+b*2)-.5)*120;const a0=b/7*Math.PI*2+rnd(seed*b)*.6;g.beginPath();g.moveTo(x,y);const n=Math.floor(14*cl(k*1.4-b*.05));for(let i=0;i<n;i++){const a=a0+(rnd(seed+b*31+i)-.5)*.9;x+=Math.cos(a)*70;y+=Math.sin(a)*70;g.lineTo(x,y)}g.stroke()}g.restore()}
function coldGrade(g,a){if(a<=0)return;g.save();g.globalCompositeOperation='color';g.globalAlpha=a*.85;g.fillStyle='#4a5866';g.fillRect(0,0,W,H);g.restore()}
// ---------------- imagen de fondo con cámara viva (fx,fy foco 0-1)
function bg(g,n,s0,s1,fx,fy,lt,dur=8,blur=0){const v=view(I[n],lerp(s0,s1,ei(lin(lt,0,dur))),fx,fy);drawView(g,I[n],v,blur);return v}
// texto en palabras que entran una a una (frase puente)
function words(g,list,t,size=100){for(const[i,w,x,y]of list){const k=wIn(t,i,.25);serif(g,w,W/2+x,H/2+y,size,k,'#fff',(1-k)*10)}}
// silueta PNG de pie (base en x,y)
function figure(g,n,x,y,h,a=1,flip=false){pic(g,n,x,y,h,a,flip)}
// cohete subiendo con estela
function rocket(g,x0,y0,x1,y1,k,w=70){if(k<=0)return;const e=ei(cl(k));const x=lerp(x0,x1,e),y=lerp(y0,y1,e);g.save();g.strokeStyle='rgba(255,230,200,.55)';g.shadowColor='rgba(255,200,150,.9)';g.shadowBlur=20;g.lineWidth=8;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(lerp(x0,x,.5)+40,lerp(y0,y,.5),x,y);g.stroke();g.restore();
 const im=I.G11,h=im.height*w/im.width;const ang=Math.atan2(y1-y0,x1-x0)+Math.PI/2;g.save();g.translate(x,y);g.rotate(ang);g.drawImage(im,-w/2,-h*.45,w,h);g.restore()}

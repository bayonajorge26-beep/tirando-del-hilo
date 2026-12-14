// Estilo del canal tal como sale en «Brasil Me Aterra…»: Montserrat (títulos, cajas, sellos) y Poppins espaciada (antetítulos).
// Este archivo se carga después de core.js y piezas.js y sustituye sus textos.
const MS='Mont',PO='Pop';
function sh(g,b=24){g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=b;g.shadowOffsetY=4}
// antetítulo pequeño en mayúsculas muy espaciadas
function kick(g,txt,x,y,k,size=24,align='center',col='#fff'){if(k<=0)return;g.save();g.globalAlpha=cl(k*2);g.font=`600 ${size}px ${PO}`;g.letterSpacing=(size*.42)+'px';g.textAlign=align;g.textBaseline='middle';sh(g,16);g.fillStyle=col;
 const dx=align==='center'?size*.21:0;g.fillText(txt.toUpperCase(),x+dx,y+(1-eo(cl(k)))*14);g.restore()}
// caja roja con texto blanco (frase clave)
function rbox(g,txt,x,y,k,size=46,align='center'){if(k<=0)return;g.save();g.font=`800 ${size}px ${MS}`;const w=g.measureText(txt).width+size*.7,h=size*1.32;const xx=align==='center'?x-w/2:align==='right'?x-w:x;const e=eo(cl(k*1.6));
 g.globalAlpha=cl(k*3);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=20;g.fillStyle='#e3121b';g.fillRect(xx,y-h/2,w*e,h);g.shadowColor='transparent';g.save();g.beginPath();g.rect(xx,y-h/2,w*e,h);g.clip();g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,xx+size*.35,y+size*.04);g.restore();g.restore()}
// título en mayúsculas con subrayado rojo
function title(g,txt,x,y,k,size=60,align='center'){if(k<=0)return;g.save();g.globalAlpha=cl(k*2);g.font=`800 ${size}px ${MS}`;g.textAlign=align;g.textBaseline='middle';sh(g);g.fillStyle='#fff';const s=lerp(1.12,1,eo(cl(k)));g.translate(x,y);g.scale(s,s);g.fillText(txt.toUpperCase(),0,0);
 const w=g.measureText(txt.toUpperCase()).width;g.shadowColor='transparent';g.fillStyle='#e3121b';const x0=align==='center'?-w/2:align==='right'?-w:0;g.fillRect(x0,size*.62,w*eo(cl(k*1.5-.3)),Math.max(4,size*.08));g.restore()}
// número o palabra enorme
function huge(g,txt,x,y,k,size=220,col='#e3121b'){if(k<=0)return;g.save();g.globalAlpha=cl(k*2);g.translate(x,y);const s=lerp(1.25,1,eo(cl(k)));g.scale(s,s);g.font=`900 ${size}px ${MS}`;g.textAlign='center';g.textBaseline='middle';g.shadowColor=col==='#e3121b'?'rgba(227,18,27,.55)':'rgba(0,0,0,.8)';g.shadowBlur=40;g.fillStyle=col;g.fillText(txt,0,0);g.restore()}
// ---- sustituciones de las piezas antiguas
label=function(g,txt,x,y,k,size=34,align='left'){title(g,txt,x,y,k,size*.95,align)};
bigT=function(g,txt,y,k,size=110,col='#fff'){title(g,txt,W/2,y,k,size*.85,'center')};
bigDate=function(g,l1,l2,k,out=0,y=H/2){if(k<=0||out>=1)return;g.save();g.globalAlpha=1-out;if(l2){kick(g,l2,W/2,y+90,k,30);}title(g,l1,W/2,y-20,k,110);g.restore()};
serif=function(g,txt,x,y,size,a){rbox(g,txt,x,y,a,Math.min(64,size*.62))};
cap=function(g,kk,txt,x,y,k,size=44,align='left'){const cx=align==='center'?x:x;if(kk)kick(g,kk,align==='center'?x:x,y-6,k,20,align);rbox(g,txt,cx,y+size*.9,k,size,align)};
// sello: rojo intenso con fondo claro translúcido para que se lea sobre cualquier fondo
stamp=function(g,txt,x,y,rot,k,size=70,col='#e3121b'){if(k<=0)return;const s=lerp(1.9,1,eo(cl(k*1.5)));g.save();g.globalAlpha=cl(k*3);g.translate(x,y);g.rotate(rot);g.scale(s,s);g.font=`800 ${size}px ${MS}`;g.textAlign='center';g.textBaseline='middle';
 const w=g.measureText(txt).width+size*.9,h=size*1.45;g.fillStyle='rgba(245,238,225,.88)';g.fillRect(-w/2,-h/2,w,h);g.strokeStyle=col;g.lineWidth=size*.09;g.strokeRect(-w/2+size*.12,-h/2+size*.12,w-size*.24,h-size*.24);g.fillStyle=col;g.fillText(txt,0,size*.04);
 g.globalCompositeOperation='destination-out';for(let i=0;i<70;i++){g.globalAlpha=.35;g.beginPath();g.arc((rnd(i*3.7+txt.length)-.5)*w,(rnd(i*5.3)-.5)*h,rnd(i*1.1)*size*.09,0,7);g.fill()}g.restore()};
cyr=function(g,ru,es,x,y,k,km,size=64,align='center'){if(k<=0)return;let s;if(km<=0)s=ru;else if(km>=1)s=es;else{const n=es.length;s='';for(let i=0;i<n;i++){const ki=cl(km*1.4-i/n*.4);s+=ki>=1?es[i]:(ki>0?CYR[Math.floor(rnd(i+Math.floor(km*40))*CYR.length)]:(ru[i]||''))}}
 title(g,s,x,y,k,size*.9,align)};
bubble=function(g,txt,x,y,k,size=34){rbox(g,txt,x,y-size,k,size*.9)};
// fondo oscuro con textura en lugar de negro (radial gris carbón + grano + polvo)
function bgDark(g,t,tint='40,40,44'){const gr=g.createRadialGradient(W/2,H/2,80,W/2,H/2,1150);gr.addColorStop(0,`rgb(${tint})`);gr.addColorStop(.6,'rgb(18,18,20)');gr.addColorStop(1,'rgb(6,6,7)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.save();g.globalAlpha=.10;for(let i=0;i<5;i++){const r=300+i*160;g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=60;g.beginPath();g.arc(W/2,H/2,r+Math.sin(t*.3+i)*8,0,7);g.stroke()}g.restore();
 g.save();g.globalAlpha=.22;g.fillStyle='#fff';for(let i=0;i<60;i++){const x=(rnd(i*7.1)*W+t*12*(rnd(i)-.3))%W,y=(rnd(i*3.9)*H+t*8)%H;g.fillRect(x,y,1.6,1.6)}g.restore()}
// imagen desenfocada de fondo (para poner texto o recortes encima)
function bgBlur(g,n,lt,b=14,dark=.45){const v=view(I[n],1.15+.03*Math.sin(lt*.4),.5,.5);drawView(g,I[n],v,b);shade(g,dark);return v}
// fichas y escritorio con la tipografía nueva
ficha=(function(old){return function(g,name,role,x,y,k,o={}){if(k<=0)return;const w=o.w||660,h=300;const s=lerp(.8,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(x,y);g.rotate(o.rot??-.03);g.scale(s,s);
 g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle='#efeae0';g.fillRect(-w/2,-h/2,w,h);g.shadowColor='transparent';
 const px=-w/2+28,py=-h/2+70,pw=160,ph=200;g.fillStyle='#2a2a2a';g.fillRect(px,py,pw,ph);
 if(o.img){const im=o.img;const sc=Math.max(pw/im.width,ph/im.height);g.save();g.beginPath();g.rect(px,py,pw,ph);g.clip();g.filter='grayscale(1) contrast(1.1)';g.drawImage(im,px+pw/2-im.width*sc/2+(o.dx||0),py+ph/2-im.height*sc/2+(o.dy||0),im.width*sc,im.height*sc);g.restore()}
 else{g.fillStyle='#111';g.beginPath();g.arc(px+pw/2,py+72,38,0,7);g.fill();g.beginPath();g.moveTo(px+18,py+ph);g.quadraticCurveTo(px+pw/2,py+96,px+pw-18,py+ph);g.fill()}
 g.font=`600 18px ${PO}`;g.letterSpacing='6px';g.fillStyle='#e3121b';g.textAlign='left';g.textBaseline='middle';g.fillText((o.head||'FICHA').toUpperCase(),-w/2+28,-h/2+36);g.letterSpacing='0px';
 g.font=`800 40px ${MS}`;g.fillStyle='#111';g.fillText(name,px+pw+26,py+40);g.fillStyle='#e3121b';g.fillRect(px+pw+26,py+70,80,5);g.font=`500 27px ${PO}`;g.fillStyle='#333';role.split('\n').forEach((r,i)=>g.fillText(r,px+pw+26,py+118+i*38));g.restore()}})();
// escritorio retro como en Brasil (verde azulado, carpetas amarillas, barra «Inicio»)
desktop=function(g,t,folders=['EXPEDIENTES','LA_RED_1978','PETROZAVODSK_77','DALNEGORSK_86']){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1d6461');gr.addColorStop(1,'#123f3d');g.fillStyle=gr;g.fillRect(0,0,W,H);
 folders.forEach((n,i)=>{const x=150,y=170+i*190;g.fillStyle='#d9a920';g.fillRect(x-48,y-36,40,14);g.fillStyle='#f4c430';g.fillRect(x-48,y-26,96,66);g.fillStyle='#ffd95a';g.fillRect(x-48,y-12,96,52);g.font=`600 17px ${PO}`;g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(n,x,y+66)});
 g.fillStyle='#c7c7c7';g.fillRect(0,H-44,W,44);g.fillStyle='#fff';g.fillRect(0,H-44,W,2);g.fillStyle='#dcdcdc';g.fillRect(8,H-38,110,32);g.strokeStyle='#777';g.strokeRect(8,H-38,110,32);g.font=`700 18px ${PO}`;g.fillStyle='#111';g.textAlign='left';g.fillText('Inicio',30,H-21)};
win=function(g,x,y,w,h,ttl,k){if(k<=0)return null;const s=lerp(.86,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(x+w/2,y+h/2);g.scale(s,s);g.translate(-w/2,-h/2);
 g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle='#d4d0c8';g.fillRect(0,0,w,h);g.shadowColor='transparent';g.fillStyle='#fff';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h);
 const tg=g.createLinearGradient(0,0,w,0);tg.addColorStop(0,'#0a246a');tg.addColorStop(1,'#3a6ea5');g.fillStyle=tg;g.fillRect(4,4,w-8,34);g.font=`600 18px ${PO}`;g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';g.fillText(ttl,14,22);
 for(let i=0;i<3;i++){g.fillStyle='#d4d0c8';g.fillRect(w-34-i*30,9,24,22)}g.fillStyle='#f3efe6';g.fillRect(8,44,w-16,h-52);
 return {done:()=>g.restore(),cx:8,cy:44,cw:w-16,ch:h-52}};
// secuencias de fotogramas (globo 3D)
function seqDraw(g,key,t,a,b,n){const f=Math.min(n-1,Math.max(0,Math.floor(lin(t,a,b)*(n-1))));const im=I[key+f];if(im)g.drawImage(im,0,0,W,H)}
window.ready=window.ready.then(async()=>{for(const f of ['800 40px Mont','900 40px Mont','600 40px Pop','500 40px Pop'])await document.fonts.load(f);await document.fonts.load('800 40px Mont','ПЕТРОЗАВОДСК СЕТКА ВОРОНЕЖ МОСКВА ПЛЕСЕЦК')});

function picGlow(g,n,x,y,h,a=1,flip=false){if(a<=0)return;const im=I[n];const w=im.width*h/im.height;g.save();g.globalAlpha=a;g.translate(x,y);if(flip)g.scale(-1,1);g.shadowColor='rgba(200,225,255,.55)';g.shadowBlur=36;g.drawImage(im,-w/2,-h,w,h);g.shadowBlur=0;g.drawImage(im,-w/2,-h,w,h);g.restore()}

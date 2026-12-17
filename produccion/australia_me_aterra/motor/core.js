{const _a=CanvasRenderingContext2D.prototype.arc;CanvasRenderingContext2D.prototype.arc=function(x,y,r,...o){return _a.call(this,x,y,Math.max(0,r),...o)};}
// Motor base copiado de lib/espana_me_aterra (talavera.html) + piezas nuevas de Rusia en piezas.js
const W=1920,H=1080,C=document.getElementById('c'),G=C.getContext('2d');
const T=i=>WD[i][1],TE=i=>WD[i][2];
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
const BA=mk(),BB=mk(),BC=mk();
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lin=(t,a,b)=>cl((t-a)/(b-a));
const eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?16*x**5:1-Math.pow(-2*x+2,5)/2,back=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ei=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const lerp=(a,b,t)=>a+(b-a)*t;
const rnd=s=>{let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const step=(t,fps=10)=>Math.floor(t*fps)/fps;
const I={};
const load=n=>new Promise(r=>{const im=new Image();im.onload=()=>{I[n]=im;r()};im.onerror=()=>r();im.src=IMGS[n]});
const RED='#e3121b';
// ---------------- helpers base
function view(img,s,fx,fy){const k=Math.max(W/img.width,H/img.height)*s;const iw=img.width*k,ih=img.height*k;let x=W/2-fx*iw,y=H/2-fy*ih;x=Math.min(0,Math.max(W-iw,x));y=Math.min(0,Math.max(H-ih,y));return{k,x,y,iw,ih,P:(u,v)=>[x+u*iw,y+v*ih],S:px=>px*k}}
function drawView(g,img,v,blur=0){g.save();if(blur>.3)g.filter=`blur(${blur}px)`;g.drawImage(img,v.x,v.y,v.iw,v.ih);g.restore()}
function vign(g,s=.6){const gr=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*1.05);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,`rgba(0,0,0,${s})`);g.fillStyle=gr;g.fillRect(0,0,W,H)}
function shade(g,a){g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,W,H)}
function wIn(t,i,d=.25){return eo(lin(t,T(i)-.06,T(i)-.06+d))}
function sil(g,k,x,y,h,a=1,flip=false,jit=0){const im=I['sil'+k];const w=im.width*h/im.height;g.save();g.globalAlpha=a;g.translate(x+jit,y);if(flip)g.scale(-1,1);g.drawImage(im,-w/2,-h,w,h);g.restore()}
function obj(g,img,x,y,w,rot=0,a=1,sh=1){const h=img.height*w/img.width;g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(rot);if(sh){g.shadowColor=`rgba(0,0,0,${.6*sh})`;g.shadowBlur=40;g.shadowOffsetX=16;g.shadowOffsetY=24}g.drawImage(img,-w/2,-h/2,w,h);g.restore()}
function label(g,txt,x,y,k,size=34,align='left'){if(k<=0)return;g.save();g.globalAlpha=cl(k*1.5);g.font=`700 ${size}px Osw`;g.textAlign=align;g.textBaseline='middle';const s='['+txt+']';const w=g.measureText(s).width;const xx=align==='left'?x:align==='center'?x-w/2:x-w;
 g.fillStyle='rgba(0,0,0,.55)';g.fillRect(xx-12,y-size*.7,(w+24)*eo(k),size*1.4);g.save();g.beginPath();g.rect(xx-12,y-size,(w+24)*eo(k),size*2);g.clip();g.fillStyle='#fff';g.fillText(s,x,y);g.restore();g.restore()}
function callout(g,x1,y1,x2,y2,k,col='#fff'){if(k<=0)return;const e=eo(k);const xe=lerp(x1,x2,e),ye=lerp(y1,y2,e);g.save();g.strokeStyle=col;g.lineWidth=4;g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=8;g.beginPath();g.moveTo(x1,y1);g.lineTo(xe,ye);g.stroke();
 g.fillStyle=col;g.beginPath();g.arc(x1,y1,7,0,7);g.fill();if(e>.95){const p=1+.15*Math.sin(performance.now?0:0);g.shadowColor='rgba(255,255,255,.9)';g.shadowBlur=30;g.beginPath();g.arc(x2,y2,16,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(x2,y2,30,0,7);g.fill()}g.restore()}
function bigDate(g,l1,l2,k,out=0,y=H/2){if(k<=0||out>=1)return;g.save();g.globalAlpha=cl(k*2)*(1-out);g.translate(W/2,y-out*60);const s=lerp(1.25,1,eo(k));g.scale(s,s);g.textAlign='center';g.textBaseline='middle';g.font='800 128px Slab';g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=30;g.shadowOffsetY=8;g.fillStyle='#fff';g.fillText(l1,0,l2?-55:0);if(l2){g.font='800 74px Slab';g.fillText(l2,0,70)}g.restore()}
function orb(g,x,y,r,a,t){if(a<=0)return;const f=1+.03*Math.sin(t*19)+.02*Math.sin(t*31);const w=r*13*f,h=I.ufo.height*w/I.ufo.width;g.save();g.globalAlpha=a;g.drawImage(I.ufo,x-w/2,y-h/2,w,h);g.globalCompositeOperation='lighter';g.globalAlpha=a*.25;g.drawImage(I.ufo,x-w/2,y-h/2,w,h);g.restore()}
function serif(g,txt,x,y,size,a,col='#fff',blur=0,align='center'){if(a<=0)return;g.save();g.globalAlpha=a;g.font=`italic ${size}px PF`;g.textAlign=align;g.textBaseline='middle';if(blur>.3)g.filter=`blur(${blur}px)`;g.shadowColor='rgba(255,255,255,.55)';g.shadowBlur=size*.4;g.fillStyle=col;g.fillText(txt,x,y);g.shadowBlur=0;g.fillText(txt,x,y);g.restore()}
function stamp(g,txt,x,y,rot,k,size=70,col=RED){if(k<=0)return;const s=lerp(1.8,1,eo(cl(k*1.4)));g.save();g.globalAlpha=cl(k*3)*.92;g.translate(x,y);g.rotate(rot);g.scale(s,s);g.font=`700 ${size}px Osw`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(txt).width+50;g.strokeStyle=col;g.lineWidth=7;g.strokeRect(-w/2,-size*.75,w,size*1.5);g.lineWidth=2.5;g.strokeRect(-w/2+10,-size*.75+10,w-20,size*1.5-20);g.fillStyle=col;g.fillText(txt,0,4);g.restore()}
function redX(g,x,y,s,k){if(k<=0)return;g.save();g.strokeStyle=RED;g.lineWidth=s*.16;g.lineCap='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;const a=eo(cl(k*2)),b=eo(cl(k*2-1));g.beginPath();g.moveTo(x-s/2,y-s/2);g.lineTo(x-s/2+s*a,y-s/2+s*a);g.stroke();if(b>0){g.beginPath();g.moveTo(x+s/2,y-s/2);g.lineTo(x+s/2-s*b,y-s/2+s*b);g.stroke()}g.restore()}
function tw(txt,t,t0,cps=26){const n=Math.floor(cl((t-t0)*cps,0,txt.length));return txt.slice(0,n)}
// ---------------- muñecos (pictogramas propios)
function muneco(g,x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=o.a??1;const col=o.col||'#f2f2f2';
 g.shadowColor='rgba(255,255,255,.35)';g.shadowBlur=18;g.fillStyle=col;
 g.beginPath();g.moveTo(-62,150);g.quadraticCurveTo(-66,60,0,58);g.quadraticCurveTo(66,60,62,150);g.closePath();g.fill(); // cuerpo
 g.beginPath();g.arc(0,0,48,0,7);g.fill();g.shadowBlur=0; // cabeza
 if(o.cap){g.fillStyle='#3d4a2a';g.beginPath();g.ellipse(0,-34,50,18,0,Math.PI,0);g.fill();g.fillRect(-50,-36,100,10);g.fillRect(10,-30,52,8)}
 g.fillStyle='#111';const ex=o.look||0;
 if(o.expr==='shock'){g.beginPath();g.arc(-16+ex,-4,8,0,7);g.arc(16+ex,-4,8,0,7);g.fill();g.beginPath();g.ellipse(ex,24,9,12,0,0,7);g.fill()}
 else if(o.expr==='bored'){g.fillRect(-26+ex,-6,18,5);g.fillRect(8+ex,-6,18,5);g.fillRect(-10+ex,22,20,4)}
 else{g.beginPath();g.arc(-16+ex,-4,6,0,7);g.arc(16+ex,-4,6,0,7);g.fill();g.lineWidth=4;g.strokeStyle='#111';g.beginPath();g.arc(ex,14,12,.2*Math.PI,.8*Math.PI);g.stroke()}
 if(o.mark){g.fillStyle=RED;g.font='700 70px Osw';g.textAlign='center';g.fillText(o.mark,0,-70)}
 g.restore()}
function bubble(g,txt,x,y,k,size=34){if(k<=0)return;g.save();g.globalAlpha=cl(k*2);g.font=`700 ${size}px Osw`;const w=g.measureText(txt).width+48,h=size*1.8;const s=back(cl(k));g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.beginPath();g.roundRect(-w/2,-h,w,h,18);g.fill();g.beginPath();g.moveTo(-14,-2);g.lineTo(0,22);g.lineTo(14,-2);g.fill();g.fillStyle='#111';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,-h/2);g.restore()}
// ---------------- ordenador del investigador
function desktop(g,t){g.fillStyle='#0b0505';g.fillRect(0,0,W,H);g.save();g.strokeStyle='rgba(227,18,27,.07)';g.lineWidth=1;g.beginPath();for(let x=0;x<W;x+=60){g.moveTo(x,0);g.lineTo(x,H)}for(let y=0;y<H;y+=60){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();g.restore();
 const gr=g.createRadialGradient(W/2,H/2,100,W/2,H/2,1100);gr.addColorStop(0,'rgba(120,10,10,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='#160707';g.fillRect(0,0,W,54);g.fillStyle=RED;g.fillRect(0,54,W,2);g.font='26px SE';g.fillStyle='#e8d8d0';g.textBaseline='middle';g.textAlign='left';g.fillText('◉ TDH-OS   Archivo   Expedientes   Mapas',24,28);g.textAlign='right';g.fillText('23:47',W-28,28);
 const icons=[['EXPEDIENTES',150],['MAPAS',330],['NOTAS',510]];icons.forEach(([n,y])=>{folder(g,90,y,1);g.font='22px SE';g.fillStyle='#e8d8d0';g.textAlign='center';g.fillText(n,90,y+70)})}
function folder(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#8b1a14';g.fillRect(-46,-30,40,12);g.fillStyle='#c0261d';g.fillRect(-46,-20,92,62);g.fillStyle='#e0392c';g.fillRect(-46,-8,92,50);g.restore()}
function win(g,x,y,w,h,title,k){if(k<=0)return null;const s=lerp(.85,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(x+w/2,y+h/2);g.scale(s,s);g.translate(-w/2,-h/2);
 g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=50;g.shadowOffsetY=20;g.fillStyle='#120808';g.fillRect(0,0,w,h);g.shadowColor='transparent';g.strokeStyle='#7a1010';g.lineWidth=3;g.strokeRect(0,0,w,h);
 const tg=g.createLinearGradient(0,0,w,0);tg.addColorStop(0,'#9b1111');tg.addColorStop(1,'#3a0606');g.fillStyle=tg;g.fillRect(0,0,w,46);g.font='24px SE';g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';g.fillText(title,16,24);
 ['#e8d8d0','#e8d8d0','#e8d8d0'].forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=2;g.strokeRect(w-40-i*34,12,22,22)});g.beginPath();g.moveTo(w-36,16);g.lineTo(w-22,30);g.moveTo(w-22,16);g.lineTo(w-36,30);g.stroke();
 return {done:()=>g.restore(),cx:0,cy:46,cw:w,ch:h-46}}
function scan(g,a=.10){g.save();g.fillStyle=`rgba(0,0,0,${a})`;for(let y=0;y<H;y+=4)g.fillRect(0,y,W,2);g.restore()}
// ---------------- mapas
const PM={};function path(k,d){return PM[k]||(PM[k]=new Path2D(d))}
function pin(g,x,y,k){if(k<=0)return;const s=back(cl(k));g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(6,16,14,6,0,0,7);g.fill();g.strokeStyle='#ddd';g.lineWidth=4;g.beginPath();g.moveTo(0,0);g.lineTo(0,14);g.stroke();g.fillStyle=RED;g.strokeStyle='#5a0000';g.lineWidth=2;g.beginPath();g.arc(0,-8,17,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(-6,-14,5,0,7);g.fill();g.restore()}
function thread(g,pts,k){if(k<=0||pts.length<2)return;const segs=pts.length-1,tot=k*segs;g.save();g.strokeStyle='#ff2a2a';g.lineWidth=5;g.shadowColor='rgba(255,0,0,.8)';g.shadowBlur=12;g.beginPath();g.moveTo(pts[0][0],pts[0][1]-8);
 for(let i=0;i<segs;i++){const f=cl(tot-i);if(f<=0)break;const [x0,y0]=pts[i],[x1,y1]=pts[i+1];const mx=(x0+x1)/2,my=(y0+y1)/2+Math.hypot(x1-x0,y1-y0)*.12;const N=24;for(let n=1;n<=N*f;n++){const u=n/N;const x=(1-u)*(1-u)*x0+2*u*(1-u)*mx+u*u*x1,y=(1-u)*(1-u)*(y0-8)+2*u*(1-u)*my+u*u*(y1-8);g.lineTo(x,y)}}g.stroke();g.restore()}
function spainMap(g,t,lt){g.fillStyle='#070303';g.fillRect(0,0,W,H);const gr=g.createRadialGradient(W/2,H/2,100,W/2,H/2,1000);gr.addColorStop(0,'rgba(90,6,6,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.save();g.fillStyle='#1a0a0a';g.fill(path('pt',M1.pt));g.shadowColor='rgba(255,0,0,.7)';g.shadowBlur=40;const rg=g.createLinearGradient(500,100,1500,800);rg.addColorStop(0,'#d41c1c');rg.addColorStop(1,'#6e0606');g.fillStyle=rg;g.fill(path('es',M1.main));g.fill(path('can',M1.can));g.shadowBlur=0;g.strokeStyle='rgba(255,120,120,.6)';g.lineWidth=1.5;g.stroke(path('es',M1.main));g.stroke(path('can',M1.can));
 g.strokeStyle='rgba(255,90,90,.45)';g.lineWidth=2;g.strokeRect(285,585,430,210);g.restore()}
// ---------------- texturas y grano
const GR=[];function grains(){for(let k=0;k<6;k++){const c=document.createElement('canvas');c.width=480;c.height=270;const g=c.getContext('2d');const d=g.createImageData(480,270);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);GR.push(c)}}
// ======================= ESCENAS =======================
function pic(g,n,x,y,h,a=1,flip=false){if(a<=0)return;const im=I[n];const w=im.width*h/im.height;g.save();g.globalAlpha=a;g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(im,-w/2,-h,w,h);g.restore()}
function glow(g,n,x,y,w,a=1){if(a<=0)return;const im=I[n];const h=im.height*w/im.width;g.save();g.globalAlpha=cl(a);g.globalCompositeOperation='screen';g.drawImage(im,x-w/2,y-h/2,w,h);g.restore()}
function lightFig(g,fx,fy,FH,t,a){if(a<=0)return;if(!window.FIG){const p=new Path2D();p.ellipse(0,-.93,.045,.06,0,0,7);p.moveTo(-.07,-.85);p.lineTo(.07,-.85);p.lineTo(.085,-.45);p.lineTo(.05,0);p.lineTo(.015,0);p.lineTo(0,-.4);p.lineTo(-.015,0);p.lineTo(-.05,0);p.lineTo(-.085,-.45);p.closePath();
 p.moveTo(.07,-.84);p.lineTo(.13,-.80);p.lineTo(.17,-.30);p.lineTo(.145,-.29);p.lineTo(.11,-.72);p.lineTo(.075,-.70);p.closePath();p.moveTo(-.07,-.84);p.lineTo(-.13,-.80);p.lineTo(-.17,-.30);p.lineTo(-.145,-.29);p.lineTo(-.11,-.72);p.lineTo(-.075,-.70);p.closePath();
 const tc=document.createElement('canvas').getContext('2d');const pts=[];let i=0;while(pts.length<900&&i<20000){const x=(rnd(i*3.1)-.5)*.4,y=-rnd(i*7.7)*1.0;if(tc.isPointInPath(p,x,y))pts.push([x,y,rnd(i*1.3)]);i++}window.FIG=pts}
 g.save();g.globalAlpha=a*.9;g.globalCompositeOperation='lighter';g.shadowColor='rgba(150,255,190,.9)';g.shadowBlur=14;for(const [x,y,r] of window.FIG){g.fillStyle=`rgba(170,255,200,${.35+.6*r})`;g.beginPath();g.arc(fx+x*FH+Math.sin(t*6+r*40)*1.2,fy+y*FH,1.6+r*3*FH/430,0,7);g.fill()}g.restore()}
function canMap(g){g.fillStyle='#04070c';g.fillRect(0,0,W,H);const gr=g.createRadialGradient(W/2,H/2,100,W/2,H/2,1100);gr.addColorStop(0,'rgba(20,40,70,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.save();g.shadowColor='rgba(255,0,0,.6)';g.shadowBlur=30;const rg=g.createLinearGradient(0,200,0,1000);rg.addColorStop(0,'#c81818');rg.addColorStop(1,'#6e0606');g.fillStyle=rg;g.fill(path('m3',M3.es));g.shadowBlur=0;g.strokeStyle='rgba(255,120,120,.6)';g.lineWidth=2;g.stroke(path('m3',M3.es));g.restore()}
function rowsX(g,items,x,y,t,size=46){items.forEach(([txt,t0,tx],i)=>{const k=lin(t,t0,t0+.3);if(k<=0)return;g.save();g.globalAlpha=k;g.font=`700 ${size}px Osw`;g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,x,y+i*size*1.8);const w=g.measureText(txt).width;g.restore();if(tx)redX(g,x+w+60,y+i*size*1.8,size*1.2,lin(t,tx,tx+.35))})}
function sky(g,c1='#03060d',c2='#0b1426'){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,W,H)}
function bigT(g,txt,y,k,size=110,col='#fff'){if(k<=0)return;g.save();g.globalAlpha=cl(k*2);g.translate(W/2,y);const s=lerp(1.2,1,eo(cl(k)));g.scale(s,s);g.font=`800 ${size}px Slab`;g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=30;g.fillStyle=col;g.fillText(txt,0,0);g.restore()}


// ---------------- transiciones
const TD=.38;
function drawScene(i,g,t){g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';g.fillStyle='#000';g.fillRect(0,0,W,H);SC[i].draw(g,t,t-SC[i].a);g.restore()}
function smear(src,dx,dy){G.fillStyle='#000';G.fillRect(0,0,W,H);const n=9;G.globalCompositeOperation='lighter';G.globalAlpha=1/n;for(let k=0;k<n;k++){const f=k/(n-1)-.5;G.drawImage(src,dx*f,dy*f)}G.globalAlpha=1;G.globalCompositeOperation='source-over'}
window.render=function(t){
  G.setTransform(1,0,0,1,0,0);G.filter='none';G.globalAlpha=1;
  let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k].a)i=k;
  let tk=-1;for(let k=1;k<SC.length;k++)if(SC[k].tr&&Math.abs(t-SC[k].a)<TD/2)tk=k;
  if(tk<0){drawScene(i,G,t)}else{
    const b=SC[tk].a,p=cl((t-(b-TD/2))/TD),e=eio(p),de=Math.abs(eio(cl(p+.06))-eio(cl(p-.06)))/.12;
    const ga=BA.getContext('2d'),gb=BB.getContext('2d'),gc=BC.getContext('2d');drawScene(tk-1,ga,t);drawScene(tk,gb,t);const ty=SC[tk].tr;
    if(ty==='L'||ty==='U'){gc.setTransform(1,0,0,1,0,0);gc.fillStyle='#000';gc.fillRect(0,0,W,H);const hor=ty==='L',D=hor?W:H;const o=e*D;
      if(hor){gc.drawImage(BA,-o,0);gc.drawImage(BB,D-o,0)}else{gc.drawImage(BA,0,-o);gc.drawImage(BB,0,D-o)}
      const v=de*D*.06;smear(BC,hor?-v:0,hor?0:-v)}
    else{G.fillStyle='#000';G.fillRect(0,0,W,H);
      G.save();G.filter=`blur(${(1-e)*18}px)`;G.translate(W/2,H/2);const sb=lerp(1.35,1,e);G.scale(sb,sb);G.translate(-W/2,-H/2);G.drawImage(BB,0,0);G.restore();
      G.save();G.globalAlpha=1-e;G.filter=`blur(${e*18}px)`;G.translate(W/2,H/2);const sa=lerp(1,1.6,e);G.scale(sa,sa);G.translate(-W/2,-H/2);G.drawImage(BA,0,0);G.restore();
      const fl=Math.max(0,1-Math.abs(p-.5)*5);if(fl>0){G.fillStyle=`rgba(255,255,255,${fl*.18})`;G.fillRect(0,0,W,H)}}
  }
  G.save();G.globalCompositeOperation='overlay';G.globalAlpha=.10;G.drawImage(GR[Math.floor(t*24)%GR.length],0,0,W,H);G.restore();
};

window.ready=(async()=>{await Promise.all(Object.keys(IMGS).map(load));grains();for(const f of ['800 40px Slab','40px SE','700 40px Osw','italic 40px PF'])await document.fonts.load(f);})();

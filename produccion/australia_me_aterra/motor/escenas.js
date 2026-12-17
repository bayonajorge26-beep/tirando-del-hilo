// «Las Abducciones Me Aterran…» · escenas declarativas
// Cada escena empieza en una frase de la voz (se busca en WD) y sus textos entran en otras frases.
// S('frase', {bg|blur|map|dark, fx, el:[[tipo, texto, x, y, cuándo, tamaño, {op}]]})
// tipos: k antetítulo · r caja roja · t título · h enorme · s sello · f ficha · p PNG · o brillo · q nota escrita · c ventana de metraje real · x función
const NRM=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const NW=WD.map(w=>NRM(w[0]));
const ERR=[],SS=[];
const TT=i=>WD[Math.min(i,WD.length-1)][1];
function FIND(ph,from=0){const tk=NRM(ph).split(/\s+/).filter(Boolean);for(let i=from;i<NW.length;i++){let ok=true;for(let j=0;j<tk.length;j++)if(NW[i+j]!==tk[j]){ok=false;break}if(ok)return i}ERR.push(ph+' @'+from);return from}
function S(cue,o={}){SS.push([cue,o])}
function BUILD(){let cur=0;const out=[];const TRS=['L','Z','U','Z'];
 SS.forEach(([cue,o],n)=>{let a=0,ix=0;if(n>0){ix=FIND(cue,cur);a=Math.max(0,TT(ix)-.1);cur=ix}
  const tm=v=>v==null?null:typeof v==='number'?a+v:TT(FIND(v,ix))-.05;
  const els=(o.el||[]).map(e=>{if(e[0]==='f'){const [,n,role,x,y,at,op={}]=e;e=['f',n,x,y,at,0,{...op,role}]}const [ty,tx,x,y,at,sz,op={}]=e;return{ty,tx,x,y,t0:tm(at??.05),sz,op,t1:op.out!=null?tm(op.out):null}});
  out.push({a,tr:n===0?(o.tr??null):(o.tr===undefined?TRS[n%4]:o.tr),o,els,draw(g,t,lt){DRAW(this,g,t,lt)}})});
 if(ERR.length&&typeof console!=='undefined')console.log('CUE NO ENCONTRADO: '+ERR.join(' | '));
 return out}
// línea de tiempo para efectos y metraje (la lee sfx.py vía tl.mjs)
function TIMELINE(SC){return{scenes:SC.map(s=>({a:+s.a.toFixed(3),tr:s.tr})),stamps:SC.flatMap(s=>s.els.filter(e=>e.ty==='s').map(e=>+e.t0.toFixed(3))),
 big:SC.flatMap(s=>s.els.filter(e=>e.ty==='h').map(e=>+e.t0.toFixed(3))),notes:SC.flatMap(s=>s.els.filter(e=>e.ty==='q').map(e=>+e.t0.toFixed(3))),
 clips:SC.flatMap((s,i)=>s.els.filter(e=>e.ty==='c').map(e=>({id:e.op.id,t:+(e.t0+.15).toFixed(3),d:+(((SC[i+1]?.a)??(e.t0+8))-e.t0-.35).toFixed(3)}))),err:ERR}}
if(typeof module!=='undefined')module.exports={};

// ---------------- dibujo
function DRAW(s,g,t,lt){const o=s.o;let v=null;
 if(o.bg){const [n,s0=1.14,s1=1.02,fx=.5,fy=.5,blur=0]=o.bg;v=bg(g,n,s0,s1,fx,fy,lt,o.dur||9,blur)}
 else if(o.blur){v=bgBlur(g,o.blur[0],lt,o.blur[1]??14,o.blur[2]??.5)}
 else if(o.map){mapDraw(g,t,lt,o.map,s)}
 else bgDark(g,t,o.dark||undefined);
 if(o.shade)shade(g,o.shade);
 if(o.cold)coldGrade(g,o.cold);
 if(o.fx==='snow')snow(g,t,.7);else if(o.fx==='rain')rain(g,t,.55);else if(o.fx==='fog')fog(g,t,.45);else if(o.fx==='flick')flick(g,t);
 if(o.pre)o.pre(g,t,lt,v,s);
 for(const e of s.els)EL(g,e,t,lt,v);
 if(o.post)o.post(g,t,lt,v,s);
 vign(g,o.vg??.55)}
function EL(g,e,t,lt,v){let k=lin(t,e.t0,e.t0+(e.op.d||.35));if(e.t1!=null)k*=1-lin(t,e.t1,e.t1+.22);if(k<=0)return;const {x,y,tx,sz,op}=e;
 switch(e.ty){
 case'k':kick(g,tx,x,y,k,sz||28,op.al||'center');break;
 case'r':rbox(g,tx,x,y,k,sz||56,op.al||'center');break;
 case't':title(g,tx,x,y,k,sz||64,op.al||'center');break;
 case'h':huge(g,tx,x,y,k,sz||180,op.col||'#fff');break;
 case's':stamp(g,tx,x,y,op.rot??-.05,k,sz||46);break;
 case'f':ficha(g,tx,op.role||'',x,y,k,{head:op.head||'FICHA',w:op.w});break;
 case'p':{const e2=eo(cl(k));const fr=op.from||'b';let dx=0,dy=0;if(fr==='l')dx=-(1-e2)*600;else if(fr==='r')dx=(1-e2)*600;else if(fr==='b')dy=(1-e2)*140;else if(fr==='t')dy=-(1-e2)*300;
  const dr=(op.dr||0)*(t-e.t0),bob=op.bob?Math.sin(t*1.6)*op.bob:0;(op.glow?picGlow:pic)(g,tx,x+dx+dr,y+dy+bob,sz,cl(k*1.6)*(op.a??1),op.flip);break}
 case'o':glow(g,tx,x,y,sz*(1+.04*Math.sin(t*5)),k*(op.a??1));break;
 case'q':note(g,tx,x,y,k,t,e.t0,sz||34,op);break;
 case'c':clipFrame(g,tx,k,t,e);break;
 case'x':tx(g,t,lt,k,v,e);break}}

// ---------------- ambiente
function snow(g,t,a=1,n=150){if(a<=0)return;g.save();g.fillStyle='#fff';for(let i=0;i<n;i++){const s=.6+rnd(i*1.9)*2.2;const x=(rnd(i*3.1)*W+Math.sin(t*.7+i)*30+t*14*s)%W,y=(rnd(i*7.3)*H+t*(30+40*s))%H;g.globalAlpha=a*(.25+.5*rnd(i*5.7));g.beginPath();g.arc(x,y,s,0,7);g.fill()}g.restore()}
function rain(g,t,a=.6,n=220){g.save();g.strokeStyle='rgba(200,215,235,1)';g.lineWidth=1.4;for(let i=0;i<n;i++){const sp=900+rnd(i*2.3)*700;const x=(rnd(i*3.7)*W*1.2+t*120)%(W*1.2)-W*.1,y=(rnd(i*5.1)*H+t*sp)%(H+80)-40;g.globalAlpha=a*(.15+.4*rnd(i*1.1));g.beginPath();g.moveTo(x,y);g.lineTo(x-6,y+26+rnd(i)*20);g.stroke()}g.restore()}
function fog(g,t,a=.4){g.save();for(let i=0;i<5;i++){const x=((t*18*(1+i*.3)+i*500)%(W+1400))-700,y=H*(.45+i*.1);const gr=g.createRadialGradient(x,y,0,x,y,700);gr.addColorStop(0,`rgba(190,200,215,${a*.25})`);gr.addColorStop(1,'rgba(190,200,215,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)}g.restore()}
function flick(g,t){const f=rnd(Math.floor(t*12));if(f>.85){g.fillStyle=`rgba(0,0,0,${(f-.85)*3})`;g.fillRect(0,0,W,H)}}
// nota manuscrita / registro a máquina
function note(g,txt,x,y,k,t,t0,size=34,op={}){const lines=tw(txt,t,t0,op.cps||22).split('\n');const all=txt.split('\n');g.save();g.globalAlpha=cl(k*3);g.translate(x,y);g.rotate(op.rot??-.025);const s=lerp(.9,1,back(cl(k)));g.scale(s,s);
 g.font=`${size}px SE`;const w=op.w||Math.max(...all.map(l=>g.measureText(l).width))+120,h=all.length*size*1.5+100;
 g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle='#ece4cf';g.fillRect(-w/2,-h/2,w,h);g.shadowColor='transparent';
 g.strokeStyle='rgba(60,90,160,.22)';g.lineWidth=2;for(let i=0;i<all.length+1;i++){g.beginPath();g.moveTo(-w/2,-h/2+50+i*size*1.5+size*.35);g.lineTo(w/2,-h/2+50+i*size*1.5+size*.35);g.stroke()}
 g.strokeStyle='rgba(180,40,40,.45)';g.beginPath();g.moveTo(-w/2+70,-h/2);g.lineTo(-w/2+70,h/2);g.stroke();
 if(op.head){g.font=`600 18px ${PO}`;g.fillStyle='#7a1010';g.textAlign='left';g.textBaseline='middle';g.fillText(op.head.toUpperCase(),-w/2+90,-h/2+26);g.font=`${size}px SE`}
 g.fillStyle='#1d1a16';g.textAlign='left';g.textBaseline='alphabetic';lines.forEach((l,i)=>g.fillText(l,-w/2+90,-h/2+50+(i+1)*size*1.5-size*.2));g.restore()}
// ventana donde va el metraje real (se superpone luego con ffmpeg)
const CLIPR={x:320,y:150,w:1280,h:720};
function clipFrame(g,src,k,t,e){const r=CLIPR;const s=lerp(.9,1,back(cl(k)));g.save();g.globalAlpha=cl(k*3);g.translate(r.x+r.w/2,r.y+r.h/2);g.scale(s,s);g.translate(-r.w/2,-r.h/2);
 g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=60;g.shadowOffsetY=20;g.fillStyle='#ece4cf';g.fillRect(-14,-14,r.w+28,r.h+28);g.shadowColor='transparent';g.fillStyle='#050505';g.fillRect(0,0,r.w,r.h);g.restore();
 if(e.op.label)kick(g,e.op.label,W/2,r.y-60,k,26);if(src)kick(g,src,W/2,r.y+r.h+62,lin(t,e.t0+.4,e.t0+.8),18,'center','#d8d2c4')}
// reloj con los minutos perdidos en rojo
function clockMiss(g,x,y,r,m0,miss,k,t){if(k<=0)return;g.save();g.globalAlpha=cl(k*2);g.translate(x,y);const s=lerp(.8,1,back(cl(k)));g.scale(s,s);sh(g,30);g.fillStyle='#ece4cf';g.beginPath();g.arc(0,0,r,0,7);g.fill();g.shadowColor='transparent';
 const a0=m0/60*Math.PI*2-Math.PI/2,fill=cl(k*1.2-.2);g.fillStyle='rgba(227,18,27,.85)';g.beginPath();g.moveTo(0,0);g.arc(0,0,r*.9,a0,a0+miss/60*Math.PI*2*fill);g.closePath();g.fill();
 g.strokeStyle='#111';for(let i=0;i<60;i++){const a=i/60*Math.PI*2,l=i%5?r*.06:r*.13;g.lineWidth=i%5?2:5;g.beginPath();g.moveTo(Math.cos(a)*(r*.94-l),Math.sin(a)*(r*.94-l));g.lineTo(Math.cos(a)*r*.94,Math.sin(a)*r*.94);g.stroke()}
 const am=a0+miss/60*Math.PI*2*fill;g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(am)*r*.78,Math.sin(am)*r*.78);g.stroke();g.lineWidth=12;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(-Math.PI/2+.8)*r*.5,Math.sin(-Math.PI/2+.8)*r*.5);g.stroke();
 g.fillStyle='#111';g.beginPath();g.arc(0,0,12,0,7);g.fill();g.restore()}
// contador que sube
function countUp(g,from,to,suf,x,y,k,size=200,col='#fff'){if(k<=0)return;const v=Math.round(lerp(from,to,eo(cl(k*1.4))));huge(g,v+suf,x,y,cl(k*3),size,col)}
// anillos de hipnosis
function hypno(g,x,y,t,a=1){if(a<=0)return;g.save();g.globalAlpha=a;for(let i=0;i<9;i++){const p=((t*.25+i/9)%1);g.strokeStyle=`rgba(200,220,255,${(1-p)*.5})`;g.lineWidth=3;g.beginPath();g.arc(x,y,40+p*700,0,7);g.stroke()}g.restore()}
// haz de luz desde arriba
function beam(g,x,ytop,ybot,w0,w1,a,t){if(a<=0)return;g.save();g.globalCompositeOperation='screen';const gr=g.createLinearGradient(0,ytop,0,ybot);gr.addColorStop(0,`rgba(220,235,255,${.55*a})`);gr.addColorStop(1,`rgba(200,225,255,${.08*a})`);g.fillStyle=gr;g.beginPath();g.moveTo(x-w0/2,ytop);g.lineTo(x+w0/2,ytop);g.lineTo(x+w1/2,ybot);g.lineTo(x-w1/2,ybot);g.closePath();g.fill();
 for(let i=0;i<40;i++){const u=rnd(i*3.3),p=(rnd(i*7.1)+t*.08*(1+u))%1;const yy=lerp(ybot,ytop,p),ww=lerp(w1,w0,p);g.fillStyle=`rgba(255,255,255,${.5*a*(1-p)})`;g.beginPath();g.arc(x+(u-.5)*ww*.8,yy,2,0,7);g.fill()}g.restore()}
// tarjeta de expediente (inicio de cada caso)
function expCard(g,t,lt,n,name,place,date){bgDark(g,t);const k=lin(lt,0,.4);g.save();g.globalAlpha=.08;g.font=`900 620px ${MS}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(n,W/2+lt*6,H/2+20);g.restore();
 kick(g,'Expediente '+n+'/5',W/2,H/2-170,k,30);title(g,name,W/2,H/2-40,lin(lt,.25,.7),120);rbox(g,place,W/2,H/2+110,lin(lt,.6,1),52);kick(g,date,W/2,H/2+200,lin(lt,.9,1.2),26)}

// ---------------- mapa del mundo (igual que el de la intro)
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
const WIDE=wcam(1920,1060,.52);
// m = {k:'ne', id:'840', s:2.4, name, sub}  ·  m.all = recapitulación con los cinco
const CASES=[['ne','840','Ashland','1967'],['gb','826','Todmorden','1980'],['ar','032','Bahía Blanca','1973'],['me','840','Allagash','1976'],['ma','840','South Ashburnham','1967']];
function mapDraw(g,t,lt,m,s){
 if(m.all){const c=wLerp(wcam(1400,900,.8),WIDE,lin(lt,0,2.5));const red={};const n=m.n??5;CASES.slice(0,n).forEach(([k,id],i)=>red[id]=Math.max(red[id]||0,lin(lt,.3+i*.5,.6+i*.5)));worldMap(g,c,red);
  const pts=CASES.slice(0,n).map(([k,,nm,yr],i)=>{const [x,y]=c.P(...MWP[k]);const kk=lin(lt,.3+i*.5,.6+i*.5);pinC(g,x,y,kk);pulse(g,x,y,t,kk*.7);return [x,y]});
  thread(g,pts,lin(lt,3,5.5));
  CASES.slice(0,n).forEach(([k,,nm,yr],i)=>{const [x,y]=pts[i];const kk=lin(lt,.5+i*.5,.8+i*.5);const dy=[-70,-60,60,-120,40][i],dx=[-150,0,0,40,190][i];kick(g,nm+' · '+yr,x+dx,y+dy,kk,20)});return}
 const [px,py]=MWP[m.k];const c=wLerp(m.from?wcam(...m.from):WIDE,wcam(px,py-30/m.s,m.s),lin(lt,.1,2.4));worldMap(g,c,{[m.id]:lin(lt,.6,1.2)});
 const [x,y]=c.P(px,py);pinC(g,x,y,lin(lt,2,2.3));pulse(g,x,y,t,lin(lt,2,2.3));
 title(g,m.name,W/2,150,lin(lt,2.1,2.5),88);if(m.sub)kick(g,m.sub,W/2,240,lin(lt,2.4,2.7),28)}
function tvStatic(g,x,y,w,h,t,a=1){if(a<=0)return;g.save();g.globalAlpha=a;g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#111';g.fillRect(x,y,w,h);const f=Math.floor(t*30);for(let i=0;i<260;i++){const v=Math.floor(rnd(i*1.3+f*7.7)*255);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x+rnd(i*2.1+f)*w,y+rnd(i*4.3+f*3)*h,6+rnd(i)*20,3)}g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x,y+((t*200)%h),w,8);g.restore()}

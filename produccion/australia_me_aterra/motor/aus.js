// Piezas propias de «Australia Me Aterra…» (sobre core.js, piezas.js, estilo.js y escenas.js)
// Mapa: Australia y Papúa dentro del mapa del mundo (coordenadas del mapa mundi, px)
MWP.nu=[3252,1585];MWP.ro=[3454,1698];MWP.we=[3436,1690];MWP.bo=[3479,1234];MWP.da=[3440,1694];
CASES.length=0;CASES.push(['nu','036','Nullarbor','1988'],['ro','036','Rosedale','1980'],['we','036','Westall','1966'],['bo','598','Boianai','1959'],['da','036','Dandenong','1993']);
const AUC=wcam(3330,1480,1.3);
const mapDraw0=mapDraw;
mapDraw=function(g,t,lt,m,s){
 if(m.all){const c=wLerp(wcam(3380,1560,2.6),AUC,lin(lt,0,2.5));const red={'036':lin(lt,.2,.8),'598':lin(lt,.4,1)};worldMap(g,c,red);const n=m.n??5;
  const pts=CASES.slice(0,n).map(([k,,nm,yr],i)=>{const [x,y]=c.P(...MWP[k]);const kk=lin(lt,.5+i*.45,.8+i*.45);pinC(g,x,y,kk);pulse(g,x,y,t,kk*.7);return [x,y]});
  if(m.thread)thread(g,pts,lin(lt,m.thread,m.thread+2.6));
  CASES.slice(0,n).forEach(([k,,nm,yr],i)=>{const [x,y]=pts[i];const kk=lin(lt,.7+i*.45,1+i*.45);const dx=[-190,200,230,-120,-210][i],dy=[10,-40,40,-60,-30][i];kick(g,nm+' · '+yr,x+dx,y+dy,kk,20)});return}
 mapDraw0(g,t,lt,m,s)};
const FR={from:[3330,1480,1.3]};

// ---- motion de texto e iconos (Australia v3)
function KIN(g,txt,x,y,k,t,t0,size=84,al='center'){if(k<=0)return;const ws=txt.split(' ');g.save();g.font=`900 ${size}px ${MS}`;g.textBaseline='middle';
 const sp=size*.3,wd=ws.map(w=>g.measureText(w.toUpperCase()).width);const tot=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1);let cx=al==='center'?x-tot/2:al==='left'?x:x-tot;
 let kw=0;ws.forEach((w,i)=>{if(w.length>ws[kw].length)kw=i});
 ws.forEach((w,i)=>{const a=cl((t-t0-i*.09)/.3);if(a>0){const e=back(cl(a));g.save();g.globalAlpha=cl(a*2)*cl(k*3);g.translate(cx+wd[i]/2,y+(1-e)*50);g.scale(1+(1-e)*.25,1+(1-e)*.25);
  g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=28;g.shadowOffsetY=5;g.textAlign='center';
  if(i===kw){const bw=wd[i]+30,bh=size*1.08;g.shadowColor='transparent';g.fillStyle='#e3121b';g.fillRect(-bw/2,-bh/2,bw,bh);g.fillStyle='#fff'}else g.fillStyle='#fff';
  g.fillText(w.toUpperCase(),0,0);g.restore()}cx+=wd[i]+sp});g.restore()}
function ICON(g,type,x,y,s,k,t){if(k<=0)return;const e=back(cl(k));g.save();g.translate(x,y+Math.sin(t*2)*6);g.scale(s*e,s*e);g.globalAlpha=cl(k*3);
 g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=30;g.fillStyle='#e3121b';g.beginPath();g.arc(0,0,92,0,7);g.fill();g.shadowColor='transparent';
 g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=10;g.lineCap='round';g.lineJoin='round';
 if(type==='eye'){g.beginPath();g.moveTo(-52,0);g.quadraticCurveTo(0,-48,52,0);g.quadraticCurveTo(0,48,-52,0);g.stroke();g.beginPath();g.arc(0,0,16+3*Math.sin(t*4),0,7);g.fill()}
 else if(type==='clock'){g.beginPath();g.arc(0,0,52,0,7);g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(0,-34);g.moveTo(0,0);g.lineTo(26*Math.cos(t*1.5),26*Math.sin(t*1.5));g.stroke()}
 else if(type==='search'){g.beginPath();g.arc(-8,-8,34,0,7);g.stroke();g.beginPath();g.moveTo(17,17);g.lineTo(52,52);g.stroke()}
 else if(type==='alert'){g.beginPath();g.moveTo(0,-50);g.lineTo(52,40);g.lineTo(-52,40);g.closePath();g.stroke();g.beginPath();g.moveTo(0,-18);g.lineTo(0,10);g.stroke();g.beginPath();g.arc(0,27,3,0,7);g.fill()}
 else if(type==='doc'){g.beginPath();g.rect(-34,-48,68,96);g.stroke();for(let i=0;i<3;i++){g.beginPath();g.moveTo(-18,-20+i*20);g.lineTo(18,-20+i*20);g.stroke()}}
 else if(type==='pin'){g.beginPath();g.arc(0,-12,28,Math.PI,0);g.lineTo(0,52);g.closePath();g.stroke();g.beginPath();g.arc(0,-12,9,0,7);g.fill()}
 else if(type==='light'){g.beginPath();g.arc(0,0,20,0,7);g.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4+t;g.beginPath();g.moveTo(Math.cos(a)*34,Math.sin(a)*34);g.lineTo(Math.cos(a)*54,Math.sin(a)*54);g.stroke()}}
 g.restore()}

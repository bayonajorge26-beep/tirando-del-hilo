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

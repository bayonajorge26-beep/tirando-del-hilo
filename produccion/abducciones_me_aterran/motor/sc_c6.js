// CIERRE · recap en el mapa + «Tú decides.» · 70 s
const RC=[['S1','Un policía en Nebraska','un policia'],['G1','Otro en Inglaterra','otro en una'],['L1','Un camionero en la ruta 3','un camionero'],['A1','Cuatro amigos en un lago','cuatro amigos'],['B1','Una familia en una cocina','y una familia']];
RC.forEach(([img,txt,cue],i)=>S(cue,{bg:[img,1.2,1.06,.5,.5],shade:.4,fx:i===1?'rain':i===4?'snow':null,tr:i===0?'Z':'L',el:[['k','Expediente '+(i+1)+'/5',W/2,840,0,24],['r',txt,W/2,930,.15,56]]}));
S('Cinco casos',{map:{all:1},el:[['h','5 CASOS',W/2,120,0,90,{col:'#fff'}]]});
S('Trece años de mil',{map:{all:1},el:[['k','De 1967 a 1980',W/2,120,'de mil',28],['h','13 AÑOS',W/2,200,0,90,{col:'#fff'}]]});
S('Gente que no se conocía',{blur:['C1',14,.55],el:[['r','gente que no se conocía',W/2,H/2-130,0,56],['r','que no había leído los mismos libros',W/2,H/2-10,'no habia leido',52],['r','ni hablaba el mismo idioma',W/2,H/2+110,'ni hablaba',52]]});
S('Y en todos según los testigos',{bg:['C1',1.2,1.05,.5,.5],shade:.4,el:[['s','SEGÚN LOS TESTIGOS',W/2,150,0,46,{rot:-.03}],['r','una luz',W/2,H/2-120,'una luz',52],['r','un tiempo que desaparece',W/2,H/2-10,'un tiempo',52],['r','unos seres que se los llevan',W/2,H/2+100,'unos seres',52],['t','y una vida que ya no es igual',W/2,H/2+250,'una vida',56]]});
S('Y fíjate en un detalle',{dark:'36,36,40',el:[['k','Fíjate en un detalle',W/2,H/2-60,0,30],['r','que se repite',W/2,H/2+30,'que se repite',72]]});
S('En los cinco casos lo que',{dark:'34,34,40',pre(g,t,lt){g.fillStyle='rgba(227,18,27,.1)';g.fillRect(W/2,0,W/2,H);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(W/2-1,120,2,H-240)},el:[['k','Despierto',W/2-480,200,0,30],['r','una luz',W/2-480,360,'una luz',50],['r','un objeto',W/2-480,470,'un objeto',50],['r','un reloj que no cuadra',W/2-480,580,'un reloj',50],
 ['s','BAJO HIPNOSIS',W/2+480,200,'lo mas extrano',40,{rot:-.03}],['r','las naves por dentro',W/2+480,360,'las naves',50],['r','los seres',W/2+480,470,'los seres',50],['r','los exámenes',W/2+480,580,'los examenes',50]]});
S('Para unos eso demuestra',{blur:['S5',14,.55],el:[['k','Para unos',W/2,H/2-150,0,30],['r','la memoria lo había enterrado',W/2,H/2-60,'enterrado',58],['k','Para otros',W/2,H/2+80,'para otros',30],['r','la hipnosis lo fabricó',W/2,H/2+170,'fabrico',58]]});
S('Hay quien ve en todo esto',{bg:['B5',1.2,1.05,.5,.4],shade:.45,fx:'snow',el:[['t','No estamos solos',W/2,H/2,'no estamos solos',90]]});
S('Y hay quien ve el poder',{blur:['S5',16,.6],cold:.5,el:[['r','la hipnosis · el miedo · la memoria',W/2,H/2-60,0,56],['t','recuerdos que nunca pasaron',W/2,H/2+70,'recuerdos',64]]});
S('Tú decides',{dark:'30,30,34',vg:.6,el:[['x',(g,t,lt,k)=>{const im=I.logo;if(!im)return;const kk=lin(lt,.9,1.6);const s=280;g.save();g.globalAlpha=kk;g.beginPath();g.arc(W/2,H/2+190,s/2,0,7);g.clip();g.drawImage(im,W/2-s/2,H/2+190-s/2,s,s);g.restore()},0,0,0],['h','Tú decides.',W/2,H/2-110,0,170,{col:'#fff'}]]});
const SC=BUILD();

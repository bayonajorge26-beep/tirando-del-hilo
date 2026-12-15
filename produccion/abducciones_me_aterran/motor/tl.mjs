// node tl.mjs <parte> <sc.js>  -> línea de tiempo (escenas, sellos, metraje) en /tmp/fr/tl_<parte>.json
import fs from 'fs';
const [P,SCF]=process.argv.slice(2);
const src=fs.readFileSync(`../voz/words_${P}.js`,'utf8')+'\n'+fs.readFileSync('mapmundi.js','utf8')+'\nconst W=1920,H=1080;\n'+fs.readFileSync('escenas.js','utf8').replace("if(typeof module!=='undefined')module.exports={};",'')+'\n'+fs.readFileSync(SCF,'utf8')+'\n;TIMELINE(SC)';
const tl=(0,eval)(src);fs.mkdirSync('/tmp/fr',{recursive:true});fs.writeFileSync(`/tmp/fr/tl_${P}.json`,JSON.stringify(tl));
const d=tl.scenes.map((s,i)=>(tl.scenes[i+1]?.a??WDEND(P))-s.a);function WDEND(){return tl.scenes.at(-1).a+5}
console.log(P,'escenas',tl.scenes.length,'media',(d.reduce((a,b)=>a+b,0)/d.length).toFixed(1)+'s','max',Math.max(...d).toFixed(1),'clips',JSON.stringify(tl.clips),tl.err.length?'ERRORES: '+tl.err.join(' | '):'');

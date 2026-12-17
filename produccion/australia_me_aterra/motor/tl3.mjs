// node tl3.mjs <parte>  -> /tmp/fr/tl_<parte>.json desde la página (escenas a mano v3, HITS)
import fs from 'fs';import { chromium } from 'playwright';
const P=process.argv[2];const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--allow-file-access-from-files']});const p=await b.newPage();
await p.goto('file://'+process.cwd()+'/'+P+'.html');await p.evaluate(()=>window.ready);
const tl=await p.evaluate(()=>({scenes:SC.map(s=>({a:+s.a.toFixed(3),tr:s.tr})),stamps:HITS.stamps,big:HITS.big,notes:HITS.notes,clips:[],err:ERR}));
fs.mkdirSync('/tmp/fr',{recursive:true});fs.writeFileSync(`/tmp/fr/tl_${P}.json`,JSON.stringify(tl));console.log(P,'escenas',tl.scenes.length,'err',tl.err);await b.close();

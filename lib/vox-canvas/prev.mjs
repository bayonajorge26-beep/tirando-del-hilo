// uso: node prev.mjs [pagina.html] t1 t2 ...  -> prev/p_t.jpg
import { chromium } from 'playwright';import fs from 'fs';
let args=process.argv.slice(2);const page=args[0]&&args[0].endsWith('.html')?args.shift():'index.html';const ts=args.map(Number);
const br=await chromium.launch({args:['--allow-file-access-from-files']});const p=await br.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.error('PAGEERR',e.message));p.on('console',m=>console.log('LOG',m.text()));
await p.goto('file://'+process.cwd()+'/'+page);await p.evaluate(async()=>{await document.fonts.ready;await window.ready});fs.mkdirSync('prev',{recursive:true});
for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:`prev/p_${t}.jpg`,type:'jpeg',quality:80});}
await br.close();

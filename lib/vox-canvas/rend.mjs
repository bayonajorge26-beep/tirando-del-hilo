// uso: node rend.mjs pagina.html DUR carpeta F0 F1   (lanza 3 en paralelo con rangos distintos)
import { chromium } from 'playwright';import fs from 'fs';
const [html,durS,dir,a,b]=process.argv.slice(2);const dur=+durS,fps=30;
const br=await chromium.launch({args:['--allow-file-access-from-files']});const p=await br.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.error('PAGEERR',e.message));
await p.goto('file://'+process.cwd()+'/'+html.split('?')[0]+(html.includes('?')?'?'+html.split('?')[1]:''));await p.evaluate(async()=>{await document.fonts.ready;await window.ready});await p.waitForTimeout(400);
fs.mkdirSync(dir,{recursive:true});
const s=a?+a:0,e=b?+b:Math.round(dur*fps);
for(let f=s;f<e;f++){await p.evaluate(([t,f,d])=>render(t,f,d),[f/fps,f,dur]);await p.screenshot({path:`${dir}/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await br.close();

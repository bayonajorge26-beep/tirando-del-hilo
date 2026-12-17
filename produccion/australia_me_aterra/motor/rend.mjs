// node rend.mjs F0 F1 | node rend.mjs --prev t1,t2,...
import fs from 'fs';import { createRequire } from 'module';import { execSync } from 'child_process';
import { chromium } from 'playwright';
const a=process.argv.slice(2);const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/'+(process.env.PAGE||'index.html'));await p.evaluate(()=>window.ready);
if(a[0]==='--prev'){fs.mkdirSync('prev',{recursive:true});for(const t of a[1].split(',').map(Number)){await p.evaluate(t=>window.render(t),t);await p.screenshot({path:`prev/t${t.toFixed(2).padStart(7,'0')}.jpg`,type:'jpeg',quality:75})}}
else{const FR=process.env.FR||'fr';fs.mkdirSync(FR,{recursive:true});for(let f=+a[0];f<+a[1];f++){const d=await p.evaluate(t=>{window.render(t);return document.getElementById('c').toDataURL('image/jpeg',.9)},f/30);fs.writeFileSync(`${FR}/${String(f).padStart(5,'0')}.jpg`,Buffer.from(d.slice(d.indexOf(',')+1),'base64'))}}
await b.close();

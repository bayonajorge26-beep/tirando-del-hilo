import { chromium } from 'playwright';
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/'+process.argv[2]);await p.evaluate(()=>window.ready);
console.log(JSON.stringify(await p.evaluate(()=>{const o={};for(const k in V)o[k]=+V[k].toFixed(2);return [o,SC.map(s=>+s.a.toFixed(2)),typeof ERR!=='undefined'?ERR:null]})));await b.close();

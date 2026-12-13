import fs from 'fs';import { createRequire } from 'module';import { execSync } from 'child_process';
const require=createRequire(import.meta.url);const G=execSync('npm root -g').toString().trim();const {chromium}=await import('playwright');
const a=process.argv.slice(2);const b=await chromium.launch({args:['--allow-file-access-from-files','--disable-web-security']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('LOG',m.text()));
await p.goto('file://'+process.cwd()+'/index.html');await p.evaluate(()=>window.ready);
const grab=async(t,path)=>{const d=await p.evaluate(t=>{window.render(t);return document.getElementById('c').toDataURL('image/jpeg',.9)},t);fs.writeFileSync(path,Buffer.from(d.split(',')[1],'base64'))};
if(a[0]==='--prev'){fs.mkdirSync('prev',{recursive:true});for(const t of a[1].split(',').map(Number))await grab(t,`prev/t${t.toFixed(2).padStart(6,'0')}.jpg`)}
else{fs.mkdirSync('fr',{recursive:true});for(let f=+a[0];f<+a[1];f++)await grab(f/30,`fr/${String(f).padStart(5,'0')}.jpg`)}
await b.close();

// uso: python3 -m http.server 8765 & ; PAGE=real.html CFG=cfg_x.json node shot_r.mjs full F0 F1 carpeta   (o: test 1,3,5)
import { chromium } from 'playwright';import fs from 'fs';
const [,, mode, a, b, out] = process.argv;
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
pg.on('console', m => console.log('LOG', m.text())); pg.on('pageerror', e => console.log('ERR', e.message));
const cfg=process.env.CFG||'cfg.json';const C=JSON.parse(fs.readFileSync(cfg,'utf8'));await pg.setViewportSize({width:C.W||1920,height:C.H||1080});await pg.goto('http://localhost:8765/'+(process.env.PAGE||'real.html')+'?cfg='+cfg);
await pg.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
await pg.evaluate(() => document.fonts.ready);
if (mode === 'test') { for (const t of a.split(',').map(Number)) { await pg.evaluate(t => window.render(t), t); await pg.screenshot({ path: `test_${t}.jpg`, type: 'jpeg', quality: 85 }); } }
else { fs.mkdirSync(out,{recursive:true}); const FPS = 30, f0 = +a, f1 = +b; for (let f = f0; f < f1; f++) { await pg.evaluate(t => window.render(t), f / FPS); await pg.screenshot({ path: `${out}/f${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 }); } }
await br.close();

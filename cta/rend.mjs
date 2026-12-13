// node rend.mjs [inicio_frame fin_frame] [--prev t1,t2,...]
import fs from 'fs';
import { createRequire } from 'module';
import { execSync } from 'child_process';
const require = createRequire(import.meta.url);
const G = execSync('npm root -g').toString().trim();
const { chromium } = require(G + '/playwright');
const DUR = 13.4, FPS = 30;
const args = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto('file://' + process.cwd() + '/index.html');
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(500);
if (args[0] === '--prev') {
  fs.mkdirSync('prev', { recursive: true });
  for (const t of args[1].split(',').map(Number)) {
    await p.evaluate(t => window.render(t), t);
    await p.screenshot({ path: `prev/t${t.toFixed(2)}.jpg`, type: 'jpeg', quality: 80 });
  }
} else {
  fs.mkdirSync('fr', { recursive: true });
  const N = Math.round(DUR * FPS);
  const f0 = +(args[0] ?? 0), f1 = +(args[1] ?? N);
  for (let f = f0; f < f1; f++) {
    await p.evaluate(t => window.render(t), f / FPS);
    await p.screenshot({ path: `fr/${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 });
  }
}
await b.close();

// Genera las 4 miniaturas "X ME ATERRA..." (HTML+SVG -> PNG con Playwright)
import fs from 'fs';
import * as topo from 'topojson-client';
import * as d3 from 'd3-geo';
import { chromium } from 'playwright';

const W = 1920, H = 1080;
const world = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const countries = topo.feature(world, world.objects.countries);
const byId = id => countries.features.find(f => f.id === id);
const us = JSON.parse(fs.readFileSync('node_modules/us-atlas/states-10m.json'));
const fontB64 = fs.readFileSync('node_modules/@fontsource/special-elite/files/special-elite-latin-400-normal.woff2').toString('base64');

const MAPBOX = [[330, 70], [1590, 720]];

// ---------- pictogramas (centrados en 0,0; anillo en y=150) ----------
const ring = `<ellipse cx="0" cy="150" rx="120" ry="30" fill="none" stroke="#fff" stroke-width="9"/>
<ellipse cx="0" cy="150" rx="160" ry="42" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>`;
const ICONS = {
  alien: `${ring}
  <path d="M-58,78 Q-64,64 -46,62 L46,62 Q64,64 58,78 L46,150 L-46,150 Z" fill="#fff"/>
  <path d="M0,-150 C78,-150 104,-96 98,-50 C92,-6 34,40 0,52 C-34,40 -92,-6 -98,-50 C-104,-96 -78,-150 0,-150 Z" fill="#fff"/>
  <ellipse cx="-40" cy="-46" rx="30" ry="14" transform="rotate(28 -40 -46)" fill="#0a0a0a"/>
  <ellipse cx="40" cy="-46" rx="30" ry="14" transform="rotate(-28 40 -46)" fill="#0a0a0a"/>`,
  moth: `${ring}
  <path d="M0,-40 C-40,-60 -120,-130 -230,-120 C-190,-90 -205,-55 -175,-30 C-150,-40 -140,-5 -110,5 C-95,-12 -70,10 -48,25 L-38,150 L38,150 L48,25 C70,10 95,-12 110,5 C140,-5 150,-40 175,-30 C205,-55 190,-90 230,-120 C120,-130 40,-60 0,-40 Z" fill="#fff"/>
  <path d="M0,-120 C30,-120 42,-95 40,-70 C38,-48 20,-36 0,-34 C-20,-36 -38,-48 -40,-70 C-42,-95 -30,-120 0,-120 Z" fill="#fff"/>
  <circle cx="-17" cy="-78" r="10" fill="#ff1a1a"/><circle cx="17" cy="-78" r="10" fill="#ff1a1a"/>
  <circle cx="-17" cy="-78" r="22" fill="#ff1a1a" opacity=".35"/><circle cx="17" cy="-78" r="22" fill="#ff1a1a" opacity=".35"/>`,
  ufo: `${ring}
  <path d="M-70,10 L-125,150 L125,150 L70,10 Z" fill="#fff" opacity=".28"/>
  <path d="M-62,-30 C-62,-95 62,-95 62,-30 Z" fill="#fff"/>
  <ellipse cx="0" cy="-12" rx="165" ry="38" fill="#fff"/>
  <ellipse cx="0" cy="8" rx="80" ry="16" fill="#fff"/>
  <circle cx="-110" cy="-10" r="9" fill="#ff1a1a"/><circle cx="-55" cy="0" r="9" fill="#ff1a1a"/>
  <circle cx="0" cy="3" r="9" fill="#ff1a1a"/><circle cx="55" cy="0" r="9" fill="#ff1a1a"/><circle cx="110" cy="-10" r="9" fill="#ff1a1a"/>`,
  meteor: `${ring}
  <path d="M-205,-215 L10,-40 L-20,-5 Z" fill="#fff" opacity=".35"/>
  <path d="M-150,-200 L25,-55 L-5,-20 Z" fill="#fff" opacity=".6"/>
  <path d="M-235,-150 L-10,-10 L-35,20 Z" fill="#fff" opacity=".25"/>
  <circle cx="20" cy="0" r="62" fill="#fff"/>
  <circle cx="0" cy="-15" r="12" fill="#cfcfcf"/><circle cx="40" cy="18" r="15" fill="#cfcfcf"/><circle cx="35" cy="-28" r="8" fill="#cfcfcf"/>`
};

// ---------- utilidades ----------
const pathOf = (proj, f) => d3.geoPath(proj)(f);
function pin([x, y]) {
  return `<g transform="translate(${x},${y})">
    <ellipse cx="6" cy="14" rx="14" ry="6" fill="#000" opacity=".5"/>
    <line x1="0" y1="0" x2="0" y2="12" stroke="#ddd" stroke-width="4"/>
    <circle cx="0" cy="-6" r="15" fill="#e3121b" stroke="#5a0000" stroke-width="2"/>
    <circle cx="-5" cy="-11" r="5" fill="#fff" opacity=".75"/></g>`;
}
function thread(pts) {
  let d = `M${pts[0][0]},${pts[0][1] - 6}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + Math.hypot(x1 - x0, y1 - y0) * 0.12;
    d += ` Q${mx},${my} ${x1},${y1 - 6}`;
  }
  return `<path d="${d}" fill="none" stroke="#ff2a2a" stroke-width="5" filter="url(#glowR)"/>
          <path d="${d}" fill="none" stroke="#ff6060" stroke-width="2"/>`;
}

function html({ mapSvg, pins, icon, iconPos, iconScale, t1, t2 }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:SE;src:url(data:font/woff2;base64,${fontB64}) format('woff2');}
html,body{margin:0;background:#050505;width:${W}px;height:${H}px;overflow:hidden}
.t{position:absolute;left:0;right:0;bottom:70px;text-align:center;font-family:SE;font-size:170px;letter-spacing:10px;
   text-shadow:0 0 22px rgba(0,0,0,.9), 4px 4px 0 rgba(0,0,0,.8)}
.w{color:#f2f2f2}.r{color:#ff1f1f;text-shadow:0 0 26px rgba(255,0,0,.55),4px 4px 0 rgba(0,0,0,.8)}
</style></head><body>
<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0">
<defs>
 <radialGradient id="bg" cx="50%" cy="42%" r="65%"><stop offset="0" stop-color="#1c0606"/><stop offset="1" stop-color="#030303"/></radialGradient>
 <linearGradient id="red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3b30"/><stop offset=".55" stop-color="#d40d0d"/><stop offset="1" stop-color="#7a0303"/></linearGradient>
 <filter id="tex" x="-5%" y="-5%" width="110%" height="110%">
   <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="4" result="n"/>
   <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 .85  0 0 0 0 .85  0 0 0 -1.4 1.25" result="spk"/>
   <feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="9" result="c"/>
   <feColorMatrix in="c" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.1" result="dark"/>
   <feComposite in="dark" in2="SourceGraphic" operator="in" result="d2"/>
   <feComposite in="spk" in2="SourceGraphic" operator="in" result="s2"/>
   <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d2"/><feMergeNode in="s2"/></feMerge>
 </filter>
 <filter id="glowM" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter>
 <filter id="glowR" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
 <filter id="glowW" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<g opacity=".75" filter="url(#glowM)">${mapSvg.replaceAll('url(#red)', '#ff0000').replaceAll('filter="url(#tex)"', '')}</g>
<g>${mapSvg}</g>
${pins}
<g transform="translate(${iconPos[0]},${iconPos[1]}) scale(${iconScale})">
  <g filter="url(#glowW)" opacity=".7">${icon}</g>${icon}</g>
</svg>
<div class="t"><span class="w">${t1}</span> <span class="r">${t2}</span></div>
</body></html>`;
}

const fitProj = (proj, feat, box = MAPBOX) => proj.fitExtent(box, feat);

// ---------- ESPAÑA (península + Baleares, Canarias en recuadro) ----------
function spain() {
  const es = byId('724');
  const polys = es.geometry.coordinates;
  const isCan = p => p[0].every(([x, y]) => y < 30);
  const main = { type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: polys.filter(p => !isCan(p)) } };
  const can = { type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: polys.filter(isCan) } };
  const pm = fitProj(d3.geoConicConformal().rotate([3.5, 0]).parallels([36, 43]), main, [[560, 70], [1560, 720]]);
  const pc = d3.geoConicConformal().rotate([15.5, 0]).parallels([27, 29]).scale(pm.scale());
  pc.fitExtent([[300, 540], [700, 720]], can);
  const s = pc.scale(); // mantener escala real si cabe
  const box = `<rect x="285" y="525" width="430" height="210" fill="none" stroke="#ff4a4a" stroke-width="2" opacity=".5"/>`;
  const mapSvg = `<path d="${pathOf(pm, main)}" fill="url(#red)" filter="url(#tex)" stroke="#ff7a7a" stroke-width="1.5"/>
                  <path d="${pathOf(pc, can)}" fill="url(#red)" filter="url(#tex)" stroke="#ff7a7a" stroke-width="1.5"/>${box}`;
  const P = [pc([-15.65, 28.15]), pm([-6.77, 38.88]), pm([-0.84, 37.80])];
  return { mapSvg, pins: thread(P) + P.map(pin).join(''), icon: ICONS.alien, iconPos: pm([-3.7, 40.9]), iconScale: 1.0, t1: 'ESPAÑA ME', t2: 'ATERRA...' };
}

// ---------- EEUU (48 estados, Virginia Occidental resaltada) ----------
function usa() {
  const geoms = us.objects.states.geometries.filter(g => !['02', '15', '72', '60', '66', '69', '78'].includes(g.id));
  const nation = topo.merge(us, geoms);
  const wv = topo.feature(us, { type: 'GeometryCollection', geometries: geoms.filter(g => g.id === '54') });
  const p = fitProj(d3.geoAlbers(), nation, [[330, 80], [1590, 720]]);
  const mapSvg = `<path d="${pathOf(p, nation)}" fill="url(#red)" filter="url(#tex)" stroke="#ff7a7a" stroke-width="1.5"/>
                  <path d="${pathOf(p, wv)}" fill="#ffd0c8" stroke="#fff" stroke-width="2"/>`;
  const P = [p([-82.14, 38.84]), p([-80.65, 38.72]), p([-80.02, 39.34])];
  return { mapSvg, pins: thread(P) + P.map(pin).join(''), icon: ICONS.moth, iconPos: p([-98.5, 40.2]), iconScale: 0.95, t1: 'EEUU ME', t2: 'ATERRA...' };
}

// ---------- MÉXICO ----------
function mexico() {
  const mx = byId('484');
  const p = fitProj(d3.geoConicConformal().rotate([102, 0]).parallels([17, 29]), mx, [[380, 70], [1540, 720]]);
  const mapSvg = `<path d="${pathOf(p, mx)}" fill="url(#red)" filter="url(#tex)" stroke="#ff7a7a" stroke-width="1.5"/>`;
  const P = [p([-103.75, 26.68]), p([-99.13, 19.43]), p([-90.53, 19.85])];
  return { mapSvg, pins: thread(P) + P.map(pin).join(''), icon: ICONS.ufo, iconPos: p([-106.5, 24.5]), iconScale: 0.9, t1: 'MÉXICO ME', t2: 'ATERRA...' };
}

// ---------- RUSIA ----------
function russia() {
  const ru = byId('643');
  const p = fitProj(d3.geoConicEqualArea().rotate([-100, 0]).parallels([50, 70]), ru, [[300, 60], [1620, 720]]);
  const mapSvg = `<path d="${pathOf(p, ru)}" fill="url(#red)" filter="url(#tex)" stroke="#ff7a7a" stroke-width="1.5"/>`;
  const P = [p([61.4, 55.15]), p([59.45, 61.75]), p([101.9, 60.9])];
  return { mapSvg, pins: thread(P) + P.map(pin).join(''), icon: ICONS.meteor, iconPos: p([122, 64]), iconScale: 0.95, t1: 'RUSIA ME', t2: 'ATERRA...' };
}

const jobs = { espana: spain(), eeuu: usa(), mexico: mexico(), rusia: russia() };
const only = process.argv[2];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
for (const [k, v] of Object.entries(jobs)) {
  if (only && only !== k) continue;
  fs.writeFileSync(`${k}.html`, html(v));
  await page.goto('file://' + process.cwd() + `/${k}.html`);
  await page.waitForTimeout(300);
  await page.screenshot({ path: `raw_${k}.png` });
  console.log('ok', k);
}
await browser.close();

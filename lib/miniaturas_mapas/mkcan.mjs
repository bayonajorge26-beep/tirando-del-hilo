import fs from 'fs';import * as topo from 'topojson-client';import * as d3 from 'd3-geo';
const w10=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json'));
const es=topo.feature(w10,w10.objects.countries).features.find(f=>f.id==='724');
const box={type:'Feature',geometry:{type:'Polygon',coordinates:[[[-18.3,27.5],[-18.3,29.5],[-13.2,29.5],[-13.2,27.5],[-18.3,27.5]]]}};
const p=d3.geoMercator().fitExtent([[80,140],[1840,1000]],box);
const P=c=>p(c);
const M3={es:d3.geoPath(p)(es),FV:P([-13.75,28.65]),AT:P([-13.55,28.45]),GA:P([-15.65,28.15]),AG:P([-15.70,28.10]),LR:P([-15.60,28.08]),TF:P([-16.55,28.30]),LP:P([-17.85,28.70]),LG:P([-17.20,28.10]),GC:P([-15.6,27.95]),SEA:P([-14.6,28.3])};
fs.writeFileSync('/home/claude/espana_aterra/mapcan.js','const M3='+JSON.stringify(M3)+';\n');console.log(M3.FV,M3.LP);

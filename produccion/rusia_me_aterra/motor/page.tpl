<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Slab;font-weight:800;src:url(fonts/roboto-slab-latin-800-normal.woff2)}
@font-face{font-family:SE;src:url(fonts/special-elite-latin-400-normal.woff2)}
@font-face{font-family:Osw;font-weight:700;src:url(fonts/oswald-latin-700-normal.woff2)}
@font-face{font-family:PF;font-style:italic;src:url(fonts/playfair-display-latin-400-italic.woff2)}
@font-face{font-family:Mont;font-weight:800;src:url(fonts/montserrat-latin-800-normal.woff2)}
@font-face{font-family:Mont;font-weight:800;src:url(fonts/montserrat-cyrillic-800-normal.woff2);unicode-range:U+0400-045F}
@font-face{font-family:Mont;font-weight:900;src:url(fonts/montserrat-latin-900-normal.woff2)}
@font-face{font-family:Pop;font-weight:600;src:url(fonts/poppins-latin-600-normal.woff2)}
@font-face{font-family:Pop;font-weight:500;src:url(fonts/poppins-latin-500-normal.woff2)}
html,body{margin:0;background:#000;overflow:hidden}canvas{display:block}
</style></head><body><canvas id="c" width="1920" height="1080"></canvas>
<script src="../voz/words___PART__.js"></script><script>const SEQS=__SEQS__;</script><script src="mapru.js"></script><script src="mapnw.js"></script>
<script>const IMGS={};const im=(k,p)=>IMGS[k]=p;
'I1 I2 I3 P1 P2 P3 P4 P5 P6 P7 D1 D2 D3 D4 D5 D6 Z1 Z2 Z3 Z4 Z5 Z6 M1 M2 M3 M4 V1 V2 V3 V4 V5 V6 C1 G1 G2 G3 G4 G5 G6 G7 G8 G9 G10 G11 G12a_estibador G12b_soldado G12c_policia G12d_investigador G12e_cosmonauta'.split(' ').forEach(k=>im(k,'../img/'+k+'.png'));
['fbis_petrozavodsk-1','fbis_petrozavodsk-2','cia_pereslavl-1','cia_pereslavl-3','cia_pereslavl-4','cia_mir_1991_blackvault-1','cia_mir_1991_blackvault-2','cia_mir_objeto-1'].forEach(k=>im(k,'../real/'+k+'.png'));
if(typeof SEQS!=='undefined')for(const [k,n] of SEQS)for(let i=0;i<n;i++)im(k+i,'../globo/'+k+'/f'+String(i).padStart(4,'0')+'.jpg');
im('foto_mir','../material/foto_mir_nasa.jpg');im('foto_afa','../material/foto_afanasiev.jpg');if(/04_mir/.test(location.pathname))for(let i=1;i<=150;i++)im('clip'+i,'../real/clip_manarov/f'+String(i).padStart(3,'0')+'.jpg');im('mini_espana','../img/mini_espana.jpg');im('mini_manises','../img/mini_manises.png');im('logo','../img/logo.png');
</script>
<script src="core.js"></script><script src="piezas.js"></script><script src="estilo.js"></script><script src="__SC__"></script>
</body></html>

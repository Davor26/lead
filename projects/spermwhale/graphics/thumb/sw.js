// sperm whale, side view facing right, ~600 x 150 box, origin centre
const SPERM = 'M600,40 C600,14 586,0 556,0 C470,0 410,4 360,14 C300,22 240,30 190,40 L176,30 C172,28 168,30 166,36 L160,48 C120,56 80,66 46,76 C34,70 20,58 0,48 C6,64 12,76 16,84 C12,92 6,104 2,120 C20,110 34,98 46,92 C90,104 150,118 220,126 C300,134 390,136 470,132 L520,128 C556,124 580,112 592,96 C598,80 600,60 600,40 Z';
function sperm(x, y, sc = 1, o = {}) {
  const f = o.fill || '#3a4652', flip = o.flip ? -1 : 1;
  let s = `<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${sc*flip},${sc}) translate(-300,-68)" opacity="${o.opacity===undefined?1:o.opacity}">`;
  s += `<defs><linearGradient id='swg' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#6b7a88'/><stop offset='.35' stop-color='${f}'/><stop offset='1' stop-color='#141b22'/></linearGradient></defs><path d="${SPERM}" fill="url(#swg)"/><path d="M560,4 C470,4 400,10 340,20 C280,28 230,36 194,42" stroke='#a9bccb' stroke-width='3' fill='none' opacity='.55'/>`;
  s += `<path d="M590,96 C560,112 530,118 470,120 L476,126 C540,126 576,114 592,98 Z" fill="#d9dde0" opacity=".8"/>`;       // jaw line
  s += `<path d="M590,100 C540,118 500,122 460,124" stroke="#1b232b" stroke-width="3" fill="none"/>`;
  for (let i=0;i<18;i++){const xx=60+i*24; s+=`<path d="M${xx},${70+i*1.5} C${xx+8},${80+i} ${xx+4},${96+i} ${xx+10},${110+i*0.5}" stroke="#1c242c" stroke-width="1.6" fill="none" opacity=".35"/>`;}
  s += `<path d="M420,124 C410,140 392,156 370,166 C392,164 420,150 438,128 Z" fill="${f}"/>`;
  s += `<ellipse cx="452" cy="88" rx="6" ry="4" fill="#0b0f14"/>`;
  if (o.scars) for (let i=0;i<10;i++){const a=360+i*22,b=24+(i%3)*18; s+=`<path d="M${a},${b} c10,4 18,2 26,8" stroke="#c8cdd1" stroke-width="2" fill="none" opacity=".55"/>`;}
  return s + '</g>';
}
function spermTop(x, y, sc = 1, o = {}) {
  return `<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${sc}) translate(-120,-30)" opacity="${o.opacity===undefined?1:o.opacity}">
   <path d="M240,30 C240,14 226,8 200,8 C150,8 110,12 70,18 C46,22 26,26 12,30 C26,34 46,38 70,42 C110,48 150,52 200,52 C226,52 240,46 240,30 Z" fill="${o.fill||'#3a4652'}" stroke="#9fb8c8" stroke-width="1.5" stroke-opacity=".5"/>
   <path d="M14,30 L-14,8 C-8,20 -6,26 -8,30 C-6,34 -8,40 -14,52 Z" fill="${o.fill||'#3a4652'}"/>
   <path d="M168,12 L156,-8 L176,10 Z M168,48 L156,68 L176,50 Z" fill="${o.fill||'#3a4652'}"/></g>`;
}

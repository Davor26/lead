// Pilot whale film graphics. Uses lib.js, specs_base.js, specs_humpbacks.js (card, rings, waterline, fin, seaTop, rp, pin, mapFrame),
// sw.js (sperm) and specs_spermwhale.js (deepBg, vig) helpers.
const PW = '#262c33';
// pilot whale, side view facing right, ~210 x 70 box (round melon, low curved fin set forward)
const PILOT = 'M200,30 C200,13 190,5 170,5 C150,5 136,6 126,8 C118,-2 104,-10 84,-12 C92,-4 94,4 90,12 C70,15 48,21 30,25 C22,27 16,28 10,28 C6,22 0,16 -8,14 C-4,22 -2,28 -2,32 C-2,36 -4,42 -8,50 C0,48 6,42 10,36 C16,36 24,37 32,39 C60,46 100,50 140,50 C148,56 150,62 146,68 C158,64 164,56 166,50 C186,48 200,42 200,30 Z';
function pilot(x, y, sc = 1, o = {}) {
  const f = o.fill || PW, flip = o.flip ? -1 : 1;
  return `<g transform="translate(${x},${y}) rotate(${o.rot || 0}) scale(${sc * flip},${sc}) translate(-100,-30)" opacity="${o.opacity === undefined ? 1 : o.opacity}"><path d="${PILOT}" fill="${f}"/>` +
    `<path d="M196,36 C190,44 176,47 160,48 C176,44 188,40 196,36 Z" fill="#59636d" opacity=".7"/><circle cx="176" cy="24" r="2.4" fill="#0b0f14"/></g>`;
}
// pilot whale, top view heading right, ~175 x 60
function pilotTop(x, y, sc = 1, o = {}) {
  const f = o.fill || PW;
  return `<g transform="translate(${x},${y}) rotate(${o.rot || 0}) scale(${sc}) translate(-75,-30)" opacity="${o.opacity === undefined ? 1 : o.opacity}">
   <path d="M120,18 C112,6 100,-4 88,-8 C96,2 102,12 104,20 Z M120,42 C112,54 100,64 88,68 C96,58 102,48 104,40 Z" fill="${f}"/>
   <path d="M164,30 C164,16 152,11 130,11 C100,11 60,16 28,24 L8,27 C4,20 -6,12 -14,12 C-8,20 -4,26 -4,30 C-4,34 -8,40 -14,48 C-6,48 4,40 8,33 L28,36 C60,44 100,49 130,49 C152,49 164,44 164,30 Z" fill="${f}" stroke="#9fb3c4" stroke-width="1.2" stroke-opacity=".4"/></g>`;
}
// small pilot whale dorsal fin above the waterline (low, rounded, swept back)
function pfin(x, y, sc = 1, o = {}) {
  return `<path transform="translate(${x},${y}) scale(${sc * (o.flip ? -1 : 1)},${sc})" d="M-30,0 C-26,-14 -14,-34 6,-40 C2,-30 6,-14 26,0 Z" fill="#161b21" opacity="${o.opacity === undefined ? 1 : o.opacity}"/>`;
}
function sky(t, wy, o = {}) {
  let s = `<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.night ? '#0c1a2a' : '#7d93a6'}"/><stop offset="1" stop-color="${o.night ? '#22384d' : '#c8d3dc'}"/></linearGradient>`;
  s += `<rect width="${W}" height="${wy}" fill="url(#skyG)"/><rect y="${wy}" width="${W}" height="${H - wy}" fill="${o.night ? '#06121e' : '#14334c'}"/>`;
  for (let i = 0; i < 14; i++) { const y = wy + 14 + i * i * 2.6, x0 = (i * 137 + t * 20 * (1 + i % 3)) % 400 - 400; for (let x = x0; x < W; x += 400) s += `<path d="M${x},${y} q100,${-3 - i * 0.3} 200,0" stroke="#9fc3dd" stroke-width="${1 + i * 0.12}" fill="none" opacity="${0.12 + i * 0.01}"/>`; }
  return s;
}
// ---------- title ----------
G.pwtitle = { render(t, D) {
  const k = eo(t, 0.2, 1.4);
  let s = deepBg(t) + pilot(1240, 790, 2.2, { opacity: 0.35 * k, fill: '#3a4652', flip: true }) + orca(380, 760, 1.6, { opacity: 0.3 * k, flip: true });
  s += `<g opacity="${k}">${txt(W / 2, 450, 'WHY ORCAS FLEE', { size: 118, weight: 800, ls: 4 })}${txt(W / 2, 575, 'FROM PILOT WHALES', { size: 92, weight: 800, ls: 4, fill: C.ice })}</g>`;
  s += `<rect x="${W / 2 - 140 * k}" y="625" width="${280 * k}" height="4" fill="${C.ice}"/>`;
  return full(t, D, s + vig());
}};
// ---------- the chase, side view at the surface ----------
// stage: 'appear' (orca fins left, many small fins on the horizon), 'flee' (orcas leap away, pilot whales chase), 'night'
G.chase = { render(t, D, p) {
  const wy = 520, st = p.stage || 'flee';
  let s = sky(t, wy, { night: st === 'night' });
  const u = st === 'appear' ? 0 : eio(t, 0.4, D);
  // orcas: fins, then porpoising leaps to the left
  for (let i = 0; i < 4; i++) {
    const bx = (st === 'appear' ? 760 + i * 110 + t * 6 : lerp(820 + i * 120, -200 + i * 120, u));
    if (st === 'appear' || st === 'night') s += fin(bx, wy + 4, 1.1 - i * 0.1, { flip: true, opacity: st === 'night' ? 0.7 : 1 });
    else { const ph = (t * 1.1 + i * 0.27) % 1, h = Math.sin(ph * Math.PI) * 150 * (ph < 0.75 ? 1 : 0);
      if (ph < 0.75) s += orca(bx, wy - h + 10, 0.85, { flip: true, rot: lerp(-28, 28, ph / 0.75) });
      s += `<ellipse cx="${bx + 60}" cy="${wy + 6}" rx="${70}" ry="10" fill="#e8f4fb" opacity="${0.35 * (1 - ph)}"/>`; }
  }
  // pilot whales: many small fins
  const n = 22, kin = st === 'appear' ? eo(t, 1.0, 3.5) : 1;
  for (let i = 0; i < n; i++) {
    const row = i % 3, x0 = 1500 + (i * 61) % 420 + row * 40;
    const x = st === 'appear' ? lerp(x0 + 300, x0, kin) : lerp(x0 - 300, x0 - 1500, u) + (i * 37) % 90;
    const y = wy + 6 + row * 26, sc = 0.55 + row * 0.18, bob = Math.sin(t * 3 + i) * 3;
    s += pfin(x, y + bob, sc, { flip: false, opacity: st === 'appear' ? kin : 1 });
  }
  s += waterline(t, wy, { op: 0.6 });
  if (st === 'appear') s += rise(t, 2.2, 1720, wy - 60, 'PILOT WHALES', { size: 30, weight: 800, fill: C.warm, ls: 6, anchor: 'end' }) + rise(t, 0.8, 700, wy - 140, 'ORCAS', { size: 30, weight: 800, fill: C.ink, ls: 6 });
  if (p.kick) s += kicker(t, 0.1, p.kick, 110, { fill: C.ink });
  return full(t, D, s);
}};
// ---------- weight / size ----------
G.weight = { render(t, D, p) {
  let s = kicker(t, 0.1, p.kick || 'WHO IS CHASING WHOM?', 120);
  const k1 = eo(t, 0.4, 1.4), k2 = eo(t, 1.4, 2.4);
  s += orca(560, 520, 2.6 * k1 + 0.01, { opacity: k1 }) + pilot(1380, 560, 1.7 * k2 + 0.01, { opacity: k2, flip: true });
  s += rise(t, 1.2, 560 + 260, 790, 'BIG MALE ORCA', { size: 34, weight: 800, fill: C.ink, ls: 4 }) + rise(t, 1.4, 820, 840, 'up to ~6 tonnes and more', { size: 30, weight: 600, fill: C.dim });
  s += rise(t, 2.2, 1380, 790, 'PILOT WHALE', { size: 34, weight: 800, fill: C.warm, ls: 4 }) + rise(t, 2.4, 1380, 840, 'about 1 – 2.5 tonnes', { size: 30, weight: 600, fill: C.dim });
  if (p.third) s += rise(t, 3.2, W / 2, 980, 'about a third of the weight', { size: 40, weight: 800, fill: C.warm });
  return full(t, D, s);
}};
// ---------- maps ----------
G.natl = { render(t, D, p) {
  const o = { sc: 0.56, x: 510, y: 70 };
  let inner = '';
  const pts = p.faroe ? [[-6.9, 62.0, 'FAROE ISLANDS', C.warm]] :
    [[-19, 64.6, 'ICELAND', C.warm], [14.5, 68.5, 'NORWAY', C.ice], [-5.6, 35.95, 'STRAIT OF GIBRALTAR', C.warm]];
  pts.forEach(([lo, la, n, c], i) => { const [x, y] = rp('natl', lo, la, o); inner += pin(x, y, t, 0.8 + i * 0.9, n, { color: c, dx: lo > 0 ? 28 : -28, anchor: lo > 0 ? 'start' : 'end', size: 30 }); });
  let s = mapFrame(t, D, 'natl', o, inner);
  s += kicker(t, 0.1, p.kick || (p.faroe ? 'NORTH ATLANTIC' : 'WHERE PILOT WHALES CHASE ORCAS'), 70);
  return full(t, D, s);
}};
G.iceland = { render(t, D, p) {
  const o = { sc: 0.9, x: 240, y: 50 };
  let inner = '';
  if (p.regions) [[-22.0, 64.1], [-23.9, 64.9], [-22.8, 66.2], [-18.1, 66.3], [-14.6, 65.3], [-20.3, 63.4]].forEach(([lo, la], i) => { const [x, y] = rp('iceland', lo, la, o); inner += pin(x, y, t, 0.6 + i * 0.3, '', { color: C.ice }); });
  if (p.sw) { const k = eo(t, 0.6, 1.6); [[-20.5, 63.2, 260, 70], [-24.2, 64.8, 120, 220]].forEach(([lo, la, rx, ry]) => { const [x, y] = rp('iceland', lo, la, o); inner += `<ellipse cx="${x}" cy="${y}" rx="${rx * k}" ry="${ry * k}" fill="${C.warm}" opacity=".18" stroke="${C.warm}" stroke-width="3" stroke-dasharray="10 8"/>`; }); }
  if (p.snaef) { const [x, y] = rp('iceland', -23.9, 64.85, o); inner += pin(x, y, t, 0.8, 'SNÆFELLSNES', { color: C.warm, dx: 28 }); }
  if (p.south) { const [x, y] = rp('iceland', -20.3, 63.35, o); inner += pin(x, y, t, 0.8, 'SOUTH ICELAND', { color: C.warm, dx: 28, dy: 60 }); }
  let s = mapFrame(t, D, 'iceland', o, inner);
  s += kicker(t, 0.1, p.kick || 'ICELAND', 80);
  if (p.sub) s += rise(t, 1.2, W / 2, 1010, p.sub, { size: 36, weight: 700, fill: C.ink });
  return full(t, D, s);
}};
G.gib = { render(t, D, p) {
  const o = { sc: 1.0, x: 160, y: 60 };
  let inner = '';
  const [cx, cy] = rp('gib', -5.6, 35.97, o);
  inner += txt(cx - 520, cy - 300, 'SPAIN', { size: 34, weight: 800, fill: C.dim, ls: 10 }) + txt(cx - 300, cy + 300, 'MOROCCO', { size: 34, weight: 800, fill: C.dim, ls: 10 });
  inner += txt(cx - 620, cy + 40, 'ATLANTIC', { size: 26, weight: 700, fill: C.ice, ls: 8, opacity: .7 }) + txt(cx + 560, cy - 60, 'MEDITERRANEAN', { size: 26, weight: 700, fill: C.ice, ls: 8, opacity: .7 });
  if (p.tuna) for (let i = 0; i < 9; i++) { const x = cx - 500 + ((i * 140 + t * 60) % 1100), y = cy + 40 + (i % 3) * 40 - 60; inner += `<path transform="translate(${x},${y}) scale(.9)" d="M0,0 C20,-12 50,-12 70,0 C50,12 20,12 0,0 Z M-2,0 L-16,-10 L-14,0 L-16,10 Z" fill="#9fb3c4" opacity=".75"/>`; }
  if (p.chase) { const u = eio(t, 0.6, D);
    for (let i = 0; i < 4; i++) inner += orcaTop(lerp(cx + 60, cx - 640, u) + i * 50, cy + (i % 2) * 40 - 10, 0.7, { rot: 180 });
    for (let i = 0; i < 14; i++) inner += pilotTop(lerp(cx + 420, cx - 300, u) + (i * 47) % 260, cy - 60 + (i * 31) % 140, 0.45, { rot: 180, fill: '#d9a35a' }); }
  let s = mapFrame(t, D, 'gib', o, inner);
  s += kicker(t, 0.1, p.kick || 'STRAIT OF GIBRALTAR', 80);
  if (p.sub) s += rise(t, 1.2, W / 2, 1010, p.sub, { size: 34, weight: 700, fill: C.ink });
  return full(t, D, s);
}};
G.canary = { render(t, D) {
  const o = { sc: 1.0, x: 160, y: 200 };
  const [x, y] = rp('canary', -16.6, 28.25, o);
  let s = mapFrame(t, D, 'canary', o, pin(x, y, t, 0.8, 'TENERIFE', { dx: 30 }));
  s += kicker(t, 0.1, 'CANARY ISLANDS · 2008', 110);
  s += rise(t, 1.8, W / 2, 1000, 'suction-cup tags record every movement and every sound', { size: 34, weight: 600, fill: C.ink });
  return full(t, D, s);
}};
G.tasman = { render(t, D, p) {
  const o = { sc: 1.0, x: 160, y: 120 };
  let inner = '';
  const fs = rp('tasman', 172.7, -40.55, o), mq = rp('tasman', 145.25, -42.3, o);
  if (!p.mq || p.both) inner += pin(fs[0], fs[1], t, 0.8, p.fs ? 'FAREWELL SPIT · FEB 2017' : 'NEW ZEALAND', { color: C.warm, dx: -28, anchor: 'end', size: 30 });
  if (!p.fs || p.both) inner += pin(mq[0], mq[1], t, p.mq ? 0.8 : 1.6, p.mq ? 'MACQUARIE HARBOUR · SEPT 2020' : 'TASMANIA', { color: C.warm, dx: 28, size: 30 });
  let s = mapFrame(t, D, 'tasman', o, inner);
  s += kicker(t, 0.1, p.kick || 'MASS STRANDINGS', 80);
  if (p.fs) s += rise(t, 1.6, W / 2, 1000, 'more than 400 · then about 200 more', { size: 40, weight: 800, fill: C.ink });
  if (p.mq) s += rise(t, 1.6, W / 2, 1000, 'about 470 · more than 100 saved', { size: 40, weight: 800, fill: C.ink });
  return full(t, D, s);
}};
// ---------- family of oceanic dolphins: length bars ----------
G.dfamily = { render(t, D) {
  let s = kicker(t, 0.1, 'THE OCEANIC DOLPHIN FAMILY', 110);
  const rows = [['ORCA', 9, C.ink, 'orca'], ['PILOT WHALE', 6.7, C.warm, 'pilot'], ['FALSE KILLER WHALE', 6, C.dim], ['RISSO’S DOLPHIN', 4, C.dim], ['BOTTLENOSE DOLPHIN', 4, C.dim]];
  rows.forEach(([n, m, c, ic], i) => { const y = 280 + i * 150, a = 0.5 + i * 0.4, k = eo(t, a, a + 0.8);
    s += txt(560, y + 14, n, { size: 32, weight: 800, fill: c, anchor: 'end', ls: 2, opacity: k });
    s += `<rect x="600" y="${y - 18}" width="${m * 120 * k}" height="36" rx="6" fill="${c}" opacity="${i < 2 ? 0.9 : 0.4}"/>`;
    s += txt(620 + m * 120 * k, y + 12, `up to ~${m} m`, { size: 26, weight: 600, fill: C.dim, anchor: 'start', opacity: k }); });
  s += rise(t, 3.0, W / 2, 1010, 'pilot whales: the second-largest members, after the orca', { size: 32, weight: 600, fill: C.ink });
  return full(t, D, s);
}};
G.ranges = { render(t, D) {
  const m = MAPS.world, ox = 160, oy = 230, sc = 1600 / m.size[0];
  const P = (lon, lat) => [ox + (lon + 180) / 360 * 1600, oy + (84 - lat) / 159 * m.size[1] * sc];
  let s = `<g transform="translate(${ox},${oy}) scale(${sc})"><path d="${m.d}" fill="#1d3a52" stroke="#5d86a6" stroke-width="0.8" stroke-opacity="0.6"/></g>`;
  const k1 = eo(t, 0.8, 1.8), k2 = eo(t, 2.0, 3.0);
  const band = (la0, la1, c, k) => { const [, y0] = P(0, la0), [, y1] = P(0, la1); return `<rect x="${ox}" y="${y0}" width="1600" height="${y1 - y0}" fill="${c}" opacity="${0.16 * k}"/>`; };
  s += band(30, -30, C.warm, k2) + band(68, 35, C.ice, k1) + band(-35, -62, C.ice, k1);
  s += txt(ox + 20, P(0, 64)[1], 'LONG-FINNED · COLD & TEMPERATE', { size: 24, weight: 800, fill: C.ice, anchor: 'start', opacity: k1 });
  s += txt(ox + 20, P(0, -40)[1], 'LONG-FINNED · SOUTHERN OCEAN', { size: 24, weight: 800, fill: C.ice, anchor: 'start', opacity: k1 });
  s += txt(ox + 20, P(0, 25)[1], 'SHORT-FINNED · WARM SEAS', { size: 24, weight: 800, fill: C.warm, anchor: 'start', opacity: k2 });
  s += kicker(t, 0.1, 'TWO SPECIES (APPROXIMATE RANGES)', 140);
  return full(t, D, s);
}};
G.anatomy = { render(t, D) {
  let s = deepBg(t, { top: '#1f5a80' });
  s += pilot(980, 560, 4.2, { fill: '#2c343c' });
  const L = [[1330, 440, 1450, 300, 'ROUND, BULGING HEAD'], [1280, 590, 1430, 760, 'ALMOST NO BEAK'], [900, 420, 760, 280, 'LOW, CURVED FIN · SET FORWARD'], [700, 600, 560, 780, 'DARK BODY']];
  L.forEach(([x, y, lx, ly, n], i) => { const k = eo(t, 0.6 + i * 0.7, 1.2 + i * 0.7);
    s += `<line x1="${x}" y1="${y}" x2="${lerp(x, lx, k)}" y2="${lerp(y, ly, k)}" stroke="${C.warm}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="7" fill="${C.warm}" opacity="${k}"/>`;
    s += txt(lx, ly + (ly < y ? -14 : 40), n, { size: 30, weight: 800, fill: C.ink, ls: 3, opacity: k }); });
  return full(t, D, s + vig());
}};
G.follow = { render(t, D) {
  let s = seaTop(t);
  const u = t * 70;
  for (let i = 0; i < 9; i++) { const x = 1500 - i * 150 + (u % 150) - 75 + Math.sin(i) * 20, y = 560 + Math.sin(t * 0.8 + i * 0.7) * 50 + (i % 2) * 40;
    s += pilotTop(x, y, i === 0 ? 1.0 : 0.8, { fill: i === 0 ? '#c99a50' : PW }); }
  s += rise(t, 0.6, 1560, 450, 'THE LEADER?', { size: 30, weight: 800, fill: C.warm, ls: 4 });
  s += kicker(t, 0.1, 'GLOBICEPHALA · “ROUND HEAD”', 110, { fill: C.ink });
  return full(t, D, s);
}};
G.pwsize = { render(t, D, p) {
  let s = kicker(t, 0.1, 'SIZE', 110);
  const base = 920, px = 110, x0 = 330, k0 = eo(t, 0.3, 1.2);
  s += `<line x1="${x0}" y1="${base}" x2="${x0 + 9 * px * k0}" y2="${base}" stroke="${C.faint}" stroke-width="2"/>`;
  for (let m = 0; m <= 9; m++) s += `<line x1="${x0 + m * px}" y1="${base - 8}" x2="${x0 + m * px}" y2="${base + 8}" stroke="${C.faint}" stroke-width="2" opacity="${k0}"/>` + txt(x0 + m * px, base + 44, `${m} m`, { size: 22, weight: 600, fill: C.faint, opacity: k0 });
  const k1 = eo(t, 0.8, 1.8), k2 = eo(t, 1.8, 2.8), k3 = p.orca ? eo(t, 0.5, 1.5) : 0;
  const row = (y, m, svg, label, c, k) => `<g opacity="${k}">${svg}<line x1="${x0}" y1="${y + 60}" x2="${x0 + m * px}" y2="${y + 60}" stroke="${c}" stroke-width="3" opacity=".5"/>${txt(x0 + m * px + 30, y + 10, label, { size: 30, weight: 800, fill: c, anchor: 'start' })}</g>`;
  if (p.orca) s += row(340, 8, orca(x0 + 8 * px / 2, 300, 8 * px / 205), 'MALE ORCA 8+ m', C.ink, k3);
  s += row(590, 6.5, pilot(x0 + 6.5 * px / 2, 560, 6.5 * px / 210, { fill: '#3b4651' }), 'MALE PILOT WHALE ~6.5 m · 2+ t', C.warm, k1);
  s += row(790, 5.5, pilot(x0 + 5.5 * px / 2, 770, 5.5 * px / 210, { fill: '#2f3841' }), 'FEMALE ~5.5 m', C.dim, k2);
  return full(t, D, s);
}};
// ---------- deep hunting ----------
G.pwdepth = { render(t, D, p) {
  let s = `<linearGradient id="pdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a7bb0"/><stop offset=".3" stop-color="#0b2f4c"/><stop offset="1" stop-color="#000306"/></linearGradient><rect width="${W}" height="${H}" fill="url(#pdg)"/>`;
  const y = m => 120 + m / 1000 * 900;
  [0, 250, 500, 750, 1000].forEach(m => s += `<line x1="200" y1="${y(m)}" x2="1800" y2="${y(m)}" stroke="#9fd8ff" stroke-opacity=".12" stroke-dasharray="6 10"/>` + txt(180, y(m) + 8, `${m} m`, { size: 24, weight: 600, fill: C.dim, anchor: 'end', mono: true }));
  const u = eio(t, 0.5, Math.min(D, 6));
  s += `<g transform="translate(${lerp(700, 1050, u)},${lerp(y(0) + 20, y(650), u)}) rotate(${lerp(60, 20, u)})">` + pilot(0, 0, 0.9, { fill: '#20262d' }) + '</g>';
  for (let i = 0; i < 5; i++) { const x = 1250 + i * 70 + Math.sin(t + i) * 20, yy = y(600 + i * 60); s += `<path transform="translate(${x},${yy})" d="M0,0 C10,-6 30,-6 40,0 C30,6 10,6 0,0 Z M40,0 L60,-6 M40,0 L62,0 M40,0 L60,6" stroke="#c98a8a" stroke-width="2" fill="#c98a8a" opacity="${0.5 * eo(t, 1.5, 2.5)}"/>`; }
  s += rise(t, 2, 1400, y(500), 'SQUID', { size: 28, weight: 800, fill: '#e0a3a3', ls: 6 });
  if (p.q) ['?', '?'].forEach((q, i) => s += txt(900 + i * 600, 700, q, { size: 180, weight: 900, fill: C.ice, opacity: 0.3 * eo(t, 1 + i, 2 + i) }));
  s += kicker(t, 0.1, p.kick || 'HUNTING IN THE DEEP', 70, { fill: C.ink });
  return full(t, D, s);
}};
G.sprint = { render(t, D, p) {
  let s = kicker(t, 0.1, p.kick || 'SPEED DURING A DEEP DIVE', 120);
  const x0 = 260, x1 = 1700, yb = 820, ys = 300;
  s += `<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${C.faint}" stroke-width="2"/><line x1="${x0}" y1="${yb}" x2="${x0}" y2="${ys - 20}" stroke="${C.faint}" stroke-width="2"/>`;
  s += txt(x0 - 20, ys, 'FAST', { size: 24, weight: 700, fill: C.dim, anchor: 'end' }) + txt(x0 - 20, yb, 'SLOW', { size: 24, weight: 700, fill: C.dim, anchor: 'end' }) + txt(x1, yb + 50, 'TIME →', { size: 24, weight: 700, fill: C.dim, anchor: 'end' });
  const k = eo(t, 0.5, 4.0), N = 120;
  let a = '', b = '';
  for (let i = 0; i <= N * k; i++) { const f = i / N, x = lerp(x0, x1, f);
    a += (i ? 'L' : 'M') + x.toFixed(1) + ',' + (yb - 90 - 8 * Math.sin(f * 30)).toFixed(1);
    const spike = Math.exp(-Math.pow((f - 0.62) / 0.035, 2));
    b += (i ? 'L' : 'M') + x.toFixed(1) + ',' + (yb - 110 - 8 * Math.sin(f * 27) - spike * 420).toFixed(1); }
  s += `<path d="${a}" stroke="${C.dim}" stroke-width="5" fill="none"/><path d="${b}" stroke="${C.warm}" stroke-width="6" fill="none"/>`;
  s += rise(t, 1.0, 1700, yb - 50, 'most deep divers: slow and steady', { size: 28, weight: 700, fill: C.dim, anchor: 'end' });
  s += rise(t, 3.0, lerp(x0, x1, 0.62) + 40, ys + 10, 'PILOT WHALE SPRINT · ~30 km/h (reported)', { size: 30, weight: 800, fill: C.warm, anchor: 'start' });
  return full(t, D, s);
}};
// ---------- groups ----------
G.groups = { render(t, D, p) {
  let s = seaTop(t);
  const n = p.vs ? 36 : Math.round(lerp(10, p.big ? 60 : 40, eo(t, 0.5, D - 1)));
  for (let i = 0; i < n; i++) { const r = 60 + Math.sqrt(i) * 70, a = i * 2.399;
    s += pilotTop((p.vs ? 1250 : 960) + Math.cos(a) * r * 1.3, 560 + Math.sin(a) * r * 0.8, 0.55, { rot: 180 + Math.sin(t * 0.5 + i) * 6, opacity: eo(t, i * 0.05, i * 0.05 + 0.4) }); }
  if (p.vs) { for (let i = 0; i < 5; i++) s += orcaTop(420 + (i % 2) * 90, 400 + i * 80, 0.8, { rot: 180 });
    s += rise(t, 0.8, 460, 920, 'ORCA FAMILY', { size: 32, weight: 800, fill: C.ink, ls: 4 }) + rise(t, 1.4, 1250, 980, 'PILOT WHALE GROUP', { size: 32, weight: 800, fill: C.warm, ls: 4 }); }
  else s += rise(t, 1.0, W / 2, 1000, p.sub || 'usually about 10 to a few dozen · sometimes hundreds', { size: 34, weight: 700, fill: C.ink });
  if (p.kick) s += kicker(t, 0.1, p.kick, 110, { fill: C.ink });
  return full(t, D, s);
}};
G.pwfamily = { render(t, D) {
  let s = kicker(t, 0.1, 'LONG-FINNED PILOT WHALES · A FAMILY FOR LIFE', 110);
  const cx = 960, cy = 560;
  s += `<circle cx="${cx}" cy="${cy}" r="${330 * eo(t, 0.3, 1.2)}" fill="${C.warm}" fill-opacity=".06" stroke="${C.warm}" stroke-width="3" stroke-dasharray="12 10"/>`;
  s += pilot(cx, cy - 40, 1.2, { fill: '#3a4550' }) + txt(cx, cy + 40, 'MOTHER', { size: 26, weight: 800, fill: C.warm, ls: 4 });
  [['DAUGHTER', -220, -170], ['SON', 210, -160], ['DAUGHTER', -230, 170], ['SON', 220, 170]].forEach(([n, dx, dy], i) => { const k = eo(t, 1.2 + i * 0.4, 1.8 + i * 0.4);
    s += `<g opacity="${k}">${pilot(cx + dx, cy + dy, 0.7, { fill: '#2c343c' })}${txt(cx + dx, cy + dy + 56, n, { size: 22, weight: 800, fill: C.ink, ls: 3 })}</g>`; });
  s += rise(t, 3.4, W / 2, 1010, 'genetic studies suggest neither sons nor daughters leave', { size: 32, weight: 700, fill: C.ink });
  return full(t, D, s);
}};
G.calls = { render(t, D) {
  let s = deepBg(t, { top: '#1c5f88' });
  const pos = [[600, 420], [820, 560], [1040, 440], [1260, 600], [1420, 470], [760, 760], [1120, 780]];
  pos.forEach(([x, y], i) => { s += pilot(x + Math.sin(t * 0.6 + i) * 10 + t * 12, y, 0.75, { fill: '#232a31' }); s += rings(x + 70 + t * 12, y - 10, t, 0.3 + i * 0.4, { color: i % 2 ? C.ice : C.warm, r1: 160, op: 0.4, n: 2, period: 2.4 }); });
  s += rise(t, 1.0, W / 2, 1000, 'whistles and clicks keep the group together', { size: 34, weight: 700, fill: C.ink });
  return full(t, D, s + vig());
}};
// ---------- statistics (Selbmann et al. 2022) ----------
G.stat = { render(t, D, p) {
  let s = kicker(t, 0.1, 'ICELAND · INTERACTIONS RECORDED 2007–2020', 140);
  const cx = 700, cy = 580, R = 260, k = eo(t, 0.5, 2.2), f = 0.68 * k;
  const arc = (a0, a1, c, r) => { const x0 = cx + Math.cos(a0) * r, y0 = cy + Math.sin(a0) * r, x1 = cx + Math.cos(a1) * r, y1 = cy + Math.sin(a1) * r;
    return `<path d="M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1},${y1} Z" fill="${c}"/>`; };
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#16324a"/>` + arc(-Math.PI / 2, -Math.PI / 2 + f * 2 * Math.PI, C.warm, R);
  s += txt(cx, cy + 30, `${Math.round(68 * k)}%`, { size: 110, weight: 800, fill: C.ink });
  s += rise(t, 2.0, 1080, 520, 'orcas moved away', { size: 46, weight: 800, fill: C.warm, anchor: 'start' });
  s += rise(t, 2.4, 1080, 580, 'from the pilot whales', { size: 36, weight: 600, fill: C.dim, anchor: 'start' });
  if (p.fast) { s += rise(t, 0.8, 1080, 720, '28%', { size: 80, weight: 800, fill: C.ice, anchor: 'start' }); s += rise(t, 1.2, 1080, 780, 'high-speed chases · both species porpoising', { size: 32, weight: 700, fill: C.ink, anchor: 'start' }); }
  s += rise(t, 3.0, W / 2, 1020, 'Selbmann et al., 2022 · Acta Ethologica', { size: 26, weight: 600, fill: C.dim });
  return full(t, D, s);
}};
// ---------- ecotypes ----------
G.ecotypes = { render(t, D, p) {
  let s = kicker(t, 0.1, 'ORCA ECOTYPES', 110);
  const cols = [['FISH-EATERS', 'herring · salmon · tuna', C.ice], ['MAMMAL-EATERS', 'seals · porpoises · whales', C.warm]];
  cols.forEach(([n, d, c], i) => { const x = 560 + i * 800, k = eo(t, 0.5 + i * 1.2, 1.3 + i * 1.2), hl = p.mammal && i === 1 ? 1 : p.mammal ? 0.35 : 1;
    s += `<g opacity="${k * hl}"><rect x="${x - 330}" y="260" width="660" height="560" rx="24" fill="#0e2942" fill-opacity=".6" stroke="${c}" stroke-opacity=".5" stroke-width="2"/>`;
    s += orca(x, 470, 2.0) + txt(x, 660, n, { size: 44, weight: 800, fill: c, ls: 4 }) + txt(x, 720, d, { size: 30, weight: 600, fill: C.dim }) + '</g>'; });
  if (p.mammal) s += rise(t, 1.5, 1360, 790, 'they hunt in silence', { size: 30, weight: 800, fill: C.ink });
  else s += rise(t, 3.0, W / 2, 960, 'own diet · own hunting methods · own calls', { size: 34, weight: 700, fill: C.ink });
  return full(t, D, s);
}};
G.twins = { render(t, D, p) {
  let s = deepBg(t);
  const k1 = eo(t, 0.3, 1.2);
  s += orca(560, 520, 2.4, { opacity: k1 }) + orca(1360, 520, 2.4, { opacity: k1 });
  const lab = p.labels || p.calls;
  if (lab) { s += rise(t, 0.8, 760, 780, 'COMPETITOR', { size: 52, weight: 800, fill: C.ice, ls: 4 }) + rise(t, 1.6, 1560, 780, 'KILLER', { size: 52, weight: 800, fill: C.red, ls: 4 });
    s += rise(t, 0.6, 760, 840, 'fish-eater', { size: 30, weight: 600, fill: C.dim }) + rise(t, 1.4, 1560, 840, 'mammal-eater', { size: 30, weight: 600, fill: C.dim }); }
  else s += rise(t, 1.0, W / 2, 820, 'almost identical', { size: 44, weight: 800, fill: C.ink });
  if (p.calls) { const wave = (x, f, c) => { let d = ''; for (let i = 0; i <= 80; i++) { const xx = x - 200 + i * 5; d += (i ? 'L' : 'M') + xx + ',' + (300 + Math.sin(i * f + t * 6) * 30 * Math.sin(i / 80 * Math.PI)).toFixed(1); } return `<path d="${d}" stroke="${c}" stroke-width="4" fill="none" opacity="${eo(t, 1, 2)}"/>`; };
    s += wave(760, 0.5, C.ice) + wave(1560, 1.3, C.red);
    s += rise(t, 2.4, W / 2, 1000, p.sub || 'pilot whales react differently to each kind of call', { size: 34, weight: 700, fill: C.ink }); }
  if (p.kick) s += kicker(t, 0.1, p.kick, 110, { fill: C.ink });
  return full(t, D, s + vig());
}};
// ---------- mobbing: birds around a hawk ----------
const HAWK = 'M0,0 C-10,-6 -30,-10 -60,-30 C-40,-6 -26,0 -14,4 C-20,10 -22,20 -18,30 C-10,22 -4,12 0,8 C4,12 10,22 18,30 C22,20 20,10 14,4 C26,0 40,-6 60,-30 C30,-10 10,-6 0,0 Z';
const BIRD = 'M0,0 C-8,-10 -20,-14 -30,-10 C-20,-8 -12,-4 -6,2 C-4,6 4,6 6,2 C12,-4 20,-8 30,-10 C20,-14 8,-10 0,0 Z';
G.mob = { render(t, D, p) {
  let s = `<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22405e"/><stop offset="1" stop-color="#c98d5a"/></linearGradient><rect width="${W}" height="${H}" fill="url(#dusk)"/>`;
  s += `<path d="M720,${H} C730,800 760,650 780,520 L800,520 C820,650 850,800 860,${H} Z" fill="#14110f"/><path d="M790,560 C700,520 600,520 520,470 M790,600 C900,560 1000,560 1080,520" stroke="#14110f" stroke-width="18" fill="none" stroke-linecap="round"/>`;
  const leave = p.leave ? eio(t, 1.5, D) : 0, hx = lerp(800, 1900, leave), hy = lerp(500, 80, leave);
  s += `<g transform="translate(${hx},${hy}) scale(${p.leave ? 2.2 : 1.6})">` + (p.leave ? `<path d="${HAWK}" fill="#0c0a09"/>` : `<path d="M-20,-30 C-24,-10 -20,20 -10,30 L10,30 C20,20 24,-10 20,-30 C10,-40 -10,-40 -20,-30 Z M-12,30 L-16,44 M12,30 L16,44" fill="#0c0a09" stroke="#0c0a09" stroke-width="4"/><circle cx="-8" cy="-22" r="3" fill="#f2b866"/><circle cx="8" cy="-22" r="3" fill="#f2b866"/>`) + '</g>';
  const n = p.n || 12;
  for (let i = 0; i < n; i++) { const a = t * (1.2 + (i % 3) * 0.3) + i * 2.1, k = eo(t, i * 0.15, i * 0.15 + 0.5), R = 180 + (i % 4) * 60;
    const x = hx + Math.cos(a) * R * 1.4 * k + (1 - k) * (i % 2 ? 900 : -900), y = hy + Math.sin(a) * R * 0.7 * k - 40;
    s += `<g transform="translate(${x},${y}) scale(${1.4 + (i % 3) * 0.3}) scale(1,${0.6 + 0.4 * Math.abs(Math.sin(t * 9 + i))})"><path d="${BIRD}" fill="#0c0a09"/></g>`; }
  if (!p.leave) s += rings(hx, hy, t, 0.8, { color: '#fff', r1: 260, op: 0.15, n: 3 });
  if (p.kick) s += kicker(t, 0.1, p.kick, 110, { fill: C.ink });
  return full(t, D, s);
}};
G.mobwhale = { render(t, D, p) {
  let s = seaTop(t);
  const u = eio(t, 0.5, D), ox = lerp(960, 300, eio(t, D * 0.55, D));
  s += orcaTop(ox, 540, 1.3, { rot: lerp(0, 180, eio(t, D * 0.45, D * 0.6)) });
  for (let i = 0; i < 18; i++) { const a = i * Math.PI * 2 / 18 * 0.55 - 0.8, R = lerp(900, 300, u) + (i % 3) * 40;
    const x = ox + 120 + Math.cos(a) * R, y = 540 + Math.sin(a) * R * 0.7;
    s += pilotTop(x, y, 0.6, { rot: a * 180 / Math.PI + 180 }); }
  s += rings(ox, 540, t, 0.6, { color: C.warm, r1: 500, op: 0.3, n: 3 });
  if (p.kick) s += kicker(t, 0.1, p.kick, 110, { fill: C.ink });
  return full(t, D, s);
}};
G.playback = { render(t, D, p) {
  let s = deepBg(t, { top: '#1c5f88' });
  const sx = 960, sy = 600;
  s += `<rect x="${sx - 40}" y="${sy - 50}" width="80" height="100" rx="12" fill="#cfd9e0"/><circle cx="${sx}" cy="${sy}" r="26" fill="#2b3640"/><line x1="${sx}" y1="${sy - 50}" x2="${sx}" y2="0" stroke="#cfd9e0" stroke-width="3"/>`;
  s += rings(sx, sy, t, 0.4, { color: C.red, r1: 700, op: 0.45, n: 4, period: 2 });
  s += txt(sx, sy + 100, 'RECORDED ORCA CALLS', { size: 24, weight: 800, fill: C.red, ls: 4, opacity: eo(t, 0.6, 1.2) });
  const u = p.approach ? eio(t, 0.8, D) : 0;
  [[-1, -0.6], [1, -0.4], [-1, 0.5], [1, 0.6]].forEach(([sgn, dy], g) => { for (let i = 0; i < 5; i++) {
    const x = sx + sgn * lerp(820, 280, u) + sgn * (i % 3) * 60, y = sy + dy * lerp(420, 200, u) + (i - 2) * 34;
    s += pilot(x, y, 0.5, { flip: sgn > 0, fill: '#232a31', opacity: p.approach && g > 1 ? eo(t, 1.6, 2.4) : 1 }); } });
  if (p.approach) s += rise(t, 2.6, W / 2, 1010, 'they approach · call more · other groups join', { size: 34, weight: 700, fill: C.ink });
  s += kicker(t, 0.1, p.kick || 'NORWAY · PLAYBACK EXPERIMENTS', 110, { fill: C.ink });
  return full(t, D, s + vig());
}};
// ---------- food competition ----------
G.food = { render(t, D) {
  let s = deepBg(t, { top: '#1c6a96' });
  for (let i = 0; i < 90; i++) { const a = i * 2.4 + t * 0.6, r = 40 + Math.sqrt(i) * 20; s += `<path transform="translate(${960 + Math.cos(a) * r * 1.4},${560 + Math.sin(a) * r}) rotate(${a * 57 + 90})" d="M0,0 C6,-3 14,-3 18,0 C14,3 6,3 0,0 Z" fill="#c8d6e0" opacity=".7"/>`; }
  s += orca(420, 540, 1.4) + pilot(1500, 560, 1.1, { flip: true, fill: '#232a31' });
  s += rise(t, 0.6, W / 2, 330, 'HERRING', { size: 30, weight: 800, fill: C.ink, ls: 8 });
  s += rise(t, 1.5, W / 2, 1000, 'rivals for the same food?', { size: 38, weight: 800, fill: C.warm });
  return full(t, D, s + vig());
}};
G.quad = { render(t, D, p) {
  let s = kicker(t, 0.1, p.kick || 'FOUR POSSIBLE ANSWERS', 150);
  const L = p.q || ['NUMBERS', 'RISK', 'FOOD', 'OLD MEMORY'];
  L.forEach((n, i) => { const x = W / 2 + (i - (L.length - 1) / 2) * (L.length > 3 ? 420 : 520); const k = eo(t, 0.5 + i * 0.6, 1.1 + i * 0.6);
    s += `<g opacity="${k}" transform="translate(0,${(1 - k) * 20})"><rect x="${x - 190}" y="440" width="380" height="200" rx="20" fill="#0e2942" fill-opacity=".7" stroke="${C.warm}" stroke-opacity=".5" stroke-width="2"/>${txt(x, 560, n, { size: n.length > 10 ? 36 : 44, weight: 800, fill: C.ink, ls: 2 })}</g>`; });
  if (p.sub) s += rise(t, 3, W / 2, 900, p.sub, { size: 36, weight: 700, fill: C.dim });
  return full(t, D, s);
}};
G.ghost = { render(t, D) {
  let s = deepBg(t, { top: '#103452' });
  const k = 0.25 + 0.15 * Math.sin(t * 1.4);
  s += orca(1280, 400, 2.4, { opacity: k * eo(t, 0.5, 2) });
  for (let i = 0; i < 9; i++) s += pilot(420 + (i % 3) * 190 + t * 10, 560 + Math.floor(i / 3) * 110, 0.7, { fill: '#232a31' });
  s += rise(t, 1.5, W / 2, 1000, 'a memory from a time when mammal-eating orcas were more common?', { size: 32, weight: 700, fill: C.ink });
  return full(t, D, s + vig());
}};
// ---------- the orca and the baby ----------
G.echelon = { render(t, D, p) {
  let s = deepBg(t, { top: '#2a7bb0', cy: 0 });
  const x = 900 + t * 25, y = 520;
  if (p.slip) for (let i = 0; i < 10; i++) { const ph = (t * 0.6 + i / 10) % 1; s += `<path d="M${x - 260 - ph * 500},${y - 80 + i * 18} q200,${-10 + i * 2} 420,0" stroke="#bfe6ff" stroke-width="2" fill="none" opacity="${0.35 * (1 - ph)}"/>`; }
  s += orca(x, y, 2.6);
  const rv = p.reveal ? eo(t, 0.6, 1.6) : 0;
  s += pilot(x + 150, y + 150, 0.62, { fill: p.reveal ? '#4a5866' : '#1a2027' });
  if (!p.reveal) s += `<g opacity="${1 - rv}">${orca(x + 150, y + 150, 0.68)}</g>`;
  if (p.reveal) s += rise(t, 1.2, x + 150, y + 260, 'NEWBORN PILOT WHALE', { size: 32, weight: 800, fill: C.warm, ls: 4 });
  s += rise(t, 0.6, x + 200, y - 150, p.reveal ? 'SÆDÍS' : 'SÆDÍS · FEMALE ORCA', { size: 30, weight: 800, fill: C.ink, ls: 4 });
  if (p.kick) s += kicker(t, 0.1, p.kick, 110, { fill: C.ink });
  return full(t, D, s + vig());
}};
// ---------- pilot whales vs sperm whales ----------
G.harass = { render(t, D, p) {
  let s = seaTop(t);
  const cx = 960, cy = 560, k = p.bunch ? eio(t, 0.3, 3) : 0;
  for (let i = 0; i < 6; i++) { const a = i * Math.PI * 2 / 6, r = lerp(240 + (i % 2) * 80, 150, k); s += spermTop(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.0, { rot: a * 180 / Math.PI + 180, fill: '#4a5866' }); }
  for (let i = 0; i < 16; i++) { const a = t * 0.5 + i * Math.PI * 2 / 16, R = 470 + 40 * Math.sin(t * 2 + i); s += pilotTop(cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.8, 0.55, { rot: a * 180 / Math.PI + 90, fill: '#d9a35a' }); }
  s += rise(t, 1.0, cx, 120, p.kick || 'PILOT WHALES HARASSING SPERM WHALES', { size: 30, weight: 800, fill: C.ink, ls: 6 });
  return full(t, D, s);
}};
G.vsperm = { render(t, D) {
  let s = deepBg(t);
  const k = eo(t, 0.3, 1.4);
  s += sperm(1100, 520, 2.0 * k + 0.01, { fill: '#3a4652' }) + pilot(380, 640, 1.2, { fill: '#232a31', opacity: eo(t, 1, 2) });
  s += rise(t, 1.6, 1100, 900, 'SPERM WHALE · up to 16 m', { size: 32, weight: 800, fill: C.dim, ls: 3 }) + rise(t, 2, 380, 760, 'PILOT WHALE', { size: 30, weight: 800, fill: C.warm, ls: 3 });
  return full(t, D, s + vig());
}};
// ---------- menopause ----------
G.lifeline = { render(t, D, p) {
  let s = kicker(t, 0.1, p.kick || 'A FEMALE’S LIFE · SHORT-FINNED PILOT WHALE', 150);
  const x0 = 260, x1 = 1660, y = 560, k = eo(t, 0.3, 2.0);
  const rep = p.extend ? 0.42 : 0.62, end = p.extend ? 1 : 0.62;
  s += `<rect x="${x0}" y="${y - 30}" width="${(x1 - x0) * rep * k}" height="60" rx="10" fill="${C.ice}" opacity=".85"/>`;
  s += txt(x0 + 20, y + 12, 'CALVES', { size: 28, weight: 800, fill: '#06192b', anchor: 'start', opacity: k });
  const k2 = eo(t, 2.0, 3.6);
  if (p.extend || p.post) s += `<rect x="${x0 + (x1 - x0) * rep}" y="${y - 30}" width="${(x1 - x0) * (1 - rep) * k2}" height="60" rx="10" fill="${C.warm}" opacity=".9"/>` + txt(x0 + (x1 - x0) * (rep + 0.02), y + 12, 'NO MORE CALVES · LIFE GOES ON', { size: 28, weight: 800, fill: '#2b1a06', anchor: 'start', opacity: k2 });
  s += txt(x0, y + 90, 'BIRTH', { size: 24, weight: 700, fill: C.dim, anchor: 'start' }) + txt(x1, y + 90, 'OLD AGE', { size: 24, weight: 700, fill: C.dim, anchor: 'end', opacity: p.extend || p.post ? k2 : 0 });
  if (p.extend) s += rise(t, 3.6, W / 2, 900, 'menopause evolved by living longer · Ellis et al., 2024 · Nature', { size: 30, weight: 700, fill: C.ink });
  return full(t, D, s);
}};
G.menolist = { render(t, D) {
  let s = kicker(t, 0.1, 'MENOPAUSE · A VERY SHORT LIST', 150);
  const L = ['HUMANS', 'ORCAS', 'SHORT-FINNED PILOT WHALES', 'BELUGAS', 'NARWHALS', 'FALSE KILLER WHALES'];
  L.forEach((n, i) => s += rise(t, 0.5 + i * 0.45, W / 2, 300 + i * 105, n, { size: i === 2 ? 52 : 40, weight: 800, fill: i === 2 ? C.warm : C.ink, ls: 3 }));
  return full(t, D, s);
}};
// ---------- strandings ----------
G.slope = { render(t, D, p) {
  let s = `<rect width="${W}" height="${H}" fill="#0b2f4c"/><rect width="${W}" height="300" fill="#7d93a6"/>`;
  s += `<path d="M0,300 L1300,300 L1920,620 L1920,1080 L0,1080 Z" fill="#0f3d61"/><path d="M1100,300 L1920,300 L1920,640 Z" fill="#c9b48a"/>`;
  s += waterline(t, 300, { op: 0.5 });
  if (!p.follow) { s += rings(600, 560, t, 0.4, { color: C.ice, r1: 700, op: 0.35, n: 3, period: 2.2 }); s += pilot(600, 560, 0.9, { fill: '#232a31' }); s += rise(t, 1.0, W / 2, 1000, 'shallow, gently sloping beaches may confuse echolocation', { size: 32, weight: 700, fill: C.ink }); }
  else { const u = eio(t, 0.5, D); for (let i = 0; i < 9; i++) { const f = clamp(u * 1.2 - i * 0.06), x = lerp(200 - i * 160, 1500 - i * 70, f), y = lerp(620 + (i % 3) * 60, 380 + i * 8, f); s += pilot(x, y, 0.7, { fill: i ? '#232a31' : '#c99a50', rot: -6 }); }
    s += rise(t, 1.0, W / 2, 1000, 'when one goes ashore, the others often follow', { size: 32, weight: 700, fill: C.ink }); }
  return full(t, D, s);
}};
// ---------- threats ----------
G.threats = { render(t, D) {
  let s = kicker(t, 0.1, 'THREATS', 150);
  const L = [['FISHING GEAR', 'M-60,-40 L60,-40 M-60,-10 L60,-10 M-60,20 L60,20 M-40,-50 L-40,40 M0,-50 L0,40 M40,-50 L40,40'], ['NOISE & SONAR', ''], ['POLLUTANTS', 'M-20,-60 L20,-60 L20,-20 L50,50 L-50,50 L-20,-20 Z']];
  L.forEach(([n, d], i) => { const x = 480 + i * 480, k = eo(t, 0.5 + i * 0.7, 1.1 + i * 0.7);
    s += `<g opacity="${k}"><circle cx="${x}" cy="500" r="130" fill="#0e2942" stroke="${C.warm}" stroke-opacity=".5" stroke-width="2"/>`;
    s += d ? `<path transform="translate(${x},500)" d="${d}" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linejoin="round"/>` : rings(x - 40, 500, t, 0, { color: C.ink, r1: 90, n: 3, op: 0.8, sw: 5 });
    s += txt(x, 700, n, { size: 34, weight: 800, fill: C.ink, ls: 3 }) + '</g>'; });
  return full(t, D, s);
}};
// ---------- end card ----------
G.endcard = { render(t, D) {
  let s = txt(W / 2, 210, 'NATUREXPLORE', { size: 64, weight: 800, ls: 14, opacity: eo(t, 0.2, 1.2) });
  s += rise(t, 0.8, W / 2, 275, 'True stories from the wild, backed by science', { size: 30, weight: 500, fill: C.dim });
  [[300, 'WATCH NEXT'], [1020, 'WATCH NEXT']].forEach(([x, l], i) => {
    const k = eo(t, 1.4 + i * 0.3, 2.2 + i * 0.3);
    s += `<g opacity="${k}"><rect x="${x}" y="380" width="600" height="338" rx="16" fill="#0e2942" fill-opacity="0.55" stroke="${C.ice}" stroke-opacity="0.5" stroke-width="2"/>${txt(x + 300, 560, l, { size: 28, weight: 700, ls: 8, fill: C.dim })}</g>`;
  });
  const k = eo(t, 2.6, 3.4);
  s += `<g opacity="${k}"><circle cx="${W / 2}" cy="880" r="88" fill="none" stroke="${C.ink}" stroke-width="3"/>${txt(W / 2, 892, 'SUBSCRIBE', { size: 24, weight: 800, ls: 4 })}</g>`;
  s += rise(t, 4.0, W / 2, 1030, 'Which animal do you think orcas are most afraid of? Tell us in the comments.', { size: 28, weight: 600, fill: C.ink });
  return bg(t) + `<g opacity="${envelope(t, D, 0.8, 1.2)}">${s}</g>`;
}};
// ---------- thumbnails (rendered as stills, 1920x1080 -> 1280x720) ----------
G.thumbChase = { render(t, D) {
  let s = `<rect width="${W}" height="${H}" fill="#02070d"/>` + deepBg(1, { top: '#0f3d5e', cy: 60 });
  s += orca(470, 720, 3.0, { flip: true, rot: -6 });
  for (let i = 0; i < 6; i++) s += `<path d="M${780 + i * 24},${650 + i * 26} l-150,0" stroke="#9fd8ff" stroke-width="5" opacity=".35"/>`;
  for (let i = 0; i < 12; i++) { const r = i % 4, c = Math.floor(i / 4); s += pilot(1120 + c * 240 + r * 36, 520 + r * 140 + (c % 2) * 60, 1.3 - c * 0.12, { flip: true, fill: '#4a5663' }); }
  s += txt(90, 210, 'THEY CHASE', { size: 170, weight: 900, anchor: 'start', ls: 2 }) + txt(90, 390, 'ORCAS', { size: 170, weight: 900, fill: '#e42026', anchor: 'start', ls: 4 });
  return s + vig();
}};
G.thumbBaby = { render(t, D) {
  let s = `<rect width="${W}" height="${H}" fill="#02070d"/>` + deepBg(1, { top: '#1f6a96', cy: 20 });
  s += orca(940, 400, 3.7) + pilot(1240, 660, 1.45, { fill: '#8a99a7' });
  s += `<circle cx="1240" cy="660" r="200" fill="none" stroke="#f2b866" stroke-width="8" stroke-dasharray="20 14"/>`;
  s += txt(80, 990, 'ADOPTED?', { size: 210, weight: 900, fill: '#f2b866', anchor: 'start', ls: 2 });
  return s + vig();
}};

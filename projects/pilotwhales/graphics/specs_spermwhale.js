// Sperm whale film graphics. Uses lib.js, specs_base.js, specs_humpbacks.js helpers (card, rings, waterline, fin, floe, seaTop, rp, pin, mapFrame) and sw.js silhouettes.
const SW = '#4a5866';
function deepBg(t, o = {}) {
  let s = `<radialGradient id="dgS" cx="50%" cy="${o.cy || 10}%" r="95%"><stop offset="0" stop-color="${o.top || '#123a58'}"/><stop offset=".5" stop-color="#061a2b"/><stop offset="1" stop-color="#01060c"/></radialGradient><rect width="${W}" height="${H}" fill="url(#dgS)"/>`;
  for (let i = 0; i < 80; i++) { const px = (i * 739.3 % W + t * (4 + i % 5)) % W, py = (i * 397.7 % H - t * (2 + i % 7) * 2 + H * 4) % H;
    s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1 + i % 3 * 0.6}" fill="#cfe9ff" opacity="${0.05 + (i % 4) * 0.03}"/>`; }
  return s;
}
const vig = () => `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
// ---------- title ----------
G.swtitle = { render(t, D) {
  const k = eo(t, 0.2, 1.4);
  let s = deepBg(t) + sperm(W / 2 + 60, 760, 2.6, { opacity: 0.35 * k, fill: SW });
  s += `<g opacity="${k}">${txt(W / 2, 430, 'WHY EVEN ORCAS', { size: 100, weight: 800, ls: 4 })}${txt(W / 2, 560, 'THINK TWICE ABOUT SPERM WHALES', { size: 76, weight: 800, ls: 3, fill: C.ice })}</g>`;
  s += `<rect x="${W / 2 - 140 * k}" y="610" width="${280 * k}" height="4" fill="${C.ice}"/>`;
  return full(t, D, s + vig());
}};
// ---------- marguerite formation, top view ----------
G.daisy = { render(t, D, p) {
  const mode = p.mode || 'in';
  let s = p.below ? deepBg(t, { top: '#2a6d96', cy: 0 }) : seaTop(t);
  const cx = 960, cy = 590, n = 8, k = p.form ? eio(t, 0.3, 4.5) : 1;
  if (p.below) for (let i = 0; i < 5; i++) s += `<polygon points="${700 + i * 120},0 ${760 + i * 120},0 ${900 + i * 160},${H} ${780 + i * 160},${H}" fill="#9fd8ff" opacity=".05"/>`;
  for (let i = 0; i < n; i++) {
    const a = i * Math.PI * 2 / n, r = lerp(520 + (i % 3) * 120, mode === 'out' ? 250 : 240, k);
    const a0 = a + (1 - k) * 0.8 * (i % 2 ? 1 : -1);
    const rot = a0 * 180 / Math.PI + (mode === 'out' ? 0 : 180);
    s += spermTop(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, 1.45, { rot, fill: SW });
  }
  if (p.calf) s += spermTop(cx, cy, 0.55, { rot: -30, fill: '#7d8c99' }) + txt(cx, cy + 75, 'CALF', { size: 24, weight: 800, fill: C.warm, ls: 4, opacity: eo(t, 1.0, 1.6) });
  if (p.orcas) for (let i = 0; i < (p.orcas || 0); i++) { const a = t * 0.25 + i * Math.PI * 2 / p.orcas, R = 590 + 30 * Math.sin(t + i); s += orcaTop(cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.78, 1.15, { rot: a * 180 / Math.PI + 90 }); }
  if (p.tails) { const kt = eo(t, 1.2, 2.2); for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n; s += `<circle cx="${cx + Math.cos(a) * 470}" cy="${cy + Math.sin(a) * 470}" r="${46 * kt}" fill="none" stroke="${C.red}" stroke-width="4" opacity="${0.8 * kt}"/>`; }
    s += rise(t, 2.2, W / 2, 1010, 'a wall of tails facing outward', { size: 34, weight: 700, fill: C.ink }); }
  if (mode === 'out') s += rise(t, 0.8, W / 2, 1010, 'heads out · jaws toward the enemy', { size: 34, weight: 700, fill: C.ink });
  if (p.kick) s += kicker(t, 0.1, p.kick, 110);
  return full(t, D, s);
}};
// side view: fins circling a tight group at the surface
G.finsring = { render(t, D, p) {
  const wy = 600;
  let s = `<rect width="${W}" height="${H}" fill="#0a1f33"/><rect width="${W}" height="${wy}" fill="${p.dawn ? '#6b6f86' : '#4f6779'}" opacity=".6"/>`;
  if (p.dawn) s += `<radialGradient id="sunG" cx="70%" cy="85%" r="40%"><stop offset="0" stop-color="#f2b866" stop-opacity=".7"/><stop offset="1" stop-color="#f2b866" stop-opacity="0"/></radialGradient><rect width="${W}" height="${wy}" fill="url(#sunG)"/>`;
  const spread = p.drift ? eio(t, 1, D) * 260 : 0;
  [[-260, 0.9], [-90, 1.1], [80, 1.0], [240, 0.9], [-170, 0.8], [160, 0.8]].forEach(([dx, sc], i) =>
    s += `<ellipse cx="${960 + dx + Math.sign(dx) * spread * (1 + i % 2)}" cy="${wy + 4}" rx="${110 * sc}" ry="${18 * sc}" fill="#2b3640"/>`);
  const n = p.n === undefined ? 6 : p.n, fade = p.fade ? 1 - eio(t, 2, D - 1) : 1;
  for (let i = 0; i < n; i++) {
    const a = t * 0.45 * (p.slow ? 0.5 : 1) + i * Math.PI * 2 / n, R = 520 + (p.away ? eio(t, 1, D) * 700 : 0);
    const x = 960 + Math.cos(a) * R, depth = Math.sin(a);
    s += fin(x, wy + 4, 1.0 + 0.25 * depth, { opacity: (0.5 + 0.5 * (depth + 1) / 2) * fade, flip: Math.cos(a) > 0 === false });
  }
  s += waterline(t, wy, { op: 0.75 });
  if (p.kick) s += kicker(t, 0.1, p.kick, 140);
  return full(t, D, s);
}};
// ---------- sizes ----------
G.swsize = { render(t, D, p) {
  let s = kicker(t, 0.1, p.kick || 'SIZE MATTERS', 120);
  const base = 800, px = 92, x0 = 140, k0 = eo(t, 0.3, 1.2), M = 18;
  s += `<line x1="${x0}" y1="${base + 20}" x2="${x0 + M * px * k0}" y2="${base + 20}" stroke="${C.faint}" stroke-width="2"/>`;
  for (let m = 0; m <= M; m++) if (m / M <= k0) s += `<line x1="${x0 + m * px}" y1="${base + 12}" x2="${x0 + m * px}" y2="${base + 28}" stroke="${C.faint}" stroke-width="2"/>` + (m % 2 === 0 ? txt(x0 + m * px, base + 62, m + ' m', { size: 22, weight: 500, fill: C.faint }) : '');
  // male 16 m on the base line; female 11 m and orca/diver/bus above
  s += sperm(x0 + 8 * px, base - 1.3 * px, 16 * px / 600, { opacity: eo(t, 0.8, 1.6), fill: SW });
  s += txt(x0 + 8 * px, base - 2.9 * px, 'MALE · ~16 m · 40+ t', { size: 30, weight: 800, fill: C.ice, ls: 4, opacity: eo(t, 1.0, 1.8) });
  if (p.orca) {
    s += sperm(x0 + 5.5 * px, base - 5.2 * px, 11 * px / 600, { opacity: eo(t, 2.0, 2.8), fill: '#5e6d7a' }) + txt(x0 + 5.5 * px, base - 6.4 * px, 'FEMALE · ~11 m · ~15 t', { size: 26, weight: 800, fill: C.ink, ls: 3, opacity: eo(t, 2.2, 3.0) });
    s += orca(x0 + 14 * px, base - 5.0 * px, 7 * px / 200, { opacity: eo(t, 3.0, 3.8) }) + txt(x0 + 14 * px, base - 6.4 * px, 'ORCA · ~7 m · ~5 t', { size: 26, weight: 800, fill: C.ink, ls: 3, opacity: eo(t, 3.2, 4.0) });
  } else {
    s += sperm(x0 + 5.5 * px, base - 5.2 * px, 11 * px / 600, { opacity: eo(t, 2.0, 2.8), fill: '#5e6d7a' }) + txt(x0 + 5.5 * px, base - 6.4 * px, 'FEMALE · ~11 m · ~15 t', { size: 26, weight: 800, fill: C.ink, ls: 3, opacity: eo(t, 2.2, 3.0) });
    s += bus(x0 + 11.5 * px, base - 4.2 * px, 12 * px, 3.2 * px, { opacity: eo(t, 3.0, 3.8) }) + txt(x0 + 17.5 * px, base - 7.6 * px, 'BUS · 12 m', { size: 24, weight: 700, fill: C.dim, opacity: eo(t, 3.2, 4.0) });
    s += diver(x0 + 17.3 * px, base, 1.8 * px / 180, { fill: C.warm, opacity: eo(t, 3.8, 4.6) }) + txt(x0 + 17.3 * px, base - 2.2 * px, 'HUMAN', { size: 22, weight: 800, fill: C.warm, ls: 3, opacity: eo(t, 4.0, 4.8) });
  }
  return full(t, D, s);
}};
G.headorca = { render(t, D) {
  let s = kicker(t, 0.1, 'A BULL\'S HEAD vs AN ORCA', 130);
  s += sperm(1260, 560, 4.2, { fill: SW, opacity: eo(t, 0.3, 1.2) });
  const hx0 = 1260 + (366 - 300) * 4.2 - 120, hx1 = 1260 + (600 - 300) * 4.2;
  const k = eo(t, 1.2, 2.2);
  s += `<line x1="${hx1}" y1="860" x2="${lerp(hx1, 560, k)}" y2="860" stroke="${C.warm}" stroke-width="5"/>` + rise(t, 2.2, 900, 920, 'THE HEAD: ~1/3 OF THE BODY', { size: 30, weight: 800, fill: C.warm });
  s += orca(760, 300, 2.6, { opacity: eo(t, 2.6, 3.4), flip: true }) + rise(t, 3.2, 760, 210, 'A WHOLE ORCA', { size: 30, weight: 800, fill: C.ink });
  return full(t, D, s);
}};
// ---------- anatomy ----------
function bigHead(x, y, sc, o = {}) { // cutaway head facing right, local 0..900 x 0..420
  let s = `<g transform="translate(${x},${y}) scale(${sc})">`;
  s += `<path d="M0,40 C120,10 400,0 700,6 C820,8 900,60 900,180 C900,300 860,360 760,380 C600,400 300,420 0,420 Z" fill="${SW}"/>`;
  s += `<path d="M900,300 C880,350 820,372 740,380 L300,400 L300,412 L760,394 C840,388 890,350 900,300 Z" fill="#c9cfd4"/>`;
  return s;
}
G.jaw = { render(t, D) {
  let s = kicker(t, 0.1, 'THE LOWER JAW', 130);
  const k = eo(t, 0.3, 1.2);
  s += `<g opacity="${k}" transform="translate(260,380)"><path d="M0,90 L1300,60 C1360,60 1400,80 1400,100 C1400,120 1360,140 1300,140 L0,150 Z" fill="#c9cfd4"/>`;
  for (let i = 0; i < 24; i++) { const kk = eo(t, 1.0 + i * 0.06, 1.4 + i * 0.06), x = 300 + i * 44, h = (60 + (i % 3) * 8) * kk;
    s += `<path d="M${x - 14},62 C${x - 12},${62 - h * 0.6} ${x - 4},${62 - h} ${x},${62 - h} C${x + 4},${62 - h} ${x + 12},${62 - h * 0.6} ${x + 14},62 Z" fill="#f2ecdc" stroke="#b9ad94" stroke-width="2"/>`; }
  s += '</g>';
  s += rise(t, 2.8, W / 2, 760, 'up to ~50 cone-shaped teeth', { size: 44, weight: 800, fill: C.warm });
  s += rise(t, 3.4, W / 2, 820, 'the upper jaw has sockets, not teeth', { size: 28, weight: 500, fill: C.dim });
  return full(t, D, s);
}};
G.cutaway = { render(t, D, p) {
  let s = kicker(t, 0.1, p.sound ? 'A SOUND CANNON' : 'INSIDE THE HEAD', 120);
  s += bigHead(300, 330, 1.45);
  const k1 = eo(t, 0.8, 1.8), k2 = eo(t, 1.8, 2.8);
  s += `<path d="M120,60 C300,40 560,40 760,70 C820,80 840,110 820,140 C640,160 360,160 120,150 Z" fill="#f2b866" opacity="${0.85 * k1}"/>`;
  s += `<path d="M140,190 C360,180 600,180 800,190 C860,200 860,250 800,262 C600,272 360,272 140,262 Z" fill="#e9d6a8" opacity="${0.75 * k2}"/>`;
  s += '</g>';
  if (!p.sound) {
    s += rise(t, 1.6, 1260, 360, 'SPERMACETI ORGAN', { size: 36, weight: 800, fill: C.warm, anchor: 'start' });
    s += rise(t, 2.2, 1260, 405, 'waxy oil · up to ~2 tonnes', { size: 26, weight: 500, fill: C.dim, anchor: 'start' });
    s += rise(t, 2.8, 1260, 690, 'JUNK', { size: 32, weight: 800, fill: '#e9d6a8', anchor: 'start' });
    s += rise(t, 3.4, W / 2, 1010, 'up to a third of the body is head', { size: 34, weight: 700, fill: C.ink });
  } else {
    // click born at the front (phonic lips), travels back through spermaceti, reflects, forward through junk
    const X = v => 300 + v * 1.45, Y = v => 330 + v * 1.45;
    const pts = [[860, 100], [150, 100], [150, 225], [880, 225]];
    const total = 3.6, u = ((t - 1.0) % total) / total;
    if (t > 1.0) {
      const segs = [[0, 1, 0.45], [1, 2, 0.1], [2, 3, 0.45]]; let acc = 0, px, py;
      for (const [a, b, f] of segs) { if (u <= acc + f) { const q = (u - acc) / f; px = lerp(pts[a][0], pts[b][0], q); py = lerp(pts[a][1], pts[b][1], q); break; } acc += f; }
      s += `<polyline points="${pts.map(([a, b]) => X(a) + ',' + Y(b)).join(' ')}" fill="none" stroke="${C.ice}" stroke-width="4" stroke-dasharray="12 10" opacity=".7"/>`;
      s += `<circle cx="${X(px)}" cy="${Y(py)}" r="14" fill="${C.ice}" filter="url(#glow)"/>`;
    }
    s += rings(X(900) + 10, Y(225), t, 2.6, { color: C.ice, r1: 520, op: 0.6, n: 4 });
    s += rise(t, 0.6, X(860), Y(100) - 40, '1 · CLICK', { size: 28, weight: 800, fill: C.ice });
    s += rise(t, 1.4, X(150) + 40, Y(100) - 40, '2 · THROUGH THE SPERMACETI', { size: 28, weight: 800, fill: C.warm, anchor: 'start' });
    s += rise(t, 2.4, X(500), Y(225) + 110, '3 · FOCUSED FORWARD', { size: 28, weight: 800, fill: C.ice });
  }
  return full(t, D, s);
}};
G.db = { render(t, D) {
  let s = deepBg(t) + sperm(1380, 560, 1.6, { flip: true, fill: SW });
  for (let i = 0; i < 7; i++) { const ph = ((t / 1.2) + i / 7) % 1, r = 100 + ph * 1100;
    s += `<path d="M${1100 - r * 0.1},${560 - r * 0.6} A${r} ${r} 0 0 0 ${1100 - r * 0.1},${560 + r * 0.6}" fill="none" stroke="#ffcf3a" stroke-width="${8 - ph * 6}" opacity="${(1 - ph) * 0.9}"/>`; }
  s += `<g opacity="${eo(t, 0.6, 1.6)}">${txt(520, 560, '~230 dB', { size: 190, weight: 900, fill: '#ffcf3a' })}${txt(520, 640, 'measured underwater', { size: 36, weight: 600, fill: C.ink })}</g>`;
  s += rise(t, 2.2, 520, 700, 'among the loudest sounds made by any animal', { size: 28, weight: 500, fill: C.dim });
  return full(t, D, s + vig());
}};
G.diverfar = { render(t, D) {
  let s = deepBg(t, { top: '#1c5378' });
  s += sperm(1450, 640, 0.9, { flip: true, fill: SW });
  s += diver(420, 640, 0.9, { fill: '#0b1a26' });
  s += rings(1210, 640, t, 0.6, { color: '#ffcf3a', r1: 900, op: 0.45, n: 4 });
  s += rise(t, 1.4, W / 2, 180, 'WATER dB ≠ AIR dB', { size: 54, weight: 800, fill: C.ink, ls: 4 });
  s += rise(t, 2.2, W / 2, 245, 'not a jet engine — but enormous up close', { size: 30, weight: 500, fill: C.dim });
  return full(t, D, s + vig());
}};
G.sonarsquid = { render(t, D) {
  let s = `<rect width="${W}" height="${H}" fill="#000"/>`;
  const cx = 300, cy = 540;
  for (let i = 0; i < 4; i++) { const ph = ((t - 0.3) / 1.6 + i / 4) % 1; if (t < 0.3) continue;
    s += `<path d="M${cx + 40 + ph * 1400 * 0.3},${cy - ph * 600} A${ph * 1400} ${ph * 1400} 0 0 1 ${cx + 40 + ph * 1400 * 0.3},${cy + ph * 600}" fill="none" stroke="${C.ice}" stroke-width="3" opacity="${(1 - ph) * 0.7}"/>`; }
  s += sperm(cx - 120, cy, 0.7, { fill: '#26323d' });
  // squid outline built from echo dots
  const sq = []; for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; sq.push([1360 + Math.cos(a) * 170 * (1 + 0.25 * Math.cos(2 * a)), 540 + Math.sin(a) * 60]); }
  for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) sq.push([1180 - i * 26, 520 + (j - 3.5) * (8 + i * 3)]);
  const k = eo(t, 1.2, 4.5);
  sq.forEach(([x, y], i) => { if (i / sq.length < k) s += `<circle cx="${x}" cy="${y}" r="4" fill="${C.ice}" opacity="${0.4 + 0.5 * Math.abs(Math.sin(i + t * 3))}"/>`; });
  s += rise(t, 3.0, 1300, 360, 'SHAPE · DISTANCE · MOVEMENT', { size: 32, weight: 800, fill: C.ice, ls: 4 });
  return full(t, D, s);
}};
G.sonarwide = { render(t, D, p) {
  let s = deepBg(t);
  s += sperm(p.orcas ? 400 : 960, 560, 0.8, { fill: SW });
  s += rings(p.orcas ? 640 : 1180, 560, t, 0.4, { color: C.ice, r1: 1400, op: 0.5, n: 6, period: 2.4 });
  if (p.orcas) for (let i = 0; i < 4; i++) s += orca(1500 + i * 90, 420 + (i % 2) * 120 + i * 30, 0.9, { flip: true, opacity: 0.85 });
  if (p.family) [[600, 380], [1300, 340], [1450, 760], [500, 780]].forEach(([x, y], i) => { s += sperm(x, y, 0.45, { fill: '#3a4652', opacity: eo(t, 1 + i * 0.4, 2 + i * 0.4) }); s += rings(x + 120, y, t, 1.4 + i * 0.4, { color: C.warm, r1: 300, op: 0.35, n: 3 }); });
  if (p.kick) s += kicker(t, 0.1, p.kick, 120);
  return full(t, D, s + vig());
}};
G.depth = { render(t, D) {
  let s = `<linearGradient id="dpt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a7fb5"/><stop offset=".25" stop-color="#0c3b5e"/><stop offset=".6" stop-color="#03111d"/><stop offset="1" stop-color="#000"/></linearGradient><rect width="${W}" height="${H}" fill="url(#dpt)"/>`;
  const y0 = 110, yk = v => y0 + v / 2000 * 860;
  [[0, 'SURFACE'], [200, '200 m · sunlight fades'], [1000, '1,000 m · total darkness'], [2000, '2,000 m+']].forEach(([v, l], i) => {
    const k = eo(t, 0.4 + i * 0.7, 1.0 + i * 0.7);
    s += `<line x1="200" y1="${yk(v)}" x2="${200 + 1500 * k}" y2="${yk(v)}" stroke="${C.dim}" stroke-dasharray="10 10" opacity="${0.7 * k}"/>` + txt(1720, yk(v) - 14, l, { size: 28, weight: 700, fill: C.ink, anchor: 'end', opacity: k });
  });
  const d = eio(t, 1.0, D - 1.5), wy = lerp(yk(0) + 20, yk(1900), d);
  s += `<g transform="translate(700,${wy}) rotate(${70 - 40 * d})">` + sperm(0, 0, 0.45, { fill: SW }) + '</g>';
  s += diver(420, yk(40), 0.5, { fill: C.warm });
  s += txt(420, yk(40) + 46, 'recreational diver ~40 m', { size: 20, weight: 600, fill: C.warm });
  s += rise(t, 3.6, 1100, 860, 'dives can last close to an hour', { size: 30, weight: 700, fill: C.ice });
  return full(t, D, s);
}};
G.suckers = { render(t, D) {
  let s = kicker(t, 0.1, 'SCARS FROM THE DEEP', 130);
  s += bigHead(240, 300, 1.4) + '</g>';
  const pts = [[620, 420], [700, 470], [780, 440], [860, 500], [940, 460], [1020, 520], [700, 560], [820, 600], [1100, 480], [1180, 560], [1250, 470], [960, 640]];
  pts.forEach(([x, y], i) => { const k = eo(t, 0.8 + i * 0.25, 1.2 + i * 0.25); s += `<circle cx="${x}" cy="${y}" r="${(18 + (i % 3) * 7) * k}" fill="none" stroke="#e4e8ea" stroke-width="5" opacity="${0.85 * k}"/><circle cx="${x}" cy="${y}" r="${(6 + (i % 2) * 3) * k}" fill="#e4e8ea" opacity="${0.5 * k}"/>`; });
  s += rise(t, 3.6, W / 2, 1000, 'round marks left by squid suckers', { size: 36, weight: 700, fill: C.ink });
  return full(t, D, s);
}};
G.squid = { render(t, D) {
  let s = `<rect width="${W}" height="${H}" fill="#020509"/>`;
  const glow = eo(t, 0.3, 2.0);
  s += `<radialGradient id="sqg" cx="55%" cy="50%" r="40%"><stop offset="0" stop-color="#3a1c22" stop-opacity="${0.8 * glow}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><rect width="${W}" height="${H}" fill="url(#sqg)"/>`;
  const cx = 1150, cy = 520;
  s += `<g opacity="${0.85 * glow}"><path d="M${cx + 300},${cy} C${cx + 240},${cy - 70} ${cx + 60},${cy - 80} ${cx - 40},${cy - 40} L${cx - 40},${cy + 40} C${cx + 60},${cy + 80} ${cx + 240},${cy + 70} ${cx + 300},${cy} Z" fill="#7a3b3b"/>`;
  s += `<path d="M${cx + 300},${cy} L${cx + 380},${cy - 70} L${cx + 360},${cy} L${cx + 380},${cy + 70} Z" fill="#6a3030"/>`;
  for (let i = 0; i < 8; i++) { const yy = cy - 35 + i * 10, w = Math.sin(t * 1.2 + i) * 30; s += `<path d="M${cx - 40},${yy} C${cx - 200},${yy + w} ${cx - 380},${yy - w} ${cx - 520 - i * 10},${yy + w * 0.6}" fill="none" stroke="#7a3b3b" stroke-width="${10 - i * 0.6}" stroke-linecap="round"/>`; }
  for (let i = 0; i < 2; i++) { const yy = cy - 10 + i * 20, w = Math.sin(t + i * 2) * 60; s += `<path d="M${cx - 40},${yy} C${cx - 300},${yy + w} ${cx - 600},${yy - w} ${cx - 900},${yy + w}" fill="none" stroke="#7a3b3b" stroke-width="6" stroke-linecap="round"/>`; }
  s += `<circle cx="${cx - 20}" cy="${cy - 8}" r="16" fill="#e9eef2"/><circle cx="${cx - 20}" cy="${cy - 8}" r="8" fill="#000"/></g>`;
  s += rise(t, 1.6, 300, 900, 'GIANT SQUID · up to ~12 m', { size: 34, weight: 800, fill: C.ink, anchor: 'start' });
  s += rise(t, 2.2, 300, 950, 'illustration', { size: 22, weight: 500, fill: C.faint, anchor: 'start' });
  return full(t, D, s);
}};
G.rise = { render(t, D, p) {
  let s = `<linearGradient id="rsg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#01060c"/><stop offset=".7" stop-color="#0d3c5e"/><stop offset="1" stop-color="#7fc4ea"/></linearGradient><rect width="${W}" height="${H}" fill="url(#rsg)"/>`;
  for (let i = 0; i < 5; i++) s += `<polygon points="${600 + i * 180},0 ${660 + i * 180},0 ${760 + i * 200},${H} ${700 + i * 200},${H}" fill="#cfefff" opacity="${0.06 + 0.02 * Math.sin(t + i)}"/>`;
  const u = eio(t, 0, D);
  s += `<g transform="translate(${900},${lerp(1000, 520, u)}) rotate(-62)">` + sperm(0, 0, 0.75, { fill: '#1d2731' }) + '</g>';
  if (p.fins) for (let i = 0; i < 4; i++) s += `<path transform="translate(${400 + i * 330 + Math.sin(t * 0.5 + i) * 40},62) scale(1,-1)" d="M-18,0 C-14,-20 -6,-50 2,-80 C6,-50 12,-20 22,0 Z" fill="#0b0f14" opacity=".75"/>`;
  s += `<rect x="0" y="0" width="${W}" height="60" fill="#bfe6ff" opacity=".35"/>`;
  return full(t, D, s);
}};
G.blowhole = { render(t, D) {
  let s = kicker(t, 0.1, 'ONE BLOWHOLE · ON THE LEFT', 120);
  // head seen from above, pointing up
  s += `<g transform="translate(960,640)"><path d="M-170,380 C-190,200 -190,-100 -160,-260 C-120,-330 120,-330 160,-260 C190,-100 190,200 170,380 Z" fill="${SW}"/>`;
  s += `<ellipse cx="-110" cy="-280" rx="18" ry="10" fill="#0b0f14" transform="rotate(-20,-110,-280)"/>`;
  const k = eo(t, 1.2, 2.4);
  for (let i = 0; i < 18; i++) { const q = i / 18; s += `<circle cx="${-110 - 260 * q * k}" cy="${-280 - 300 * q * k}" r="${10 + 40 * q}" fill="#e9f3f8" opacity="${(0.5 - q * 0.4) * k}"/>`; }
  s += '</g>';
  s += `<line x1="960" y1="60" x2="960" y2="1060" stroke="${C.faint}" stroke-dasharray="8 10" opacity=".5"/>`;
  s += rise(t, 2.4, 420, 220, 'blow angled forward', { size: 30, weight: 700, fill: C.ice }) + rise(t, 2.8, 420, 262, 'and to the left', { size: 30, weight: 700, fill: C.ice });
  s += rise(t, 3.6, 1460, 560, 'unique among whales:', { size: 28, weight: 500, fill: C.dim }) + rise(t, 4.0, 1460, 604, 'recognisable from miles away', { size: 28, weight: 700, fill: C.ink });
  return full(t, D, s);
}};
G.vertical = { render(t, D, p) {
  let s = `<linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa3d6"/><stop offset=".45" stop-color="#0f4a75"/><stop offset="1" stop-color="#02121f"/></linearGradient><rect width="${W}" height="${H}" fill="url(#vg)"/>`;
  for (let i = 0; i < 6; i++) s += `<polygon points="${200 + i * 300},0 ${260 + i * 300},0 ${380 + i * 320},${H} ${300 + i * 320},${H}" fill="#e6f6ff" opacity="${0.05 + 0.02 * Math.sin(t * 0.6 + i)}"/>`;
  const sc = p.close ? 1.4 : 0.62, xs = p.close ? [960] : [420, 700, 980, 1260, 1540];
  xs.forEach((x, i) => {
    const up = i % 2 === 0, bob = Math.sin(t * 0.4 + i) * 6;
    s += `<g transform="translate(${x},${(p.close ? 620 : 560) + bob}) rotate(${up ? -90 : 90})">` + sperm(0, 0, sc, { fill: '#1f2a34' }) + '</g>';
  });
  s += `<rect width="${W}" height="70" fill="#cfefff" opacity=".25"/>`;
  if (p.boat) { const bx = lerp(-200, 820, eio(t, 0, D)); s += `<path d="M${bx - 120},40 L${bx + 120},40 L${bx + 90},80 L${bx - 90},80 Z" fill="#e8e8e8"/><rect x="${bx - 30}" y="10" width="60" height="30" fill="#d0d0d0"/>`; }
  if (p.label) s += rise(t, 1.0, W / 2, 1010, 'SLEEPING VERTICALLY · minutes at a time', { size: 32, weight: 800, fill: C.ink, ls: 4 });
  s += `<rect x="40" y="${H - 64}" width="250" height="40" rx="6" fill="#000" opacity=".45"/>` + txt(165, H - 36, 'illustration', { size: 20, weight: 600, fill: C.dim });
  return full(t, D, s);
}};
// ---------- Essex / Moby-Dick ----------
G.mobydick = { render(t, D) {
  let s = `<rect width="${W}" height="${H}" fill="#120d08"/>`;
  const k = eo(t, 0.2, 1.4);
  s += `<g opacity="${k}" transform="translate(${W / 2},${H / 2}) scale(${0.96 + 0.04 * eio(t, 0, D)}) translate(${-W / 2},${-H / 2})"><rect x="660" y="120" width="600" height="840" rx="10" fill="#e3d6b4"/><rect x="690" y="150" width="540" height="780" fill="none" stroke="#8c7a5b" stroke-width="3"/>`;
  s += txt(960, 360, 'MOBY-DICK', { size: 84, weight: 800, fill: '#3b3125', ls: 6 }) + txt(960, 430, 'OR, THE WHALE', { size: 32, weight: 600, fill: '#5a4a35', ls: 8 });
  s += `<line x1="820" y1="480" x2="1100" y2="480" stroke="#8c7a5b" stroke-width="2"/>` + txt(960, 560, 'HERMAN MELVILLE', { size: 34, weight: 700, fill: '#3b3125', ls: 6 }) + txt(960, 820, '1851', { size: 30, weight: 600, fill: '#5a4a35', ls: 6 });
  s += sperm(960, 690, 0.32, { fill: '#5a4a35' }) + '</g>';
  return `<g opacity="${envelope(t, D)}">${s}</g>`;
}};
// ---------- family / attack diagrams ----------
G.families = { render(t, D) {
  let s = kicker(t, 0.1, 'ONE FAMILY AGAINST ANOTHER', 110);
  s += `<line x1="${W / 2}" y1="220" x2="${W / 2}" y2="${220 + 760 * eo(t, 0.3, 1.2)}" stroke="${C.faint}" stroke-width="2"/>`;
  [[480, 420, 1.6], [330, 560, 1.1], [600, 640, 1.2], [420, 760, 0.8]].forEach(([x, y, sc], i) => s += orca(x, y, sc, { opacity: eo(t, 0.6 + i * 0.3, 1.2 + i * 0.3) }));
  [[1440, 440, 0.55], [1360, 600, 0.5], [1520, 700, 0.5], [1420, 820, 0.25]].forEach(([x, y, sc], i) => s += sperm(x, y, sc, { flip: true, fill: SW, opacity: eo(t, 1.6 + i * 0.3, 2.2 + i * 0.3) }));
  s += rise(t, 1.2, 480, 960, 'ORCAS', { size: 40, weight: 800, fill: C.ink, ls: 6 }) + rise(t, 2.4, 1440, 960, 'SPERM WHALES', { size: 40, weight: 800, fill: C.ice, ls: 6 });
  s += rise(t, 3.4, W / 2, 1040, 'both led by older females · both pass knowledge down', { size: 28, weight: 600, fill: C.dim });
  return full(t, D, s);
}};
G.pullback = { render(t, D) {
  let s = seaTop(t);
  const cx = 820, cy = 560;
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; s += spermTop(cx + Math.cos(a) * 200, cy + Math.sin(a) * 200, 1.1, { rot: a * 180 / Math.PI + 180, fill: SW }); }
  const out = Math.sin(Math.PI * seg(t, 0.5, D - 0.5));
  const wx = lerp(cx + 260, cx + 760, out), back = seg(t, D * 0.5, D);
  s += spermTop(wx, cy, 1.1, { rot: 180, fill: '#7d8c99' });
  [[-1, 1]].forEach(() => { s += spermTop(wx + 60, cy - 130, 1.0, { rot: 200, fill: SW, opacity: eo(t, D * 0.35, D * 0.45) }) + spermTop(wx + 60, cy + 130, 1.0, { rot: 160, fill: SW, opacity: eo(t, D * 0.35, D * 0.45) }); });
  for (let i = 0; i < 3; i++) { const a = t * 0.5 + i * 2.1; s += orcaTop(wx + 260 + Math.cos(a) * 160, cy + Math.sin(a) * 260, 0.9, { rot: a * 180 / Math.PI + 90 }); }
  if (back > 0) s += rise(t, D * 0.55, W / 2, 1010, 'others come out to bring it back', { size: 34, weight: 700, fill: C.ink });
  s += kicker(t, 0.1, 'PULLED AWAY · BROUGHT BACK', 110);
  return full(t, D, s);
}};
G.cloud = { render(t, D) {
  let s = deepBg(t, { top: '#1c5378' });
  [[700, 520], [960, 560], [1220, 520], [960, 440]].forEach(([x, y], i) => s += sperm(x, y, 0.42, { fill: SW, opacity: 1 - eio(t, 1.5 + i * 0.6, 4 + i * 0.6) * 0.9 }));
  for (let i = 0; i < 26; i++) { const k = eo(t, 0.5 + i * 0.12, 3.5 + i * 0.12), a = i * 2.39, r = 80 + (i % 7) * 50;
    s += `<circle cx="${960 + Math.cos(a) * r * (1 + k)}" cy="${520 + Math.sin(a) * r * 0.6 * (1 + k)}" r="${120 * k + 40}" fill="#6b4a32" opacity="${0.22 * k}" filter="url(#soft)"/>`; }
  for (let i = 0; i < 4; i++) s += orca(200 - eio(t, 3, D) * 300 + i * 30, 300 + i * 160, 0.9, { flip: true, opacity: 0.9 });
  s += `<rect x="40" y="${H - 64}" width="250" height="40" rx="6" fill="#000" opacity=".45"/>` + txt(165, H - 36, 'illustration', { size: 20, weight: 600, fill: C.dim });
  return full(t, D, s + vig());
}};
G.turnaway = { render(t, D) {
  let s = deepBg(t);
  s += sperm(1250, 560, 1.9, { flip: true, fill: '#1d2731' });
  const u = eio(t, 0.8, D);
  for (let i = 0; i < 4; i++) { const x = lerp(820 - i * 60, 120 - i * 120, u), y = 380 + i * 110; s += orca(x, y, 0.9, { flip: true, rot: -10 * u, opacity: 0.95 }); }
  return full(t, D, s + vig());
}};
G.abyss = { render(t, D, p) {
  let s = `<rect width="${W}" height="${H}" fill="#000"/>` + deepBg(t, { top: '#071b2a', cy: 50 });
  const k = eo(t, 1.0, 4.0);
  s += sperm(960 + t * 8, 560, 1.5, { fill: '#0d151c', opacity: 0.6 * k });
  s += rings(1300 + t * 8, 560, t, 1.5, { color: C.ice, r1: 700, op: 0.18, n: 3, period: 2.2 });
  if (p.q) ['?', '?', '?'].forEach((q, i) => s += txt(500 + i * 460, 380 + (i % 2) * 220, q, { size: 200, weight: 900, fill: C.ice, opacity: 0.35 * eo(t, 0.6 + i * 1.2, 1.6 + i * 1.2) }));
  return full(t, D, s + vig());
}};
G.babysit = { render(t, D) {
  let s = `<linearGradient id="bsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f97c9"/><stop offset=".35" stop-color="#0f4a75"/><stop offset="1" stop-color="#010a12"/></linearGradient><rect width="${W}" height="${H}" fill="url(#bsg)"/>`;
  s += sperm(820, 150, 0.36, { fill: '#2c3a46' }) + sperm(1080, 170, 0.62, { fill: '#26323d' });
  s += txt(820, 230, 'CALF', { size: 24, weight: 800, fill: C.warm, ls: 4 }) + txt(1080, 260, 'BABYSITTER', { size: 24, weight: 800, fill: C.ice, ls: 4 });
  const u = eio(t, 0.6, D);
  s += `<g transform="translate(${lerp(1000, 1150, u)},${lerp(320, 900, u)}) rotate(70)">` + sperm(0, 0, 0.6, { fill: '#1b252e' }) + '</g>';
  s += rise(t, 1.2, 1450, 820, 'MOTHER DIVES', { size: 28, weight: 800, fill: C.ink, ls: 4 });
  s += `<rect width="${W}" height="40" fill="#cfefff" opacity=".3"/>`;
  return full(t, D, s);
}};
// ---------- maps ----------
G.migrate = { render(t, D) {
  const m = MAPS.world, sc = 1600 / m.size[0], ox = 160, oy = 230;
  const P = (lon, lat) => [ox + (lon - m.bbox[0]) / (m.bbox[1] - m.bbox[0]) * 1600, oy + (m.bbox[3] - lat) / (m.bbox[3] - m.bbox[2]) * m.size[1] * sc];
  let s = `<g transform="translate(${ox},${oy}) scale(${sc})"><path d="${m.d}" fill="#1d3a52" stroke="#5d86a6" stroke-width="0.8" stroke-opacity="0.6"/></g>`;
  const [, y1] = P(0, 23), [, y2] = P(0, -23); s += `<rect x="${ox}" y="${y1}" width="1600" height="${y2 - y1}" fill="${C.warm}" opacity="${0.12 * eo(t, 0.3, 1.2)}"/>` + txt(ox + 20, y1 + 36, 'WARM WATERS · FEMALE FAMILIES', { size: 24, weight: 800, fill: C.warm, anchor: 'start', opacity: eo(t, 0.6, 1.4) });
  [[-150, 10, -160, 55], [-40, 15, -30, 62], [160, 5, 170, -55], [-20, -10, -30, -58], [80, -10, 90, -55], [140, 15, 160, 50]].forEach(([a, b, c, d], i) => {
    const k = eo(t, 1.2 + i * 0.4, 3.2 + i * 0.4), [x0, y0] = P(a, b), [x1, yy1] = P(c, d), x = lerp(x0, x1, k), y = lerp(y0, yy1, k);
    s += `<line x1="${x0}" y1="${y0}" x2="${x}" y2="${y}" stroke="${C.ice}" stroke-width="5" opacity="${k}"/><circle cx="${x}" cy="${y}" r="9" fill="${C.ice}" opacity="${k}"/>`; });
  s += kicker(t, 0.1, 'YOUNG MALES HEAD TOWARD THE POLES', 140);
  return full(t, D, s);
}};
G.bremer = { render(t, D) {
  const o = { sc: 1.1, x: 80, y: -30 };
  let inner = '';
  const [cx, cy] = rp('bremer', 119.6, -34.6, o);
  const k = eo(t, 1.2, 2.6);
  inner += `<ellipse cx="${cx}" cy="${cy + 40}" rx="${120 * k}" ry="${46 * k}" fill="#123b5c" stroke="${C.ice}" stroke-width="3" stroke-dasharray="10 8"/>`;
  inner += txt(cx, cy + 130, 'BREMER CANYON', { size: 32, weight: 800, fill: C.ice, ls: 6, opacity: eo(t, 2.0, 2.8) });
  const [bx, by] = rp('bremer', 119.38, -34.39, o);
  inner += pin(bx, by, t, 1.0, 'BREMER BAY', { dx: -28, anchor: 'end' });
  let s = mapFrame(t, D, 'bremer', o, inner);
  s += kicker(t, 0.1, 'WESTERN AUSTRALIA · MARCH 2024', 110);
  return full(t, D, s);
}};
G.carib = { render(t, D) {
  const o = { sc: 0.78, x: 340, y: -20 };
  let inner = '';
  const [dx, dy] = rp('carib', -61.37, 15.42, o);
  inner += pin(dx, dy, t, 1.0, 'DOMINICA', { dx: 28 });
  [[-62.3, 15.9, C.warm, 'CLAN EC1'], [-60.6, 14.8, C.ice, 'CLAN EC2']].forEach(([lo, la, c, n], i) => {
    const [x, y] = rp('carib', lo, la, o), k = eo(t, 2 + i * 0.8, 3 + i * 0.8);
    for (let j = 0; j < 7; j++) { const a = j * 0.9 + i, r = 30 + (j % 3) * 30; inner += `<circle cx="${x + Math.cos(a) * r}" cy="${y + Math.sin(a) * r}" r="${10 * k}" fill="${c}" opacity="${0.85 * k}"/>`; }
    inner += txt(x, y + (i ? 110 : -90), n, { size: 26, weight: 800, fill: c, ls: 4, opacity: k });
  });
  let s = mapFrame(t, D, 'carib', o, inner);
  s += kicker(t, 0.1, 'EASTERN CARIBBEAN · VOCAL CLANS', 110);
  return full(t, D, s);
}};
G.calif = { alpha: false, render(t, D) {
  const o = { sc: 0.62, x: 460, y: 40 };
  const [x, y] = rp('calif', -122.4, 36.2, o);
  let s = mapFrame(t, D, 'calif', o, pin(x - 120, y + 20, t, 1.0, '', { color: C.red }));
  s += kicker(t, 0.1, 'OCTOBER 1997 — CALIFORNIA', 110);
  s += rise(t, 1.6, x - 140, y + 100, '9 SPERM WHALES · 35 ORCAS', { size: 30, weight: 800, fill: C.ink, anchor: 'end' });
  return full(t, D, s);
}};
// ---------- codas ----------
G.codas = { render(t, D, p) {
  let s = kicker(t, 0.1, p.kick || 'CODAS: PATTERNS OF CLICKS', 130);
  const rows = [[0, 0.2, 0.4, 0.6, 0.8], [0, 0.15, 0.3, 0.75], [0, 0.4, 0.5, 0.6, 0.7, 0.8], [0, 0.1, 0.2, 0.3, 0.7, 0.9, 1.0]];
  const names = ['5R', '1+1+3', '1+5', '7i'];
  rows.forEach((r, i) => {
    const y = 330 + i * 160, a = 0.6 + i * 0.9;
    s += txt(340, y + 12, names[i], { size: 34, weight: 800, fill: C.dim, anchor: 'end', mono: true, opacity: eo(t, a, a + 0.4) });
    r.forEach((v, j) => { const k = eo(t, a + j * 0.12, a + j * 0.12 + 0.2); s += `<circle cx="${420 + v * 1200}" cy="${y}" r="${22 * k}" fill="${i % 2 ? C.ice : C.warm}"/>`; });
    if (t > a) { const ph = ((t - a) / 2.5) % 1; s += `<line x1="${420 + ph * 1300}" y1="${y - 40}" x2="${420 + ph * 1300}" y2="${y + 40}" stroke="${C.ink}" stroke-width="2" opacity=".35"/>`; }
  });
  s += rise(t, 4.5, W / 2, 1000, 'different families · different patterns', { size: 32, weight: 600, fill: C.dim });
  return full(t, D, s);
}};
// ---------- end card ----------
G.endcard = { render(t, D) {
  let s = txt(W / 2, 210, 'NATUREXPLORE', { size: 64, weight: 800, ls: 14, opacity: eo(t, 0.2, 1.2) });
  s += rise(t, 0.8, W / 2, 275, 'A new wildlife documentary every week', { size: 30, weight: 500, fill: C.dim });
  [[300, 'WATCH NEXT'], [1020, 'WATCH NEXT']].forEach(([x, l], i) => {
    const k = eo(t, 1.4 + i * 0.3, 2.2 + i * 0.3);
    s += `<g opacity="${k}"><rect x="${x}" y="380" width="600" height="338" rx="16" fill="#0e2942" fill-opacity="0.55" stroke="${C.ice}" stroke-opacity="0.5" stroke-width="2"/>${txt(x + 300, 560, l, { size: 28, weight: 700, ls: 8, fill: C.dim })}</g>`;
  });
  const k = eo(t, 2.6, 3.4);
  s += `<g opacity="${k}"><circle cx="${W / 2}" cy="880" r="88" fill="none" stroke="${C.ink}" stroke-width="3"/>${txt(W / 2, 892, 'SUBSCRIBE', { size: 24, weight: 800, ls: 4 })}</g>`;
  s += rise(t, 4.0, W / 2, 1030, 'Which animal should orcas never mess with? Tell us in the comments.', { size: 28, weight: 600, fill: C.ink });
  return bg(t) + `<g opacity="${envelope(t, D, 0.8, 1.2)}">${s}</g>`;
}};

/* ============================================================
   Anime scene renderer — everything is drawn live on a 2D canvas
   in a 1600×900 design space (extended to cover the screen).
   ============================================================ */
export const W = 1600, H = 900;
const TAU = Math.PI * 2;

export function rng(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const ease = (k) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);

/* ---------- primitives ---------- */
function sky(g, E, stops) {
  const gr = g.createLinearGradient(0, E.y0, 0, E.y1);
  stops.forEach(([o, c]) => gr.addColorStop(o, c));
  g.fillStyle = gr; g.fillRect(E.x0, E.y0, E.x1 - E.x0, E.y1 - E.y0);
}
function glow(g, x, y, r, color, a = 1) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalAlpha = 1;
}
function sparkle(g, x, y, r, color = '#fff', a = 1) {
  g.globalAlpha = a; g.fillStyle = color; g.beginPath();
  g.moveTo(x, y - r); g.quadraticCurveTo(x, y, x + r, y); g.quadraticCurveTo(x, y, x, y + r); g.quadraticCurveTo(x, y, x - r, y); g.quadraticCurveTo(x, y, x, y - r);
  g.fill(); g.globalAlpha = 1;
}

function makeStars(n, seed, area = [-500, -400, 2100, 1300]) {
  const r = rng(seed); return Array.from({ length: n }, () => ({ x: area[0] + r() * (area[2] - area[0]), y: area[1] + r() * (area[3] - area[1]), s: Math.pow(r(), 4) * 2.6 + .4, p: r() * TAU, f: .5 + r() * 2 }));
}
function drawStars(g, stars, t, a = 1) {
  g.fillStyle = '#fff';
  for (const s of stars) {
    const k = (.55 + .45 * Math.sin(t * s.f + s.p)) * a;
    if (s.s > 2.2) { sparkle(g, s.x, s.y, s.s * 3.2, '#fff', k); glow(g, s.x, s.y, s.s * 6, 'rgba(180,200,255,.5)', k); }
    else { g.globalAlpha = k; g.fillRect(s.x, s.y, s.s, s.s); }
  }
  g.globalAlpha = 1;
}
function milkyWay(g, t) {
  g.save(); g.translate(800, 300); g.rotate(-.35);
  for (let i = 0; i < 3; i++) { g.globalAlpha = .12; g.fillStyle = ['#7aa8ff', '#c79bff', '#ff9fd0'][i]; g.beginPath(); g.ellipse(i * 120 - 120, i * 20, 1100, 90 + i * 30, 0, 0, TAU); g.fill(); }
  g.restore(); g.globalAlpha = 1;
}
function shootingStars(g, t, seed = 1, rate = .35) {
  for (let i = 0; i < 3; i++) {
    const cyc = 4 + i * 1.7, ph = (t + i * 2.3 + seed) % cyc, k = ph / .9;
    if (k > 1) continue;
    const r = rng(Math.floor((t + i * 2.3 + seed) / cyc) * 31 + i);
    const x0 = r() * 1800 - 100, y0 = r() * 300 - 100, L = 380, dx = -L * .8, dy = L * .45;
    const x = x0 + dx * k, y = y0 + dy * k;
    const gr = g.createLinearGradient(x, y, x - dx * .5, y - dy * .5);
    gr.addColorStop(0, `rgba(255,255,255,${(1 - k) * .95})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.strokeStyle = gr; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - dx * .5, y - dy * .5); g.stroke();
    sparkle(g, x, y, 9, '#fff', 1 - k);
  }
}

/* cel-shaded anime cumulus */
function makeClouds(n, seed, { y0 = 80, y1 = 420, s0 = .7, s1 = 1.6 } = {}) {
  const r = rng(seed);
  return Array.from({ length: n }, () => {
    const np = 7 + (r() * 6 | 0);
    const puffs = Array.from({ length: np }, (_, i) => ({ x: (i / (np - 1) - .5) * 260 + (r() - .5) * 40, y: -Math.sin(i / (np - 1) * Math.PI) * (40 + r() * 50) + (r() - .5) * 20, r: 45 + r() * 45 }));
    return { x: r() * 2400 - 400, y: y0 + r() * (y1 - y0), s: s0 + r() * (s1 - s0), puffs, v: 4 + r() * 8 };
  });
}
function drawClouds(g, clouds, t, { lit = '#ffffff', shade = '#b9c8ec', rim = null, a = 1 } = {}) {
  g.globalAlpha = a;
  for (const c of clouds) {
    let x = ((c.x + t * c.v) % 2600 + 2600) % 2600 - 600;
    g.save(); g.translate(x, c.y); g.scale(c.s, c.s);
    g.beginPath(); for (const p of c.puffs) { g.moveTo(p.x + p.r, p.y); g.arc(p.x, p.y, p.r, 0, TAU); }
    g.rect(-200, -10, 400, 50);
    g.fillStyle = shade; g.fill();
    g.save(); g.clip();
    g.fillStyle = lit; g.beginPath(); for (const p of c.puffs) { g.moveTo(p.x - 14 + p.r * .92, p.y - 18); g.arc(p.x - 14, p.y - 18, p.r * .92, 0, TAU); } g.fill();
    if (rim) { g.fillStyle = rim; g.beginPath(); for (const p of c.puffs) { g.moveTo(p.x - 26 + p.r * .7, p.y - 30); g.arc(p.x - 26, p.y - 30, p.r * .7, 0, TAU); } g.fill(); }
    g.restore(); g.restore();
  }
  g.globalAlpha = 1;
}
function sun(g, x, y, r, core = '#fff7e0', halo = 'rgba(255,200,140,.55)', flare = true) {
  glow(g, x, y, r * 7, halo, .9); glow(g, x, y, r * 2.2, 'rgba(255,240,210,.9)');
  g.fillStyle = core; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  if (!flare) return;
  const cx = 800, cy = 450, dx = cx - x, dy = cy - y;
  [[.35, 26, 'rgba(255,190,220,.18)'], [.6, 14, 'rgba(160,220,255,.2)'], [.9, 46, 'rgba(255,230,160,.10)'], [1.3, 20, 'rgba(190,160,255,.16)'], [1.6, 70, 'rgba(255,170,200,.07)']].forEach(([k, rr, c]) => {
    g.fillStyle = c; g.beginPath();
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; g.lineTo(x + dx * k + Math.cos(a) * rr, y + dy * k + Math.sin(a) * rr); }
    g.fill();
  });
}
function rays(g, x, y, t, { n = 14, len = 1600, color = 'rgba(255,240,200,.14)', spread = TAU, rot = 0, w = .09 } = {}) {
  g.save(); g.translate(x, y); g.rotate(t * .05 + rot); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * spread - spread / 2, ww = w * (.6 + .4 * Math.sin(i * 7.1 + t * .7));
    const gr = g.createLinearGradient(0, 0, Math.cos(a) * len, Math.sin(a) * len);
    gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - ww) * len, Math.sin(a - ww) * len); g.lineTo(Math.cos(a + ww) * len, Math.sin(a + ww) * len); g.fill();
  }
  g.restore();
}
function speedLines(g, cx, cy, t, { color = '#fff', n = 90, inner = 330, a = .8 } = {}) {
  const r = rng(Math.floor(t * 14));
  g.save(); g.globalAlpha = a; g.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const ang = r() * TAU, w = .004 + r() * .012, r0 = inner + r() * 260, R = 1500;
    g.beginPath(); g.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    g.lineTo(cx + Math.cos(ang - w) * R, cy + Math.sin(ang - w) * R); g.lineTo(cx + Math.cos(ang + w) * R, cy + Math.sin(ang + w) * R); g.fill();
  }
  g.restore();
}

/* back-view girl silhouette, hair & skirt in the wind */
function girl(g, x, y, h, t, { color = '#151826', wind = 1, rim = null } = {}) {
  const s = h, sw = Math.sin(t * 1.6) * .02 * wind, sw2 = Math.sin(t * 1.9 + 1) * .03 * wind;
  g.save(); g.translate(x, y); g.scale(s, s);
  const path = () => {
    g.beginPath();
    // legs
    g.rect(-.045, -.3, .032, .3); g.rect(.013, -.3, .032, .3);
    // skirt
    g.moveTo(-.075, -.52); g.lineTo(.075, -.52); g.lineTo(.17 + sw2, -.28); g.quadraticCurveTo(0, -.25, -.16 + sw2, -.29); g.closePath();
    // torso
    g.moveTo(-.1, -.76); g.lineTo(.1, -.76); g.lineTo(.075, -.5); g.lineTo(-.075, -.5); g.closePath();
    // arms
    g.moveTo(-.1, -.75); g.lineTo(-.125, -.74); g.lineTo(-.15, -.5); g.lineTo(-.125, -.5); g.closePath();
    g.moveTo(.1, -.75); g.lineTo(.125, -.74); g.lineTo(.15, -.5); g.lineTo(.125, -.5); g.closePath();
    // neck + head
    g.rect(-.025, -.8, .05, .06);
    g.moveTo(.085, -.885); g.arc(0, -.885, .085, 0, TAU);
    // long hair
    g.moveTo(-.085, -.9); g.quadraticCurveTo(-.11, -.75, -.09 + sw * 3, -.6); g.quadraticCurveTo(0, -.58 + sw, .09 + sw * 3, -.6); g.quadraticCurveTo(.11, -.75, .085, -.9); g.closePath();
    // ponytail swaying in the wind
    g.moveTo(.06, -.93); g.quadraticCurveTo(.2 + sw * 4, -.9, .17 + sw * 6, -.66); g.quadraticCurveTo(.13 + sw * 3, -.8, .05, -.86); g.closePath();
  };
  if (rim) { g.shadowColor = rim; g.shadowBlur = 18; }
  path(); g.fillStyle = color; g.fill();
  g.restore();
}

function poles(g, t, { y = 640, color = '#1b1a2a', xs = [-80, 520, 1120, 1720] } = {}) {
  g.strokeStyle = color; g.fillStyle = color;
  xs.forEach((x, i) => {
    const h = 460 - i * 40;
    g.fillRect(x - 6, y - h, 12, h);
    g.fillRect(x - 60, y - h + 30, 120, 8); g.fillRect(x - 44, y - h + 70, 88, 7);
  });
  g.lineWidth = 2;
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], ha = 460 - i * 40, hb = 460 - (i + 1) * 40;
    [[-56, 30], [-20, 30], [20, 30], [56, 30], [-40, 70], [40, 70]].forEach(([o, d]) => {
      const ya = y - ha + d, yb = y - hb + d; g.beginPath(); g.moveTo(a + o, ya); g.quadraticCurveTo((a + b) / 2, (ya + yb) / 2 + 60, b + o, yb); g.stroke();
    });
  }
}
function hills(g, E, y, color, amp, freq, seed) {
  g.fillStyle = color; g.beginPath(); g.moveTo(E.x0, E.y1);
  for (let x = E.x0; x <= E.x1 + 20; x += 20) g.lineTo(x, y - Math.sin(x * freq + seed) * amp - Math.sin(x * freq * 2.7 + seed * 2) * amp * .35);
  g.lineTo(E.x1, E.y1); g.fill();
}
function makeCity(seed, base = 760) {
  const r = rng(seed), far = [], near = [];
  for (let x = -500; x < 2100; x += 40 + r() * 50) far.push({ x, w: 50 + r() * 70, h: 120 + r() * 260 });
  for (let x = -500; x < 2100; x += 70 + r() * 80) near.push({ x, w: 80 + r() * 110, h: 160 + r() * 360, win: Array.from({ length: 80 }, () => r()) });
  return { far, near, base };
}
function drawCity(g, c, E, t, { far = '#1c2236', near = '#0d1120', lit = '#ffd98a', litRate = .25 } = {}) {
  g.fillStyle = far; c.far.forEach(b => g.fillRect(b.x, c.base - b.h - 80, b.w, b.h + 80 + 400));
  c.near.forEach(b => {
    g.fillStyle = near; g.fillRect(b.x, c.base - b.h, b.w, b.h + 400);
    let k = 0;
    for (let yy = c.base - b.h + 20; yy < c.base - 20; yy += 26) for (let xx = b.x + 12; xx < b.x + b.w - 14; xx += 22) {
      const v = b.win[k++ % 80];
      if (v < litRate) { g.globalAlpha = .55 + .45 * Math.sin(t * .3 + v * 50); g.fillStyle = lit; g.fillRect(xx, yy, 10, 13); }
    }
    g.globalAlpha = 1;
  });
}
function makeRain(n, seed) { const r = rng(seed); return Array.from({ length: n }, () => ({ x: r() * 2600 - 500, y: r() * 1400 - 300, v: 900 + r() * 700, l: 20 + r() * 40 })); }
function drawRain(g, rain, t, a = .5) {
  g.strokeStyle = `rgba(190,210,255,${a})`; g.lineWidth = 1.3; g.beginPath();
  for (const d of rain) { const y = ((d.y + t * d.v) % 1500 + 1500) % 1500 - 300, x = d.x - (y + 300) * .18; g.moveTo(x, y); g.lineTo(x - d.l * .18, y + d.l); }
  g.stroke();
}
function makePetals(n, seed) { const r = rng(seed); return Array.from({ length: n }, () => ({ x: r() * 2400 - 400, y: r() * 1400 - 300, s: 6 + r() * 9, v: 40 + r() * 70, w: r() * TAU, f: .6 + r() * 1.4, c: r() })); }
function drawPetals(g, P, t, a = 1, colors = ['#ffc1dc', '#ffd9e8', '#ff9ec7']) {
  for (const p of P) {
    const y = ((p.y + t * p.v) % 1500 + 1500) % 1500 - 300, x = p.x + Math.sin(t * p.f + p.w) * 60 - t * 20 % 2400;
    const xx = ((x + 400) % 2400 + 2400) % 2400 - 400;
    g.save(); g.translate(xx, y); g.rotate(t * p.f + p.w); g.scale(1, Math.abs(Math.sin(t * p.f * 1.3 + p.w)) * .7 + .3);
    g.globalAlpha = a * .9; g.fillStyle = colors[(p.c * colors.length) | 0];
    g.beginPath(); g.moveTo(0, -p.s); g.quadraticCurveTo(p.s, 0, 0, p.s); g.quadraticCurveTo(-p.s, 0, 0, -p.s); g.fill(); g.restore();
  }
  g.globalAlpha = 1;
}
function makeBits(n, seed, area = [-300, -200, 1900, 1100]) { const r = rng(seed); return Array.from({ length: n }, () => ({ x: area[0] + r() * (area[2] - area[0]), y: area[1] + r() * (area[3] - area[1]), s: r(), p: r() * TAU, v: 10 + r() * 50 })); }
function drawSparkles(g, B, t, { color = '#fff', a = 1, size = 14, rise = 0 } = {}) {
  for (const b of B) {
    const k = Math.max(0, Math.sin(t * (1 + b.s * 2) + b.p)); if (k < .05) continue;
    const y = rise ? ((b.y - t * b.v * rise) % 1300 + 1300) % 1300 - 200 : b.y;
    sparkle(g, b.x, y, size * (.4 + b.s) * k, color, a * k);
  }
}
function drawBubbles(g, B, t, a = .6) {
  g.strokeStyle = `rgba(200,240,255,${a})`; g.lineWidth = 1.5;
  for (const b of B) {
    const y = ((b.y - t * b.v * 1.8) % 1300 + 1300) % 1300 - 200, x = b.x + Math.sin(t + b.p) * 12, r = 3 + b.s * 12;
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
    g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.arc(x - r * .35, y - r * .35, r * .22, 0, TAU); g.fill();
  }
}
function drawLanterns(g, B, t, a = 1) {
  g.globalCompositeOperation = 'lighter';
  for (const b of B) {
    const y = ((b.y - t * b.v * .8) % 1300 + 1300) % 1300 - 200, x = b.x + Math.sin(t * .5 + b.p) * 20, s = 4 + b.s * 10;
    glow(g, x, y, s * 6, 'rgba(255,170,90,.55)', a * .6);
    g.globalAlpha = a; g.fillStyle = '#ffe2a8'; g.beginPath(); g.ellipse(x, y, s * .7, s, 0, 0, TAU); g.fill();
  }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
}
function magicCircle(g, x, y, R, t, a = 1, color = '#ffd6ec') {
  g.save(); g.translate(x, y); g.globalAlpha = a; g.strokeStyle = color; g.fillStyle = color;
  g.shadowColor = '#ff7ab8'; g.shadowBlur = 24; g.lineWidth = 3;
  const ring = (r, w = 3) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); };
  ring(R); ring(R * .93, 1.5); ring(R * .62, 2.5); ring(R * .3, 2);
  g.save(); g.rotate(t * .25);
  for (let k = 0; k < 2; k++) { g.beginPath(); for (let i = 0; i < 3; i++) { const an = i / 3 * TAU + k * Math.PI / 3 - Math.PI / 2; g.lineTo(Math.cos(an) * R * .93, Math.sin(an) * R * .93); } g.closePath(); g.lineWidth = 2; g.stroke(); }
  g.restore();
  g.save(); g.rotate(-t * .4); g.font = `700 ${R * .07}px "Playfair Display",serif`; g.textAlign = 'center'; g.shadowBlur = 10;
  const txt = '✦ COSPLAY ✦ REUSE ✦ DREAM ✦ COZ COS ✦ TRANSFORM ', n = txt.length;
  for (let i = 0; i < n; i++) { g.save(); g.rotate(i / n * TAU); g.fillText(txt[i], 0, -R * .755); g.restore(); }
  g.restore();
  g.save(); g.rotate(t * .6);
  for (let i = 0; i < 8; i++) { g.save(); g.rotate(i / 8 * TAU); g.beginPath(); g.arc(0, -R * .46, R * .06, 0, TAU); g.lineWidth = 2; g.stroke(); g.restore(); }
  g.restore();
  g.restore();
}
function sea(g, E, y, t, { top = '#ffb3a1', bot = '#2b3f7a', sunX = 800 } = {}) {
  const gr = g.createLinearGradient(0, y, 0, E.y1); gr.addColorStop(0, top); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(E.x0, y, E.x1 - E.x0, E.y1 - y);
  g.fillStyle = 'rgba(255,240,200,.75)';
  for (let i = 0; i < 40; i++) {
    const yy = y + 6 + i * i * .35, w = (30 + i * 9) * (.6 + .4 * Math.sin(t * 2 + i * 1.7));
    g.globalAlpha = Math.max(0, .9 - i * .022); g.fillRect(sunX - w / 2 + Math.sin(t + i) * 8, yy, w, 2 + i * .08);
  }
  g.globalAlpha = 1;
}
function halftone(g, E, corner = 'br', color = 'rgba(255,255,255,.08)') {
  g.fillStyle = color;
  const cx = corner.includes('r') ? E.x1 : E.x0, cy = corner.includes('b') ? E.y1 : E.y0;
  for (let y = E.y0; y < E.y1; y += 16) for (let x = E.x0; x < E.x1; x += 16) {
    const d = Math.hypot(x - cx, y - cy), r = Math.max(0, 6 - d / 110);
    if (r > .3) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  }
}
function lightning(g, t, seed = 3) {
  const cyc = 3.2, ph = (t + seed) % cyc; if (ph > .18) return 0;
  const r = rng(Math.floor((t + seed) / cyc) * 7 + seed);
  let x = 200 + r() * 1200, y = -60; g.strokeStyle = '#f4e9ff'; g.lineWidth = 3; g.shadowColor = '#c9a2ff'; g.shadowBlur = 30;
  g.beginPath(); g.moveTo(x, y); while (y < 520) { x += (r() - .5) * 90; y += 30 + r() * 40; g.lineTo(x, y); } g.stroke(); g.shadowBlur = 0;
  return 1 - ph / .18;
}

/* ============================================================
   SCENES — factories return draw(g, t, st)
   st = { beat, bt (seconds since beat change), E (extent) }
   ============================================================ */
export const scenes = {
  night() { // opening & ending: starry sky
    const S = makeStars(420, 7), C = makeClouds(6, 4, { y0: 700, y1: 860, s0: 1.2, s1: 2 }), B = makeBits(40, 9);
    return (g, t, { E }) => {
      sky(g, E, [[0, '#050818'], [.55, '#1b1d4a'], [.85, '#5b3a78'], [1, '#c9668f']]);
      milkyWay(g, t); drawStars(g, S, t); shootingStars(g, t);
      drawClouds(g, C, t * .5, { lit: '#7d5a9e', shade: '#3a2c63', rim: '#ff9ccf', a: .95 });
      drawSparkles(g, B, t, { color: '#ffd6ec', a: .6, size: 10 });
    };
  },
  countryside() { // sunset field with power lines
    const C = makeClouds(7, 21, { y0: 60, y1: 330 });
    return (g, t, { E, bt }) => {
      sky(g, E, [[0, '#3b4fa8'], [.35, '#8e7cc8'], [.6, '#ff9fae'], [.78, '#ffc995'], [1, '#ffe2b0']]);
      sun(g, 1180, 560, 46, '#fffaf0', 'rgba(255,170,120,.6)');
      drawClouds(g, C, t, { lit: '#ffd2c2', shade: '#a68ac9', rim: '#fff1d8' });
      hills(g, E, 610, '#6b5a9a', 30, .004, 1); hills(g, E, 650, '#45407a', 18, .006, 4);
      g.fillStyle = '#2b2a52'; g.fillRect(E.x0, 668, E.x1 - E.x0, E.y1 - 668);
      g.strokeStyle = 'rgba(255,190,160,.25)'; g.lineWidth = 2;
      for (let i = 0; i < 14; i++) { const y = 680 + i * i * 1.6; g.beginPath(); g.moveTo(E.x0, y); g.lineTo(E.x1, y); g.stroke(); }
      poles(g, t, { y: 670, color: '#1d1a36' });
      girl(g, 520, 700, 300, t, { color: '#191630' });
      drawSparkles(g, makeBitsCache('cs', 20), t, { color: '#fff3dc', a: .5, size: 8 });
    };
  },
  cityRain() {
    const city = makeCity(5), R = makeRain(500, 3);
    return (g, t, { E, beat }) => {
      sky(g, E, [[0, '#0b0f1f'], [.6, '#1d2742'], [1, '#2c3656']]);
      glow(g, 300, 760, 700, 'rgba(120,150,255,.12)');
      drawCity(g, city, E, t, { litRate: beat >= 2 ? .08 : .22 });
      g.fillStyle = '#0a0d18'; g.fillRect(E.x0, 760, E.x1 - E.x0, E.y1 - 760);
      g.save(); g.globalAlpha = .18; g.translate(0, 1520); g.scale(1, -1); drawCity(g, city, E, t, { far: '#121626', near: '#0b0e19' }); g.restore();
      glow(g, 800, 640, 260, 'rgba(255,220,160,.22)');
      girl(g, 800, 700, 230, t, { color: '#05070e', wind: .2 });
      // umbrella
      g.fillStyle = '#05070e'; g.beginPath(); g.moveTo(800 - 80, 700 - 230 * .97); g.quadraticCurveTo(800, 700 - 230 * 1.34, 800 + 80, 700 - 230 * .97); g.closePath(); g.fill(); g.fillRect(798, 700 - 230 * 1.08, 4, 230 * .5);
      drawRain(g, R, t, .45);
      glow(g, 800, 600, 400, 'rgba(0,0,0,.35)');
    };
  },
  encounter() { // dark room → a screen lights up her world
    const B = makeBits(90, 12), S = makeStars(160, 3);
    return (g, t, { E, bt, beat }) => {
      const k = ease(bt / 2.2);
      sky(g, E, [[0, '#0a0a1c'], [1, '#160f2a']]);
      drawStars(g, S, t, .4 * k);
      rays(g, 800, 520, t, { n: 18, color: `rgba(255,170,220,${.22 * k})`, len: 1700 });
      rays(g, 800, 520, -t * .7, { n: 11, color: `rgba(160,210,255,${.16 * k})`, len: 1700, rot: .3 });
      glow(g, 800, 520, 520 * k + 40, 'rgba(255,190,230,.55)');
      // the screen
      g.save(); g.translate(800, 520); g.shadowColor = '#ff9ccf'; g.shadowBlur = 60 * k;
      g.fillStyle = `rgba(255,240,250,${.25 + .75 * k})`; g.fillRect(-130, -80, 260, 160); g.restore();
      girl(g, 800, 860, 300, t, { color: '#0c0a18', wind: .3 });
      drawSparkles(g, B, t, { color: '#ffe3f2', a: k, size: 16, rise: .6 });
    };
  },
  henshin() { // magical-girl transformation
    const B = makeBits(120, 33), P = makePetals(60, 8);
    return (g, t, { E, bt }) => {
      const k = ease(bt / 1.6);
      sky(g, E, [[0, '#1a0b33'], [.5, '#5a1f6e'], [1, '#ff7eb6']]);
      rays(g, 800, 470, t * 2, { n: 24, color: 'rgba(255,220,240,.18)', len: 1800 });
      speedLines(g, 800, 470, t, { color: 'rgba(255,255,255,.55)', n: 70, inner: 420 });
      g.save(); g.translate(800, 470); g.scale(1, .42 + .58 * k); magicCircle(g, 0, 0, 380 * k + 10, t, k); g.restore();
      glow(g, 800, 470, 420, 'rgba(255,200,235,.5)', k);
      drawPetals(g, P, t, .85);
      drawSparkles(g, B, t, { color: '#fff', size: 18 });
    };
  },
  midnight() { // the "underground" cosplayers, moonlit window
    const S = makeStars(260, 18), C = makeClouds(5, 77, { y0: 120, y1: 420, s0: 1, s1: 1.6 });
    return (g, t, { E }) => {
      sky(g, E, [[0, '#070a1e'], [.7, '#18234a'], [1, '#26305c']]);
      drawStars(g, S, t, .9);
      glow(g, 1200, 230, 420, 'rgba(190,210,255,.35)');
      g.fillStyle = '#fff8e6'; g.beginPath(); g.arc(1200, 230, 90, 0, TAU); g.fill();
      g.fillStyle = '#e8dfc9'; [[1170, 205, 14], [1225, 255, 10], [1240, 200, 7]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); });
      drawClouds(g, C, t * .6, { lit: '#5d6aa6', shade: '#2a315f', rim: '#a8b6f0', a: .9 });
      // window frame
      g.fillStyle = '#05060d'; const fx = E.x0, fw = E.x1 - E.x0;
      g.fillRect(fx, E.y0, fw, 40 - E.y0); g.fillRect(fx, 760, fw, E.y1 - 760); g.fillRect(780, 40, 26, 720);
      g.fillRect(fx, 390, fw, 18);
      // desk lamp glow
      glow(g, 300, 760, 360, 'rgba(255,200,120,.35)');
      girl(g, 330, 760, 280, t, { color: '#020308', wind: 0 });
    };
  },
  taipei() { // dusk Taipei skyline with 101, girl with a suitcase on an overpass
    const S = makeStars(120, 23, [-500, -400, 2100, 300]), C = makeClouds(6, 31, { y0: 80, y1: 300 }), city = makeCity(9, 640); city.near = city.near.filter(b => b.x < 1000 || b.x > 1330).map(b => ({ ...b, h: b.h * .55 }));
    return (g, t, { E }) => {
      sky(g, E, [[0, '#2b2a6b'], [.4, '#7a5aa8'], [.68, '#f08fa0'], [.85, '#ffc38f'], [1, '#ffd9a8']]);
      drawStars(g, S, t, .6);
      drawClouds(g, C, t * .6, { lit: '#ffc6c0', shade: '#8a6db8', rim: '#ffe9d0' });
      drawCity(g, city, E, t, { far: '#3a2f63', near: '#211c42', lit: '#ffd98a', litRate: .3 });
      // Taipei 101 silhouette
      g.fillStyle = '#1b1638'; const bx = 1180, by = 640;
      for (let k = 0; k < 8; k++) { const y = by - 120 - k * 46, w = 70 - k * 1.5; g.beginPath(); g.moveTo(bx - w / 2 + 8, y + 46); g.lineTo(bx - w / 2, y); g.lineTo(bx + w / 2, y); g.lineTo(bx + w / 2 - 8, y + 46); g.fill(); }
      g.fillRect(bx - 40, by - 120, 80, 120); g.fillRect(bx - 22, by - 520, 44, 40); g.fillRect(bx - 4, by - 600, 8, 90);
      glow(g, bx, by - 600, 30, 'rgba(255,120,160,.9)', .5 + .5 * Math.sin(t * 2));
      // overpass
      g.fillStyle = '#16122e'; g.fillRect(E.x0, 640, E.x1 - E.x0, 24); g.fillRect(E.x0, 664, E.x1 - E.x0, E.y1 - 664);
      g.strokeStyle = '#16122e'; g.lineWidth = 4; g.beginPath(); g.moveTo(E.x0, 600); g.lineTo(E.x1, 600); g.stroke();
      for (let x = -400; x < 2000; x += 60) { g.fillRect(x, 600, 4, 40); }
      // girl + suitcase
      girl(g, 560, 640, 260, t, { color: '#0e0b20', wind: .8 });
      g.fillStyle = '#0e0b20'; g.fillRect(590, 560, 60, 80); g.fillRect(612, 530, 6, 30); g.fillRect(612, 528, 30, 6); g.fillRect(636, 528, 6, 32);
      drawSparkles(g, makeBitsCache('tp', 20), t, { color: '#fff3dc', a: .5, size: 8 });
    };
  },
  victory() { // gold speed lines
    const B = makeBits(70, 5);
    return (g, t, { E }) => {
      sky(g, E, [[0, '#2a1450'], [.5, '#b0477f'], [1, '#ffc46b']]);
      rays(g, 1150, 450, t * 1.5, { n: 30, color: 'rgba(255,235,180,.22)', len: 1900 });
      speedLines(g, 1150, 450, t, { color: 'rgba(255,250,230,.6)', n: 110, inner: 300 });
      glow(g, 1150, 450, 380, 'rgba(255,230,170,.55)');
      halftone(g, E, 'bl', 'rgba(255,255,255,.07)');
      drawSparkles(g, B, t, { color: '#fff5d6', size: 16 });
    };
  },
  underwater() {
    const B = makeBits(70, 41), C = makeBits(30, 2);
    return (g, t, { E, beat }) => {
      const warm = beat >= 2 ? 1 : 0;
      sky(g, E, [[0, '#6fe0ff'], [.25, '#2b9cd8'], [.7, '#1a4a9c'], [1, '#121f5a']]);
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 9; i++) { const x = 200 + i * 160 + Math.sin(t * .4 + i) * 60; const gr = g.createLinearGradient(x, -100, x + 200, 900); gr.addColorStop(0, 'rgba(220,250,255,.22)'); gr.addColorStop(1, 'rgba(220,250,255,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 30, -100); g.lineTo(x + 30, -100); g.lineTo(x + 260, 900); g.lineTo(x + 120, 900); g.fill(); }
      g.globalCompositeOperation = 'source-over';
      g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 2;
      for (let j = 0; j < 4; j++) { g.beginPath(); for (let x = E.x0; x < E.x1; x += 30) g.lineTo(x, 30 + j * 22 + Math.sin(x * .02 + t * 1.5 + j) * 8); g.stroke(); }
      if (warm) glow(g, 800, 420, 520, 'rgba(255,170,210,.45)');
      drawBubbles(g, B, t, .55);
      drawSparkles(g, C, t, { color: '#fff', size: 10, a: .7 });
      // child & grown-up
      girl(g, beat >= 2 ? 740 : 520, 680, 170, t, { color: '#0b2150', wind: .6 });
      if (beat >= 1) girl(g, beat >= 2 ? 840 : 1080, 680, 300, t, { color: '#0b1a40', wind: .6 });
    };
  },
  dawnLanterns() {
    const L = makeBits(80, 66, [-200, 0, 1800, 1100]), C = makeClouds(6, 12, { y0: 120, y1: 380 });
    return (g, t, { E }) => {
      sky(g, E, [[0, '#2b2f6e'], [.45, '#8b6fb6'], [.75, '#f6a5a8'], [1, '#ffd7a6']]);
      drawClouds(g, C, t * .5, { lit: '#ffc9c2', shade: '#8f79bd', rim: '#fff0d8', a: .8 });
      hills(g, E, 760, '#3c3463', 22, .005, 2);
      drawLanterns(g, L, t);
    };
  },
  boss() {
    const C = makeClouds(8, 99, { y0: 40, y1: 300, s0: 1.2, s1: 2.2 });
    return (g, t, { E }) => {
      sky(g, E, [[0, '#12051c'], [.5, '#3e0f3a'], [1, '#7a1e3a']]);
      const f = lightning(g, t);
      drawClouds(g, C, t * 1.4, { lit: '#4d2050', shade: '#250b2c', rim: '#8a3a6a' });
      if (f) { g.fillStyle = `rgba(230,210,255,${f * .25})`; g.fillRect(E.x0, E.y0, E.x1 - E.x0, E.y1 - E.y0); }
      hills(g, E, 780, '#0e0410', 20, .008, 3);
      halftone(g, E, 'tr', 'rgba(255,120,160,.07)');
    };
  },
  shinkai() { // bright blue anime sky — the brand reveal
    const C = makeClouds(9, 3, { y0: 140, y1: 560, s0: .9, s1: 2.1 }), P = makePetals(70, 2), B = makeBits(30, 4);
    return (g, t, { E }) => {
      sky(g, E, [[0, '#1d5fd6'], [.45, '#4fa3ff'], [.8, '#a7dcff'], [1, '#e9f7ff']]);
      sun(g, 1320, 120, 40);
      drawClouds(g, C, t, { lit: '#ffffff', shade: '#a9c4ef', rim: '#ffffff' });
      drawPetals(g, P, t, .95);
      drawSparkles(g, B, t, { color: '#fff', size: 14, a: .8 });
    };
  },
  quest() { // map-ish: soft day sky with a road
    const C = makeClouds(7, 51, { y0: 60, y1: 300 }), B = makeBits(40, 8);
    return (g, t, { E }) => {
      sky(g, E, [[0, '#4a8ff0'], [.6, '#bfe3ff'], [1, '#fff4e3']]);
      drawClouds(g, C, t, { lit: '#fff', shade: '#c4d6f2' });
      hills(g, E, 700, '#9fd4a8', 26, .004, 2); hills(g, E, 760, '#6fbf8a', 18, .006, 5);
      g.fillStyle = '#58a877'; g.fillRect(E.x0, 800, E.x1 - E.x0, E.y1 - 800);
      drawSparkles(g, B, t, { color: '#fff', size: 12, a: .7 });
    };
  },
  gallery() {
    const P = makePetals(90, 17), B = makeBits(40, 3);
    return (g, t, { E }) => {
      sky(g, E, [[0, '#ffb6d5'], [.5, '#ffd9ea'], [1, '#c9e6ff']]);
      rays(g, 1400, -100, t, { n: 14, color: 'rgba(255,255,255,.35)', len: 1800, spread: Math.PI, rot: Math.PI / 2 });
      halftone(g, E, 'bl', 'rgba(255,120,180,.12)');
      drawPetals(g, P, t);
      drawSparkles(g, B, t, { color: '#fff', size: 14 });
    };
  },
  status() { // game "status window" night
    const S = makeStars(300, 44);
    return (g, t, { E }) => {
      sky(g, E, [[0, '#060a1f'], [.7, '#16204a'], [1, '#2b2f6b']]);
      drawStars(g, S, t, .8); shootingStars(g, t, 3);
      g.strokeStyle = 'rgba(120,170,255,.08)'; g.lineWidth = 1;
      for (let x = -400; x < 2000; x += 60) { g.beginPath(); g.moveTo(x, E.y0); g.lineTo(x, E.y1); g.stroke(); }
      for (let y = -300; y < 1200; y += 60) { g.beginPath(); g.moveTo(E.x0, y); g.lineTo(E.x1, y); g.stroke(); }
    };
  },
  cycle() { // fresh spring: reuse loop
    const C = makeClouds(6, 8, { y0: 80, y1: 330 }), P = makePetals(40, 5), L = makePetals(40, 6);
    return (g, t, { E }) => {
      sky(g, E, [[0, '#3fb6a8'], [.5, '#9fe3c9'], [1, '#f3ffe8']]);
      drawClouds(g, C, t, { lit: '#ffffff', shade: '#b4e2d6' });
      g.save(); g.translate(1240, 400); g.rotate(-t * .25);
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 6; g.setLineDash([2, 22]); g.lineCap = 'round';
      g.beginPath(); g.arc(0, 0, 250, 0, TAU); g.stroke(); g.setLineDash([]); g.restore();
      drawPetals(g, P, t, .8); drawPetals(g, L, t * .8, .8, ['#a8e6a1', '#79cf8a', '#d8f5b0']);
    };
  },
  party() { // character select stripes
    return (g, t, { E }) => {
      sky(g, E, [[0, '#1b1446'], [1, '#3a1f5e']]);
      g.save(); g.rotate(-.35);
      const cols = ['rgba(255,147,194,.16)', 'rgba(255,255,255,.04)', 'rgba(130,190,255,.14)', 'rgba(255,255,255,.04)'];
      for (let i = -20; i < 40; i++) { g.fillStyle = cols[(i % 4 + 4) % 4]; g.fillRect(-800 + i * 70 + (t * 40) % 280, -1200, 70, 3000); }
      g.restore();
      halftone(g, E, 'br', 'rgba(255,255,255,.08)');
    };
  },
  sunrise() { // next season — sunrise over the sea
    const C = makeClouds(7, 15, { y0: 80, y1: 360 }), B = makeBits(30, 1);
    return (g, t, { E }) => {
      sky(g, E, [[0, '#28307a'], [.4, '#9a74c4'], [.66, '#ffa3a3'], [.72, '#ffd2a0']]);
      sun(g, 800, 610, 70, '#fff9e8', 'rgba(255,180,120,.6)', false);
      drawClouds(g, C, t * .6, { lit: '#ffd0c4', shade: '#9a7fc4', rim: '#fff3dc' });
      sea(g, E, 640, t);
      drawSparkles(g, B, t, { color: '#fff8e0', size: 10, a: .6 });
    };
  },
  shop() {
    const B = makeBits(40, 7);
    return (g, t, { E }) => {
      sky(g, E, [[0, '#2a1a3e'], [1, '#4b2a4f']]);
      g.globalAlpha = .08; g.fillStyle = '#ffd59a';
      for (let y = -300; y < 1200; y += 40) for (let x = -400 + (y / 40 % 2) * 20; x < 2000; x += 40) { g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); }
      g.globalAlpha = 1; drawSparkles(g, B, t, { color: '#ffe9b8', size: 10, a: .6 });
    };
  },
};
const bitCache = {};
function makeBitsCache(k, n) { return bitCache[k] || (bitCache[k] = makeBits(n, k.length * 13)); }

/* ============================================================
   OVERLAYS — animated effects only, drawn on top of illustrated
   art (assets/art/<scene>.webp) when it exists.
   ============================================================ */
export const overlays = {
  night() { const B = makeBits(40, 9); return (g, t) => { shootingStars(g, t); drawSparkles(g, B, t, { color: '#ffe6f3', a: .7, size: 10 }); }; },
  countryside() { const B = makeBits(26, 5); return (g, t) => drawSparkles(g, B, t, { color: '#fff3dc', a: .5, size: 9 }); },
  cityRain() { const R = makeRain(520, 3); return (g, t) => drawRain(g, R, t, .5); },
  encounter() { const B = makeBits(80, 12); return (g, t) => drawSparkles(g, B, t, { color: '#ffe3f2', size: 15, rise: .6 }); },
  henshin() { const P = makePetals(60, 8), B = makeBits(90, 33); return (g, t) => { drawPetals(g, P, t, .85); drawSparkles(g, B, t, { color: '#fff', size: 16 }); }; },
  midnight() { const B = makeBits(30, 18, [-300, -200, 1900, 380]); return (g, t) => drawSparkles(g, B, t, { color: '#fff', a: .6, size: 7 }); },
  taipei() { const B = makeBits(24, 23); return (g, t) => drawSparkles(g, B, t, { color: '#fff3dc', a: .5, size: 8 }); },
  victory() { const B = makeBits(60, 5); return (g, t) => { speedLines(g, 1150, 450, t, { color: 'rgba(255,250,230,.35)', n: 60, inner: 420 }); drawSparkles(g, B, t, { color: '#fff5d6', size: 14 }); }; },
  underwater() { const B = makeBits(70, 41), C = makeBits(30, 2); return (g, t) => { drawBubbles(g, B, t, .55); drawSparkles(g, C, t, { color: '#fff', size: 9, a: .6 }); }; },
  dawnLanterns() { const L = makeBits(40, 66, [-200, 300, 1800, 1100]); return (g, t) => drawLanterns(g, L, t, .8); },
  boss() { return (g, t, { E }) => { const f = lightning(g, t); if (f) { g.fillStyle = `rgba(230,210,255,${f * .25})`; g.fillRect(E.x0, E.y0, E.x1 - E.x0, E.y1 - E.y0); } }; },
  shinkai() { const P = makePetals(70, 2), B = makeBits(30, 4); return (g, t) => { drawPetals(g, P, t, .95); drawSparkles(g, B, t, { color: '#fff', size: 13, a: .8 }); }; },
  quest() { const B = makeBits(30, 8); return (g, t) => drawSparkles(g, B, t, { color: '#fff', size: 11, a: .6 }); },
  gallery() { const P = makePetals(90, 17); return (g, t) => drawPetals(g, P, t); },
  status() { return (g, t) => shootingStars(g, t, 3); },
  cycle() { const P = makePetals(40, 5), L = makePetals(40, 6); return (g, t) => { drawPetals(g, P, t, .8); drawPetals(g, L, t * .8, .8, ['#a8e6a1', '#79cf8a', '#d8f5b0']); }; },
  party() { return () => { }; },
  sunrise() { const B = makeBits(30, 1); return (g, t) => drawSparkles(g, B, t, { color: '#fff8e0', size: 10, a: .6 }); },
  shop() { const B = makeBits(40, 7); return (g, t) => drawSparkles(g, B, t, { color: '#ffe9b8', size: 10, a: .6 }); },
};
/* draw an illustration to cover the visible extent, with a slow parallax drift */
export function drawArt(g, img, t, E) {
  const w = E.x1 - E.x0, h = E.y1 - E.y0;
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight) * 1.05;
  const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
  const dx = E.x0 + (w - dw) / 2 + Math.sin(t * .05) * w * .012, dy = E.y0 + (h - dh) / 2 + Math.cos(t * .043) * h * .01;
  g.drawImage(img, dx, dy, dw, dh);
}

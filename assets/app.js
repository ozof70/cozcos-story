import { scenes, W, H } from './scenes.js';
import { slides } from './slides.js';

/* ============================================================
   COz Cos — scroll-driven anime story.
   Every "beat" owns one screen-height of scroll. The scroll
   position p (in beats, fractional) drives everything:
   background cross-fades, slide fades, reveals and dialog.
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const BEAT_VH = 1.0; // screen heights of scroll per beat

/* beat map */
const beatList = []; const starts = [];
slides.forEach((s, i) => { starts.push(beatList.length); for (let b = 0; b < s.beats; b++) beatList.push({ i, b }); });
const TOTAL = beatList.length;

/* ============================================================
   CANVAS
   ============================================================ */
const cv = $('#scene'), g = cv.getContext('2d');
const off = document.createElement('canvas'), og = off.getContext('2d');
let dpr = 1, cover = 1, ox = 0, oy = 0, E = { x0: 0, y0: 0, x1: W, y1: H }, vh = innerHeight;
const sceneCache = {}, sceneState = {};
const getScene = (name) => sceneCache[name] || (sceneCache[name] = scenes[name]());

function layout() {
  const w = innerWidth, h = innerHeight; vh = h;
  dpr = Math.min(devicePixelRatio || 1, 1.5);
  cv.width = off.width = Math.round(w * dpr); cv.height = off.height = Math.round(h * dpr);
  cover = Math.max(w / W, h / H); ox = (w - W * cover) / 2; oy = (h - H * cover) / 2;
  E = { x0: -ox / cover, y0: -oy / cover, x1: (w - ox) / cover, y1: (h - oy) / cover };
  $('#frame').style.transform = `scale(${Math.min(w / W, h / H)}) translate(-50%,-50%)`;
  $('#track').style.height = `${(TOTAL - 1) * BEAT_VH * 100 + 100}vh`;
}
function paint(ctx, name, beat, t) {
  const st = sceneState[name] || (sceneState[name] = { beat, t0: t });
  if (st.beat !== beat) { st.beat = beat; st.t0 = t; }
  ctx.setTransform(dpr * cover, 0, 0, dpr * cover, dpr * ox, dpr * oy);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  getScene(name)(ctx, t, { beat, bt: t - st.t0, E });
}
function drawBackground(p, t) {
  const i0 = clamp(Math.floor(p), 0, TOTAL - 1), i1 = clamp(i0 + 1, 0, TOTAL - 1), f = p - i0;
  const A = beatList[i0], B = beatList[i1];
  const sa = slides[A.i].scene, sb = slides[B.i].scene;
  g.setTransform(1, 0, 0, 1, 0, 0);
  const k = sa !== sb ? smooth(.35, .95, f) : 0;
  if (k <= 0) { paint(g, sa, A.b, t); return; }
  if (k >= 1) { paint(g, sb, B.b, t); return; }
  paint(g, sa, A.b, t);
  og.setTransform(1, 0, 0, 1, 0, 0); og.clearRect(0, 0, off.width, off.height);
  paint(og, sb, B.b, t);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = k; g.drawImage(off, 0, 0); g.globalAlpha = 1;
}

/* ============================================================
   DOM
   ============================================================ */
const frame = $('#frame');
function splitChars(node) {
  let i = 0;
  const walk = (n) => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) {
      const frag = document.createDocumentFragment();
      [...c.textContent].forEach(ch => {
        if (/\s/.test(ch)) { frag.appendChild(document.createTextNode(ch)); return; }
        const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i++); s.textContent = ch; frag.appendChild(s);
      });
      c.replaceWith(frag);
    } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
  });
  walk(node);
}
const els = slides.map((s) => {
  const el = document.createElement('section');
  el.className = 'slide'; el.setAttribute('aria-label', s.title); el.innerHTML = s.html;
  frame.appendChild(el);
  el.querySelectorAll('.split').forEach(splitChars);
  el._beat = -1;
  return el;
});

function fmt(n, v) { const d = +(n.dataset.dec || 0); return (n.dataset.prefix || '') + (d ? v.toFixed(d) : Math.round(v).toLocaleString('en-US')) + (n.dataset.suffix || ''); }
function countUp(n, on, delay = 300) {
  if (!on) { if (n._done) { n._done = false; n.textContent = fmt(n, 0); } return; }
  if (n._done) return; n._done = true;
  const to = parseFloat(n.dataset.count), t0 = performance.now() + delay, dur = 1700;
  const tick = (t) => { const k = clamp((t - t0) / dur), e = 1 - Math.pow(1 - k, 4); n.textContent = fmt(n, to * e); if (k < 1 && n._done) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
document.querySelectorAll('[data-count]').forEach(n => { n.textContent = fmt(n, 0); });

/* set which beat a slide is showing (-1 = hidden/reset) */
function setSlideBeat(i, b, delay = 0) {
  const el = els[i];
  if (el._beat === b) return;
  const entering = el._beat === -1 && b >= 0;
  el._beat = b;
  el.style.setProperty('--d0', (entering ? delay : 0) + 'ms');
  el.querySelectorAll('[data-b]').forEach(n => n.classList.toggle('on', b >= 0 && +n.dataset.b <= b));
  el.querySelectorAll('[data-only]').forEach(n => n.classList.toggle('on', +n.dataset.only === b));
  el.querySelectorAll('[data-count]').forEach(n => { const host = n.closest('[data-b],[data-only]'); countUp(n, b >= 0 && (!host || host.classList.contains('on')), (entering ? delay : 0) + 300); });
  if (entering && slides[i].enter) slides[i].enter(el);
}

/* visual-novel dialog with typewriter */
const vn = $('#vn'), vnName = $('#vn .name'), vnText = $('#vn .text');
let typeTimer = null, fullText = '';
function say(line, delay = 0) {
  clearTimeout(typeTimer);
  if (!line) { vn.classList.remove('on'); return; }
  const narr = line.who === '旁白';
  vn.classList.add('on'); vn.classList.toggle('narr', narr);
  vnName.textContent = line.who; fullText = line.text; vnText.textContent = ''; vn.classList.remove('done');
  let i = 0;
  const step = () => {
    i++; vnText.textContent = fullText.slice(0, i);
    if (i < fullText.length) { const ch = fullText[i - 1]; typeTimer = setTimeout(step, '，。、？！…—'.includes(ch) ? 140 : 38); }
    else vn.classList.add('done');
  };
  typeTimer = setTimeout(step, delay + 250);
}

/* episode eyecatch */
const eye = $('#eyecatch');
function eyecatch(s) {
  eye.querySelector('.ec-no').textContent = s.ch; eye.querySelector('.ec-ti').textContent = s.ep;
  eye.classList.remove('run'); void eye.offsetWidth; eye.classList.add('run');
}

/* ============================================================
   SCROLL → STORY
   ============================================================ */
let p = 0, pSmooth = 0, active = -1, lastActive = -1;
const progress = $('#progress i');
const readP = () => clamp(scrollY / (vh * BEAT_VH), 0, TOTAL - 1);

function update(pp) {
  // slide visibility: cross-dissolve around slide boundaries, small parallax drift
  slides.forEach((s, i) => {
    const a = starts[i], e = a + s.beats;
    const o = i === 0 ? 1 - smooth(e - .5, e - .12, pp) : smooth(a - .55, a - .15, pp) * (1 - smooth(e - .5, e - .12, pp));
    const el = els[i];
    if (o <= .001) { if (el.style.visibility !== 'hidden') { el.style.visibility = 'hidden'; el.style.opacity = 0; } if (el._beat !== -1 && (pp < a - 1 || pp > e + .5)) setSlideBeat(i, -1); return; }
    el.style.visibility = 'visible'; el.style.opacity = o;
    const drift = (pp - (a + s.beats / 2 - .5)) * -18;
    el.style.transform = `translateY(${drift.toFixed(1)}px)`;
    const lb = clamp(Math.floor(pp + .45) - a, 0, s.beats - 1);
    setSlideBeat(i, lb, slides[i].ep && i !== activeSlide() ? 0 : 0);
  });

  // active beat → dialog, eyecatch, labels
  const ab = clamp(Math.floor(pp + .45), 0, TOTAL - 1);
  if (ab !== active) {
    const prevSlide = active >= 0 ? beatList[active].i : -1;
    active = ab;
    const { i, b } = beatList[ab], s = slides[i];
    let delay = 0;
    if (i !== prevSlide && s.ep && i > prevSlide && b === 0) { eyecatch(s); delay = 1300; els[i].style.setProperty('--d0', delay + 'ms'); }
    say(s.lines && s.lines[b], delay);
    $('#chapter').textContent = s.ch + (s.ep ? '　' + s.ep : '');
    $('#counter').textContent = `${i + 1} / ${slides.length}`;
    history.replaceState(null, '', `#${i + 1}` + (b ? `.${b + 1}` : ''));
    updateNotes();
  }
  progress.style.transform = `scaleX(${(pp / (TOTAL - 1)).toFixed(4)})`;
  $('#scrollhint').classList.toggle('gone', pp > .3);
}
const activeSlide = () => (active >= 0 ? beatList[active].i : 0);

let last = performance.now();
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  p = readP();
  pSmooth += (p - pSmooth) * (1 - Math.exp(-dt * 9));
  if (Math.abs(p - pSmooth) < .0005) pSmooth = p;
  update(pSmooth);
  drawBackground(pSmooth, now / 1000);
  requestAnimationFrame(loop);
}

/* jump helpers (keyboard / overview) */
const scrollToBeat = (k, smoothScroll = true) => scrollTo({ top: clamp(k, 0, TOTAL - 1) * vh * BEAT_VH, behavior: smoothScroll ? 'smooth' : 'auto' });
const nextBeat = () => scrollToBeat(Math.floor(readP() + .05) + 1);
const prevBeat = () => scrollToBeat(Math.ceil(readP() - .05) - 1);

/* before/after drag */
document.querySelectorAll('.ba').forEach(ba => {
  let drag = false;
  const set = (e) => { const r = ba.getBoundingClientRect(); ba.style.setProperty('--p', clamp((e.clientX - r.left) / r.width, .02, .98) * 100 + '%'); };
  ba.addEventListener('pointerdown', e => { drag = true; ba.classList.remove('anim'); ba.setPointerCapture(e.pointerId); set(e); });
  ba.addEventListener('pointermove', e => { if (drag) set(e); });
  ba.addEventListener('pointerup', () => { drag = false; });
});

/* ---------- panels ---------- */
let notesEl = null, overEl = null, helpEl = null, auto = null;
function panel(cls, html) { const d = document.createElement('div'); d.className = 'panel ' + cls; d.innerHTML = html; document.body.appendChild(d); return d; }
function updateNotes() {
  if (!notesEl || active < 0) return;
  const { i, b } = beatList[active], s = slides[i], n = Array.isArray(s.notes) ? (s.notes[b] || '') : s.notes;
  notesEl.innerHTML = `<p>${n}</p><div class="meta">${i + 1} / ${slides.length}<br>段落 ${b + 1} / ${s.beats}<br>${s.title}</div>`;
}
function toggleNotes() { if (notesEl) { notesEl.remove(); notesEl = null; document.body.classList.remove('has-notes'); } else { notesEl = panel('notes', ''); document.body.classList.add('has-notes'); updateNotes(); } }
function toggleOverview() {
  if (overEl) { overEl.remove(); overEl = null; return; }
  const ci = activeSlide();
  overEl = panel('over', slides.map((s, i) => `<button data-i="${i}" ${i === ci ? 'aria-current="true"' : ''}><span class="no">${String(i + 1).padStart(2, '0')}</span><span class="ch">${s.ch}</span><span class="ti">${s.title}</span></button>`).join(''));
  overEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { toggleOverview(); scrollToBeat(starts[+b.dataset.i], false); } });
  const c = overEl.querySelector('[aria-current]'); if (c) c.focus();
}
function toggleHelp() {
  if (helpEl) { helpEl.remove(); helpEl = null; return; }
  helpEl = panel('help', [['往下讀', '滑鼠滾輪 / 觸控板 / 手指往上滑'], ['下一段 / 上一段', '↓ ↑ 或 → ←'], ['全螢幕', 'F'], ['講者備忘稿', 'N'], ['所有場景', 'O'], ['自動播放', 'A'], ['黑幕', 'B'], ['開頭 / 結尾', 'Home / End']].map(([a, b]) => `<b>${a}</b><span>${b}</span>`).join(''));
  helpEl.addEventListener('click', e => e.stopPropagation());
}
let toastT;
function toast(msg) { let t = $('.toast'); if (!t) t = panel('toast', ''); t.textContent = msg; t.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => { t.style.opacity = 0; }, 1600); }
$('#helpBtn').addEventListener('click', e => { e.stopPropagation(); toggleHelp(); });
function toggleAuto() {
  if (auto) { cancelAnimationFrame(auto); auto = null; toast('已停止自動播放'); return; }
  let prevT = performance.now();
  const step = (t) => { const d = (t - prevT) / 1000; prevT = t; scrollBy(0, vh * BEAT_VH * d / 6); if (readP() >= TOTAL - 1) { auto = null; return; } auto = requestAnimationFrame(step); };
  auto = requestAnimationFrame(step); toast('自動播放中（再按 A 停止）');
}
addEventListener('wheel', () => { if (!started) start(); else if (auto) toggleAuto(); }, { passive: true });
addEventListener('touchmove', () => { if (!started) start(); }, { passive: true });

addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (!started) { if ([' ', 'Enter', 'ArrowDown', 'ArrowRight'].includes(k)) { e.preventDefault(); start(); } return; }
  if (overEl && k !== 'Escape' && k !== 'o' && k !== 'O') return;
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(k)) { e.preventDefault(); if (!e.repeat) nextBeat(); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k)) { e.preventDefault(); if (!e.repeat) prevBeat(); }
  else if (k === 'Home') { e.preventDefault(); scrollToBeat(0, false); }
  else if (k === 'End') { e.preventDefault(); scrollToBeat(TOTAL - 1, false); }
  else if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => { }); }
  else if (k === 'n' || k === 'N') toggleNotes();
  else if (k === 'o' || k === 'O') toggleOverview();
  else if (k === '?' || k === 'h' || k === 'H') toggleHelp();
  else if (k === 'b' || k === 'B' || k === '.') $('#black').classList.toggle('on');
  else if (k === 'a' || k === 'A') toggleAuto();
  else if (k === 'Escape') { if (overEl) toggleOverview(); if (helpEl) toggleHelp(); $('#black').classList.remove('on'); }
});
let idleT;
addEventListener('pointermove', () => { document.body.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => document.body.classList.add('idle'), 2500); });
addEventListener('resize', () => { const k = readP(); layout(); scrollToBeat(k, false); });

/* ============================================================
   BOOT
   ============================================================ */
let started = false;
const loader = $('#loader');
loader.addEventListener('click', () => start());
function start() {
  if (started || !loader.classList.contains('ready')) return;
  started = true; loader.classList.add('gone'); document.body.classList.add('started');
  const m = location.hash.match(/^#(\d+)(?:\.(\d+))?/);
  if (m) { const i = clamp(+m[1] - 1, 0, slides.length - 1); scrollToBeat(starts[i] + clamp((+m[2] || 1) - 1, 0, slides[i].beats - 1), false); pSmooth = readP(); }
}
(async function boot() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  layout();
  requestAnimationFrame(loop);
  const bar = $('#loader .bar i'); bar.style.width = '30%';
  try { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3500))]); } catch (e) { }
  bar.style.width = '70%';
  await Promise.all(['hero', 'before', 'after', 'logo', 'founder'].map(n => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = `assets/img/${n}.webp`; })));
  bar.style.width = '100%';
  loader.classList.add('ready');
  if (location.hash.length > 1) start();
})();

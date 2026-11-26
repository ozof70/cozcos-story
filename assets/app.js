import { scenes, overlays, drawArt, W, H } from './scenes.js';
import { createCompositor } from './compositor.js';
import Lenis from './vendor/lenis.mjs';

/* ============================================================
   COz Cos — scroll-driven anime story.
   Every "beat" owns one screen-height of scroll. The scroll
   position p (in beats, fractional) drives everything:
   background cross-fades, slide fades, reveals and dialog.
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);

/* ---------- language: ?lang=en|zh, else the last choice, else 中文 ---------- */
const INIT_HASH = location.hash;   // where to resume (e.g. after switching language)
const qLang = new URLSearchParams(location.search).get('lang');
const LANG = (qLang || localStorage.getItem('cozcos-lang') || 'zh') === 'en' ? 'en' : 'zh';
localStorage.setItem('cozcos-lang', LANG);
const { slides } = await import(LANG === 'en' ? './slides.en.js' : './slides.js');
const UI = {
  zh: { play: '播放', pause: '暫停', hint: '點一下或往下滑，開始故事', other: 'EN', part: '段落',
    help: [['下一段', '點一下畫面 / → / 空白鍵 / 簡報筆'], ['上一段', '點畫面左側 / ←'], ['自由瀏覽', '滑鼠滾輪 / 觸控板 / 手指滑動'], ['播放 / 暫停', '右下角按鈕 或 A'], ['語言', '右上角 中文 / EN'], ['全螢幕', 'F'], ['講者備忘稿', 'N'], ['所有場景', 'O'], ['黑幕', 'B'], ['開頭 / 結尾', 'Home / End']] },
  en: { play: 'Play', pause: 'Pause', hint: 'Click or scroll to begin', other: '中文', part: 'Part',
    help: [['Next', 'Click / → / Space / presenter remote'], ['Back', 'Click left edge / ←'], ['Browse freely', 'Mouse wheel / trackpad / swipe'], ['Play / pause', 'Bottom-right button or A'], ['Language', 'Top-right 中文 / EN'], ['Full screen', 'F'], ['Speaker notes', 'N'], ['All scenes', 'O'], ['Black screen', 'B'], ['Start / end', 'Home / End']] },
}[LANG];
document.documentElement.lang = LANG === 'en' ? 'en' : 'zh-Hant';
document.body.classList.add('lang-' + LANG);
if (LANG === 'en') document.title = 'COz Cos — Make Cosplay a dream anyone can start';
const goLang = (l) => { localStorage.setItem('cozcos-lang', l); location.href = location.pathname + '?lang=' + l + (location.hash || '#1'); };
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
const cv = $('#scene');
const comp = createCompositor(cv);                 // WebGL: gl-transitions + post FX
const g2 = comp ? null : cv.getContext('2d');      // fallback without WebGL
const cA = document.createElement('canvas'), gA = cA.getContext('2d');
const cB = document.createElement('canvas'), gB = cB.getContext('2d');
let dpr = 1, cover = 1, ox = 0, oy = 0, E = { x0: 0, y0: 0, x1: W, y1: H }, vh = innerHeight;
const sceneCache = {}, sceneState = {};
const ART = {};   // scene name -> loaded illustration (assets/art/<scene>.webp, listed in manifest.json)
const getScene = (name) => sceneCache[name] || (sceneCache[name] = (() => {
  const drawn = scenes[name](), fx = overlays[name] ? overlays[name]() : null;
  return (ctx, t, st) => {
    const img = ART[name];
    if (!img) return drawn(ctx, t, st);
    drawArt(ctx, img, t, st.E);
    if (fx) fx(ctx, t, st);
  };
})());
async function loadArt() {
  try {
    const list = await (await fetch('assets/art/manifest.json', { cache: 'no-cache' })).json();
    await Promise.all(list.map(f => new Promise(r => {
      const name = f.replace(/\.[a-z]+$/i, ''); if (!scenes[name]) return r();
      const im = new Image(); im.onload = () => { ART[name] = im; r(); }; im.onerror = r; im.src = 'assets/art/' + f;
    })));
  } catch (e) { /* no art yet: drawn scenes are used */ }
}

function layout() {
  const w = innerWidth, h = innerHeight; vh = h;
  dpr = Math.min(devicePixelRatio || 1, 1.25);
  cv.width = cA.width = cB.width = Math.round(w * dpr); cv.height = cA.height = cB.height = Math.round(h * dpr);
  cover = Math.max(w / W, h / H); ox = (w - W * cover) / 2; oy = (h - H * cover) / 2;
  E = { x0: -ox / cover, y0: -oy / cover, x1: (w - ox) / cover, y1: (h - oy) / cover };
  $('#frame').style.transform = `scale(${Math.min(w / W, h / H)}) translate(-50%,-50%)`;
  $('#track').style.height = `${(TOTAL - 1) * BEAT_VH * 100 + 100}vh`;
}
function paint(ctx, name, beat, t, z = 1) {
  const st = sceneState[name] || (sceneState[name] = { beat, t0: t });
  if (st.beat !== beat) { st.beat = beat; st.t0 = t; }
  const cx = ctx.canvas.width / 2, cy = ctx.canvas.height / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy);
  ctx.transform(dpr * cover, 0, 0, dpr * cover, dpr * ox, dpr * oy);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  getScene(name)(ctx, t, { beat, bt: t - st.t0, E });
}
/* slow camera push through each slide (Ken Burns tied to scroll) */
const push = (i, p) => 1 + .06 * clamp((p - starts[i] + .5) / (slides[i].beats + .5));

function drawBackground(p, t) {
  const i0 = clamp(Math.floor(p), 0, TOTAL - 1), i1 = clamp(i0 + 1, 0, TOTAL - 1), f = p - i0;
  const A = beatList[i0], B = beatList[i1];
  const sa = slides[A.i].scene, sb = slides[B.i].scene;
  const k = sa !== sb ? smooth(.06, .97, f) : 0;
  const one = (S, i, beat) => { paint(gA, S, beat, t, push(i, p)); };
  if (k <= 0 || k >= 1) {
    const [S, X] = k >= 1 ? [sb, B] : [sa, A];
    one(S, X.i, X.b);
    if (comp) comp.draw({ a: cA, time: t });
    else { g2.setTransform(1, 0, 0, 1, 0, 0); g2.drawImage(cA, 0, 0); }
    return;
  }
  paint(gA, sa, A.b, t, push(A.i, p));
  paint(gB, sb, B.b, t, push(B.i, p));
  const sB = slides[B.i];
  if (comp) comp.draw({ a: cA, b: cB, name: sB.tin || 'Fade', progress: k, params: sB.tinParams, time: t, ab: .014 * Math.sin(k * Math.PI) });
  else { g2.setTransform(1, 0, 0, 1, 0, 0); g2.globalAlpha = 1; g2.drawImage(cA, 0, 0); g2.globalAlpha = k; g2.drawImage(cB, 0, 0); g2.globalAlpha = 1; }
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
      // Latin words stay together (no mid-word line breaks); CJK characters animate one by one
      c.textContent.split(/(\s+)/).forEach(tok => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(tok)); return; }
        const latin = /[A-Za-z0-9]/.test(tok);
        const host = latin ? Object.assign(document.createElement('span'), { className: 'w' }) : frag;
        [...tok].forEach(ch => {
          const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i++); s.textContent = ch; host.appendChild(s);
        });
        if (latin) frag.appendChild(host);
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
  if (entering && window.gsap && window.ScrambleTextPlugin) el.querySelectorAll('.tag-line').forEach(n => {
    const txt = n._txt || (n._txt = n.textContent);
    window.gsap.fromTo(n, { scrambleText: { text: '' } }, { duration: 1.1, delay: (entering ? delay : 0) / 1000 + .15, scrambleText: { text: txt, chars: '✦★☆♡COZCOS', speed: .6, revealDelay: .25 } });
  });
  if (entering && slides[i].enter) slides[i].enter(el);
}

/* visual-novel dialog with typewriter */
const vn = $('#vn'), vnName = $('#vn .name'), vnText = $('#vn .text');
let typeTimer = null, fullText = '', typing = false;
function say(line, delay = 0) {
  clearTimeout(typeTimer); typing = false;
  if (!line) { vn.classList.remove('on'); return; }
  typing = true;
  const narr = line.who === '旁白' || line.who === 'Narrator';
  vn.classList.add('on'); vn.classList.toggle('narr', narr);
  vnName.textContent = line.who; fullText = line.text; vnText.textContent = ''; vn.classList.remove('done');
  let i = 0;
  const step = () => {
    i++; vnText.textContent = fullText.slice(0, i);
    if (i < fullText.length) { const ch = fullText[i - 1]; typeTimer = setTimeout(step, '，。、？！…—'.includes(ch) ? 140 : 38); }
    else { vn.classList.add('done'); typing = false; }
  };
  typeTimer = setTimeout(step, delay + 250);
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
    const oin = i === 0 ? 1 : smooth(a - .3, a + .02, pp), oout = 1 - smooth(e - .62, e - .3, pp);
    const o = Math.min(oin, oout), el = els[i];
    if (o <= .001) {
      if (el.style.visibility !== 'hidden') { el.style.visibility = 'hidden'; el.style.opacity = 0; }
      if (el._beat !== -1 && (pp < a - .3 || pp > e + .5)) setSlideBeat(i, -1);
      return;
    }
    el.style.visibility = 'visible'; el.style.opacity = o;
    const sc = oout < 1 ? 1 + (1 - oout) * .12 : 1 - (1 - oin) * .08;
    const blur = (1 - o) * 10, drift = (pp - (a + s.beats / 2 - .5)) * -16;
    el.style.transform = `translateY(${drift.toFixed(1)}px) scale(${sc.toFixed(4)})`;
    el.style.filter = blur > .3 ? `blur(${blur.toFixed(1)}px)` : '';
    const lb = clamp(Math.floor(pp + .35) - a, 0, s.beats - 1);
    if (pp < a && o < .3) setSlideBeat(i, -1); else setSlideBeat(i, lb);
  });

  // active beat → dialog, notes, url
  const ab = clamp(Math.floor(pp + .2), 0, TOTAL - 1);
  if (ab !== active) {
    const prevSlide = active >= 0 ? beatList[active].i : -1;
    active = ab;
    const { i, b } = beatList[ab], s = slides[i];
    say(s.lines && s.lines[b], 0);
    if (started) history.replaceState(null, '', location.pathname + location.search + `#${i + 1}` + (b ? `.${b + 1}` : ''));
    updateNotes();
  }
  progress.style.transform = `scaleX(${(pp / (TOTAL - 1)).toFixed(4)})`;
  $('#scrollhint').classList.toggle('gone', pp > .3);
}
const activeSlide = () => (active >= 0 ? beatList[active].i : 0);

const lenis = new Lenis({ lerp: .08, wheelMultiplier: .85, touchMultiplier: 1.4 });
let last = performance.now();
function loop(now) {
  lenis.raf(now);
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  p = readP();
  pSmooth += (p - pSmooth) * (1 - Math.exp(-dt * 18));
  if (Math.abs(p - pSmooth) < .0005) pSmooth = p;
  update(pSmooth);
  drawBackground(pSmooth, now / 1000);
  tickControl(now);
  requestAnimationFrame(loop);
}

/* jump helpers (keyboard / overview) */
const scrollToBeat = (k, smoothScroll = true) => lenis.scrollTo(clamp(k, 0, TOTAL - 1) * vh * BEAT_VH, smoothScroll ? { duration: 1.6 } : { immediate: true });
/* ---------- step controller: one click = one beat, never skipping an animation ---------- */
const easeIO = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
let lockUntil = 0, pending = 0, target = null;
const ready = () => performance.now() > lockUntil && !typing && target === null && Math.abs(readP() - pSmooth) < .01;
function step(dir) {
  const cur = Math.round(readP()), k = clamp(cur + dir, 0, TOTAL - 1);
  if (k === cur) return false;
  const A = beatList[cur], B = beatList[k];
  const cross = slides[A.i].scene !== slides[B.i].scene;
  const dur = cross ? 2.6 : 1.3;
  target = k;
  lenis.scrollTo(k * vh * BEAT_VH, { duration: dur, easing: easeIO, lock: true, onComplete: () => { target = null; } });
  lockUntil = performance.now() + dur * 1000 + 900;   // + text reveal time
  return true;
}
function request(dir) { if (ready()) step(dir); else pending = dir; }   // a too-fast click waits its turn
const nextBeat = () => request(1);
const prevBeat = () => request(-1);
let autoHold = 0;
function tickControl(now) {
  if (target !== null && performance.now() > lockUntil + 1500) target = null;   // safety
  if (pending && ready()) { const d = pending; pending = 0; step(d); }
  if (!auto) return;
  if (!ready()) { autoHold = 0; return; }
  if (!autoHold) { autoHold = now + (vn.classList.contains('on') ? 2600 : 3200); return; }
  if (now > autoHold) { autoHold = 0; if (!step(1)) setAuto(false); }
}

/* before/after drag */
document.querySelectorAll('.ba').forEach(ba => {
  let drag = false;
  const set = (e) => { const r = ba.getBoundingClientRect(); ba.style.setProperty('--p', clamp((e.clientX - r.left) / r.width, .02, .98) * 100 + '%'); };
  ba.addEventListener('pointerdown', e => { drag = true; ba.classList.remove('anim'); ba.setPointerCapture(e.pointerId); set(e); });
  ba.addEventListener('pointermove', e => { if (drag) set(e); });
  ba.addEventListener('pointerup', () => { drag = false; });
});

/* ---------- panels ---------- */
let notesEl = null, overEl = null, helpEl = null, auto = false;
function panel(cls, html) { const d = document.createElement('div'); d.className = 'panel ' + cls; d.innerHTML = html; document.body.appendChild(d); return d; }
function updateNotes() {
  if (!notesEl || active < 0) return;
  const { i, b } = beatList[active], s = slides[i], n = Array.isArray(s.notes) ? (s.notes[b] || '') : s.notes;
  notesEl.innerHTML = `<p>${n}</p><div class="meta">${i + 1} / ${slides.length}<br>${UI.part} ${b + 1} / ${s.beats}<br>${s.title}</div>`;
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
  helpEl = panel('help', UI.help.map(([a, b]) => `<b>${a}</b><span>${b}</span>`).join(''));
  helpEl.addEventListener('click', e => e.stopPropagation());
}
let toastT;
function toast(msg) { let t = $('.toast'); if (!t) t = panel('toast', ''); t.textContent = msg; t.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => { t.style.opacity = 0; }, 1600); }
$('#helpBtn').addEventListener('click', e => { e.stopPropagation(); toggleHelp(); });
const playBtn = $('#playBtn');
function setAuto(on) {
  auto = on; autoHold = 0;
  playBtn.classList.toggle('on', on); playBtn.innerHTML = on ? `<i>❚❚</i> ${UI.pause}` : `<i>▶</i> ${UI.play}`;
  if (on && !started) start();
}
const toggleAuto = () => setAuto(!auto);
playBtn.addEventListener('click', e => { e.stopPropagation(); toggleAuto(); });
addEventListener('wheel', () => { if (!started) start(); else if (auto) setAuto(false); }, { passive: true });
/* click / tap anywhere = next beat (left edge = back) */
addEventListener('click', (e) => {
  if (!started) return;
  if (e.target.closest('a,button,.panel,.live,#progress,#loader')) return;
  if (e.clientX < innerWidth * .18) prevBeat(); else nextBeat();
});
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
loader.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); if (b.dataset.lang === LANG) start(); else goLang(b.dataset.lang); }));
loader.querySelector(`[data-lang="${LANG}"]`).classList.add('cur');
playBtn.innerHTML = `<i>▶</i> ${UI.play}`;
$('#scrollhint span').textContent = UI.hint;
const langBtn = $('#langBtn'); langBtn.textContent = UI.other;
langBtn.addEventListener('click', (e) => { e.stopPropagation(); goLang(LANG === 'en' ? 'zh' : 'en'); });
function start() {
  if (started || !loader.classList.contains('ready')) return;
  started = true; loader.classList.add('gone'); document.body.classList.add('started');
  const m = INIT_HASH.match(/^#(\d+)(?:\.(\d+))?/);
  if (m) {
    const i = clamp(+m[1] - 1, 0, slides.length - 1), k = starts[i] + clamp((+m[2] || 1) - 1, 0, slides[i].beats - 1);
    // the page only becomes scrollable once body.started applies, so jump two frames later
    const jump = () => { if (lenis.resize) lenis.resize(); window.scrollTo(0, k * vh * BEAT_VH); lenis.scrollTo(k * vh * BEAT_VH, { immediate: true, force: true }); pSmooth = readP(); };
    requestAnimationFrame(() => requestAnimationFrame(jump));
  }
}
(async function boot() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  layout();
  requestAnimationFrame(loop);
  const bar = $('#loader .bar i'); bar.style.width = '30%';
  try { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3500))]); } catch (e) { }
  bar.style.width = '70%';
  await Promise.all(['hero', 'before', 'after', 'logo', 'founder'].map(n => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = `assets/img/${n}.webp`; })));
  await loadArt();
  if (comp) comp.warm([...new Set(slides.map(s => s.tin).filter(Boolean)), 'Fade']);
  bar.style.width = '100%';
  loader.classList.add('ready');
  if (INIT_HASH.length > 1) start();
})();

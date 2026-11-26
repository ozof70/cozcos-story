/* ============================================================
   COz Cos — English script (same scenes, beats and transitions
   as slides.js, based on the TSMC Youth Dream Plan proposal).
   ============================================================ */
const img = (n) => `assets/img/${n}.webp`;

export const BUDGET = [
  ['Talent training & certification', 180000, '22.5%', '#ff8fc0', 'Makeup & photo/wig trainees, trial-job pay, SOP handbook'],
  ['Green studio & equipment', 150000, '18.8%', '#5fe0a0', 'LED lights, modular sets, second-hand furniture, sanitising'],
  ['Costume & wig circulation', 120000, '15.0%', '#3bb37a', 'Second-hand sourcing, cleaning & repair, shared closet'],
  ['Digital operations', 90000, '11.2%', '#8fb4ff', 'Customer records, booking & inventory system, website'],
  ['Brand content & outreach', 90000, '11.2%', '#ffd27a', 'Short videos, customer stories, convention pop-ups'],
  ['Admin & marketing staff', 90000, '11.3%', '#c49bff', 'Part-time support, booking, scheduling, social media'],
  ['Operating reserve', 80000, '10.0%', '#a9b4c2', 'Buffer for training and off-season; unused funds go to the closet'],
];

const N = (who, text, mood) => ({ who, text, mood });
const NAR = 'Narrator', YH = 'Yi-Hsuan', CL = 'Customer';

export const slides = [
/* ───────────── OPENING ───────────── */
{
  ch: 'OPENING', title: 'A dream anyone can start', scene: 'night', beats: 2,
  html: `
  <div class="abs center" style="left:0;right:0;top:170px">
    <div class="tag-line" data-b="0">11th TSMC Youth Dream Plan　✦　TEAM COZY</div>
    <h1 class="anime-title en split" data-b="0" style="margin-top:34px">Make Cosplay a dream<br><span class="pk">anyone can start</span></h1>
    <p class="sub" data-b="1" style="margin-top:40px">Bring Your Character to Life.</p>
    <p class="shout sm en" data-b="1" style="margin-top:22px">Helping first-timers become<br>the <span class="pk">character they dream of</span>.</p>
  </div>`,
  lines: [null, N(NAR, 'This is a story about becoming — and about helping first-timers make their dream come true.')],
  notes: ['(Lights down. Wait for the shooting star.)', 'This is a story about becoming: how one girl became herself, and how a small team helps other people become the characters they dream of.'],
},

{
  ch: 'Chapter 1', title: 'Top of the class', scene: 'countryside', tin: 'CloudDive', beats: 2,
  html: '',
  lines: [N(NAR, 'Our heroine is our founder, Yi-Hsuan. She grew up in the countryside, always at the top of her class.', 'happy'), N(NAR, 'In junior high, she left home to study in the city.')],
  notes: ['Our story begins with a girl from rural Taiwan, always top of her class.', 'In junior high she left home to study in the city.'],
},
{
  ch: 'Chapter 1', title: 'The city in the rain', scene: 'cityRain', tin: 'RainPuddle', beats: 3,
  html: `
  <div class="bubble think abs en" data-only="1" style="left:880px;top:200px;width:460px">Am I…<br>worth anything at all?</div>`,
  lines: [
    N(NAR, 'In a high-pressure school, she fell behind. Her grades collapsed.', 'sad'),
    N(YH, '(Am I… worth anything at all?)', 'sad'),
    N(NAR, 'She started doubting herself and shut the world out. For a long time, it was hard to feel happy.', 'sad'),
  ],
  notes: ['In the pressure of the city, her grades fell apart.', 'She began to doubt her own worth.', 'She closed herself off, and it was hard to feel happy.'],
},

{
  ch: 'Chapter 2', title: 'The encounter', scene: 'encounter', tin: 'EyeBlink', beats: 3,
  html: '',
  lines: [
    N(NAR, 'Until one day, she discovered anime — and cosplay.', 'surprise'),
    N(YH, 'To become that character… for the first time, I asked strangers for help.'),
    N(NAR, 'Learning makeup, finding costumes, styling wigs, facing the camera. Every character she finished was one more step out of her comfort zone.'),
  ],
  notes: ['Then she found anime and cosplay.', 'To complete a character, she reached out to strangers for the first time.', 'Makeup, costumes, wigs, the camera — every finished character was a step out of her comfort zone.'],
},
{
  ch: 'Chapter 2', title: 'Transformation', scene: 'henshin', tin: 'GlitterDissolve', tinParams: { glint: [1, .8, .92] }, beats: 2,
  html: `
  <div class="hero-cut" data-b="0"><img src="${img('hero')}" alt="Cosplay character"></div>
  <div class="abs center" data-b="1" style="left:0;right:0;top:650px">
    <p class="shout en split">Grades are <span class="pk">not the only measure of me.</span></p>
  </div>`,
  lines: [null, null],
  notes: ['(Transformation moment.) Through cosplay, she found new sides of herself.', 'In her words: "Grades are not the only measure of me."'],
},

{
  ch: 'Chapter 3', title: 'The midnight underground', scene: 'midnight', tin: 'Nightfall', beats: 3,
  html: `
  <div class="bubble shout-b abs d1 en" data-b="1" style="left:900px;top:430px">Cosplay? That's not a real future.</div>
  <div class="bubble shout-b abs d3 en" data-b="1" style="left:1060px;top:560px">You're wasting your time.</div>
  <div class="bubble shout-b abs d5 en" data-b="1" style="left:840px;top:660px">So you've given up on school?</div>`,
  lines: [
    N(NAR, 'In high school, she decided cosplay was her calling. She saw many "underground" cosplayers whose families disapproved, doing makeup in secret at midnight.'),
    N(NAR, 'She heard plenty of mockery, too.', 'sad'),
    N(YH, "Then I'll prove it — I won't give up my passion, and I won't give up school."),
  ],
  notes: ['In high school she chose cosplay as her path, and met many cosplayers who could only do makeup in secret at night because their families objected.', 'She heard it all: not a real job, no future.', 'So she decided: keep the passion, and keep studying.'],
},
{
  ch: 'Chapter 3', title: 'Alone in Taipei', scene: 'taipei', tin: 'WhipPan', beats: 3,
  html: `
  <div class="abs" style="left:110px;top:120px;width:720px">
    <div class="tag-line" data-b="0">COLLEGE　✦　MOVING NORTH</div>
    <h2 class="anime-title sm en split" data-b="0" style="margin-top:22px">On her own,<br>to <span class="pk">Taipei</span>.</h2>
  </div>`,
  lines: [
    N(NAR, 'For college she moved to Taipei on her own, and got into National Chengchi University.'),
    N(NAR, "A new city where she knew no one. What stayed with her was the cosplay she'd never let go of."),
    N(YH, 'This time, I want to turn my passion into a real profession.'),
  ],
  notes: ['For university she moved north to Taipei alone and got into NCCU.', 'In an unfamiliar city, cosplay was what kept her company.', 'She decided to turn passion into a real profession.'],
},
{
  ch: 'Chapter 3', title: 'Passion becomes a profession', scene: 'victory', tin: 'SpeedLines', tinParams: { lineColor: [1, .95, .85, 1] }, beats: 2,
  html: `
  <div class="abs" style="left:110px;top:120px;width:780px">
    <div class="tag-line" data-b="0">ACHIEVEMENT UNLOCKED</div>
    <h2 class="anime-title sm en split" data-b="0" style="margin-top:22px">Passion can become<br>a <span class="pk">profession</span>.</h2>
    <div class="ach-list en">
      <div class="ach d1" data-b="1"><i>✦</i>Moved to Taipei alone; studying at National Chengchi University</div>
      <div class="ach d2" data-b="1"><i>✦</i>8+ years of cosplay experience</div>
      <div class="ach d3" data-b="1"><i>✦</i>Invited to the Taipei Dome to do cosplay makeup for a well-known Korean cheerleader</div>
    </div>
  </div>
  <div class="card-frame abs" data-b="0" style="left:1010px;top:190px;width:300px">
    <img src="${img('founder')}" alt="Founder Chen Yi-Hsuan">
    <div class="cf-name">Chen Yi-Hsuan<small>Founder · CEO · Makeup artist</small></div>
  </div>`,
  lines: [N(NAR, 'She broke the stereotype that cosplayers give up on school.', 'happy'), N(YH, "Young people's passion can become a profession, a business, and a way to be there for others.")],
  notes: ['She got into NCCU and broke the "cosplay means no studying" stereotype.', '8+ years of cosplay, invited to the Taipei Dome to do makeup for a Korean cheerleader. Passion can become a profession.'],
},

{
  ch: 'Chapter 4', title: 'The mermaid', scene: 'underwater', tin: 'WaterDrop', beats: 3,
  html: '',
  lines: [
    N(CL, 'When I was sad as a kid, I watched an anime where mermaids beat the villains by singing. They were the heroes who helped me grow up.'),
    N(NAR, 'Years later, now working an office job, she finally became that character — for the first time — through COz Cos.'),
    N(CL, "It wasn't just an experience… it felt like the grown-up me finally went back and hugged the little me.", 'happy'),
  ],
  notes: ['One customer told us that as a child she watched an anime where mermaids defeated villains by singing.', 'Years later, working an office job, she became that character for the first time with us.', 'She said it felt like her grown-up self finally hugged her younger self.'],
},
{
  ch: 'Chapter 4', title: 'Wishes left in imagination', scene: 'dawnLanterns', tin: 'SkyLanterns', beats: 2,
  html: `
  <div class="abs center" style="left:120px;right:120px;top:240px">
    <p class="shout sm en split" data-b="0">So many of us grew up with an anime,<br>a game, a character by our side.</p>
    <p class="shout en split" data-b="1" style="margin-top:50px">Yet <span class="pk">"someday I want to be them"</span><br>stays in our imagination.</p>
  </div>`,
  lines: [null, null],
  notes: ['Many people have been kept company by a character.', 'But not knowing how to prepare costume, makeup, wig and photos, they leave "someday I want to be them" in their imagination. Making those dreams real is why we started COz Cos.'],
},

{
  ch: 'Chapter 5', title: 'Three barriers', scene: 'boss', tin: 'LightningFlash', beats: 4,
  html: `
  <div class="abs center" style="left:0;right:0;top:90px"><p class="warn" data-b="0">⚠ WARNING ⚠　Between "I'd love to try" and "I actually did it"</p></div>
  <div class="bosses en">
    <div class="boss d1" data-b="1"><div class="bn">BOSS 1</div><h3>Information</h3><div class="hp"><i></i></div><p>Costumes, wigs, makeup artists and photographers are all scattered. Quality and sizing are hard to judge, and scams are a worry.</p></div>
    <div class="boss d1" data-b="2"><div class="bn">BOSS 2</div><h3>Skill</h3><div class="hp"><i></i></div><p>Makeup, wigs and posing for the camera take experience. Beginners rarely get it right the first time.</p></div>
    <div class="boss d1" data-b="3"><div class="bn">BOSS 3</div><h3>Confidence</h3><div class="hp"><i></i></div><p>Afraid it won't suit them, afraid of being looked at, afraid of paying and being disappointed.</p></div>
  </div>`,
  lines: [N(NAR, 'Anyone trying cosplay for the first time runs into three barriers.', 'surprise'), null, null, N(NAR, 'Doing it yourself: about 10 hours and NT$7,778 — and the result often falls short.')],
  notes: ['Between "I want to try" and "I did it" there are three barriers.', 'One, information: everything is scattered.', 'Two, skill: makeup, wigs and posing take experience.', 'Three, confidence: fear of not suiting it, of being seen, of wasting money. We measured it: doing it yourself takes about 10 hours and NT$7,778, with mixed results.'],
},

{
  ch: 'Chapter 6', title: 'COz Cos is born', scene: 'shinkai', tin: 'LensFlare', tinParams: { color: [1, .62, .82] }, beats: 3,
  html: `
  <div class="logo-badge" data-b="1"><img src="${img('logo')}" alt="COz Cos logo"></div>
  <div class="abs center" data-b="1" style="left:0;right:0;top:470px">
    <h1 class="brand split">COz Cos</h1>
    <p class="brand-sub en">At any age, the easiest way to become the character you dream of</p>
  </div>`,
  lines: [
    N(YH, "Then let's tear those three walls down ourselves."),
    N(NAR, 'And so, COz Cos was born!', 'happy'),
    N(NAR, "Who we most want to help: first-timers who've never touched cosplay. Makeup, photography, costume, wig and retouching in one place — all you say is who you want to become."),
  ],
  notes: ['So we decided to take down those three walls.', 'That is COz Cos.', 'In Yingge, New Taipei and Nantun, Taichung, we bring makeup artists, photographers, costumes, wigs and retouching into one service. Customers only need to say who they want to become.'],
},
{
  ch: 'Chapter 6', title: 'Five steps to a first time', scene: 'quest', tin: 'ComicPanels', beats: 2,
  html: `
  <div class="abs" style="left:110px;top:80px">
    <div class="tag-line dark" data-b="0">QUEST　✦　YOUR FIRST COSPLAY</div>
    <h2 class="anime-title sm dark-stroke en split" data-b="0" style="margin-top:18px">Tell us who you want to be. We'll handle the rest.</h2>
  </div>
  <div class="quest en">
    ${[['Character consult', 'Character · budget · sizing', 'Beats: Information'], ['Plan & contract', 'Price and scope agreed up front', 'Beats: Confidence'], ['Makeup & wig', 'Pro makeup and wig artists', 'Beats: Skill'], ['Guided shoot', 'Poses and expressions, step by step', 'Beats: Confidence'], ['Edit & delivery', 'Retouched photos, follow-up', 'CLEAR!']].map(([t, d, k], i) =>
      `<div class="qs d${i + 1}" data-b="0"><div class="qn">${i + 1}</div><h3>${t}</h3><p>${d}</p><span class="qk">${k}</span></div>`).join('')}
  </div>
  <div class="abs center" data-b="1" style="left:0;right:0;top:720px">
    <span class="price">from NT$3,999</span>
    <span class="price-note en">About 3 hours · roughly 60% of the starting price of similar all-in-one services</span>
  </div>`,
  lines: [null, null],
  notes: ['Five steps: consultation, plan and contract, makeup and wig, a guided shoot, edited delivery and follow-up. Each step takes down a barrier.', 'The full experience starts at NT$3,999, takes about 3 hours, and costs about 60% of comparable all-in-one services.'],
},
{
  ch: 'Chapter 6', title: 'A 3-hour transformation', scene: 'henshin', tin: 'BloomDissolve', tinParams: { tint: [1, .8, .92] }, beats: 1,
  html: `
  <div class="abs" style="left:110px;top:200px;width:660px">
    <div class="tag-line" data-b="0">BEFORE → AFTER</div>
    <div class="big3" data-b="0"><span data-count="3">0</span><small class="en">hours</small></div>
    <h2 class="anime-title sm en split" data-b="0">From first-timer<br>to <span class="pk">dream character</span>.</h2>
    <p class="hint" data-b="0">← Drag the line to compare →</p>
  </div>
  <div class="ba live abs" data-b="0" style="left:900px;top:77px">
    <img src="${img('after')}" alt="After"><img class="bf" src="${img('before')}" alt="Before">
    <div class="knob"></div><span class="lbl l">Before</span><span class="lbl r">After</span>
  </div>`,
  lines: [null],
  enter(el) { const ba = el.querySelector('.ba'); ba.classList.add('anim'); ba.style.setProperty('--p', '94%'); clearTimeout(ba._t); ba._t = setTimeout(() => ba.style.setProperty('--p', '50%'), 1100); },
  notes: ['The same customer, who had never cosplayed, became the character in about 3 hours. (Drag the line to compare live.)'],
},
{
  ch: 'Chapter 6', title: '100+ first-timers', scene: 'gallery', tin: 'Blossom', beats: 1,
  html: `
  <div class="abs" style="left:110px;top:70px">
    <h2 class="anime-title sm dark-stroke en split" data-b="0"><span class="pk">100+</span> first-timers became their first character.</h2>
  </div>
  <div class="gal" data-b="0"><div class="gal-in">
    ${[0, 1].map(r => `<div class="row ${r ? 'r2' : ''}">${[0, 1].map(() => [...Array(7)].map((_, i) => `<div class="pc"><img src="${img('g' + String(r * 7 + i + 1).padStart(2, '0'))}" alt="" loading="lazy"></div>`).join('')).join('')}</div>`).join('')}
  </div></div>`,
  lines: [N(NAR, '78% of our social reach comes from outside the cosplay scene. Customers range from 12 to 70 years old, and some travel up from southern Taiwan.')],
  notes: ['More than 100 customers so far, most of them first-timers, aged 12 to 70. 78% of our social reach is from outside the cosplay community.'],
},

{
  ch: 'Chapter 7', title: 'Progress report', scene: 'status', tin: 'Halftone', tinParams: { paper: [1, .96, .98, 1] }, beats: 2,
  html: (() => {
    const v = [25718, 45072, 66954, 22976, 109602, 133098], m = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
    const X = (i) => 60 + i * 118, Y = (val) => 330 - val / 140000 * 290;
    const d = v.map((val, i) => `${i ? 'L' : 'M'}${X(i)},${Y(val)}`).join(' ');
    return `
  <div class="win abs en" data-b="0" style="left:110px;top:130px;width:560px;height:560px">
    <div class="win-t">STATUS</div>
    <div class="stl">Revenue, Mar–Aug 2026</div>
    <div class="stv gold" data-count="403420" data-prefix="NT$">0</div>
    <div class="exp"><i></i><span>LV UP ×5　March → August monthly revenue</span></div>
    <div class="stgrid">
      <div><b data-count="100" data-suffix="+">0</b><span>customers</span></div>
      <div><b class="pk" data-count="15" data-suffix="%">0</b><span>repeat rate</span></div>
      <div><b class="gr">$0</b><span>ad spend</span></div>
      <div><b data-count="550">0</b><span>direct-message enquiries</span></div>
    </div>
  </div>
  <div class="win abs chart" data-b="0" style="left:720px;top:130px;width:770px;height:440px">
    <div class="win-t">MONTHLY REVENUE (NT$)</div>
    <svg viewBox="0 0 720 370" class="rev">
      <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#5fe0a0"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
      <linearGradient id="ag" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="rgba(255,210,122,.35)"/><stop offset="1" stop-color="rgba(255,210,122,0)"/></linearGradient></defs>
      <path class="area" d="${d} L${X(5)},330 L${X(0)},330 Z" fill="url(#ag)"/>
      <path class="line" d="${d}" fill="none" stroke="url(#lg)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      ${v.map((val, i) => `<g class="pt" style="--i:${i}"><circle cx="${X(i)}" cy="${Y(val)}" r="8"/><text x="${X(i)}" y="${Y(val) - 18}">${Math.round(val / 1000)}k</text><text class="m" x="${X(i)}" y="358">${m[i]}</text></g>`).join('')}
    </svg>
    <div class="dip">June: exams, convention off-season<br>+ founder's surgery recovery</div>
  </div>
  <div class="win abs en" data-b="1" style="left:720px;top:600px;width:770px;height:120px;display:flex;align-items:center;gap:28px;padding:0 34px">
    <div class="pp"><b>2 days/wk</b><span>part-time</span></div><div class="pp"><b>16/month</b><span>bookings</span></div><div class="pp"><b>82%</b><span>aged 18–34</span></div><div class="pp"><b>75%</b><span>women</span></div>
  </div>`;
  })(),
  lines: [N(NAR, "August's revenue was NT$133,098 — five times March."), N(NAR, 'And all of this was done part-time.', 'surprise')],
  notes: ['COz Cos is not an idea on paper. From March to August 2026 we earned NT$403,420, with NT$133k in August alone. The June dip was exams, the convention off-season and my surgery; July set a new record. 100+ customers, 15% repeat rate, zero ad spend.', 'And all of this on two days a week, part-time.'],
},

{
  ch: 'Chapter 8', title: 'The journey of a costume', scene: 'cycle', tin: 'WatercolorDissolve', beats: 3,
  html: `
  <div class="abs" style="left:110px;top:150px;width:660px">
    <div data-only="0" class="stack">
      <h2 class="anime-title sm dark-stroke en split">Our name hides<br>a <span class="gr2">molecule</span>.</h2>
      <div class="co2"><span>CO₂</span><em>→</em><span class="pk">COz</span></div>
      <p class="say en">"CO" echoes carbon dioxide, CO₂. The "z" looks like a 2,<br>and "COz" sounds like the "Cos" in cosplay.</p>
    </div>
    <div data-only="1" class="stack">
      <h2 class="anime-title sm dark-stroke en split">The dress and the circular arrows<br>in our logo mean <span class="gr2">Cosplay Reuse</span>.</h2>
      <p class="say en">Costumes and wigs are often worn once or twice, then left in a closet.</p>
    </div>
    <div data-only="2" class="stack">
      <h2 class="anime-title sm dark-stroke en split">One costume,<br>worn by <span class="gr2">many more people</span>.</h2>
      <div class="stgrid light">
        <div><b data-count="60" data-suffix="+">0</b><span>character sets in the studio, mostly second-hand</span></div>
        <div><b data-count="300">0</b><span>uses · 12-month circulation goal</span></div>
      </div>
      <p class="say en">Shared closet · LED lighting · modular sets · paperless contracts and delivery</p>
    </div>
  </div>
  <div class="logo-badge right" data-b="1"><img src="${img('logo')}" alt="COz Cos logo"></div>
  <div class="loop en" data-only="2">${['Sourced', 'Cleaned & repaired', 'Worn · rented', 'Returned & checked', 'Back on the rack'].map((t, i) => `<span style="--a:${i * 72 - 90}deg">${t}</span>`).join('')}</div>`,
  lines: [null, null, N(NAR, 'Our full experience runs mostly on second-hand costumes and wigs, cleaned and repaired, then used again and again.')],
  notes: ['Our name hides a molecule: CO for carbon dioxide, z like a 2, and it sounds like "Cos".', 'The dress and arrows in the logo stand for Cosplay Reuse.', 'We mostly use second-hand costumes and wigs, cleaned and repaired for reuse — over 60 character sets so far. Next: a shared closet and a greener studio.'],
},

{
  ch: 'Chapter 9', title: 'The party', scene: 'party', tin: 'CardDeal', beats: 2,
  html: `
  <div class="abs center" style="left:0;right:0;top:100px"><div class="tag-line" data-b="0">PARTY MEMBERS</div></div>
  <div class="party en">
    ${[['Chen Yi-Hsuan', 'CEO · Makeup', 'Lv.8', 'Makeup design · operations', [96, 80, 70], '#ff8fc0', img('founder'), 'C'], ['Chang Yu-Hsin', 'Photo · Wigs', 'Lv.5', 'Photo editing · wig styling', [92, 88, 60], '#8fb4ff', '', 'C'], ['Hsiao Chih-Hung', 'COO · CTO', 'Lv.2', 'Processes · systems · AI', [70, 95, 85], '#5fe0a0', '', 'H'], ['Li Hsin-Jui', 'Admin · Marketing', 'NEW', 'Support · booking · social', [80, 75, 90], '#ffd27a', '', 'L']].map(([n, r, lv, sk, st, c, ph, ini], i) => `
      <div class="pm d${i + 1}" data-b="0" style="--c:${c}">
        <div class="pm-av">${ph ? `<img src="${ph}" alt="">` : `<span>${ini}</span>`}</div>
        <div class="pm-lv">${lv}</div><h3>${n}</h3><div class="pm-r">${r}</div><p>${sk}</p>
        <div class="bars">${['Craft', 'Speed', 'Care'].map((k, j) => `<div><span>${k}</span><i style="--w:${st[j]}%"></i></div>`).join('')}</div>
      </div>`).join('')}
  </div>
  <div class="abs center" data-b="1" style="left:0;right:0;top:770px"><span class="advisor">Advisor　Hsu Sheng-Kai · KSB Startup Academy · CEO, Innobond Co., Ltd.</span></div>`,
  lines: [null, N(YH, "We want to build a team that doesn't depend on me alone — one that can last.")],
  notes: ['Our party: I lead makeup and operations; Yu-Hsin handles photography, editing and wigs; Chih-Hung is COO and CTO for processes and systems; Hsin-Jui runs customer support and social media.', 'We want a team that does not depend on the founder alone, and can last.'],
},

{
  ch: 'Next season', title: 'Next season', scene: 'sunrise', tin: 'BookFlip', beats: 2,
  html: `
  <div class="abs center" style="left:0;right:0;top:70px">
    <div class="tag-line" data-b="0">NEXT SEASON　✦　12-MONTH DREAM PLAN</div>
    <h2 class="anime-title sm en split" data-b="0" style="margin-top:16px">Strong roots first. <span class="pk">Then we grow.</span></h2>
  </div>
  <div class="season en">
    ${[['Months 1–3', 'Standards & records', 'SOP v1; customer and inventory systems live'], ['Months 4–6', 'Team & product tests', 'First trainees on real jobs; shared-closet pilot'], ['Months 7–12', 'Grow team & reach', '4–6 independent artists; 40%+ of jobs delivered without the CEO'], ['Months 13–24', 'Self-funded growth', 'Expand only when delivery, demand, staffing and cash are all ready']].map(([w, t, d], i) =>
      `<div class="ss d${i + 1}" data-b="0"><div class="sw">${w}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}
  </div>
  <div class="goals en" data-b="1">
    <div><b>100+ → <em>350+</em></b><span>dreams fulfilled · 60%+ first-timers</span></div>
    <div><b>15% → <em>20%</em></b><span>repeat & upsell rate</span></div>
    <div><b><em>300</em> uses</b><span>of second-hand costumes & wigs</span></div>
    <div><b><em>40+</em></b><span>short videos & customer stories</span></div>
  </div>`,
  lines: [null, null],
  notes: ['Next season is not about rushing to expand. It is about strong roots: SOPs and systems, training people, piloting the shared closet, then growing the team. Year two is self-funded, and we only expand when all four conditions are met.', 'After 12 months: 350+ customers, 20% repeat rate, 300 uses of second-hand gear, 40+ customer stories.'],
},
{
  ch: 'Next season', title: 'Equipment: NT$800,000', scene: 'shop', tin: 'SplitFlap', beats: 2,
  html: `
  <div class="abs" style="left:110px;top:90px">
    <div class="tag-line" data-b="0">EQUIPMENT　✦　DREAM FUND</div>
    <h2 class="anime-title sm en split" data-b="0" style="margin-top:16px"><span class="gd">NT$800,000</span> to help the team go further.</h2>
  </div>
  <div class="win abs equip en" data-b="0" style="left:110px;top:290px;width:1380px">
    ${BUDGET.map(([t, a, p, c, d], i) => `<div class="eq d${i % 6 + 1}" style="--c:${c};--w:${parseFloat(p) / 22.5 * 100}%"><div class="eq-n">${t}<small>${d}</small></div><div class="eq-bar"><i></i></div><div class="eq-a">${a.toLocaleString()}<small>${p}</small></div></div>`).join('')}
  </div>
  <div class="abs center" data-b="1" style="left:0;right:0;top:810px;display:flex;gap:14px;justify-content:center">
    <span class="chip">Team building 45%</span><span class="chip">Sustainability 33.8%</span><span class="chip">Overseas spend: 0</span><span class="chip hot">No founder salary</span><span class="chip">Daily operations self-funded</span>
  </div>`,
  lines: [null, null],
  notes: ['We are applying for NT$800,000 over 12 months: training 180k, green studio 150k, costume circulation 120k, and 90k each for digital systems, brand content and admin staff, plus an 80k reserve.', '45% builds the team, 33.8% goes to sustainability, nothing is spent overseas, the founder takes no salary, and daily operations are paid for by revenue.'],
},

{
  ch: 'ENDING', title: 'I can do it too', scene: 'night', tin: 'FilmBurn', beats: 3,
  html: `
  <div class="abs center" data-only="0" style="left:100px;right:100px;top:250px">
    <p class="say light en" style="font-size:30px">COz Cos is about more than one makeover and one photo shoot.<br>It's about turning something that felt out of reach into —</p>
    <h1 class="anime-title en split" style="margin-top:40px">"Wow, <span class="pk">I can do it too</span>."</h1>
  </div>
  <div data-only="1">
    <div class="abs" style="left:110px;top:140px;width:780px">
      <div class="tag-line">JOIN THE PARTY</div>
      <h2 class="anime-title sm en" style="margin-top:20px">Help more <span class="pk">first-timers</span><br>live their dream.</h2>
      <div class="asks en">
        <div><b>Talent</b><span>Makeup and photography partners</span></div>
        <div><b>Exposure</b><span>Help more first-timers find us — come try it</span></div>
        <div><b>Partners</b><span>Conventions · suppliers · corporate events</span></div>
      </div>
    </div>
    <div class="abs center" style="left:1080px;top:220px"><img src="${img('qr')}" alt="Instagram QR code" class="qr"><p class="say light" style="margin-top:26px;font-size:20px">IG @cozcos_cosplay</p></div>
  </div>
  <div data-only="2">
    <div class="credits"><div class="roll">
      <p class="cr-h">COz Cos</p>
      <p><span>Story · CEO · Makeup</span>Chen Yi-Hsuan</p><p><span>Photography · Wigs</span>Chang Yu-Hsin</p><p><span>COO · CTO</span>Hsiao Chih-Hung</p><p><span>Admin · Marketing</span>Li Hsin-Jui</p><p><span>Advisor</span>Hsu Sheng-Kai</p>
      <p><span>Starring</span>100+ first-timers who lived their dream</p><p><span>Studios</span>Yingge, New Taipei · Nantun, Taichung</p>
      <p class="cr-h sm">Thank you</p>
    </div></div>
    <div class="abs center" style="left:0;right:0;top:700px">
      <img src="${img('logo-white')}" alt="" style="height:90px;opacity:.95">
      <p class="say light" style="margin-top:10px;letter-spacing:.15em"><a class="live" href="https://cozcos.com" target="_blank" rel="noopener">cozcos.com</a>　・　IG @cozcos_cosplay</p>
      <p class="tbc">The next first-timer to live their dream could be you.</p>
    </div>
  </div>`,
  lines: [null, N(YH, 'Cosplay once helped me find myself. Now we want to pass that chance on to many more people — steadily, and for the long run.'), null],
  notes: ['What COz Cos wants is to turn the out-of-reach into "I can do it too."', 'We are looking for talent, exposure and partners. Cosplay helped me find myself; now we want to pass that on.', 'Thank you.'],
},

{
  ch: 'Appendix', title: 'Shop: price list', scene: 'shop', tin: 'Fade', beats: 1,
  html: `
  <div class="abs" style="left:110px;top:80px"><div class="tag-line" data-b="0">SHOP　✦　APPENDIX Q&amp;A</div><h2 class="anime-title sm en" data-b="0" style="margin-top:16px">Price list</h2></div>
  <div class="win abs prices en" data-b="0" style="left:110px;top:250px;width:1000px">
    <h4>FULL EXPERIENCE (makeup, wig, costume + photos + retouching)</h4>
    <div class="pr">Student<b>3,999</b></div><div class="pr">Basic<b>4,299</b></div><div class="pr">Plus<b>5,499</b></div><div class="pr">Deluxe<b>6,699</b></div><div class="pr">Outdoor shoot<b>7,799</b></div><div class="pr"></div>
    <h4>SINGLE SERVICES & LESSONS (NT$)</h4>
    <div class="pr">Makeup<b>1,400</b></div><div class="pr">Convention makeup<b>1,200</b></div><div class="pr">Studio + 1 hr photos<b>1,800</b></div><div class="pr">1-on-1 lesson<b>1,200 / hr</b></div><div class="pr">Online lesson<b>900 / hr</b></div><div class="pr">Costumes & wigs<b>rent · buy</b></div>
  </div>
  <div class="card-frame abs" data-b="0" style="left:1180px;top:200px;width:320px"><img src="${img('pricelist')}" alt="COz Cos price list"></div>`,
  lines: [null],
  notes: ['(Backup) Full experience NT$3,999–7,799; makeup 1,400; convention makeup 1,200; lessons 1,200/hr in person, 900/hr online.'],
},
];

/* ============================================================
   COz Cos — 劇本（based on 築夢計畫書）
   Each slide: scene (canvas background), beats, html (overlay),
   lines (visual-novel dialog per beat), notes (speaker script).
   ep: shows an anime eyecatch title card when the slide opens.
   ============================================================ */
const img = (n) => `assets/img/${n}.webp`;

export const BUDGET = [
  ['人才培訓與分級驗收', 180000, '22.5%', '#ff8fc0', '妝娘・攝影毛娘帶訓、試單報酬、SOP 手冊'],
  ['綠色工作室與設備', 150000, '18.8%', '#5fe0a0', 'LED 燈具、模組化棚景、二手家具、清潔消毒'],
  ['服裝假髮循環', 120000, '15.0%', '#3bb37a', '二手採購、清潔修補、合作衣櫃上架'],
  ['數位營運系統', 90000, '11.2%', '#8fb4ff', '顧客主檔、預約與庫存系統、官網'],
  ['品牌內容與獲客', 90000, '11.2%', '#ffd27a', '短影音、顧客故事、漫展快閃'],
  ['行政・行銷人力', 90000, '11.3%', '#c49bff', '兼職客服、預約、排程、社群'],
  ['營運預備金', 80000, '10.0%', '#a9b4c2', '培訓期與淡季緩衝；未動用轉入衣櫃循環'],
];

const N = (who, text, mood) => ({ who, text, mood });

export const slides = [
/* ───────────── OPENING ───────────── */
{
  ch: 'OPENING', title: '讓 Cosplay 成為每個人都能開始的夢', scene: 'night', beats: 2,
  html: `
  <div class="abs center" style="left:0;right:0;top:170px">
    <div class="tag-line" data-b="0">第十一屆台積電青年築夢計畫　✦　TEAM COZY</div>
    <h1 class="anime-title split" data-b="0" style="margin-top:34px">讓 Cosplay<br>成為每個人<span class="pk">都能開始的夢</span></h1>
    <p class="sub" data-b="1" style="margin-top:40px">Bring Your Character to Life.</p>
    <p class="shout sm" data-b="1" style="margin-top:22px">幫每一位<span class="pk">素人</span>，圓一個角色夢。</p>
  </div>`,
  lines: [null, N('旁白', '這是一個關於「成為」的故事——也是一個幫素人圓夢的故事。')],
  notes: ['（燈暗，等流星劃過）', '這是一個關於「成為」的故事——一個女孩，怎麼成為自己；以及一群人，怎麼幫別人成為夢想中的角色。'],
},

/* ───────────── EP1 ───────────── */
{
  ch: '第一話', ep: '偏鄉的第一名', title: '偏鄉的第一名', scene: 'countryside', tin: 'CloudDive', beats: 2,
  html: `<div class="ep-corner" data-b="0"><b>第一話</b>偏鄉的第一名</div>`,
  lines: [N('旁白', '故事的主角，是我們的創辦人沂萱。她在偏鄉長大，成績總是名列前茅。', 'happy'), N('旁白', '國中那年，她離開家鄉，進城讀書。')],
  notes: ['我們的故事從一個偏鄉女孩開始。她從小名列前茅。', '國中那年，她離開家鄉，到城市求學。'],
},
{
  ch: '第一話', title: '雨中的城市', scene: 'cityRain', tin: 'RainPuddle', beats: 3,
  html: `
  <div class="bubble think abs" data-only="1" style="left:880px;top:200px;width:430px">我是不是……<br>一點價值都沒有？</div>`,
  lines: [
    N('旁白', '高壓的競爭裡，她跟不上了。成績一落千丈。', 'sad'),
    N('沂萱', '（我是不是……一點價值都沒有？）', 'sad'),
    N('旁白', '她開始懷疑自己，把自己封閉起來。那段時間，很難再感受到快樂。', 'sad'),
  ],
  notes: ['在高壓的都市環境裡，她的成績一落千丈。', '她開始懷疑自我價值。', '她把自己關了起來，很難感受到快樂。'],
},

/* ───────────── EP2 ───────────── */
{
  ch: '第二話', ep: '相遇', title: '相遇', scene: 'encounter', tin: 'EyeBlink', beats: 3,
  html: `<div class="ep-corner" data-b="0"><b>第二話</b>相遇</div>`,
  lines: [
    N('旁白', '直到某一天，她遇見了動漫，和 Cosplay。', 'surprise'),
    N('沂萱', '為了成為那個角色……我第一次，主動向陌生人請教。'),
    N('旁白', '學化妝、找服裝、整理假髮、面對鏡頭。每完成一個角色，就跨出一次舒適圈。'),
  ],
  notes: ['直到她接觸了動漫與 Cosplay。', '為了完成一個角色，她第一次主動向陌生人請教。', '學化妝、找服裝、整理假髮、面對鏡頭——每一次完成角色，都是一次跨出舒適圈。'],
},
{
  ch: '第二話', title: '變身', scene: 'henshin', tin: 'GlitterDissolve', tinParams: { glint: [1, .8, .92] }, beats: 2,
  html: `
  <div class="hero-cut" data-b="0"><img src="${img('hero')}" alt="Cosplay 角色"></div>
  <div class="abs center" data-b="1" style="left:0;right:0;top:640px">
    <p class="shout split">成績，<span class="pk">不是衡量我的唯一方式。</span></p>
  </div>`,
  lines: [null, null],
  notes: ['（變身音效感）她在 Cosplay 裡，發掘了不同面向的自己。', '她說：「成績，不是衡量我的唯一方式。」'],
},

/* ───────────── EP3 ───────────── */
{
  ch: '第三話', ep: '深夜的地下黨', title: '深夜的地下黨', scene: 'midnight', tin: 'Nightfall', beats: 3,
  html: `
  <div class="ep-corner" data-b="0"><b>第三話</b>深夜的地下黨</div>
  <div class="bubble shout-b abs d1" data-b="1" style="left:900px;top:430px">玩 Cosplay？不務正業啦。</div>
  <div class="bubble shout-b abs d3" data-b="1" style="left:1080px;top:560px">那個沒有未來。</div>
  <div class="bubble shout-b abs d5" data-b="1" style="left:860px;top:660px">玩這個就不讀書了吧？</div>`,
  lines: [
    N('旁白', '高中時，她決定以 Cosplay 為志向。她看過許多被家人反對、只能半夜摸黑化妝的「地下黨」。'),
    N('旁白', '也聽過不少冷嘲熱諷。', 'sad'),
    N('沂萱', '那我就證明給你們看——不放棄熱愛，也不放棄學業。'),
  ],
  notes: ['高中時，她決定以 Cosplay 為志向。她看過很多被家人反對、只能半夜偷偷化妝的「地下黨」。', '也聽過很多冷嘲熱諷：不務正業、沒有未來。', '所以她決定：不放棄熱愛，也不放棄學業。'],
},
{
  ch: '第三話', title: '一個人北漂', scene: 'taipei', tin: 'WhipPan', beats: 3,
  html: `
  <div class="abs" style="left:110px;top:120px;width:700px">
    <div class="tag-line" data-b="0">大學・北漂</div>
    <h2 class="anime-title sm split" data-b="0" style="margin-top:22px">一個人，<br>北漂到<span class="pk">台北</span>。</h2>
  </div>`,
  lines: [
    N('旁白', '上大學那年，她一個人北漂到台北，考上了政治大學。'),
    N('旁白', '人生地不熟。陪著她的，是從國中就沒放下的 Cosplay。'),
    N('沂萱', '這一次，我要讓熱愛，成為真正的專業。'),
  ],
  notes: ['大學時，她一個人北漂到台北，考上政大。', '在陌生的城市，陪著她的是一直沒放下的 Cosplay。', '她決定，要讓熱愛成為真正的專業。'],
},
{
  ch: '第三話', title: '熱愛可以成為專業', scene: 'victory', tin: 'SpeedLines', tinParams: { lineColor: [1, .95, .85, 1] }, beats: 2,
  html: `
  <div class="abs" style="left:110px;top:120px;width:760px">
    <div class="tag-line" data-b="0">ACHIEVEMENT UNLOCKED</div>
    <h2 class="anime-title sm split" data-b="0" style="margin-top:22px">熱愛，<br>也能成為<span class="pk">專業</span>。</h2>
    <div class="ach-list">
      <div class="ach d1" data-b="1"><i>✦</i>獨自北漂，考上國立政治大學</div>
      <div class="ach d2" data-b="1"><i>✦</i>8 年以上 Cosplay 經驗</div>
      <div class="ach d3" data-b="1"><i>✦</i>受邀台北大巨蛋，為知名韓國啦啦隊員提供 Cosplay 妝髮</div>
    </div>
  </div>
  <div class="card-frame abs" data-b="0" style="left:1010px;top:190px;width:300px">
    <img src="${img('founder')}" alt="創辦人 陳沂萱">
    <div class="cf-name">陳沂萱<small>COz Cos 創辦人・CEO・妝娘</small></div>
  </div>`,
  lines: [N('旁白', '她破除了「玩 Cosplay 就不讀書」的刻板印象。', 'happy'), N('沂萱', '年輕人的熱愛，也能成為專業、事業，以及一種陪伴人的方式。')],
  notes: ['她考上政治大學，破除「玩 Cosplay 就不讀書」的刻板印象。', '8 年以上 Cosplay 經驗，受邀到台北大巨蛋為韓國啦啦隊員做妝髮。她想證明：熱愛可以成為專業。'],
},

/* ───────────── EP4 ───────────── */
{
  ch: '第四話', ep: '美人魚', title: '美人魚', scene: 'underwater', tin: 'WaterDrop', beats: 3,
  html: `<div class="ep-corner" data-b="0"><b>第四話</b>美人魚</div>`,
  lines: [
    N('客人', '小時候難過時，我會看動畫裡的美人魚，靠唱歌打敗壞人。她們是陪我長大的英雄。'),
    N('旁白', '多年後，她已經出社會工作。透過 COz Cos，第一次真正成為了那個角色。'),
    N('客人', '那不只是一次體驗……就像長大後的我，終於回去抱了抱小時候的自己。', 'happy'),
  ],
  notes: ['曾有一位客人告訴我們：小時候難過時，她會看動畫裡的美人魚靠唱歌戰勝壞人。', '多年後她出社會工作，透過我們的服務，第一次完成了成為那個角色的願望。', '她說，那就像長大後的自己，終於回去抱了抱小時候的自己。'],
},
{
  ch: '第四話', title: '留在想像裡的願望', scene: 'dawnLanterns', tin: 'SkyLanterns', beats: 2,
  html: `
  <div class="abs center" style="left:120px;right:120px;top:250px">
    <p class="shout sm split" data-b="0">許多人都曾被一部動畫、一款遊戲、<br>一個角色陪伴過。</p>
    <p class="shout split" data-b="1" style="margin-top:50px">卻把<span class="pk">「有一天我也想成為他」</span><br>留在想像裡。</p>
  </div>`,
  lines: [null, null],
  notes: ['許多人都曾被一個角色陪伴過。', '卻因為不知道怎麼準備服裝、妝容、假髮與拍攝，把「有一天我也想成為他」留在想像裡。完成他們的夢想，就是我們創立 COz Cos 的原因。'],
},

/* ───────────── EP5 ───────────── */
{
  ch: '第五話', ep: '三道門檻', title: '三道門檻', scene: 'boss', tin: 'LightningFlash', beats: 4,
  html: `
  <div class="ep-corner" data-b="0"><b>第五話</b>三道門檻</div>
  <div class="abs center" style="left:0;right:0;top:90px"><p class="warn" data-b="0">⚠ WARNING ⚠　「想試試看」與「真的做得到」之間</p></div>
  <div class="bosses">
    <div class="boss d1" data-b="1"><div class="bn">BOSS 1</div><h3>資訊之牆</h3><div class="hp"><i></i></div><p>服裝、假髮、妝娘、攝影全都分散，品質與尺寸難判斷，還怕被騙。</p></div>
    <div class="boss d1" data-b="2"><div class="bn">BOSS 2</div><h3>技術之牆</h3><div class="hp"><i></i></div><p>妝容、假髮與鏡頭表現都需要經驗，新手很難一次掌握。</p></div>
    <div class="boss d1" data-b="3"><div class="bn">BOSS 3</div><h3>心理之牆</h3><div class="hp"><i></i></div><p>怕不適合、怕被看，也怕花錢之後失望。</p></div>
  </div>`,
  lines: [N('旁白', '想第一次 Cosplay 的人，會遇到三道門檻。', 'surprise'), null, null, N('旁白', '自己準備：約 10 小時、NT$7,778，成果還常常不如預期。')],
  notes: ['想試試看的人，和真的做得到之間，有三道門檻。', '第一道，資訊：服裝、假髮、妝娘、攝影全都分散。', '第二道，技術：妝容、假髮、鏡頭表現都需要經驗。', '第三道，心理：怕不適合、怕被看、怕花錢失望。我們算過，自己準備大約 10 小時、7,778 元，成果還不一定好。'],
},

/* ───────────── EP6 ───────────── */
{
  ch: '第六話', ep: 'COz Cos 誕生', title: 'COz Cos 誕生', scene: 'shinkai', tin: 'LensFlare', tinParams: { color: [1, .62, .82] }, beats: 3,
  html: `
  <div class="ep-corner light" data-b="0"><b>第六話</b>COz Cos 誕生</div>
  <div class="logo-badge" data-b="1"><img src="${img('logo')}" alt="COz Cos logo"></div>
  <div class="abs center" data-b="1" style="left:0;right:0;top:470px">
    <h1 class="brand split">COz Cos</h1>
    <p class="brand-sub">不管幾歲，用最輕鬆的方式，變成夢想中的角色</p>
  </div>`,
  lines: [
    N('沂萱', '那就由我們，把這三道牆拆掉吧。'),
    N('旁白', '於是，COz Cos 誕生了！', 'happy'),
    N('旁白', '我們最想幫的，是從沒碰過 Cosplay 的素人。妝娘、攝影、服裝、假髮、修圖整合成一個窗口——你只要說出「想成為誰」。'),
  ],
  notes: ['所以我們決定，把這三道牆拆掉。', '這就是 COz Cos。', '我們在新北鶯歌和台中南屯，把分散的妝娘、攝影、服裝、假髮和修圖整合成一個窗口。客人只要說出想成為誰。'],
},
{
  ch: '第六話', title: '五步驟，完成第一次', scene: 'quest', tin: 'ComicPanels', beats: 2,
  html: `
  <div class="abs" style="left:110px;top:80px">
    <div class="tag-line dark" data-b="0">QUEST　✦　第一次 Cosplay</div>
    <h2 class="anime-title sm dark-stroke split" data-b="0" style="margin-top:18px">說出「想成為誰」，剩下的交給我們。</h2>
  </div>
  <div class="quest">
    ${[['角色諮詢', '角色・預算・尺寸', '擊破 資訊之牆'], ['方案與合約', '價格內容先講清楚', '擊破 心理之牆'], ['到店妝髮', '專業妝娘・毛娘', '擊破 技術之牆'], ['全程引導拍攝', '姿勢表情一步步帶', '擊破 心理之牆'], ['後製交付回訪', '精修成品交到手上', 'CLEAR!']].map(([t, d, k], i) =>
      `<div class="qs d${i + 1}" data-b="0"><div class="qn">${i + 1}</div><h3>${t}</h3><p>${d}</p><span class="qk">${k}</span></div>`).join('')}
  </div>
  <div class="abs center" data-b="1" style="left:0;right:0;top:720px">
    <span class="price">NT$3,999<small> 起</small></span>
    <span class="price-note">約 3 小時・約同類一條龍服務起價的六成</span>
  </div>`,
  lines: [null, null],
  notes: ['五個步驟：角色諮詢、方案與合約、到店妝髮、全程引導拍攝、後製交付與回訪。每一步，都對應拆掉一道門檻。', '完整體驗 3,999 元起，大約 3 小時，約是同類一條龍服務起價的六成。'],
},
{
  ch: '第六話', title: '3 小時的變身', scene: 'henshin', tin: 'BloomDissolve', tinParams: { tint: [1, .8, .92] }, beats: 1,
  html: `
  <div class="abs" style="left:110px;top:200px;width:620px">
    <div class="tag-line" data-b="0">BEFORE → AFTER</div>
    <div class="big3" data-b="0"><span data-count="3">0</span><small>小時</small></div>
    <h2 class="anime-title sm split" data-b="0">從素人，<br>變成<span class="pk">夢想角色</span>。</h2>
    <p class="hint" data-b="0">← 拖曳中間的線，看看變身前後 →</p>
  </div>
  <div class="ba live abs" data-b="0" style="left:900px;top:77px">
    <img src="${img('after')}" alt="完成後"><img class="bf" src="${img('before')}" alt="體驗前">
    <div class="knob"></div><span class="lbl l">體驗前</span><span class="lbl r">完成後</span>
  </div>`,
  lines: [null],
  enter(el) { const ba = el.querySelector('.ba'); ba.classList.add('anim'); ba.style.setProperty('--p', '94%'); clearTimeout(ba._t); ba._t = setTimeout(() => ba.style.setProperty('--p', '50%'), 1100); },
  notes: ['同一位顧客，從來沒接觸過 Cosplay，大約 3 小時，完成角色妝造和拍攝。（拖曳中間的線，現場比對）'],
},
{
  ch: '第六話', title: '100+ 位素人的第一次', scene: 'gallery', tin: 'Blossom', beats: 1,
  html: `
  <div class="abs" style="left:110px;top:70px">
    <h2 class="anime-title sm dark-stroke split" data-b="0"><span class="pk">100+</span> 位素人，圓了第一個角色夢。</h2>
  </div>
  <div class="gal" data-b="0"><div class="gal-in">
    ${[0, 1].map(r => `<div class="row ${r ? 'r2' : ''}">${[0, 1].map(() => [...Array(7)].map((_, i) => `<div class="pc"><img src="${img('g' + String(r * 7 + i + 1).padStart(2, '0'))}" alt="" loading="lazy"></div>`).join('')).join('')}</div>`).join('')}
  </div></div>`,
  lines: [N('旁白', '社群觸及有 78% 來自圈外。年齡從 12 歲到 70 歲，也有人專程從南部跨區前來。')],
  notes: ['到目前為止超過 100 位顧客，大多是第一次接觸 Cosplay 的素人，年齡從 12 歲到 70 歲。社群觸及 78% 來自圈外。'],
},

/* ───────────── EP7 ───────────── */
{
  ch: '第七話', ep: '戰績報告', title: '戰績報告', scene: 'status', tin: 'Halftone', tinParams: { paper: [1, .96, .98, 1] }, beats: 2,
  html: (() => {
    const v = [25718, 45072, 66954, 22976, 109602, 133098], m = ['3月', '4月', '5月', '6月', '7月', '8月'];
    const X = (i) => 60 + i * 118, Y = (val) => 330 - val / 140000 * 290;
    const d = v.map((val, i) => `${i ? 'L' : 'M'}${X(i)},${Y(val)}`).join(' ');
    return `
  <div class="ep-corner" data-b="0"><b>第七話</b>戰績報告</div>
  <div class="win abs" data-b="0" style="left:110px;top:130px;width:560px;height:560px">
    <div class="win-t">STATUS</div>
    <div class="stl">2026 年 3–8 月累計營收</div>
    <div class="stv gold" data-count="403420" data-prefix="NT$">0</div>
    <div class="exp"><i></i><span>LV UP ×5　3 月 → 8 月單月營收</span></div>
    <div class="stgrid">
      <div><b data-count="100" data-suffix="+">0</b><span>服務顧客</span></div>
      <div><b class="pk" data-count="15" data-suffix="%">0</b><span>回購率</span></div>
      <div><b class="gr">$0</b><span>廣告費</span></div>
      <div><b data-count="550">0</b><span>則私訊詢問</span></div>
    </div>
  </div>
  <div class="win abs chart" data-b="0" style="left:720px;top:130px;width:770px;height:440px">
    <div class="win-t">MONTHLY REVENUE</div>
    <svg viewBox="0 0 720 370" class="rev">
      <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#5fe0a0"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
      <linearGradient id="ag" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="rgba(255,210,122,.35)"/><stop offset="1" stop-color="rgba(255,210,122,0)"/></linearGradient></defs>
      <path class="area" d="${d} L${X(5)},330 L${X(0)},330 Z" fill="url(#ag)"/>
      <path class="line" d="${d}" fill="none" stroke="url(#lg)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      ${v.map((val, i) => `<g class="pt" style="--i:${i}"><circle cx="${X(i)}" cy="${Y(val)}" r="8"/><text x="${X(i)}" y="${Y(val) - 18}">${(val / 10000).toFixed(1)}萬</text><text class="m" x="${X(i)}" y="358">${m[i]}</text></g>`).join('')}
    </svg>
    <div class="dip">6 月：期末考・漫展淡季<br>＋創辦人手術休養</div>
  </div>
  <div class="win abs" data-b="1" style="left:720px;top:600px;width:770px;height:120px;display:flex;align-items:center;gap:28px;padding:0 34px">
    <div class="pp"><b>每週 2 天</b><span>兼職投入</span></div><div class="pp"><b>每月 16 組</b><span>成交</span></div><div class="pp"><b>82%</b><span>18–34 歲</span></div><div class="pp"><b>75%</b><span>女性</span></div>
  </div>`;
  })(),
  lines: [N('旁白', '8 月單月營收 133,098 元，是 3 月的 5 倍。'), N('旁白', '而這一切，都只是兼職完成的喔。', 'surprise')],
  notes: ['COz Cos 不是從零開始的構想。今年 3 到 8 月累計營收 40 萬 3,420 元，8 月單月 13 萬。6 月的低點是期末考、漫展淡季，加上我開刀休養；7 月一回來就創新高。服務超過 100 位顧客，回購率 15%，廣告費 0 元。', '而這一切，只是每週投入 2 天的兼職。'],
},

/* ───────────── EP8 ───────────── */
{
  ch: '第八話', ep: '一套衣服的旅程', title: '一套衣服的旅程', scene: 'cycle', tin: 'WatercolorDissolve', beats: 3,
  html: `
  <div class="ep-corner light" data-b="0"><b>第八話</b>一套衣服的旅程</div>
  <div class="abs" style="left:110px;top:150px;width:640px">
    <div data-only="0" class="stack">
      <h2 class="anime-title sm dark-stroke split">我們的名字裡，<br>藏著一個<span class="gr2">分子</span>。</h2>
      <div class="co2"><span>CO₂</span><em>→</em><span class="pk">COz</span></div>
      <p class="say">CO 呼應二氧化碳 CO₂，z 的字形近似 2，<br>讀音也呼應 Cosplay 的 Cos。</p>
    </div>
    <div data-only="1" class="stack">
      <h2 class="anime-title sm dark-stroke split">Logo 裡的衣服與環形箭頭，<br>代表 <span class="gr2">Cosplay Reuse</span>。</h2>
      <p class="say">圈內的服裝與假髮，常常只用一兩次就閒置。</p>
    </div>
    <div data-only="2" class="stack">
      <h2 class="anime-title sm dark-stroke split">讓一套裝備，<br>被<span class="gr2">更多人</span>使用。</h2>
      <div class="stgrid light">
        <div><b data-count="60" data-suffix="+">0</b><span>店內角色套數，以二手為主</span></div>
        <div><b data-count="300">0</b><span>人次｜12 個月循環目標</span></div>
      </div>
      <p class="say">共享衣櫃・LED 棚燈・模組化棚景・電子合約與交件</p>
    </div>
  </div>
  <div class="logo-badge right" data-b="1"><img src="${img('logo')}" alt="COz Cos logo"></div>
  <div class="loop" data-only="2">${['二手入庫', '清潔修復', '體驗・租借', '歸還驗收', '再次上架'].map((t, i) => `<span style="--a:${i * 72 - 90}deg">${t}</span>`).join('')}</div>`,
  lines: [null, null, N('旁白', '完整體驗以二手服裝假髮為主，清潔、修復後反覆投入體驗與租售。')],
  notes: ['我們的名字裡藏著一個分子：COz 的 CO 呼應二氧化碳，z 像 2，讀音又像 Cos。', 'Logo 裡的衣服和環形箭頭，代表 Cosplay Reuse。', '我們以二手服裝假髮為主，清潔修復後反覆使用，店內已經超過 60 套角色。接下來還有共享衣櫃和綠色工作室。'],
},

/* ───────────── EP9 ───────────── */
{
  ch: '第九話', ep: '夥伴', title: '夥伴', scene: 'party', tin: 'CardDeal', beats: 2,
  html: `
  <div class="ep-corner" data-b="0"><b>第九話</b>夥伴</div>
  <div class="abs center" style="left:0;right:0;top:100px"><div class="tag-line" data-b="0">PARTY MEMBERS</div></div>
  <div class="party">
    ${[['陳沂萱', 'CEO・妝娘', 'Lv.8', '妝容設計・營運規劃', [96, 80, 70], '#ff8fc0', img('founder')], ['張又心', '攝影・毛娘', 'Lv.5', '影像後製・假髮造型', [92, 88, 60], '#8fb4ff', ''], ['蕭志紘', 'COO・CTO', 'Lv.2', '標準化流程・系統・AI', [70, 95, 85], '#5fe0a0', ''], ['李欣芮', '行政・行銷', 'NEW', '客服・預約・社群', [80, 75, 90], '#ffd27a', '']].map(([n, r, lv, sk, st, c, ph], i) => `
      <div class="pm d${i + 1}" data-b="0" style="--c:${c}">
        <div class="pm-av">${ph ? `<img src="${ph}" alt="">` : `<span>${n[0]}</span>`}</div>
        <div class="pm-lv">${lv}</div><h3>${n}</h3><div class="pm-r">${r}</div><p>${sk}</p>
        <div class="bars">${['專業', '效率', '溝通'].map((k, j) => `<div><span>${k}</span><i style="--w:${st[j]}%"></i></div>`).join('')}</div>
      </div>`).join('')}
  </div>
  <div class="abs center" data-b="1" style="left:0;right:0;top:770px"><span class="advisor">諮詢顧問　許盛凱｜KSB 創業學院・依諾邦德股份有限公司 CEO</span></div>`,
  lines: [null, N('沂萱', '我們想建立一個不必依賴我一個人、能長期經營的團隊。')],
  notes: ['我們的夥伴：我負責妝容和營運；又心負責攝影、後製和假髮；志紘是 COO 兼 CTO，負責流程與系統；欣芮負責客服與社群。', '我們想做的，是一個不依賴創辦人一個人、能長期經營的團隊。'],
},

/* ───────────── NEXT SEASON ───────────── */
{
  ch: '下一季預告', ep: '先把根扎穩', title: '下一季預告', scene: 'sunrise', tin: 'BookFlip', beats: 2,
  html: `
  <div class="abs center" style="left:0;right:0;top:70px">
    <div class="tag-line" data-b="0">NEXT SEASON　✦　12 個月築夢計畫</div>
    <h2 class="anime-title sm split" data-b="0" style="margin-top:16px">先把根扎穩，<span class="pk">再談擴張</span>。</h2>
  </div>
  <div class="season">
    ${[['1–3 月', '標準化與建檔', 'SOP v1、顧客主檔與庫存系統上線'], ['4–6 月', '團隊與商品驗證', '首批培訓人才共同服務；共享衣櫃試行'], ['7–12 月', '增員與觸及提升', '4–6 位可獨立接案人才；非 CEO 交付 ≥ 40%'], ['13–24 月', '以營收自籌', '交付穩定・需求持續・人力能接手・現金足以履約，才擴張']].map(([w, t, d], i) =>
      `<div class="ss d${i + 1}" data-b="0"><div class="sw">${w}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}
  </div>
  <div class="goals" data-b="1">
    <div><b>100+ → <em>350+</em></b><span>圓夢顧客｜素人首次體驗 ≥ 60%</span></div>
    <div><b>15% → <em>20%</em></b><span>回購與轉購率</span></div>
    <div><b><em>300</em> 人次</b><span>二手裝備使用／租借</span></div>
    <div><b><em>40+</em> 支</b><span>短影音與顧客故事</span></div>
  </div>`,
  lines: [null, null],
  notes: ['下一季，我們要做的不是急著擴張，而是先把根扎穩：建立 SOP 與系統、培訓人才、試行共享衣櫃、增員。第二年以營收自籌，四項條件都達標才擴張。', '12 個月後：顧客 350 位以上、回購率 20%、二手裝備使用 300 人次、40 支以上的顧客故事。'],
},
{
  ch: '下一季預告', title: '裝備清單：80 萬', scene: 'shop', tin: 'SplitFlap', beats: 2,
  html: `
  <div class="abs" style="left:110px;top:90px">
    <div class="tag-line" data-b="0">EQUIPMENT　✦　築夢資金</div>
    <h2 class="anime-title sm split" data-b="0" style="margin-top:16px"><span class="gd">80 萬</span>，讓團隊走得更久。</h2>
  </div>
  <div class="win abs equip" data-b="0" style="left:110px;top:290px;width:1380px">
    ${BUDGET.map(([t, a, p, c, d], i) => `<div class="eq d${i % 6 + 1}" style="--c:${c};--w:${parseFloat(p) / 22.5 * 100}%"><div class="eq-n">${t}<small>${d}</small></div><div class="eq-bar"><i></i></div><div class="eq-a">${a.toLocaleString()}<small>${p}</small></div></div>`).join('')}
  </div>
  <div class="abs center" data-b="1" style="left:0;right:0;top:810px;display:flex;gap:14px;justify-content:center">
    <span class="chip">組織建構 45%</span><span class="chip">永續經營 33.8%</span><span class="chip">海外支出 0 元</span><span class="chip hot">創辦人不支薪</span><span class="chip">日常營運由營收自給</span>
  </div>`,
  lines: [null, null],
  notes: ['申請 80 萬，執行 12 個月：人才培訓 18 萬、綠色工作室 15 萬、服裝假髮循環 12 萬，數位系統、品牌內容、行政人力各 9 萬，營運預備金 8 萬。', '組織建構 45%、永續經營 33.8%，海外 0 元，創辦人不支薪；日常營運由營收自給。'],
},

/* ───────────── ENDING ───────────── */
{
  ch: 'ENDING', title: '原來我也做得到', scene: 'night', tin: 'FilmBurn', beats: 3,
  html: `
  <div class="abs center" data-only="0" style="left:100px;right:100px;top:260px">
    <p class="say light" style="font-size:30px">COz Cos 想做的，不只是一次妝髮與攝影。<br>而是讓一件原本遙不可及的事，變成——</p>
    <h1 class="anime-title split" style="margin-top:40px">「原來，<span class="pk">我也做得到</span>。」</h1>
  </div>
  <div data-only="1">
    <div class="abs" style="left:110px;top:140px;width:760px">
      <div class="tag-line">JOIN THE PARTY</div>
      <h2 class="anime-title sm" style="margin-top:20px">一起幫更多<span class="pk">素人</span>，<br>圓夢。</h2>
      <div class="asks">
        <div><b>專業人才</b><span>妝造・攝影夥伴加入</span></div>
        <div><b>品牌曝光</b><span>讓更多素人認識我們，歡迎來體驗</span></div>
        <div><b>合作通路</b><span>漫展・供應商・企業活動</span></div>
      </div>
    </div>
    <div class="abs center" style="left:1080px;top:220px"><img src="${img('qr')}" alt="Instagram QR code" class="qr"><p class="say light" style="margin-top:26px;font-size:20px">IG @cozcos_cosplay</p></div>
  </div>
  <div data-only="2">
    <div class="credits"><div class="roll">
      <p class="cr-h">COz Cos</p>
      <p><span>原作・CEO・妝娘</span>陳沂萱</p><p><span>攝影・毛娘</span>張又心</p><p><span>COO・CTO</span>蕭志紘</p><p><span>行政・行銷</span>李欣芮</p><p><span>諮詢顧問</span>許盛凱</p>
      <p><span>演出</span>100+ 位圓夢的素人</p><p><span>據點</span>新北鶯歌・台中南屯</p>
      <p class="cr-h sm">謝謝觀看</p>
    </div></div>
    <div class="abs center" style="left:0;right:0;top:700px">
      <img src="${img('logo-white')}" alt="" style="height:90px;opacity:.95">
      <p class="say light" style="margin-top:10px;letter-spacing:.15em"><a class="live" href="https://cozcos.com" target="_blank" rel="noopener">cozcos.com</a>　・　IG @cozcos_cosplay</p>
      <p class="tbc">下一個圓夢的素人，可能就是你。</p>
    </div>
  </div>`,
  lines: [null, N('沂萱', '我們曾經因為 Cosplay 找回自己。現在，想把這個機會，穩穩地、長久地交給更多人。'), null],
  notes: ['COz Cos 想做的，是讓遙不可及的事，變成「原來我也做得到」。', '我們需要專業人才、品牌曝光和合作通路。我們曾經因為 Cosplay 找回自己，現在想把這個機會交給更多人。', '謝謝大家。'],
},

/* ───────────── APPENDIX ───────────── */
{
  ch: '附錄', title: '商店：價目表', scene: 'shop', tin: 'Fade', beats: 1,
  html: `
  <div class="abs" style="left:110px;top:80px"><div class="tag-line" data-b="0">SHOP　✦　附錄 Q&amp;A</div><h2 class="anime-title sm" data-b="0" style="margin-top:16px">價目表</h2></div>
  <div class="win abs prices" data-b="0" style="left:110px;top:250px;width:1000px">
    <h4>完整體驗（妝髮衣＋攝影＋精修）</h4>
    <div class="pr">學生<b>3,999</b></div><div class="pr">基礎<b>4,299</b></div><div class="pr">升級<b>5,499</b></div><div class="pr">豪華<b>6,699</b></div><div class="pr">外拍<b>7,799</b></div><div class="pr"></div>
    <h4>單項與教學</h4>
    <div class="pr">一般代妝<b>1,400</b></div><div class="pr">漫展代妝<b>1,200</b></div><div class="pr">素棚＋1hr 攝影<b>1,800</b></div><div class="pr">一對一實體教學<b>1,200 / 時</b></div><div class="pr">線上教學<b>900 / 時</b></div><div class="pr">服裝假髮<b>租借・販售</b></div>
  </div>
  <div class="card-frame abs" data-b="0" style="left:1180px;top:200px;width:320px"><img src="${img('pricelist')}" alt="COz Cos 價目表"></div>`,
  lines: [null],
  notes: ['（備用）完整體驗 3,999–7,799 元；一般代妝 1,400、漫展代妝 1,200；實體教學每小時 1,200、線上 900。'],
},
];

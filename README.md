# COz Cos — 讓 Cosplay 成為每個人都能開始的夢

以《築夢計畫書》改編的二次元動畫風「捲動式故事簡報」。往下滑，故事就一段一段展開；背景全部是程式即時繪製的動畫場景。

## 操作
- 往下滑 / 觸控板 / 手指上滑：故事前進
- ↓ ↑ 或 → ←：跳下一段 / 上一段
- `N` 講者備忘稿・`O` 所有場景・`A` 自動播放・`F` 全螢幕・`B` 黑幕
- 網址 `#5` 或 `#5.2` 可直接跳到第 5 個場景（第 2 段）

## 檔案
- `assets/slides.js` — 劇本：每個場景的文字、對白（旁白／沂萱／客人）、講者備忘稿
- `assets/scenes.js` — 動畫背景（夕陽電線桿、雨夜城市、變身魔法陣、台北 101、海底、魔王戰…）
- `assets/app.js` — 捲動引擎、打字機對白框、話數過場
- `assets/style.css` — 動畫風排版

- `assets/compositor.js` — WebGL 合成器：gl-transitions 轉場 + 色差、底片顆粒、暗角
- `assets/vendor/` — Lenis（平滑捲動，MIT）、GSAP + ScrambleText（免費授權）、gl-transitions 子集（MIT）

純靜態網站，不需要 build。

## 轉場與致謝
場景轉場來自 [gl-transitions](https://gl-transitions.com)（MIT）：CloudDive、RainPuddle、EyeBlink、GlitterDissolve、Nightfall、WhipPan、SpeedLines、SkyLanterns、LightningFlash、LensFlare、ComicPanels、BloomDissolve、Blossom、Halftone、WatercolorDissolve、CardDeal、SplitFlap 等（作者 gre 等）；WaterDrop（Paweł Płóciennik）、BookFlip（hong）、FilmBurn（Anastasia Dunbar）。

## 簡報操作
- 點一下畫面／→／空白鍵／簡報筆：下一段（動畫未播完時會排隊，不會跳過）
- 點畫面左側／←：上一段
- 右下角「播放」：自動逐段播放

## 本機預覽
```
python -m http.server 8000
```
打開 http://localhost:8000

## 部署
正式網址：https://cozcos.com/slides

部署方式：把本專案的 `index.html` 與 `assets/` 複製到官網 repo `ozof70/coz-cos-website` 的 `slides/` 資料夾，
並在 `slides/index.html` 的 `<head>` 加上 `<base href="/slides/">`（避免與官網 `/assets` 衝突）。
推送官網 `main` 會自動觸發 Netlify 部署，請依官網 AGENTS.md 的部署節奏整批更新。

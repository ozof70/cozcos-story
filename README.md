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

純靜態網站，不需要 build。

## 本機預覽
```
python -m http.server 8000
```
打開 http://localhost:8000

## 部署
GitHub Pages 或 Vercel 皆可（根目錄即網站）。自訂網域例如 `story.cozcos.com`：
- GitHub Pages：在 repo 放 `CNAME`（內容 `story.cozcos.com`），DNS 加 CNAME `story` → `<帳號>.github.io`
- Vercel：專案設定加網域，DNS 加 CNAME `story` → `cname.vercel-dns.com`

# COz Cos 動畫簡報｜Niji 生圖提示詞包

用 **Midjourney 的 Niji 模型**（日系動畫專用）生成每一幕的主視覺，存成指定檔名放進 `assets/art/`，簡報就會自動換上，雨、花瓣、光點等動態特效會疊在圖上，轉場照舊。沒放圖的場景會繼續用現在的程式繪圖，可以一張一張慢慢補。

---

## 0. 先做角色設定（最重要）

整部故事的主角要長得一致，所以**先生一張角色設定圖**，挑一張最滿意的，之後每一幕都把它當角色參考。

```
anime character design sheet of an original young Taiwanese woman, early twenties, long dark brown hair with soft waves and side-swept bangs, large expressive warm brown eyes, gentle determined expression, slim build, small star-shaped hair clip in pale gold, front view and three-quarter view, full body and head close-up, clean line art, detailed cel shading, soft pastel background, Japanese anime key visual style --niji 6 --ar 3:2 --s 200
```

- 挑好之後，複製那張圖的網址，後面每個提示詞結尾加上 `--cref <圖片網址> --cw 70`（角色參考；`--cw` 越高越像，換服裝的場景用 30–50）。
- 若你的 Midjourney 版本已改成 Omni Reference，改用 `--oref <網址> --ow 100`。
- 想讓主角更像沂萱本人，可以用她本人同意的照片當參考；不想的話就用上面這張原創角色即可。
- 只能參考「日本漫畫畫風」，**不要在提示詞裡寫任何現成作品或角色名字**（例如柯南），也不要寫在世畫家的名字。

### 共用規格
- 比例：`--ar 16:9`（簡報是 16:9）
- 輸出：每張至少 1920×1080，存成 **WebP 或 JPG**，檔名照下表（例如 `countryside.webp`）
- **構圖留白**：畫面**下方 25%** 會被對白框蓋住、**左側 40%** 常放文字，請讓主角站在畫面中間偏右，下方放地面或簡單背景
- 共同畫風尾巴（每段都已含）：`Japanese anime key visual, clean line art, detailed cel shading, cinematic lighting, highly detailed background art`

---

## 1. 故事主線（優先做這 12 張）

| # | 檔名 | 場景 | 提示詞 |
|---|---|---|---|
| 1 | `countryside.webp` | 第一話：偏鄉的第一名 | `wide shot, rural Taiwanese countryside at sunset, rice paddies glowing gold, power lines and wooden utility poles against a pink and violet sky, towering cumulus clouds lit from below, a schoolgirl in a Taiwanese junior-high uniform standing on a narrow field path seen from behind, long hair and skirt moving in the wind, nostalgic and hopeful, Japanese anime key visual, clean line art, detailed cel shading, cinematic lighting, highly detailed background art --niji 6 --ar 16:9 --s 250` |
| 2 | `cityRain.webp` | 雨中的城市 | `night city street in heavy rain, Taiwanese apartment buildings with scattered lit windows, neon reflections on wet asphalt, a lonely junior-high girl with a black umbrella standing small in the center under a single streetlight, cold blue palette, melancholic, rain streaks, Japanese anime key visual, clean line art, detailed cel shading, cinematic lighting, highly detailed background art --niji 6 --ar 16:9 --s 250` |
| 3 | `encounter.webp` | 第二話：相遇 | `dark bedroom at night, a teenage girl sitting on the floor seen from behind, her face lit by a glowing laptop screen showing colorful anime, rays of pink and blue light filling the room, floating sparkles, awe and wonder, Japanese anime key visual, clean line art, detailed cel shading, cinematic lighting, highly detailed background art --niji 6 --ar 16:9 --s 300` |
| 4 | `henshin.webp` | 變身（第一次 Cosplay） | `magical girl transformation scene, a young woman rising inside a glowing magic circle, ribbons of pink and mint-green light spiraling around her, sakura petals and star sparkles, radiant speed lines in the background, costume in pastel pink and mint green with a small gold star emblem, triumphant joyful expression, Japanese anime key visual, clean line art, detailed cel shading, dramatic lighting --niji 6 --ar 16:9 --s 350` |
| 5 | `midnight.webp` | 第三話：深夜的地下黨 | `late night, a high-school girl secretly doing cosplay makeup at a small desk by a window, warm desk lamp glow, makeup brushes and a wig on a stand, full moon and clouds outside the window, quiet determined mood, dark blue night with warm interior light, Japanese anime key visual, clean line art, detailed cel shading, cinematic lighting, highly detailed background art --niji 6 --ar 16:9 --s 250` |
| 6 | `taipei.webp` | 一個人北漂 | `dusk over Taipei city skyline with Taipei 101 glowing in the distance, a young woman in her late teens standing alone on a pedestrian bridge with a rolling suitcase, seen from behind, long hair in the wind, pink and orange sky, city lights turning on, bittersweet and brave, Japanese anime key visual, clean line art, detailed cel shading, cinematic lighting, highly detailed background art --niji 6 --ar 16:9 --s 250` |
| 7 | `victory.webp` | 熱愛成為專業 | `a confident young woman makeup artist at a big stadium event backstage, holding makeup brushes, bright stage lights and golden speed lines behind her, sparkles and confetti, proud smile, energetic, Japanese anime key visual, clean line art, detailed cel shading, dramatic lighting --niji 6 --ar 16:9 --s 300` |
| 8 | `underwater.webp` | 第四話：美人魚 | `dreamy underwater scene, sunbeams from the surface, bubbles rising, a little girl and her grown-up self as an office worker facing each other and holding hands, gentle mermaid-inspired glow around them, blue and turquoise palette with soft pink light, emotional and healing, Japanese anime key visual, clean line art, detailed cel shading, cinematic lighting --niji 6 --ar 16:9 --s 300` |
| 9 | `dawnLanterns.webp` | 留在想像裡的願望 | `twilight hills at dawn, hundreds of warm glowing paper sky lanterns floating up into a violet and peach sky, small silhouettes of people on the hill releasing them, each lantern a wish, poetic and hopeful, Japanese anime key visual, clean line art, detailed cel shading, cinematic lighting, highly detailed background art --niji 6 --ar 16:9 --s 300` |
| 10 | `boss.webp` | 第五話：三道門檻 | `three enormous dark stone gates blocking a path under a stormy crimson and purple sky with lightning, ominous glowing runes on the gates, a tiny figure of a girl standing before them, epic fantasy RPG boss battle mood, Japanese anime key visual, clean line art, detailed cel shading, dramatic lighting, highly detailed background art --niji 6 --ar 16:9 --s 300` |
| 11 | `shinkai.webp` | 第六話：COz Cos 誕生 | `brilliant blue summer sky with huge white cumulus clouds, sunlight and lens flare, sakura petals blowing across, a bright cosplay photo studio with large windows on a hill below, fresh and uplifting, empty center for a logo, Japanese anime key visual, clean line art, detailed cel shading, luminous painterly sky --niji 6 --ar 16:9 --s 250` |
| 12 | `night.webp` | 開場／片尾 | `breathtaking starry night sky with the milky way and shooting stars over soft pink and violet clouds, a city far below, wide empty sky in the upper and middle area for title text, dreamy and magical, Japanese anime key visual, clean line art, detailed cel shading, highly detailed background art --niji 6 --ar 16:9 --s 300` |

---

## 2. 資料頁背景（有空再做）

這幾頁上面會放卡片和數字，所以**背景要簡單、不要人物**：

| 檔名 | 用途 | 提示詞 |
|---|---|---|
| `sunrise.webp` | 下一季預告 | `sunrise over a calm sea, golden path of light on the water, soft clouds, peaceful new beginning, no people, Japanese anime background art, detailed cel shading --niji 6 --ar 16:9 --s 200` |
| `quest.webp` | 五步驟 | `green rolling hills under a clear blue sky with a winding path leading to a small bright studio building, fantasy RPG world map feeling, no people, Japanese anime background art, detailed cel shading --niji 6 --ar 16:9 --s 200` |
| `gallery.webp` | 100+ 作品牆 | `soft pink spring sky full of falling sakura petals and light rays, airy and bright, no people, Japanese anime background art --niji 6 --ar 16:9 --s 200` |
| `cycle.webp` | 一套衣服的旅程 | `fresh mint-green spring morning, a cozy wardrobe of colorful costumes and wigs in a sunlit room with plants, sustainable and warm, no people, Japanese anime background art, detailed cel shading --niji 6 --ar 16:9 --s 200` |
| `status.webp` | 戰績報告 | `deep navy night sky with stars and a faint glowing grid, game status screen atmosphere, no people, Japanese anime background art --niji 6 --ar 16:9 --s 150` |
| `party.webp` | 夥伴 | `dynamic diagonal stripes of pink and violet light, anime character select screen background, sparkles, no people --niji 6 --ar 16:9 --s 150` |
| `shop.webp` | 預算／價目表 | `warm cozy fantasy shop interior at night with shelves of costumes, wigs and makeup, lanterns, soft bokeh, no people, Japanese anime background art --niji 6 --ar 16:9 --s 200` |

---

## 3. 放進簡報

1. 把圖存到 `cozcos-story/assets/art/`，檔名照上表（`.webp` 或 `.jpg` 都可以）。
2. 重新整理預覽：有圖的場景會自動換成插圖，雨、花瓣、光點、閃電等動態特效疊在上面，轉場照舊。
3. 確認都滿意後，再整批同步到官網 `/slides` 部署一次。

> 圖檔建議壓到每張 300–500KB（WebP 品質 80），整部簡報載入才會快。我可以幫你批次轉檔和壓縮。

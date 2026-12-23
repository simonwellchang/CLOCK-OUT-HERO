# CLOCK OUT, HERO! — 下班吧！勇者

HD-2D 像素森林釣魚遊戲。勇者辭職不幹了，改當釣客了！

## 怎麼玩（GitHub Pages）

把這個專案的全部內容（`index.html` + `assets/` 資料夾）推到 GitHub repo 根目錄，
再到 repo 的 Settings → Pages 啟用 GitHub Pages（Deploy from a branch，選 main / root），
等部署完成後開 Pages 網址就能玩。

## 本機試玩

不要直接雙擊 `index.html`（瀏覽器會擋本機素材讀取），請在專案根目錄開一個小伺服器：

```bash
python3 -m http.server 8000
```

然後開 http://localhost:8000

## 操作

- 移動：WASD / 方向鍵（手機：虛擬搖桿）
- 奔跑：Shift
- 跳躍：J
- 揮劍：Space / 滑鼠左鍵（長按蓄力）
- 防禦：K / 滑鼠右鍵
- 釣魚：站在橋上或河岸邊按 F
- 摸小狗：E

## 專案結構

- `index.html` — 遊戲主程式入口與核心邏輯（已抽離樣式與靜態資料）
- `src/styles/main.css` — 全部介面與 HUD 樣式表（1,983 行）
- `src/data/fishing_data.js` — 魚圖鑑、雜物、魚餌、釣竿、浮標與升級素材資料表
- `src/systems/save.js` — 存檔抽象層（`SaveSystem`，預設 `localStorage`，支援未來無痛切換 Steam Cloud）
- `assets/` — 全部素材（角色、魚、道具、音效、Three.js）

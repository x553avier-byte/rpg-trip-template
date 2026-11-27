# 🗺️ RPG 旅遊冒險手冊（4 人示範範本）— 架設與客製化手冊

這是一套**純靜態前端（HTML / CSS / JS）＋ 免費 Firebase 即時同步**的 RPG 風格旅遊手冊範本，手機免安裝 App，打開網址即可使用！

內建功能：
- 🧑‍🌾 **冒險者廣場與個人檔案**：像素走路小人、即時上線狀態（🟢 上線中 / ⚪ 離線）、出發團員與台灣應援團雙模式
- 🎒 **個人隨身行李檢查表**：支援即時同步與隊長遺漏掃描
- 🧰 **戰利品寶箱＆行李秤重儀表板**：記錄預計要買／已買入手、日圓自動換算台幣、退稅標記、全團託運 23kg／手提 7kg 剩餘空間總覽
- 📅 **每日冒險行程**：支援「分組自由活動」依目前切換的角色自動顯示專屬路線
- 🆘 **迷路求救＆GPS 定位雷達**：一鍵抓取手機座標、複製 LINE 求救訊息、Google Maps 導航回飯店
- 🍺 **3D 公會大酒館（Three.js）**：手機隱形浮動搖桿拖曳逛大廳、點家人頭上冒 😊 微笑氣泡、跨手機即時同步走動位置

---

## 📁 檔案結構一覽（資料、風格、人物完全分離！）

```text
rpg-trip-template/
├── trip-data.js       ⭐【最常改】旅程名稱、日期、成員、行程、飯店、Firebase 設定全在這裡！
├── theme.css          🎨【換風格】UI 介面配色與視覺樣式檔（換風格只需改這支！）
├── index.html         ⚙️ 主程式（通常不需要修改）
├── tavern.js          🍺 3D 公會大酒館場景引擎
├── avatars/           🖼️ 角色立繪（hero1.jpg ~ hero4.jpg，建議 704×384）
├── sprites/           🏃 角色走路動圖（hero1.gif ~ hero4.gif，透明背景 512×512）
├── sheets/            🎮 3D 酒館四方向精靈圖（hero1_4x4.png ~ hero4_4x4.png，512×512）
└── textures/          🪵 3D 酒館地板、地毯、壁架、傳送門貼圖
```

---

## 🚀 步驟一：5 分鐘免費部署到 GitHub Pages（取得手機網址）

不需要任何伺服器費用，只要有一個免費的 GitHub 帳號就能上架：

1. **建立 GitHub 儲存庫 (Repository)**
   - 登入 [GitHub](https://github.com/) ➔ 點右上角 `+` ➔ **New repository**
   - `Repository name` 輸入英文專案名稱（例如 `tokyo-trip-2027`）
   - 權限選擇 **Public** ➔ 點 **Create repository**
2. **上傳整個範本資料夾的檔案**
   - 點擊頁面上的 **uploading an existing file**
   - 把本資料夾裡的所有檔案與子資料夾（`index.html`、`trip-data.js`、`theme.css`、`tavern.js`、`.nojekyll`、`avatars/`、`sprites/`、`sheets/`、`textures/`）一次拖曳進去
   - 按最下方的 **Commit changes**
3. **開啟 GitHub Pages 網站**
   - 點上方分頁 **Settings** ➔ 左側選單 **Pages**
   - 在 `Build and deployment` ➔ `Branch` 選擇 **main** 與 **/ (root)** ➔ 點 **Save**
   - 等待約 1～2 分鐘重新整理，頁面最上方就會出現您的專屬網址：
     `https://<你的帳號>.github.io/<你的專案名稱>/`

> 💡 **免部署搶先試看**：直接用瀏覽器雙擊開啟 `index.html`（或用 VS Code Live Server 開啟）就能先以「單機示範模式」體驗所有功能！

---

## 🔥 步驟二：3 分鐘開啟「跨手機多人即時同步」（免費 Firebase）

如果不設定 Firebase，手冊仍可當單機版使用；但強烈建議申請免費的 **Firebase Realtime Database**，這樣旅伴們的**行李打勾、戰利品寶箱、GPS 定位、上線燈號與 3D 酒館走路**就能即時同步！

1. 前往 [Firebase Console](https://console.firebase.google.com/) 並用 Google 帳號登入。
2. 點 **建立專案 (Add project)** ➔ 輸入專案名稱（例如 `my-trip-2027`）➔ 建立完成。
3. 在左側選單點 **Build ➔ Realtime Database** ➔ **建立資料庫 (Create Database)**：
   - 位置選 `Singapore (asia-southeast1)`（台灣連線最快）
   - 安全規則先選 **以測試模式啟動 (Start in test mode)** ➔ 啟用。
   - *(小提醒：若出發日期超過 30 天，請到「規則 (Rules)」分頁把日期延後到旅程結束後即可。)*
4. 點左上角齒輪 **專案設定 (Project settings)** ➔ 往下滑到「您的應用程式」➔ 點 **`</>` (網頁 Web)** 註冊應用程式 ➔ 複製畫面給的 `firebaseConfig` 物件。
5. 打開本資料夾的 **`trip-data.js`**，把那段 `apiKey`、`databaseURL` 等欄位貼進 `firebaseConfig: { ... }` 裡並存檔重新上傳到 GitHub，就大功告成了！

---

## ✏️ 步驟三：如何修改行程、成員與飯店？（只改 `trip-data.js`！）

完全不需要懂 HTML 或重寫程式碼，用記事本或 VS Code 打開 **`trip-data.js`** 即可修改：

### 1. 修改旅程標題與日期
```js
tripTitle: "2027 東京五日自由行",
tripSubtitle: "2027/04/10 - 04/14",
tripStartDate: "2027-04-10T00:00:00+08:00",
```

### 2. 新增或修改團員（`members` 陣列）
- 把 `hero1`～`hero4` 的名字、稱號、台詞、航班改成你們旅伴的資料。
- **`isCaptain: true`**：該成員右上角會出現「👑 隊長」按鈕，可一次掃描全員誰還沒帶護照／行動電源。
- **`inOsakaTrip: false`**：設為 `false` 代表是「台灣留守應援團」，不會出現在行李統計中，但能進酒館互動、看行程、在寶箱許願伴手禮！
- 若新增第 5 位成員（例如 `hero5`），記得在 `tavernSpots` 裡也幫他補一行初始座標即可。

### 3. 修改每日行程（`itineraryDays` 陣列）
- 每一天就是一個 `{ day, date, title, hotel, items, events }` 區塊，想變成 5 天或 7 天只要複製貼上即可！
- 若某天有**分組自由活動**，加上 `useBranch: "day2Group"`，系統就會自動根據當下點選的角色顯示他的專屬綠色任務框！

---

## 🧑‍🎨 步驟四：如何替換自己的人物圖片與風格？

### 更換人物素材（完全獨立於程式碼）
每位成員對應 3 張同名圖片（檔名需跟 `trip-data.js` 裡的設定一致）：
1. **`avatars/<id>.jpg`**（個人檔案立繪）：橫式 `704×384`（約 16:9），檔案控制在 100 KB 以內載入最快。
2. **`sprites/<id>.gif`**（廣場走路動圖）：`512×512` 透明去背 GIF 循環走路圖。
3. **`sheets/<id>_4x4.png`**（3D 酒館四方向行走精靈表）：`512×512` 透明去背 PNG，等分成 4 列 × 4 欄：
   - 第 1 列：朝下走（正面）
   - 第 2 列：朝左走
   - 第 3 列：朝右走
   - 第 4 列：朝上走（背面）

### 更換整套 UI 主題風格（`theme.css`）
所有顏色都集中在 **`theme.css`** 最上方的 `:root` 區塊：
- 想微調顏色：把 `--wood-*`（外框色）與 `--parchment-*`（底色）改成喜歡的色碼，例如：
  - **🌸 春日櫻花風**：把背景改粉嫩漸層、木框改成溫柔玫瑰木 `#9e475c`
  - **🏙️ 日系極簡風**：把邊框改細線、字體換成 `Noto Sans TC`、底色改米白 `#faf8f5`
  - **🌌 賽博龐克風**：底色改深藍黑 `#0f172a`、邊框改霓虹青 `#38bdf8`
- 若連 3D 酒館也想換風格，只要替換 **`textures/`** 裡的 5 張貼圖（地板、地毯、壁爐、酒櫃、傳送門）即可瞬間變身新場景！

---

## 🛠️ 疑難排解
- **更新 GitHub 後手機畫面沒變？** 瀏覽器有快取，請在網址後方加上 `?v=2`（例如 `.../?v=2`）強制重新整理。
- **本機測試不想弄亂真實雲端資料？** 在網址後面加上 `?local=1`，就會強制切到安全單機測試模式！

// =============================================================================
// 🗺️ RPG 旅遊冒險手冊 — 獨立設定與行程資料檔 (trip-data.js)
// =============================================================================
// 💡 改行程、加人減人、改飯店、換日期，都只需要編輯這個檔案！
//    完全不用動 index.html 或 tavern.js 的程式邏輯。
// =============================================================================

window.TRIP_CONFIG = {
  // 1. 旅程基本資訊
  tripTitle: "2027 關西冒險手冊（示範範本）",
  tripSubtitle: "2027/01/21 - 01/23",
  tripStartDate: "2027-01-21T00:00:00+08:00",
  tripYear: "2027",
  jpyToTwd: 0.215,
  storagePrefix: "rpg_trip_demo_v1",
  firebaseDbPrefix: "rpg_trip_demo_v1",

  // 2. 🔥 跨裝置多人即時連線設定 (Firebase Realtime Database)
  // 👉 留空時會自動以「單機模式」運作（可正常點開體驗所有功能）。
  // 👉 若要跟旅伴跨手機即時同步定位、寶箱與酒館走動，請依 README.md 步驟申請免費 Firebase 並填入下方欄位！
  firebaseConfig: {
    apiKey: "",
    authDomain: "",
    databaseURL: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },

  // 3. 隊長遺漏檢查優先掃描的必帶項目 ID（對應下方 defaultChecklist 的 id）
  criticalCheckIds: ["c1", "c2", "c3", "c5", "c6"],

  // 4. 4 位示範冒險者（3 位出發團員 ＋ 1 位台灣應援團）
  //    💡 要新增成員：複製其中一個 { ... } 區塊貼上，改掉 id、name 與圖片路徑即可！
  members: [
    {
      id: "hero1",
      name: "林小勇",
      en: "LIN XIAOYONG",
      role: "勇者領隊",
      isCaptain: true,       // true = 顯示「👑 隊長」總覽指揮室按鈕
      inOsakaTrip: true,     // true = 本次同行團員；false = 留守台灣應援團
      avatar: "avatars/hero1.jpg",
      sprite: "sprites/hero1.gif",
      sheet: "sheets/hero1_4x4.png",
      quote: "「地圖與行李都準備好了，冒險小隊準時出發攻略關西！」",
      flightGo: "1/21 去程示範班機 XX100（15:00 台北 ➔ 18:45 關西 T1）",
      flightBack: "1/23 回程示範班機 XX101（12:00 關西 ➔ 14:15 台北｜託運 23kg）",
      day2Group: "🔴 A 組：上午自由走訪神社與咖啡廳，12:30 梅田會合"
    },
    {
      id: "hero2",
      name: "大壯",
      en: "DAZHUANG",
      role: "重裝扛霸子",
      isCaptain: false,
      inOsakaTrip: true,
      avatar: "avatars/hero2.jpg",
      sprite: "sprites/hero2.gif",
      sheet: "sheets/hero2_4x4.png",
      quote: "「重物戰利品全部交給我扛！無袖背心穿好，體力滿格出發！」",
      flightGo: "1/21 去程示範班機 XX100（15:00 台北 ➔ 18:45 關西 T1）",
      flightBack: "1/23 回程示範班機 XX101（12:00 關西 ➔ 14:15 台北｜託運 23kg）",
      day2Group: "🟡 B 組：心齋橋血拚重物支援 ＋ 難波街頭探索，12:30 梅田會合"
    },
    {
      id: "hero3",
      name: "林小柏",
      en: "LIN XIAOBO",
      role: "美食力士",
      isCaptain: false,
      inOsakaTrip: true,
      avatar: "avatars/hero3.jpg",
      sprite: "sprites/hero3.gif",
      sheet: "sheets/hero3_4x4.png",
      quote: "「背心短褲輕裝上陣！從黑門市場海鮮到道頓堀章魚燒，通通交給我掃盤！」",
      flightGo: "1/21 去程示範班機 XX100（15:00 台北 ➔ 18:45 關西 T1）",
      flightBack: "1/23 回程示範班機 XX101（12:00 關西 ➔ 14:15 台北｜託運 23kg）",
      day2Group: "🟡 B 組：黑門市場早午餐與甜點巡禮，12:30 梅田會合"
    },
    {
      id: "hero4",
      name: "張小花",
      en: "ZHANG XIAOHUA",
      role: "本營應援長",
      isCaptain: false,
      inOsakaTrip: false,    // 留守應援團：免打包，可查看行程、定位並許願伴手禮！
      avatar: "avatars/hero4.jpg",
      sprite: "sprites/hero4.gif",
      sheet: "sheets/hero4_4x4.png",
      quote: "「這次在台灣大本營幫大家打氣！記得幫我看看限定伴手禮喔～」",
      flightGo: "本次未隨行（台灣本營遠端應援）",
      flightBack: "歡迎使用寶箱許願伴手禮清單！",
      day2Group: ""
    }
  ],

  // 5. 🍺 3D 酒館初始站位（對應上方每位成員的 id）
  tavernSpots: {
    hero1: { x:  0.0, z:  0.8, dir: "down" },
    hero2: { x: -4.4, z: -2.0, dir: "down" },
    hero3: { x:  4.6, z: -1.8, dir: "down" },
    hero4: { x: -9.8, z:  1.4, dir: "right" }
  },

  // 6. 🎒 預設個人隨身行李檢查清單（每位出發成員各一份）
  defaultChecklist: [
    { id: "c1", text: "🛂 有效護照（確認效期大於 6 個月）", done: false },
    { id: "c2", text: "📱 Visit Japan Web 入境＆退稅 QR Code 截圖", done: false },
    { id: "c3", text: "💳 退稅綁定信用卡 ＋ 海外回饋實體卡", done: false },
    { id: "c4", text: "💴 日圓現鈔（小吃、神社、寄物櫃用）", done: false },
    { id: "c5", text: "📶 日本 eSIM / 實體網卡", done: false },
    { id: "c6", text: "🔋 行動電源 ＋ 充電線（⚠️ 務必放隨身手提，禁託運！）", done: false },
    { id: "c7", text: "🧥 保暖外套與輕便雨具", done: false },
    { id: "c8", text: "👟 好走的運動鞋", done: false },
    { id: "c9", text: "💊 個人常備藥、腸胃藥、OK繃", done: false },
    { id: "c10", text: "🛍️ 摺疊購物袋", done: false }
  ],

  // 7. 📅 每日冒險行程（示範 3 天，可自由增減天數！）
  itineraryDays: [
    {
      day: 1,
      date: "1/21 (四)",
      title: "台灣出發 ➔ 關西機場 ➔ 入住難波示範飯店",
      hotel: "難波車站示範飯店（〒556-0000 示範地址）",
      items: ["🛂 護照", "📱 Visit Japan Web QR Code", "✈️ 電子登機證", "💳 ICOCA / 西瓜卡"],
      events: [
        { time: "12:30 - 13:00", desc: "機場櫃檯辦理報到與行李託運（每人 23kg）" },
        { time: "15:00 ➔ 18:45", desc: "搭乘去程示範班機直飛大阪關西國際機場 (KIX)" },
        { time: "19:30 - 20:15", desc: "搭乘南海電鐵至「難波站」，步行前往飯店 Check-in" },
        { time: "20:45 - 22:00", desc: "道頓堀散步吃宵夜、逛超商買隔天早餐" }
      ]
    },
    {
      day: 2,
      date: "1/22 (五)",
      title: "早鳥分組探索 ➔ 12:30 梅田會合 ➔ 夜間購物",
      hotel: "難波車站示範飯店",
      useBranch: "day2Group",  // 自動讀取每位成員的 day2Group 顯示專屬綠色任務框！
      items: ["🛂 護照（退稅必備）", "💴 日圓現鈔", "🔋 行動電源", "🛍️ 環保購物袋"],
      events: [
        { time: "09:30 - 12:00", desc: "分組自由活動（詳細路線顯示在上方你的專屬綠色分組框！）" },
        { time: "12:30 - 14:00", desc: "🤝 全員於「大阪梅田站」會合享用午餐" },
        { time: "14:15 - 17:30", desc: "梅田百貨與角色旗艦店巡禮（寶可夢中心、任天堂旗艦店等）" },
        { time: "18:30 - 21:00", desc: "晚餐慶功 ＋ 回飯店整理戰利品與秤重" }
      ]
    },
    {
      day: 3,
      date: "1/23 (六)",
      title: "飯店退房 ➔ 機場刷 KIOSK 退稅 ➔ 平安返台",
      hotel: "溫暖的家 🇹🇼",
      items: ["🛂 護照", "📱 退稅 QR Code", "🛍️ 未拆封退稅商品", "✈️ 回程電子登機證"],
      events: [
        { time: "08:30 - 09:30", desc: "辦理退房 ➔ 搭車前往關西機場第 1 航廈" },
        { time: "09:40", desc: "🚨 【重要】行李先別託運！先去出境大廳刷 KIOSK 退稅機台！" },
        { time: "12:00 起飛", desc: "✈️ 搭乘回程示範班機平安返回台灣！" }
      ]
    }
  ],

  // 8. 🧭 迷路求救頁一鍵導航據點（Google Maps 連結）
  sosPlaces: [
    {
      title: "🚉 南海難波車站 (Namba Sta.)",
      badge: "交通樞紐",
      badgeStyle: "",
      desc: "往返關西機場、市區地鐵轉乘大站",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Nankai+Namba+Station+Osaka&travelmode=transit",
      btnLabel: "🚶/🚆 導航去難波車站",
      btnClass: "sdv-btn-green"
    },
    {
      title: "🚉 大阪梅田車站 (Osaka-Umeda)",
      badge: "Day 2 會合點",
      badgeStyle: "",
      desc: "梅田百貨區與各大旗艦店集合點",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Osaka-Umeda+Station&travelmode=transit",
      btnLabel: "🚶/🚆 導航去梅田車站",
      btnClass: "sdv-btn-green"
    },
    {
      title: "🏠 下榻飯店：難波車站示範飯店",
      badge: "1/21 - 1/23",
      badgeStyle: "background:#b86f09;",
      cardBorder: "var(--gold-deep)",
      desc: "📍 〒556-0000 大阪府大阪市浪速區（請替換成您的實際飯店地址與電話）",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Namba+Osaka&travelmode=walking",
      btnLabel: "🏠 帶我回飯店",
      btnClass: "sdv-btn-gold"
    }
  ],

  // 9. ✈️ 退稅頁航班摘要
  flightNotes: [
    "<b>1/21 去程</b>：示範班機 <b>XX100</b>（15:00 台北 ➔ 18:45 關西 T1）",
    "<b>1/23 回程</b>：示範班機 <b>XX101</b>（12:00 關西 ➔ 14:15 台北，每人託運 23kg）"
  ]
};

document.documentElement.classList.add("js");

const pad = (n) => String(n).padStart(2, "0");
const $ = (s, r = document) => r.querySelector(s);
const ICON = {
  arrow: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6"/></svg>',
  out: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 18 6M9 6h9v9"/></svg>',
  play: '<svg viewBox="0 0 11 12" aria-hidden="true"><path d="M0 0l11 6L0 12z"/></svg>',
  close: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>',
};

// ===== 資料 =====
const works = [
  { t: "MotionControl廣告", en: "Motion Control Commercial", cat: "廣告影像", p: "1990s–2000s", img: "motion-control", yt: "https://youtu.be/KDQawI5qNqs", s: "以 Motion Control 技術完成的廣告影像歷年精選。軌道控制讓鏡頭每次都走同一條路，學到的是「精準可重複」。", alt: "MotionControl 廣告關鍵影格" },
  { t: "ADIDAS街頭篇", en: "ADIDAS Street", cat: "廣告影像", p: "2000s", img: "adidas-street", yt: "https://youtu.be/n7eGl6lTyX0", s: "以城市節奏與街頭視覺語言構成的廣告影像歷年精選，訓練在短時間內把一個想法說完整。", alt: "ADIDAS 街頭篇關鍵影格" },
  { t: "土地／棒球／付出", en: "Land, Baseball, Giving Campaign", cat: "Campaign", p: "2014", img: "land-baseball-giving", yt: "https://youtu.be/36pj9R_AzQY", s: "以系列化主題連結土地、棒球與付出意象的 campaign 歷年精選。", alt: "土地、棒球、付出 campaign 系列關鍵影格" },
  { t: "中國時報70年", en: "China Times 70 Years", cat: "紀錄片", p: "2020", img: "china-times-70", yt: "https://youtu.be/hsnFYbnjhFE", s: "記錄印刷現場、工藝與歷史脈絡的影像作品。學會尊重真實，也知道哪一刻值得停下鏡頭。", alt: "中國時報 70 年印刷廠紀錄關鍵影格" },
  { t: "女神放大鏡 年度舞台", en: "2025 The Stage", cat: "節目剪輯", p: "2025", img: "nvshen-year", s: "節目《女神放大鏡》2025 年度舞台：16 位演出者的舞蹈精選依季節分章，另有直式版與直式全員合輯。", v: ["nvshen-year", "nvshen-year-v", "nvshen-dance"], alt: "女神放大鏡年度舞蹈精選影格：舞者在書架布景前跳舞" },
  { t: "AIGC ALL｜60秒 TVC 精華", en: "AIGC ALL 60-second TVC Reel", cat: "AIGC Showreel", p: "2026", img: "aigc-all-60s-tvc", s: "60.1 秒、1920×1080 H.264 的可編輯 AIGC showreel，由 29 個來源與 48 個時間軸項目組成。", v: ["aigc-all-60s-tvc"], alt: "AIGC ALL｜60秒 TVC 精華關鍵影格" },
];
// kind：類型；spec：規格與完成月份；tall：直式影片
const aiVideos = [
  // MV 與音樂影片
  { id: "rewind-coast", t: "倒帶海岸線", kind: "MV", dur: "3:53", spec: "1920×1080 · 24fps · 2026-11", d: "一個雨夜，她翻出那年夏天沒沖洗的底片。SUNO 原曲，本機 Codex 出關鍵幀、ComfyUI H3 生成鏡頭，唱詞鏡以歌聲錨定對嘴；歷經三版修訂。" },
  { id: "emily-cuihua", t: "翠花的歌", kind: "MV", dur: "3:26", spec: "1920×1080 · 24fps · 2026-11", d: "艾蜜莉和虎斑貓翠花的日常：雨天相遇、窗邊午後、黃昏河濱。46 鏡、其中 11 鏡對嘴；本機 Codex 出關鍵幀、ComfyUI H3 生成鏡頭，第三版定稿。" },
  { id: "grow-up", t: "帶著他好好長大", kind: "MV", dur: "3:02", spec: "1920×1080 · 24fps · 2026-11", d: "老戲院排練廳裡，一個人一句一句回答「什麼是長大」，天亮時把小時候的自己帶出門。Suno 歌曲、虛構角色，本機 Codex 與 ComfyUI H3 製作。" },
  { id: "after-like", t: "午夜伸展台", kind: "MV", dur: "2:40", spec: "1920×1080 · 24fps · 2026-11", d: "四位虛構角色闖進假面晚宴，把歌劇院變成迪斯可伸展台，天亮開著老跑車駛向日出。本機 Codex 出關鍵幀、映格H3工作流生成與對嘴，第六版定稿；歌曲為 Suno 翻唱版本。" },
  { id: "prompt-neon", t: "Prompt之歌 鮮豔版", kind: "3D 音樂 MV", dur: "1:47", spec: "720×1280 · 30fps · 2026-11", tall: 1, d: "用一行 prompt 指揮一整串 AI 工具做出的霓虹音樂 MV。第二版改由 Gemini Omni 生成畫面，HyperFrames 接鏡頭、疊逐字歌詞並對拍點，約 144 BPM。" },
  { id: "prompt-song", t: "PROMPT Song", kind: "3D 歌詞影片", dur: "1:07", spec: "9:16 · 2026-11", tall: 1, d: "Lyria 3.5 生成的英文歌曲（138 BPM），搭配 HyperFrames 與 Three.js 製作的 3D 歌詞動態字，字型採用本機已安裝字體。" },
  // 廣告與品牌
  { id: "autumn-rap", t: "秋葉戰場 RAP", kind: "美食廣告", dur: "1:00", spec: "1920×1080 · 2026-11", d: "把一桌菜唱成擂台：女聲 RAP 對嘴演出，穿插料理特寫與動態字卡。本機 ComfyUI H3 生成，修到第九版定稿。" },
  { id: "times-profile", t: "時報資訊企業簡介", kind: "企業形象片", dur: "1:26", spec: "1920×1080 · 30fps · 2026-10", d: "86 秒的公司簡介：沿革、資料庫、新聞平台與社群數字做成動態資訊圖表，穿插實拍與生成畫面；第十二版定稿。" },
  { id: "misty-db5", t: "霧夜山路 DB5", kind: "汽車廣告", dur: "0:30", spec: "1920×1080 · 2026-10", d: "5 個 10 秒鏡頭——航拍拉遠、後方跟隨、弧移、推近揭示、搖臂升起——組成的電影感汽車短片。" },
  { id: "endcard-papercraft", t: "老馬的 AIGC 品牌片尾", kind: "品牌識別", dur: "0:10", spec: "1920×1080 · 2026-11", d: "10 秒品牌片尾。Codex 出定版畫面後把元素逐一拆圖去背，做成 2.5D 立體紙雕動態；橫式與直式共用一套素材。" },
  // 新聞與節目包裝
  { id: "p45-election", t: "2026 九合一大選開票 Promo", kind: "選舉宣傳片", dur: "0:57", spec: "1920×1080 · 30fps · 2026-11", d: "中時新聞網開票直播宣傳片：版圖變動、縣市對決到直播預告，用資訊圖卡把一場選舉說完。" },
  { id: "cny2027-open", t: "2027 羊年賀歲片頭", kind: "節慶包裝", dur: "0:14", spec: "1920×1080 · 30fps · 2026-12", d: "生肖環繞開場，紅色線稿轉成立體金字「招財進寶、富貴吉羊」。" },
  { id: "cny2027-end", t: "2027 羊年賀歲片尾", kind: "節慶包裝", dur: "0:07", spec: "1920×1080 · 30fps · 2026-12", d: "承接片頭的紅金視覺，收在「喜羊羊、祝您闔家平安」。" },
  // 短片與劇情
  { id: "newyear-2025", t: "2025 全 AI 賀歲片｜導演版", kind: "賀歲片", dur: "1:42", spec: "1920×1080 · 2025-12", d: "為 2026 春酒製作的 AI 賀歲片：吉祥物角色穿越經典電影場景，最後登上舞台唱跳。" },
  { id: "rebirth-laoma", t: "重生之老馬｜2027 賀歲短劇", kind: "賀歲短劇", dur: "1:12", spec: "1920×1080 · 24fps · 2026-12", d: "熬夜改稿累倒的導演「重生」，綁定復仇系統、遇上柳如煙，最後才發現是瀏覽器開錯頻道；用短劇網文的套路，拍成 2027 新年祝福。" },
  { id: "fifth-key", t: "THE FIFTH KEY｜第五把鑰匙", kind: "驚悚預告", dur: "1:00", spec: "1920×804 · 24fps · 2026-10", d: "一把鑰匙、一本舊登記簿與一間飯店：60 秒原創驚悚電影預告，以 Veo 重製版定稿。" },
  { id: "self-stance", t: "以自己的姿態", kind: "時尚短片", dur: "1:00", spec: "1920×1080 · 24fps · 2026-10", d: "巴士彩繪工坊裡的時尚形象短片：長焦把人物從背景切出，高調光線。本機 Codex 出關鍵幀、ComfyUI H3 生成 12 鏡。" },
  { id: "midnight-station", t: "凌晨舊車站月台", kind: "氣氛短片", dur: "0:30", spec: "1920×1080 · 24fps · 2026-11", d: "第一人稱走過凌晨的木造老車站：三段 H3 影片以尾格接首幀，接成一個連續鏡頭，現場聲配鋼琴。" },
  { id: "kungfu-30", t: "功夫少女｜30 秒導演版", kind: "動作短片", dur: "0:30", spec: "21:9 · 2026-06", d: "戴眼鏡的少女在古寺裡以大毛筆當兵器，墨痕隨招式劃開空間。" },
  { id: "taichi", t: "太極", kind: "單人短片", dur: "0:15", spec: "1920×1080 · 24fps · 2026-07", d: "黃昏草原上的一套太極，全景身形與手部特寫交錯。" },
  { id: "summer-sup", t: "夏日 SUP", kind: "生活形象短片", dur: "0:15", spec: "21:9 · 2026-06", d: "熱帶海灘的立槳衝浪：從沙灘整裝、下水到滑向海面。" },
  { id: "dad-three", t: "老爹｜人生三段", kind: "紀念短片", dur: "0:15", spec: "1920×1080 · 24fps · 2026-06", d: "三個人生階段的身影在雲端相遇、握手、並肩。" },
  { id: "kungfu-demo", t: "功夫少女｜展示片段", kind: "角色短片", dur: "0:15", spec: "9:16 · 24fps · 2026-06", tall: 1, d: "角色設定展示：服裝、毛筆兵器與起手式。" },
  { id: "shop-fashion", t: "店商服飾測試展示", kind: "服飾展示短片", dur: "0:15", spec: "9:16 · 24fps · 2026-06", tall: 1, d: "白色羽絨外套與機能褲的店商服飾展示：鞋款、拉鍊、釦環與飾品特寫，穿插全身與臉部鏡頭，在白色空間裡呈現材質與版型。" },
  // 技法展示與動態設計
  { id: "knowledge104", t: "老馬知識宇宙｜一部片的誕生", kind: "Showreel", dur: "1:44", spec: "1920×1080 · 30fps · 2026-12", d: "從一張草圖到一部成片：走過百人影像資料庫、角色素材、選角導演台、鏡頭技法庫、本機 H3 出片、雲端提示詞知識庫、動態效果圖鑑與百寶格。" },
  { id: "taxi-75", t: "北北基桃宜高頻認路｜計程車考照 75 地點", kind: "3D 城市飛行教學片", dur: "10:40", spec: "1920×1080 · 60fps · 2026-12", d: "從北北基宜桃歷屆考題挑出出題 3 次以上的 75 個地點，依臺北、新北、基隆、宜蘭、桃園的順序飛過；橘線標出答案所在的道路，資訊卡列出原題與官方答案。以 OpenStreetMap 建城，程式控制鏡頭逐格渲染。" },
  { id: "six-cities", t: "台灣六都一鏡到底｜線框城市", kind: "動態設計", dur: "3:00", spec: "1920×1080 · 60fps · 2026-12", d: "用 OpenStreetMap 開放資料建出台北、新北、桃園、台中、台南、高雄的黑底線框 3D 城市，鏡頭貼著街道低飛、穿過捷運隧道、繞過地標，一鏡到底接成一支片，附中英字幕。" },
  { id: "ai-edit-ep1", t: "養一個自己的剪輯助理｜系列 10 集（持續更新）", kind: "教學系列", dur: "3:52", spec: "1920×1080 · 30fps · 2026-12", d: "教學系列共 10 集，持續更新中；這裡播第 1 集「給我 4 分鐘，教會你 AI 自動剪輯流程」：認識助理、找工具、講清楚、看它剪一次、讓它記住；ffmpeg、Python、Git、Whisper、auto-editor 五個工具貼給 AI 代理自動安裝。" },
  { id: "technique-showreel", t: "技法庫 DEMO SHOWREEL", kind: "Showreel", dur: "3:00", spec: "1920×1080 · 24fps · 2026-11", d: "三分鐘走完八個章節的鏡頭技法：29 段、46 支全幅示範片，HyperFrames 編排，Lyria 配樂 120 BPM。" },
  { id: "mix60", t: "Pony's AIGC MELIES｜60 秒特效預告", kind: "Showreel", dur: "1:00", spec: "1920×1080 · 24fps · 2026-11", d: "30 支知識庫混合應用案例，剪成 120 BPM 的卡點預告：3D 星空隧道開場、穿越 56 片漂浮影像長廊、立方體與翻牌等 3D 轉場、旋轉木馬收尾；鼓組由程式嚴格對齊拍點。" },
  { id: "beatcut30", t: "電影感卡點混剪", kind: "卡點混剪", dur: "0:30", spec: "1920×1080 · 2026-11", d: "從一隻眼睛到整個世界：22 支技法片段依 128 BPM 卡點剪接，全部做過防閃爍放大。" },
  { id: "storyboard-first", t: "先寫分鏡再動手", kind: "動態設計", dur: "0:30", spec: "1920×1080 · 2026-10", d: "用程式繪製的 30 秒含聲音短片，說明「先分鏡、後製作」的工作習慣；畫面與聲音共用同一份時間表。" },
  { id: "election", t: "六都市長選舉｜藍綠擺盪", kind: "數據影片", dur: "1:30", spec: "1920×1080 · 2026-10", d: "以 HyperFrames 與 Blender 製作的數據影片，把歷屆六都選舉結果轉成立體、可讀的資訊動畫；數字以公開資料為準。" },
  { id: "campground", t: "營地 3D 場景", kind: "3D 場景", dur: "0:12", spec: "1920×1080 · 30fps · 2026-11", d: "用開源低面數模型（Polyfork，CC BY 4.0）在瀏覽器裡搭出湖邊營地，鏡頭從湖面一路拉到俯瞰。Three.js 與 HyperFrames。" },
  { id: "portfolio-reel", t: "老馬作品集混剪｜一個人的片廠", kind: "Showreel", dur: "1:00", spec: "1920×1080 · 30fps · 2026-11", d: "一個取景框貫穿全片，把品牌片、劇情片、直式短影音與 MV 的片段剪成 60 秒作品集。" },
  { id: "deoj-intro", t: "老馬自介片｜手法仿效練習", kind: "動態設計", dur: "0:23", spec: "1920×1080 · 30fps · 2026-11", d: "學參考短片的手法做自己的自介：打字、描線剪影、開關與數字跳動。HyperFrames 製作。" },
  { id: "codex-talk", t: "老馬口播：我怎麼用 AI 做影片", kind: "直式口播", dur: "1:00", spec: "1080×1920 · 30fps · 2026-11", tall: 1, d: "介紹自己的分工流程：Claude Code 剪輯、Codex 生圖、本機映格H3工作流做對嘴鏡。" },
  { id: "card-tour", t: "卡片導覽範本｜AIGC 工作台", kind: "直式動態設計", dur: "0:28", spec: "1080×1920 · 30fps · 2026-11", tall: 1, d: "一個連續的虛擬鏡頭逛產品頁與四張數據卡，數字由腳本從檔案讀出。" },
  { id: "cam-test", t: "運鏡測試", kind: "直式測試", dur: "0:10", spec: "1080×1920 · 60fps · 2026-08", tall: 1, d: "辦公室情境的直式運鏡測試。" },
];

// 歷年作品頁的可播放影片（不列在 AI 作品頁）
const clips = [
  { id: "nvshen-year", t: "女神放大鏡｜2025 年度舞蹈精選", kind: "節目剪輯", dur: "4:45", spec: "1920×1080 · 30fps", d: "16 位演出者的年度舞台精選，依季節分章，搭配章名卡、姓名字卡與慢動作回放。" },
  { id: "nvshen-year-v", t: "女神放大鏡｜年度舞蹈精選直式版", kind: "直式版", dur: "2:40", spec: "1080×1920 · 30fps", tall: 1, d: "年度舞蹈精選的直式剪輯版本。" },
  { id: "nvshen-dance", t: "女神放大鏡｜全員舞蹈合輯", kind: "直式合輯", dur: "1:38", spec: "1080×1920 · 30fps", tall: 1, d: "16 位演出者接力的直式舞蹈合輯。" },
  { id: "aigc-all-60s-tvc", t: "AIGC ALL｜60 秒 TVC 精華", kind: "AIGC Showreel", dur: "1:00", spec: "1920×1080 · 30fps · 2026-08", d: "60 秒的 AIGC 成果精華。" },
];
const allVideos = aiVideos.concat(clips);

// ===== 頁籤列／封底 =====
const here = location.pathname.split("/").pop() || "index.html";
// 色頁順序依劇本改稿慣例：白、藍、粉紅、黃、綠
const nav = [["index.html", "首頁", "white"], ["ai-works.html", "AI 作品", "blue"], ["toolkit.html", "導演知識庫", "pink"], ["works.html", "歷年作品", "yellow"], ["about.html", "經歷與方法", "green"]];
const hdr = $("#site-header");
if (hdr) hdr.outerHTML = `
<header class="mast">
  <a class="mark" href="index.html" aria-label="Pony Ma／馬樹立 首頁"><b>PONY MA</b><span>馬樹立</span></a>
  <nav aria-label="主要導覽"><ul class="tabs">
    ${nav.map(([h, l, c]) => `<li><a href="${h}" style="--c:var(--${c})"${h === here ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}
    <li><a class="tab-contact" href="#contact">聯絡</a></li>
  </ul></nav>
</header>`;
const ftr = $("#site-footer");
if (ftr) ftr.outerHTML = `
<footer class="back" id="contact" aria-labelledby="contact-title">
  <div class="wrap back-in">
    <h2 id="contact-title"><span class="ph">讓影像判斷與系統能力，</span><span class="ph">進入你的下一個製作現場。</span></h2>
    <div class="back-links">
      <a class="btn" href="mailto:pony6832@gmail.com">寄信談合作 ${ICON.arrow}</a>
      <button class="tlink" type="button" onclick="window.print()">存成 PDF 或列印 ${ICON.arrow}</button>
    </div>
  </div>
  <div class="wrap colophon">
    <span>Pony Ma／馬樹立 · 台灣／台北 · 專業合作與團隊機會</span>
    <span>色頁依劇本改稿的順序：<i style="background:var(--white)"></i>白<i style="background:var(--blue)"></i>藍<i style="background:var(--pink)"></i>粉紅<i style="background:var(--yellow)"></i>黃<i style="background:var(--green)"></i>綠</span>
  </div>
</footer>
<dialog id="vdlg" class="vdlg" aria-label="影片播放">
  <form method="dialog"><button class="close" aria-label="關閉">${ICON.close}</button></form>
  <video id="vplayer" controls playsinline preload="none"></video>
  <div class="vmeta"><h3 id="vTitle"></h3><p class="credit" id="vTag"></p><p id="vDesc"></p></div>
</dialog>`;

// ===== 圖版（影片） =====
const credit = (v) => `${v.kind}　${v.spec}`;
const plate = (v, cls = "") => `
  <button class="plate ${cls}" type="button" data-v="${v.id}" aria-label="播放：${v.t}">
    <span class="shot"><img src="media/${v.id}.jpg" alt="${v.t} 影格" loading="lazy" decoding="async"><span class="playmark">${ICON.play}${v.dur}</span></span>
    <span class="cap"><b>${v.t}</b><span class="credit">${credit(v)}</span><span class="desc">${v.d}</span></span>
  </button>`;
document.querySelectorAll("[data-videos]").forEach((box) => {
  const cls = (box.dataset.cls || "").split(",");
  box.insertAdjacentHTML("beforeend", box.dataset.videos.split(",").map((id, i) => plate(aiVideos.find((v) => v.id === id.trim()), (cls[i] || "").trim())).join(""));
});
// 靜態寫在頁面上的播放鈕（封面、跨頁）也走同一個放映視窗
document.querySelectorAll("[data-fill]").forEach((el) => {
  const v = aiVideos.find((x) => x.id === el.dataset.fill);
  el.querySelectorAll("[data-f]").forEach((n) => (n.textContent = { t: v.t, dur: v.dur, credit: credit(v), d: v.d, kind: v.kind, spec: v.spec }[n.dataset.f]));
});
const vd = $("#vdlg");
if (vd) {
  const vp = $("#vplayer");
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-v]");
    if (!c) return;
    const v = allVideos.find((x) => x.id === c.dataset.v);
    vd.classList.toggle("tallv", !!v.tall);
    vp.poster = `media/${v.id}.jpg`; vp.src = `media/${v.id}.mp4`;
    $("#vTag").textContent = `${credit(v)} · ${v.dur}`; $("#vTitle").textContent = v.t; $("#vDesc").textContent = v.d;
    vd.showModal(); vp.play().catch(() => {});
  });
  vd.addEventListener("close", () => { vp.pause(); vp.removeAttribute("src"); vp.load(); });
  vd.addEventListener("click", (e) => { if (e.target === vd) vd.close(); });
}

// 靜音循環的小影片：進入畫面才播放
const mio = new IntersectionObserver((es) => es.forEach((en) => { const v = en.target; if (en.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: 0.3 });
document.querySelectorAll("video[data-loop]").forEach((v) => mio.observe(v));

addEventListener("beforeprint", () => document.querySelectorAll(".case").forEach((d) => (d.open = true)));

const cases = [
  { t: "Media Catalog Agent", p: "建立可恢復的本機媒體盤點與人工審核流程。", w: "整理媒體清冊、SQLite 狀態與 Excel 人工審核節點。", e: "本機媒體清冊、SQLite、Excel 人工審核與中斷恢復", b: "來源媒體不移動，不公開私人素材" },
  { t: "AI Video Analyzer Pro", p: "將長影片轉為可供人工篩選的剪輯候選。", w: "長影片切段、字幕、摘要、EDL 與短影音候選整理。", e: "長影片切段、字幕、摘要、EDL 與短影音候選", b: "候選需人工審核" },
  { t: "AI News Agent V1", p: "將多個新聞來源整理為可閱讀的本機看板。", w: "RSS／Atom 聚合、去重、規則式評分與本機看板。", e: "RSS／Atom 聚合、去重、規則式評分與本機看板", b: "不宣稱合成資料是真實流量" },
  { t: "AI Video Learning Mentor", p: "將 AI 影像學習轉為可診斷與可執行的製作流程。", w: "以課程、診斷、分鏡與製作流程進行脫敏案例整理。", e: "脫敏案例；課程、診斷、分鏡與製作流程", b: "私人專案，只呈現脫敏後的方法" },
];

// AI 實作案例
$("#cases").innerHTML = cases.map((c, i) => `
  <details class="case"${i === 0 ? " open" : ""}>
    <summary><h3>${c.t}</h3><p>${c.p}</p><span class="plus" aria-hidden="true"></span></summary>
    <div class="body"><dl>
      <div><dt>流程</dt><dd>${c.w}</dd></div>
      <div><dt>證據</dt><dd>${c.e}</dd></div>
      <div><dt>邊界</dt><dd>${c.b}</dd></div>
    </dl></div>
  </details>`).join("");

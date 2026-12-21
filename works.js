// 歷年作品：一件一個跨頁，圖與文左右交替
// 有 v 的作品：圖版可播放第一支，其餘版本用文字鈕
const clip = (id) => allVideos.find((x) => x.id === id);
const still = (w, i) => `<img src="assets/${w.img}.webp" alt="${w.alt}" width="1600" height="900" loading="${i < 1 ? "eager" : "lazy"}" decoding="async">`;
$("#works-list").innerHTML = works.map((w, i) => `
  <article class="work">
    <figure>${w.v ? `<button class="reel" type="button" data-v="${w.v[0]}" aria-label="播放：${clip(w.v[0]).t}">${still(w, i)}<span class="playmark">${ICON.play}${clip(w.v[0]).dur}</span></button>` : still(w, i)}</figure>
    <div>
      <p class="yr">${w.p}</p>
      <h3>${w.t}</h3>
      <p class="en" lang="en">${w.en} · ${w.cat}</p>
      <p>${w.s}</p>${(w.v || []).slice(1).map((id) => `
      <button class="more" type="button" data-v="${id}">播放${clip(id).kind}（${clip(id).dur}）</button>`).join("")}${w.yt ? `
      <a class="more" href="${w.yt}" target="_blank" rel="noopener">在 YouTube 觀看 ↗</a>` : ""}
    </div>
  </article>`).join("");

(function () {
  const items = window.PORTFOLIO || [];
  const grid = document.getElementById("grid");
  const filters = document.querySelector(".filters");
  document.getElementById("year").textContent = new Date().getFullYear();

  // cards
  items.forEach((v, i) => {
    const el = document.createElement("article");
    el.className = "item";
    el.dataset.cat = v.category;
    el.innerHTML = `
      <div class="phone">
        <video muted loop playsinline preload="none" poster="${v.poster}" data-src="${v.file}"></video>
        <span class="play" aria-hidden="true">▶</span>
      </div>
      <div class="meta">
        <div class="row"><h3></h3><span class="cat"></span></div>
        <p></p>
      </div>`;
    el.querySelector("h3").textContent = v.title;
    el.querySelector(".cat").textContent = `${v.category} · ${v.length}`;
    el.querySelector(".meta p").textContent = v.note;
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", `Play ${v.title}`);
    el.addEventListener("click", () => openPlayer(v));
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPlayer(v); } });
    grid.appendChild(el);
  });

  // filters (built from the categories in videos.js)
  const cats = ["All", ...new Set(items.map((v) => v.category))];
  cats.forEach((c, i) => {
    const b = document.createElement("button");
    b.textContent = c;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", i === 0 ? "true" : "false");
    b.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", "false"));
      b.setAttribute("aria-selected", "true");
      grid.querySelectorAll(".item").forEach((it) => { it.hidden = !(c === "All" || it.dataset.cat === c); });
    });
    filters.appendChild(b);
  });
  if (cats.length <= 2) filters.style.display = "none";

  // play muted previews only while on screen
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      const vid = target.querySelector("video");
      if (isIntersecting) {
        target.classList.add("in");
        if (!vid.src) vid.src = vid.dataset.src;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, { threshold: 0.35 });
  grid.querySelectorAll(".item").forEach((it) => io.observe(it));

  // full player with sound
  const player = document.getElementById("player");
  const pv = document.getElementById("player-video");
  function openPlayer(v) {
    pv.src = v.file;
    pv.poster = v.poster;
    document.getElementById("player-title").textContent = v.title;
    document.getElementById("player-note").textContent = v.note;
    document.getElementById("player-tools").textContent = v.tools || "";
    player.hidden = false;
    document.body.style.overflow = "hidden";
    pv.muted = false;
    pv.play().catch(() => {});
  }
  function closePlayer() {
    pv.pause();
    pv.removeAttribute("src");
    pv.load();
    player.hidden = true;
    document.body.style.overflow = "";
  }
  player.querySelector(".close").addEventListener("click", closePlayer);
  player.addEventListener("click", (e) => { if (e.target === player) closePlayer(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !player.hidden) closePlayer(); });
})();

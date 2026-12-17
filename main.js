/* =========================================================
   網站版面。內容與設計設定都在 content.json，
   用後台（app.pagescms.org）修改即可，不需要改這個檔案。
   ========================================================= */
(function () {
  let DATA;
  const PAGE = document.body.dataset.page;

  /* ---------- 小工具 ---------- */
  const pad = n => String(n).padStart(2, "0");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = p => esc(String(p || "").replace(/^\/+/, ""));   // 後台存的是 /images/... ，轉成相對路徑
  const T = (v, tag = "span", cls = "") => (v === "" || v == null) ? "" : `<${tag} class="${cls}">${esc(v)}</${tag}>`;
  const img = (p, alt = "") => p
    ? `<img src="${src(p)}" alt="${esc(alt)}" loading="lazy" onerror="this.outerHTML='<div class=ph><span><b>找不到圖片</b>'+this.getAttribute('src')+'</span></div>'">`
    : `<div class="ph"><span><b>尚未放圖片</b></span></div>`;
  const visible = () => (DATA.projects || []).filter(p => !p.hidden);
  const link = p => `project.html#${encodeURIComponent(p.slug)}`;

  /* ---------- 設計設定 ---------- */
  function applyTheme() {
    const th = DATA.theme || {};
    const root = document.documentElement;
    document.body.classList.toggle("theme-light", th.mode === "light");
    if (/^#[0-9a-f]{3,8}$/i.test(th.accent || "")) root.style.setProperty("--accent", th.accent);
    const fonts = [th.displayFont, th.bodyFont].filter(f => /^[A-Za-z0-9 ]+$/.test(f || ""));
    if (fonts.length) {
      const l = document.createElement("link"); l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?" + [...new Set(fonts)].map(f => "family=" + f.replace(/ /g, "+") + ":wght@300;400;500;600;700;800").join("&") + "&display=swap";
      document.head.appendChild(l);
    }
    if (/^[A-Za-z0-9 ]+$/.test(th.displayFont || "")) root.style.setProperty("--display", `"${th.displayFont}", "Noto Sans TC", sans-serif`);
    if (/^[A-Za-z0-9 ]+$/.test(th.bodyFont || "")) root.style.setProperty("--font", `"${th.bodyFont}", "Noto Sans TC", system-ui, sans-serif`);
    const cols = ["1", "2", "3"].includes(String(th.gridColumns)) ? String(th.gridColumns) : "2";
    root.style.setProperty("--cols", cols);
    document.body.classList.add("cols-" + cols);
    document.title = document.title.replace("{name}", DATA.site.nameZh + " " + DATA.site.nameEn);
  }

  /* ---------- 導覽列 / 頁尾 ---------- */
  const nav = () => `<nav class="nav">
      <a class="logo" href="index.html">${esc(DATA.site.logo)}<span>${esc(DATA.site.nameEn)}</span></a>
      <ul>
        <li><a href="index.html#work" class="${PAGE === "home" || PAGE === "project" ? "active" : ""}">Work</a></li>
        <li><a href="about.html" class="${PAGE === "about" ? "active" : ""}">About</a></li>
        <li><a href="contact.html" class="${PAGE === "contact" ? "active" : ""}">Contact</a></li>
      </ul>
    </nav>`;
  const footer = () => `<footer>
      <span>© ${esc(DATA.site.year)} by ${esc(DATA.site.nameZh)} ${esc(DATA.site.nameEn)}</span>
      <a href="#" data-top>↑ Back to Top</a>
    </footer>`;

  /* ---------- 首頁 ---------- */
  function home() {
    const s = DATA.site, th = DATA.theme || {}, ps = visible();
    const mq = s.marquee || [];
    const cards = ps.map((p, i) => `<a class="card reveal" href="${link(p)}">
        <div class="media">
          <span class="num">${pad(i + 1)} / ${pad(ps.length)}</span>
          ${img(p.cover, p.title)}
          <span class="arrow">→</span>
        </div>
        <div class="meta">
          <h3>${esc(p.titleZh)}<small>${esc(p.title)}</small></h3>
          <span class="tag">${esc(p.category)} · ${esc(p.year)}</span>
        </div>
      </a>`).join("");
    const stats = (s.stats || []).map(st => `<div class="stat reveal">${T(st.value, "strong")}${T(st.label, "p", "pre")}</div>`).join("");

    return `<section class="hero">
        <div class="hero-bg-text">${esc(s.logo)}</div>
        <div class="hero-grid">
          <h1 class="reveal">${T(s.greeting, "span", "greet")}<br><em>${esc(s.nameEn)}</em></h1>
          <div class="intro reveal">
            <span class="label">About</span>
            ${T(s.roles, "p", "pre roles")}
            ${T(s.intro, "p")}
            <a class="link" href="about.html">More about me →</a>
          </div>
        </div>
        <div class="hero-foot">
          <span>PORTFOLIO 2021 — ${esc(s.year)}</span>
          <a href="#work" class="scroll-cue" data-work><i></i> SCROLL</a>
        </div>
      </section>
      ${th.showMarquee !== false && mq.length ? `<div class="marquee"><div class="marquee-track">${[...mq, ...mq].map(m => `<span>${esc(m)}</span>`).join("")}</div></div>` : ""}
      ${th.showStats !== false && stats ? `<section class="stats">${stats}</section>` : ""}
      <section class="section" id="work">
        <div class="section-head">
          <h2 class="reveal">Work</h2>
          <span class="label">${pad(ps.length)} Projects</span>
        </div>
        <div class="grid">${cards}</div>
        ${s.portfolioPdf ? `<div class="center"><a class="btn" href="${src(s.portfolioPdf)}" target="_blank">下載完整作品集 PDF <span>→</span></a></div>` : ""}
      </section>`;
  }

  /* ---------- 作品頁 ---------- */
  function project() {
    const ps = visible();
    const slug = decodeURIComponent(location.hash.slice(1)) || new URLSearchParams(location.search).get("p");
    const p = ps.find(x => x.slug === slug) || ps[0];
    if (!p) return `<section class="p-hero"><h1>No project</h1></section>`;
    const pos = ps.indexOf(p), next = ps[(pos + 1) % ps.length];
    document.title = `${p.titleZh} ${p.title} — ${DATA.site.nameZh}`;
    const meta = [["Year", "year"], ["Context", "context"], ["Designer", "designer"], ["Role", "role"]]
      .filter(([, k]) => p[k]).map(([l, k]) => `<div><span class="label">${l}</span>${T(p[k], "div", "v pre")}</div>`).join("");
    const hl = (p.highlights || []).map((h, i) => `<div class="hl reveal">
        <span class="hl-num">${pad(i + 1)}</span>${T(h.t, "h4")}${T(h.d, "p")}</div>`).join("");
    const others = ps.filter(x => x !== p).map(o => `<a href="${link(o)}">
        <div class="media">${img(o.cover, o.title)}</div>
        <p>${esc(o.titleZh)}<small>${esc(o.year)}</small></p></a>`).join("");

    return `<section class="p-hero">
        <div class="big-num">${pad(pos + 1)}</div>
        <span class="label">Project ${pad(pos + 1)} · ${esc(p.category)}</span>
        <h1 class="reveal">${esc(p.titleZh)}</h1>
        <p class="sub reveal">${esc(p.title)}${p.subtitle ? " — " + esc(p.subtitle) : ""}</p>
        ${p.award ? `<div class="award reveal">★ ${T(p.award, "span", "pre")}</div>` : ""}
      </section>
      <div class="p-meta">${meta}</div>
      <div class="p-cover reveal">${img(p.cover, p.title)}</div>
      <section class="p-overview">
        <span class="label">Overview</span>
        <div>${T(p.summary, "p", "lead reveal")}${T(p.summaryEn, "p", "en reveal")}</div>
      </section>
      ${hl ? `<section class="hls"><span class="label">Process</span><div class="hl-grid">${hl}</div></section>` : ""}
      ${(p.images || []).length ? `<div class="stack"><span class="label stack-label">Portfolio Pages</span>${p.images.map(s => `<figure>${img(s, p.title)}</figure>`).join("")}</div>` : ""}
      ${ps.length > 1 ? `<a class="next" href="${link(next)}"><span class="label">Next Project</span><strong>${esc(next.titleZh)}</strong></a>` : ""}
      ${others ? `<section class="also"><span class="label">You may also like</span><div class="also-row">${others}</div></section>` : ""}`;
  }

  /* ---------- About ---------- */
  function about() {
    const a = DATA.about || {}, s = DATA.site;
    const list = (key, title) => (a[key] || []).length ? `<div class="cv-block reveal"><span class="label">${title}</span>
        ${a[key].map(it => `<div class="cv-item">${T(it.when, "span", "when")}<div>${T(it.title, "h4")}${T(it.desc, "p", "pre")}</div></div>`).join("")}
      </div>` : "";
    const chips = (key, title) => (a[key] || []).length ? `<div class="cv-block reveal"><span class="label">${title}</span>
        <div class="chips">${a[key].map(c => T(c, "span", "chip")).join("")}</div></div>` : "";
    return `<section class="about-hero">
        <div class="portrait reveal">${img(a.portrait, s.nameEn)}</div>
        <div class="about-text">
          <span class="label">About me</span>
          <h1 class="reveal">${esc(s.nameZh)}<br><span>${esc(s.nameEn)}</span></h1>
          ${T(a.headline, "p", "headline")}
          ${T(a.text, "p", "lead pre")}
          <div class="btns">
            ${s.resumePdf ? `<a class="btn" href="${src(s.resumePdf)}" target="_blank">下載履歷 Resume <span>→</span></a>` : ""}
            <a class="btn ghost" href="contact.html">Contact <span>→</span></a>
          </div>
        </div>
      </section>
      <section class="cv">
        ${list("experience", "Design Experience")}${list("education", "Education")}
        ${list("awards", "Awards")}${list("leadership", "Leadership")}
        ${list("activities", "Selected Activities")}
        ${chips("software", "Software Skills")}${chips("certifications", "Certifications")}
      </section>`;
  }

  /* ---------- Contact ---------- */
  function contact() {
    const s = DATA.site;
    const item = (label, v, href) => v ? `<div><span class="label">${label}</span>${href ? `<a class="v" href="${href}">${esc(v)}</a>` : T(v, "div", "v")}</div>` : "";
    return `<section class="contact">
        <div><span class="label">Get in touch</span><h1 class="reveal">Let's<br>talk.</h1></div>
        <div class="contact-grid">
          ${item("Email", s.email, s.email && "mailto:" + esc(s.email))}
          ${item("Phone", s.phone, s.phone && "tel:" + esc(String(s.phone).replace(/[^+\d]/g, "")))}
          ${item("Based in", s.location)}
        </div>
      </section>`;
  }

  /* ---------- 繪製 ---------- */
  function render() {
    const body = { home, project, about, contact }[PAGE]();
    document.getElementById("app").innerHTML = nav() + `<main>${body}</main>` + footer();
    document.body.classList.toggle("light", PAGE === "contact");
    initReveal();
  }
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(en => en.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
    els.forEach(e => io.observe(e));
  }

  document.addEventListener("click", e => {
    if (e.target.closest("[data-top]")) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); }
    if (e.target.closest("[data-work]")) { e.preventDefault(); document.getElementById("work").scrollIntoView({ behavior: "smooth" }); }
  });
  addEventListener("hashchange", () => { if (PAGE === "project") { render(); scrollTo(0, 0); } });

  fetch("content.json", { cache: "no-cache" })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => { DATA = d; applyTheme(); render(); })
    .catch(() => {
      document.getElementById("app").innerHTML = `<div class="loadfail"><b>內容載入失敗</b><p>請用網站網址開啟（例如 https://你的帳號.github.io/…）。直接雙擊 HTML 檔案時，瀏覽器不允許讀取 content.json。</p></div>`;
    });
})();

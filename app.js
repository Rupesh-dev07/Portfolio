(() => {
  const SITE = window.SITE || {};
  const GAMES = (window.GAMES || []).filter((g) => g && g.title);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Site info ---------- */
  document.title = `${SITE.name || "My"} — Game Portfolio`;
  $("brand-name").textContent = SITE.name || "Portfolio";
  $("hero-name").textContent = SITE.name || "a game developer";
  $("hero-location").textContent = SITE.location ? `📍 ${SITE.location}` : "";
  $("education").textContent = SITE.education || "";
  $("hero-role").textContent = SITE.role || "Game Developer";
  $("hero-tagline").textContent = SITE.tagline || "";
  $("about-text").textContent = SITE.about || "";
  $("footer-name").textContent = SITE.name || "";
  $("year").textContent = new Date().getFullYear();
  $("skills").innerHTML = (SITE.skills || []).map((g) =>
    `<div class="skill-row"><span>${esc(g.group)}</span><ul class="chips">${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");

  /* ---------- Experience ---------- */
  $("timeline").innerHTML = (SITE.experience || []).map((x) => `
    <li>
      <div class="tl-head">
        <div><h3>${esc(x.role)}</h3><p class="company">${esc(x.company)}${x.location ? ` · ${esc(x.location)}` : ""}</p></div>
        <span class="period">${esc(x.period)}</span>
      </div>
      <ul class="points">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </li>`).join("");
  const cp = SITE.currentProject;
  if (cp) $("current").innerHTML = `
    <p class="eyebrow"><span class="live-dot"></span>Currently building</p>
    <h3>${esc(cp.title)}</h3>
    <ul class="points">${cp.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;
  else $("current").remove();

  const L = SITE.links || {};
  const linkDefs = [
    [L.email && `mailto:${L.email}`, `✉ ${L.email}`],
    [L.phone && `tel:${L.phone.replace(/\s/g, "")}`, `☎ ${L.phone}`],
    [L.resume, "⬇ Résumé (PDF)"],
    [L.github, "GitHub"],
    [L.linkedin, "LinkedIn"],
  ].filter(([href]) => href);
  if (L.resume) $("hero-resume").href = L.resume; else $("hero-resume").remove();
  $("links").innerHTML = linkDefs.length
    ? linkDefs.map(([href, label], i) => `<a class="btn ${i === 0 ? "btn-primary" : "btn-ghost"}" href="${esc(href)}"${/^(mailto|tel):/.test(href) ? "" : ` target="_blank" rel="noopener"`}>${esc(label)}</a>`).join("")
    : `<p class="meta">Add your email and social links in <code>config.js</code>.</p>`;

  /* ---------- Stats ---------- */
  const genres = [...new Set(GAMES.map((g) => g.genre).filter(Boolean))];
  const templates = GAMES.filter((g) => g.template).length;
  const stats = [...(SITE.stats || []), { value: GAMES.length - templates, label: "Games built" }];
  if (templates) stats.push({ value: templates, label: "Templates customized" });
  $("stats").innerHTML = stats.map((x) => `<div><dt>${esc(x.value)}</dt><dd>${esc(x.label)}</dd></div>`).join("");

  /* ---------- Generated covers ---------- */
  const PALETTES = [
    ["#ff9a3c", "#ff3c7d"], ["#3cc8ff", "#6a3cff"], ["#36d399", "#1e7f9e"],
    ["#ffd23c", "#ff6a3c"], ["#c13cff", "#ff3cb4"], ["#3c7dff", "#3cffe1"],
  ];
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7);
  const initials = (t) => t.replace(/^the\s+/i, "").split(/\s+/).map((w) => w[0]).join("").slice(0, 3).toUpperCase();
  function cover(g) {
    if (g.thumbnail) return `<img src="${esc(g.thumbnail)}" alt="${esc(g.title)} logo" loading="lazy">`;
    const [a, b] = PALETTES[Math.abs(hash(g.title)) % PALETTES.length];
    return `<div class="cover" style="background:radial-gradient(circle at 30% 20%, rgba(255,255,255,.25), transparent 50%), linear-gradient(160deg, ${a}, ${b})">
      <span class="cover-icon">${g.icon ? esc(g.icon) : esc(initials(g.title))}</span>
      <span class="cover-title">${esc(g.title)}</span>
    </div>`;
  }

  /* ---------- Grid ---------- */
  const sorted = GAMES.map((g, i) => ({ ...g, _i: i })).sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a._i - b._i);
  let genre = "All";
  let query = "";

  $("filters").innerHTML = ["All", ...genres]
    .map((g) => `<button class="filter${g === "All" ? " active" : ""}" data-genre="${esc(g)}" role="tab">${esc(g)}</button>`)
    .join("");
  $("filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    genre = btn.dataset.genre;
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
    render();
  });
  $("search").addEventListener("input", (e) => { query = e.target.value.trim().toLowerCase(); render(); });

  function render() {
    const list = sorted.filter((g) =>
      (genre === "All" || g.genre === genre) &&
      (!query || [g.title, g.genre, g.engine, g.description, ...(g.tags || [])].join(" ").toLowerCase().includes(query))
    );
    $("empty").hidden = list.length > 0;
    $("game-grid").innerHTML = list.map((g, n) => `
      <article class="card${g.featured ? " featured" : ""}" style="animation-delay:${n * 60}ms">
        <div class="thumb" ${g.url ? `data-play="${g._i}"` : ""}>
          ${cover(g)}
          ${g.url ? `<div class="play-overlay"><span>▶</span></div>` : ""}
        </div>
        <div class="card-body">
          <div class="badges">
            ${g.featured ? `<span class="badge star">★ Featured</span>` : ""}
            ${g.template ? `<span class="badge template" title="Built on a purchased Construct template that I customized">Customized template</span>` : ""}
            ${g.url ? "" : `<span class="badge soon">Coming soon</span>`}
          </div>
          <div class="card-top">
            <h3>${esc(g.title)}</h3>
            <span class="meta">${esc([g.engine, g.year].filter(Boolean).join(" · "))}</span>
          </div>
          <p>${esc(g.description)}</p>
          <ul class="chips">${(g.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <div class="card-actions">
            <button class="btn btn-primary" ${g.url ? `data-play="${g._i}"` : "disabled"}>${g.url ? (g.external ? "▶ Play demo ↗" : "▶ Play") : "Coming soon"}</button>
            ${g.source ? `<a class="btn btn-ghost" href="${esc(g.source)}" target="_blank" rel="noopener">Source</a>` : ""}
          </div>
        </div>
      </article>`).join("");
  }
  render();

  /* ---------- Player modal ---------- */
  const modal = $("player"), frame = $("player-frame");
  $("game-grid").addEventListener("click", (e) => {
    const el = e.target.closest("[data-play]");
    if (el) openGame(GAMES[+el.dataset.play]);
  });
  function openGame(g) {
    if (g.external) { window.open(g.url, "_blank", "noopener"); return; }
    $("player-title").textContent = g.title;
    $("player-newtab").href = g.url;
    frame.src = g.url;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    frame.focus();
  }
  function closeGame() {
    if (document.fullscreenElement) document.exitFullscreen();
    modal.hidden = true;
    frame.src = "about:blank";
    document.body.style.overflow = "";
  }
  $("player-close").addEventListener("click", closeGame);
  $("player-fs").addEventListener("click", () => frame.requestFullscreen?.());
  modal.addEventListener("click", (e) => { if (e.target === modal) closeGame(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden && !document.fullscreenElement) closeGame(); });
})();

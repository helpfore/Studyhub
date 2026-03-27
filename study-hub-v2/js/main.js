/**
 * main.js — UI Utilities
 * Dark mode, mobile menu, search, scroll-to-top, card rendering
 */

// ─── DARK MODE ────────────────────────────────────────────────────────────────
function initDarkMode() {
  const saved = localStorage.getItem("sh_dark");
  const sys   = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setDark(saved !== null ? saved === "true" : sys);
}
function setDark(on) {
  document.documentElement.classList.toggle("dark", on);
  localStorage.setItem("sh_dark", on);
  document.querySelectorAll(".dark-toggle").forEach(b => b.textContent = on ? "☀️" : "🌙");
}
function toggleDark() { setDark(!document.documentElement.classList.contains("dark")); }

// ─── MOBILE MENU ─────────────────────────────────────────────────────────────
function initMobileMenu() {
  const btn = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.textContent = open ? "✕" : "☰";
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); btn.textContent = "☰";
  }));
}

// ─── SCROLL TO TOP ────────────────────────────────────────────────────────────
function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  if (!btn) return;
  window.addEventListener("scroll", () => btn.classList.toggle("visible", scrollY > 320));
  btn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}

// ─── INTERSECTION ANIMATIONS ─────────────────────────────────────────────────
function initAnims() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
  }, { threshold: 0.06 });
  document.querySelectorAll(".animate-in").forEach(el => obs.observe(el));
}

// ─── CLIENT-SIDE SEARCH ───────────────────────────────────────────────────────
let _searchIdx = [];
function buildSearchIndex() {
  _searchIdx = getAllMaterials().map(m => ({
    ...m,
    _text: [m.title, m.description, m.subjectName, ...(m.tags||[])].join(" ").toLowerCase()
  }));
}
function runSearch(q) {
  if (!q.trim()) return [];
  return _searchIdx.filter(m => m._text.includes(q.toLowerCase().trim()));
}

function initGlobalSearch() {
  const inp = document.getElementById("globalSearch");
  const box = document.getElementById("searchResults");
  if (!inp) return;
  inp.addEventListener("input", debounce(() => showSearchDropdown(inp.value, box, inp), 180));
  document.addEventListener("click", e => {
    if (box && !inp.contains(e.target) && !box.contains(e.target)) box.innerHTML = "";
  });
  inp.addEventListener("keydown", e => { if (e.key === "Escape" && box) box.innerHTML = ""; });
}

function showSearchDropdown(q, box, inp) {
  if (!box) return;
  if (!q.trim()) { box.innerHTML = ""; return; }
  const results = runSearch(q);
  if (!results.length) {
    box.innerHTML = `<div class="sr-empty">No results for "<b>${escapeHtml(q)}</b>"</div>`;
    return;
  }
  box.innerHTML = results.slice(0, 7).map(m => {
    const url = buildViewerUrl(m.id);
    return `<a class="sr-item" href="${url}">
      <span class="sr-icon">${getTypeIcon(m.type)}</span>
      <div class="sr-info">
        <span class="sr-title">${hi(m.title, q)}</span>
        <span class="sr-sub">${m.subjectName} · ${m.type.toUpperCase()}</span>
      </div>
      ${isNew(m.uploadDate) ? '<span class="badge-new">NEW</span>' : ""}
    </a>`;
  }).join("");
}

function hi(text, q) {
  const safe = escapeHtml(text);
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})`, "gi");
  return safe.replace(re, "<mark>$1</mark>");
}

// ─── DOWNLOAD ─────────────────────────────────────────────────────────────────
function handleDownload(materialId, event) {
  if (event) event.stopPropagation();
  const m = getMaterialById(materialId);
  if (!m) return;
  incrementDownload(materialId);
  // Update counter on page if present
  document.querySelectorAll(`[data-dl-id="${materialId}"]`).forEach(el => {
    el.textContent = getDownloadCount(materialId, m.downloads);
  });
  // Trigger download
  const a = document.createElement("a");
  a.href = buildFilePath(m);
  a.download = m.filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// ─── MATERIAL CARD ────────────────────────────────────────────────────────────
function renderMaterialCard(m, delay = 0) {
  const dlCount = getDownloadCount(m.id, m.downloads);
  const newBadge = isNew(m.uploadDate) ? '<span class="badge-new">NEW</span>' : "";
  const viewerUrl = buildViewerUrl(m.id);

  return `
    <div class="mat-card animate-in" style="--delay:${delay}ms;--sc:${m.subjectColor||'#6366f1'};"
         onclick="location.href='${viewerUrl}'" role="button" tabindex="0"
         aria-label="Open ${escapeHtml(m.title)}"
         onkeydown="if(event.key==='Enter')location.href='${viewerUrl}'">
      <div class="mat-card-top">
        <div class="mat-type-icon">${getTypeIcon(m.type)}</div>
        <div class="mat-badges">
          ${newBadge}
          <span class="badge ${getTypeBadgeClass(m.type)}">${m.type.toUpperCase()}</span>
        </div>
      </div>
      <div class="mat-body">
        <h3 class="mat-title">${escapeHtml(m.title)}</h3>
        <p class="mat-desc">${escapeHtml(m.description)}</p>
        <div class="mat-meta">
          <span>📅 ${formatDate(m.uploadDate)}</span>
          <span>💾 ${m.size}</span>
          <span>⬇ <span data-dl-id="${m.id}">${dlCount}</span></span>
        </div>
        <div class="mat-tags">${(m.tags||[]).map(t=>`<span class="tag">#${t}</span>`).join("")}</div>
      </div>
      <div class="mat-actions" onclick="event.stopPropagation()">
        <a href="${viewerUrl}" class="btn btn-outline btn-sm">👁 View Online</a>
        <button class="btn btn-primary btn-sm" onclick="handleDownload('${m.id}', event)">⬇ Download</button>
      </div>
    </div>`;
}

// ─── ANNOUNCEMENT CARD ────────────────────────────────────────────────────────
function renderAnnCard(ann, delay = 0) {
  const cfg = {
    new:       { icon: "✨", label: "New Upload",  cls: "ann-new" },
    update:    { icon: "🔄", label: "Updated",     cls: "ann-update" },
    info:      { icon: "ℹ️",  label: "Info",        cls: "ann-info" },
    important: { icon: "⚠️", label: "Important",   cls: "ann-important" }
  }[ann.type] || { icon: "ℹ️", label: "Info", cls: "ann-info" };

  const subj = ann.subjectId ? getSubjectById(ann.subjectId) : null;
  const inSub = window.location.pathname.includes("/subjects/");
  const subjectLink = subj ? `<a href="${inSub?"../":""}subjects/${subj.id}.html" class="ann-link">Go to ${subj.name} →</a>` : "";

  return `<div class="ann-card ${cfg.cls} animate-in" style="--delay:${delay}ms">
    <div class="ann-header">
      <span>${cfg.icon}</span>
      <span class="ann-label">${cfg.label}</span>
      <span class="ann-date">${formatDate(ann.date)}</span>
    </div>
    <h4 class="ann-title">${escapeHtml(ann.title)}</h4>
    <p class="ann-body">${escapeHtml(ann.body)}</p>
    ${subjectLink}
  </div>`;
}

// ─── NAVBAR SHARED HTML ───────────────────────────────────────────────────────
function buildNavHTML(active, prefix = "") {
  const links = ["index","subjects","downloads","updates"];
  const labels = ["🏠 Home","📚 Subjects","⬇ Downloads","🔔 Updates"];
  const li = links.map((l, i) => {
    const href = l === "index" ? `${prefix}index.html` : `${prefix}${l}.html`;
    const cls  = active === l ? " active" : "";
    return `<li><a href="${href}" class="${cls}">${labels[i]}</a></li>`;
  }).join("");

  return `<nav class="navbar" role="navigation">
  <div class="nav-inner">
    <a href="${prefix}index.html" class="nav-brand">
      <div class="nav-logo">📚</div>
      Study<span>Hub</span>
    </a>
    <ul class="nav-links" id="navLinks">${li}</ul>
    <div class="nav-actions">
      <div class="search-wrap">
        <span class="search-icon">🔍</span>
        <input type="search" id="globalSearch" class="search-input" placeholder="Search…" autocomplete="off">
        <div class="search-results" id="searchResults"></div>
      </div>
      <div class="auth-badge" style="display:none">
        <span class="dot"></span><span>Logged in</span>
        <button data-logout style="background:none;border:none;cursor:pointer;color:var(--muted);font-size:.8rem;padding:0 4px">Sign out</button>
      </div>
      <button class="dark-toggle icon-btn" title="Toggle dark mode">🌙</button>
      <button class="icon-btn" id="menuToggle" aria-label="Menu">☰</button>
    </div>
  </div>
</nav>`;
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  initDarkMode();
  initMobileMenu();
  initScrollTop();
  buildSearchIndex();
  initGlobalSearch();
  setupLogoutButtons();
  setupAuthUI();
  document.querySelectorAll(".dark-toggle").forEach(b => b.addEventListener("click", toggleDark));
  setTimeout(initAnims, 80);
});

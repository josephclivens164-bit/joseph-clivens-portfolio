document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle"), nav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => { const o = nav.classList.toggle("open"); menuToggle.setAttribute("aria-expanded", o); });
nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

const D = window.PORTFOLIO_DATA || { realisations: [], galerie: [], profile: {} };
const config = window.PORTFOLIO_CONFIG || {};
const configured = config.SUPABASE_URL?.startsWith("https://") && config.SUPABASE_ANON_KEY && !config.SUPABASE_ANON_KEY.includes("VOTRE_");
let supabaseClient = null;
if (configured && window.supabase) supabaseClient = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);

const grid = document.getElementById("projectsGrid"), filters = document.getElementById("projectFilters"), gallery = document.getElementById("galleryGrid");
let allProjects = [...D.realisations], visible = [];

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function safeUrl(s = "") { try { const u = new URL(s); return ["http:", "https:"].includes(u.protocol) ? u.href : null } catch { return null } }
function safeAsset(s = "") { return /^(assets\/|https?:\/\/)/.test(s) ? escapeHtml(s) : ""; }

function card(p, i, list) {
  const link = safeUrl(p.url);
  return `<article class="project-card reveal">
    <button class="card-media${p.portrait ? " is-portrait" : ""}${p.wide ? " is-wide" : ""}" data-list="${list}" data-i="${i}" aria-label="Agrandir : ${escapeHtml(p.title)}">
      <img src="${safeAsset(p.thumb)}" alt="${escapeHtml(p.title)}" loading="lazy" decoding="async">
      ${p.type === "video" ? '<span class="play">▶</span>' : ""}<span class="cat">${escapeHtml(p.category)}</span>
    </button>
    <div class="project-info"><div><p>${escapeHtml(p.category)}</p><h3>${escapeHtml(p.title)}</h3></div>${link ? `<a href="${link}" target="_blank" rel="noopener" aria-label="Ouvrir le projet">↗</a>` : "<span>↗</span>"}</div>
    ${p.description ? `<p class="project-description">${escapeHtml(p.description)}</p>` : ""}</article>`;
}
function renderProjects(category = "Tous") {
  if (!grid) return;
  visible = category === "Tous" ? allProjects : allProjects.filter(p => p.category === category);
  grid.innerHTML = visible.map((p, i) => card(p, i, "real")).join("");
  observe();
}
function buildFilters() {
  const cats = ["Tous", ...new Set(allProjects.map(p => p.category))];
  const cur = filters.querySelector(".active")?.dataset.filter;
  filters.innerHTML = cats.map(c => `<button class="filter${c === (cats.includes(cur) ? cur : "Tous") ? " active" : ""}" data-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("");
  renderProjects(filters.querySelector(".active").dataset.filter);
}
filters?.addEventListener("click", e => {
  const b = e.target.closest("button[data-filter]"); if (!b) return;
  filters.querySelectorAll("button").forEach(x => x.classList.remove("active")); b.classList.add("active");
  renderProjects(b.dataset.filter);
});
const gFilters = document.getElementById("galleryFilters"); let galView = D.galerie;
function renderGallery(cat = "Tous") {
  if (!gallery) return; galView = cat === "Tous" ? D.galerie : D.galerie.filter(p => p.category === cat);
  gallery.innerHTML = galView.map((p, i) => `<button class="gal-item reveal" data-list="gal" data-i="${i}" aria-label="Agrandir : ${escapeHtml(p.title)}"><img src="${safeAsset(p.thumb)}" alt="${escapeHtml(p.title)}" loading="lazy" decoding="async">${p.type === "video" ? '<i class="play">▶</i>' : ""}<span>${escapeHtml(p.title)}</span></button>`).join(""); observe();
}
if (gFilters) { const cats = ["Tous", ...new Set(D.galerie.map(p => p.category))]; gFilters.innerHTML = cats.map((c, i) => `<button class="filter${i ? "" : " active"}" data-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("");
  gFilters.addEventListener("click", e => { const b = e.target.closest("button[data-filter]"); if (!b) return; gFilters.querySelectorAll("button").forEach(x => x.classList.remove("active")); b.classList.add("active"); renderGallery(b.dataset.filter); }); }

// Lightbox
const lb = document.getElementById("lightbox"), stage = document.getElementById("lbStage"), cap = document.getElementById("lbCaption");
let lbList = [], lbIdx = 0, lastFocus = null;
function showLb() {
  const p = lbList[lbIdx]; if (!p) return;
  stage.innerHTML = p.type === "video" ? `<video src="${safeAsset(p.src)}" poster="${safeAsset(p.thumb)}" controls playsinline preload="metadata"></video>` : `<img src="${safeAsset(p.src)}" alt="${escapeHtml(p.title)}">`;
  cap.innerHTML = `<b>${escapeHtml(p.title)}</b>${p.description ? " — " + escapeHtml(p.description) : ""} <small>${lbIdx + 1} / ${lbList.length}</small>`;
  lb.querySelectorAll(".lb-nav").forEach(b => b.hidden = lbList.length < 2);
}
function openLb(list, i) { lastFocus = document.activeElement; lbList = list; lbIdx = i; lb.hidden = false; document.body.classList.add("no-scroll"); showLb(); lb.querySelector(".lb-close").focus(); }
function closeLb() { lb.hidden = true; stage.innerHTML = ""; document.body.classList.remove("no-scroll"); lastFocus?.focus(); }
function step(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-list]"); if (b) return openLb(b.dataset.list === "gal" ? galView : visible, +b.dataset.i);
  if (e.target.closest(".lb-close") || e.target === lb) closeLb();
  else if (e.target.closest(".lb-prev")) step(-1); else if (e.target.closest(".lb-next")) step(1);
});
document.addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") closeLb(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
let tx = null; lb.addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
lb.addEventListener("touchend", e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 60) step(dx > 0 ? -1 : 1); tx = null; });

// Réseaux & e-mail : affichés seulement s'ils sont renseignés dans js/data.js
const social = D.profile?.social || {}, names = { facebook: ["f", "Facebook"], instagram: ["◎", "Instagram"], tiktok: ["♪", "TikTok"], youtube: ["▶", "YouTube"], linkedin: ["in", "LinkedIn"] };
const links = Object.entries(social).filter(([k, v]) => names[k] && safeUrl(v));
const sg = document.getElementById("socialGrid");
if (links.length) sg.innerHTML = links.map(([k, v]) => `<a class="social-card" href="${safeUrl(v)}" target="_blank" rel="noopener"><span>${names[k][0]}</span><b>${names[k][1]}</b><small>Voir le profil ↗</small></a>`).join("");
else document.getElementById("reseaux").hidden = true;
const mail = document.getElementById("mailLine");
if (D.profile?.email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(D.profile.email)) { mail.href = "mailto:" + D.profile.email; mail.querySelector("b").textContent = D.profile.email; mail.hidden = false; }

// Animations d'apparition
let io = null;
function observe() {
  const els = document.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return els.forEach(el => el.classList.add("in"));
  io = io || new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -6% 0px" });
  els.forEach(el => io.observe(el));
}

buildFilters(); renderGallery(); observe();
async function loadProjects() {
  if (!supabaseClient) return;
  const { data, error } = await supabaseClient.from("projects").select("*").eq("published", true).order("created_at", { ascending: false });
  if (error) { console.warn("Portfolio: impossible de charger les projets", error.message); return; }
  const db = (data || []).filter(p => p.image_url).map(p => ({ title: p.title, category: p.category || "Autre", description: p.description, type: "image", src: p.image_url, thumb: p.image_url, url: p.project_url }));
  const dbNoImg = (data || []).filter(p => !p.image_url).map(p => ({ title: p.title, category: p.category || "Autre", description: p.description, type: "image", src: "", thumb: "", url: p.project_url }));
  allProjects = [...D.realisations, ...db, ...dbNoImg.filter(p => p.url)]; buildFilters();
}
loadProjects();

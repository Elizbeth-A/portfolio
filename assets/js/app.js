/* Portfolio — Elizbeth Alfonzo
   Todo el contenido vive en content/content.json (editable desde /admin).
   Este archivo solo dibuja la página a partir de ese contenido. */
(function () {
  "use strict";

  const UI = {
    es: {
      nav_work: "Trabajos", nav_exp: "Experiencia", nav_contact: "Contacto",
      cta_work: "Ver trabajos", cta_talk: "Hablemos",
      h_work: "Trabajos seleccionados", bn_kicker: "Trayectoria", bn_years: "años", bn_sub: "liderando proyectos digitales para marcas internacionales", h_exp: "Experiencia", h_skills: "Habilidades",
      h_cred: "Formación y certificaciones", h_recog: "Reconocimientos", h_edu: "Educación",
      h_lang: "Idiomas", h_certs: "Certificaciones",
      hint: "Arrastra o usa las flechas · Toca una portada para ver el caso",
      contact_eyebrow: "Contacto", contact_title: "¿Hacemos algo juntos?",
      back_top: "Volver arriba ↑",
      f_all: "Todos", f_pharma: "Pharma y salud", f_ecommerce: "E-commerce", f_corporate: "Corporativo",
      mode: "Modalidad", mode_agency: "Agencia", mode_agency_named: "Agencia {a}", mode_independent: "Independiente", mode_inhouse: "In-house",
      featured: "Proyecto destacado", see_case: "Ver caso", visit: "Visitar sitio ↗",
      year: "Año", region: "Región", type: "Tipo",
      my_role: "Mi rol como Project Manager", scope: "Alcance", results: "Resultados",
      present: "Hoy", close: "Cerrar", gallery: "Galería", post: "Ver publicación en LinkedIn ↗", light: "Luz", cv: "Descargar CV",
      skip: "Saltar al contenido"
    },
    en: {
      nav_work: "Work", nav_exp: "Experience", nav_contact: "Contact",
      cta_work: "See work", cta_talk: "Let's talk",
      h_work: "Selected work", bn_kicker: "Track record", bn_years: "years", bn_sub: "leading digital projects for international brands", h_exp: "Experience", h_skills: "Skills",
      h_cred: "Education & certifications", h_recog: "Recognition", h_edu: "Education",
      h_lang: "Languages", h_certs: "Certifications",
      hint: "Drag or use the arrows · Tap a cover to open the case",
      contact_eyebrow: "Contact", contact_title: "Shall we work together?",
      back_top: "Back to top ↑",
      f_all: "All", f_pharma: "Pharma & health", f_ecommerce: "E-commerce", f_corporate: "Corporate",
      mode: "Engagement", mode_agency: "Agency", mode_agency_named: "{a} agency", mode_independent: "Independent", mode_inhouse: "In-house",
      featured: "Featured project", see_case: "View case", visit: "Visit site ↗",
      year: "Year", region: "Region", type: "Type",
      my_role: "My role as Project Manager", scope: "Scope", results: "Results",
      present: "Present", close: "Close", gallery: "Gallery", post: "See LinkedIn post ↗", light: "Light", cv: "Download CV",
      skip: "Skip to content"
    }
  };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* noop */ } }
  };

  let C = null;
  let lang = store.get("ea-lang") || "es";
  let filter = "all";

  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = (v) => (v && typeof v === "object") ? (v[lang] || v.es || "") : (v || "");
  const u = (k) => UI[lang][k] || k;

  /* ---------- Theme / light switch ---------- */
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const on = theme === "light";
    $("#lightBtn").setAttribute("aria-checked", String(on));
    $("#lightLabel").textContent = on ? "ON" : "OFF";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = on ? "#F4F1EC" : "#18181B";
    store.set("ea-theme", theme);
  }

  /* ---------- Work mode (Agencia · Independiente · In-house) ---------- */
  function modeLabel(p) {
    if (!p || !p.mode) return "";
    if (p.mode === "agency" && p.agency) return u("mode_agency_named").replace("{a}", p.agency);
    return u("mode_" + p.mode) || "";
  }

  /* ---------- Cover (image or generated) ---------- */
  function coverHTML(p, extra = "") {
    const img = p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy">` : "";
    return `<div class="cover ${p.cover ? "has-img" : ""} ${extra}" style="--c:${esc(p.color || "#444")}">
      ${img}
      <div class="cover-top"><span>${esc(p.year)}</span><span>${esc(t(p.region))}</span></div>
      <div><div class="cover-client">${esc(p.client)}</div><div class="cover-type">${esc(t(p.type))}</div></div>
    </div>`;
  }

  /* ---------- Render ---------- */
  function render() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((n) => { n.textContent = u(n.dataset.i18n); });
    document.querySelectorAll("#langBtn [data-l]").forEach((n) => n.classList.toggle("on", n.dataset.l === lang));
    $(".skip").textContent = u("skip");
    $("#lightBtn").setAttribute("aria-label", u("light"));

    const s = C.site;
    $("#photo").src = s.photo; $("#photo").alt = s.name;
    $("#name").textContent = s.name;
    $("#footName").textContent = s.name;
    $("#role").textContent = t(s.role);
    $("#availability").textContent = t(s.availability);
    $("#location").textContent = t(s.location);
    $("#year").textContent = new Date().getFullYear();

    const links = [];
    if (s.linkedin) links.push(`<li><a href="${esc(s.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a></li>`);
    if (s.email) links.push(`<li><a href="mailto:${esc(s.email)}">Email</a></li>`);
    if (s.cv) links.push(`<li><a href="${esc(s.cv)}" target="_blank" rel="noopener">${u("cv")} ↓</a></li>`);
    $("#links").innerHTML = links.join("");

    $("#lead").textContent = t(C.about.lead);
    $("#aboutParas").innerHTML = (C.about.paragraphs || []).map((p) => `<p>${esc(t(p))}</p>`).join("");
    $("#ctaMail").href = "mailto:" + s.email;

    $("#stats").innerHTML = (C.stats || []).map((x) => `<div class="stat"><b>${esc(x.value)}</b><span>${esc(t(x.label))}</span></div>`).join("");

    renderFilters();
    renderCarousel();
    renderFeatured();
    renderExperience();
    renderSkills();
    renderAI();

    $("#recogList").innerHTML = (C.recognitions || []).map((r) => {
      const full = t(r.text); const cut = full.indexOf(" · ");
      const title = cut > -1 ? full.slice(0, cut) : full;
      const org = t(r.org) || (cut > -1 ? full.slice(cut + 3) : "");
      const ini = (org || title).split(/\s+/).filter((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w)).slice(0, 2).map((w) => w[0]).join("") || "★";
      const logo = r.logo ? `<img src="${esc(r.logo)}" alt="${esc(org)}" loading="lazy">` : `<span aria-hidden="true">${esc(ini)}</span>`;
      const links = (r.links || []).filter((l) => l.url);
      return `<li class="recog-card"><div class="recog-top"><div class="recog-logo">${logo}</div><span class="recog-years">${esc(r.years)}</span></div><h3>${esc(title)}</h3>${org ? `<p class="recog-org">${esc(org)}</p>` : ""}${links.length ? `<div class="rlinks">${links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label || "LinkedIn")} ↗</a>`).join("")}</div>` : ""}</li>`;
    }).join("");
    $("#eduList").innerHTML = (C.education || []).map((r) => `<li>${esc(t(r.text))}<span>${esc(r.years)}</span></li>`).join("");
    if ($("#languages")) $("#languages").textContent = t(C.languages);
    $("#certList").innerHTML = (C.certifications || []).map((c) => `<li><div>${esc(c.name)}<br><span>${esc(c.issuer)}</span></div><span>${esc(c.year)}</span></li>`).join("");

    const ct = $("#contact");
    if (s.contact_bg) { ct.classList.add("has-bg"); ct.style.setProperty("--img", `url("${new URL(s.contact_bg, document.baseURI).href}")`); }
    $("#contactMail").href = "mailto:" + s.email;
    $("#contactMail").textContent = s.email;
    $("#legal").textContent = t(C.legal);
  }

  function renderFilters() {
    const cats = ["all", ...new Set((C.projects || []).map((p) => p.category).filter(Boolean))];
    const box = $("#filters");
    box.innerHTML = cats.map((c) => `<button class="chip" role="tab" type="button" data-f="${esc(c)}" aria-selected="${c === filter}">${esc(u("f_" + c))}</button>`).join("");
    box.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => {
      filter = b.dataset.f;
      box.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      renderCarousel();
    }));
  }

  let visible = [];
  function renderCarousel() {
    visible = (C.projects || []).map((p, i) => ({ p, i })).filter(({ p }) => filter === "all" || p.category === filter);
    const track = $("#track");
    track.innerHTML = visible.map(({ p, i }) => `
      <button class="card" type="button" data-i="${i}" aria-label="${esc(p.client)} — ${esc(t(p.title))}">
        ${coverHTML(p)}
        <div class="card-caption"><strong>${esc(t(p.title))}</strong><span>${esc(p.client)} · ${esc(p.year)}${modeLabel(p) ? " · " + esc(modeLabel(p)) : ""}</span></div>
      </button>`).join("");
    track.scrollLeft = 0;
    // Arranca centrado en el segundo proyecto (sin espacio vacio a la izquierda)
    requestAnimationFrame(() => {
      const list = cards();
      const start = list.length > 2 ? list[1] : list[0];
      if (start) track.scrollLeft = start.offsetLeft - (track.clientWidth - start.offsetWidth) / 2;
      updateActive();
    });
    track.querySelectorAll(".card").forEach((card) => card.addEventListener("click", (e) => {
      if (track.dataset.moved === "1") { e.preventDefault(); return; }
      if (!card.classList.contains("is-active")) { centerCard(card); return; }
      openCase(+card.dataset.i);
    }));
    requestAnimationFrame(updateActive);
  }

  function cards() { return [...$("#track").querySelectorAll(".card")]; }
  function centerCard(card) {
    const track = $("#track");
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
  }
  function activeIndex() {
    const track = $("#track");
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, dist = Infinity;
    cards().forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = i; } });
    return best;
  }
  function updateActive() {
    const list = cards(); if (!list.length) { $("#counter").textContent = ""; return; }
    const a = activeIndex();
    list.forEach((c, i) => c.classList.toggle("is-active", i === a));
    const box = $("#counter");
    if (box.childElementCount !== list.length) {
      box.innerHTML = list.map((_, i) => `<button type="button" class="dot" aria-label="${i + 1} / ${list.length}"></button>`).join("");
      [...box.children].forEach((d, i) => d.addEventListener("click", () => centerCard(cards()[i])));
    }
    [...box.children].forEach((d, i) => { d.classList.toggle("on", i === a); d.setAttribute("aria-current", i === a ? "true" : "false"); });
  }
  function step(dir) {
    const list = cards(); if (!list.length) return;
    const n = Math.max(0, Math.min(list.length - 1, activeIndex() + dir));
    centerCard(list[n]);
  }

  function setupCarousel() {
    const track = $("#track");
    let raf = 0;
    track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(updateActive); }, { passive: true });
    $("#prev").addEventListener("click", () => step(-1));
    $("#next").addEventListener("click", () => step(1));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });
    // Arrastre con mouse (en táctil el scroll nativo ya funciona)
    let down = false, startX = 0, startLeft = 0;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true; startX = e.clientX; startLeft = track.scrollLeft; track.dataset.moved = "0";
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { track.dataset.moved = "1"; track.classList.add("dragging"); }
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      if (track.classList.contains("dragging")) {
        track.classList.remove("dragging");
        const list = cards(); centerCard(list[activeIndex()]);
      }
      setTimeout(() => { track.dataset.moved = "0"; }, 0);
    });
  }

  function renderFeatured() {
    const box = $("#featured");
    const i = (C.projects || []).findIndex((p) => p.featured);
    if (i < 0) { box.innerHTML = ""; return; }
    const p = C.projects[i];
    box.innerHTML = `
      ${coverHTML(p)}
      <div>
        <span class="badge">${u("featured")}</span>
        <h3 class="f-title">${esc(p.client)} · ${esc(t(p.title))}</h3>
        <p>${esc(t(p.summary))}</p>
        <button class="btn btn-primary" type="button" id="featBtn">${u("see_case")}</button>
      </div>`;
    $("#featBtn").addEventListener("click", () => openCase(i));
  }

  function accordion(list, items, build, openAll) {
    list.innerHTML = "";
    items.forEach((it, idx) => {
      const li = el("li", "acc-item" + (openAll ? " open" : ""));
      const id = list.id + "-p" + idx;
      const { title, side, body } = build(it);
      li.innerHTML = `
        <button class="acc-btn" type="button" aria-expanded="${openAll ? 'true' : 'false'}" aria-controls="${id}">
          <span class="acc-title">${title}</span><span class="acc-side">${side || ""}</span><span class="acc-icon" aria-hidden="true"></span>
        </button>
        <div class="acc-panel" id="${id}"><div class="acc-inner">${body}</div></div>`;
      const btn = li.querySelector(".acc-btn");
      btn.addEventListener("click", () => {
        const open = li.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      });
      list.appendChild(li);
    });
  }

  function renderExperience() {
    accordion($("#expList"), C.experience || [], (x) => ({
      title: `${esc(t(x.role))}<small>${esc(x.company)} · ${esc(x.location)}</small>`,
      side: esc(lang === "en" ? String(x.period).replace("Hoy", u("present")) : x.period),
      body: `<ul>${(x.bullets || []).map((b) => `<li>${esc(t(b))}</li>`).join("")}</ul>`
    }));
  }

  function renderSkills() {
    accordion($("#skillList"), C.skills || [], (x) => {
      const items = String(x.items || "").split(",").map((s) => s.trim()).filter(Boolean);
      return {
        title: esc(t(x.name)),
        side: items.length + "",
        body: `<div class="tags">${items.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>`
      };
    }, true);
  }

  /* ---------- IA aplicada (sección destacada) ---------- */
  function renderAI() {
    const A = C.ai, sec = $("#ai");
    if (!sec) return;
    if (!A || !(A.flows || []).length) { sec.hidden = true; return; }
    sec.hidden = false;
    $("#aiTitle").textContent = t(A.title);
    $("#aiIntro").textContent = t(A.intro);
    const ICONS = {
      mail: '<path d="M3.5 6.5h17v11h-17z"/><path d="m3.5 7.5 8.5 6 8.5-6"/>',
      board: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
      gantt: '<path d="M3 4v16h18"/><rect x="6" y="6" width="7" height="3" rx="1"/><rect x="10" y="11" width="9" height="3" rx="1"/><rect x="8" y="16" width="6" height="2.5" rx="1"/>'
    };
    const icon = (k) => ICONS[k] ? '<span class="ai-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + '</svg></span>' : "";
    $("#aiGrid").innerHTML = A.flows.map((f) =>
      '<div class="ai-card">' + icon(f.icon) + '<span class="ai-flow">' + esc(t(f.flow)) + '</span><h3>' + esc(t(f.title)) + '</h3><p>' + esc(t(f.text)) + '</p></div>'
    ).join("");
    $("#aiTools").innerHTML = String(A.tools || "").split(",").map((s) => s.trim()).filter(Boolean)
      .map((s) => '<span class="tag">' + esc(s) + '</span>').join("");
  }

  /* ---------- Case modal ---------- */
  function openCase(i) {
    const p = C.projects[i];
    const list = (arr) => (arr || []).map((x) => `<li>${esc(t(x))}</li>`).join("");
    const results = (p.results || []).length
      ? `<h3>${u("results")}</h3><div class="results">${p.results.map((r) => `<div class="result">${esc(t(r))}</div>`).join("")}</div>` : "";
    const gallery = (p.gallery || []).filter((g) => g.image).length
      ? `<h3>${u("gallery")}</h3><div class="gallery">${p.gallery.filter((g) => g.image).map((g) => `
          <figure class="${g.tall ? "tall" : ""}"><div class="shot" ${g.tall ? 'tabindex="0"' : ""}><img src="${esc(g.image)}" alt="${esc(t(g.caption))}" loading="lazy"></div>
          ${t(g.caption) ? `<figcaption>${esc(t(g.caption))}</figcaption>` : ""}</figure>`).join("")}</div>` : "";
    $("#mBody").innerHTML = `
      ${coverHTML(p, "m-cover")}
      <div class="m-body">
        <h2 id="mTitle">${esc(t(p.title))}</h2>
        <p>${esc(t(p.summary))}</p>
        <dl class="m-meta">
          <div><dt>${u("year")}</dt><dd>${esc(p.year)}</dd></div>
          <div><dt>${u("region")}</dt><dd>${esc(t(p.region))}</dd></div>
          <div><dt>${u("type")}</dt><dd>${esc(t(p.type))}</dd></div>
          ${modeLabel(p) ? `<div><dt>${u("mode")}</dt><dd>${esc(modeLabel(p))}</dd></div>` : ""}
        </dl>
        <h3>${u("my_role")}</h3>
        <p>${esc(t(p.contribution))}</p>
        ${(p.scope || []).length ? `<h3>${u("scope")}</h3><ul>${list(p.scope)}</ul>` : ""}
        ${results}
        ${gallery}
        ${p.post ? `<a class="btn m-link" href="${esc(p.post)}" target="_blank" rel="noopener">${u("post")}</a> ` : ""}
        ${p.link ? `<a class="btn btn-primary m-link" href="${esc(p.link)}" target="_blank" rel="noopener">${u("visit")}</a>${t(p.link_note) ? `<p class="m-note">${esc(t(p.link_note))}</p>` : ""}` : ""}
      </div>`;
    $("#mClose").setAttribute("aria-label", u("close"));
    const d = $("#modal");
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
    d.scrollTop = 0;
  }
  function setupModal() {
    const d = $("#modal");
    $("#mClose").addEventListener("click", () => d.close());
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  }

  /* ---------- Reveal on scroll ---------- */
  function setupReveal() {
    const items = document.querySelectorAll(".about, .stats, .block, .contact");
    if (!("IntersectionObserver" in window)) return;
    items.forEach((n) => n.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.08 });
    items.forEach((n) => io.observe(n));
  }

  /* ---------- Init ---------- */
  async function load() {
    if (window.__CONTENT__) return window.__CONTENT__;
    const r = await fetch("content/content.json", { cache: "no-cache" });
    return r.json();
  }

  async function init() {
    setTheme(store.get("ea-theme") || "dark");
    $("#lightBtn").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light"));
    $("#langBtn").addEventListener("click", () => { lang = lang === "es" ? "en" : "es"; store.set("ea-lang", lang); render(); });
    try { C = await load(); } catch (e) { console.error("No se pudo cargar content.json", e); return; }
    render();
    setupCarousel();
    setupModal();
    setupReveal();
    window.addEventListener("resize", updateActive);
  }

  init();
})();

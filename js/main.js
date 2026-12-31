/* ==========================================================================
   kaushikb.com | Interactive Controller (Warm Precision Theme)
   ========================================================================== */

import {
  PROFILE,
  AFFILIATIONS,
  ARCHITECTURE_STAGES,
  CORE_PILLARS,
  PROJECTS,
  TALK_TOPICS,
  PRESS_FEATURES,
  MEDIA_VIDEOS
} from "./data.js";
import { initFretboardExplorer } from "./guitar-strings.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(successMsg);
  }
}

// --------------------------------------------------------------------------
// 1. Affiliations Strip
// --------------------------------------------------------------------------
function renderAffiliations() {
  const el = $("#affil-items");
  if (!el) return;
  el.innerHTML = AFFILIATIONS.map(
    (a) => `
      <a class="affil-pill" href="${a.url}" target="_blank" rel="noopener">
        <span class="affil-logo-wrap"><img src="${a.logo}" alt="${a.name} logo" loading="lazy" /></span>
        <span>${a.name}</span>
        <span class="affil-period">${a.period}</span>
      </a>
    `
  ).join("");
}

// --------------------------------------------------------------------------
// 2. Interactive Systems Architecture Console (Clickable SVG Graph + Domain Filter)
// --------------------------------------------------------------------------
function renderArchitectureConsole() {
  const body = $("#arch-console-body");
  const svgNodes = $$(".arch-node");
  const domainBtns = $$("[data-arch-domain]");
  if (!body) return;

  let activeStageId = ARCHITECTURE_STAGES[0].id;
  let activeDomain = "all";

  function updateConsole() {
    const stage = ARCHITECTURE_STAGES.find((s) => s.id === activeStageId) || ARCHITECTURE_STAGES[0];
    svgNodes.forEach((n) => n.classList.toggle("active", n.dataset.stage === activeStageId));
    domainBtns.forEach((b) => b.classList.toggle("active", b.dataset.archDomain === activeDomain));

    const visibleMappings =
      activeDomain === "all"
        ? stage.mappings
        : stage.mappings.filter((m) => m.tag === activeDomain);

    const mappingsToShow = visibleMappings.length > 0 ? visibleMappings : stage.mappings;

    body.innerHTML = `
      <div>
        <div class="mono" style="font-size:0.7rem;color:var(--signal-bright);margin-bottom:6px;">
          STAGE ${stage.num} // ${stage.name.toUpperCase()}
        </div>
        <h3 class="arch-stage-heading">${stage.heading}</h3>
        <p class="arch-stage-desc">${stage.desc}</p>
        <ul class="arch-principles">
          ${stage.principles.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>
      <div class="arch-mapping">
        ${mappingsToShow
          .map(
            (m) => `
          <div class="arch-map-card ${activeDomain !== "all" && m.tag === activeDomain ? "highlighted" : ""}">
            <div class="arch-map-domain">${m.domain}</div>
            <div class="arch-map-title">${m.title}</div>
            <p class="arch-map-text">${m.text}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  svgNodes.forEach((node) => {
    node.addEventListener("click", () => {
      activeStageId = node.dataset.stage;
      updateConsole();
    });
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activeStageId = node.dataset.stage;
        updateConsole();
      }
    });
  });

  domainBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDomain = btn.dataset.archDomain;
      updateConsole();
    });
  });

  updateConsole();
}

// --------------------------------------------------------------------------
// 3. Balanced Core Pillars
// --------------------------------------------------------------------------
function renderCorePillars() {
  const grid = $("#pillars-grid");
  if (!grid) return;

  grid.innerHTML = CORE_PILLARS.map(
    (p) => `
      <article class="pillar-card ${p.highlight ? "primary-highlight" : ""}">
        <div class="pillar-kicker">${p.kicker}</div>
        <h3 class="pillar-title">${p.title}</h3>
        <div class="pillar-media" data-lightbox="${p.image}" data-caption="${p.imageCaption}">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </div>
        <p class="pillar-copy">${p.copy}</p>
        <div class="pillar-foot">
          <span>${p.meta}</span>
          ${
            p.externalUrl
              ? `<a href="${p.externalUrl}" target="_blank" rel="noopener">${p.linkLabel}</a>`
              : `<a href="#projects" data-jump-filter="${p.linkAction}">${p.linkLabel}</a>`
          }
        </div>
      </article>
    `
  ).join("");

  $$("[data-jump-filter]", grid).forEach((link) => {
    link.addEventListener("click", () => setProjectFilter(link.dataset.jumpFilter, false));
  });
}

// --------------------------------------------------------------------------
// 4. Projects & Exported Overleaf Papers
// --------------------------------------------------------------------------
let currentCategory = "all";
let pdfOnly = false;
let fretboardApi = null;

function setProjectFilter(cat, onlyPdf, fromFretboard = false) {
  currentCategory = cat;
  pdfOnly = onlyPdf;
  $$(".filter-pill[data-filter]").forEach((b) => b.classList.toggle("active", b.dataset.filter === cat));
  const toggle = $("#pdf-only-toggle");
  if (toggle) {
    toggle.classList.toggle("active", pdfOnly);
    toggle.setAttribute("aria-pressed", String(pdfOnly));
  }
  if (!fromFretboard && fretboardApi) {
    fretboardApi.syncFilter(cat, onlyPdf);
  }
  renderProjects();
}

function renderProjects() {
  const grid = $("#projects-grid");
  const countEl = $("#project-count");
  if (!grid) return;

  const filtered = PROJECTS.filter((p) => {
    if (pdfOnly && !p.hasPdf) return false;
    if (currentCategory === "all") return true;
    return p.categories.includes(currentCategory);
  });

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} works · 9 exported Overleaf PDFs`;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card">
        <div class="project-thumb ${p.containThumb ? "contain" : ""}" data-open-project="${p.id}">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="venue-pill">${p.venue} · ${p.year}</span>
          ${p.youtubeId ? `<span class="thumb-play" aria-hidden="true">▶</span>` : ""}
        </div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
          <div class="project-foot">
            <div class="link-row">
              ${
                p.hasPdf
                  ? `<a class="mini-btn pdf" href="${p.pdfUrl}" target="_blank" rel="noopener">📄 PDF</a>`
                  : ""
              }
              ${
                p.youtubeId
                  ? `<button type="button" class="mini-btn video" data-open-video="${p.youtubeId}" data-video-title="${p.title}">▶ Video</button>`
                  : ""
              }
            </div>
            <button type="button" class="mini-btn" data-open-project="${p.id}">Inspect →</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  $$("[data-open-project]", grid).forEach((el) => {
    el.addEventListener("click", () => openProjectModal(el.dataset.openProject));
  });

  $$("[data-open-video]", grid).forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openVideoModal(el.dataset.openVideo, el.dataset.videoTitle);
    });
  });
}

function initProjectFilters() {
  $$(".filter-pill[data-filter]").forEach((pill) => {
    pill.addEventListener("click", () => setProjectFilter(pill.dataset.filter, pdfOnly));
  });

  $("#pdf-only-toggle")?.addEventListener("click", () => setProjectFilter(currentCategory, !pdfOnly));
  renderProjects();
}

function openProjectModal(id) {
  const proj = PROJECTS.find((p) => p.id === id);
  if (!proj) return;
  const dlg = $("#spec-modal");
  $("#spec-modal-sub").textContent = `${proj.venue} · ${proj.year}`;
  $("#spec-modal-title").textContent = proj.title;

  const allImgs = [proj.image, ...(proj.extraImages || [])];

  $("#spec-modal-body").innerHTML = `
    <div class="mono" style="font-size:0.74rem;color:var(--ink-muted);margin-bottom:14px;">
      ${proj.authors} · ${proj.role}
    </div>

    ${
      proj.youtubeId
        ? `<div class="video-embed-box">
            <iframe src="https://www.youtube.com/embed/${proj.youtubeId}" title="${proj.title}" allowfullscreen loading="lazy"></iframe>
          </div>`
        : ""
    }

    ${
      allImgs.length > 0 && !proj.image.includes("img.youtube.com")
        ? `<div class="spec-media-row">
            ${allImgs
              .map(
                (src) => `<img src="${src}" alt="${proj.title} figure" data-lightbox="${src}" data-caption="${proj.title}" />`
              )
              .join("")}
          </div>`
        : ""
    }

    <p style="font-size:0.95rem;color:var(--ink-secondary);margin:0 0 14px;">${proj.summary}</p>

    <ul class="modal-bullets">
      ${proj.highlights.map((h) => `<li>${h}</li>`).join("")}
    </ul>

    <div style="display:flex;flex-wrap:wrap;gap:8px;">
      ${
        proj.hasPdf
          ? `<a class="btn btn-primary btn-sm" href="${proj.pdfUrl}" target="_blank" rel="noopener">📄 Open ${proj.pdfLabel || "PDF"}</a>`
          : ""
      }
      ${(proj.links || [])
        .map(
          (l) => `<a class="btn btn-outline btn-sm" href="${l.url}" target="_blank" rel="noopener">↗ ${l.label}</a>`
        )
        .join("")}
      ${
        proj.bibtex
          ? `<button type="button" class="btn btn-outline btn-sm" id="copy-bib-btn">Copy BibTeX</button>`
          : ""
      }
    </div>

    ${proj.bibtex ? `<pre class="bibtex-box">${proj.bibtex}</pre>` : ""}
  `;

  const copyBib = $("#copy-bib-btn", $("#spec-modal-body"));
  if (copyBib && proj.bibtex) {
    copyBib.addEventListener("click", () => copyText(proj.bibtex, "BibTeX copied"));
  }

  bindLightboxTriggers($("#spec-modal-body"));
  dlg.showModal();
}

// --------------------------------------------------------------------------
// 5. Talks & Subtle Conversation Starter (No Headshot Download)
// --------------------------------------------------------------------------
function renderTalksSection() {
  const listEl = $("#talk-list");
  const detailEl = $("#talk-detail");
  const topicSelect = $("#contact-topic");
  const formatSelect = $("#contact-format");
  const noteArea = $("#contact-note");
  const mailtoBtn = $("#contact-mailto");
  const copyBtn = $("#contact-copy");

  function updateDraft() {
    const format = formatSelect.value;
    const topic = topicSelect.value;
    const subject = `${format}: ${topic}`;
    const body = `Hi Kaushik,\n\nI'd love to connect regarding a ${format.toLowerCase()} on "${topic}".\n\nDetails / timing: [Add details]\n\nBest,\n[Your Name]`;
    noteArea.value = body;
    mailtoBtn.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function renderTalk(talk) {
    $$(".talk-item", listEl).forEach((b) => b.classList.toggle("active", b.dataset.talk === talk.id));
    detailEl.innerHTML = `
      <h3>${talk.title}</h3>
      <p>${talk.abstract}</p>
      <ul class="talk-points">
        ${talk.takeaways.map((tk) => `<li>${tk}</li>`).join("")}
      </ul>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);">${talk.audience}</span>
        <button type="button" class="mini-btn pdf" id="use-talk-topic">Discuss this topic →</button>
      </div>
    `;
    $("#use-talk-topic", detailEl).addEventListener("click", () => {
      topicSelect.value = talk.title;
      updateDraft();
      noteArea.focus();
      showToast("Topic selected");
    });
  }

  listEl.innerHTML = TALK_TOPICS.map(
    (t, i) => `
      <button type="button" class="talk-item ${i === 0 ? "active" : ""}" data-talk="${t.id}">
        <div>
          <span class="talk-item-title">${t.title}</span>
          <span class="talk-item-meta">${t.meta}</span>
        </div>
        <span class="mono" style="font-size:0.72rem;opacity:0.7;">0${i + 1}</span>
      </button>
    `
  ).join("");

  $$(".talk-item", listEl).forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = TALK_TOPICS.find((t) => t.id === btn.dataset.talk);
      if (found) renderTalk(found);
    });
  });

  topicSelect.innerHTML =
    TALK_TOPICS.map((t) => `<option value="${t.title}">${t.title}</option>`).join("") +
    `<option value="General robotics conversation / collaboration">General robotics conversation / collaboration</option>`;

  [formatSelect, topicSelect].forEach((el) => el.addEventListener("change", updateDraft));
  copyBtn.addEventListener("click", () => copyText(noteArea.value, "Message copied"));

  $("#copy-short-bio").addEventListener("click", () => copyText(PROFILE.shortBio, "Short bio copied"));
  $("#copy-full-bio").addEventListener("click", () => copyText(PROFILE.fullBio, "Full bio copied"));

  renderTalk(TALK_TOPICS[0]);
  updateDraft();
}

// --------------------------------------------------------------------------
// 6. Media: Press Features, Hosted Talks (@MrApplefreaker) & Guest Appearances
// --------------------------------------------------------------------------
function renderMediaSection() {
  const pressWrap = $("#press-wrap");
  const hostedWrap = $("#hosted-wrap");
  const featuredWrap = $("#featured-wrap");

  $("#press-grid").innerHTML = PRESS_FEATURES.map(
    (p) => `
      <a class="press-card" href="${p.url}" target="_blank" rel="noopener">
        <div class="press-top">
          <span class="press-outlet">${p.outlet}</span>
          <span>${p.kind} · ${p.year}</span>
        </div>
        <h4 class="press-title">${p.title}</h4>
        <p class="press-desc">${p.summary}</p>
        <span class="mono" style="font-size:0.71rem;font-weight:700;color:var(--teal);">Read feature ↗</span>
      </a>
    `
  ).join("");

  function renderVideoCards(list, targetId) {
    const el = $(targetId);
    el.innerHTML = list
      .map(
        (v) => `
        <article class="video-card">
          <button type="button" class="video-thumb" data-open-video="${v.youtubeId}" data-video-title="${v.title}" aria-label="Watch ${v.title}">
            <img src="https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg" alt="${v.title}" loading="lazy" />
            <span class="play-circle" aria-hidden="true">▶</span>
          </button>
          <div class="video-body">
            <span class="video-tag">${v.tag}</span>
            <h4>${v.title}</h4>
            <p>${v.desc}</p>
          </div>
        </article>
      `
      )
      .join("");

    $$("[data-open-video]", el).forEach((btn) => {
      btn.addEventListener("click", () => openVideoModal(btn.dataset.openVideo, btn.dataset.videoTitle));
    });
  }

  renderVideoCards(MEDIA_VIDEOS.filter((v) => v.group === "hosted"), "#hosted-grid");
  renderVideoCards(MEDIA_VIDEOS.filter((v) => v.group === "featured"), "#featured-grid");

  function applyMediaTab(tab) {
    $$("[data-media-tab]").forEach((b) => b.classList.toggle("active", b.dataset.mediaTab === tab));
    pressWrap.style.display = tab === "all" || tab === "press" ? "block" : "none";
    hostedWrap.style.display = tab === "all" || tab === "hosted" ? "block" : "none";
    featuredWrap.style.display = tab === "all" || tab === "featured" ? "block" : "none";
  }

  $$("[data-media-tab]").forEach((btn) => {
    btn.addEventListener("click", () => applyMediaTab(btn.dataset.mediaTab));
  });
  applyMediaTab("all");
}

// --------------------------------------------------------------------------
// 7. Quick Navigator Command Palette (Cmd/Ctrl + K)
// --------------------------------------------------------------------------
function initCommandPalette() {
  const dlg = $("#cmd-modal");
  const input = $("#cmd-input");
  const list = $("#cmd-list");
  if (!dlg || !input || !list) return;

  const actions = [
    { label: "Jump to Architecture & Focus", hint: "SECTION", run: () => (location.hash = "#focus") },
    { label: "Jump to Projects & Overleaf Papers", hint: "SECTION", run: () => (location.hash = "#projects") },
    { label: "Jump to Talks & Conversations", hint: "SECTION", run: () => (location.hash = "#talks") },
    { label: "Jump to Media & Hosted Talks", hint: "SECTION", run: () => (location.hash = "#media") },
    {
      label: "Filter: Safety-Critical & Surgical Projects",
      hint: "FILTER",
      run: () => {
        setProjectFilter("surgical", false);
        location.hash = "#projects";
      }
    },
    {
      label: "Filter: CMU Final Course Projects (6)",
      hint: "FILTER",
      run: () => {
        setProjectFilter("course", false);
        location.hash = "#projects";
      }
    },
    {
      label: "Filter: Exported Overleaf PDFs Only (9)",
      hint: "FILTER",
      run: () => {
        setProjectFilter("all", true);
        location.hash = "#projects";
      }
    },
    {
      label: "Copy Short Bio",
      hint: "CLIPBOARD",
      run: () => copyText(PROFILE.shortBio, "Short bio copied")
    },
    ...PROJECTS.filter((p) => p.hasPdf).map((p) => ({
      label: `Open PDF: ${p.title}`,
      hint: p.venue,
      run: () => window.open(p.pdfUrl, "_blank", "noopener")
    }))
  ];

  function renderList(q = "") {
    const query = q.trim().toLowerCase();
    const matches = actions.filter(
      (a) => a.label.toLowerCase().includes(query) || a.hint.toLowerCase().includes(query)
    );
    list.innerHTML = matches
      .map(
        (m, idx) => `
        <li>
          <button type="button" class="cmd-item ${idx === 0 ? "selected" : ""}" data-cmd-idx="${idx}">
            <span>${m.label}</span>
            <small>${m.hint}</small>
          </button>
        </li>
      `
      )
      .join("");

    $$(".cmd-item", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = matches[Number(btn.dataset.cmdIdx)];
        dlg.close();
        act && act.run();
      });
    });
  }

  function openCmd() {
    input.value = "";
    renderList("");
    dlg.showModal();
    input.focus();
  }

  $("#open-cmd-btn")?.addEventListener("click", openCmd);
  $("#footer-cmd-btn")?.addEventListener("click", openCmd);
  input.addEventListener("input", () => renderList(input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = $(".cmd-item", list);
      if (first) first.click();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dlg.open) dlg.close();
      else openCmd();
    }
  });
}

// --------------------------------------------------------------------------
// 8. Modals, Lightbox & Scroll Chrome
// --------------------------------------------------------------------------
function openVideoModal(ytId, title) {
  const dlg = $("#video-modal");
  $("#video-modal-title").textContent = title || "Video";
  $("#video-modal-frame").innerHTML = `
    <div class="video-embed-box" style="margin-bottom:0;">
      <iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1" title="${title}" allow="autoplay; encrypted-media" allowfullscreen></iframe>
    </div>
  `;
  dlg.showModal();
}

function bindLightboxTriggers(root = document) {
  $$("[data-lightbox]", root).forEach((el) => {
    if (el.dataset.lbBound) return;
    el.dataset.lbBound = "1";
    el.addEventListener("click", () => {
      const dlg = $("#lightbox-modal");
      $("#lightbox-img").src = el.dataset.lightbox;
      $("#lightbox-caption").textContent = el.dataset.caption || "";
      dlg.showModal();
    });
  });
}

function initModals() {
  $$("dialog.modal-dialog").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    $$("[data-close-modal]", dlg).forEach((btn) => btn.addEventListener("click", () => dlg.close()));
  });

  $("#video-modal")?.addEventListener("close", () => {
    $("#video-modal-frame").innerHTML = "";
  });
}

function initChrome() {
  const progress = $("#scroll-progress");
  const frameLabel = $("#frame-label");
  const sections = [
    { id: "top", frame: "/overview" },
    { id: "focus", frame: "/architecture" },
    { id: "projects", frame: "/projects" },
    { id: "talks", frame: "/talks" },
    { id: "media", frame: "/media" }
  ];

  function onScroll() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0})`;

    let active = sections[0];
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= 160) active = s;
    }
    if (frameLabel) frameLabel.textContent = active.frame;
    $$(".nav-links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${active.id}`));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = $("#mobile-menu-btn");
  const drawer = $("#mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    $$("a", drawer).forEach((a) => a.addEventListener("click", () => drawer.classList.remove("open")));
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.06 }
  );
  $$(".reveal").forEach((el) => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  renderAffiliations();
  renderArchitectureConsole();
  renderCorePillars();
  initProjectFilters();
  renderTalksSection();
  renderMediaSection();
  fretboardApi = initFretboardExplorer({
    projects: PROJECTS,
    onOpenProject: (id) => openProjectModal(id),
    onFilterSelect: (key) => {
      if (key === "pdf") setProjectFilter("all", true, true);
      else setProjectFilter(key, false, true);
    }
  });
  initCommandPalette();
  bindLightboxTriggers(document);
  initModals();
  initChrome();
});

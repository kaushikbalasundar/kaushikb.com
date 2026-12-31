/* ==========================================================================
   kaushikb.com — Main Application Controller
   ========================================================================== */

import {
  PROFILE,
  AIC_PINS,
  AIC_PIPELINE,
  CAPABILITIES,
  CAREER,
  PROJECTS,
  TALK_TOPICS,
  PRESS_FEATURES,
  MEDIA_TALKS,
  HONORS,
  FIELD_NOTES
} from "./data.js";
import { initAdmittanceBench } from "./admittance-sim.js";

// Helpers
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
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
// 1. AIC Section: Interactive Workcell Pins & 5-Stage Pipeline Explorer
// --------------------------------------------------------------------------
function renderAicSection() {
  const pinContainer = $("#aic-pins");
  const pinCaption = $("#aic-pin-caption");
  let activePin = AIC_PINS[2]; // default to deformable SC cable

  function updatePinCaption(pin) {
    activePin = pin;
    $$(".aic-pin", pinContainer).forEach((b) => b.classList.toggle("active", b.dataset.pin === pin.id));
    pinCaption.innerHTML = `
      <div>
        <strong>${pin.title}</strong>
        <span>${pin.detail}</span>
      </div>
      <span class="mono" style="font-size:0.68rem;color:var(--ink-on-dark-muted);white-space:nowrap;">CLICK PINS 1–5</span>
    `;
  }

  pinContainer.innerHTML = AIC_PINS.map(
    (p, idx) => `
      <button type="button" class="aic-pin ${p.id === activePin.id ? "active" : ""}"
        data-pin="${p.id}"
        style="left:${p.x}%;top:${p.y}%;"
        aria-label="${p.title}">
        ${idx + 1}
      </button>
    `
  ).join("");

  $$(".aic-pin", pinContainer).forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = AIC_PINS.find((p) => p.id === btn.dataset.pin);
      if (found) updatePinCaption(found);
    });
  });
  updatePinCaption(activePin);

  // Pipeline Tabs
  const tabsEl = $("#aic-pipeline-tabs");
  const bodyEl = $("#aic-pipeline-body");

  function renderStage(stage) {
    $$(".pipe-tab", tabsEl).forEach((t) => t.classList.toggle("active", t.dataset.stage === stage.id));
    const formattedCode = stage.code
      .map((line) => {
        if (line.startsWith("#")) return `<span class="cmd-comment">${line}</span>`;
        if (line.startsWith("$")) return `<span class="cmd-prompt">$</span>${line.slice(1)}`;
        return line;
      })
      .join("\n");

    bodyEl.innerHTML = `
      <div>
        <h3 class="pipe-detail-title">${stage.title}</h3>
        <p class="pipe-detail-desc">${stage.desc}</p>
        <div class="pr-pill-row">
          ${stage.prs
            .map(
              (pr) => `
            <a class="pr-pill" href="${pr.url}" target="_blank" rel="noopener">
              <span>↗</span> ${pr.label}
            </a>
          `
            )
            .join("")}
        </div>
      </div>
      <div class="pipe-code-block">
        <div class="pipe-code-head">${stage.codeHeader}</div>
        <pre style="margin:0;white-space:pre-wrap;">${formattedCode}</pre>
      </div>
    `;
  }

  tabsEl.innerHTML = AIC_PIPELINE.map(
    (s, i) => `
      <button type="button" class="pipe-tab ${i === 0 ? "active" : ""}" data-stage="${s.id}">
        <span class="pipe-num">${s.num}</span>
        <span class="pipe-name">${s.name}</span>
      </button>
    `
  ).join("");

  $$(".pipe-tab", tabsEl).forEach((btn) => {
    btn.addEventListener("click", () => {
      const stage = AIC_PIPELINE.find((s) => s.id === btn.dataset.stage);
      if (stage) renderStage(stage);
    });
  });

  renderStage(AIC_PIPELINE[0]);
}

// --------------------------------------------------------------------------
// 2. Capabilities & Interactive Career Trajectory
// --------------------------------------------------------------------------
function renderCapabilitiesAndCareer() {
  const capEl = $("#capability-grid");
  capEl.innerHTML = CAPABILITIES.map(
    (c) => `
      <article class="cap-module ${c.color}">
        <div class="cap-head">
          <span class="cap-index">${c.index}</span>
          <span class="mono" style="font-size:0.68rem;color:var(--ink-muted);">MODULE</span>
        </div>
        <h3 class="cap-title">${c.title}</h3>
        <p class="cap-desc">${c.desc}</p>
        <div class="cap-tags">
          ${c.tags.map((t) => `<span class="tag-chip">${t}</span>`).join("")}
        </div>
      </article>
    `
  ).join("");

  const listEl = $("#timeline-list");
  const detailEl = $("#timeline-detail");

  function renderRole(role) {
    $$(".timeline-item", listEl).forEach((b) => b.classList.toggle("active", b.dataset.role === role.id));
    detailEl.innerHTML = `
      <div class="tl-detail-top">
        <div>
          <div class="tl-detail-org">${role.org}</div>
          <h3 class="tl-detail-title">${role.role}</h3>
        </div>
        <div style="text-align:right;">
          <div class="mono" style="font-size:0.78rem;font-weight:700;">${role.period}</div>
          <div class="tl-detail-loc">${role.location}</div>
        </div>
      </div>
      <div class="tl-impact-badges">
        ${role.impacts.map((imp) => `<span class="impact-pill">${imp}</span>`).join("")}
      </div>
      <ul class="tl-bullets">
        ${role.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
      <div class="cap-tags">
        ${role.skills.map((s) => `<span class="tag-chip">${s}</span>`).join("")}
      </div>
    `;
  }

  listEl.innerHTML = CAREER.map(
    (r, idx) => `
      <button type="button" class="timeline-item ${idx === 0 ? "active" : ""}" data-role="${r.id}">
        <span class="tl-org">${r.org}</span>
        <span class="tl-period">${r.period}</span>
        <span class="tl-role">${r.role}</span>
      </button>
    `
  ).join("");

  $$(".timeline-item", listEl).forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = CAREER.find((r) => r.id === btn.dataset.role);
      if (found) renderRole(found);
    });
  });

  renderRole(CAREER[0]);
}

// --------------------------------------------------------------------------
// 3. Projects & Overleaf Papers Lab (Filterable + Spec Drawer Modal)
// --------------------------------------------------------------------------
let currentCategory = "all";
let pdfOnly = false;

function renderProjects() {
  const grid = $("#projects-grid");
  const countEl = $("#project-count");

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
      <article class="project-card ${p.featured && currentCategory === "all" && !pdfOnly ? "featured" : ""}">
        <div class="project-thumb ${p.containThumb ? "contain" : ""}" data-open-project="${p.id}">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <div class="project-badges">
            <span class="venue-badge">${p.venue} · ${p.year}</span>
            <span class="metric-badge">${p.metric}</span>
          </div>
        </div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
          <div class="project-actions">
            <div class="card-link-group">
              ${
                p.hasPdf
                  ? `<a class="mini-btn pdf" href="${p.pdfUrl}" target="_blank" rel="noopener">📄 PDF</a>`
                  : ""
              }
              ${
                p.youtubeId
                  ? `<button type="button" class="mini-btn video" data-open-video="${p.youtubeId}" data-video-title="${p.title}">▶ Demo</button>`
                  : ""
              }
            </div>
            <button type="button" class="mini-btn" data-open-project="${p.id}">Inspect Spec →</button>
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
  $$(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      currentCategory = pill.dataset.filter;
      $$(".filter-pill").forEach((b) => b.classList.toggle("active", b === pill));
      renderProjects();
    });
  });

  const pdfToggle = $("#pdf-only-toggle");
  if (pdfToggle) {
    pdfToggle.addEventListener("click", () => {
      pdfOnly = !pdfOnly;
      pdfToggle.classList.toggle("active", pdfOnly);
      pdfToggle.setAttribute("aria-pressed", String(pdfOnly));
      renderProjects();
    });
  }

  renderProjects();
}

function openProjectModal(id) {
  const proj = PROJECTS.find((p) => p.id === id);
  if (!proj) return;
  const dlg = $("#spec-modal");
  const titleEl = $("#spec-modal-title");
  const subEl = $("#spec-modal-sub");
  const bodyEl = $("#spec-modal-body");

  titleEl.textContent = proj.title;
  subEl.textContent = `${proj.venue} · ${proj.year} · ${proj.metric}`;

  const allImgs = [proj.image, ...(proj.extraImages || [])];

  bodyEl.innerHTML = `
    <div class="mono" style="font-size:0.75rem;color:var(--ink-muted);margin-bottom:14px;">
      <strong>Authors / Team:</strong> ${proj.authors}<br/>
      <strong>Role:</strong> ${proj.role}
    </div>

    ${
      proj.youtubeId
        ? `<div class="video-embed-box">
            <iframe src="https://www.youtube.com/embed/${proj.youtubeId}" title="${proj.title}" allowfullscreen loading="lazy"></iframe>
          </div>`
        : ""
    }

    <div class="spec-media-row">
      ${allImgs
        .map(
          (src) => `<img src="${src}" alt="${proj.title} figure" data-lightbox="${src}" data-caption="${proj.title}" />`
        )
        .join("")}
    </div>

    <p style="font-size:0.96rem;color:var(--ink-secondary);margin:0 0 14px;">${proj.summary}</p>

    <ul class="tl-bullets" style="margin-bottom:18px;">
      ${proj.highlights.map((h) => `<li>${h}</li>`).join("")}
    </ul>

    <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
      ${
        proj.hasPdf
          ? `<a class="btn btn-primary btn-sm" href="${proj.pdfUrl}" target="_blank" rel="noopener">📄 Open / Download ${proj.pdfLabel || "PDF"}</a>`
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

  const copyBib = $("#copy-bib-btn", bodyEl);
  if (copyBib && proj.bibtex) {
    copyBib.addEventListener("click", () => copyText(proj.bibtex, "BibTeX copied to clipboard"));
  }

  bindLightboxTriggers(bodyEl);
  dlg.showModal();
}

// --------------------------------------------------------------------------
// 4. Speaking, Talks, Invite Composer & Speaker Kit
// --------------------------------------------------------------------------
function renderSpeakingSection() {
  const tabsEl = $("#talk-tabs");
  const detailEl = $("#talk-detail-panel");
  const topicSelect = $("#invite-topic");
  const eventSelect = $("#invite-event");
  const orgInput = $("#invite-org");
  const draftArea = $("#invite-draft");
  const mailtoBtn = $("#invite-mailto");
  const copyBtn = $("#invite-copy");

  let activeTalk = TALK_TOPICS[0];

  function updateDraft() {
    const eventType = eventSelect.value;
    const topicTitle = topicSelect.value;
    const org = orgInput.value.trim() || "[Event / Organization Name]";
    const subject = `Speaking Invitation (${eventType}): ${topicTitle}`;
    const body = `Hi Kaushik,\n\nWe'd love to invite you for a ${eventType.toLowerCase()} with ${org} on:\n"${topicTitle}"\n\nTarget date / format: [Date & Virtual/In-person]\nAudience: [Robotics engineers / Researchers / Students]\n\nWould you be available to connect briefly on details?\n\nBest,\n[Your Name]`;

    draftArea.value = body;
    mailtoBtn.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function renderTalkDetail(talk) {
    activeTalk = talk;
    $$(".talk-tab", tabsEl).forEach((t) => t.classList.toggle("active", t.dataset.talk === talk.id));
    detailEl.innerHTML = `
      <h4>${talk.title}</h4>
      <p>${talk.abstract}</p>
      <div class="mono" style="font-size:0.7rem;color:var(--teal);font-weight:700;margin-bottom:6px;">KEY TAKEAWAYS</div>
      <ul class="talk-takeaways">
        ${talk.takeaways.map((tk) => `<li>${tk}</li>`).join("")}
      </ul>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <span class="mono" style="font-size:0.71rem;color:var(--ink-muted);">Best for: ${talk.audience}</span>
        <button type="button" class="btn btn-primary btn-sm" id="select-this-talk">Select for Invite →</button>
      </div>
    `;
    $("#select-this-talk", detailEl).addEventListener("click", () => {
      topicSelect.value = talk.title;
      updateDraft();
      orgInput.focus();
      showToast("Talk loaded into invite composer");
    });
  }

  tabsEl.innerHTML = TALK_TOPICS.map(
    (t, i) => `
      <button type="button" class="talk-tab ${i === 0 ? "active" : ""}" data-talk="${t.id}">
        <div>
          <span class="talk-tab-title">${t.title}</span>
          <span class="talk-tab-meta">${t.meta}</span>
        </div>
        <span class="mono" style="font-size:0.75rem;">0${i + 1}</span>
      </button>
    `
  ).join("");

  $$(".talk-tab", tabsEl).forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = TALK_TOPICS.find((t) => t.id === btn.dataset.talk);
      if (found) renderTalkDetail(found);
    });
  });

  topicSelect.innerHTML =
    TALK_TOPICS.map((t) => `<option value="${t.title}">${t.title}</option>`).join("") +
    `<option value="Custom Robotics / Physical AI Topic">Custom Robotics / Physical AI Topic</option>`;

  [eventSelect, topicSelect, orgInput].forEach((el) => el.addEventListener("input", updateDraft));

  copyBtn.addEventListener("click", () => copyText(draftArea.value, "Invite draft copied to clipboard"));

  // Speaker Kit buttons
  $("#copy-short-bio").addEventListener("click", () => copyText(PROFILE.shortBio, "Short speaker bio (65 words) copied"));
  $("#copy-full-bio").addEventListener("click", () => copyText(PROFILE.fullBio, "Full speaker bio (155 words) copied"));

  renderTalkDetail(activeTalk);
  updateDraft();

  // Press & Featured Articles Grid
  const pressGrid = $("#press-grid");
  if (pressGrid) {
    pressGrid.innerHTML = PRESS_FEATURES.map(
      (p) => `
        <a class="press-card" href="${p.url}" target="_blank" rel="noopener">
          <div class="press-top">
            <span class="press-outlet">${p.outlet}</span>
            <span class="press-year">${p.year}</span>
          </div>
          <div class="press-kind">${p.kind} · ${p.project}</div>
          <h4 class="press-title">${p.title}</h4>
          <p class="press-summary">${p.summary}</p>
          <span class="press-link">Read Feature ↗</span>
        </a>
      `
    ).join("");
  }

  // Past Talks & Media Grid
  const mediaGrid = $("#media-grid");
  mediaGrid.innerHTML = MEDIA_TALKS.map(
    (m) => `
      <article class="media-card">
        <button type="button" class="media-thumb" data-open-video="${m.youtubeId}" data-video-title="${m.title}" aria-label="Play ${m.title}">
          <img src="https://img.youtube.com/vi/${m.youtubeId}/hqdefault.jpg" alt="${m.title}" loading="lazy" />
          <span class="play-btn" aria-hidden="true">▶</span>
        </button>
        <div class="media-body">
          <div class="media-venue">${m.venue}</div>
          <h4>${m.title}</h4>
          <p>${m.desc}</p>
        </div>
      </article>
    `
  ).join("");

  $$("[data-open-video]", mediaGrid).forEach((btn) => {
    btn.addEventListener("click", () => openVideoModal(btn.dataset.openVideo, btn.dataset.videoTitle));
  });

  // Honors Grid
  const honorsGrid = $("#honors-grid");
  honorsGrid.innerHTML = HONORS.map(
    (h) => `
      <div class="honor-card">
        <div class="honor-year">${h.year}</div>
        <div class="honor-title">${h.title}</div>
        <div class="honor-org">${h.org}</div>
      </div>
    `
  ).join("");

  // Field Notes
  const notesGrid = $("#notes-grid");
  notesGrid.innerHTML = FIELD_NOTES.map(
    (n, idx) => `
      <button type="button" class="note-card" data-note-idx="${idx}">
        <span class="note-tag">${n.tag}</span>
        <span class="note-title">${n.title}</span>
        <span class="note-meta">${n.date} · Read note →</span>
      </button>
    `
  ).join("");

  $$(".note-card", notesGrid).forEach((btn) => {
    btn.addEventListener("click", () => {
      const note = FIELD_NOTES[Number(btn.dataset.noteIdx)];
      if (!note) return;
      const dlg = $("#spec-modal");
      $("#spec-modal-title").textContent = note.title;
      $("#spec-modal-sub").textContent = `${note.tag} · ${note.date}`;
      $("#spec-modal-body").innerHTML = `
        <p style="font-size:1rem;color:var(--ink-secondary);line-height:1.7;margin:0 0 18px;">${note.summary}</p>
        <p class="mono" style="font-size:0.78rem;color:var(--ink-muted);">
          Want to discuss this topic in a talk, workshop, or reading group? Reach out at
          <a href="mailto:${PROFILE.email}" style="color:var(--signal);text-decoration:underline;">${PROFILE.email}</a>.
        </p>
      `;
      dlg.showModal();
    });
  });
}

// --------------------------------------------------------------------------
// 5. Video Modal & Image Lightbox
// --------------------------------------------------------------------------
function openVideoModal(ytId, title) {
  const dlg = $("#video-modal");
  $("#video-modal-title").textContent = title || "Video Playback";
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
    $$("[data-close-modal]", dlg).forEach((btn) => {
      btn.addEventListener("click", () => dlg.close());
    });
  });

  // Stop YouTube audio when video modal closes
  const videoDlg = $("#video-modal");
  if (videoDlg) {
    videoDlg.addEventListener("close", () => {
      $("#video-modal-frame").innerHTML = "";
    });
  }
}

// --------------------------------------------------------------------------
// 6. ROS 2 Command Palette (Cmd/Ctrl + K)
// --------------------------------------------------------------------------
function initCommandPalette(simApi) {
  const dlg = $("#cmd-modal");
  const input = $("#cmd-input");
  const list = $("#cmd-list");

  const actions = [
    { label: "Jump to /aic_workcell (AI for Industry Challenge)", hint: "SECTION", run: () => location.hash = "#aic" },
    { label: "Jump to /speaking (Invite to Speak & Speaker Kit)", hint: "SECTION", run: () => location.hash = "#speaking" },
    { label: "Jump to /projects (CMU Course Reports & Papers)", hint: "SECTION", run: () => location.hash = "#projects" },
    { label: "Jump to /trajectory (Career Log)", hint: "SECTION", run: () => location.hash = "#trajectory" },
    {
      label: "Filter: Show all 9 exported Overleaf PDFs",
      hint: "ACTION",
      run: () => {
        pdfOnly = true;
        currentCategory = "all";
        $("#pdf-only-toggle").classList.add("active");
        $$(".filter-pill").forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
        renderProjects();
        location.hash = "#projects";
      }
    },
    {
      label: "Filter: Show all CMU Final Course Projects",
      hint: "ACTION",
      run: () => {
        pdfOnly = false;
        currentCategory = "course";
        $("#pdf-only-toggle").classList.remove("active");
        $$(".filter-pill").forEach((b) => b.classList.toggle("active", b.dataset.filter === "course"));
        renderProjects();
        location.hash = "#projects";
      }
    },
    {
      label: "Run Auto-Insert Demo on Control Bench",
      hint: "SIM",
      run: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        simApi && simApi.triggerAutoInsert();
      }
    },
    {
      label: "Copy Speaker Short Bio (65 words)",
      hint: "CLIPBOARD",
      run: () => copyText(PROFILE.shortBio, "Short speaker bio copied")
    },
    ...PROJECTS.filter((p) => p.hasPdf).map((p) => ({
      label: `Open PDF: ${p.title}`,
      hint: p.venue,
      run: () => window.open(p.pdfUrl, "_blank", "noopener")
    }))
  ];

  function renderList(q = "") {
    const query = q.trim().toLowerCase();
    const matches = actions.filter((a) => a.label.toLowerCase().includes(query) || a.hint.toLowerCase().includes(query));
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
// 7. Scroll Progress, Live TF Frame Tracker, Mobile Drawer & Reveal
// --------------------------------------------------------------------------
function initChrome() {
  const progress = $("#scroll-progress");
  const frameLabel = $("#tf-frame-label");
  const sections = [
    { id: "top", frame: "/base_link" },
    { id: "aic", frame: "/aic_workcell" },
    { id: "trajectory", frame: "/trajectory" },
    { id: "projects", frame: "/papers_lab" },
    { id: "speaking", frame: "/speaking" },
    { id: "media", frame: "/media_press" },
    { id: "notes", frame: "/field_notes" }
  ];

  function onScroll() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    if (progress) progress.style.transform = `scaleX(${pct})`;

    let active = sections[0];
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= 160) active = s;
    }
    if (frameLabel) frameLabel.textContent = `TF: ${active.frame}`;
    $$(".nav-links a").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${active.id}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const menuBtn = $("#mobile-menu-btn");
  const drawer = $("#mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    $$("a", drawer).forEach((a) => a.addEventListener("click", () => drawer.classList.remove("open")));
  }

  // Reveal observer
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  $$(".reveal").forEach((el) => io.observe(el));
}

// Boot
document.addEventListener("DOMContentLoaded", () => {
  const simApi = initAdmittanceBench();
  renderAicSection();
  renderCapabilitiesAndCareer();
  initProjectFilters();
  renderSpeakingSection();
  bindLightboxTriggers(document);
  initModals();
  initCommandPalette(simApi);
  initChrome();
});

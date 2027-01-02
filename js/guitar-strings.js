/* ==========================================================================
   kaushikb.com | Interactive Fretboard Project Explorer
   All 13 projects & 9 Overleaf papers mapped to playable, in-key guitar frets
   (E minor / G major tuning) with Karplus-Strong synthesis & Spec Modal launch
   ========================================================================== */

// Open string frequencies (low E2 -> high e4)
const OPEN_FREQS = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63];

// Row 0 = high e4 (stringIdx 5) ... Row 5 = low E2 (stringIdx 0)
const STRING_META = [
  { row: 0, sIdx: 5, note: "e", label: "Surgical", thickness: 1.05 },
  { row: 1, sIdx: 4, note: "B", label: "Vision", thickness: 1.32 },
  { row: 2, sIdx: 3, note: "G", label: "Planning", thickness: 1.6 },
  { row: 3, sIdx: 2, note: "D", label: "Grasping", thickness: 1.9 },
  { row: 4, sIdx: 1, note: "A", label: "Papers", thickness: 2.25 },
  { row: 5, sIdx: 0, note: "E", label: "Hardware", thickness: 2.65 }
];

// All 13 projects mapped to musical E-minor / G-major scale frets (frets 1–8)
export const PROJECT_FRETS = [
  // Row 0 (e4): Safety-Critical & Surgical
  { projectId: "arthur", row: 0, fret: 2, short: "ARTHuR", noteName: "F#4" },
  { projectId: "hyan", row: 0, fret: 5, short: "HyAN", noteName: "A4" },
  { projectId: "medbot", row: 0, fret: 7, short: "MedBot", noteName: "B4" },
  // Row 1 (B3): 3D Vision & SLAM
  { projectId: "dynaorb-slam3", row: 1, fret: 3, short: "DynaORB", noteName: "D4" },
  { projectId: "implicit-rgbd-neus", row: 1, fret: 5, short: "NeuS 3D", noteName: "E4" },
  // Row 2 (G3): Planning & Multi-Agent
  { projectId: "temporal-mg-tapf", row: 2, fret: 2, short: "MG-TAPF", noteName: "A3" },
  { projectId: "ackermann-coverage", row: 2, fret: 4, short: "Coverage", noteName: "B3" },
  { projectId: "magicreach", row: 2, fret: 7, short: "MagicReach", noteName: "D4" },
  // Row 3 (D3): Manipulation & Grasping
  { projectId: "pushing-grasping-drl", row: 3, fret: 2, short: "Push-Grasp", noteName: "E3" },
  { projectId: "pose-aware-grasping", row: 3, fret: 5, short: "SE(3) NDF", noteName: "G3" },
  // Row 4 (A2): Research Manuscripts
  { projectId: "kmf-velocity-control", row: 4, fret: 2, short: "KMF IEEE", noteName: "B2" },
  { projectId: "ocrtoc-segmentation", row: 4, fret: 5, short: "OCRTOC", noteName: "D3" },
  // Row 5 (E2): Hardware & Swarms
  { projectId: "robotic-fish", row: 5, fret: 3, short: "RoboFish", noteName: "G2" },
  { projectId: "stoch-crazyswarm", row: 5, fret: 7, short: "Swarm/Stoch", noteName: "B2" }
];

export function initFretboardExplorer({ projects, onOpenProject, onFilterSelect }) {
  const canvas = document.getElementById("guitar-canvas");
  const readoutEl = document.getElementById("fret-readout");
  if (!canvas) return null;

  const ctx = canvas.getContext("2d");
  const projectMap = new Map(projects.map((p) => [p.id, p]));

  let audioCtx = null;
  let muted = false;
  let W = 960;
  let H = 204;
  let activeFilter = "all";
  let hoveredNode = null;

  const FRET_COUNT = 8;
  const NUT_X = 96;

  const strings = STRING_META.map((m) => ({
    ...m,
    amp: 0,
    phase: 0,
    startX: NUT_X,
    glow: 0,
    lastPluck: 0
  }));

  function freqFor(row, fret) {
    const sIdx = STRING_META[row].sIdx;
    return OPEN_FREQS[sIdx] * Math.pow(2, fret / 12);
  }

  function ensureAudio() {
    if (muted) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playPluck(freq, velocity = 0.72) {
    const ac = ensureAudio();
    if (!ac) return;
    const sr = ac.sampleRate;
    const duration = 1.9;
    const totalSamples = Math.floor(sr * duration);
    const buffer = ac.createBuffer(1, totalSamples, sr);
    const out = buffer.getChannelData(0);

    const period = Math.max(2, Math.round(sr / freq));
    const ring = new Float32Array(period);
    let prev = 0;
    for (let i = 0; i < period; i++) {
      const white = (Math.random() * 2 - 1) * velocity;
      prev = 0.54 * white + 0.46 * prev;
      ring[i] = prev;
    }

    let ptr = 0;
    const decay = 0.9942;
    for (let n = 0; n < totalSamples; n++) {
      const curr = ring[ptr];
      const next = ring[(ptr + 1) % period];
      out[n] = curr;
      ring[ptr] = 0.5 * (curr + next) * decay;
      ptr = (ptr + 1) % period;
    }

    const src = ac.createBufferSource();
    src.buffer = buffer;

    const filter = ac.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = Math.min(3800, freq * 7.2);

    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.22, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start();
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    W = Math.max(320, Math.round(rect.width));
    H = Math.max(188, Math.round(rect.height));
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function rowY(row) {
    const pad = 26;
    return pad + (row / 5) * (H - pad * 2);
  }

  function fretWireX(f) {
    return NUT_X + ((W - NUT_X - 24) * f) / FRET_COUNT;
  }

  function nodePos(node) {
    const x = (fretWireX(node.fret - 1) + fretWireX(node.fret)) / 2;
    const y = rowY(node.row);
    return { x, y };
  }

  function nodeMatchesFilter(node) {
    if (activeFilter === "all") return true;
    const p = projectMap.get(node.projectId);
    if (!p) return false;
    if (activeFilter === "pdf") return Boolean(p.hasPdf);
    return p.categories.includes(activeFilter);
  }

  function pluckNode(node, strength = 0.95) {
    const s = strings[node.row];
    if (!s) return;
    const now = performance.now();
    if (now - s.lastPluck < 70) return;
    s.lastPluck = now;
    const pos = nodePos(node);
    s.amp = Math.min(10, 7.5 * strength);
    s.phase = 0;
    s.startX = pos.x;
    s.glow = 1.0;
    playPluck(freqFor(node.row, node.fret), Math.min(0.95, 0.55 + strength * 0.35));
  }

  function pluckOpenRow(row, strength = 0.65) {
    const s = strings[row];
    if (!s) return;
    const now = performance.now();
    if (now - s.lastPluck < 90) return;
    s.lastPluck = now;
    s.amp = Math.min(8, 6 * strength);
    s.phase = 0;
    s.startX = NUT_X;
    s.glow = 0.7;
    playPluck(OPEN_FREQS[s.sIdx], 0.52);
  }

  function updateReadout(node) {
    if (!readoutEl) return;
    if (!node) {
      readoutEl.innerHTML = `
        <span class="fret-readout-hint">Hover any glowing fret to preview &amp; pluck · Click a fret to open its project spec &amp; PDF</span>
      `;
      return;
    }
    const proj = projectMap.get(node.projectId);
    if (!proj) return;
    const badges = [
      proj.hasPdf ? `<span class="fret-pill pdf">PDF</span>` : "",
      proj.youtubeId ? `<span class="fret-pill video">VIDEO</span>` : ""
    ].join("");
    readoutEl.innerHTML = `
      <div class="fret-readout-main">
        <span class="fret-note-chip">${node.noteName} · F${node.fret}</span>
        <strong>${proj.title}</strong>
        <span class="fret-venue">${proj.venue} (${proj.year})</span>
        ${badges}
      </div>
      <span class="fret-click-cta">Click fret to inspect →</span>
    `;
  }

  function strumFilter(filterKey, syncGrid = true) {
    activeFilter = filterKey;
    document.querySelectorAll("[data-fret-chord]").forEach((b) => {
      b.classList.toggle("active", b.dataset.fretChord === filterKey);
    });

    // Strum matching nodes low-to-high (row 5 -> row 0)
    const matching = PROJECT_FRETS.filter(nodeMatchesFilter).sort((a, b) => b.row - a.row || a.fret - b.fret);
    // Pick up to one representative note per string for a crisp harmonic chord strum
    const perRow = new Map();
    matching.forEach((n) => {
      if (!perRow.has(n.row)) perRow.set(n.row, n);
    });
    const chordNotes = Array.from(perRow.values()).sort((a, b) => b.row - a.row);
    chordNotes.forEach((n, idx) => {
      setTimeout(() => pluckNode(n, 0.9), idx * 48);
    });

    if (matching.length > 0) updateReadout(matching[0]);
    if (syncGrid && onFilterSelect) onFilterSelect(filterKey);
  }

  function draw() {
    // Warm rosewood fretboard surface
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#1c1714");
    grad.addColorStop(1, "#120f0d");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Nut
    ctx.fillStyle = "rgba(244, 241, 234, 0.3)";
    ctx.fillRect(NUT_X, 0, 3, H);

    // Fret wires & fret numbers
    for (let f = 1; f <= FRET_COUNT; f++) {
      const x = fretWireX(f);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.085)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }

    // Classic pearloid inlay dots (frets 3, 5, 7)
    [3, 5, 7].forEach((f) => {
      const cx = (fretWireX(f - 1) + fretWireX(f)) / 2;
      ctx.fillStyle = "rgba(244, 241, 234, 0.1)";
      ctx.beginPath();
      ctx.arc(cx, H / 2, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw 6 strings
    strings.forEach((s) => {
      const y0 = rowY(s.row);
      s.phase += 0.56 + (5 - s.row) * 0.06;
      s.amp *= 0.942;
      s.glow *= 0.93;
      if (s.amp < 0.04) s.amp = 0;

      // Left domain & tuning label
      ctx.fillStyle = s.glow > 0.15 ? "#ff7a52" : "rgba(244, 241, 234, 0.72)";
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = "right";
      ctx.fillText(s.label.toUpperCase(), NUT_X - 24, y0 + 3.2);

      ctx.fillStyle = "rgba(244, 241, 234, 0.4)";
      ctx.fillText(s.note, NUT_X - 9, y0 + 3.2);

      // Vibrating string: rigid left of fretted startX, vibrating right of startX
      const disp = Math.sin(s.phase) * s.amp;
      ctx.save();
      const baseColor = s.row >= 3 ? "#cfa47a" : "#d8dde6";
      ctx.strokeStyle = s.glow > 0.2 ? "#ff7a52" : baseColor;
      ctx.globalAlpha = s.glow > 0.2 ? 0.95 : 0.62;
      ctx.lineWidth = s.thickness;
      if (s.glow > 0.2) {
        ctx.shadowColor = "rgba(255, 91, 46, 0.42)";
        ctx.shadowBlur = 7;
      }

      ctx.beginPath();
      ctx.moveTo(NUT_X, y0);
      if (s.amp > 0.05 && s.startX > NUT_X) {
        ctx.lineTo(s.startX, y0);
        const midX = (s.startX + W) / 2;
        ctx.quadraticCurveTo(midX, y0 + disp * 2.0, W, y0);
      } else {
        const midX = (NUT_X + W) / 2;
        ctx.quadraticCurveTo(midX, y0 + disp * 2.0, W, y0);
      }
      ctx.stroke();
      ctx.restore();
    });

    // Draw playable Project Fret Nodes
    PROJECT_FRETS.forEach((node) => {
      const { x, y } = nodePos(node);
      const active = nodeMatchesFilter(node);
      const isHovered = hoveredNode && hoveredNode.projectId === node.projectId;
      const proj = projectMap.get(node.projectId);
      const isPdf = proj && proj.hasPdf;

      ctx.save();
      if (!active) {
        ctx.globalAlpha = 0.22;
      }

      // Outer pulse halo on hover or active match
      if (isHovered) {
        ctx.fillStyle = "rgba(255, 91, 46, 0.28)";
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.fill();
      }

      // Fret pill marker
      const pillW = Math.max(58, Math.min(82, (W - NUT_X) / FRET_COUNT - 10));
      const pillH = 22;
      const rx = x - pillW / 2;
      const ry = y - pillH / 2;

      ctx.fillStyle = isHovered
        ? "#e84c22"
        : isPdf
          ? "#1e2631"
          : "#162426";
      ctx.strokeStyle = isHovered
        ? "#ffb199"
        : isPdf
          ? "#ff5b2e"
          : "#22d3be";
      ctx.lineWidth = isHovered ? 2 : 1.3;

      ctx.beginPath();
      ctx.roundRect(rx, ry, pillW, pillH, 11);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText(node.short, x, y + 3.3);
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  function hitTest(x, y) {
    const pillHalfW = Math.max(30, Math.min(44, ((W - NUT_X) / FRET_COUNT) * 0.45));
    for (const node of PROJECT_FRETS) {
      const p = nodePos(node);
      if (Math.abs(x - p.x) <= pillHalfW && Math.abs(y - p.y) <= 14) {
        return node;
      }
    }
    return null;
  }

  let prevY = null;
  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    const hit = hitTest(x, y);
    if (hit) {
      canvas.style.cursor = "pointer";
      if (!hoveredNode || hoveredNode.projectId !== hit.projectId) {
        hoveredNode = hit;
        pluckNode(hit, 0.85);
        updateReadout(hit);
      }
      prevY = y;
      return;
    }

    canvas.style.cursor = "default";
    if (hoveredNode) {
      hoveredNode = null;
      updateReadout(null);
    }

    // Swiping across open strings gently plucks them
    if (prevY !== null && x > NUT_X) {
      for (let row = 0; row < 6; row++) {
        const sy = rowY(row);
        if ((prevY < sy && y >= sy) || (prevY > sy && y <= sy)) {
          pluckOpenRow(row, 0.55);
        }
      }
    }
    prevY = y;
  });

  canvas.addEventListener("pointerleave", () => {
    prevY = null;
    hoveredNode = null;
    updateReadout(null);
  });

  canvas.addEventListener("pointerdown", (e) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const hit = hitTest(x, y);
    if (hit) {
      pluckNode(hit, 1.0);
      if (onOpenProject) onOpenProject(hit.projectId);
    } else if (x > NUT_X) {
      let bestRow = 0;
      let bestD = Infinity;
      for (let row = 0; row < 6; row++) {
        const d = Math.abs(y - rowY(row));
        if (d < bestD) {
          bestD = d;
          bestRow = row;
        }
      }
      pluckOpenRow(bestRow, 0.8);
    }
  });

  // Chord filter buttons
  document.querySelectorAll("[data-fret-chord]").forEach((btn) => {
    btn.addEventListener("click", () => strumFilter(btn.dataset.fretChord, true));
  });

  const muteBtn = document.getElementById("guitar-mute-btn");
  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      muted = !muted;
      muteBtn.textContent = muted ? "Sound: Off" : "Sound: On";
      muteBtn.classList.toggle("active", !muted);
    });
  }

  updateReadout(null);

  return {
    syncFilter(cat, onlyPdf) {
      activeFilter = onlyPdf ? "pdf" : cat;
      document.querySelectorAll("[data-fret-chord]").forEach((b) => {
        b.classList.toggle("active", b.dataset.fretChord === activeFilter);
      });
    },
    strumFilter
  };
}

/* ==========================================================================
   kaushikb.com — Subtle Interactive 6-String Guitar Fretboard Strip
   Damped string-wave canvas + Karplus-Strong acoustic guitar synthesis
   ========================================================================== */

export function initGuitarStrings() {
  const canvas = document.getElementById("guitar-canvas");
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");

  const CHORDS = {
    open: {
      name: "Standard (E A D G B e)",
      notes: ["E2", "A2", "D3", "G3", "B3", "E4"],
      freqs: [82.41, 110.0, 146.83, 196.0, 246.94, 329.63],
      frets: [0, 0, 0, 0, 0, 0]
    },
    em9: {
      name: "Em9",
      notes: ["E2", "B2", "E3", "G3", "D4", "F#4"],
      freqs: [82.41, 123.47, 164.81, 196.0, 293.66, 369.99],
      frets: [0, 2, 2, 0, 3, 2]
    },
    cmaj7: {
      name: "Cmaj7",
      notes: ["E2", "C3", "E3", "G3", "B3", "E4"],
      freqs: [82.41, 130.81, 164.81, 196.0, 246.94, 329.63],
      frets: [0, 3, 2, 0, 0, 0]
    },
    dadd9: {
      name: "Dadd9",
      notes: ["E2", "A2", "D3", "A3", "D4", "E4"],
      freqs: [82.41, 110.0, 146.83, 220.0, 293.66, 329.63],
      frets: [0, 0, 0, 2, 3, 0]
    }
  };

  let currentChordKey = "em9";
  let audioCtx = null;
  let muted = false;
  let W = 900;
  let H = 148;

  // 6 strings (top = high e, bottom = low E, like guitar TAB / player view)
  const strings = [0, 1, 2, 3, 4, 5].map((i) => ({
    idx: 5 - i, // map visual row 0 -> high E (index 5), row 5 -> low E (index 0)
    amp: 0,
    phase: 0,
    pluckX: 0.5,
    glow: 0,
    thickness: 1.0 + i * 0.34,
    lastPluck: 0
  }));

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

  // Warm Karplus-Strong plucked acoustic guitar synthesis
  function playPluck(freq, velocity = 0.7) {
    const ac = ensureAudio();
    if (!ac) return;
    const sr = ac.sampleRate;
    const duration = 2.0;
    const totalSamples = Math.floor(sr * duration);
    const buffer = ac.createBuffer(1, totalSamples, sr);
    const out = buffer.getChannelData(0);

    const period = Math.max(2, Math.round(sr / freq));
    const ring = new Float32Array(period);
    // Warm filtered noise burst for pluck excitation
    let prev = 0;
    for (let i = 0; i < period; i++) {
      const white = (Math.random() * 2 - 1) * velocity;
      prev = 0.55 * white + 0.45 * prev;
      ring[i] = prev;
    }

    let ptr = 0;
    const decay = 0.9945;
    for (let n = 0; n < totalSamples; n++) {
      const curr = ring[ptr];
      const next = ring[(ptr + 1) % period];
      out[n] = curr;
      ring[ptr] = 0.5 * (curr + next) * decay;
      ptr = (ptr + 1) % period;
    }

    const src = ac.createBufferSource();
    src.buffer = buffer;

    // Gentle acoustic body warmth filter
    const filter = ac.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = Math.min(3600, freq * 7.5);

    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.24, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start();
  }

  function pluckRow(rowIdx, normX = 0.5, strength = 1.0) {
    const s = strings[rowIdx];
    if (!s) return;
    const now = performance.now();
    if (now - s.lastPluck < 75) return;
    s.lastPluck = now;
    s.amp = Math.min(11, 7.5 * strength);
    s.phase = 0;
    s.pluckX = Math.max(0.12, Math.min(0.88, normX));
    s.glow = 1.0;

    const chord = CHORDS[currentChordKey];
    playPluck(chord.freqs[s.idx], Math.min(0.95, 0.55 + strength * 0.35));
  }

  function strumChord(chordKey) {
    if (chordKey && CHORDS[chordKey]) {
      currentChordKey = chordKey;
      document.querySelectorAll("[data-chord]").forEach((b) => {
        b.classList.toggle("active", b.dataset.chord === chordKey);
      });
    }
    // Downstroke: low E (row 5) -> high e (row 0)
    for (let step = 0; step < 6; step++) {
      const row = 5 - step;
      setTimeout(() => pluckRow(row, 0.58 + step * 0.02, 0.92), step * 44);
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    W = Math.max(300, Math.round(rect.width));
    H = Math.max(132, Math.round(rect.height));
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function rowY(i) {
    const pad = 22;
    return pad + (i / 5) * (H - pad * 2);
  }

  function draw() {
    // Rosewood-tinted dark fretboard backdrop
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#1d1815");
    grad.addColorStop(1, "#14110f");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle metallic fret wires
    const nutX = 52;
    const fretCount = 9;
    ctx.fillStyle = "rgba(244, 241, 234, 0.25)";
    ctx.fillRect(nutX, 0, 3, H);

    const fretXs = [nutX];
    for (let f = 1; f <= fretCount; f++) {
      const x = nutX + ((W - nutX - 24) * f) / fretCount;
      fretXs.push(x);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }

    // Classic pearloid fret inlay dots (frets 3, 5, 7)
    [3, 5, 7].forEach((f) => {
      if (f < fretXs.length) {
        const cx = (fretXs[f - 1] + fretXs[f]) / 2;
        ctx.fillStyle = "rgba(244, 241, 234, 0.14)";
        ctx.beginPath();
        ctx.arc(cx, H / 2, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    const chord = CHORDS[currentChordKey];

    // Draw 6 strings with damped harmonic vibration
    strings.forEach((s, row) => {
      const y0 = rowY(row);
      s.phase += 0.55 + (5 - row) * 0.07;
      s.amp *= 0.945;
      s.glow *= 0.93;
      if (s.amp < 0.04) s.amp = 0;

      const disp = Math.sin(s.phase) * s.amp;

      // Note label at nut
      ctx.fillStyle = s.glow > 0.15 ? "#ff7a52" : "rgba(244, 241, 234, 0.52)";
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textAlign = "right";
      ctx.fillText(chord.notes[s.idx], nutX - 10, y0 + 3.5);

      // Fretted finger marker (subtle glowing orange dot on fretted notes)
      const fretNum = chord.frets[s.idx];
      if (fretNum > 0 && fretNum < fretXs.length) {
        const fx = (fretXs[fretNum - 1] + fretXs[fretNum]) / 2;
        ctx.fillStyle = "rgba(232, 76, 34, 0.28)";
        ctx.beginPath();
        ctx.arc(fx, y0, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ff5b2e";
        ctx.beginPath();
        ctx.arc(fx, y0, 3.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bronze/steel vibrating string curve
      ctx.save();
      const baseColor = row >= 3 ? "#cfa47a" : "#d8dde6";
      ctx.strokeStyle = s.glow > 0.2 ? "#ff7a52" : baseColor;
      ctx.globalAlpha = s.glow > 0.2 ? 0.95 : 0.72;
      ctx.lineWidth = s.thickness;
      if (s.glow > 0.2) {
        ctx.shadowColor = "rgba(255, 91, 46, 0.45)";
        ctx.shadowBlur = 8;
      }
      ctx.beginPath();
      ctx.moveTo(nutX, y0);
      const ctrlX = nutX + (W - nutX) * s.pluckX;
      ctx.quadraticCurveTo(ctrlX, y0 + disp * 2.1, W, y0);
      ctx.stroke();
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  // Pointer interactions: swipe across strings to strum, or click any string
  let prevY = null;
  function handleMove(clientX, clientY, isClick = false) {
    const r = canvas.getBoundingClientRect();
    const x = clientX - r.left;
    const y = clientY - r.top;
    const normX = x / W;

    if (isClick) {
      let bestRow = 0;
      let bestD = Infinity;
      for (let i = 0; i < 6; i++) {
        const d = Math.abs(y - rowY(i));
        if (d < bestD) {
          bestD = d;
          bestRow = i;
        }
      }
      pluckRow(bestRow, normX, 1.0);
      prevY = y;
      return;
    }

    if (prevY !== null) {
      for (let i = 0; i < 6; i++) {
        const sy = rowY(i);
        if ((prevY < sy && y >= sy) || (prevY > sy && y <= sy)) {
          const speed = Math.min(1.2, Math.max(0.5, Math.abs(y - prevY) / 14));
          pluckRow(i, normX, speed);
        }
      }
    }
    prevY = y;
  }

  canvas.addEventListener("pointerdown", (e) => handleMove(e.clientX, e.clientY, true));
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" || e.buttons > 0) {
      handleMove(e.clientX, e.clientY, false);
    }
  });
  canvas.addEventListener("pointerleave", () => {
    prevY = null;
  });

  // Chord buttons & mute toggle
  document.querySelectorAll("[data-chord]").forEach((btn) => {
    btn.addEventListener("click", () => strumChord(btn.dataset.chord));
  });

  const muteBtn = document.getElementById("guitar-mute-btn");
  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      muted = !muted;
      muteBtn.textContent = muted ? "Sound: Off" : "Sound: On";
      muteBtn.classList.toggle("active", !muted);
    });
  }

  return { strumChord };
}

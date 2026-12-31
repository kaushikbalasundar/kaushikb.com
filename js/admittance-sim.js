/* ==========================================================================
   kaushikb.com — Interactive Admittance Cable-Insertion Control Sandbox
   Live 2-link analytical IK + spring-damper admittance physics + Verlet cable
   + MuJoCo / Gazebo sim-to-sim skin toggle + real-time F/T oscilloscope
   ========================================================================== */

export function initAdmittanceBench() {
  const canvas = document.getElementById("admittance-canvas");
  const scope = document.getElementById("scope-canvas");
  if (!canvas || !scope) return null;

  const ctx = canvas.getContext("2d");
  const sctx = scope.getContext("2d");

  // UI elements
  const lockPill = document.getElementById("sim-lock-pill");
  const kpSlider = document.getElementById("kp-slider");
  const bdSlider = document.getElementById("bd-slider");
  const kpVal = document.getElementById("kp-val");
  const bdVal = document.getElementById("bd-val");
  const readoutQ1 = document.getElementById("ro-q1");
  const readoutQ2 = document.getElementById("ro-q2");
  const readoutF = document.getElementById("ro-force");
  const readoutErr = document.getElementById("ro-err");

  // Simulation state (normalized in logical CSS px)
  let W = 560;
  let H = 360;
  let base = { x: 108, y: 266 };
  let L1 = 152;
  let L2 = 138;
  let port = { x: 370, y: 254, w: 30, depth: 36 };

  const state = {
    mode: "admittance", // "admittance" | "stiff"
    simSkin: "mujoco",  // "mujoco" | "gazebo"
    kp: 180,
    bd: 26,
    target: { x: 318, y: 158 },
    ee: { x: 318, y: 158 },
    vel: { x: 0, y: 0 },
    force: { x: 0, y: 0 },
    dragging: false,
    autoInserting: false,
    autoPhase: 0,
    locked: false,
    q1: -0.7,
    q2: 1.2,
    t: 0
  };

  // Force history for oscilloscope
  const scopeLen = 130;
  const fxHist = new Array(scopeLen).fill(0);
  const fyHist = new Array(scopeLen).fill(0);

  // Verlet chain for deformable orange fiber-optic cable
  const cableNodes = [];
  const CABLE_SEGS = 18;
  function resetCable() {
    cableNodes.length = 0;
    const anchorX = Math.max(W - 64, port.x + 88);
    const anchorY = port.y + 34;
    for (let i = 0; i <= CABLE_SEGS; i++) {
      const f = i / CABLE_SEGS;
      const x = state.ee.x + (anchorX - state.ee.x) * f;
      const y = state.ee.y + (anchorY - state.ee.y) * f + Math.sin(f * Math.PI) * 32;
      cableNodes.push({ x, y, px: x, py: y });
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    W = Math.max(300, Math.round(rect.width));
    H = Math.max(260, Math.round(rect.height));
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const srect = scope.getBoundingClientRect();
    scope.width = Math.max(160, Math.round(srect.width)) * dpr;
    scope.height = Math.max(48, Math.round(srect.height)) * dpr;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Proportional geometry
    base = { x: Math.round(W * 0.2), y: Math.round(H * 0.74) };
    const reachScale = Math.min(W / 540, H / 340);
    L1 = Math.round(156 * Math.max(0.74, reachScale));
    L2 = Math.round(142 * Math.max(0.74, reachScale));
    port = {
      x: Math.round(W * 0.68),
      y: Math.round(H * 0.65),
      w: 28,
      depth: 36
    };

    if (!state.dragging && !state.locked) {
      state.target = { x: port.x - 42, y: port.y - 108 };
      state.ee = { ...state.target };
    }
    resetCable();
  }

  resize();
  window.addEventListener("resize", resize);

  // Clamp point inside 2-link workspace
  function clampWorkspace(pt) {
    const dx = pt.x - base.x;
    const dy = pt.y - base.y;
    const dist = Math.hypot(dx, dy) || 1;
    const maxR = L1 + L2 - 12;
    const minR = Math.abs(L1 - L2) + 28;
    let nx = pt.x;
    let ny = pt.y;
    if (dist > maxR) {
      nx = base.x + (dx / dist) * maxR;
      ny = base.y + (dy / dist) * maxR;
    } else if (dist < minR) {
      nx = base.x + (dx / dist) * minR;
      ny = base.y + (dy / dist) * minR;
    }
    ny = Math.min(port.y + port.depth - 6, Math.max(38, ny));
    nx = Math.min(W - 36, Math.max(40, nx));
    return { x: nx, y: ny };
  }

  // Analytical 2-link IK (elbow-up configuration in canvas Y-down coordinates)
  function solveIK(ee) {
    const dx = ee.x - base.x;
    const dy = ee.y - base.y;
    const d2 = dx * dx + dy * dy;
    const maxR = L1 + L2 - 2;
    const d = Math.min(maxR, Math.max(Math.abs(L1 - L2) + 2, Math.sqrt(d2)));
    const cosQ2 = Math.max(-1, Math.min(1, (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
    const q2 = Math.acos(cosQ2);
    const k1 = L1 + L2 * Math.cos(q2);
    const k2 = L2 * Math.sin(q2);
    const q1 = Math.atan2(dy, dx) - Math.atan2(k2, k1);
    const elbow = {
      x: base.x + L1 * Math.cos(q1),
      y: base.y + L1 * Math.sin(q1)
    };
    const tip = {
      x: elbow.x + L2 * Math.cos(q1 + q2),
      y: elbow.y + L2 * Math.sin(q1 + q2)
    };
    state.q1 = q1;
    state.q2 = q2;
    return { elbow, tip };
  }

  // Contact environment: DIN rail deck + SC port chamfer walls
  function computeContactForce(pos, vel) {
    let fx = 0;
    let fy = 0;
    const deckY = port.y;
    const halfW = port.w / 2;
    const chamferOuter = halfW + 24;
    const dxPort = pos.x - port.x;
    const absDx = Math.abs(dxPort);

    if (pos.y > deckY - 4) {
      if (absDx <= halfW - 3) {
        // Inside SC port channel — gentle centering wall & bottom stop
        const wallPen = Math.max(0, absDx - (halfW - 9));
        if (wallPen > 0) {
          fx += -Math.sign(dxPort) * wallPen * 16 - vel.x * 0.4;
        }
        const bottomY = deckY + port.depth - 8;
        if (pos.y > bottomY) {
          fy += (bottomY - pos.y) * 34 - vel.y * 0.8;
        }
      } else if (absDx < chamferOuter) {
        // Beveled chamfer funnel: surface slopes down toward port center!
        const frac = (absDx - (halfW - 3)) / (chamferOuter - (halfW - 3));
        const chamferY = deckY + (1 - frac) * 10 - 6;
        if (pos.y > chamferY) {
          const pen = pos.y - chamferY;
          // Surface normal points upward and inward toward port center
          const sign = Math.sign(dxPort) || 1;
          const nx = -sign * 0.62;
          const ny = -0.78;
          const kEnv = state.mode === "admittance" ? 19 : 36;
          fx += nx * pen * kEnv;
          fy += ny * pen * kEnv;
        }
      } else {
        // Flat taskboard deck outside port
        const pen = pos.y - (deckY - 6);
        if (pen > 0) {
          fy += -pen * 34 - vel.y * 0.6;
        }
      }
    }
    return { fx, fy };
  }

  function stepPhysics(dt) {
    state.t += dt;

    // Autonomous insertion demo sequence
    if (state.autoInserting) {
      state.autoPhase += dt;
      if (state.autoPhase < 0.75) {
        // Approach slightly off-center (+13px) to showcase chamfer compliance!
        state.target.x += (port.x + 13 - state.target.x) * 0.12;
        state.target.y += (port.y - 46 - state.target.y) * 0.12;
      } else if (state.autoPhase < 2.2) {
        // Push downward into chamfer; admittance self-aligns while stiff binds!
        state.target.x += (port.x + (state.mode === "admittance" ? 5 : 13) - state.target.x) * 0.08;
        state.target.y += (port.y + port.depth - 8 - state.target.y) * 0.07;
      } else {
        state.autoInserting = false;
      }
    }

    const clampedTarget = clampWorkspace(state.target);
    const mass = 1.0;
    const effKp = state.mode === "admittance" ? state.kp : Math.max(state.kp * 3.1, 460);
    const effBd = state.mode === "admittance" ? state.bd : Math.max(state.bd * 1.35, 34);

    // Substep for rock-solid contact stability
    const sub = 4;
    const h = dt / sub;
    let lastForce = { fx: 0, fy: 0 };

    for (let s = 0; s < sub; s++) {
      const fSpringX = effKp * (clampedTarget.x - state.ee.x) - effBd * state.vel.x;
      const fSpringY = effKp * (clampedTarget.y - state.ee.y) - effBd * state.vel.y;
      const contact = computeContactForce(state.ee, state.vel);
      lastForce = contact;

      // Admittance yields readily to external contact force; stiff mode resists lateral compliance
      const complianceGain = state.mode === "admittance" ? 18.0 : 4.2;
      const ax = (fSpringX + contact.fx * complianceGain) / mass;
      const ay = (fSpringY + contact.fy * complianceGain) / mass;

      state.vel.x += ax * h;
      state.vel.y += ay * h;
      state.vel.x *= 0.96;
      state.vel.y *= 0.96;

      state.ee.x += state.vel.x * h;
      state.ee.y += state.vel.y * h;
      const cl = clampWorkspace(state.ee);
      state.ee.x = cl.x;
      state.ee.y = cl.y;
    }

    // Scale virtual force to realistic Newtons
    const forceScale = state.mode === "admittance" ? 0.14 : 0.34;
    state.force.x = lastForce.fx * forceScale;
    state.force.y = lastForce.fy * forceScale;

    // Check insertion lock
    const dx = Math.abs(state.ee.x - port.x);
    const dy = Math.abs(state.ee.y - (port.y + port.depth - 10));
    state.locked = dx < 7 && dy < 11;

    // Update Verlet flexible cable
    const anchorX = Math.max(W - 56, port.x + 88);
    const anchorY = port.y + 34;
    const segLen = Math.hypot(anchorX - port.x, 42) / CABLE_SEGS * 1.38;

    cableNodes[0].x = state.ee.x + 12;
    cableNodes[0].y = state.ee.y + 8;
    cableNodes[CABLE_SEGS].x = anchorX;
    cableNodes[CABLE_SEGS].y = anchorY;

    for (let i = 1; i < CABLE_SEGS; i++) {
      const n = cableNodes[i];
      const vx = (n.x - n.px) * 0.92;
      const vy = (n.y - n.py) * 0.92;
      n.px = n.x;
      n.py = n.y;
      n.x += vx;
      n.y += vy + 0.38; // gravity
      if (n.y > port.y + 42) n.y = port.y + 42;
    }
    for (let iter = 0; iter < 6; iter++) {
      cableNodes[0].x = state.ee.x + 12;
      cableNodes[0].y = state.ee.y + 8;
      cableNodes[CABLE_SEGS].x = anchorX;
      cableNodes[CABLE_SEGS].y = anchorY;
      for (let i = 0; i < CABLE_SEGS; i++) {
        const a = cableNodes[i];
        const b = cableNodes[i + 1];
        const ddx = b.x - a.x;
        const ddy = b.y - a.y;
        const dist = Math.hypot(ddx, ddy) || 0.001;
        const diff = (dist - segLen) / dist;
        if (i !== 0) {
          a.x += ddx * 0.5 * diff;
          a.y += ddy * 0.5 * diff;
        }
        if (i + 1 !== CABLE_SEGS) {
          b.x -= ddx * 0.5 * diff;
          b.y -= ddy * 0.5 * diff;
        }
      }
    }

    // Push oscilloscope samples
    fxHist.push(state.force.x);
    fyHist.push(state.force.y);
    if (fxHist.length > scopeLen) fxHist.shift();
    if (fyHist.length > scopeLen) fyHist.shift();
  }

  function drawScene() {
    const isMj = state.simSkin === "mujoco";
    const bgTop = isMj ? "#121318" : "#0b131c";
    const bgBot = isMj ? "#0b0d11" : "#091018";
    const gridCol = isMj ? "rgba(245, 166, 35, 0.075)" : "rgba(34, 211, 190, 0.085)";
    const linkCol = isMj ? "#d8dee9" : "#c7dce8";
    const accentCol = isMj ? "#f5a623" : "#22d3be";

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, bgTop);
    grad.addColorStop(1, bgBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle engineering grid
    ctx.strokeStyle = gridCol;
    ctx.lineWidth = 1;
    const step = 28;
    ctx.beginPath();
    for (let x = step; x < W; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
    }
    for (let y = step; y < H; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
    }
    ctx.stroke();

    // Workspace reach boundary arc
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.arc(base.x, base.y, L1 + L2 - 12, -Math.PI * 0.9, 0.2);
    ctx.stroke();
    ctx.restore();

    // Taskboard DIN rail & SC port housing
    const railTop = port.y;
    ctx.fillStyle = "#1c232d";
    ctx.fillRect(port.x - 95, railTop, W - (port.x - 95) - 18, H - railTop - 16);
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(port.x - 95, railTop, W - (port.x - 95) - 18, H - railTop - 16);

    // SC port cavity + beveled chamfer funnel
    const hw = port.w / 2;
    ctx.fillStyle = state.locked ? "rgba(34, 197, 94, 0.22)" : "rgba(232, 76, 34, 0.16)";
    ctx.beginPath();
    ctx.moveTo(port.x - hw - 18, railTop);
    ctx.lineTo(port.x - hw, railTop + 10);
    ctx.lineTo(port.x - hw, railTop + port.depth);
    ctx.lineTo(port.x + hw, railTop + port.depth);
    ctx.lineTo(port.x + hw, railTop + 10);
    ctx.lineTo(port.x + hw + 18, railTop);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = state.locked ? "#4ade80" : accentCol;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(port.x - hw - 18, railTop);
    ctx.lineTo(port.x - hw, railTop + 10);
    ctx.lineTo(port.x - hw, railTop + port.depth);
    ctx.lineTo(port.x + hw, railTop + port.depth);
    ctx.lineTo(port.x + hw, railTop + 10);
    ctx.lineTo(port.x + hw + 18, railTop);
    ctx.stroke();

    // Port label
    ctx.fillStyle = "rgba(255,255,255,0.62)";
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText("SC_PORT_01", port.x, railTop + port.depth + 20);

    // Draw flexible safety-orange fiber-optic cable
    ctx.save();
    ctx.strokeStyle = "#ff5b2e";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = "rgba(255, 91, 46, 0.35)";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(cableNodes[0].x, cableNodes[0].y);
    for (let i = 1; i < cableNodes.length; i++) {
      ctx.lineTo(cableNodes[i].x, cableNodes[i].y);
    }
    ctx.stroke();
    ctx.restore();

    // Solve IK
    const { elbow, tip } = solveIK(state.ee);

    // Virtual spring line from target setpoint to actual compliant end-effector
    const tgt = clampWorkspace(state.target);
    ctx.save();
    ctx.strokeStyle = state.mode === "admittance" ? "rgba(34, 211, 190, 0.55)" : "rgba(255, 91, 46, 0.5)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(tgt.x, tgt.y);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    ctx.restore();

    // Target reticle (draggable setpoint)
    ctx.save();
    ctx.strokeStyle = accentCol;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(tgt.x, tgt.y, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(tgt.x - 16, tgt.y);
    ctx.lineTo(tgt.x - 7, tgt.y);
    ctx.moveTo(tgt.x + 7, tgt.y);
    ctx.lineTo(tgt.x + 16, tgt.y);
    ctx.moveTo(tgt.x, tgt.y - 16);
    ctx.lineTo(tgt.x, tgt.y - 7);
    ctx.moveTo(tgt.x, tgt.y + 7);
    ctx.lineTo(tgt.x, tgt.y + 16);
    ctx.stroke();
    ctx.restore();

    // Pedestal base
    ctx.fillStyle = "#222a36";
    ctx.fillRect(base.x - 28, base.y, 56, H - base.y - 16);
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.strokeRect(base.x - 28, base.y, 56, H - base.y - 16);

    // Draw robot links (UR5e aesthetic)
    function drawLink(a, b, width) {
      ctx.save();
      ctx.strokeStyle = "#0b0e13";
      ctx.lineWidth = width + 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      ctx.strokeStyle = linkCol;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.restore();
    }

    drawLink(base, elbow, 14);
    drawLink(elbow, tip, 11);

    // Joint caps (blue/amber anodized UR rings)
    [
      { p: base, r: 14 },
      { p: elbow, r: 11 },
      { p: tip, r: 9 }
    ].forEach(({ p, r }) => {
      ctx.fillStyle = "#1a202c";
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = accentCol;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    });

    // Robotiq gripper + held SC fiber-optic plug
    ctx.save();
    ctx.translate(tip.x, tip.y);
    ctx.fillStyle = "#2a313d";
    ctx.fillRect(-10, 4, 20, 12);
    // Gripper fingers
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(-9, 15, 4, 10);
    ctx.fillRect(5, 15, 4, 10);
    // SC plug tip
    ctx.fillStyle = state.locked ? "#4ade80" : "#ff5b2e";
    ctx.fillRect(-5, 16, 10, 15);
    ctx.restore();

    // External contact force vector arrow
    const fMag = Math.hypot(state.force.x, state.force.y);
    if (fMag > 0.35) {
      const vecScale = 3.2;
      const vx = Math.max(-75, Math.min(75, state.force.x * vecScale));
      const vy = Math.max(-75, Math.min(75, state.force.y * vecScale));
      ctx.save();
      ctx.strokeStyle = fMag > 14 ? "#ff4d4f" : "#22d3be";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(tip.x, tip.y + 18);
      ctx.lineTo(tip.x + vx, tip.y + 18 + vy);
      ctx.stroke();
      ctx.fillStyle = fMag > 14 ? "#ff4d4f" : "#22d3be";
      ctx.beginPath();
      ctx.arc(tip.x + vx, tip.y + 18 + vy, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Sim engine watermark bottom-left
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = "left";
    ctx.fillText(
      isMj ? "ENGINE: MUJOCO MJCF // 500 Hz" : "ENGINE: GAZEBO SDF // gz-physics",
      14,
      H - 12
    );
  }

  function drawScope() {
    const sw = scope.getBoundingClientRect().width || 240;
    const sh = scope.getBoundingClientRect().height || 54;
    sctx.fillStyle = "#0b0e13";
    sctx.fillRect(0, 0, sw, sh);

    // Centerline
    sctx.strokeStyle = "rgba(255,255,255,0.09)";
    sctx.lineWidth = 1;
    sctx.beginPath();
    sctx.moveTo(0, sh / 2);
    sctx.lineTo(sw, sh / 2);
    sctx.stroke();

    function plot(arr, color) {
      sctx.strokeStyle = color;
      sctx.lineWidth = 1.6;
      sctx.beginPath();
      for (let i = 0; i < arr.length; i++) {
        const x = (i / (arr.length - 1)) * sw;
        const y = sh / 2 - Math.max(-1, Math.min(1, arr[i] / 24)) * (sh * 0.42);
        if (i === 0) sctx.moveTo(x, y);
        else sctx.lineTo(x, y);
      }
      sctx.stroke();
    }

    plot(fxHist, "#ff5b2e");
    plot(fyHist, "#22d3be");

    sctx.fillStyle = "rgba(255,255,255,0.5)";
    sctx.font = '600 9px "JetBrains Mono", monospace';
    sctx.fillText("F/T SCOPE  Fx(orange) Fy(teal)", 7, 12);
  }

  function updateReadouts() {
    const fMag = Math.hypot(state.force.x, state.force.y);
    const errMm = Math.hypot(state.ee.x - port.x, state.ee.y - (port.y + port.depth - 10)) * 0.25;

    if (readoutQ1) readoutQ1.textContent = `${(state.q1 * 57.3).toFixed(0)}°`;
    if (readoutQ2) readoutQ2.textContent = `${(state.q2 * 57.3).toFixed(0)}°`;
    if (readoutF) {
      readoutF.textContent = `${fMag.toFixed(1)} N`;
      readoutF.className = `t-v ${fMag > 14 ? "warn" : fMag > 0.6 ? "ok" : ""}`;
    }
    if (readoutErr) {
      readoutErr.textContent = `${errMm.toFixed(1)} mm`;
      readoutErr.className = `t-v ${state.locked ? "ok" : ""}`;
    }
    if (lockPill) {
      if (state.locked) {
        lockPill.textContent = "SC PORT LOCKED · Δe < 1.5 mm";
        lockPill.classList.add("locked");
      } else if (fMag > 14) {
        lockPill.textContent = "HIGH CONTACT FORCE · BINDING";
        lockPill.classList.remove("locked");
      } else {
        lockPill.textContent = state.mode === "admittance" ? "ADMITTANCE READY" : "STIFF PD ACTIVE";
        lockPill.classList.remove("locked");
      }
    }
  }

  // Pointer interactions
  function getPointerPos(evt) {
    const r = canvas.getBoundingClientRect();
    return { x: evt.clientX - r.left, y: evt.clientY - r.top };
  }

  canvas.addEventListener("pointerdown", (e) => {
    state.dragging = true;
    state.autoInserting = false;
    canvas.setPointerCapture(e.pointerId);
    state.target = clampWorkspace(getPointerPos(e));
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!state.dragging) return;
    state.target = clampWorkspace(getPointerPos(e));
  });

  canvas.addEventListener("pointerup", () => {
    state.dragging = false;
  });

  // Control buttons & sliders
  document.querySelectorAll("[data-sim-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.simMode;
      document.querySelectorAll("[data-sim-mode]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  document.querySelectorAll("[data-sim-skin]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.simSkin = btn.dataset.simSkin;
      document.querySelectorAll("[data-sim-skin]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  if (kpSlider) {
    kpSlider.addEventListener("input", () => {
      state.kp = Number(kpSlider.value);
      if (kpVal) kpVal.textContent = `${state.kp} N/m`;
    });
  }

  if (bdSlider) {
    bdSlider.addEventListener("input", () => {
      state.bd = Number(bdSlider.value);
      if (bdVal) bdVal.textContent = `${state.bd} Ns/m`;
    });
  }

  const autoBtn = document.getElementById("sim-auto-btn");
  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      state.autoInserting = true;
      state.autoPhase = 0;
    });
  }

  const resetBtn = document.getElementById("sim-reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.autoInserting = false;
      state.locked = false;
      state.target = { x: port.x - 42, y: port.y - 108 };
      state.vel = { x: 0, y: 0 };
    });
  }

  // Main animation loop
  let lastTs = performance.now();
  function tick(ts) {
    const dt = Math.min(0.032, Math.max(0.008, (ts - lastTs) / 1000));
    lastTs = ts;
    stepPhysics(dt);
    drawScene();
    drawScope();
    updateReadouts();
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  return {
    triggerAutoInsert: () => {
      state.autoInserting = true;
      state.autoPhase = 0;
    },
    setSkin: (skin) => {
      state.simSkin = skin;
      document.querySelectorAll("[data-sim-skin]").forEach((b) => b.classList.toggle("active", b.dataset.simSkin === skin));
    }
  };
}

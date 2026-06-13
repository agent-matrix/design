/* global React, ReactDOM */
const { useState: uS, useEffect: uE, useRef: uR } = React;
const MX = window.MATRIX;

/* ---------- icons ---------- */
function MIc({ d, size = 22, sw = 1.7 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>;
}
const I = {
  search: <React.Fragment><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.2-3.2" /></React.Fragment>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  spark: <path d="M13 2.5L4.5 14H10l-1 7.5L17.5 10H12l1-7.5z" />,
  layers: <React.Fragment><path d="M12 3.5l8.5 4.7L12 12.9 3.5 8.2 12 3.5z" /><path d="M3.5 13l8.5 4.7L20.5 13" /></React.Fragment>,
  git: <React.Fragment><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="9" r="2.5" /><path d="M6 8.5v7M16 10.5c-3 1.5-7 .5-9 4" /></React.Fragment>,
  doc: <React.Fragment><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /></React.Fragment>,
  check: <React.Fragment><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.3l2.4 2.4 4.6-5" /></React.Fragment>,
  cube: <React.Fragment><path d="M12 2.7l8 4.6v9.4l-8 4.6-8-4.6V7.3z" /><path d="M4 7.3l8 4.7 8-4.7M12 12v8.6" /></React.Fragment>,
  shield: <React.Fragment><path d="M12 2.5l7 3v5.5c0 4.3-2.9 7.4-7 9-4.1-1.6-7-4.7-7-9V5.5z" /><path d="M9 12l2 2 4-4.2" /></React.Fragment>,
  copy: <React.Fragment><rect x="8.5" y="8.5" width="11" height="11" rx="2.2" /><path d="M5.5 15.5H5a1.5 1.5 0 01-1.5-1.5V5A1.5 1.5 0 015 3.5h9A1.5 1.5 0 0115.5 5v.5" /></React.Fragment>,
  download: <React.Fragment><path d="M12 3v12M7 10.5l5 5 5-5" /><path d="M4.5 20.5h15" /></React.Fragment>,
  send: <React.Fragment><path d="M21 3L10.5 13.5" /><path d="M21 3l-6.5 18-4-8.5L2 8.5 21 3z" /></React.Fragment>,
  code: <React.Fragment><path d="M8.5 7.5L4 12l4.5 4.5" /><path d="M15.5 7.5L20 12l-4.5 4.5" /></React.Fragment>,
  person: <React.Fragment><circle cx="12" cy="8" r="3.5" /><path d="M5 19.5c1.5-3.6 4-5.2 7-5.2s5.5 1.6 7 5.2" /></React.Fragment>,
  pin: <React.Fragment><path d="M12 21.5S5 15 5 10a7 7 0 0114 0c0 5-7 11.5-7 11.5z" /><circle cx="12" cy="10" r="2.5" /></React.Fragment>,
  plug: <React.Fragment><path d="M9 7.5V3.5M15 7.5V3.5" /><path d="M7 7.5h10v3.5a5 5 0 01-10 0V7.5z" /><path d="M12 16v4.5" /></React.Fragment>,
  db: <React.Fragment><ellipse cx="12" cy="5.5" rx="7" ry="2.6" /><path d="M5 5.5V18c0 1.45 3.1 2.6 7 2.6s7-1.15 7-2.6V5.5" /><path d="M5 11.8c0 1.45 3.1 2.6 7 2.6s7-1.15 7-2.6" /></React.Fragment>,
  back: <path d="M14 6l-6 6 6 6" />,
  lock: <React.Fragment><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></React.Fragment>,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  bundles: <React.Fragment><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></React.Fragment>,
  hub: <React.Fragment><circle cx="12" cy="12" r="3" /><circle cx="12" cy="4" r="1.6" /><circle cx="12" cy="20" r="1.6" /><circle cx="4.5" cy="8" r="1.6" /><circle cx="19.5" cy="8" r="1.6" /><path d="M12 7v2M12 15v3.4M9.4 10.5L6 8.8M14.6 10.5L18 8.8" /></React.Fragment>,
  gear: <React.Fragment><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1" /></React.Fragment>,
  card: <React.Fragment><rect x="3" y="5.5" width="18" height="13" rx="2.4" /><path d="M3 9.5h18" /></React.Fragment>,
  out: <React.Fragment><path d="M15 5.5H6a1.5 1.5 0 00-1.5 1.5v10A1.5 1.5 0 006 18.5h9" /><path d="M11 12h9M17 8.5l3.5 3.5L17 15.5" /></React.Fragment>,
  plus: <React.Fragment><path d="M12 5v14M5 12h14" /></React.Fragment>,
  clock: <React.Fragment><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></React.Fragment>,
  edit: <React.Fragment><path d="M4 20h4l10-10-4-4L4 16v4z" /><path d="M13.5 6.5l4 4" /></React.Fragment>,
  refresh: <React.Fragment><path d="M4.5 12a7.5 7.5 0 0112.9-5.2L20 9" /><path d="M20 4v5h-5" /><path d="M19.5 12a7.5 7.5 0 01-12.9 5.2L4 15" /><path d="M4 20v-5h5" /></React.Fragment>,
  info: <React.Fragment><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></React.Fragment>,
  play: <path d="M8 5.5l11 6.5-11 6.5z" />,
  chevR: <path d="M9 6l6 6-6 6" />,
  warn: <React.Fragment><path d="M12 3.6L21.5 20H2.5L12 3.6z" /><path d="M12 10v4.4M12 17.4h.01" /></React.Fragment>,
  cpu: <React.Fragment><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9.5 9.5h5v5h-5z" /><path d="M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2" /></React.Fragment>,
  xc: <React.Fragment><circle cx="12" cy="12" r="8.5" /><path d="M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6" /></React.Fragment>,
  google: null
};

/* small coder icons for the Batch Ready tabs */
const CODER_ICON = {
  claude: <React.Fragment><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" /></React.Fragment>,
  codex: <React.Fragment><circle cx="12" cy="12" r="7.5" /><path d="M12 4.5a7.5 7.5 0 015.3 12.8" /></React.Fragment>,
  cursor: <React.Fragment><path d="M12 2.7l8 4.6v9.4l-8 4.6-8-4.6V7.3z" /><path d="M4 7.3l8 4.7 8-4.7M12 12v8.6" /></React.Fragment>,
  gitpilot: <React.Fragment><rect x="5" y="7" width="14" height="12" rx="3" /><path d="M9 4l2 3M15 4l-2 3" /><circle cx="9.5" cy="13" r="1" /><circle cx="14.5" cy="13" r="1" /></React.Fragment>,
  bob: <React.Fragment><circle cx="12" cy="12" r="8.5" strokeDasharray="1.6 3" /><circle cx="12" cy="12" r="3" /></React.Fragment>,
  generic: <React.Fragment><path d="M5 8l4 4-4 4" /><path d="M12 16h7" /></React.Fragment>
};

/* ---------- rotating node-network sphere (canvas) ---------- */
function MNetwork() {
  const ref = uR(null);
  uE(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0, W = 0, H = 0;
    const fit = () => { const r = canvas.parentElement.getBoundingClientRect(); W = r.width; H = r.height; canvas.width = Math.max(1, W * dpr); canvas.height = Math.max(1, H * dpr); };
    fit();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(canvas.parentElement);

    // fibonacci sphere nodes
    const N = 116, GA = Math.PI * (3 - Math.sqrt(5));
    const nodes = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * GA;
      nodes.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    // edges between near neighbours
    const edges = [];
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const d = nodes[i][0] * nodes[j][0] + nodes[i][1] * nodes[j][1] + nodes[i][2] * nodes[j][2];
      if (d > 0.86) edges.push([i, j]);
    }
    const pulses = [];
    for (let k = 0; k < 7 && k < edges.length; k++) pulses.push({ e: (k * 13) % edges.length, t: Math.random() });
    const hubs = [4, 22, 51, 78, 99].filter(i => i < N);

    const TILT = 0.5, ct = Math.cos(TILT), st = Math.sin(TILT);
    let t0 = -1;
    const draw = (t) => {
      if (t0 < 0) t0 = t;
      const spin = reduced ? 0.6 : 0.6 + (t - t0) * 0.00009;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const R = W * 0.4, cx = W * 0.66, cy = H * 0.62;
      const cs = Math.cos(spin), sn = Math.sin(spin);
      const proj = nodes.map(([x, y, z]) => {
        const rx = x * cs + z * sn, rz = -x * sn + z * cs;
        const ry = y * ct - rz * st, rz2 = y * st + rz * ct;
        return [cx + rx * R, cy - ry * R, rz2];
      });
      // halo
      let g = ctx.createRadialGradient(cx, cy, R * 0.5, cx, cy, R * 1.25);
      g.addColorStop(0, "rgba(34,200,120,.12)"); g.addColorStop(1, "rgba(34,200,120,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, 7); ctx.fill();
      // edges
      for (let k = 0; k < edges.length; k++) {
        const a = proj[edges[k][0]], b = proj[edges[k][1]];
        const depth = (a[2] + b[2]) / 2;
        ctx.strokeStyle = "rgba(83,243,157," + (0.05 + (depth + 1) * 0.07).toFixed(3) + ")";
        ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
      // pulses travelling along edges
      pulses.forEach(p => {
        if (!reduced) p.t += 0.006; if (p.t > 1) { p.t = 0; p.e = (p.e + 7) % edges.length; }
        const a = proj[edges[p.e][0]], b = proj[edges[p.e][1]];
        const x = a[0] + (b[0] - a[0]) * p.t, y = a[1] + (b[1] - a[1]) * p.t;
        const gg = ctx.createRadialGradient(x, y, 0, x, y, 5);
        gg.addColorStop(0, "rgba(125,255,181,.9)"); gg.addColorStop(1, "rgba(125,255,181,0)");
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
      });
      // nodes
      for (let i = 0; i < N; i++) {
        const [x, y, z] = proj[i]; const fr = (z + 1) / 2;
        ctx.fillStyle = "rgba(83,243,157," + (0.18 + fr * 0.55).toFixed(3) + ")";
        const s = 1 + fr * 1.8; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
      }
      // glowing hubs
      hubs.forEach((i, k) => {
        const [x, y, z] = proj[i]; if (z < -0.1) return;
        const pulse = reduced ? 1 : 0.7 + 0.3 * Math.sin(t / 600 + k * 1.6);
        const gg = ctx.createRadialGradient(x, y, 0, x, y, 10 * pulse);
        gg.addColorStop(0, "rgba(83,243,157,.7)"); gg.addColorStop(1, "rgba(83,243,157,0)");
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, 10 * pulse, 0, 7); ctx.fill();
        ctx.fillStyle = "#7dffb5"; ctx.beginPath(); ctx.arc(x, y, 2.3, 0, 7); ctx.fill();
      });
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    draw(performance.now());
    return () => { cancelAnimationFrame(raf); if (ro) ro.disconnect(); };
  }, []);
  return <canvas className="lc-globe-canvas" ref={ref} aria-hidden="true" />;
}

/* ---------- carousel ---------- */
const SLIDES = [
  { title: "Describe your idea", render: () => (
    <React.Fragment>
      <div className="lc-trend t1"><span className="lc-ic"><MIc d={I.git} size={17} /></span><span><b>Repo intelligence agent</b><i>idea</i></span></div>
      <div className="lc-trend t2"><span className="lc-ic"><MIc d={I.doc} size={17} /></span><span><b>Document Q&amp;A</b><i>idea</i></span></div>
      <div className="lc-trend t3"><span className="lc-ic"><MIc d={I.person} size={17} /></span><span><b>Portfolio reviewer</b><i>idea</i></span></div>
    </React.Fragment>
  )},
  { title: "Get 3 blueprint candidates", render: () => (
    <div className="lc-center">
      <div className="lc-row"><span className="n">A</span><b>Minimal</b><span className="pct">14 files</span></div>
      <div className="lc-row"><span className="n">B</span><b>Standard</b><span className="pct">recommended</span></div>
      <div className="lc-row"><span className="n">C</span><b>Production</b><span className="pct">58 files</span></div>
    </div>
  )},
  { title: "A controlled bundle, not a guess", render: () => (
    <div className="lc-center">
      <div className="lc-row"><span className="ck"><MIc d={I.doc} size={16} /></span><code>MATRIX_BLUEPRINT.yaml</code></div>
      <div className="lc-row"><span className="ck"><MIc d={I.shield} size={16} /></span><code>MATRIX_STANDARDS.lock</code></div>
      <div className="lc-row"><span className="ck"><MIc d={I.check} size={16} /></span><code>MATRIX_TASKS.md</code></div>
    </div>
  )},
  { title: "Send to any AI coder", render: () => (
    <div className="lc-center"><div className="lc-path">
      <span className="lc-chip">Claude Code</span><span className="lc-arrow">→</span>
      <span className="lc-chip">Codex</span><span className="lc-arrow">→</span>
      <span className="lc-chip">Cursor</span>
    </div></div>
  )},
  { title: "Validate, save, and reuse", render: () => (
    <div className="lc-center">
      {["Implemented under contract", "Passed validation", "Saved privately", "Reuse it any time"].map(t => (
        <div className="lc-row" key={t}><span className="ck"><MIc d={I.check} size={18} /></span><b>{t}</b></div>
      ))}
    </div>
  )}
];
function Carousel() {
  const N = SLIDES.length;
  const [idx, setIdx] = uS(0);
  const [paused, setPaused] = uS(false);
  const tx = uR(null);
  uE(() => {
    if (paused) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setIdx(i => (i + 1) % N), 5000); return () => clearTimeout(t);
  }, [idx, paused, N]);
  const go = d => setIdx(i => (i + d + N) % N);
  return (
    <div className={"lc l-an d3" + (idx !== 0 ? " dim" : "")}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={e => { tx.current = e.touches[0].clientX; }}
      onTouchEnd={e => { if (tx.current == null) return; const dx = e.changedTouches[0].clientX - tx.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); tx.current = null; }}>
      <MNetwork />
      <div className="lc-top">
        <span className="lc-count">{idx + 1} / {N}</span>
        <span className="lc-arrows"><button onClick={() => go(-1)} aria-label="Previous">←</button><button onClick={() => go(1)} aria-label="Next">→</button></span>
      </div>
      <div className="lc-stage"><div className="lc-slide" key={idx}>{SLIDES[idx].render()}<div className="lc-title">{SLIDES[idx].title}</div></div></div>
      <div className="lc-dots">{SLIDES.map((_, i) => <button key={i} className={i === idx ? "on" : ""} onClick={() => setIdx(i)} aria-label={"Slide " + (i + 1)} />)}</div>
    </div>
  );
}

/* ---------- ring (scanning) ---------- */
function Ring({ value, size = 88, stroke = 6 }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div className="mb-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#dbe7df" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#22c878" strokeWidth={stroke} fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (value / 100) * c} style={{ transition: "stroke-dashoffset .35s ease" }} />
      </svg>
      <span className="pct">{value}</span>
    </div>
  );
}

/* ---------- copy button ---------- */
function Copy({ text, label = "Copy", onDone }) {
  const [done, setDone] = uS(false);
  return (
    <button className={"copybtn" + (done ? " done" : "")} onClick={(e) => {
      e.stopPropagation();
      try { navigator.clipboard && navigator.clipboard.writeText(text); } catch (err) {}
      setDone(true); if (onDone) onDone(); setTimeout(() => setDone(false), 1500);
    }}><MIc d={done ? I.check : I.copy} size={15} />{done ? "Copied" : label}</button>
  );
}

/* ---------- top bar for builder pages ---------- */
function Bar({ onNew, auth, onNav }) {
  return (
    <header className="mb-bar"><div className="l-wrap mb-bar-in">
      <div className="l-brand"><span className="gl">◇</span>Matrix Builder</div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button className="mb-back" onClick={onNew}><MIc d={I.back} size={16} />New build</button>
        {auth.user ? <UserMenu user={auth.user} onSignOut={auth.signOut} onNav={onNav} /> : <button className="l-signin" onClick={() => auth.openAuth(null)}>Sign in</button>}
      </div>
    </div></header>
  );
}

/* ---------- full-colour Google mark ---------- */
function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.92c1.71-1.57 2.68-3.88 2.68-6.62z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 009 18z" />
      <path fill="#FBBC05" d="M3.97 10.72A5.4 5.4 0 013.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 000 9c0 1.45.35 2.82.96 4.05l3.01-2.33z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A8.99 8.99 0 009 0 9 9 0 00.96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z" />
    </svg>
  );
}

/* ---------- auth modal ---------- */
function AuthModal({ open, onClose, onGoogle, onEmail, intent }) {
  const [email, setEmail] = uS("");
  const cardRef = uR(null);
  uE(() => {
    if (!open) return;
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    const t = setTimeout(() => { const el = cardRef.current && cardRef.current.querySelector("button,input"); if (el) el.focus(); }, 60);
    return () => { window.removeEventListener("keydown", h); clearTimeout(t); };
  }, [open]);
  if (!open) return null;
  const titles = {
    save: ["Save your Matrix Bundle", "Create a free account to keep your bundles private, reuse them later, and validate AI-generated results."],
    validate: ["Check your AI output", "Sign in to check your AI coder's output against the bundle's locked standards."],
    duplicate: ["Reuse this bundle later", "Create a free account to save this bundle privately and duplicate it any time."],
    default: ["Save your Matrix Bundle", "Create a free account to keep your bundles private, reuse them later, and validate AI-generated results."]
  };
  const [title, sub] = titles[intent] || titles.default;
  const validEmail = /\S+@\S+\.\S+/.test(email);
  return (
    <div className="auth-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }} role="dialog" aria-modal="true" aria-label={title}>
      <div className="auth-card" ref={cardRef}>
        <button className="auth-x" onClick={onClose} aria-label="Close"><MIc d={I.x} size={16} /></button>
        <div className="auth-mark">◇</div>
        <div className="auth-h">{title}</div>
        <p className="auth-sub">{sub}</p>
        <button className="auth-google" onClick={() => onGoogle()}><GoogleMark />Continue with Google</button>
        <div className="auth-or">or</div>
        <input className="auth-field" type="email" inputMode="email" placeholder="your@email.com" value={email}
          onChange={e => setEmail(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && validEmail) onEmail(email); }} aria-label="Email address" />
        <button className="auth-email" disabled={!validEmail} onClick={() => onEmail(email)}>Continue with email<MIc d={I.arrow} size={16} /></button>
        <div className="auth-foot">Already have an account? <button onClick={() => onGoogle()}>Sign in</button></div>
        <div className="auth-legal">We'll email you a magic link — no passwords. By continuing you agree to the Terms &amp; Privacy.</div>
      </div>
    </div>
  );
}

/* ---------- signed-in user menu ---------- */
function UserMenu({ user, onSignOut, onNav }) {
  const [open, setOpen] = uS(false);
  const ref = uR(null);
  uE(() => {
    if (!open) return;
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const k = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", h); window.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", h); window.removeEventListener("keydown", k); };
  }, [open]);
  const initials = (user.name || user.email || "U").split(/[\s@.]+/).filter(Boolean).slice(0, 2).map(s => s[0].toUpperCase()).join("");
  const items = [["My Builds", I.bundles, "library"], ["Settings", I.gear, "settings"]];
  return (
    <div className="usermenu" ref={ref}>
      <button className="um-btn" onClick={() => setOpen(o => !o)} aria-haspopup="true" aria-expanded={open}>
        <span className="um-av" style={user.avatarUrl ? { backgroundImage: "url(" + user.avatarUrl + ")", color: "transparent" } : null}>{user.avatarUrl ? "" : initials}</span>
        <span className="um-chev">▾</span>
      </button>
      {open && (
        <div className="um-pop" role="menu">
          <div className="um-head">
            <div className="um-name">{user.name}</div>
            <div className="um-mail">{user.email}</div>
          </div>
          {items.map(([label, ic, to]) => <button className="um-item" key={label} role="menuitem" onClick={() => { setOpen(false); onNav && onNav(to); }}><MIc d={ic} size={17} />{label}</button>)}
          <div className="um-sep" />
          <button className="um-item signout" role="menuitem" onClick={() => { setOpen(false); onSignOut(); }}><MIc d={I.out} size={17} />Sign out</button>
        </div>
      )}
    </div>
  );
}

/* ---------- shared headers ---------- */
function GlobalHeader({ auth, onNewBuild, onNav }) {
  return (
    <header className="l-head g-head"><div className="l-wrap l-head-in">
      <div className="l-brand"><span className="gl">◇</span>Matrix Builder</div>
      <nav className="l-nav">
        <a href="#">Docs</a><a href="#">Examples</a><a href="#">Trust</a>
        <a className="gh" href="https://github.com/ruslanmv" target="_blank" rel="noreferrer"><MIc d={I.git} size={18} />GitHub</a>
        <button className="l-newbuild" onClick={onNewBuild}><MIc d={I.plus} size={15} />New build</button>
        {auth.user ? <UserMenu user={auth.user} onSignOut={auth.signOut} onNav={onNav} /> : <button className="l-signin" onClick={() => auth.openAuth(null)}>Sign in</button>}
      </nav>
    </div></header>
  );
}

/* ---------- Page: My Bundles library ---------- */
function MyBundlesPage({ bundles, auth, onNewBuild, onNav, onOpen }) {
  const [qy, setQy] = uS("");
  const [filter, setFilter] = uS("all");
  const Thumb = window.BundleThumbnail;
  const statusLabel = { ready: "Ready", validated: "Validated", draft: "Draft" };
  let list = bundles.filter(b => (b.name + " " + b.description).toLowerCase().includes(qy.toLowerCase()));
  if (filter === "validated") list = list.filter(b => b.status === "validated");
  else if (filter === "drafts") list = list.filter(b => b.status === "draft");
  else if (filter === "recent") list = list.slice(0, 4);
  return (
    <div className="mb-dark-page">
      <GlobalHeader auth={auth} onNewBuild={onNewBuild} onNav={onNav} />
      <div className="l-wrap lib">
        <div className="lib-head reveal">
          <h1 className="lib-title"><span className="lib-dot" />My Builds</h1>
          <p className="lib-sub">Saved privately to your account.</p>
        </div>
        <div className="lib-controls reveal">
          <div className="lib-search"><MIc d={I.search} size={18} /><input value={qy} onChange={e => setQy(e.target.value)} placeholder="Search builds…" aria-label="Search builds" /></div>
          <div className="lib-filters">
            {[["all", "All"], ["recent", "Recent"], ["validated", "Validated"], ["drafts", "Drafts"]].map(([k, l]) => (
              <button key={k} className={"lib-pill" + (filter === k ? " on" : "")} onClick={() => setFilter(k)}>{l}</button>
            ))}
          </div>
          <div className="lib-sort">Sort by <span className="lib-sortbtn">Last updated <span className="cv">▾</span></span></div>
        </div>
        {list.length ? (
          <div className="lib-grid stag">
            {list.map(b => (
              <article key={b.id} className="bundle-card" onClick={() => onOpen(b)} tabIndex="0"
                onKeyDown={e => { if (e.key === "Enter") onOpen(b); }}>
                <div className="bc-thumb"><Thumb variant={MX.thumbVariant(b.id)} /><span className="bc-lock"><MIc d={I.lock} size={14} /></span></div>
                <div className="bc-name">{b.name}</div>
                <div className="bc-desc">{b.description}</div>
                <div className={"bc-status " + b.status}>{b.status === "validated" ? <MIc d={I.check} size={13} /> : <span className="bc-sd" />}{statusLabel[b.status]}</div>
                <div className="bc-meta"><MIc d={I.doc} size={13} />{b.files} files <span className="bc-dotsep">·</span> {b.updated}</div>
              </article>
            ))}
          </div>
        ) : (
          <div className="lib-empty reveal">
            <div className="le-mark">◇</div>
            <div className="le-t">No bundles found</div>
            <div className="le-d">Try a different search, or start a new build.</div>
            <button className="bo-btn primary" onClick={onNewBuild}><MIc d={I.plus} size={16} />New build</button>
          </div>
        )}
        <div className="lib-private reveal"><span className="lp-ic"><MIc d={I.shield} size={20} /></span><div><b>Private by default.</b><span> Only you can see your builds.</span></div></div>
      </div>
    </div>
  );
}

/* ---------- Page: Bundle Detail (Batch Ready) ---------- */
function BundleDetailPage({ bundle, auth, onBack, onNav, onUpdate, onContinue, onTimeline, onValidate, onSubmit, onViewBatch, onToast, onDownload }) {
  const [coder, setCoder] = uS("codex");
  const selN = bundle.batch || "01";
  const cur = MX.BATCHES.find(b => b.n === selN) || MX.BATCHES[0];
  const buildName = bundle.name;
  const prompt = MX.batchCoderPrompt(coder, buildName, cur);
  const coderName = (MX.CODERS.find(c => c.id === coder) || MX.CODERS[1]).short;
  const { preview } = MX.batchView(selN);
  function copyPrompt() { try { navigator.clipboard.writeText(prompt); } catch (e) {} onToast("Batch " + cur.n + " prompt copied to clipboard"); }
  function clickStage(p) {
    if (p.state === "passed") onViewBatch(bundle, MX.BATCHES.find(b => b.n === p.n));
    else if (p.state === "ready") { /* already here */ }
    else onToast("Batch " + p.n + " is planned — not started yet");
  }
  return (
    <div className="mb-dark-page">
      <header className="mb-detail-bar"><div className="l-wrap dbar-in">
        <div className="l-brand"><span className="gl">◇</span>Matrix Builder</div>
        <div className="dbar-r"><button className="l-newbuild" onClick={() => onNav("new")}><MIc d={I.plus} size={15} />New build</button>
        {auth.user ? <UserMenu user={auth.user} onSignOut={auth.signOut} onNav={onNav} /> : <span style={{ width: 60 }} />}</div>
      </div></header>

      <div className="brx">
        {/* LEFT: compact build progress rail */}
        <aside className="brx-rail reveal">
          <div className="brx-rail-k">Build progress</div>
          <div className="brx-stages">
            {preview.map((p, i) => {
              const shortName = (MX.BATCHES.find(b => b.n === p.n) || {}).short || p.title;
              return (
                <button key={p.n} className={"brx-stage " + p.state + (selN === p.n ? " on" : "")} onClick={() => clickStage(p)}>
                  <span className="brx-srail">
                    <span className={"brx-node " + p.state}>{p.state === "passed" ? <MIc d={I.check} size={13} /> : p.state === "ready" ? <span className="brx-dot" /> : null}</span>
                    {i < preview.length - 1 && <span className="brx-line" />}
                  </span>
                  <span className="brx-sbody"><span className="brx-sn">{p.n}</span><span className="brx-st">{shortName}</span></span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* CENTER: current batch prompt */}
        <div className="brx-center">
          <button className="upd-back reveal" onClick={onBack}><MIc d={I.back} size={15} />My Builds</button>
          <h1 className="br-h1 reveal">{buildName}</h1>
          <div className="br-meta reveal">{bundle.version} <span className="dm-sep">·</span> <span className="dm-batch">Batch {cur.n}</span> <span className="dm-sep">·</span> <span className="br-ready"><span className="dm-dot" />Ready</span></div>

          <div className="br-label reveal">Choose AI coder</div>
          <div className="br-coders reveal">
            {MX.CODERS.map(c => (
              <button key={c.id} className={"br-coder" + (coder === c.id ? " on" : "")} onClick={() => setCoder(c.id)}>
                <span className="br-cic"><MIc d={CODER_ICON[c.id] || CODER_ICON.generic} size={18} /></span>{c.short}
              </button>
            ))}
          </div>

          <article className="darkpanel br-prompt reveal">
            <div className="br-prompt-bar"><span className="br-pt">Prompt preview — <span className="cc-grn">{coderName}</span></span><Copy text={prompt} /></div>
            <pre>{prompt}{"\n\n..."}</pre>
          </article>
          <button className="bo-btn primary br-copy reveal" onClick={copyPrompt}><MIc d={I.copy} size={17} />Copy Batch {cur.n} prompt</button>
        </div>

        {/* RIGHT: next step */}
        <aside className="brx-right">
          <article className="darkpanel br-next reveal">
            <div className="br-next-top"><span className="br-next-ic"><MIc d={CODER_ICON.generic} size={22} /></span><span className="br-next-k">Next step</span></div>
            <div className="br-next-t">Run this prompt in your AI coder.</div>
            <div className="br-next-d">Open your preferred AI coder, paste the prompt, and let it implement Batch {cur.n}.</div>
            <button className="bo-btn primary full" onClick={() => onSubmit(bundle)}><MIc d={I.check} size={16} />I ran this batch</button>
            <button className="bo-btn full" onClick={() => onTimeline(bundle)}><MIc d={I.clock} size={16} />View timeline</button>
          </article>
        </aside>
      </div>
    </div>
  );
}

/* ---------- Page: Submit AI Result ---------- */
function SubmitResultPage({ bundle, auth, onBack, onNav, onValidate, onToast }) {
  const [resTab, setResTab] = uS("summary");
  const [result, setResult] = uS("");
  const selN = bundle.batch || "01";
  const cur = MX.BATCHES.find(b => b.n === selN) || MX.BATCHES[0];
  const tabs = [["summary", "Paste summary", I.edit], ["diff", "Paste git diff", I.code], ["zip", "Upload ZIP", I.download]];
  return (
    <div className="mb-dark-page">
      <header className="mb-detail-bar"><div className="l-wrap dbar-in">
        <div className="l-brand"><span className="gl">◇</span>Matrix Builder</div>
        <div className="dbar-r"><button className="l-newbuild" onClick={() => onNav("new")}><MIc d={I.plus} size={15} />New build</button>
        {auth.user ? <UserMenu user={auth.user} onSignOut={auth.signOut} onNav={onNav} /> : <span style={{ width: 60 }} />}</div>
      </div></header>
      <div className="l-wrap srp">
        <button className="upd-back reveal" onClick={onBack}><MIc d={I.back} size={15} />Batch {cur.n}</button>
        <h1 className="val-h1 reveal">Submit AI result</h1>
        <p className="upd-sub reveal">Paste what your AI coder produced for Batch {cur.n} — {cur.title}. Matrix Builder will validate it against the contract.</p>

        <article className="darkpanel srp-card reveal">
          <div className="paste-tabs">
            {tabs.map(([k, l, ic]) => <button key={k} className={"ptab" + (resTab === k ? " on" : "")} onClick={() => setResTab(k)}><MIc d={ic} size={14} />{l}</button>)}
          </div>
          <textarea className="paste-text tall" value={result} onChange={e => setResult(e.target.value)} placeholder={resTab === "zip" ? "Drop the generated project ZIP here, or click to browse." : "Paste the AI coder result here…\n\nFiles changed:\n- backend/main.py\n\nCommands run:\n- pytest\n\nResult: Build passed."} />
          <div className="paste-hint">Include files changed, commands run, test results, and notes.</div>
          <div className="paste-actions">
            <button className="bo-btn primary" onClick={() => onValidate(bundle)}><MIc d={I.check} size={16} />Check AI output</button>
            <button className="bo-btn" onClick={onBack}>Cancel</button>
          </div>
        </article>
        <div className="upd-note reveal"><MIc d={I.shield} size={15} />We'll validate the output and update the batch status.</div>
      </div>
    </div>
  );
}

/* ---------- Page: Update Requirements ---------- */
function UpdateRequirementsPage({ bundle, auth, onBack, onNewBuild, onNav, onCreate }) {
  const [req, setReq] = uS("Add authentication, a user dashboard, and protected API routes. Keep FastAPI and React. Make it production-ready.");
  const [ctype, setCtype] = uS("feature");
  const nextV = MX.nextVersion(bundle.version, ctype);
  const summary = MX.CHANGE_SUMMARY[ctype];
  const types = [["small", "Small update", I.spark], ["feature", "Add feature", I.plus], ["arch", "Change architecture", I.git]];
  return (
    <div className="mb-dark-page">
      <GlobalHeader auth={auth} onNewBuild={onNewBuild} onNav={onNav} />
      <div className="l-wrap upd">
        <button className="upd-back" onClick={onBack}><MIc d={I.back} size={15} />{bundle.name}</button>
        <h1 className="upd-h1 reveal">Update requirements</h1>
        <p className="upd-sub reveal">Change this bundle safely. Matrix Builder will create a new version and keep the current one unchanged.</p>
        <div className="upd-summary reveal"><span className="us-ic"><MIc d={I.git} size={18} /></span><span className="us-name">{bundle.name}</span><span className="us-sep" /><span className="us-priv"><MIc d={I.lock} size={14} />Saved privately</span><span className="us-sep" /><span className="us-ver">Current version <span className="us-tag">{bundle.version}</span></span></div>

        <article className="darkpanel upd-card reveal">
          <div className="dcard-head"><span className="dc-n">1</span><span className="dc-t">What do you want to change?</span></div>
          <textarea className="upd-text" value={req} onChange={e => setReq(e.target.value)} placeholder="Describe what you want to add, remove, or improve…" />
          <div className="upd-label">Change type <span className="upd-info"><MIc d={I.info} size={14} /></span></div>
          <div className="upd-seg">
            {types.map(([k, l, ic]) => <button key={k} className={"useg" + (ctype === k ? " on" : "")} onClick={() => setCtype(k)}><MIc d={ic} size={16} />{l}</button>)}
          </div>
          <div className="upd-divider" />
          <div className="upd-preview">
            <div className="up-left"><div className="up-cap">New version</div><div className="up-ver">{nextV}</div></div>
            <div className="up-right"><div className="up-cap">Change summary</div>{summary.map(s => <div className="up-sum" key={s}><MIc d={I.check} size={15} />{s}</div>)}</div>
          </div>
          <div className="upd-actions">
            <button className="bo-btn primary" onClick={() => onCreate(bundle, nextV, ctype, req)}>Create version {nextV} <MIc d={I.arrow} size={16} /></button>
            <button className="bo-btn ghost-d" onClick={onBack}>Cancel</button>
          </div>
        </article>
        <div className="upd-note reveal"><MIc d={I.shield} size={15} />Previous version <b>{bundle.version}</b> will remain available.</div>
      </div>
    </div>
  );
}

/* ---------- pretty display name from a slug ---------- */
function pretty(slug) {
  return (slug || "").replace(/-/g, " ").replace(/^(a|an|the)\s+/i, "").replace(/\b\w/g, c => c.toUpperCase()).replace(/\bGithub\b/, "GitHub").replace(/\bApi\b/, "API").replace(/\bAi\b/, "AI").replace(/\bQa\b/, "Q&A");
}

/* ---------- Page: Continue Build (next batch) ---------- */
function ContinueBuildPage({ bundle, auth, onBack, onNewBuild, onNav, onCreate }) {
  const [req, setReq] = uS("Add GitHub repository upload and analysis.");
  const [ctype, setCtype] = uS("feature");
  const cur = bundle.batch || "02";
  const nextB = MX.nextBatchNum(cur);
  const Thumb = window.BundleThumbnail;
  const types = [["small", "Small update", I.spark], ["feature", "Add feature", I.plus], ["fix", "Fix issue", I.git]];
  return (
    <div className="mb-dark-page">
      <GlobalHeader auth={auth} onNewBuild={onNewBuild} onNav={onNav} />
      <div className="l-wrap upd">
        <button className="upd-back" onClick={onBack}><MIc d={I.back} size={15} />{pretty(bundle.name)}</button>
        <h1 className="upd-h1 reveal">Continue build</h1>
        <p className="upd-sub reveal">Describe the next task. Matrix Builder will create the next AI coding batch.</p>
        <div className="upd-summary reveal">
          <span className="us-ic"><MIc d={I.doc} size={18} /></span>
          <span className="us-name">{bundle.name}</span>
          <span className="us-sep" />
          <span className="us-priv"><MIc d={I.lock} size={14} />Saved privately</span>
          <span className="us-sep" />
          <span className="us-ver">Current batch <span className="us-tag">{cur}</span></span>
        </div>

        <article className="darkpanel upd-card reveal">
          <div className="dcard-head"><span className="dc-n">1</span><span className="dc-t">What do you want to build next?</span></div>
          <textarea className="upd-text" value={req} onChange={e => setReq(e.target.value)} placeholder="Describe what you want to build next…" />
          <div className="upd-divider" />
          <div className="dcard-head"><span className="dc-n">2</span><span className="dc-t">Change type</span></div>
          <div className="upd-seg">
            {types.map(([k, l, ic]) => <button key={k} className={"useg" + (ctype === k ? " on" : "")} onClick={() => setCtype(k)}><MIc d={ic} size={16} />{l}</button>)}
          </div>
          <div className="upd-divider" />
          <div className="dcard-head"><span className="dc-n">3</span><span className="dc-t">New batch preview</span></div>
          <div className="batch-prev">
            <div className="bp-thumb"><Thumb variant={MX.thumbVariant(bundle.id + nextB)} /></div>
            <div className="bp-body">
              <span className="bp-tag">Batch {nextB}</span>
              <div className="bp-title">{MX.batchTitle(req)}</div>
              <div className="bp-note">Will create prompt, allowed files, and acceptance criteria.</div>
            </div>
          </div>
          <div className="upd-actions">
            <button className="bo-btn primary" onClick={() => onCreate(bundle, nextB, ctype, req)}><MIc d={I.plus} size={16} />Create Batch {nextB}</button>
            <button className="bo-btn ghost-d" onClick={onBack}>Cancel</button>
          </div>
        </article>
        <div className="upd-note reveal"><MIc d={I.shield} size={15} />Previous batches remain available in the build timeline.</div>
      </div>
    </div>
  );
}

/* ---------- Page: Build Timeline ---------- */
function BuildTimelinePage({ bundle, auth, onBack, onNewBuild, onNav, onContinue, onViewBatch, onToast }) {
  const Thumb = window.BundleThumbnail;
  return (
    <div className="mb-dark-page">
      <GlobalHeader auth={auth} onNewBuild={onNewBuild} onNav={onNav} />
      <div className="l-wrap tl">
        <button className="upd-back" onClick={onBack}><MIc d={I.back} size={15} />{pretty(bundle.name)}</button>
        <h1 className="tl-h1 reveal">Build Timeline</h1>
        <p className="upd-sub reveal">Prompts, batches, checks, and feedback.</p>

        <div className="tl-list stag">
          {MX.BATCHES.map((b, i) => {
            const repair = b.status === "repair";
            return (
              <div className="tl-row" key={b.n}>
                <div className="tl-rail">
                  <span className={"tl-node " + (repair ? "warn" : "ok")}>{repair ? <MIc d={I.warn} size={15} /> : <MIc d={I.check} size={15} />}</span>
                  {i < MX.BATCHES.length - 1 && <span className="tl-line" />}
                </div>
                <article className={"darkpanel tl-card" + (repair ? " repair" : "")}>
                  <div className={"tl-thumb" + (repair ? " warn" : "")}>{repair ? <MIc d={I.warn} size={28} /> : <Thumb variant={MX.thumbVariant(bundle.id + b.n)} />}</div>
                  <div className="tl-body">
                    <div className="tl-title">Batch {b.n} — {b.title}</div>
                    {repair
                      ? <div className="tl-status repair">Needs repair</div>
                      : <div className="tl-commit">Matrix Commit {b.commit} <span className="tl-dot">·</span> <span className="tl-pass">Passed</span></div>}
                    {repair
                      ? <div className="tl-issue">Issue: {b.issue}</div>
                      : <div className="tl-meta">{b.meta.map((m, j) => <React.Fragment key={j}>{j > 0 && <span className="tl-dot">·</span>} {m} </React.Fragment>)}</div>}
                  </div>
                  <div className="tl-actions">
                    {repair && <button className="bo-btn sm" onClick={() => onToast("Repair prompt copied to clipboard")}><MIc d={I.copy} size={14} />Copy repair prompt</button>}
                    <button className="tl-view" onClick={() => onViewBatch(bundle, b)}>View details <MIc d={I.chevR} size={15} /></button>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <div className="tl-cta reveal"><button className="bo-btn primary lg" onClick={() => onContinue(bundle)}>Continue build <MIc d={I.arrow} size={17} /></button></div>
      </div>
    </div>
  );
}

/* ---------- Page: Validation Result ---------- */
function ValidationResultPage({ bundle, batch, auth, onBack, onNewBuild, onNav, onRepair, onSkip, onTimeline, onContinue, onFinish, onToast }) {
  const v = MX.VALIDATION;
  const label = batch ? "Batch " + batch.n : "Batch " + (bundle.batch || "01");
  const repair = batch && (batch.status === "repair" || batch.status === "rejected");
  const curN = bundle.batch || "01";
  const commitN = "#0" + curN;
  const isLast = MX.nextBatchNum(curN) > "04";
  const [coder, setCoder] = uS((batch && batch.coder ? (MX.CODERS.find(c => c.short === batch.coder) || {}).id : null) || "codex");
  const [picking, setPicking] = uS(false);
  const coderName = (MX.CODERS.find(c => c.id === coder) || MX.CODERS[1]).short;
  return (
    <div className="mb-dark-page">
      <GlobalHeader auth={auth} onNewBuild={onNewBuild} onNav={onNav} />
      <div className="l-wrap val">
        <button className="upd-back" onClick={onBack}><MIc d={I.back} size={15} />{label}</button>
        <h1 className="val-h1 reveal">Validation Result</h1>
        <p className="upd-sub reveal">Check if the AI coder followed the contract.</p>

        {repair ? (
          <React.Fragment>
            <article className="val-hero repair reveal">
              <span className="vh-ic"><MIc d={I.warn} size={30} /></span>
              <div><div className="vh-title">{v.headline}</div><div className="vh-note">One rule failed.</div></div>
            </article>
            <article className="darkpanel val-info reveal">
              <div className="vi-row"><span className="vi-k"><MIc d={I.cpu} size={16} />AI coder used</span><span className="vi-v"><span className="vi-chip">{coderName}</span></span></div>
              <div className="vi-row"><span className="vi-k"><MIc d={I.warn} size={16} />Issue</span><span className="vi-v">{v.issue}</span></div>
              <div className="vi-row"><span className="vi-k"><MIc d={I.doc} size={16} />File</span><span className="vi-v mono-chip">{v.file}</span></div>
            </article>
            <div className="val-actions reveal">
              <button className="bo-btn primary" onClick={() => onToast(coderName + " repair prompt copied to clipboard")}><MIc d={I.copy} size={17} />Copy {coderName} repair prompt</button>
              <button className="bo-btn" onClick={() => onRepair(bundle)}><MIc d={I.refresh} size={16} />Create repair batch</button>
            </div>
            {picking ? (
              <div className="val-coderpick reveal">
                {MX.CODERS.map(c => <button key={c.id} className={"vcp" + (coder === c.id ? " on" : "")} onClick={() => { setCoder(c.id); setPicking(false); onToast("Repair prompt switched to " + c.short); }}><MIc d={CODER_ICON[c.id] || CODER_ICON.generic} size={15} />{c.short}</button>)}
              </div>
            ) : (
              <div className="val-tertiary reveal">
                <button className="val-tlink grn" onClick={() => setPicking(true)}>Use another AI coder</button>
                <span className="val-tsep" />
                <button className="val-tlink" onClick={() => onSkip(bundle)}>Skip and continue</button>
              </div>
            )}
          </React.Fragment>
        ) : (
          <React.Fragment>
            <article className="val-hero passed reveal">
              <span className="vh-ic ok"><MIc d={I.check} size={30} /></span>
              <div><div className="vh-title">Batch {curN} passed</div><div className="vh-note">Matrix Commit {commitN} created. The AI coder followed the contract.</div></div>
            </article>
            <article className="darkpanel val-info reveal">
              <div className="vi-row"><span className="vi-k"><MIc d={I.cpu} size={16} />AI coder used</span><span className="vi-v"><span className="vi-chip">{coderName}</span></span></div>
              <div className="vi-row"><span className="vi-k"><MIc d={I.check} size={16} />Validation</span><span className="vi-v"><span className="vi-pass"><MIc d={I.check} size={14} />Passed</span></span></div>
              <div className="vi-row"><span className="vi-k"><MIc d={I.bundles} size={16} />Matrix Commit</span><span className="vi-v mono-chip">{commitN}</span></div>
            </article>
            <div className="val-actions reveal">
              {isLast
                ? <button className="bo-btn primary" onClick={() => onFinish(bundle)}><MIc d={I.check} size={17} />Finish build</button>
                : <button className="bo-btn primary" onClick={() => onContinue(bundle)}><MIc d={I.plus} size={16} />Generate Batch {MX.nextBatchNum(curN)}</button>}
              <button className="bo-btn" onClick={() => onTimeline(bundle)}><MIc d={I.clock} size={16} />View timeline</button>
            </div>
            {!isLast && <div className="val-tertiary reveal"><button className="val-tlink" onClick={() => onFinish(bundle)}>Finish build early</button></div>}
          </React.Fragment>
        )}
      </div>
    </div>
  );
}

/* ---------- Page: Build Complete ---------- */
function BuildCompletePage({ bundle, auth, onNewBuild, onNav, onContinue, onTimeline, onToast }) {
  const done = MX.BATCHES.filter(x => x.status === "passed").length + 1;
  return (
    <div className="mb-dark-page">
      <GlobalHeader auth={auth} onNewBuild={onNewBuild} onNav={onNav} />
      <div className="l-wrap bcp">
        <div className="bcp-hero reveal">
          <span className="bcp-orb"><span className="bcp-ring" /><MIc d={I.check} size={42} /></span>
          <div className="bcp-k">Build complete</div>
          <h1 className="bcp-h1">{bundle.name}<br /><span className="bcp-em">is ready.</span></h1>
          <p className="bcp-sub">Every batch passed validation. Your project was built one safe batch at a time — fully under contract.</p>
        </div>

        <div className="bcp-stats reveal">
          <div className="bcp-stat"><div className="bcp-sv">{done}</div><div className="bcp-sl">Batches passed</div></div>
          <div className="bcp-stat"><div className="bcp-sv">{bundle.version}</div><div className="bcp-sl">Version</div></div>
          <div className="bcp-stat"><div className="bcp-sv">100%</div><div className="bcp-sl">Contract met</div></div>
        </div>

        <div className="bcp-actions reveal">
          <button className="bo-btn primary lg" onClick={() => onContinue(bundle)}><MIc d={I.refresh} size={17} />Reopen &amp; keep building</button>
          <button className="bo-btn lg" onClick={() => onTimeline(bundle)}><MIc d={I.clock} size={16} />View timeline</button>
        </div>
        <div className="val-tertiary reveal">
          <button className="val-tlink grn" onClick={() => onNav("library")}>Back to My Builds</button>
          <span className="val-tsep" />
          <button className="val-tlink" onClick={() => onToast("Bundle download started")}>Download bundle</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Page: Batch Commit Detail ---------- */
function BatchCommitDetailPage({ bundle, batch, auth, onBack, onNewBuild, onNav, onToast }) {
  const b = batch || MX.BATCHES[0];
  return (
    <div className="mb-dark-page">
      <GlobalHeader auth={auth} onNewBuild={onNewBuild} onNav={onNav} />
      <div className="l-wrap val">
        <button className="upd-back reveal" onClick={onBack}><MIc d={I.back} size={15} />Build Timeline</button>
        <h1 className="val-h1 reveal">Batch {b.n} — {b.title}</h1>
        <div className="bcd-meta reveal"><span className="bcd-pass"><MIc d={I.check} size={15} />Passed</span> <span className="dm-sep">·</span> <span className="bcd-commit">Matrix Commit {b.commit}</span></div>

        <div className="bcd-grid">
          <article className="darkpanel bcd-card reveal"><div className="rail-k"><MIc d={I.code} size={15} />Prompt used</div><div className="bcd-v">{b.coder} · Batch {b.n} prompt</div></article>
          <article className="darkpanel bcd-card reveal"><div className="rail-k"><MIc d={I.shield} size={15} />Validation</div><div className="bcd-v ok"><MIc d={I.check} size={15} />Passed</div></article>
          <article className="darkpanel bcd-card span2 reveal"><div className="rail-k"><MIc d={I.doc} size={15} />Files changed</div><div className="bcd-list">{b.files.map(f => <span className="bcd-file" key={f}><MIc d={I.doc} size={14} />{f}</span>)}</div></article>
          <article className="darkpanel bcd-card span2 reveal"><div className="rail-k"><MIc d={I.play} size={15} />Commands run</div><div className="bcd-cmds">{b.commands.map(c => <code className="bcd-cmd" key={c}>$ {c}</code>)}</div></article>
          <article className="darkpanel bcd-card span2 reveal"><div className="rail-k"><MIc d={I.send} size={15} />Notes</div><div className="bcd-notes">{b.notes}</div></article>
        </div>

        <div className="val-actions reveal">
          <button className="bo-btn primary" onClick={() => { try { navigator.clipboard.writeText(MX.batchCoderPrompt("codex", bundle.name, b)); } catch (e) {} onToast("Batch " + b.n + " prompt copied to clipboard"); }}><MIc d={I.copy} size={17} />Copy prompt again</button>
          <button className="bo-btn" onClick={onBack}><MIc d={I.back} size={16} />Back to timeline</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- guest save banner (gold) / saved (green) ---------- */
function GuestSaveBanner({ status, onSave }) {
  if (status === "guest") {
    return (
      <div className="guest-banner">
        <span className="gb-ic"><MIc d={I.lock} size={20} /></span>
        <div className="gb-body">
          <div className="gb-t">Keep this bundle forever</div>
          <div className="gb-d">Create a free account to save it privately and reuse it later.</div>
        </div>
        <button className="gb-cta" onClick={onSave}>Save privately</button>
      </div>
    );
  }
  return (
    <div className="guest-banner saved">
      <span className="gb-ic"><MIc d={I.check} size={20} /></span>
      <div className="gb-body">
        <div className="gb-t">{status === "validated" ? "Validated against the contract" : "Saved privately to your account"}</div>
        <div className="gb-d">{status === "validated" ? "Reuse, duplicate or download it any time." : "Find it any time under My Builds."}</div>
      </div>
    </div>
  );
}

const SCAN = ["Parsing your idea…", "Selecting standards", "Compiling blueprint candidates", "Locking the contract", "Packing your Matrix Bundle"];

/* ---------- mock auth (TODO: replace with Supabase Auth / OAuth provider) ---------- */
function mockUser(via, email) {
  const mail = email || "dev@ruslanmv.com";
  const name = via === "google" ? "Ruslan Dev" : mail.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  return { id: "u_" + Math.random().toString(36).slice(2, 9), name, email: mail, avatarUrl: null };
}

function App() {
  const [phase, setPhase] = uS("hero");      // hero | scanning | candidates | bundle
  const [idea, setIdea] = uS("");
  const [scanIdx, setScanIdx] = uS(0);
  const [cands, setCands] = uS([]);
  const [chosen, setChosen] = uS(null);
  const [bundleId, setBundleId] = uS("");
  const [coder, setCoder] = uS("claude");
  const [toast, setToast] = uS(null);
  const [animSafe, setAnimSafe] = uS(false);

  /* ---- auth state (mock; TODO: wire to Supabase Auth / OAuth) ---- */
  const [user, setUser] = uS(null);
  const [authOpen, setAuthOpen] = uS(false);
  const [intent, setIntent] = uS(null);          // null | save | validate | publish
  const [bundleStatus, setBundleStatus] = uS("guest"); // guest | saved | validated

  /* ---- saved bundles + selection (mock; TODO: account API) ---- */
  const [bundles, setBundles] = uS(MX.SAVED_BUNDLES);
  const [selected, setSelected] = uS(null);
  const [selBatch, setSelBatch] = uS(null);

  uE(() => { setAnimSafe(false); const t = setTimeout(() => setAnimSafe(true), 1800); return () => clearTimeout(t); }, [phase]);

  const effIdea = (idea.trim() || MX.IDEA_EXAMPLES[0]);

  function showToast(msg) { setToast(msg); clearTimeout(showToast._t); showToast._t = setTimeout(() => setToast(null), 2600); }
  function openAuth(forIntent) { setIntent(forIntent); setAuthOpen(true); }

  // run the gated action once authenticated (or immediately if already signed in)
  function runIntent(which, u) {
    const who = u || user;
    if (!who) { openAuth(which); return; }
    if (which === "save") { setBundleStatus(s => (s === "guest" ? "saved" : s)); showToast("Saved privately to your account"); }
    else if (which === "validate") { setBundleStatus(s => (s === "guest" ? "validated" : (s === "saved" ? "validated" : s))); showToast("Checked — AI output matches the contract"); }
    else if (which === "duplicate") { setBundleId(MX.genId()); setBundleStatus("saved"); showToast("Duplicated — saved to My Builds"); }
  }
  function completeAuth(via, email) {
    const u = mockUser(via, email);
    setUser(u); setAuthOpen(false);
    // a signed-in user's current bundle is never a guest bundle
    if (phase === "bundle") setBundleStatus(s => (s === "guest" ? "saved" : s));
    const pending = intent; setIntent(null);
    if (pending) setTimeout(() => runIntent(pending, u), 120);
    else showToast(phase === "bundle" ? "Your bundle has been saved to your account" : "Signed in — welcome back");
  }
  function signOut() { setUser(null); setBundleStatus(s => (phase === "bundle" ? "guest" : s)); if (["library", "detail", "submit", "update", "continue", "timeline", "validation", "commit", "complete"].includes(phase)) setPhase("hero"); showToast("Signed out"); }
  const auth = { user, openAuth, signOut };

  /* ---- navigation for library / detail / update pages ---- */
  function navTo(to) {
    if (to === "library") { setPhase("library"); window.scrollTo({ top: 0 }); }
    else if (to === "new") { reset(); }
    else if (to === "settings") showToast("Settings — coming soon");
  }
  function openBundle(b) { setSelected(b); setPhase("detail"); window.scrollTo({ top: 0 }); }
  function openUpdate(b) { setSelected(b); setPhase("update"); window.scrollTo({ top: 0 }); }
  function openContinue(b) { setSelected(b); setPhase("continue"); window.scrollTo({ top: 0 }); }
  function openTimeline(b) { setSelected(b); setPhase("timeline"); window.scrollTo({ top: 0 }); }
  function openValidation(b, batch) { setSelected(b); setSelBatch(batch || null); setPhase("validation"); window.scrollTo({ top: 0 }); }
  function openSubmit(b) { setSelected(b); setPhase("submit"); window.scrollTo({ top: 0 }); }
  function openCommit(b, batch) { setSelected(b); setSelBatch(batch || null); setPhase("commit"); window.scrollTo({ top: 0 }); }
  function openComplete(b) { setSelected(b); setPhase("complete"); window.scrollTo({ top: 0 }); }
  // status-aware "View details" resolver for the timeline
  function viewBatch(b, batch) {
    const st = batch && batch.status;
    if (st === "passed") openCommit(b, batch);
    else if (st === "repair" || st === "rejected") openValidation(b, batch);
    else if (st === "ready") openBundle(b);
    else if (st === "waiting") openSubmit(b);
    else showToast("Batch " + batch.n + " is planned — not started yet");
  }
  // create the next batch without overwriting history (TODO: persist via API)
  function createBatch(b, batchNum, ctype, req) {
    const updated = { ...b, batch: batchNum, status: "ready", updated: "Updated just now" };
    setBundles(list => list.map(x => x.id === b.id ? updated : x));
    setSelected(updated); setPhase("detail"); window.scrollTo({ top: 0 });
    showToast("Batch " + batchNum + " created — ready to build");
  }
  function downloadSaved(b, fileList) {
    const blob = MX.MZIP.makeZip(fileList);
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = b.name + "-matrix-bundle.zip"; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    showToast("ZIP downloaded — open README.md first");
  }
  // create a new version without overwriting the old (TODO: persist via API)
  function createVersion(b, nextV, ctype, req) {
    const updated = { ...b, version: nextV, status: "ready", updated: "Updated just now" };
    setBundles(list => list.map(x => x.id === b.id ? updated : x));
    setSelected(updated); setPhase("detail"); window.scrollTo({ top: 0 });
    showToast("Version " + nextV + " created");
  }
  function generate() { setCands(MX.candidates(effIdea)); setScanIdx(0); setPhase("scanning"); window.scrollTo({ top: 0, behavior: "smooth" }); }
  uE(() => {
    if (phase !== "scanning") return;
    if (scanIdx >= SCAN.length) { const t = setTimeout(() => setPhase("candidates"), 380); return () => clearTimeout(t); }
    const t = setTimeout(() => setScanIdx(i => i + 1), scanIdx === 0 ? 420 : 360); return () => clearTimeout(t);
  }, [phase, scanIdx]);
  function choose(c) {
    const id = MX.genId();
    const build = { id, name: MX.slugify(effIdea), description: effIdea, version: "v1.0.0", batch: "01", status: "ready", standards: c.standards, stack: c.stack, blueprint: c.tier + " blueprint" };
    setBundles(list => [build, ...list.filter(x => x.id !== id)]);
    setSelected(build); setPhase("detail"); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function reset() { setPhase("hero"); setChosen(null); window.scrollTo({ top: 0, behavior: "smooth" }); }

  const files = chosen ? MX.bundleFiles(effIdea, chosen, bundleId) : [];
  const prompt = chosen ? MX.coderPrompt(coder, effIdea, chosen, bundleId) : "";

  function downloadZip() {
    const blob = MX.MZIP.makeZip(files);
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = chosen.name + "-matrix-bundle.zip"; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    showToast("ZIP downloaded — open README.md first");
  }
  function copyPrompt() { try { navigator.clipboard.writeText(prompt); } catch (e) {} showToast("Prompt copied to clipboard"); }
  function sendTo(c) {
    try { navigator.clipboard.writeText(MX.coderPrompt(c.id, effIdea, chosen, bundleId)); } catch (e) {}
    if (c.url) window.open(c.url, "_blank", "noopener");
    showToast("Prompt copied — paste it into " + c.name);
  }

  return (
    <div className={"app" + (animSafe ? " anim-safe" : "")}>
      {/* ============ LANDING ============ */}
      {phase === "hero" && (
        <React.Fragment>
          <div className="l-dark">
            <header className="l-head"><div className="l-wrap l-head-in">
              <div className="l-brand"><span className="gl">◇</span>Matrix Builder</div>
              <nav className="l-nav">
                <a href="#how">Docs</a><a href="#what">Examples</a><a href="#trust">Trust</a>
                <a className="gh" href="https://github.com/ruslanmv" target="_blank" rel="noreferrer"><MIc d={I.git} size={18} />GitHub</a>
                {user ? <UserMenu user={user} onSignOut={signOut} onNav={navTo} /> : <button className="l-signin" onClick={() => openAuth(null)}>Sign in</button>}
              </nav>
            </div></header>
            <section className="l-hero"><div className="l-wrap l-hero-grid">
              <div>
                <span className="l-eyebrow l-an"><span className="dot" />Controlled AI builds</span>
                <h1 className="l-h1 l-an d1">Give AI coders a <em>contract</em>,<br />not a <em>prompt</em>.</h1>
                <p className="l-sub l-an d2">Matrix Builder turns your idea into a controlled bundle — a blueprint, locked standards, and tasks your AI coder follows step by step.</p>
                <div className="l-form l-an d2">
                  <div className="l-idea">
                    <span className="ic"><MIc d={I.search} size={20} /></span>
                    <input value={idea} onChange={e => setIdea(e.target.value)} onKeyDown={e => { if (e.key === "Enter") generate(); }} placeholder="Describe what you want to build…" aria-label="Describe your idea" />
                    <button className="l-go" onClick={generate}>Generate blueprint <span aria-hidden="true">→</span></button>
                  </div>
                  <div className="l-chips">
                    <span className="ck">Try</span>
                    {MX.IDEA_EXAMPLES.slice(0, 3).map(ex => <button className="l-chip" key={ex} onClick={() => setIdea(ex)}>{ex}</button>)}
                  </div>
                </div>
              </div>
              <Carousel />
            </div></section>
          </div>

          <div className="l-light"><div className="l-wrap">
            <section className="l-sec" id="how">
              <span className="l-kicker">How it works</span>
              <div className="hiw stag">
                <div className="hiw-item"><span className="hiw-ic"><MIc d={I.person} size={24} /></span><div><div className="hiw-t"><span className="n">1</span>Describe your idea</div><div className="hiw-d">Tell Matrix Builder what you want to build.</div></div></div>
                <span className="hiw-line" />
                <div className="hiw-item"><span className="hiw-ic"><MIc d={I.layers} size={24} /></span><div><div className="hiw-t"><span className="n">2</span>Choose a blueprint</div><div className="hiw-d">Pick a controlled candidate with locked standards.</div></div></div>
                <span className="hiw-line" />
                <div className="hiw-item"><span className="hiw-ic"><MIc d={I.shield} size={24} /></span><div><div className="hiw-t"><span className="n">3</span>Build under control</div><div className="hiw-d">Send the bundle to your AI coder and validate it.</div></div></div>
              </div>
            </section>

            <section className="l-sec tight" id="what">
              <span className="l-kicker">What you get</span>
              <div className="wyg stag">
                <div className="wyg-card"><span className="wyg-ic"><MIc d={I.layers} size={26} /></span><div><div className="wyg-t">Blueprint candidates</div><div className="wyg-d">Three controlled architectures to choose from.</div></div></div>
                <div className="wyg-card"><span className="wyg-ic"><MIc d={I.cube} size={26} /></span><div><div className="wyg-t">Matrix Bundle</div><div className="wyg-d">Blueprint, standards lock, tasks and acceptance criteria.</div></div></div>
                <div className="wyg-card"><span className="wyg-ic"><MIc d={I.code} size={26} /></span><div><div className="wyg-t">Coder prompts</div><div className="wyg-d">Ready prompts for Claude Code, Codex, Cursor and more.</div></div></div>
                <div className="wyg-card"><span className="wyg-ic"><MIc d={I.check} size={26} /></span><div><div className="wyg-t">Validation</div><div className="wyg-d">Check the AI's output against the contract before you ship.</div></div></div>
              </div>
            </section>

            <section className="l-sec tight" id="trust">
              <div className="l-banner reveal">
                <span className="gl">◇</span>
                <div>
                  <div className="lb-h">Built for developers and <em>AI agents</em></div>
                  <div className="lb-d">Matrix Builder is a public API, bundle service and MCP-ready build layer — your bundles stay private to you.</div>
                </div>
                <div className="lb-pills">
                  <span className="lb-pill"><MIc d={I.code} size={15} />REST API</span>
                  <span className="lb-pill"><MIc d={I.shield} size={15} />Signed Bundles</span>
                  <span className="lb-pill"><MIc d={I.plug} size={15} />MCP Ready</span>
                </div>
              </div>
            </section>

            <footer className="l-foot"><div className="l-foot-in">
              <span>© 2026 Matrix Builder · ruslanmv.com</span>
              <span className="links"><a href="#">API</a><a href="#">Docs</a><a href="#">Trust</a><a href="https://www.matrixhub.io" target="_blank" rel="noreferrer">MatrixHub</a></span>
            </div></footer>
          </div></div>
        </React.Fragment>
      )}

      {/* ============ SCANNING ============ */}
      {phase === "scanning" && (
        <React.Fragment>
          <Bar onNew={reset} auth={auth} onNav={navTo} />
          <div className="l-wrap mb-page"><div className="mb-scan">
            <Ring value={Math.min(100, Math.round((scanIdx / SCAN.length) * 100))} />
            <div className="mb-scanlog">{SCAN[Math.min(scanIdx, SCAN.length - 1)]}</div>
            <div className="mb-scansub">{effIdea}</div>
          </div></div>
        </React.Fragment>
      )}

      {/* ============ CANDIDATES ============ */}
      {phase === "candidates" && (
        <React.Fragment>
          <Bar onNew={reset} auth={auth} onNav={navTo} />
          <div className="l-wrap mb-page">
            <div className="mb-head reveal">
              <span className="mb-eyebrow"><span className="d" />Step 1 · Choose a blueprint</span>
              <h2 className="mb-h2">Three controlled ways<br />to build <em>{effIdea.toLowerCase()}</em>.</h2>
              <p className="mb-sub">Every candidate ships with locked standards and a build contract. Pick the one that fits your scope.</p>
            </div>
            <div className="cand-grid stag">
              {cands.map(c => (
                <article key={c.id} className={"cand" + (c.recommended ? " rec" : "")} onClick={() => choose(c)}>
                  {c.recommended && <span className="cand-rec">Recommended</span>}
                  <div className="cand-tier">{c.tier}</div>
                  <div className="cand-name">{c.name}</div>
                  <div className="cand-sum">{c.summary}</div>
                  <div className="cand-meta">
                    <span className="mb-tag n">{c.files} files</span>
                    <span className="mb-tag n">{c.difficulty}</span>
                    <span className="mb-tag n">{c.time}</span>
                  </div>
                  <div className="cand-stack">{c.stack.map(s => <span className="mb-tag" key={s}>{s}</span>)}</div>
                  <button className="cand-choose">Choose this <MIc d={I.arrow} size={16} /></button>
                </article>
              ))}
            </div>
          </div>
        </React.Fragment>
      )}

      {/* ============ BUNDLE ============ */}
      {phase === "bundle" && chosen && (
        <React.Fragment>
          <Bar onNew={reset} auth={auth} onNav={navTo} />
          <div className="l-wrap mb-page">
            <article className="darkpanel bundle reveal">
              <div className="bundle-top">
                <div>
                  <span className="mb-eyebrow" style={{ color: "var(--grn-bright)" }}><span className="d" style={{ background: "var(--grn-bright)" }} />Your Matrix Bundle is ready</span>
                  <h2 className="bundle-h">{chosen.name}</h2>
                  <div className="bundle-id">Bundle <b>{bundleId}</b> · {bundleStatus === "guest" ? "Guest · expires in 48h" : bundleStatus === "validated" ? "Validated · saved privately" : "Saved privately"}</div>
                  <div className="bundle-badges">
                    <span className={"dbadge " + (bundleStatus === "guest" ? "guest" : "saved")}><MIc d={bundleStatus === "guest" ? I.lock : I.check} size={13} />{bundleStatus === "guest" ? "Guest" : bundleStatus[0].toUpperCase() + bundleStatus.slice(1)}</span>
                    {chosen.standards.map(s => <span className="dbadge" key={s}><MIc d={I.shield} size={13} />{s}</span>)}
                  </div>
                </div>
              </div>

              <div className="bundle-grid">
                {/* coder prompt */}
                <div>
                  <div className="bx-label">Copy a prompt for your AI coder</div>
                  <div className="coder-seg">
                    {MX.CODERS.map(c => <button key={c.id} className={coder === c.id ? "on" : ""} onClick={() => setCoder(c.id)}>{c.short}</button>)}
                  </div>
                  <div className="codeblock">
                    <div className="codeblock-bar"><span className="fn">coder-prompts/{coder}.md</span><Copy text={prompt} /></div>
                    <pre>{prompt}</pre>
                  </div>
                  <div className="bx-label" style={{ marginTop: 22 }}>Or send it straight to</div>
                  <div className="send-grid">
                    {MX.CODERS.filter(c => c.id !== "generic").map(c => (
                      <button className="send-chip" key={c.id} onClick={() => sendTo(c)}><MIc d={I.send} size={15} />{c.name}</button>
                    ))}
                  </div>
                </div>

                {/* bundle contents */}
                <div>
                  <div className="bx-label">Bundle contents · {files.length} files</div>
                  <div className="ftree">
                    {files.filter(f => !f.name.includes("/")).map(f => (
                      <div className="fitem" key={f.name}><span className="fic"><MIc d={f.name.startsWith("MATRIX") ? I.shield : I.doc} size={15} /></span><span className="fname">{f.name}</span></div>
                    ))}
                    <div className="fitem dir">coder-prompts/</div>
                    {files.filter(f => f.name.includes("/")).map(f => (
                      <div className="fitem" key={f.name}><span className="fic"><MIc d={I.code} size={15} /></span><span className="fname">{f.name.split("/")[1]}</span></div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="build-opts">
                <button className="bo-btn primary" onClick={downloadZip}><MIc d={I.download} size={17} />Download ZIP</button>
                <button className="bo-btn" onClick={copyPrompt}><MIc d={I.copy} size={16} />Copy prompt</button>
                <button className={"bo-btn" + (user ? "" : " gated")} onClick={() => runIntent("validate")}>{!user && <span className="lock"><MIc d={I.lock} size={15} /></span>}<MIc d={I.check} size={16} />Check AI output</button>
              </div>
              {(bundleStatus === "guest") ? <GuestSaveBanner status="guest" onSave={() => runIntent("save")} /> : <GuestSaveBanner status={bundleStatus} />}
              <div className="bundle-foot">
                <button className="bundle-sec" onClick={() => runIntent("save")}>{bundleStatus === "guest" ? "Save privately" : "Saved ✓"}</button>
                <button className="bundle-sec" onClick={() => runIntent("duplicate")}>Duplicate &amp; reuse later</button>
              </div>
            </article>
          </div>
          <footer className="l-foot"><div className="l-wrap l-foot-in">
            <span>© 2026 Matrix Builder · ruslanmv.com</span>
            <span className="links"><a href="#">API</a><a href="#">Docs</a><a href="https://www.matrixhub.io" target="_blank" rel="noreferrer">MatrixHub</a></span>
          </div></footer>
        </React.Fragment>
      )}

      {/* ============ MY BUNDLES ============ */}
      {phase === "library" && (
        <MyBundlesPage bundles={bundles} auth={auth} onNewBuild={reset} onNav={navTo} onOpen={openBundle} />
      )}

      {/* ============ BUNDLE DETAIL (Batch Ready) ============ */}
      {phase === "detail" && selected && (
        <BundleDetailPage bundle={selected} auth={auth} onBack={() => navTo("library")} onNav={navTo} onUpdate={openUpdate} onContinue={openContinue} onTimeline={openTimeline} onValidate={(b) => openValidation(b, null)} onSubmit={openSubmit} onViewBatch={viewBatch} onToast={showToast} onDownload={downloadSaved} />
      )}

      {/* ============ SUBMIT AI RESULT ============ */}
      {phase === "submit" && selected && (
        <SubmitResultPage bundle={selected} auth={auth} onBack={() => openBundle(selected)} onNav={navTo} onValidate={(b) => openValidation(b, null)} onToast={showToast} />
      )}

      {/* ============ UPDATE REQUIREMENTS ============ */}
      {phase === "update" && selected && (
        <UpdateRequirementsPage bundle={selected} auth={auth} onBack={() => openBundle(selected)} onNewBuild={reset} onNav={navTo} onCreate={createVersion} />
      )}

      {/* ============ CONTINUE BUILD ============ */}
      {phase === "continue" && selected && (
        <ContinueBuildPage bundle={selected} auth={auth} onBack={() => openBundle(selected)} onNewBuild={reset} onNav={navTo} onCreate={createBatch} />
      )}

      {/* ============ BUILD TIMELINE ============ */}
      {phase === "timeline" && selected && (
        <BuildTimelinePage bundle={selected} auth={auth} onBack={() => openBundle(selected)} onNewBuild={reset} onNav={navTo} onContinue={openContinue} onViewBatch={viewBatch} onToast={showToast} />
      )}

      {/* ============ VALIDATION RESULT ============ */}
      {phase === "validation" && selected && (
        <ValidationResultPage bundle={selected} batch={selBatch} auth={auth} onBack={() => openTimeline(selected)} onNewBuild={reset} onNav={navTo} onRepair={openContinue} onSkip={(b) => { showToast("Batch skipped — warning kept in the timeline"); openContinue(b); }} onTimeline={openTimeline} onContinue={openContinue} onFinish={openComplete} onToast={showToast} />
      )}

      {/* ============ BUILD COMPLETE ============ */}
      {phase === "complete" && selected && (
        <BuildCompletePage bundle={selected} auth={auth} onNewBuild={reset} onNav={navTo} onContinue={openContinue} onTimeline={openTimeline} onToast={showToast} />
      )}

      {/* ============ BATCH COMMIT DETAIL ============ */}
      {phase === "commit" && selected && (
        <BatchCommitDetailPage bundle={selected} batch={selBatch} auth={auth} onBack={() => openTimeline(selected)} onNewBuild={reset} onNav={navTo} onToast={showToast} />
      )}

      {toast && <div className="mb-toast"><MIc d={I.check} size={17} />{toast}</div>}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} intent={intent}
        onGoogle={() => completeAuth("google")} onEmail={(email) => completeAuth("email", email)} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

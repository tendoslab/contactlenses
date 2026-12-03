/* Clear Eye: your progress drawn as a living eye under the slit lamp.
 * Each of the 12 topics is one clock hour of the cornea (History at 12 o'clock, then clockwise).
 *   Haze (corneal oedema)        = questions in that topic you haven't tried yet
 *   Redness (injected vessels)   = the share you got wrong or only partly right
 *   Fluorescein staining dots    = how many questions in the topic are wrong right now
 *   Neovascularisation           = a topic with mistakes you haven't touched for 2+ days
 * Each sector gets an Efron-style grade (0 Normal to 4 Severe). "Treat" runs a short round on
 * one topic, weakest questions first; before every answer you say how sure you are, so the
 * Mirror can compare how sure you feel with how you actually score.
 * The game layer: XP with combos, clinician levels, stars per round, a daily streak, badges,
 * sound (mutable), confetti, and an eye that follows your pointer, blinks and heals as you play.
 * Results go through the same right / partly right / wrong store as the simulator and bank.
 * Needs window.CLLAB from app.js; app.js calls EyeTab.render() and EyeTab.act(). */
(() => {
  'use strict';
  const ORDER = ['history', 'rx', 'lenschoice', 'materials', 'fitting', 'rgp', 'presbyopia', 'ew', 'lifestyle', 'care', 'complications', 'specialty'];
  const SHORT = { history: 'History', rx: 'Rx', lenschoice: 'Lens pick', materials: 'Materials', fitting: 'Fit', rgp: 'RGP', presbyopia: 'Presbyopia', ew: 'Ext. wear', lifestyle: 'Water', care: 'Care', complications: 'Complic.', specialty: 'Specialty' };
  // Flashcard deck that feeds each topic (Ortho-K & specialty has none).
  const DECK = { history: 'history', rx: 'rx', lenschoice: 'compare', materials: 'params', fitting: 'fit', rgp: 'rgp', presbyopia: 'presbyopia', ew: 'ew', lifestyle: 'lifestyle', care: 'care', complications: 'complications' };
  const GRADE = [
    ['Normal', 'Clear cornea. You know this topic.'],
    ['Trace', 'Nearly clear. A few gaps left.'],
    ['Mild', 'Noticeable signs. Worth a round today.'],
    ['Moderate', 'Clearly unhealthy. Treat it soon.'],
    ['Severe', 'Needs urgent treatment.'],
  ];
  const GRADE_CLS = ['good', 'good', 'warn', 'bad', 'bad'];
  const FEEL = ['Lost', 'Shaky', 'Okay', 'Solid', 'Exam-ready'];
  const SURE = { sure: 'Sure', unsure: 'Unsure', guess: 'Guessing' };
  const ROUND = 6, DAY = 864e5, CAL_MAX = 400;
  const RANKS = ['First-year student', 'Clinic observer', 'Student clinician', 'Final-year student', 'Graduate optometrist', 'CL practitioner', 'CL specialist', 'Cornea whisperer', 'Orals examiner'];
  const BADGES = [
    ['first', '💧', 'First drop', 'Finish your first treatment round'],
    ['perfect', '🎯', 'Flawless', 'Get every question in a round right'],
    ['combo5', '🔥', 'On fire', '5 right answers in a row'],
    ['gradeup', '📈', 'On the mend', 'Improve a sector by a grade'],
    ['clear1', '✨', 'Crystal clear', 'Heal a sector to grade 0'],
    ['fixer', '🩹', 'Blind spot fixed', 'Get right a question you were once sure of and wrong'],
    ['calib', '🎚️', 'Calibrated', 'A round where every "sure" answer was right (3+)'],
    ['mirror', '🪞', 'Honest mirror', 'Rate how sure you feel on all 12 topics'],
    ['rx3', '💊', 'Full prescription', 'Finish all 3 of today\'s drops'],
    ['streak3', '📅', 'Habit forming', 'Treat on 3 days in a row'],
    ['level5', '🏅', 'Graduate', 'Reach level 5'],
    ['allclear', '👁️', '20/20', 'Whole-eye health 85% or more'],
  ];

  let L = null; // the app API, set on first render
  const ui = { sel: null, round: null, healed: null, tab: 'eye' };
  const calm = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ------------------------------------------------------------------ state
  function eye() {
    const s = L.saved();
    if (!s.eye || typeof s.eye !== 'object') s.eye = {};
    const e = s.eye;
    ['feel', 'feelAt', 'hist', 'done', 'ach'].forEach((k) => { if (!e[k] || typeof e[k] !== 'object' || Array.isArray(e[k])) e[k] = {}; });
    if (!Array.isArray(e.cal)) e.cal = [];
    if (!Array.isArray(e.days)) e.days = [];
    if (typeof e.xp !== 'number') e.xp = 0;
    if (typeof e.stars !== 'number') e.stars = 0;
    if (typeof e.best !== 'number') e.best = 0;
    return e;
  }
  const need = (lv) => 120 + 60 * (lv - 1);
  function levelOf(xp) {
    let lv = 1, left = xp;
    while (left >= need(lv)) { left -= need(lv); lv++; }
    return { lv, into: left, need: need(lv), rank: RANKS[Math.min(lv, RANKS.length) - 1] };
  }
  function streak(E) {
    const set = new Set(E.days);
    let n = 0, d = new Date();
    const key = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
    if (!set.has(key(d))) d.setDate(d.getDate() - 1); // today not done yet: the streak is still alive from yesterday
    while (set.has(key(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  let itemCache = null;
  function items(t) {
    if (!itemCache) {
      itemCache = {};
      ORDER.forEach((id) => { itemCache[id] = []; });
      L.CASES.forEach((c) => c.steps.forEach((s, i) => { if (itemCache[s.topic]) itemCache[s.topic].push({ key: L.stepKey(c, i), st: s, c }); }));
      (typeof THEORY !== 'undefined' ? THEORY : []).forEach((x, i) => {
        if (itemCache[x.topic]) itemCache[x.topic].push({ key: `theory#${i}`, st: { type: 'open', q: x.q, model: x.model, topic: x.topic }, src: x.source });
      });
    }
    return itemCache[t] || [];
  }

  function stats(t) {
    const its = items(t);
    const n = { right: 0, part: 0, wrong: 0, '': 0 };
    let last = 0;
    its.forEach((x) => { n[L.resultOf(x.key)]++; last = Math.max(last, L.when(x.key)); });
    const total = its.length, tried = total - n[''];
    const q = total ? (n.right + n.part / 2) / total : 0;
    let cards = 0, learned = 0;
    if (DECK[t]) {
      const srs = L.srs();
      L.allCards().forEach((c) => { if (c.deck === DECK[t]) { cards++; const s = srs.c[c.id]; if (s && s.s === 'review') learned++; } });
    }
    // Graduated flashcards can lift a sector but never hold it back.
    const health = Math.round(100 * (cards ? Math.max(q, 0.8 * q + 0.2 * (learned / cards)) : q));
    const stale = last ? Math.floor((Date.now() - last) / DAY) : null;
    return {
      t, n, total, tried, health, cards, learned, last, stale,
      haze: total ? n[''] / total : 1,
      red: tried ? (n.wrong + n.part / 2) / tried : 0,
      acc: tried ? (n.right + n.part / 2) / tried : null,
      neo: n.wrong + n.part > 0 && stale !== null && stale >= 2,
      grade: gradeOf(health),
    };
  }
  const allStats = () => { const o = {}; ORDER.forEach((t) => { o[t] = stats(t); }); return o; };
  const overall = (S) => Math.round(ORDER.reduce((a, t) => a + S[t].health, 0) / ORDER.length);
  function gradeOf(h) { return h >= 85 ? 0 : h >= 65 ? 1 : h >= 45 ? 2 : h >= 25 ? 3 : 4; }
  const weakest = (S, n = 3) => ORDER.slice().sort((a, b) => S[a].health - S[b].health || S[b].haze - S[a].haze).slice(0, n);
  const gradePill = (g) => `<span class="pill ${GRADE_CLS[g]}">Grade ${g} · ${GRADE[g][0]}</span>`;

  // ------------------------------------------------------------------ sound and haptics
  let actx = null;
  function tone(freq, dur = 0.12, type = 'sine', gain = 0.06, when = 0) {
    if (eye().mute) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const t0 = actx.currentTime + when, o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  const SFX = {
    tick: () => tone(1400, 0.04, 'triangle', 0.025),
    right: (combo = 1) => { const b = 520 * Math.pow(1.06, Math.min(combo, 8)); tone(b, 0.12, 'triangle', 0.07); tone(b * 1.5, 0.18, 'triangle', 0.06, 0.08); },
    part: () => { tone(440, 0.12, 'triangle', 0.05); tone(494, 0.14, 'triangle', 0.04, 0.09); },
    wrong: () => { tone(200, 0.16, 'square', 0.03); tone(150, 0.22, 'square', 0.03, 0.1); },
    star: (i) => tone(660 + i * 220, 0.2, 'triangle', 0.06),
    level: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.22, 'triangle', 0.06, i * 0.09)),
    badge: () => [784, 988, 1175].forEach((f, i) => tone(f, 0.16, 'sine', 0.06, i * 0.07)),
    boop: () => { tone(300, 0.08, 'sine', 0.05); tone(600, 0.08, 'sine', 0.04, 0.06); },
  };
  const buzz = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* ignore */ } };

  // ------------------------------------------------------------------ effects (confetti, sparks, toasts, count-up)
  function confetti(n = 140) {
    if (calm()) return;
    const cv = document.createElement('canvas');
    cv.className = 'fx-confetti';
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    document.body.appendChild(cv);
    const cx = cv.getContext('2d'); cx.scale(dpr, dpr);
    const cols = ['#2341b0', '#c3d600', '#0e8f8a', '#e7b416', '#e0483c', '#6a3fc7', '#b9f53c'];
    const ps = Array.from({ length: n }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * innerWidth * 0.4, y: innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 13, vy: -Math.random() * 13 - 4, s: 5 + Math.random() * 6,
      r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.35, c: cols[(Math.random() * cols.length) | 0], drop: Math.random() < 0.25,
    }));
    const t0 = performance.now();
    (function frame(t) {
      const k = (t - t0) / 2600;
      cx.clearRect(0, 0, innerWidth, innerHeight);
      ps.forEach((p) => {
        p.vy += 0.32; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        cx.save(); cx.globalAlpha = Math.max(0, 1 - k * k); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c;
        if (p.drop) { cx.beginPath(); cx.arc(0, 0, p.s / 2, 0, 6.3); cx.fill(); } else cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        cx.restore();
      });
      if (k < 1) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }
  function sparks(el, color = '#b9f53c', n = 14) {
    if (!el || calm()) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      s.className = 'fx-spark';
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.4, d = 40 + Math.random() * 50;
      s.style.cssText = `--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d).toFixed(0)}px;background:${color}`;
      el.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
  }
  function floatText(el, text, cls = '') {
    if (!el) return;
    const s = document.createElement('span');
    s.className = `fx-float ${cls}`; s.textContent = text;
    el.appendChild(s);
    setTimeout(() => s.remove(), 1400);
  }
  let toastAt = 0;
  // Toasts queue up so several badges in one go arrive one after another.
  function toast(html, cls = '') {
    const now = Date.now(), wait = Math.max(0, toastAt - now);
    toastAt = Math.max(now, toastAt) + 700;
    setTimeout(() => showToast(html, cls), wait);
  }
  function showToast(html, cls) {
    let box = document.getElementById('fx-toasts');
    if (!box) { box = document.createElement('div'); box.id = 'fx-toasts'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = `fx-toast ${cls}`; t.innerHTML = html;
    box.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 2800);
  }
  function countUp(root) {
    root.querySelectorAll('[data-count]').forEach((el) => {
      const to = Number(el.dataset.count), from = Number(el.dataset.from || 0), suf = el.dataset.suffix || '';
      if (calm() || from === to) { el.textContent = to + suf; return; }
      const t0 = performance.now(), dur = 900;
      (function f(t) {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(from + (to - from) * e) + suf;
        if (k < 1) requestAnimationFrame(f);
      })(t0);
    });
    root.querySelectorAll('[data-fill]').forEach((el) => { requestAnimationFrame(() => requestAnimationFrame(() => { el.style.width = el.dataset.fill; })); });
  }
  function award(id) {
    const E = eye();
    if (E.ach[id]) return false;
    E.ach[id] = L.today();
    const b = BADGES.find((x) => x[0] === id);
    if (b) { toast(`<span class="fx-badge">${b[1]}</span><span><b>Badge unlocked: ${b[2]}</b><small>${b[3]}</small></span>`, 'badge'); setTimeout(SFX.badge, 250); }
    return true;
  }
  function checkGlobalBadges(S) {
    const E = eye();
    if (ORDER.every((t) => E.feel[t])) award('mirror');
    if (ORDER.some((t) => S[t].grade === 0) && E.days.length) award('clear1');
    if (overall(S) >= 85) award('allclear');
    if (levelOf(E.xp).lv >= 5) award('level5');
    if (streak(E) >= 3) award('streak3');
  }

  // ------------------------------------------------------------------ the eye
  function rng(seed) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    return () => { h += 0x6D2B79F5; let x = h; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  }
  const P = (r, d) => { const a = (d * Math.PI) / 180; return [r * Math.sin(a), -r * Math.cos(a)]; };
  const f1 = (x) => x.toFixed(1);
  function wedge(r1, r2, a0, a1) {
    const [x1, y1] = P(r2, a0), [x2, y2] = P(r2, a1), [x3, y3] = P(r1, a1), [x4, y4] = P(r1, a0);
    return `M${f1(x1)} ${f1(y1)}A${r2} ${r2} 0 0 1 ${f1(x2)} ${f1(y2)}L${f1(x3)} ${f1(y3)}A${r1} ${r1} 0 0 0 ${f1(x4)} ${f1(y4)}Z`;
  }
  function vessel(rand, a, r0, r1, wob) {
    const pts = [];
    for (let i = 0; i <= 5; i++) pts.push(P(r0 + ((r1 - r0) * i) / 5, a + (i ? (rand() - 0.5) * wob : 0)));
    return 'M' + pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L');
  }

  function eyeSVG(S, opts = {}) {
    const sel = opts.sel, glow = opts.glow, id = opts.mini ? 'm' : 'b';
    const avgHaze = ORDER.reduce((a, t) => a + S[t].haze, 0) / ORDER.length;
    let vessels = '', redWash = '', haze = '', stain = '', neo = '', spark = '', labels = '', hits = '', ring = '';
    let dotN = 0;
    ORDER.forEach((t, i) => {
      const s = S[t], c = i * 30, a0 = c - 15, a1 = c + 15, rand = rng(t);
      const nv = 2 + Math.round(s.red * 4), hot = s.red > 0.45 ? ' class="hot"' : '';
      for (let k = 0; k < nv; k++) {
        const a = c + (rand() - 0.5) * 24;
        const w = 0.7 + s.red * 1.6 * (k < 2 ? 1 : 0.7);
        vessels += `<path${hot} d="${vessel(rand, a, 188, 118 + rand() * 14, 7)}" stroke-width="${f1(w)}" opacity="${(0.14 + s.red * 0.72).toFixed(2)}"/>`;
        if (s.red > 0.25 && k % 2 === 0) vessels += `<path${hot} d="${vessel(rand, a + (rand() - 0.5) * 8, 160 + rand() * 14, 128, 10)}" stroke-width="${f1(w * 0.6)}" opacity="${(s.red * 0.6).toFixed(2)}"/>`;
      }
      if (s.red > 0) redWash += `<path d="${wedge(112, 190, a0, a1)}" opacity="${(s.red * 0.3).toFixed(2)}"/>`;
      if (s.haze > 0.02) haze += `<path d="${wedge(41, 111, a0, a1)}" opacity="${(0.08 + s.haze * 0.62).toFixed(2)}"/>`;
      const dots = Math.min(14, s.n.wrong + Math.ceil(s.n.part / 2));
      for (let k = 0; k < dots; k++) {
        const [x, y] = P(50 + rand() * 56, c + (rand() - 0.5) * 26);
        stain += `<g style="--d:${(dotN++ * 0.025).toFixed(3)}s"><circle cx="${f1(x)}" cy="${f1(y)}" r="4.2" class="halo"/><circle cx="${f1(x)}" cy="${f1(y)}" r="2.1"/></g>`;
      }
      if (s.neo) {
        const nn = Math.min(5, 2 + Math.floor(s.stale / 2)), len = 12 + Math.min(s.stale, 7) * 4;
        for (let k = 0; k < nn; k++) {
          const a = c + (rand() - 0.5) * 22;
          neo += `<path d="${vessel(rand, a, 113, 113 - len, 9)}"/>`;
          if (k % 2 === 0) { const [bx, by] = P(113 - len * 0.55, a); const [ex, ey] = P(113 - len * 0.8, a + (rand() > 0.5 ? 6 : -6)); neo += `<path d="M${f1(bx)} ${f1(by)}L${f1(ex)} ${f1(ey)}"/>`; }
        }
      }
      if (s.grade === 0) {
        const [x, y] = P(170, c);
        spark += `<path transform="translate(${f1(x)} ${f1(y)})" d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z"/>`;
      }
      if (!opts.mini) {
        const [lx, ly] = P(152, c);
        labels += `<text x="${f1(lx)}" y="${f1(ly + 4)}" text-anchor="middle">${SHORT[t]}</text>`;
      }
      const lbl = `${L.TOPICS[t]}: ${s.health}% healthy, grade ${s.grade} ${GRADE[s.grade][0]}`;
      if (!opts.mini) hits += `<path class="eye-hit${sel === t ? ' on' : ''}" d="${wedge(41, 190, a0, a1)}" data-act="eye-sel" data-v="${t}" data-tip="${L.esc(`${L.TOPICS[t]}|${s.health}|${s.grade}`)}" role="button" tabindex="0" aria-label="${L.esc(lbl)}" aria-pressed="${sel === t}"></path>`;
      if (glow === t || (opts.mini && sel === t)) ring += `<path class="${glow === t ? 'eye-glow' : 'eye-ring'}" d="${wedge(41, 190, a0, a1)}"/>`;
    });
    let striae = '';
    const ir = rng('iris');
    for (let k = 0; k < 90; k++) {
      const a = k * 4 + ir() * 3;
      const [x1, y1] = P(44 + ir() * 8, a), [x2, y2] = P(80 + ir() * 28, a + (ir() - 0.5) * 6);
      striae += `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}"/>`;
    }
    return `<svg class="eye-svg${opts.mini ? ' mini' : ' big'}" viewBox="-200 -200 400 400" role="group" aria-label="Your eye: each clock hour is one topic">
      <defs>
        <radialGradient id="scl-${id}" r="0.5"><stop offset="0.55" stop-color="#fdfcfb"/><stop offset="0.85" stop-color="#f7ebe7"/><stop offset="1" stop-color="#ecc9c1"/></radialGradient>
        <radialGradient id="iris-${id}" r="0.5"><stop offset="0.36" stop-color="#8a6a33"/><stop offset="0.5" stop-color="#4f8a8c"/><stop offset="0.85" stop-color="#2d6178"/><stop offset="1" stop-color="#1b3a4d"/></radialGradient>
        <linearGradient id="lid-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a48f"/><stop offset="1" stop-color="#b97e69"/></linearGradient>
        <clipPath id="clip-${id}"><circle r="192"/></clipPath>
      </defs>
      <g clip-path="url(#clip-${id})">
        <circle r="192" fill="url(#scl-${id})"/>
        <g class="eye-wash" fill="#e0483c">${redWash}</g>
        <g class="eye-vessels" fill="none" stroke="#c8352b" stroke-linecap="round">${vessels}</g>
        <g class="eye-gaze">
          <circle r="111" fill="url(#iris-${id})"/>
          <g class="eye-iris-spin"><g stroke="#f4e6c8" stroke-width="0.8" opacity="0.22">${striae}</g></g>
          <circle r="111" fill="none" stroke="#14232e" stroke-width="3.5" opacity="0.75"/>
          <circle class="eye-pupil" r="40" fill="#0a0c12" data-act="eye-boop"/>
          <circle r="40" fill="#f4f6f8" opacity="${(avgHaze * 0.45).toFixed(2)}" pointer-events="none"/>
          <g class="eye-haze" fill="#f4f6f8" pointer-events="none">${haze}</g>
          <g class="eye-neo" fill="none" stroke="#d63a2f" stroke-width="1.2" stroke-linecap="round" pointer-events="none">${neo}</g>
          <g class="eye-stain" fill="#b9f53c" pointer-events="none">${stain}</g>
          <ellipse cx="-34" cy="-44" rx="13" ry="8" fill="#fff" opacity="0.85" transform="rotate(-25 -34 -44)" pointer-events="none"/>
          <circle cx="26" cy="30" r="3" fill="#fff" opacity="0.5" pointer-events="none"/>
        </g>
        <g class="eye-spark" fill="#e7b416">${spark}</g>
        <g class="eye-labels">${labels}</g>
        ${ring}
        <g class="eye-hits">${hits}</g>
        <rect class="lid up" x="-200" y="-400" width="400" height="200" fill="url(#lid-${id})"/>
        <rect class="lid down" x="-200" y="200" width="400" height="200" fill="url(#lid-${id})"/>
      </g>
      <circle r="192" fill="none" stroke="#e2bfb7" stroke-width="2"/>
    </svg>`;
  }

  // Gaze: the eye looks at your pointer, or glances about by itself when you're not moving it.
  const gaze = { x: 0, y: 0, tx: 0, ty: 0, last: 0, run: false };
  document.addEventListener('pointermove', (ev) => {
    const svg = document.querySelector('.eye-svg.big');
    if (!svg || ev.pointerType === 'touch') return;
    const r = svg.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = ev.clientX - cx, dy = ev.clientY - cy, d = Math.hypot(dx, dy) || 1, m = Math.min(14, d / 12);
    gaze.tx = (dx / d) * m; gaze.ty = (dy / d) * m; gaze.last = performance.now();
  });
  function gazeLoop() {
    if (gaze.run || calm()) return;
    gaze.run = true;
    let nextGlance = 0;
    (function f(t) {
      const gs = document.querySelectorAll('.eye-svg .eye-gaze');
      if (!gs.length) { gaze.run = false; return; }
      if (t - gaze.last > 2500 && t > nextGlance) { // idle: small saccades
        const a = Math.random() * 6.28, m = Math.random() * 10;
        gaze.tx = Math.cos(a) * m; gaze.ty = Math.sin(a) * m; nextGlance = t + 1500 + Math.random() * 2500;
      }
      gaze.x += (gaze.tx - gaze.x) * 0.12; gaze.y += (gaze.ty - gaze.y) * 0.12;
      gs.forEach((g) => g.setAttribute('transform', `translate(${gaze.x.toFixed(2)} ${gaze.y.toFixed(2)})`));
      requestAnimationFrame(f);
    })(performance.now());
  }
  function blink(svg) {
    svg = svg || document.querySelector('.eye-svg.big');
    if (!svg || calm()) return;
    svg.classList.remove('blinking'); void svg.getBBox(); svg.classList.add('blinking');
    setTimeout(() => svg.classList.remove('blinking'), 360);
  }
  let blinkTimer = null;
  function blinkLoop() {
    clearTimeout(blinkTimer);
    blinkTimer = setTimeout(() => { if (document.querySelector('.eye-svg')) { document.querySelectorAll('.eye-svg').forEach((s) => blink(s)); blinkLoop(); } }, 2800 + Math.random() * 4200);
  }

  // Tooltip for sectors.
  let tip = null;
  function showTip(el, x, y) {
    if (!tip) { tip = document.createElement('div'); tip.className = 'eye-tip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip); }
    const [name, h, g] = el.dataset.tip.split('|');
    tip.innerHTML = `<b>${L.esc(name)}</b><span><i class="g${g}"></i>${h}% · grade ${g} ${GRADE[g][0]}</span><small>Click to inspect</small>`;
    tip.style.left = `${x}px`; tip.style.top = `${y}px`; tip.classList.add('on');
  }
  document.addEventListener('pointerover', (ev) => {
    const h = ev.target.closest && ev.target.closest('.eye-hit');
    const svg = document.querySelector('.eye-svg.big');
    if (svg) svg.classList.toggle('lit', !!h);
    if (h && ev.pointerType !== 'touch') showTip(h, ev.clientX, ev.clientY);
    else if (tip) tip.classList.remove('on');
  });
  document.addEventListener('pointermove', (ev) => { if (tip && tip.classList.contains('on')) { tip.style.left = `${ev.clientX}px`; tip.style.top = `${ev.clientY}px`; } });

  // ------------------------------------------------------------------ main view
  function playerCard(E, opts = {}) {
    const lv = levelOf(E.xp), st = streak(E);
    const pct = `${((lv.into / lv.need) * 100).toFixed(1)}%`;
    return `<div class="player">
      <div class="lvl-badge" aria-label="Level ${lv.lv}"><span>LV</span><b>${lv.lv}</b></div>
      <div class="player-main">
        <div class="row" style="gap:.5rem;justify-content:space-between"><b class="rank">${lv.rank}</b><span class="mono muted xp-num">${lv.into} / ${lv.need} XP</span></div>
        <div class="xpbar"><i style="width:${opts.from || pct}" data-fill="${pct}"></i></div>
        <div class="row player-stats">
          <span title="Days in a row with a treatment round" class="${st ? 'hot' : ''}">🔥 <b>${st}</b> day streak</span>
          <span title="Stars from treatment rounds">⭐ <b>${E.stars}</b></span>
          <span title="Badges unlocked">🏅 <b>${Object.keys(E.ach).length}</b>/${BADGES.length}</span>
          <span title="Best combo">⚡ best combo <b>${E.best}</b></span>
        </div>
      </div>
    </div>`;
  }

  function render() {
    L = window.CLLAB;
    if (ui.round) { renderRound(); return; }
    const E = eye(), S = allStats(), h = overall(S), g = gradeOf(h);
    const prevH = E.lastSeen ?? h;
    E.hist[L.today()] = h; E.lastSeen = h;
    checkGlobalBadges(S);
    L.persist();
    if (!ui.sel) ui.sel = weakest(S, 1)[0];
    const dl = L.daysLeft();
    const todays = weakest(S, 3), done = E.done[L.today()] || [];
    const nDone = todays.filter((t) => done.includes(t)).length;
    const view = document.getElementById('view');
    const clear = ORDER.filter((t) => S[t].grade === 0).length;
    const blindN = ORDER.filter((t) => { const f = E.feel[t], lv = scoreLevel(S[t]); return f && lv !== null && f - lv >= 1.25; }).length;
    const tabs = [['eye', '👁️ Eye'], ['mirror', `🪞 Mirror${blindN ? ` <span class="tab-n bad">${blindN}</span>` : ''}`], ['badges', `🏅 Badges <span class="tab-n">${Object.keys(E.ach).length}/${BADGES.length}</span>`], ['progress', '📈 Progress']];
    let body = '';
    if (ui.tab === 'mirror') body = mirrorHTML(S);
    else if (ui.tab === 'badges') body = badgesHTML(E);
    else if (ui.tab === 'progress') body = trendHTML(E) + gradesHTML(S);
    else {
      body = `<section class="eye-rxstrip" aria-labelledby="rx-h">
          <div class="rx-label"><h2 id="rx-h">Today's prescription</h2><span class="pill ${nDone === 3 ? 'good' : 'accent'}">${nDone}/3 drops</span></div>
          <div class="rx-drops">${todays.map((t, i) => {
            const ok = done.includes(t);
            return `<button class="rx-drop${ok ? ' done' : ''}" style="--h:${L.TOPIC_HUE[t] ?? 225};--i:${i}" data-act="eye-treat" data-v="${t}">
              <span class="drop" aria-hidden="true">${ok ? '✓' : '💧'}</span><span class="rx-name"><b>${L.esc(L.TOPICS[t])}</b><small>${S[t].health}% · ${GRADE[S[t].grade][0]}</small></span><span class="rx-go">${ok ? 'Again' : 'Treat ▸'}</span></button>`;
          }).join('')}</div>
        </section>
        <div class="eye-main">
          <figure class="card eye-fig">
            <div class="eye-stage">${eyeSVG(S, { sel: ui.sel, glow: ui.healed })}</div>
            <figcaption class="eye-legend">
              <span><i class="lg haze"></i>Not tried</span>
              <span><i class="lg red"></i>Wrong / partly</span>
              <span><i class="lg stain"></i>1 dot = 1 wrong</span>
              <span><i class="lg neo"></i>Left 2+ days</span>
              <span><i class="lg spark"></i>Clear</span>
              <span><i class="lg sel"></i>Selected</span>
              ${ui.healed ? '<span><i class="lg healed"></i>Just treated</span>' : ''}
            </figcaption>
          </figure>
          <div id="eye-sector-slot">${sectorHTML(S[ui.sel])}</div>
        </div>`;
    }
    view.innerHTML = `<div class="eye-page stack">
      <section class="eye-top card">
        <h1 class="vh">Clear Eye</h1>
        ${playerCard(E)}
        <div class="eye-kpis">
          <div class="kpi"><span class="label">Ocular health</span><b><span data-count="${h}" data-from="${prevH}" data-suffix="%">${h}%</span></b><div class="hbar"><i style="width:${prevH}%" data-fill="${h}%" class="g${g}"></i></div></div>
          ${dl !== null ? `<div class="kpi"><span class="label">Exam in</span><b>${dl > 0 ? `${dl}d` : dl === 0 ? 'Today!' : 'Done'}</b><span class="muted">${dl > 0 ? `${Math.max(1, Math.ceil((12 - clear) / Math.max(1, dl)))}/day to clear` : ''}</span></div>` : ''}
          <div class="kpi"><span class="label">Clear</span><b><span data-count="${clear}">0</span>/12</b><span class="muted">sectors</span></div>
        </div>
      </section>
      <nav class="eye-tabs" role="tablist" aria-label="Clear Eye views">
        ${tabs.map(([id, label]) => `<button role="tab" aria-selected="${ui.tab === id}" data-act="eye-tab" data-v="${id}">${label}</button>`).join('')}
        <button class="chip mute" data-act="eye-mute" aria-pressed="${!E.mute}" aria-label="Sound">${E.mute ? '🔇' : '🔊'}</button>
      </nav>
      <div class="eye-body">${body}</div>
    </div>`;
    countUp(view);
    gazeLoop(); blinkLoop();
    if (ui.healed) { const sl = document.querySelector('.eye-stage'); setTimeout(() => sparks(sl, '#c3d600', 18), 300); }
    ui.healed = null;
  }

  function sectorHTML(s) {
    const t = s.t, E = eye();
    const findings = [];
    if (s.haze > 0) findings.push(`<li><i class="lg haze"></i><span><b>Haze ${Math.round(s.haze * 100)}%</b>: ${s.n['']} of ${s.total} questions not tried yet.</span></li>`);
    if (s.n.wrong + s.n.part) findings.push(`<li><i class="lg stain"></i><span><b>${s.n.wrong} wrong, ${s.n.part} partly right</b> right now${s.tried ? ` (${Math.round(s.red * 100)}% of what you've tried)` : ''}.</span></li>`);
    if (s.neo) findings.push(`<li><i class="lg neo"></i><span><b>New vessels</b>: untouched for ${s.stale} days with mistakes still in it.</span></li>`);
    if (s.cards) findings.push(`<li><i class="lg cardsq"></i><span><b>${s.learned} of ${s.cards}</b> flashcards in "${L.esc((typeof CARD_DECKS !== 'undefined' && CARD_DECKS[DECK[t]]?.name) || DECK[t])}" have graduated.</span></li>`);
    if (!findings.length) findings.push('<li><i class="lg spark"></i><span>No signs. Everything tried is right.</span></li>');
    const toNext = s.grade > 0 ? [85, 65, 45, 25][s.grade - 1] - s.health : 0;
    return `<section class="card eye-sector stack" aria-labelledby="sec-h" style="--h:${L.TOPIC_HUE[t] ?? 225}">
      <div class="row" style="justify-content:space-between;align-items:flex-start">
        <div><p class="label">${ORDER.indexOf(t) === 0 ? 12 : ORDER.indexOf(t)} o'clock sector</p><h2 id="sec-h">${L.esc(L.TOPICS[t])}</h2></div>
        <div class="ring" style="--p:${s.health}" role="img" aria-label="${s.health}% healthy"><b>${s.health}%</b></div>
      </div>
      <div class="row" style="gap:.5rem">${gradePill(s.grade)}${toNext > 0 ? `<span class="muted" style="font-size:.85rem">+${toNext}% to reach grade ${s.grade - 1}</span>` : ''}</div>
      ${L.resBar(s.n, s.total)}
      <div class="rcs">${L.resCounts(s.n)}</div>
      <ul class="eye-find" aria-label="Slit-lamp findings">${findings.join('')}</ul>
      <div><p class="label">How sure do you feel?</p>${feelRow(t, E.feel[t])}</div>
      <div class="row">
        <button class="btn primary big-ish" data-act="eye-treat" data-v="${t}">💧 Treat: ${ROUND} questions</button>
        ${DECK[t] ? `<a class="btn" href="#cards">Cards</a>` : ''}
        <a class="btn" href="#notes">Notes</a>
      </div>
    </section>`;
  }

  const feelRow = (t, v) => `<div class="feel" role="group" aria-label="How sure you feel about ${L.esc(L.TOPICS[t])}">${FEEL.map((f, i) => `<button type="button" data-act="eye-feel" data-v="${t}:${i + 1}" aria-pressed="${v === i + 1}" title="${f}"><b>${i + 1}</b><small>${f}</small></button>`).join('')}</div>`;

  function badgesHTML(E) {
    const n = Object.keys(E.ach).length;
    return `<section class="card stack" aria-labelledby="bd-h">
      <div class="row" style="justify-content:space-between"><h2 id="bd-h">Badges</h2><span class="pill accent">${n} / ${BADGES.length}</span></div>
      <div class="badges">${BADGES.map(([id, ic, name, how]) => `<div class="badge-tile${E.ach[id] ? ' got' : ''}" title="${L.esc(how)}">
        <span class="ic" aria-hidden="true">${E.ach[id] ? ic : '🔒'}</span><b>${L.esc(name)}</b><small>${L.esc(how)}</small></div>`).join('')}</div>
    </section>`;
  }

  // ------------------------------------------------------------------ mirror (confidence vs reality)
  const scoreLevel = (s) => (s.tried >= 3 ? 1 + 4 * s.acc : null);
  function mirrorHTML(S) {
    const E = eye();
    const rows = ORDER.map((t) => {
      const s = S[t], feel = E.feel[t], lvl = scoreLevel(s);
      let verdict = '<span class="pill">Rate it</span>', kind = 'none', gap = 0;
      if (feel && lvl === null) verdict = '<span class="pill">Answer 3+</span>';
      else if (feel) {
        gap = feel - lvl;
        if (gap >= 1.25) { kind = 'blind'; verdict = '<span class="pill bad">Blind spot</span>'; }
        else if (gap <= -1.25) { kind = 'hidden'; verdict = '<span class="pill good">Hidden strength</span>'; }
        else { kind = 'fair'; verdict = '<span class="pill accent">Well judged</span>'; }
      }
      return { t, s, feel, lvl, verdict, kind, gap };
    });
    const pos = (v) => `${(((v - 1) / 4) * 100).toFixed(1)}%`;
    const blind = rows.filter((r) => r.kind === 'blind').sort((a, b) => b.gap - a.gap);
    const hidden = rows.filter((r) => r.kind === 'hidden');
    const rated = rows.filter((r) => r.feel).length;
    const cal = E.cal;
    const calRow = (c) => {
      const xs = cal.filter((x) => x.c === c);
      if (!xs.length) return `<div class="cal-row"><b>${SURE[c]}</b><div class="cal-bar"></div><span class="muted">no answers yet</span></div>`;
      const pct = Math.round((100 * xs.reduce((a, x) => a + x.p / L.PTS, 0)) / xs.length);
      return `<div class="cal-row"><b>${SURE[c]}</b><div class="cal-bar" role="img" aria-label="${pct}% right"><i style="width:0" data-fill="${pct}%"></i></div><span class="mono">${pct}% right · ${xs.length}</span></div>`;
    };
    const sureWrong = [];
    const seen = new Set();
    for (const x of cal.slice().reverse()) {
      if (x.c === 'sure' && x.p < L.PTS && !seen.has(x.k) && L.resultOf(x.k) !== 'right') { seen.add(x.k); sureWrong.push(x); }
      if (sureWrong.length >= 8) break;
    }
    const qText = (k) => { for (const t of ORDER) { const it = items(t).find((x) => x.key === k); if (it) return it.st.q; } return k; };
    return `<section class="card stack eye-mirror" aria-labelledby="mir-h">
      <div><h2 id="mir-h">🪞 The mirror: how sure you feel vs how you score</h2>
        <p class="muted" style="margin:.3rem 0 0">Rate each topic before looking at your score. A <b>blind spot</b> is where you feel safer than you are, so you won't revise it. ${rated < 12 ? `<b>${12 - rated} left to rate.</b>` : ''}</p></div>
      <div class="mir-scale" aria-hidden="true"><span></span><div>${FEEL.map((f, i) => `<span style="left:${pos(i + 1)}">${f}</span>`).join('')}</div><span></span><span></span></div>
      <div class="mir-list">${rows.map((r, i) => `<div class="mir-row ${r.kind}" style="--i:${i}">
        <button type="button" class="mir-name" data-act="eye-sel" data-v="${r.t}">${L.esc(L.TOPICS[r.t])}</button>
        <div class="mir-track" role="img" aria-label="${r.feel ? `You feel ${FEEL[r.feel - 1]}` : 'Not rated'}${r.lvl !== null ? `, you score ${r.lvl.toFixed(1)} of 5` : ''}">
          ${r.feel && r.lvl !== null ? `<i class="gap" style="left:${pos(Math.min(r.feel, r.lvl))};width:${(Math.abs(r.feel - r.lvl) / 4 * 100).toFixed(1)}%"></i>` : ''}
          ${r.lvl !== null && r.feel ? `<i class="dot score" style="left:${pos(r.lvl)}"></i>` : ''}
          ${r.feel ? `<i class="dot feel" style="left:${pos(r.feel)}"></i>` : ''}
        </div>
        <div class="mir-v">${r.verdict}</div>
        <details class="mir-rate"><summary>${r.feel ? 'Re-rate' : 'Rate'}</summary>${feelRow(r.t, r.feel)}</details>
      </div>`).join('')}</div>
      <div class="mir-key"><span><i class="dot feel"></i>How sure you feel</span><span><i class="dot score"></i>Your score (needs 3+ answers)</span></div>
      ${rated ? `<div class="mir-sum">
        ${blind.length ? `<div class="callout bad"><b>Blind spots (${blind.length})</b><p>${blind.map((r) => L.esc(L.TOPICS[r.t])).join(', ')}. You feel more ready than your answers show. Treat these first, and say the model answers out loud.</p></div>` : ''}
        ${hidden.length ? `<div class="callout good"><b>Hidden strengths (${hidden.length})</b><p>${hidden.map((r) => L.esc(L.TOPICS[r.t])).join(', ')}. You score better than you feel, so trust yourself more here in the exam.</p></div>` : ''}
        ${!blind.length && !hidden.length ? '<div class="callout"><b>Well calibrated so far.</b><p>Your feelings match your scores on every topic you\'ve rated.</p></div>' : ''}
      </div>` : ''}
      <div><p class="label">When you say you're…</p>
        <div class="cal">${['sure', 'unsure', 'guess'].map(calRow).join('')}</div>
        <p class="muted" style="font-size:.85rem;margin:.4rem 0 0">From the button you lock each answer in with during a round. Well calibrated: sure ≈ 90%+, unsure ≈ 50–70%, guessing low.</p></div>
      ${sureWrong.length ? `<div><p class="label">Sure, but wrong: still not fixed</p><ul class="sure-wrong">${sureWrong.map((x) => `<li>${L.starBtn(x.k)}<span>${L.esc(qText(x.k))}</span>${L.topicPill(x.t)}</li>`).join('')}</ul></div>` : ''}
    </section>`;
  }

  // ------------------------------------------------------------------ trend and grades
  function trendHTML(E) {
    const days = Object.keys(E.hist).sort().slice(-21);
    const vals = days.map((d) => E.hist[d]);
    let chart;
    if (days.length < 2) chart = '<p class="muted" style="margin:0">Come back tomorrow: each day you open this tab, your ocular health is logged here so you can watch the eye clear.</p>';
    else {
      const W = 600, H = 150, px = (i) => 30 + (i * (W - 50)) / (days.length - 1), py = (v) => H - 20 - (v / 100) * (H - 35);
      const pts = vals.map((v, i) => `${f1(px(i))},${f1(py(v))}`).join(' ');
      chart = `<svg class="trend" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ocular health by day: ${vals[0]}% on ${days[0]} to ${vals[vals.length - 1]}% today">
        <defs><linearGradient id="tr-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
        ${[0, 50, 85, 100].map((v) => `<line x1="30" x2="${W - 20}" y1="${py(v)}" y2="${py(v)}" class="gl${v === 85 ? ' goal' : ''}"/><text x="24" y="${py(v) + 4}" text-anchor="end">${v}</text>`).join('')}
        <text x="${W - 22}" y="${py(85) - 5}" text-anchor="end" class="goal-t">Clear (85%)</text>
        <polygon points="${f1(px(0))},${py(0)} ${pts} ${f1(px(vals.length - 1))},${py(0)}" fill="url(#tr-fill)"/>
        <polyline points="${pts}" class="ln" pathLength="1"/>
        ${vals.map((v, i) => `<circle cx="${f1(px(i))}" cy="${f1(py(v))}" r="${i === vals.length - 1 ? 5.5 : 3}" class="pt${i === vals.length - 1 ? ' now' : ''}"><title>${days[i]}: ${v}%</title></circle>`).join('')}
        <text x="30" y="${H - 3}">${days[0].slice(5)}</text><text x="${W - 20}" y="${H - 3}" text-anchor="end">Today</text>
      </svg>`;
    }
    const first = vals[0], lastV = vals[vals.length - 1];
    return `<section class="card stack" aria-labelledby="tr-h">
      <div class="row" style="justify-content:space-between"><h2 id="tr-h">📈 Healing over time</h2>${days.length >= 2 ? `<span class="pill ${lastV >= first ? 'good' : 'bad'}">${lastV >= first ? '+' : ''}${lastV - first} points since ${days[0].slice(5)}</span>` : ''}</div>
      ${chart}
    </section>`;
  }

  function gradesHTML(S) {
    const rows = ORDER.slice().sort((a, b) => S[a].health - S[b].health);
    return `<section class="card stack" aria-labelledby="gr-h">
      <h2 id="gr-h">Grading chart, worst first</h2>
      <div class="prog-list">${rows.map((t) => { const s = S[t]; return `<div class="prog-row">
        <div><button type="button" class="linkish" data-act="eye-sel" data-v="${t}"><b>${L.esc(L.TOPICS[t])}</b></button><div class="rcs">${gradePill(s.grade)} <span class="muted">${s.health}%</span></div></div>
        ${L.resBar(s.n, s.total)}
        <div><button class="chip" data-act="eye-treat" data-v="${t}">Treat</button></div></div>`; }).join('')}</div>
      <p class="muted" style="font-size:.85rem;margin:0">Health = share of the topic's questions you have right (partly right counts half). Where a flashcard deck matches, graduated cards can lift it (up to 20% of the score) but never lower it. Grades: 0 Normal 85%+, 1 Trace 65%+, 2 Mild 45%+, 3 Moderate 25%+, 4 Severe below.</p>
    </section>`;
  }

  // ------------------------------------------------------------------ treatment round
  const TIER = { wrong: 0, part: 1, '': 2, right: 3 };
  function startRound(t) {
    const its = items(t).slice();
    // Weakest first: wrong, partly right, not tried, then right answered longest ago.
    const pick = L.shuffled(its).sort((a, b) => {
      const ra = L.resultOf(a.key), rb = L.resultOf(b.key);
      return TIER[ra] - TIER[rb] || (ra === 'right' ? L.when(a.key) - L.when(b.key) : 0);
    }).slice(0, ROUND);
    const E = eye();
    ui.round = { t, items: pick, i: 0, phase: 'q', results: [], before: stats(t), beforeAll: overall(allStats()), xp: 0, combo: 0, best: 0, xpBefore: E.xp, newBadges: [] };
    prep();
    SFX.tick();
    render();
    window.scrollTo(0, 0);
  }
  function prep() {
    const R = ui.round, st = R.items[R.i].st;
    R.picked = new Set(); R.last = null; R.revealed = null;
    R.perm = st.type === 'mcq' || st.type === 'multi' ? L.shuffled(L.range(st.options.length))
      : st.type === 'match' ? st.rows.map((r) => L.shuffled(L.range(r.options.length))) : null;
  }

  function confButtons(act, disabled) {
    return `<div class="conf"><p class="label">How sure are you? Lock it in</p><div class="conf-btns">
      ${Object.entries(SURE).map(([k, v], i) => `<button class="btn conf-${k}" data-act="${act}" data-v="${k}" ${disabled ? 'disabled' : ''}><span>${['😎', '🤔', '🎲'][i]}</span>${v}<kbd>${v[0]}</kbd></button>`).join('')}</div></div>`;
  }

  function roundHead() {
    const R = ui.round, S = allStats();
    return `<div class="round-head card">
      <div class="round-mini" id="round-mini">${eyeSVG(S, { mini: true, sel: R.t })}</div>
      <div class="round-info">
        <h2><span class="label">Treating</span> ${L.esc(L.TOPICS[R.t])} <span class="muted q-of">${Math.min(R.i + 1, R.items.length)}/${R.items.length}</span></h2>
        <div class="drops" aria-label="Question ${R.i + 1} of ${R.items.length}">${R.items.map((_, i) => {
          const r = R.results[i];
          const cls = r ? (r.points >= L.PTS ? 'good' : r.points ? 'part' : 'bad') : i === R.i ? 'now' : '';
          return `<i class="${cls}"></i>`;
        }).join('')}</div>
        <div class="row" style="gap:.5rem">
          <span class="pill accent">+<b id="round-xp">${R.xp}</b> XP</span>
          ${R.combo >= 2 ? `<span class="pill combo" id="combo">🔥 ${R.combo} in a row · ×${mult(R.combo).toFixed(2).replace(/\.?0+$/, '')}</span>` : ''}
          <span class="muted keys">Keys: 1–9 pick · S/U/G lock in · Enter next</span>
        </div>
      </div>
      <button class="chip end" data-act="eye-quit">End round</button>
    </div>`;
  }
  const mult = (combo) => 1 + Math.min(Math.max(combo - 1, 0), 4) * 0.25;

  function renderRound(fx) {
    const R = ui.round, view = document.getElementById('view');
    if (R.phase === 'end') { view.innerHTML = endHTML(); afterEnd(); return; }
    const it = R.items[R.i], st = it.st;
    const ctx = it.c ? `<details class="eye-ctx" open><summary>Case: ${L.esc(it.c.title)}</summary><div class="eye-ctx-body"><p>${L.esc(it.c.patient)}</p><div><p class="label">Spectacle Rx</p>${L.padHTML(it.c.spec)}</div>${L.findingsHTML(it.c)}${L.priorRxHTML(it.c, st)}</div></details>` : `<p class="muted" style="margin:0;font-size:.85rem">${L.esc(it.src || '')}</p>`;
    let body = '';
    if (R.phase === 'q') {
      if (st.type === 'mcq' || st.type === 'multi') {
        const multi = st.type === 'multi';
        body = `<div class="opts">${R.perm.map((oi, n) => `<button class="opt ${multi ? 'box' : ''}" data-act="eye-pick" data-v="${oi}" aria-pressed="${R.picked.has(oi)}" style="--i:${n}"><span class="dot" aria-hidden="true"></span><span>${L.esc(st.options[oi])}</span><kbd>${n + 1}</kbd></button>`).join('')}</div>
          ${multi ? '<p class="muted" style="font-size:.9rem;margin:0">Select all that apply.</p>' : ''}${confButtons('eye-submit', !R.picked.size)}`;
      } else if (st.type === 'rx') {
        body = `${L.rxInputHTML(it.c, st)}${confButtons('eye-submit', false)}`;
      } else if (st.type === 'match') {
        body = `<div>${st.rows.map((r, i) => `<div class="matchrow"><label for="m-${i}"><b>${L.esc(r.label)}</b></label>
          <select id="m-${i}"><option value="">Choose…</option>${R.perm[i].map((oi) => `<option value="${oi}">${L.esc(r.options[oi])}</option>`).join('')}</select></div>`).join('')}</div>${confButtons('eye-submit', false)}`;
      } else {
        body = R.revealed
          ? `<div class="model reveal-in"><p class="label">Model answer</p>${st.model}</div>
            <p class="label" style="margin-top:.8rem">You said <b>${SURE[R.revealed].toLowerCase()}</b>. How did you actually do?</p>
            <div class="conf-btns"><button class="btn conf-sure" data-act="eye-self" data-v="10"><span>💯</span>Nailed it<kbd>1</kbd></button><button class="btn conf-unsure" data-act="eye-self" data-v="5"><span>🙂</span>Partly<kbd>2</kbd></button><button class="btn conf-guess" data-act="eye-self" data-v="0"><span>😬</span>Missed it<kbd>3</kbd></button></div>`
          : `<p class="muted">Say your answer out loud as you would to the examiner, then reveal the model answer.</p>${confButtons('eye-reveal', false)}`;
      }
    } else body = feedbackHTML(it, st);
    view.innerHTML = `<div class="eye-page stack round-page">${roundHead()}
      <section class="card qcard stack ${R.phase === 'fb' ? `fb ${R.last.outcome}` : 'q-in'}">${ctx}<div class="qhead"><h2>${L.esc(st.q)}</h2>${L.starBtn(it.key)}</div>${body}</section></div>`;
    gazeLoop();
    if (fx) fx();
  }

  function feedbackHTML(it, st) {
    const R = ui.round, Lr = R.last;
    const head = { good: ['✓', ['Correct!', 'Spot on!', 'Nailed it!', 'Textbook!', 'Examiner nods.'][Math.floor(Math.random() * 5)]], part: ['½', 'Partly right'], bad: ['✕', 'Not quite'] }[Lr.outcome];
    let note = '';
    if (Lr.conf === 'sure' && Lr.points < L.PTS) note = '<div class="callout bad"><b>⚠️ Blind spot.</b><p>You were sure, and it wasn\'t right. These are the answers that cost marks in an oral, because you\'d say them confidently. Star it (☆ above) to come back to it.</p></div>';
    else if (Lr.conf === 'guess' && Lr.points === L.PTS) note = '<div class="callout good"><b>🎲 You knew more than you thought.</b><p>A guess that was right. Read the model answer so next time it\'s knowledge, not luck.</p></div>';
    else if (Lr.healed) note = '<div class="callout good"><b>🩹 Healed!</b><p>You got this one wrong before. Not any more.</p></div>';
    else if (Lr.conf === 'sure' && Lr.points === L.PTS) note = '<div class="callout good"><b>😎 Sure and right.</b><p>Calibrated. +3 XP bonus.</p></div>';
    let detail = '';
    // Show the options that matter (the right ones and what you picked); fold the rest away.
    const split = (keep, html) => {
      const main = R.perm.filter(keep), rest = R.perm.filter((oi) => !keep(oi));
      return `<div class="opts">${main.map(html).join('')}</div>${rest.length ? `<details class="more-opts"><summary>Show the other ${rest.length} option${rest.length === 1 ? '' : 's'} and why they're wrong</summary><div class="opts">${rest.map(html).join('')}</div></details>` : ''}`;
    };
    const why = (oi) => (st.why && st.why[oi] ? `<span class="why">${L.esc(st.why[oi])}</span>` : '');
    if (st.type === 'mcq') {
      detail = split((oi) => oi === st.answer || oi === Lr.pick, (oi) => `<div class="opt ${oi === st.answer ? 'right' : oi === Lr.pick ? 'wrong' : ''}"><span class="dot" aria-hidden="true"></span><span>${L.esc(st.options[oi])}${oi === Lr.pick && oi !== st.answer ? ' <span class="pill bad">your pick</span>' : ''}${why(oi)}</span></div>`);
    } else if (st.type === 'multi') {
      const want = new Set(st.answers), got = new Set(Lr.picked || []);
      detail = split((oi) => want.has(oi) || got.has(oi), (oi) => `<div class="opt box ${want.has(oi) ? 'right' : got.has(oi) ? 'wrong' : ''}"><span class="dot" aria-hidden="true"></span><span>${L.esc(st.options[oi])}${want.has(oi) && !got.has(oi) ? ' <span class="pill bad">missed</span>' : !want.has(oi) && got.has(oi) ? ' <span class="pill bad">shouldn\'t pick</span>' : ''}${why(oi)}</span></div>`);
    } else if (st.type === 'rx') detail = L.rxDetailHTML(it.c, st, Lr.rows);
    else if (st.type === 'match') {
      detail = `<div class="tablewrap"><table class="t"><tr><th>Item</th><th>Correct match</th><th></th></tr>${st.rows.map((r, i) => `<tr><td><b>${L.esc(r.label)}</b></td><td>${L.esc(r.options[r.answer])}</td><td class="${Lr.res[i] ? 'ok' : 'no'}">${Lr.res[i] ? '✓' : '✕'}</td></tr>`).join('')}</table></div>`;
    }
    const last = R.i + 1 >= R.items.length;
    return `<div class="verdict ${Lr.outcome}"><span class="mark" aria-hidden="true">${head[0]}</span><div><h3 style="margin:0">${head[1]}</h3><span class="muted">You said: ${SURE[Lr.conf]} · <b>+${Lr.gain} XP</b></span></div></div>
      ${note}${detail}
      ${st.type !== 'open' ? `<details class="model model-fold"${Lr.outcome === 'good' ? '' : ' open'}><summary class="label">Model answer</summary>${st.model}</details>` : ''}
      <div class="next-bar"><button class="btn primary big" data-act="eye-next" id="eye-next">${last ? '🏁 See the result' : 'Next drop ▸'}</button></div>`;
  }

  function record(points, conf, extra) {
    const R = ui.round, it = R.items[R.i], E = eye();
    const prev = L.resultOf(it.key);
    const wasSureWrong = E.cal.some((x) => x.k === it.key && x.c === 'sure' && x.p < L.PTS);
    L.setResult(it.key, points);
    E.cal.push({ k: it.key, t: R.t, c: conf, p: points, at: Date.now() });
    if (E.cal.length > CAL_MAX) E.cal.splice(0, E.cal.length - CAL_MAX);
    const right = points >= L.PTS;
    R.combo = right ? R.combo + 1 : 0;
    R.best = Math.max(R.best, R.combo);
    const healed = right && (prev === 'wrong' || prev === 'part');
    let gain = right ? 10 : points ? 5 : 2;
    if (right) gain = Math.round(gain * mult(R.combo));
    if (right && conf === 'sure') gain += 3;
    if (healed) gain += 8;
    R.xp += gain; E.xp += gain;
    if (R.combo >= 5) award('combo5') && R.newBadges.push('combo5');
    if (right && wasSureWrong) award('fixer') && R.newBadges.push('fixer');
    E.best = Math.max(E.best, R.combo);
    L.persist();
    R.results.push({ it, points, conf });
    R.last = Object.assign({ points, conf, gain, healed, outcome: right ? 'good' : points ? 'part' : 'bad' }, extra);
    R.phase = 'fb';
    window.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
    renderRound(() => {
      const mini = document.getElementById('round-mini');
      const card = document.querySelector('.qcard');
      if (right) {
        SFX.right(R.combo); buzz(12);
        sparks(mini, '#b9f53c', 12 + Math.min(R.combo, 6) * 2);
        floatText(mini, `+${gain} XP`);
        if (healed) setTimeout(() => floatText(mini, '🩹 Healed!', 'heal'), 250);
        if (R.combo >= 3) { const c = document.getElementById('combo'); if (c) c.classList.add('bump'); }
        if (mini) mini.classList.add('heal');
      } else if (points) {
        SFX.part(); floatText(mini, `+${gain} XP`, 'part');
        if (mini) mini.classList.add('heal');
      } else {
        SFX.wrong(); buzz([40, 30, 40]);
        if (card) card.classList.add('shake');
        if (mini) mini.classList.add('hurt');
        floatText(mini, `+${gain} XP`, 'bad');
      }
      const nb = document.getElementById('eye-next'); if (nb) nb.focus({ preventScroll: true });
    });
  }

  function submit(conf) {
    const R = ui.round, st = R.items[R.i].st;
    if (st.type === 'mcq') {
      const pick = [...R.picked][0];
      if (pick === undefined) return;
      record(pick === st.answer ? L.PTS : 0, conf, { pick });
    } else if (st.type === 'multi') {
      if (!R.picked.size) return;
      const want = new Set(st.answers);
      const hits = [...R.picked].filter((x) => want.has(x)).length, wrong = R.picked.size - hits;
      const ok = hits === want.size && !wrong, part = !ok && hits >= Math.ceil(want.size / 2) && wrong <= 1;
      record(ok ? L.PTS : part ? L.PTS / 2 : 0, conf, { picked: [...R.picked] });
    } else if (st.type === 'rx') {
      const { pts, rows } = L.rxCheck(st);
      record(pts, conf, { rows });
    } else if (st.type === 'match') {
      const res = st.rows.map((r, i) => { const v = document.getElementById(`m-${i}`).value; return v !== '' && Number(v) === r.answer; });
      const right = res.filter(Boolean).length;
      record(right === st.rows.length ? L.PTS : right >= st.rows.length - 1 ? L.PTS / 2 : 0, conf, { res });
    }
  }

  function endRound() {
    const R = ui.round, E = eye();
    const d = L.today();
    E.done[d] = Array.from(new Set([...(E.done[d] || []), R.t]));
    Object.keys(E.done).forEach((k) => { if (k !== d) delete E.done[k]; });
    if (!E.days.includes(d)) E.days.push(d);
    if (E.days.length > 60) E.days = E.days.slice(-60);
    const score = R.results.reduce((a, r) => a + r.points, 0) / (R.results.length * L.PTS);
    R.stars = R.results.length >= 3 ? (score >= 0.9 ? 3 : score >= 0.7 ? 2 : score >= 0.4 ? 1 : 0) : 0;
    const bonus = 15 + R.stars * 10;
    R.bonus = bonus; R.xp += bonus; E.xp += bonus; E.stars += R.stars;
    const S = allStats(), after = S[R.t];
    R.after = after; R.afterAll = overall(S);
    const nb = (id) => { if (award(id)) R.newBadges.push(id); };
    nb('first');
    if (R.results.length >= 3 && R.results.every((r) => r.points >= L.PTS)) nb('perfect');
    if (after.grade < R.before.grade) nb('gradeup');
    if (after.grade === 0) nb('clear1');
    const sures = R.results.filter((r) => r.conf === 'sure');
    if (sures.length >= 3 && sures.every((r) => r.points >= L.PTS)) nb('calib');
    if ((E.done[d] || []).length >= 3) nb('rx3');
    checkGlobalBadges(S);
    L.persist();
    R.phase = 'end';
    renderRound();
    window.scrollTo(0, 0);
  }

  function endHTML() {
    const R = ui.round, a = R.before, b = R.after, E = eye();
    const dh = b.health - a.health;
    const sureWrong = R.results.filter((r) => r.conf === 'sure' && r.points < L.PTS);
    const mark = (p) => (p >= L.PTS ? ['✓', 'good'] : p ? ['½', 'warn'] : ['✕', 'bad']);
    const next = weakest(allStats(), 4).find((t) => t !== R.t);
    const lb = levelOf(R.xpBefore), la = levelOf(E.xp);
    const fromPct = la.lv > lb.lv ? '0%' : `${((lb.into / lb.need) * 100).toFixed(1)}%`;
    const title = R.stars === 3 ? 'Outstanding treatment!' : R.stars === 2 ? 'Good treatment!' : R.stars === 1 ? 'Some healing' : 'Tough round';
    return `<div class="eye-page stack end-page">
      <section class="card end-top">
        <div class="end-head">
          <p class="label">Round done · ${L.esc(L.TOPICS[R.t])}</p>
          <h1>${title}</h1>
          <div class="stars" aria-label="${R.stars} of 3 stars">${[0, 1, 2].map((i) => `<span class="${i < R.stars ? 'on' : ''}" style="--i:${i}">★</span>`).join('')}</div>
        </div>
        <div class="eye-kpis">
          <div class="kpi"><span class="label">XP earned</span><b>+<span data-count="${R.xp}">0</span></b><span class="muted">incl. +${R.bonus} bonus</span></div>
          <div class="kpi"><span class="label">Sector</span><b><span data-count="${b.health}" data-from="${a.health}" data-suffix="%">${a.health}%</span></b>${gradePill(b.grade)}</div>
          <div class="kpi"><span class="label">Whole eye</span><b><span data-count="${R.afterAll}" data-from="${R.beforeAll}" data-suffix="%">${R.beforeAll}%</span></b><span class="muted">best combo ${R.best}</span></div>
        </div>
        ${playerCard(E, { from: fromPct })}
      </section>
      ${la.lv > lb.lv ? `<div class="levelup">⬆️ Level up! You're now <b>Level ${la.lv}: ${la.rank}</b></div>` : ''}
      <div class="end-main">
        <figure class="card eye-fig end-eye"><div class="eye-stage">${eyeSVG(allStats(), { glow: R.t })}</div>
          <figcaption class="muted">${dh > 0 ? `Healed by <b>${dh} points</b>` : dh < 0 ? `<b>${-dh} points</b> worse: the mistakes now show on the eye` : 'Held steady'}${b.grade < a.grade ? ` · grade ${a.grade} → <b>${b.grade}</b> 🎉` : ''}</figcaption></figure>
        <section class="card stack end-answers">
          ${R.newBadges.length ? `<div class="badges new">${R.newBadges.map((id) => { const x = BADGES.find((y) => y[0] === id); return `<div class="badge-tile got pop"><span class="ic">${x[1]}</span><b>${x[2]}</b></div>`; }).join('')}</div>` : ''}
          <ul class="round-list">${R.results.map((r, i) => { const [m, cls] = mark(r.points); return `<li style="--i:${i}"><span class="pill ${cls}">${m}</span><span>${L.esc(r.it.st.q)}<small class="muted"> · ${SURE[r.conf].toLowerCase()}</small></span>${L.starBtn(r.it.key)}</li>`; }).join('')}</ul>
          ${sureWrong.length ? `<div class="callout bad"><b>${sureWrong.length} blind spot${sureWrong.length === 1 ? '' : 's'}:</b> you were sure and wrong. Star ${sureWrong.length === 1 ? 'it' : 'them'} and reread the model answer${sureWrong.length === 1 ? '' : 's'} tonight.</div>` : '<div class="callout good"><b>No blind spots.</b> Nothing you were sure about was wrong.</div>'}
          <div class="row">
            <button class="btn primary" data-act="eye-treat" data-v="${R.t}">🔁 Again</button>
            ${next ? `<button class="btn" data-act="eye-treat" data-v="${next}">Next: ${L.esc(L.TOPICS[next])} ▸</button>` : ''}
            <button class="btn" data-act="eye-home">👁️ Eye</button>
          </div>
        </section>
      </div></div>`;
  }
  function afterEnd() {
    const R = ui.round;
    if (R.endFx) return; // effects only once per round end
    R.endFx = true;
    const view = document.getElementById('view');
    countUp(view);
    gazeLoop(); blinkLoop();
    for (let i = 0; i < R.stars; i++) setTimeout(() => SFX.star(i), 350 + i * 280);
    const lb = levelOf(R.xpBefore), la = levelOf(eye().xp);
    if (la.lv > lb.lv) { setTimeout(SFX.level, 1200); setTimeout(() => confetti(180), 1100); }
    else if (R.stars >= 2 || R.after.grade < R.before.grade) setTimeout(() => confetti(R.stars === 3 ? 160 : 90), 1000);
    setTimeout(() => sparks(document.querySelector('.eye-stage'), '#c3d600', 20), 600);
  }

  // ------------------------------------------------------------------ actions
  function selectSector(t) {
    ui.sel = t;
    const slot = document.getElementById('eye-sector-slot');
    if (!slot) { render(); return; }
    slot.innerHTML = sectorHTML(stats(t));
    slot.firstElementChild.classList.add('swap-in');
    document.querySelectorAll('.eye-svg.big .eye-hit').forEach((h) => { const on = h.dataset.v === t; h.classList.toggle('on', on); h.setAttribute('aria-pressed', on); });
    SFX.tick();
    if (window.matchMedia('(max-width: 900px)').matches) slot.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' });
  }

  function act(a, v, b) {
    L = window.CLLAB;
    const R = ui.round;
    switch (a) {
      case 'eye-sel': {
        if (!document.getElementById('eye-sector-slot')) { ui.sel = v; ui.tab = 'eye'; render(); window.scrollTo(0, 0); break; }
        const fromMirror = !!b.closest('.eye-mirror, .prog-list');
        selectSector(v);
        if (fromMirror) document.querySelector('.eye-main').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
        break;
      }
      case 'eye-boop': {
        const svg = b.closest('svg'); blink(svg); SFX.boop();
        const st = svg.closest('.eye-stage, .round-mini');
        floatText(st, ['👁️ Blink!', 'Ouch, that\'s my pupil', 'Fluorescein please?', 'Dilating…', 'Keep revising!'][Math.floor(Math.random() * 5)], 'boop');
        break;
      }
      case 'eye-feel': {
        const [t, n] = v.split(':'), E = eye();
        if (E.feel[t] === Number(n)) { delete E.feel[t]; delete E.feelAt[t]; } else { E.feel[t] = Number(n); E.feelAt[t] = Date.now(); }
        SFX.tick();
        if (ORDER.every((x) => E.feel[x])) award('mirror');
        L.persist();
        // Update in place: buttons in this group, and the mirror section.
        document.querySelectorAll(`[data-act="eye-feel"][data-v^="${t}:"]`).forEach((x) => x.setAttribute('aria-pressed', String(E.feel[t] === Number(x.dataset.v.split(':')[1]))));
        const mir = document.querySelector('.eye-mirror');
        if (mir) {
          const openIdx = [...mir.querySelectorAll('.mir-rate')].map((d, i) => (d.open ? i : -1)).filter((i) => i >= 0);
          mir.outerHTML = mirrorHTML(allStats());
          const nm = document.querySelector('.eye-mirror');
          openIdx.forEach((i) => { const d = nm.querySelectorAll('.mir-rate')[i]; if (d) d.open = true; });
          countUp(nm);
          const row = nm.querySelectorAll('.mir-row')[ORDER.indexOf(t)]; if (row) row.classList.add('flash');
        }
        break;
      }
      case 'eye-treat': startRound(v); break;
      case 'eye-tab': ui.tab = v; SFX.tick(); render(); { const tb = document.querySelector('.eye-tabs'); if (tb && tb.getBoundingClientRect().top < 0) tb.scrollIntoView({ block: 'start' }); } break;
      case 'eye-pick': {
        const st = R.items[R.i].st, n = Number(v);
        if (st.type === 'mcq') R.picked = new Set([n]); else R.picked.has(n) ? R.picked.delete(n) : R.picked.add(n);
        document.querySelectorAll('[data-act="eye-pick"]').forEach((el) => el.setAttribute('aria-pressed', String(R.picked.has(Number(el.dataset.v)))));
        document.querySelectorAll('[data-act="eye-submit"]').forEach((el) => { el.disabled = !R.picked.size; });
        SFX.tick();
        break;
      }
      case 'eye-submit': submit(v); break;
      case 'eye-reveal': R.revealed = v; SFX.tick(); renderRound(); break;
      case 'eye-self': record(Number(v), R.revealed, {}); break;
      case 'eye-next':
        R.i++;
        if (R.i >= R.items.length) endRound(); else { R.phase = 'q'; prep(); renderRound(); window.scrollTo(0, 0); }
        break;
      case 'eye-quit': if (R.results.length) endRound(); else { ui.round = null; render(); } break;
      case 'eye-home': ui.healed = R ? R.t : null; ui.sel = R ? R.t : ui.sel; ui.round = null; ui.tab = 'eye'; render(); window.scrollTo(0, 0); break;
      case 'eye-mute': { const E = eye(); E.mute = !E.mute; L.persist(); b.setAttribute('aria-pressed', String(!E.mute)); b.textContent = E.mute ? '🔇' : '🔊'; if (!E.mute) SFX.right(1); break; }
      default: break;
    }
  }

  // Keyboard: Enter/Space on a sector selects it; in a round, 1–9 pick, S/U/G lock in, Enter next.
  document.addEventListener('keydown', (ev) => {
    if (location.hash !== '#eye') return;
    const t = ev.target;
    if ((ev.key === 'Enter' || ev.key === ' ') && t.classList && t.classList.contains('eye-hit')) { ev.preventDefault(); act('eye-sel', t.dataset.v, t); return; }
    const R = ui.round;
    if (!R || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (t.matches && t.matches('input, textarea, select')) return;
    const k = ev.key.toLowerCase();
    const click = (sel) => { const el = document.querySelector(sel); if (el && !el.disabled) { ev.preventDefault(); el.click(); } };
    if (R.phase === 'q') {
      if (/^[1-9]$/.test(k)) {
        if (R.revealed) click(`[data-act="eye-self"]:nth-child(${k})`);
        else { const opts = document.querySelectorAll('[data-act="eye-pick"]'); const el = opts[Number(k) - 1]; if (el) { ev.preventDefault(); el.click(); } }
      } else if (k === 's' || k === 'u' || k === 'g') click(`[data-act="eye-submit"][data-v="${{ s: 'sure', u: 'unsure', g: 'guess' }[k]}"], [data-act="eye-reveal"][data-v="${{ s: 'sure', u: 'unsure', g: 'guess' }[k]}"]`);
    } else if (R.phase === 'fb' && (k === 'enter' || k === 'arrowright' || k === 'n')) click('#eye-next');
  });

  window.EyeTab = { render, act };
})();

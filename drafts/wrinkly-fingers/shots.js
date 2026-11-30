// WHY DO FINGERS WRINKLE IN WATER (English audio): bright, cheerful shot list.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.26) => eob(seg(lt, t0, t0 + dur));
  const hash = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', BLUE = '#2476ff', GRN = '#1fb86a', PUR = '#7a4dff', PINK = '#e8368f', INK = '#3a1d0a';
  const SKIN = '#f4b588', EDGE = '#a85c36', FOLD = '#b8653c';

  const rr = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circ = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const oval = (x, y, rx, ry, fill, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const path = (pts, col, w) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  const lin = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); };
  const rays = (t, x, y, col, n = 16) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.18); ctx.fillStyle = col; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1900, (i / n) * TAU, ((i + 0.5) / n) * TAU); ctx.fill(); } ctx.restore(); };
  const bubbles = (t, n = 22, a = 0.75) => { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < n; i++) { const x = hash(i) * 1080 + Math.sin(t * 2 + i) * 22, y = 1500 - ((hash(i + 40) * 1500 + t * (70 + hash(i + 9) * 130)) % 1500), r = 10 + hash(i + 7) * 26; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.stroke(); circ(x - r * 0.35, y - r * 0.35, r * 0.2, '#fff'); } ctx.restore(); };
  const water = (t, y, col = 'rgba(30,150,255,.72)') => { ctx.beginPath(); ctx.moveTo(-200, 2100); for (let x = -200; x <= 1280; x += 20) ctx.lineTo(x, y + Math.sin(x * 0.017 + t * 3.2) * 18); ctx.lineTo(1280, 2100); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); const pts = []; for (let x = -200; x <= 1280; x += 20) pts.push([x, y + Math.sin(x * 0.017 + t * 3.2) * 18]); path(pts, 'rgba(255,255,255,.85)', 10); };
  const shade = () => { const g = ctx.createLinearGradient(0, 1300, 0, H); g.addColorStop(0, 'rgba(10,25,70,0)'); g.addColorStop(0.35, 'rgba(10,25,70,0.5)'); g.addColorStop(1, 'rgba(10,25,70,0.72)'); ctx.fillStyle = g; ctx.fillRect(-300, 1300, W + 600, 900); };
  const pill = (...a) => K.pill(...a);
  const arrow = (x, y, ang, len, col) => { if (len <= 1) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); rr(0, -20, len, 40, 20, col); ctx.beginPath(); ctx.moveTo(len + 56, 0); ctx.lineTo(len - 8, -54); ctx.lineTo(len - 8, 54); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); };
  const tick = (x, y, s) => { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circ(0, 0, 100, '#fff'); circ(0, 0, 84, GRN); path([[-45, 2], [-12, 36], [48, -32]], '#fff', 26); ctx.restore(); };

  // cute face: eyes (open / wide / happy / flat) + mouth (smile / o / grin / wobble / flat)
  const face = (x, y, s, eyes = 'open', mouth = 'smile', t = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const blink = Math.abs(((t + 0.7) % 2.6) - 1.3) < 0.07;
    for (const k of [-1, 1]) {
      if (eyes === 'happy') path([[k * 55 - 24, 6], [k * 55, -16], [k * 55 + 24, 6]], INK, 12);
      else if (blink && eyes === 'open') path([[k * 55 - 20, 0], [k * 55 + 20, 0]], INK, 12);
      else { const r = eyes === 'wide' ? 28 : 21; if (eyes === 'wide') circ(k * 55, 0, r + 10, '#fff'); circ(k * 55, 0, r, INK); circ(k * 55 + 7, -7, r * 0.32, '#fff'); }
      oval(k * 98, 40, 24, 15, 'rgba(255,80,80,.4)');
    }
    if (mouth === 'o') oval(0, 62, 22, 28, INK);
    else if (mouth === 'grin') { ctx.beginPath(); ctx.arc(0, 40, 42, 0, Math.PI); ctx.closePath(); ctx.fillStyle = INK; ctx.fill(); oval(0, 68, 20, 10, '#ff6b7d'); }
    else if (mouth === 'wobble') path([[-36, 58], [-18, 46], [0, 60], [18, 46], [36, 58]], INK, 11);
    else if (mouth === 'flat') path([[-30, 54], [30, 54]], INK, 11);
    else { ctx.beginPath(); ctx.arc(0, 30, 36, 0.25, Math.PI - 0.25); ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke(); }
    ctx.restore();
  };

  // squiggly folds over a fingertip: centred at (x, top), half-width hw, height h, strength k 0..1
  const folds = (x, top, hw, h, k, seed = 0, col = FOLD, lw = 9) => {
    if (k <= 0) return;
    ctx.save(); ctx.globalAlpha *= clamp(k * 1.4);
    [-0.58, -0.18, 0.22, 0.6].forEach((fx, j) => {
      const y0 = top + h * (0.08 + 0.12 * Math.abs(fx) + hash(seed + j) * 0.08), y1 = y0 + (top + h - y0) * clamp(k) * (0.8 + hash(seed + j + 20) * 0.2);
      const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([x + fx * hw + Math.sin(u * (7 + hash(seed + j + 3) * 5) + hash(seed + j + 6) * 6) * hw * 0.16 * k, lerp(y0, y1, u)]); }
      path(pts, col, lw); path(pts.map(([a, b]) => [a + lw * 0.85, b]), 'rgba(255,235,215,.7)', lw * 0.45);
    });
    ctx.restore();
  };

  // open hand, fingers up, palm centred near (0, 80). About 500 wide x 750 tall at s 1.
  const FING = [[-128, -20, -285, 82], [-42, -40, -350, 84], [46, -30, -318, 82], [128, 10, -225, 74]];
  const hand = (x, y, s, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.flip ? -1 : 1), s);
    const lines = [...FING.map(([fx, b, tp, w]) => [[fx, b + 60], [fx * 1.07, tp], w]), [[-120, 180], [-268, 0], 94], [[0, 260], [0, o.arm ?? 720], 230]];
    for (const [a, b, w] of lines) path([a, b], EDGE, w + 22);
    ctx.beginPath(); ctx.roundRect(-178, -48, 356, 338, 130); ctx.strokeStyle = EDGE; ctx.lineWidth = 22; ctx.stroke();
    for (const [a, b, w] of lines) path([a, b], SKIN, w);
    rr(-178, -48, 356, 338, 130, SKIN);
    for (const [fx] of [[-85], [2], [87]]) path([[fx, -22], [fx, 22]], 'rgba(168,92,54,.55)', 10);
    const wk = o.wrinkle || 0;
    FING.forEach(([fx, b, tp, w], i) => folds(fx * 1.07, tp - w * 0.38, w * 0.5, 165, wk, i * 9, FOLD, 8));
    ctx.save(); ctx.translate(-250, 18); ctx.rotate(-0.78); folds(0, -50, 46, 150, wk, 77, FOLD, 8); ctx.restore();
    if (o.eyes) face(0, 110, 0.95, o.eyes, o.mouth, o.t);
    ctx.restore();
  };
  const TIPS = [[-137, -285], [-45, -350], [49, -318], [137, -225], [-268, 0]];

  // bare foot seen from above, toes up
  const foot = (x, y, s, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const toes = [[-105, -190, 66], [-18, -228, 48], [52, -212, 44], [112, -182, 40], [160, -138, 36]];
    const sole = () => { ctx.beginPath(); ctx.moveTo(-175, -120); ctx.bezierCurveTo(-60, -195, 120, -165, 180, -75); ctx.bezierCurveTo(210, 40, 105, 140, 112, 270); ctx.bezierCurveTo(118, 420, -140, 420, -135, 270); ctx.bezierCurveTo(-130, 120, -215, 0, -175, -120); ctx.closePath(); };
    sole(); ctx.strokeStyle = EDGE; ctx.lineWidth = 22; ctx.stroke(); for (const [a, b, r] of toes) circ(a, b, r + 11, EDGE);
    sole(); ctx.fillStyle = SKIN; ctx.fill(); for (const [a, b, r] of toes) circ(a, b, r, SKIN);
    toes.forEach(([a, b, r], i) => { folds(a, b - r * 0.55, r * 0.68, r * 1.05, o.wrinkle || 0, 130 + i * 7, FOLD, 5); });
    if (o.eyes) face(0, 60, 0.9, o.eyes, o.mouth, o.t);
    ctx.restore();
  };

  // 0 hook: wrinkly hand pops out of bath water, nerve signals race to the tips
  { const st = 0, nv = Wd('nerves', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 720], zoom: 0.09, note: 'wrinkly hand rises from bath, nerves light up on "nerves"',
      draw(lt, d, t) { lin('#22b8ff', '#c9f3ff'); rays(t, 560, 760, 'rgba(255,255,255,.22)');
        const rise = eo(seg(lt, 0, 0.5)), hx = 580, hy = lerp(830, 775, rise) + Math.sin(t * 3) * 10, s = 1.3;
        hand(hx, hy, s, { wrinkle: 0.65 + 0.35 * seg(lt, 0.1, 1.2), eyes: lt > nv ? 'happy' : 'wide', mouth: lt > nv ? 'grin' : 'o', rot: Math.sin(t * 2.2) * 0.04, t });
        if (lt > nv - 0.15) { const k = seg(lt, nv - 0.15, nv + 0.25); ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.sin(t * 2.2) * 0.04); ctx.scale(s, s);
          TIPS.forEach(([tx, ty], i) => { const mid = [tx * 0.45, i === 4 ? 150 : 20]; const full = [[0, 520], [0, 270], mid, [tx, ty + 40]]; const pts = full.slice(0, 1 + Math.ceil(k * 3));
            path(pts, 'rgba(255,255,255,.95)', 22); path(pts, '#ffcc00', 11);
            if (k >= 1) { const q = (t * 1.8 + i * 0.2) % 1, n = Math.min(2, Math.floor(q * 3)), u = q * 3 - n; circ(lerp(full[n][0], full[n + 1][0], u), lerp(full[n][1], full[n + 1][1], u), 19, '#fff36b'); K.sparkle(tx, ty, 0.75 * Math.abs(Math.sin(t * 8 + i)), t * 2, 1); } });
          ctx.restore(); face(hx, hy + 110 * s, 0.95 * s, 'happy', 'grin', t); }
        water(t, 1150); bubbles(t, 20);
        for (let i = 0; i < 7; i++) circ(90 + i * 160, 1165 + Math.sin(t * 3 + i * 2) * 20, 44 + hash(i) * 30, '#fff');
        pill('WRINKLY FINGERS?', 540, 215, 72, '#fff', '#0b5ed7', pop(lt, -0.25));
        if (lt >= nv) pill('YOUR NERVES!', 540, 1250, 84, PINK, '#fff', pop(lt, nv));
        shade(); } });
    cue(0.05, 'pop', { gain: 0.6 }); cue(0.2, 'bubbles', { dur: 0.8, gain: 0.5 }); cue(nv - 0.1, 'zip', { gain: 0.7 }); cue(nv + 0.15, 'sparkle', { dur: 0.8 }); }

  // 1 blood vessels get narrower
  { const st = cut(1), ve = Wd('vessels', 1) - st, na = Wd('narrower', 1) - st;
    const BR = [[[540, 1420], [540, 1150], [500, 960], [520, 790], [500, 650]], [[540, 1150], [650, 1010], [660, 840], [625, 710]], [[505, 980], [405, 870], [395, 740], [425, 670]]];
    add({ id: 'S02', at: st, cam: [540, 850], zoom: 0.08, note: 'see-through fingertip, vessels squeeze thin on "narrower"',
      draw(lt, d, t) { lin('#0a78e6', '#59d7ff'); bubbles(t, 26, 0.6);
        path([[540, 800], [540, 1700]], EDGE, 560); path([[540, 800], [540, 1700]], SKIN, 534); path([[540, 810], [540, 1700]], '#ffd9c4', 440);
        const q = eio(seg(lt, na - 0.3, na + 0.45)), w = lerp(66, 22, q);
        BR.forEach((b, i) => { path(b, '#a80f2a', w * (i ? 0.75 : 1) + 12); path(b, '#ff3b57', w * (i ? 0.75 : 1)); });
        BR.forEach((b, i) => { for (let j = 0; j < 4; j++) { const u = ((t * lerp(0.55, 0.3, q) + j / 4 + i * 0.13) % 1) * (b.length - 1), n = Math.floor(u), f = u - n; circ(lerp(b[n][0], b[n + 1][0], f), lerp(b[n][1], b[n + 1][1], f), w * (i ? 0.2 : 0.27), '#ffc2cb'); } });
        if (lt > na - 0.2) { const k = pop(lt, na - 0.2, 0.3), wob = Math.sin(t * 11) * 14; for (const y of [830, 1040]) { arrow(95 + wob, y, 0, 150 * k, YEL); arrow(985 - wob, y, Math.PI, 150 * k, YEL); } }
        pill('IN WATER...', 540, 230, 76, '#fff', '#0b5ed7', pop(lt, 0.02));
        pill('BLOOD VESSELS', 540, 385, 64, RED, '#fff', pop(lt, ve - 0.2));
        pill('GET NARROWER!', 540, 1245, 72, '#fff', '#c4102f', pop(lt, na));
        shade(); } });
    cue(st, 'whoosh'); cue(st + 0.2, 'bubbles', { dur: 0.7, gain: 0.5 }); cue(st + ve, 'pop', { gain: 0.5 }); cue(st + na - 0.15, 'slide', { dur: 0.6, gain: 0.7 }); }

  // 2 skin pulled inward into folds (side cut-away)
  { const st = cut(2), pu = Wd('pulled', 2) - st, fo = Wd('folds', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 850], zoom: 0.07, note: 'flat skin gets tugged down into ridges on "folds"',
      draw(lt, d, t) { lin('#19a7f5', '#a9ecff'); bubbles(t, 18, 0.7);
        const q = 0.12 * seg(lt, 0, pu) + 0.45 * eio(seg(lt, pu - 0.1, pu + 0.45)) + 0.43 * eob(seg(lt, fo - 0.1, fo + 0.35));
        const sy = (x) => 680 + 55 * q + Math.cos(((x - 135) / 270) * TAU) * 112 * q;   // valleys at x = 135, 405, 675, 945
        const surf = []; for (let x = -150; x <= 1230; x += 15) surf.push([x, sy(x)]);
        const body = (off, col) => { ctx.beginPath(); ctx.moveTo(-150, 1900); surf.forEach(([x, y]) => ctx.lineTo(x, y + off)); ctx.lineTo(1230, 1900); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
        body(0, SKIN); body(105, '#ff9d8a'); rr(-150, 1075, 1380, 900, 0, '#ffd9c4'); path(surf, EDGE, 18);
        for (const x of [135, 405, 675, 945]) { const r = lerp(76, 38, q), y = 1135;
          path([[x, sy(x) + 14], [x - 7, (sy(x) + y) / 2], [x, y - r]], '#fff', 16);
          circ(x, y, r + 10, '#a80f2a'); circ(x, y, r, RED); oval(x - r * 0.3, y - r * 0.35, r * 0.28, r * 0.18, '#ffc2cb', -0.6);
          if (lt > pu - 0.15) arrow(x, sy(x) - 215 + Math.sin(t * 10) * 14, Math.PI / 2, 100 * pop(lt, pu - 0.15, 0.3), YEL); }
        pill('SKIN PULLED IN', 540, 245, 74, '#fff', '#c2410c', pop(lt, pu - 0.3));
        pill('FOLDS!', 540, 1250, 90, PINK, '#fff', pop(lt, fo));
        shade(); } });
    cue(st, 'whoosh'); cue(st + pu, 'slide', { dur: 0.5, gain: 0.7 }); cue(st + fo, 'boing', { gain: 0.65 }); }

  // 3 nerve damage: signal stops, no wrinkles
  { const st = cut(3), dm = Wd('damage', 3) - st, no = Wd('wrinkle', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 780], zoom: 0.07, note: 'signal stops at a gap in the nerve, fingers stay smooth',
      draw(lt, d, t) { lin('#7a4dff', '#ff9ed2'); rays(t, 560, 760, 'rgba(255,255,255,.16)');
        const hx = 580, hy = 690 + Math.sin(t * 2.6) * 8, s = 1.12; hand(hx, hy, s, { wrinkle: 0 });
        face(hx, hy + 80 * s, 0.95, lt > no ? 'wide' : 'open', lt > no ? 'o' : 'flat', t);
        water(t, 1150, 'rgba(30,150,255,.6)'); bubbles(t, 12, 0.6);
        const gy = hy + 345;
        ctx.save(); ctx.setLineDash([18, 20]); for (const [tx, ty] of TIPS) path([[hx, hy + 215 * s], [hx + tx * s * 0.45, hy + (tx < -200 ? 150 : 30) * s], [hx + tx * s, hy + (ty + 30) * s]], 'rgba(110,100,135,.75)', 10); ctx.restore();
        face(hx, hy + 80 * s, 0.95, lt > no ? 'wide' : 'open', lt > no ? 'o' : 'flat', t);
        path([[hx, 1500], [hx, gy + 52]], '#fff', 32); path([[hx, 1500], [hx, gy + 52]], '#ffb300', 17);
        path([[hx, gy - 52], [hx, hy + 215 * s]], '#fff', 30); path([[hx, gy - 52], [hx, hy + 215 * s]], '#8f87a8', 16);
        const q = (t * 1.5) % 1; circ(hx, lerp(1400, gy + 60, q), 28, '#fff36b');
        const a = pop(lt, dm - 0.25, 0.3); if (a > 0) K.redX(hx, gy, 0.6 * a, 1);
        if (lt > no) for (const [tx, ty] of TIPS) K.sparkle(hx + tx * s, hy + (ty + 20) * s, 0.8 * Math.abs(Math.sin(t * 6 + tx)), t, 1);
        pill('NERVE DAMAGE?', 540, 215, 70, '#fff', '#5b2fd6', pop(lt, dm - 0.4));
        pill('NO WRINKLES!', 540, 1245, 80, RED, '#fff', pop(lt, no));
        shade(); } });
    cue(st, 'whoosh'); cue(st + dm - 0.2, 'thud', { gain: 0.6 }); cue(st + no, 'pop', { gain: 0.7 }); }

  // 4 marble test
  { const st = cut(4), mar = Wd('marbles', 4) - st, fa = Wd('faster', 4) - st;
    const marble = (x, y, r, col) => { circ(x, y, r + 7, '#17335c'); circ(x, y, r, col); oval(x - r * 0.3, y - r * 0.35, r * 0.3, r * 0.2, '#fff', -0.6); };
    const MC = [RED, YEL, GRN, PUR, ORG, PINK];
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.06, note: 'wrinkly hand flicks wet marbles into a cup, faster on "faster"',
      draw(lt, d, t) { lin('#12c48b', '#e9ff8a'); rays(t, 540, 700, 'rgba(255,255,255,.2)');
        const sp = lt > fa - 0.2 ? 2.2 : 1.3, ph = t * sp + (lt > fa - 0.2 ? (lt - fa + 0.2) * 0.4 : 0);
        // bowl of water (left) and cup (right)
        ctx.beginPath(); ctx.moveTo(60, 940); ctx.bezierCurveTo(80, 1190, 440, 1190, 460, 940); ctx.closePath(); ctx.fillStyle = '#2d9cff'; ctx.fill(); oval(260, 940, 200, 42, '#9ae2ff');
        [[165, 950], [250, 965], [340, 945], [290, 925], [200, 920]].forEach(([x, y], i) => marble(x, y, 34, MC[i]));
        ctx.beginPath(); ctx.moveTo(700, 880); ctx.lineTo(990, 880); ctx.lineTo(945, 1130); ctx.lineTo(745, 1130); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill(); ctx.strokeStyle = '#0b7a53'; ctx.lineWidth = 14; ctx.stroke();
        [[790, 1080], [865, 1088], [925, 1070], [830, 1030]].forEach(([x, y], i) => marble(x, y, 32, MC[(i + 2) % 6]));
        for (let i = 0; i < 3; i++) { const u = (ph + i / 3) % 1, x = lerp(280, 845, u), y = lerp(900, 880, u) - Math.sin(u * Math.PI) * 260;
          if (lt > fa - 0.2) path([[x - 120, y + 40 * (u - 0.5) * 3], [x - 52, y + 10 * (u - 0.5) * 3]], '#fff', 14); marble(x, y, 40, MC[(i * 2) % 6]); }
        const hu = (ph % 1); hand(lerp(300, 760, 0.5 - 0.5 * Math.cos(hu * TAU)) + 20, 590 + Math.sin(hu * TAU * 2) * 22, 0.55, { wrinkle: 1, flip: false, rot: Math.PI + Math.sin(hu * TAU) * 0.2, arm: 520 });
        pill('ONE TEST', 540, 215, 80, '#fff', '#0b7a53', pop(lt, 0.02));
        pill('WET MARBLES', 540, 1235, 68, BLUE, '#fff', lt < fa ? pop(lt, mar - 0.35) : 0);
        pill('MOVED FASTER!', 540, 1235, 76, ORG, '#fff', lt >= fa ? pop(lt, fa) : 0);
        shade(); } });
    cue(st, 'whoosh'); cue(st + mar, 'plop', { gain: 0.7 }); cue(st + fa, 'zip', { gain: 0.7 }); cue(st + fa + 0.15, 'pop', { gain: 0.5 }); }

  // 5 another test disagrees -> debate
  { const st = cut(5), no = Wd('no', 5) - st, sci = Wd('scientists', 5) - st, de = Wd('debate', 5) - st;
    const card = (x, y, col, title, sc, rot, drawIcon) => { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rr(-220, -290, 440, 580, 50, '#fff'); rr(-220, -290, 440, 130, 50, col); rr(-220, -210, 440, 50, 0, col); ctx.font = '900 66px Inter'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(title, 0, -222); drawIcon(); ctx.restore(); };
    const word = (s, y, col, size = 54) => { ctx.font = `900 ${size}px Inter`; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, y); };
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.05, note: 'test A vs test B cards, big question mark on "debate"',
      draw(lt, d, t) { lin('#ff6a3d', '#ffd23f'); rays(t, 540, 760, 'rgba(255,255,255,.18)');
        const tilt = Math.sin(t * 5) * 0.07 * seg(lt, sci, sci + 0.3);
        card(290, 720 - tilt * 500, GRN, 'TEST 1', pop(lt, -0.1), -0.03 + tilt, () => { tick(0, -20, 1.05); word('FASTER', 160, '#0b7a53', 70); word('grip helped', 235, '#4a5568', 44); });
        card(790, 720 + tilt * 500, PUR, 'TEST 2', pop(lt, 0.2), 0.03 + tilt, () => { const k = pop(lt, no - 0.1); if (k > 0) { ctx.save(); ctx.translate(0, -20); ctx.scale(k, k); circ(0, 0, 100, '#ece6ff'); rr(-55, -38, 110, 26, 13, PUR); rr(-55, 14, 110, 26, 13, PUR); ctx.restore(); word('NO EXTRA', 155, '#5b2fd6', 66); word('GRIP', 230, '#5b2fd6', 66); } else bigText('...', 0, -20, 160, '#fff'); });
        if (lt > de) bigText('?', 540, 1150 + Math.sin(t * 8) * 16, 240, '#fff', Math.sin(t * 6) * 0.2, pop(lt, de, 0.35));
        pill('ANOTHER TEST...', 540, 230, 68, '#fff', '#c2410c', lt < sci ? pop(lt, 0.02) : 0);
        pill('STILL DEBATED!', 540, 230, 76, RED, '#fff', lt >= sci ? pop(lt, sci) : 0);
        shade(); } });
    cue(st, 'whoosh'); cue(st + no, 'thud', { gain: 0.6 }); cue(st + sci, 'pop', { gain: 0.6 }); cue(st + de, 'boing', { gain: 0.6 }); }

  // 6 same pattern comes back
  { const st = cut(6), pat = Wd('pattern', 6) - st, bk = Wd('come', 6) - st;
    const tip = (x, y, s, k) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); path([[0, -170], [0, 330]], EDGE, 372); path([[0, -170], [0, 330]], SKIN, 346); folds(0, -300, 160, 540, k, 211, FOLD, 17); ctx.restore(); };
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.05, note: 'two soaks, identical fold pattern, scan + tick',
      draw(lt, d, t) { lin('#1546c9', '#38d0ff'); bubbles(t, 20, 0.5);
        tip(290, 740, 1, eo(seg(lt, 0.1, 0.9))); tip(790, 740, 1, eo(seg(lt, pat - 0.25, bk)));
        if (lt > pat) { const y = 440 + ((lt - pat) * 520) % 600; ctx.save(); ctx.globalAlpha = 0.9; rr(90, y, 900, 14, 7, '#aaff5a'); ctx.restore(); }
        pill('SOAK 1', 290, 1090, 56, '#fff', '#1546c9', pop(lt, 0.15));
        pill('SOAK 2', 790, 1090, 56, '#fff', '#1546c9', pop(lt, pat - 0.25));
        tick(540, 590, pop(lt, bk, 0.35));
        pill('SMALL 2025 STUDY', 540, 230, 66, '#fff', '#0b5ed7', pop(lt, 0.02));
        pill('SAME PATTERN!', 540, 1240, 74, GRN, '#fff', pop(lt, pat + 0.1));
        shade(); } });
    cue(st, 'whoosh'); cue(st + pat, 'zip', { gain: 0.5 }); cue(st + bk, 'sparkle', { dur: 0.9 }); }

  // 7 fingers or toes + tagline
  { const st = cut(7), fi = Wd('fingers', 7) - st, to = Wd('toes', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.03, note: 'fingers or toes choice, tagline',
      draw(lt, d, t) { lin('#2fc4ff', '#ffe36b'); rays(t, 540, 700, 'rgba(255,255,255,.2)');
        ctx.beginPath(); ctx.ellipse(540, 1700, 1100, 360, 0, 0, TAU); ctx.fillStyle = '#35d07f'; ctx.fill();
        const a = lt > fi && lt < to ? pop(lt, fi) : 0, b = lt > to ? pop(lt, to) : 0;
        circ(290, 690, 245 + 20 * a, a ? '#fff' : 'rgba(255,255,255,.6)'); circ(790, 690, 245 + 20 * b, b ? '#fff' : 'rgba(255,255,255,.6)');
        hand(315, 695 + Math.sin(t * 4) * 12, 0.66 + 0.06 * a, { wrinkle: 1, eyes: 'happy', mouth: 'grin', arm: 300, rot: Math.sin(t * 3) * 0.06, t });
        foot(790, 685 + Math.sin(t * 4 + 2) * 12, 0.78 + 0.07 * b, { wrinkle: 1, eyes: 'happy', mouth: 'grin', t });
        pill('WHICH WRINKLES FIRST?', 540, 250, 60, '#fff', '#d6336c', pop(lt, 0.02));
        pill('A: FINGERS', 290, 1010, 54, BLUE, '#fff', pop(lt, fi - 0.1)); pill('B: TOES', 790, 1010, 54, ORG, '#fff', pop(lt, to - 0.1));
        pill('Facts that blow your mind!', 540, 1185, 56, PUR, '#fff', pop(lt, 0.4)); shade(); } });
    cue(st, 'whoosh'); cue(st + fi, 'pop', { gain: 0.6 }); cue(st + to, 'pop', { gain: 0.6 }); cue(st + to + 0.3, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}

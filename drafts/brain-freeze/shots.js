// WHY DO WE GET BRAIN FREEZE? bright colourful shot list.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0) => eob(seg(lt, t0, t0 + 0.26));
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff6bb5', PUR = '#8b5cf6', SKIN = '#ffd3a8', INK = '#2b2140';
  const pill = K.pill;
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const ell = (x, y, rx, ry, f, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const stroke = (pts, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  const bg = (c0, c1, t) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(540, 780); ctx.rotate(t * 0.12); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1500, -150); ctx.lineTo(1500, 150); ctx.fill(); } ctx.restore();
    ell(250, 1830, 850, 360, '#6fd67a'); ell(900, 1880, 800, 340, '#49bf68'); };
  const shade = () => { const g = ctx.createLinearGradient(0, 1340, 0, H); g.addColorStop(0, 'rgba(40,20,80,0)'); g.addColorStop(0.35, 'rgba(40,20,80,.5)'); g.addColorStop(1, 'rgba(40,20,80,.7)'); ctx.fillStyle = g; ctx.fillRect(0, 1340, W, H - 1340); };
  const flake = (x, y, r, rot, col = '#fff') => { for (let i = 0; i < 3; i++) { const a = rot + i * Math.PI / 3; stroke([[x - Math.cos(a) * r, y - Math.sin(a) * r], [x + Math.cos(a) * r, y + Math.sin(a) * r]], col, r * 0.22); } };
  const flakes = (t, n = 9) => { for (let i = 0; i < n; i++) { const k = (t * 0.12 + i * 0.137) % 1; flake((i * 263) % 1000 + 40, k * 1300, 18 + (i % 3) * 8, t + i, 'rgba(255,255,255,.85)'); } };
  const cone = (x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 3) * 0.06);
    ctx.fillStyle = '#e9a23b'; ctx.beginPath(); ctx.moveTo(-100, 0); ctx.lineTo(100, 0); ctx.lineTo(0, 260); ctx.fill();
    stroke([[-70, 20], [30, 180]], '#b8741f', 8); stroke([[70, 20], [-30, 180]], '#b8741f', 8); stroke([[-10, 15], [60, 100]], '#b8741f', 8); stroke([[10, 15], [-60, 100]], '#b8741f', 8);
    circ(0, -50, 115, PINK); circ(-70, 0, 42, PINK); circ(0, 12, 46, PINK); circ(70, 0, 42, PINK); circ(0, -170, 85, '#fff1c9'); circ(0, -265, 28, RED); ell(-45, -90, 20, 34, 'rgba(255,255,255,.5)', 0.6); ctx.restore(); };
  // big face; ouch 0..1 squeezes eyes shut
  const face = (x, y, s, t, o = {}) => { ctx.save(); ctx.translate(x + (o.ouch ? Math.sin(t * 30) * 7 : 0), y); ctx.scale(s, s);
    circ(-235, 20, 50, SKIN); circ(235, 20, 50, SKIN); circ(0, 0, 240, SKIN);
    ctx.fillStyle = '#5a3420'; ctx.beginPath(); ctx.arc(0, -20, 240, Math.PI * 1.08, Math.PI * 1.92); ctx.quadraticCurveTo(0, -195, -233, -80); ctx.fill();
    if (o.ouch) { stroke([[-135, -30], [-70, 5], [-135, 40]], INK, 18); stroke([[135, -30], [70, 5], [135, 40]], INK, 18); ell(0, 120, 70, 45, INK); stroke([[-50, 112], [50, 112]], '#fff', 18); }
    else { [-95, 95].forEach((ex) => { circ(ex, 0, 45, '#fff'); circ(ex, 6, 24, INK); circ(ex - 8, -4, 8, '#fff'); }); ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 85, 70, 0.2, Math.PI - 0.2); ctx.stroke(); }
    circ(-150, 80, 34, 'rgba(255,90,120,.4)'); circ(150, 80, 34, 'rgba(255,90,120,.4)'); ctx.restore(); };
  const bolts = (x, y, t, a = 1) => { ctx.save(); ctx.globalAlpha = clamp(a); [-1, 0, 1].forEach((i) => { const k = 1 + 0.18 * Math.sin(t * 14 + i); const bx = x + i * 170, by = y + Math.abs(i) * 50; stroke([[bx, by - 90 * k], [bx - 25, by - 40], [bx + 20, by - 35], [bx - 5, by + 15]], RED, 20); }); ctx.restore(); };
  const brain = (x, y, s, t) => { ctx.save(); ctx.translate(x, y); const k = s * (1 + 0.03 * Math.sin(t * 5)); ctx.scale(k, k); [[-80, 0, 100], [80, 0, 100], [0, -55, 105], [-45, 55, 90], [45, 55, 90]].forEach(([a, b, r]) => circ(a, b, r, '#ff8fcb'));
    stroke([[0, -140], [-15, -40], [10, 40], [0, 120]], '#d63f93', 10); stroke([[-140, -10], [-80, 15], [-100, 70]], '#d63f93', 10); stroke([[140, -10], [80, 15], [100, 70]], '#d63f93', 10);
    [-55, 55].forEach((ex) => { circ(ex, 0, 28, '#fff'); circ(ex, 4, 14, INK); }); ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 55, 28, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.restore(); };
  // open mouth: roof, teeth, tongue (up 0..1)
  const mouth = (t, up = 0) => { ell(540, 800, 420, 380, '#e8506f'); ell(540, 800, 360, 320, '#6b1637');
    ctx.fillStyle = '#ff9db0'; ctx.beginPath(); ctx.ellipse(540, 700, 335, 215, 0, Math.PI, TAU); ctx.quadraticCurveTo(540, 640, 205, 700); ctx.fill();
    for (let i = 0; i < 6; i++) rr(300 + i * 82, 500 + Math.abs(i - 2.5) * 22, 70, 70, 18, '#fff');
    ell(540, lerp(1000, 740, up), 250, 115, '#ff5d7d'); stroke([[540, lerp(940, 680, up)], [540, lerp(1050, 790, up)]], '#d93a60', 10);
    for (let i = 0; i < 6; i++) rr(310 + i * 80, 1050 - Math.abs(i - 2.5) * 20, 66, 56, 16, '#fff'); };
  const add = (i, at, note, draw, zoom = 0.1) => { S.push({ id: 'S' + i, at, cam: [540, 760], zoom, note, draw }); cue(at, 'whoosh'); };

  { const st = cut(0); add('01', st, 'face eats cone, ouch', (lt, d, t) => { bg('#58c8ff', '#c9f1ff', t); flakes(t); const o = lt > 1.6;
      face(540, 760, 1.15, t, { ouch: o }); cone(lerp(930, 770, eio(seg(lt, 0, 1.4))), 1020, 0.85, t); if (o) bolts(540, 480, t, eo(seg(lt, 1.6, 1.9)));
      pill('ICE CREAM...', 540, 190, 80, '#fff', '#c2185b', pop(lt, 0)); pill('OUCH, MY HEAD!', 540, 325, 80, RED, '#fff', pop(lt, 1.6)); shade(); }, 0.14);
    cue(st + 1.6, 'slam', { gain: 0.5 }); }

  { const st = cut(1); const wf = Wd('freezing', 1) - st; add('02', st, 'brain in ice, red X', (lt, d, t) => { bg('#a78bfa', '#ffc2ee', t); flakes(t);
      ctx.save(); ctx.globalAlpha = 0.55; rr(260, 510, 560, 520, 70, '#bff0ff'); ctx.restore(); stroke([[300, 600], [300, 560], [360, 540]], '#fff', 18);
      brain(540, 780 + Math.sin(t * 4) * 12, 1.4, t); pill('"BRAIN FREEZE"', 540, 270, 84, BLUE, '#fff', pop(lt, 0.2));
      if (lt > wf - 0.1) K.redX(800, 540, 0.8, eo(seg(lt, wf - 0.1, wf + 0.2))); pill('NOT ACTUALLY FROZEN!', 540, 1180, 60, YEL, INK, pop(lt, wf - 0.1)); shade(); });
    cue(st + wf, 'pop', { gain: 0.6 }); }

  { const st = cut(2); const wr = Wd('roof', 2) - st, wt = Wd('throat', 2) - st; add('03', st, 'cold scoop hits roof of mouth', (lt, d, t) => { bg('#ffe566', '#ffb347', t); mouth(t);
      const y = lerp(930, 655, eio(seg(lt, 0.3, wr))); circ(540, y, 90, '#fff1c9'); circ(510, y - 30, 22, '#fff'); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t; flake(540 + Math.cos(a) * 160, y + Math.sin(a) * 110, 24, t * 2, '#9fe8ff'); }
      pill('VERY COLD!', 540, 215, 88, BLUE, '#fff', pop(lt, 0.4)); pill('ROOF OF MOUTH', 540, 370, 62, '#fff', '#c2185b', pop(lt, wr)); pill('OR THROAT', 540, 1215, 60, PUR, '#fff', pop(lt, wt - 0.1)); shade(); });
    cue(st + wr, 'plop', { gain: 0.6 }); }

  { const st = cut(3); const wn = Wd('nerve', 3) - st; add('04', st, 'vessel changes size, nerve signal runs', (lt, d, t) => { bg('#58c8ff', '#d6f6ff', t);
      const h = 150 + 75 * Math.sin(lt * 5); rr(60, 600 - h / 2 - 22, 960, h + 44, 60, '#d92d52'); rr(80, 600 - h / 2, 920, h, 48, '#ff7088');
      for (let i = 0; i < 8; i++) { const x = 100 + ((t * 260 + i * 120) % 880); ell(x, 600 + Math.sin(i * 3) * h * 0.22, 34, 24, '#c4143c'); }
      pill('BLOOD VESSELS', 540, 215, 72, RED, '#fff', pop(lt, 0.1)); pill('CHANGE SIZE!', 540, 350, 76, '#fff', '#c2185b', pop(lt, 0.9));
      if (lt > wn - 0.15) { const pts = []; for (let i = 0; i <= 12; i++) pts.push([90 + i * 75, 970 + (i % 2 ? -40 : 40)]); stroke(pts, '#e89b00', 40); stroke(pts, YEL, 24);
        const p = ((lt - wn) * 1.1 + 1) % 1; circ(90 + p * 900, 970, 46, '#fff'); circ(90 + p * 900, 970, 28, ORG); pill('NERVE ALARM!', 540, 1180, 68, ORG, '#fff', pop(lt, wn)); } shade(); });
    cue(st + wn, 'zip', { gain: 0.6 }); cue(st + wn + 0.6, 'alarm', { dur: 0.6, gain: 0.3 }); }

  { const st = cut(4); const wf = Wd('forehead', 4) - st; add('05', st, 'signal from mouth shows up at forehead', (lt, d, t) => { bg('#ff9ecd', '#ffe0a3', t); const p = eio(seg(lt, 0.4, wf));
      face(540, 760, 1.35, t, { ouch: lt > wf }); stroke([[540, 922], [790, 800], [540, lerp(922, 530, p)]].slice(0, 2), '#ffb000', 0.01);
      const x = 540 + Math.sin(p * Math.PI) * 260, y = lerp(925, 540, p); circ(x, y, 42 + 6 * Math.sin(t * 12), YEL); circ(x, y, 22, ORG);
      if (lt > wf) { for (let i = 0; i < 2; i++) { const k = (t * 1.3 + i * 0.5) % 1; ctx.strokeStyle = `rgba(255,59,87,${1 - k})`; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(540, 540, 40 + k * 190, 0, TAU); ctx.stroke(); } }
      pill('WRONG SPOT!', 540, 215, 88, PUR, '#fff', pop(lt, 0.3)); pill('FEELS LIKE FOREHEAD', 540, 1190, 58, RED, '#fff', pop(lt, wf)); shade(); }, 0.08);
    cue(st + wf, 'boing', { gain: 0.5 }); }

  { const st = cut(5); const wp = Wd('tongue', 5) - st, ww = Wd('warm', 5) - st; add('06', st, 'tongue presses the roof', (lt, d, t) => { bg('#6ee7a8', '#d9ffe8', t);
      const up = eio(seg(lt, wp - 0.2, wp + 0.6)); mouth(t, up); if (lt > ww - 0.2) { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t; K.sparkle(540 + Math.cos(a) * 300, 700 + Math.sin(a) * 170, 1.1, t, 1); } }
      pill('QUICK FIX!', 540, 215, 96, GRN, '#06402a', pop(lt, 0.1)); pill('TONGUE UP', 540, 370, 70, '#fff', '#c2185b', pop(lt, wp)); pill('WARM IT UP!', 540, 1200, 72, ORG, '#fff', pop(lt, ww - 0.1)); shade(); });
    cue(st + wp + 0.4, 'pop', { gain: 0.6 }); cue(st + ww, 'sparkle', { dur: 0.7 }); }

  { const st = cut(6); const wl = Wd('licks', 6) - st, wb = Wd('giant', 6) - st; add('07', st, 'two cones, choose, tagline', (lt, d, t) => { bg('#58c8ff', '#fff3a0', t); flakes(t, 7);
      cone(290, 680 + Math.sin(t * 3) * 14, 0.95, t); cone(790, 680 + Math.sin(t * 3 + 2) * 14, 1.25, t + 1);
      pill('WHICH ARE YOU?', 540, 215, 80, RED, '#fff', pop(lt, 0.05)); pill('A: SLOW LICKS', 285, 1010, 50, PUR, '#fff', pop(lt, wl - 0.2)); pill('B: BIG BITES', 790, 1010, 52, BLUE, '#fff', pop(lt, wb - 0.1));
      pill('Facts that blow your mind!', 540, 1180, 56, '#fff', '#c2185b', pop(lt, 1.4)); shade(); }, 0.06);
    cue(st + wl, 'pop', { gain: 0.5 }); cue(st + wb, 'pop', { gain: 0.5 }); cue(st + 1.4, 'sparkle', { dur: 0.8 }); }

  return { shots: S, cues: CUES };
}

// WHY DON'T HOUSE LIZARDS FALL OFF THE CEILING? bright colourful shot list
import { ctx, C, W, H, TAU, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.26) => eob(seg(lt, t0, t0 + dur));
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff6bd6', INK = '#1d2b3a';
  const LIZ = '#7ed957', LIZD = '#43a047';
  const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const ell = (x, y, rx, ry, f) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const lin = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200); };
  const line = (pts, col, w) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore(); };
  const rays = (x, y, col, t) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.12); ctx.fillStyle = col; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1700, -190); ctx.lineTo(1700, 190); ctx.fill(); } ctx.restore(); };
  const shade = () => { const g = ctx.createLinearGradient(0, 1320, 0, H); g.addColorStop(0, 'rgba(20,30,80,0)'); g.addColorStop(0.35, 'rgba(20,30,80,0.45)'); g.addColorStop(1, 'rgba(20,30,80,0.7)'); ctx.fillStyle = g; ctx.fillRect(-100, 1320, W + 200, H - 1220); };

  // cute lizard seen from the front of the wall; origin = body centre, head points to -y
  const lizard = (x, y, s, rot, t, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    // tail
    const sw = Math.sin(t * 4) * 45;
    let px = 0, py = 120; for (let i = 1; i <= 24; i++) { const u = i / 24, nx = Math.sin(u * 3.2) * (90 * u) + sw * u * u, ny = 120 + u * 330; line([[px, py], [nx, ny]], LIZ, 74 * (1 - u) + 10); px = nx; py = ny; }
    // legs and toes
    [[-1, -90, -1], [1, -90, -1], [-1, 100, 1], [1, 100, 1]].forEach(([sx, ly, dir], i) => {
      const wig = Math.sin(t * 3 + i * 1.7) * 8, kx = sx * 150, ky = ly + dir * 10, fx = sx * 195, fy = ly + dir * 95 + wig;
      line([[sx * 55, ly], [kx, ky], [fx, fy]], LIZ, 46);
      const base = Math.atan2(dir * 0.9, sx);
      for (let j = -2; j <= 2; j++) { const a = base + j * 0.5, ex = fx + Math.cos(a) * 66, ey = fy + Math.sin(a) * 66; line([[fx, fy], [ex, ey]], LIZ, 17); circ(ex, ey, 17, LIZ); }
      circ(fx, fy, 29, LIZ);
    });
    ell(0, 10, 90, 170, LIZ); ell(0, -175, 100, 98, LIZ);
    [[-30, -40], [28, 0], [-18, 55], [22, 100], [34, -80]].forEach(([a, b]) => circ(a, b, 15, LIZD));
    const blink = (t % 2.7) < 0.12;
    [-1, 1].forEach((sg) => { if (blink) line([[sg * 55 - 30, -205], [sg * 55 + 30, -205]], INK, 10); else { circ(sg * 58, -208, 44, '#fff'); circ(sg * 58 + (o.look || 0), -212, 25, INK); circ(sg * 58 + (o.look || 0) + 9, -221, 8, '#fff'); } });
    ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -168, 36, 0.35, Math.PI - 0.35); ctx.stroke();
    circ(-72, -150, 15, 'rgba(255,107,150,.6)'); circ(72, -150, 15, 'rgba(255,107,150,.6)');
    ctx.restore(); };

  const room = () => { lin('#56b8ff', '#bfe8ff'); ctx.fillStyle = '#fff3c4'; ctx.fillRect(-100, -100, W + 200, 800);
    [-700, -350, 0, 350, 700].forEach((dx) => line([[540 + dx * 1.7, -60], [540 + dx * 0.9, 690]], '#f3df97', 8));
    ctx.fillStyle = '#e7b94a'; ctx.fillRect(-100, 696, W + 200, 30);
    rr(730, 790, 270, 42, 21, '#ffffff'); rr(712, 786, 30, 50, 8, '#8fa3b8'); rr(988, 786, 30, 50, 8, '#8fa3b8'); };

  // 0 hook
  { const st = cut(0), wl = Wd('lizard', 0) - st, wf = Wd('fall', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 650], zoom: 0.08, note: 'lizard upside down on the ceiling, worried person below',
      draw(lt, d, t) { room(); lizard(540 + Math.sin(lt * 1.4) * 40, 500, 0.95, Math.PI + Math.sin(lt * 1.4) * 0.12, t);
        K.person({ x: 270, y: 1560, s: 1.05, coat: BLUE, coatShade: '#1f5fd0', pants: INK, hat: 'none', arm: K.POSE.point, eyes: 'n', mouth: 'o', brow: 1, look: [6, -8], sweat: seg(lt, wf, wf + 0.4), bob: Math.sin(t * 5) * 5 });
        K.pill('HOUSE LIZARD', 540, 150, 72, GRN, '#06402a', pop(lt, 0.05));
        K.pill('WHY NO FALL?!', 720, 1150, 66, RED, '#fff', pop(lt, wf - 0.05)); shade(); } });
    cue(st, 'whoosh'); cue(st + wl, 'boing', { gain: 0.5 }); cue(st + wf, 'pop', { gain: 0.6 }); }

  // 1 not glue, not suction
  { const st = cut(1), wg = Wd('glue', 1) - st, ws = Wd('suction', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 700], zoom: 0.06, note: 'glue bottle and suction cup get crossed out',
      draw(lt, d, t) { lin('#ffb02e', '#ffe27a'); rays(540, 700, 'rgba(255,255,255,.18)', t);
        const card = (y, sc, fn, label) => { if (sc <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(sc, sc); rr(-380, -230, 760, 460, 60, '#fff'); ctx.save(); ctx.translate(-150, 0); fn(); ctx.restore(); bigText(label, 165, 0, label.length > 5 ? 62 : 90, label.length > 5 ? RED : BLUE); ctx.restore(); };
        card(440, pop(lt, 0.02), () => { rr(-80, -70, 160, 230, 40, BLUE); rr(-50, -120, 100, 55, 12, '#fff'); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.strokeRect(-50, -120, 100, 55); ctx.beginPath(); ctx.moveTo(-35, -120); ctx.lineTo(0, -200); ctx.lineTo(35, -120); ctx.fillStyle = ORG; ctx.fill(); circ(0, 45, 50, '#fff'); circ(Math.sin(t * 4) * 6, 45, 20, BLUE); }, 'GLUE');
        card(960, pop(lt, ws - 0.45), () => { rr(-22, -170, 44, 190, 20, '#8a5cff'); ctx.beginPath(); ctx.ellipse(0, 100, 140, 120, 0, Math.PI, 0); ctx.fillStyle = RED; ctx.fill(); ell(0, 100, 150, 30, '#c9253d'); }, 'SUCTION');
        if (lt > wg) K.redX(390, 440, 0.7 * pop(lt, wg));
        if (lt > ws) K.redX(390, 960, 0.7 * pop(lt, ws));
        K.pill('NOT THESE!', 540, 1220, 66, RED, '#fff', pop(lt, wg)); shade(); } });
    cue(st, 'whoosh'); cue(st + wg, 'slam', { gain: 0.45 }); cue(st + ws, 'slam', { gain: 0.45 }); }

  // a toe with ridges, and a fringe of hairs
  const hairs = (x0, x1, y, len, n, t, col, w) => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, i / (n - 1)); line([[x, y], [x + Math.sin(t * 3 + i * 0.7) * 6 + 14, y - len * (0.85 + 0.15 * Math.sin(i * 7.3))]], col, w); } };

  // 2 millions of hairs
  { const st = cut(2), wt = Wd('toes', 2) - st, wm = Wd('millions', 2) - st, wh = Wd('hairs', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 700], zoom: 0.07, note: 'gecko foot, then magnifier shows a forest of hairs',
      draw(lt, d, t) { lin('#2f9bff', '#9fe0ff'); rays(540, 700, 'rgba(255,255,255,.14)', t);
        ctx.save(); ctx.translate(330, 620); const k = pop(lt, 0.02); ctx.scale(k, k);
        for (let j = -2; j <= 2; j++) { const a = -Math.PI / 2 + j * 0.62, ex = Math.cos(a) * 230, ey = Math.sin(a) * 230; line([[0, 60], [ex, ey]], LIZ, 62); circ(ex, ey, 60, LIZ); for (let r = -2; r <= 2; r++) line([[ex - 36, ey + r * 19], [ex + 36, ey + r * 19]], LIZD, 7); }
        circ(0, 70, 105, LIZ); line([[0, 100], [-90, 420]], LIZ, 110); ctx.restore();
        const m = pop(lt, wm - 0.25); if (m > 0) { ctx.save(); ctx.translate(720, 900); ctx.scale(m, m); line([[-380, -480], [-200, -240]], '#fff', 14); circ(0, 0, 320, '#fff'); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 295, 0, TAU); ctx.clip(); ctx.fillStyle = '#e8fbff'; ctx.fillRect(-300, -300, 600, 600); ctx.fillStyle = LIZ; ctx.fillRect(-300, 150, 600, 200); hairs(-300, 300, 165, 300, 36, t, LIZD, 9); hairs(-290, 290, 190, 220, 28, t + 1, '#2e7d32', 9); ctx.restore(); ctx.restore(); }
        K.pill('ITS TOES', 540, 170, 72, ORG, '#fff', pop(lt, wt - 0.1)); K.pill('MILLIONS OF HAIRS!', 540, 1260 - 40, 66, YEL, '#222', pop(lt, wh - 0.2)); shade(); } });
    cue(st, 'whoosh'); cue(st + wm, 'sparkle', { dur: 0.7, gain: 0.35 }); cue(st + wh, 'pop', { gain: 0.6 }); }

  // 3 each hair splits
  { const st = cut(3), wsp = Wd('splits', 3) - st, wh = Wd('hundreds', 3) - st, wt = Wd('tips', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 700], zoom: 0.08, note: 'one hair branches again and again into many tips',
      draw(lt, d, t) { lin('#7a5cff', '#c6b5ff'); rays(540, 650, 'rgba(255,255,255,.14)', t);
        const g = eio(seg(lt, wsp - 0.35, wh + 0.5));
        const branch = (x, y, a, len, depth, w) => { const lvl = clamp(g * 5 - (5 - depth) + 1); if (lvl <= 0) return; const ex = x + Math.cos(a) * len * lvl, ey = y + Math.sin(a) * len * lvl; line([[x, y], [ex, ey]], YEL, w); if (depth <= 1) { if (lvl >= 1) ell(ex, ey, 17, 8, '#fff'); return; } [-1, 0, 1].forEach((i) => branch(ex, ey, a + i * (0.55 - depth * 0.04) + Math.sin(t * 2 + i + depth) * 0.02, len * 0.66, depth - 1, w * 0.62)); };
        rr(440, 1080, 200, 80, 30, LIZ);
        line([[540, 1100], [540, 820]], YEL, 60); branch(540, 830, -Math.PI / 2, 230, 5, 46);
        K.pill('ONE HAIR', 540, 150, 72, BLUE, '#fff', pop(lt, 0.05));
        K.pill('HUNDREDS OF TIPS!', 540, 1220, 66, PINK, '#fff', pop(lt, wh - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wsp, 'boing', { gain: 0.4 }); cue(st + wh, 'sparkle', { dur: 0.8, gain: 0.4 }); cue(st + wt, 'pop', { gain: 0.5 }); }

  // 4 tips close to wall, weak pulls add up
  { const st = cut(4), wc = Wd('close', 4) - st, wp = Wd('pulls', 4) - st, wm = Wd('molecules', 4) - st, wa = Wd('add', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 700], zoom: 0.07, note: 'tips touch the wall, little pull arrows light up and a meter fills',
      draw(lt, d, t) { lin('#35d07f', '#d6ffc9');
        rr(-60, 250, W + 120, 220, 0, '#f3e3c3'); for (let i = 0; i < 16; i++) circ(40 + i * 68, 452, 36, '#f3e3c3');
        const up = lerp(260, 0, eio(seg(lt, 0.2, wc + 0.3)));
        [0, 1, 2, 3, 4].forEach((i) => { const x = 140 + i * 200; line([[x, 900 + up], [x, 600 + up]], LIZD, 40); line([[x, 640 + up], [x, 515 + up]], LIZD, 24); ell(x, 505 + up, 70, 20, '#2e7d32');
          if (lt > wp - 0.2) { const k = pop(lt, wp - 0.2 + i * 0.08); const b = Math.sin(t * 9 + i) * 6; [-32, 32].forEach((dx) => { line([[x + dx, 505 - 5], [x + dx, 505 - 5 - 46 * k + b]], ORG, 10); line([[x + dx - 13, 478 - 46 * k + b], [x + dx, 500 - 46 * k - 34 + b], [x + dx + 13, 478 - 46 * k + b]], ORG, 10); }); } });
        rr(-60, 880 + up, W + 120, 80, 30, LIZ);
        const f = eio(seg(lt, wm, wa + 0.6)); if (lt > wm - 0.3) { rr(140, 1010, 800, 90, 45, '#fff'); rr(150, 1020, Math.max(70, 780 * f), 70, 35, f > 0.95 ? RED : ORG); }
        K.pill('THE WALL', 540, 160, 60, ORG, '#fff', pop(lt, 0.05));
        K.pill('TINY PULLS ADD UP', 540, 1210, 64, BLUE, '#fff', pop(lt, wp)); shade(); } });
    cue(st, 'whoosh'); cue(st + wc, 'pop', { gain: 0.5 }); cue(st + wp, 'sparkle', { dur: 0.7, gain: 0.3 }); cue(st + wa, 'slam', { gain: 0.45 }); }

  // 5 peel like tape
  { const st = cut(5), wp = Wd('peels', 5) - st, wtp = Wd('tape', 5) - st, wg = Wd('go', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 700], zoom: 0.06, note: 'toe peels off the wall from the tip; a tape strip peels the same way',
      draw(lt, d, t) { lin('#ff8a1f', '#ffd9a0'); rays(540, 700, 'rgba(255,255,255,.14)', t);
        const k = eio(seg(lt, wp - 0.1, wp + 0.7));
        const strip = (y, col, ridge, kk) => { rr(60, y, 960, 70, 24, '#fff6dd'); const n = 22, pts = []; let x = 150, yy = y - 30; const flat = 720 * (1 - kk * 0.62); pts.push([x, yy], [x + flat, yy]); x += flat; let a = 0; for (let i = 1; i <= n; i++) { a = Math.min(2.4, a + kk * 0.2); x += Math.cos(a) * (720 - flat) / n; yy -= Math.sin(a) * (720 - flat) / n; pts.push([x, yy]); } line(pts, col, 62); if (ridge) circ(x, yy, 58, col); if (ridge) for (let i = 1; i < pts.length; i += 2) circ(pts[i][0], pts[i][1], 11, LIZD); };
        strip(620, LIZ, true, k);
        const k2 = eio(seg(lt, wtp - 0.45, wtp + 0.2)); if (lt > wtp - 0.45) strip(1000, BLUE, false, k2);
        K.pill('LETTING GO', 540, 160, 72, RED, '#fff', pop(lt, wg - 0.2)); K.pill('TOE', 230, 760, 56, GRN, '#06402a', pop(lt, 0.1)); if (lt > wtp - 0.45) K.pill('TAPE', 230, 1105, 56, BLUE, '#fff', pop(lt, wtp - 0.45)); K.pill('PEELS LIKE TAPE!', 540, 1225, 66, YEL, '#222', pop(lt, wtp - 0.35)); shade(); } });
    cue(st, 'whoosh'); cue(st + wp, 'slide', { dur: 0.6, gain: 0.5 }); cue(st + wtp, 'pop', { gain: 0.6 }); }

  // 6 question
  { const st = cut(6), ws = Wd('stay', 6) - st, wr = Wd('run', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 700], zoom: 0.06, note: 'A: STAY or B: RUN, tagline',
      draw(lt, d, t) { room(); lizard(540, 420, 0.7, Math.PI / 2 + Math.sin(t * 2) * 0.15, t, { look: lt > wr ? -10 : 8 });
        const run = eio(seg(lt, wr, wr + 1.2));
        K.person({ x: 300 - run * 120, y: 1150, s: 0.66, coat: BLUE, coatShade: '#1f5fd0', pants: INK, hat: 'none', arm: lt > wr ? K.POSE.cheer : K.POSE.shrug, eyes: 'n', mouth: lt > wr ? 'o' : 'smile', brow: lt > wr ? 1 : 0.2, walk: run > 0 && run < 1 ? t * 16 : 0, sweat: run, bob: Math.sin(t * 6) * 5 });
        K.pill('A: STAY', 760, 850, 74, GRN, '#06402a', pop(lt, ws - 0.15)); K.pill('B: RUN!', 760, 1010, 74, RED, '#fff', pop(lt, wr - 0.15));
        K.pill('Facts that blow your mind!', 540, 1225, 50, YEL, '#222', pop(lt, Math.min(d - 1.0, wr + 0.3))); shade(); } });
    cue(st, 'whoosh'); cue(st + ws, 'pop', { gain: 0.5 }); cue(st + wr, 'boing', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}

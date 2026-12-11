// SKYQUAKES: bright colourful shot list (English audio)
import { ctx, W, H, TAU, clamp, lerp, seg, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.26) => eob(seg(lt, t0, t0 + dur));
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', TEAL = '#12c2b3', BLUE = '#2f7bff', GRN = '#35d07f', INK = '#2b1b3d', PUR = '#7a4dff', SAND = '#ffe08a';
  const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const ell = (x, y, rx, ry, f, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const poly = (pts, f) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); };
  const line = (pts, col, w = 12) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore(); };
  const lin = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  const rays = (c0, c1, t, cx = 540, cy = 760) => { ctx.fillStyle = c0; ctx.fillRect(0, 0, W, H); ctx.fillStyle = c1; for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU + t * 0.12; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 1900, a, a + TAU / 28); ctx.fill(); } };
  const cloud = (x, y, s, col = '#fff') => [[0, 0, 60], [55, -22, 70], [120, 0, 58], [60, 18, 62]].forEach(([dx, dy, r]) => circ(x + dx * s, y + dy * s, r * s, col));
  const waves = (y, col, t, amp = 22, sp = 90) => { ctx.beginPath(); ctx.moveTo(-60, H + 60); for (let x = -60; x <= W + 60; x += 20) ctx.lineTo(x, y + Math.sin((x + t * sp) / 90) * amp); ctx.lineTo(W + 60, H + 60); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const sky = (t) => { lin('#2aa8ff', '#c9f1ff'); circ(890, 380, 100, YEL); cloud(((t * 28) % 1500) - 250, 330, 1.1); cloud(((t * 18 + 700) % 1500) - 250, 560, 0.8); };
  const shade = () => { const g = ctx.createLinearGradient(0, 1370, 0, H); g.addColorStop(0, 'rgba(5,30,70,0)'); g.addColorStop(0.35, 'rgba(5,30,70,0.5)'); g.addColorStop(1, 'rgba(5,30,70,0.75)'); ctx.fillStyle = g; ctx.fillRect(0, 1370, W, H - 1370); };
  const lab = (txt, x, y, size, col, sc = 1, rot = 0) => { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); bigText(txt, 0, 0, size, col); ctx.restore(); };


  // jet facing right
  const plane = (x, y, s, col = '#4f86ff') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly([[-170, -8], [-205, -105], [-150, -105], [-90, -18]], RED); ell(0, 0, 190, 40, col); ell(100, -22, 45, 20, '#bfeaff'); poly([[-10, 0], [70, 0], [-70, 130], [-115, 130]], RED); ctx.restore(); };
  const house = (x, y, s, col, roof) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-110, -170, 220, 170, 8, col); poly([[-145, -160], [0, -290], [145, -160]], roof); rr(-30, -90, 60, 90, 6, INK); rr(-85, -130, 40, 40, 6, '#bfeaff'); rr(45, -130, 40, 40, 6, '#bfeaff'); ctx.restore(); };
  const burst = (x, y, r, col, n = 14, rot = 0) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU + rot, q = i % 2 ? r * 0.64 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } poly(p, col); };
  const rings = (x, y, t, col, n = 4, max = 620) => { for (let i = 0; i < n; i++) { const k = (t * 0.9 + i / n) % 1; ctx.beginPath(); ctx.arc(x, y, 80 + k * max, 0, TAU); ctx.strokeStyle = col; ctx.globalAlpha = 1 - k; ctx.lineWidth = 18; ctx.stroke(); ctx.globalAlpha = 1; } };
  const town = (t, shake = 0) => { sky(t); ell(260, 1500, 760, 440, '#4ddb7c'); ell(900, 1560, 720, 450, '#2fbf67');
    const j = (i) => Math.sin(t * 55 + i * 2) * shake;
    house(230 + j(0), 1090, 1, '#ff8a9e', RED); house(540 + j(1), 1130, 1.15, '#ffe08a', ORG); house(855 + j(2), 1085, 0.95, '#c3a6ff', PUR); };

  // 0 hook: BOOM over a calm town
  { const st = cut(0), wc = Wd('clear', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.08, note: 'huge BOOM burst from frame one, houses shake',
      draw(lt, d, t) { const sh = 16 * (1 - seg(lt, 0.2, 1.8)); town(t, sh); rings(540, 560, t, '#fff');
        const k = (0.8 + 0.2 * pop(lt, 0)) * (1 + 0.03 * Math.sin(t * 14));
        burst(540, 560, 360 * k, ORG, 14, t * 0.15); burst(540, 560, 270 * k, YEL, 12, -t * 0.2); lab('BOOM!', 540, 615, 170, RED, k, -0.06);
        K.pill('FROM A CLEAR SKY?!', 540, 1215, 66, RED, '#fff', pop(lt, wc - 0.5)); shade(); } });
    cue(st, 'slam'); cue(st + 0.05, 'thud'); }

  // 1 no storm, no fire, no source
  { const st = cut(1), ws = Wd('storm', 1) - st, wf = Wd('fire', 1) - st, wn = Wd('nobody', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.06, note: 'storm and fire icons get crossed out; magnifier searches',
      draw(lt, d, t) { town(t);
        const card = (x, w, icon) => { const k = pop(lt, w - 0.25); if (k <= 0) return; ctx.save(); ctx.translate(x, 420); ctx.scale(k, k); circ(0, 0, 150, '#fff'); icon(); if (lt > w) { line([[-90, -90], [90, 90]], RED, 36); line([[90, -90], [-90, 90]], RED, 36); } ctx.restore(); };
        card(300, ws, () => { cloud(-62, -20, 0.95, '#6b76a3'); poly([[5, 20], [-30, 80], [0, 80], [-20, 125], [40, 55], [10, 55], [30, 20]], ORG); });
        card(780, wf, () => { ell(0, 25, 60, 75, ORG); poly([[-55, 0], [-10, -105], [45, 0]], ORG); ell(0, 52, 32, 42, YEL); });
        const k = pop(lt, wn - 0.2); if (k > 0) { ctx.save(); ctx.translate(540 + Math.sin(lt * 3.2) * 230, 760 + Math.cos(lt * 2.4) * 60); ctx.scale(k, k); line([[80, 80], [190, 190]], INK, 46); circ(0, 0, 130, INK); circ(0, 0, 108, '#d8f4ff'); lab('?', 0, 55, 160, PUR); ctx.restore(); }
        K.pill('NO STORM. NO FIRE.', 540, 190, 64, BLUE, '#fff', pop(lt, 0.05)); K.pill('SOURCE: NOT FOUND', 540, 1215, 62, YEL, '#222', pop(lt, wn)); shade(); } });
    cue(st, 'whoosh'); cue(st + ws, 'pop', { gain: 0.5 }); cue(st + wf, 'pop', { gain: 0.5 }); }

  // 2 Barisal guns
  { const st = cut(2), wh = Wd('hundred', 2) - st, wb = Wd('Bengal', 2) - st, wg = Wd('Barisal', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.05, note: 'river at sunset, boat, sound rings from far away',
      draw(lt, d, t) { lin('#ff8a3d', '#ffe3a1'); circ(540, 700, 190, '#fff1a8'); ell(150, 900, 420, 110, '#2f9e66'); ell(930, 905, 460, 125, '#258a58');
        waves(920, '#18a8d8', t, 14); waves(1080, '#0f8fc4', t, 18, -90);
        const bx = lerp(300, 560, seg(lt, 0, d)), by = 990 + Math.sin(t * 2.6) * 10;
        poly([[bx - 200, by - 20], [bx + 210, by - 20], [bx + 130, by + 55], [bx - 130, by + 55]], '#8a4b1f'); ell(bx - 30, by - 25, 100, 70, '#ffd23f'); rr(bx - 140, by - 25, 300, 20, 8, '#8a4b1f');
        circ(bx + 130, by - 105, 30, INK); rr(bx + 105, by - 80, 50, 70, 18, RED); line([[bx + 160, by - 90], [bx + 215, by + 60]], INK, 10);
        if (lt > wg - 0.2) { rings(880, 560, t, '#fff', 3, 260); lab('boom', 860, 585, 84, RED, pop(lt, wg - 0.1), 0.12); }
        K.pill('100+ YEARS AGO', 540, 190, 76, PUR, '#fff', pop(lt, wh - 0.15)); K.pill('BENGAL', 540, 310, 60, '#fff', INK, pop(lt, wb - 0.1)); K.pill('"BARISAL GUNS"', 540, 1215, 70, RED, '#fff', pop(lt, wg - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wg, 'thud', { gain: 0.6 }); }

  // 3 Seneca guns
  { const st = cut(3), wa = Wd('America', 3) - st, wg = Wd('Seneca', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 740], zoom: 0.06, note: 'blue lake with pine trees, booms across water',
      draw(lt, d, t) { sky(t); const tree = (x, y, s) => { rr(x - 12 * s, y - 40 * s, 24 * s, 60 * s, 4, '#6b3a1f'); [0, 1, 2].forEach((i) => poly([[x - (90 - i * 18) * s, y - (30 + i * 70) * s], [x, y - (150 + i * 70) * s], [x + (90 - i * 18) * s, y - (30 + i * 70) * s]], '#1f8f55')); };
        [[70, 900, 1], [200, 880, 0.8], [320, 905, 0.65], [800, 900, 0.7], [910, 875, 0.95], [1030, 905, 1.1]].forEach((p) => tree(...p));
        waves(900, '#18a8d8', t, 14); waves(1060, '#0f8fc4', t, 18, -90);
        rings(540, 640, t, '#fff', 3, 330); burst(540, 640, 150 * pop(lt, wg - 0.2), YEL, 12, t * 0.2); lab('BOOM', 540, 668, 70, RED, pop(lt, wg - 0.2));
        K.pill('IN AMERICA', 540, 190, 76, BLUE, '#fff', pop(lt, wa - 0.15)); K.pill('"SENECA GUNS"', 540, 1215, 70, ORG, '#fff', pop(lt, wg - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wg, 'thud', { gain: 0.6 }); }

  // 4 shallow earthquakes
  { const st = cut(4), we = Wd('earthquakes', 4) - st, wf = Wd('feel', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.05, note: 'cutaway ground: shallow crack sends waves up as sound',
      draw(lt, d, t) { lin('#7fd4ff', '#d6f4ff'); house(250, 640, 0.8, '#ff8a9e', RED); house(800, 640, 0.7, '#ffe08a', ORG);
        rr(-60, 640, W + 120, 60, 0, '#35d07f'); rr(-60, 700, W + 120, 200, 0, '#c98a4b'); rr(-60, 900, W + 120, 200, 0, '#a9663a'); rr(-60, 1100, W + 120, H, 0, '#7d4429');
        line([[430, 1010], [500, 940], [535, 980], [590, 890], [660, 860]], INK, 20);
        ctx.save(); ctx.beginPath(); ctx.rect(-60, 250, W + 120, 900); ctx.clip(); rings(540, 930, t * 1.3, YEL, 4, 560); ctx.restore();
        circ(540, 930, 34 + 8 * Math.sin(t * 16), RED);
        lab('boom!', 540, 500, 100, RED, pop(lt, we + 0.3), -0.08);
        K.pill('SMALL, SHALLOW QUAKES', 540, 190, 60, PUR, '#fff', pop(lt, we - 0.5)); K.pill('EVEN ONES YOU CAN\'T FEEL', 540, 1215, 52, '#fff', INK, pop(lt, wf - 0.6)); shade(); } });
    cue(st, 'whoosh'); cue(st + we, 'thud', { gain: 0.6 }); }

  // 5 meteors and jets
  { const st = cut(5), wm = Wd('meteors', 5) - st, wj = Wd('jets', 5) - st, ws = Wd('sound', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.05, note: 'meteor streaks, then a jet with shock cone',
      draw(lt, d, t) { lin('#4b2fd0', '#7fd4ff');
        const m = 0.12 + 0.88 * seg(lt, 0, wm + 1.0); if (m > 0) { const x = lerp(1100, 330, m), y = lerp(250, 700, m); line([[x + 260, y - 155], [x, y]], ORG, 70); line([[x + 170, y - 100], [x, y]], YEL, 40); circ(x, y, 70, '#8a4b1f'); circ(x - 18, y - 12, 18, '#6b3a1f'); }
        const j = seg(lt, wj - 0.3, d); if (j > 0) { const x = lerp(-250, 700, eio(j)), y = 940; line([[x - 420, y - 190], [x + 190, y]], 'rgba(255,255,255,.8)', 14); line([[x - 420, y + 190], [x + 190, y]], 'rgba(255,255,255,.8)', 14); plane(x, y, 1.1, '#ffd23f'); }
        K.pill('METEORS?', 540, 190, 80, ORG, '#fff', pop(lt, 0.05)); K.pill('JETS FASTER THAN SOUND', 540, 1215, 56, YEL, '#222', pop(lt, wj - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wm, 'zip', { gain: 0.4 }); cue(st + wj, 'whoosh'); cue(st + ws, 'thud', { gain: 0.5 }); }

  // 6 never explained
  { const st = cut(6), wn = Wd('never', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.08, note: 'giant question mark, stamp',
      draw(lt, d, t) { rays('#ff4f7b', '#ff6b91', t); rings(540, 700, t, '#fff'); lab('?', 540, 900 + Math.sin(t * 4) * 16, 580, YEL, pop(lt, 0.02));
        K.pill('SOME BOOMS...', 540, 220, 72, INK, '#fff', pop(lt, 0.05)); K.pill('NEVER EXPLAINED!', 540, 1180, 74, '#fff', RED, pop(lt, wn - 0.15)); shade(); } });
    cue(st, 'whoosh'); cue(st + wn, 'slam', { gain: 0.5 }); }

  // 7 question + tagline
  { const st = cut(7), wy = Wd('yes', 7) - st, wn = Wd('no', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 720], zoom: 0.04, note: 'A: YES vs B: NO, tagline',
      draw(lt, d, t) { rays('#12c2b3', '#2ad4c5', t); rings(540, 575, t, '#fff', 3, 260); burst(540, 575, 270, ORG, 14, t * 0.15); burst(540, 575, 205, YEL, 12, -t * 0.2); lab('BOOM!', 540, 612, 108, RED, 1, -0.06);
        K.pill('HEARD A MYSTERY BOOM?', 540, 190, 62, RED, '#fff', pop(lt, 0.05));
        K.pill('A: YES', 300, 960, 76, BLUE, '#fff', pop(lt, wy - 0.1)); K.pill('B: NO', 780, 960, 76, ORG, '#fff', pop(lt, wn - 0.1));
        K.pill('Facts that blow your mind!', 540, 1180, 60, YEL, '#222', pop(lt, Math.min(d - 1.4, wn + 0.05))); shade(); } });
    cue(st, 'whoosh'); cue(st + wy, 'pop', { gain: 0.5 }); cue(st + wn, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}

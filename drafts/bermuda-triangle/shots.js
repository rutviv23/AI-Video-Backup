// BERMUDA TRIANGLE: bright colourful shot list (English audio)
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

  // ship: origin = waterline centre, ~440 wide
  const ship = (x, y, s, rot = 0, hull = RED, flip = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * flip, s);
    rr(-120, -150, 190, 80, 14, '#fff'); [-90, -35, 20].forEach((a) => circ(a, -110, 17, BLUE));
    rr(-20, -230, 60, 85, 10, ORG); rr(-20, -230, 60, 24, 8, INK);
    poly([[-220, -75], [235, -75], [160, 30], [-170, 30]], hull); line([[-200, -48], [210, -48]], '#fff', 12); ctx.restore(); };
  // plane: side view facing right, origin = body centre, ~360 wide
  const plane = (x, y, s, rot = 0, col = YEL) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    poly([[-170, -10], [-205, -105], [-145, -105], [-95, -20]], ORG);
    ell(0, 0, 180, 48, col); ell(75, -34, 52, 28, '#bfeaff');
    poly([[-30, 0], [60, 0], [-20, 125], [-80, 125]], ORG);
    ell(182, 0, 12, 62, 'rgba(60,40,90,.55)'); circ(182, 0, 16, INK); ctx.restore(); };
  const tri = (pts, k, t, col = RED) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = 0.24 * k; poly(pts, col); ctx.globalAlpha = k; ctx.setLineDash([46, 30]); ctx.lineDashOffset = -t * 90; line([...pts, pts[0]], col, 18); ctx.restore(); };

  // 0 hook: ship and plane inside a flashing triangle on bright sea
  { const st = cut(0), ws = Wd('swallow', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.07, note: 'triangle over the sea, ship rocks, plane flies, big ?',
      draw(lt, d, t) { sky(t); waves(880, '#18a8d8', t, 20); waves(1010, '#0f8fc4', t, 26, -110);
        tri([[540, 330], [1010, 1130], [70, 1130]], 1, t);
        ship(520, 960 + Math.sin(t * 3) * 18, 1.05, Math.sin(t * 2.4) * 0.07);
        plane(lerp(250, 720, seg(lt, 0, d)), 640 + Math.sin(t * 4) * 18, 0.8, 0.04);
        lab('?', 540, 560, 210, YEL, pop(lt, ws - 0.1) * (1 + 0.05 * Math.sin(t * 8)));
        K.pill('BERMUDA TRIANGLE', 540, 200, 74, RED, '#fff', pop(lt, 0)); K.pill('DO SHIPS VANISH?', 540, 1215, 72, YEL, '#222', pop(lt, 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + ws, 'boing', { gain: 0.5 }); }

  // 1 simple map
  { const st = cut(1), wm = Wd('Miami', 1) - st, wb = Wd('Bermuda', 1) - st, wp = Wd('Puerto', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 740], zoom: 0.06, note: 'simple map: Miami, Bermuda, Puerto Rico, triangle draws',
      draw(lt, d, t) { lin('#22b5e8', '#7fe3f5');
        for (let i = 0; i < 22; i++) { const x = (i * 263 + t * 30) % 1180 - 50, y = 340 + (i * 197) % 960; line([[x, y], [x + 22, y - 10], [x + 44, y]], 'rgba(255,255,255,.55)', 7); }
        // land (sketch map)
        poly([[-60, 260], [200, 260], [190, 520], [270, 700], [300, 860], [255, 900], [205, 850], [150, 700], [90, 610], [-60, 590]], SAND);
        ell(330, 1060, 190, 38, GRN, 0.22); ell(600, 1115, 95, 34, GRN, 0.05);
        const M = [262, 852], B = [850, 450], P = [780, 1120];
        ell(P[0], P[1], 66, 28, GRN);
        tri([M, B, P], eio(seg(lt, wm, wp + 0.3)), t);
        [[M, 'MIAMI', wm, 250, 760], [B, 'BERMUDA', wb, 820, 350], [P, 'PUERTO RICO', wp, 780, 1220]].forEach(([q, n, w, lx, ly]) => { const k = pop(lt, w - 0.1); circ(q[0], q[1], 30 * k, '#fff'); circ(q[0], q[1], 19 * k, RED); K.pill(n, lx, ly, 52, '#fff', INK, k); });
        K.pill('A PATCH OF OCEAN', 540, 190, 70, BLUE, '#fff', pop(lt, 0.05)); shade(); } });
    cue(st, 'whoosh'); [wm, wb, wp].forEach((w) => cue(st + w, 'pop', { gain: 0.5 })); }

  // 2 1945 training flight
  { const st = cut(2), wn = Wd('Navy', 2) - st, wl = Wd('lost', 2) - st, wt = Wd('training', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 720], zoom: 0.05, note: 'five planes in formation fly into cloud, compass spins',
      draw(lt, d, t) { lin('#ff9a3d', '#ffe3a1'); circ(180, 420, 110, '#fff3b0'); waves(1130, '#1596c8', t, 18);
        const fly = lerp(-60, 330, seg(lt, 0, d));
        [[420, 620], [270, 520], [270, 720], [110, 440], [110, 800]].forEach(([x, y], i) => plane(x + fly, y + Math.sin(t * 4 + i) * 12, 0.5, 0, '#4f86ff'));
        const c = eio(seg(lt, wl - 0.2, wl + 0.8)); if (c > 0) { ctx.save(); ctx.globalAlpha = 0.95 * c; cloud(lerp(1200, 740, c), 560, 2.1); cloud(lerp(1250, 800, c), 780, 1.9); ctx.restore(); }
        ctx.save(); ctx.translate(540, 990); const k = pop(lt, wl - 0.1); ctx.scale(k, k); circ(0, 0, 130, INK); circ(0, 0, 112, '#fff'); [['N', 0, -64], ['S', 0, 94], ['W', -80, 16], ['E', 80, 16]].forEach(([n, x, y]) => lab(n, x, y, 44, INK)); ctx.rotate((lt - wl) * 7); poly([[0, -52], [20, 0], [-20, 0]], RED); poly([[0, 52], [20, 0], [-20, 0]], BLUE); circ(0, 0, 14, INK); ctx.restore();
        K.pill('1945', 540, 195, 100, RED, '#fff', pop(lt, 0.15)); K.pill('5 NAVY PLANES', 540, 315, 58, BLUE, '#fff', pop(lt, wn - 0.15)); K.pill('TRAINING FLIGHT', 540, 1215, 62, '#fff', INK, pop(lt, wt - 0.15)); shade(); } });
    cue(st, 'whoosh'); cue(st + wn, 'pop', { gain: 0.5 }); cue(st + wl, 'tock', { gain: 0.5 }); }

  // 3 the name and the legend
  { const st = cut(3), wn = Wd('named', 3) - st, wg = Wd('legend', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 750], zoom: 0.06, note: 'magazine page spins in with the new name; legend grows as copies',
      draw(lt, d, t) { rays('#7a4dff', '#8f68ff', t);
        const mag = (x, y, s, rot, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(-270, -360, 540, 720, 28, col); rr(-240, -330, 480, 660, 16, '#fff8e6');
          lab('THE', 0, -225, 70, INK); lab('BERMUDA', 0, -135, 88, RED); lab('TRIANGLE', 0, -45, 88, RED);
          tri([[0, 20], [165, 275], [-165, 275]], 1, t, BLUE); ship(0, 210, 0.36); ctx.restore(); };
        const g = eio(seg(lt, wg - 1.0, wg - 0.4));
        if (g > 0) { mag(540 - 350 * g, 800, 0.85, -0.22 * g, TEAL); mag(540 + 350 * g, 800, 0.85, 0.22 * g, ORG); }
        const k = pop(lt, 0.1, 0.5); mag(540, 750, 1.22 * k * (1 + 0.04 * g), (1 - eio(seg(lt, 0.1, 0.7))) * 2.6 - 0.03, PUR);
        K.pill('A WRITER, 1964', 540, 200, 70, YEL, '#222', pop(lt, wn - 0.3)); K.pill('THE LEGEND GREW!', 540, 1215, 66, RED, '#fff', pop(lt, wg - 0.5)); shade(); } });
    cue(st, 'whoosh'); cue(st + wn, 'pop', { gain: 0.5 }); cue(st + wg, 'boing', { gain: 0.5 }); }

  // 4 the twist
  { const st = cut(4), we = Wd('experts', 4) - st, wv = Wd('vanish', 4) - st, wb = Wd('busy', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.05, note: 'THE TWIST; two seas side by side balance equally',
      draw(lt, d, t) { if (lt < we - 0.5) { rays('#ff4f7b', '#ff6b91', t); lab('!', 540, 960, 560, YEL, pop(lt, 0.02) * (1 + 0.04 * Math.sin(t * 9))); K.pill('THE TWIST', 540, 280, 110, INK, '#fff', pop(lt, 0.05)); }
        else { const l2 = lt - (we - 0.5); lin('#2fd08a', '#d6ffe6');
          const card = (x, title, col, i) => { const k = pop(l2, 0.1 + i * 0.15); ctx.save(); ctx.translate(x, 700); ctx.scale(k, k); rr(-235, -300, 470, 600, 40, '#fff'); ctx.save(); ctx.beginPath(); ctx.roundRect(-215, -280, 430, 560, 28); ctx.clip(); rr(-215, -280, 430, 560, 0, '#bfeaff'); ctx.save(); ctx.translate(-540, 0); waves(40, '#18a8d8', t + i, 16); ctx.restore(); ship(0, 60 + Math.sin(t * 3 + i * 2) * 12, 0.7, Math.sin(t * 2 + i) * 0.05, col); if (i === 0) tri([[0, -210], [180, 170], [-180, 170]], 1, t); ctx.restore(); lab(title, 0, 255, 46, '#fff'); ctx.restore(); };
          card(285, 'THE TRIANGLE', RED, 0); card(795, 'OTHER BUSY SEAS', PUR, 1);
          const eq = pop(lt, wv); circ(540, 560, 80 * eq, YEL); if (eq > 0) { rr(540 - 40 * eq, 560 - 30 * eq, 80 * eq, 18 * eq, 8, INK); rr(540 - 40 * eq, 560 + 12 * eq, 80 * eq, 18 * eq, 8, INK); }
          K.pill('U.S. OCEAN EXPERTS (NOAA)', 540, 210, 52, BLUE, '#fff', pop(l2, 0.05)); K.pill('NO MORE VANISHINGS', 540, 1090, 66, RED, '#fff', pop(lt, wv)); K.pill('THAN OTHER BUSY SEAS', 540, 1215, 54, '#fff', INK, pop(lt, wb - 0.2)); }
        shade(); } });
    cue(st, 'slam', { gain: 0.45 }); cue(st + we - 0.5, 'whoosh'); cue(st + wv, 'sparkle', { dur: 0.7, gain: 0.3 }); }

  // 5 crowded, storms, Gulf Stream
  { const st = cut(5), wc = Wd('crowded', 5) - st, ws = Wd('storms', 5) - st, wg = Wd('Gulf', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.05, note: 'many ships and planes, then storm clouds, then a fast current',
      draw(lt, d, t) { const storm = eio(seg(lt, ws - 0.3, ws + 0.1)); sky(t); if (storm > 0) { ctx.save(); ctx.globalAlpha = storm * 0.75; lin('#4a5a9a', '#8fb0d8'); ctx.restore(); }
        waves(780, '#18a8d8', t, 18 + 22 * storm); waves(960, '#0f8fc4', t, 24 + 20 * storm, -120);
        [[220, 830, 0.55, RED, 1], [800, 800, 0.45, PUR, -1], [520, 960, 0.7, ORG, 1], [160, 1080, 0.45, GRN, 1], [900, 1050, 0.55, RED, -1]].forEach(([x, y, s, col, f], i) => { const k = pop(lt, wc - 0.35 + i * 0.1); if (k > 0) ship(x + Math.sin(t + i) * 25, y + Math.sin(t * 3 + i) * (12 + 16 * storm), s * k, Math.sin(t * 2.5 + i) * (0.04 + 0.1 * storm), col, f); });
        plane(((lt * 220) % 1400) - 150, 450, 0.45); plane(1230 - ((lt * 170 + 500) % 1400), 640, 0.35, Math.PI * 0, '#ff9ec0');
        if (storm > 0) { ctx.save(); ctx.globalAlpha = storm; cloud(80, 390, 1.9, '#5c668f'); cloud(640, 380, 2.1, '#6b76a3'); if (Math.sin(t * 9) > 0.2) poly([[800, 450], [730, 600], [790, 600], [730, 750], [880, 560], [815, 560], [870, 450]], YEL); ctx.restore(); }
        const g = eio(seg(lt, wg - 0.2, wg + 0.3)); if (g > 0) { ctx.save(); ctx.globalAlpha = g; ctx.setLineDash([70, 40]); ctx.lineDashOffset = -t * 520; line([[-60, 1170], [300, 1090], [650, 920], [1140, 840]], YEL, 46); ctx.setLineDash([]); poly([[960, 780], [1070, 850], [975, 930]], YEL); ctx.restore(); }
        K.pill('CROWDED', 215, 200, 56, ORG, '#fff', pop(lt, wc - 0.1)); K.pill('BIG STORMS', 745, 200, 56, PUR, '#fff', pop(lt, ws - 0.15)); K.pill('FAST GULF STREAM', 540, 1215, 62, YEL, '#222', pop(lt, wg - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wc, 'pop', { gain: 0.5 }); cue(st + ws, 'thud', { gain: 0.5 }); cue(st + wg, 'whoosh'); }

  // 6 question + tagline
  { const st = cut(6), wy = Wd('yes', 6) - st, wn = Wd('no', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 720], zoom: 0.04, note: 'A: YES vs B: NO, tagline',
      draw(lt, d, t) { rays('#12c2b3', '#2ad4c5', t);
        ctx.save(); ctx.beginPath(); ctx.arc(540, 575, 285, 0, TAU); ctx.fillStyle = '#c9f1ff'; ctx.fill(); ctx.clip(); circ(690, 430, 70, YEL); waves(660, '#18a8d8', t, 18); ship(540 + Math.sin(t * 1.5) * 40, 670 + Math.sin(t * 3) * 14, 0.9, Math.sin(t * 2.4) * 0.06); ctx.restore();
        ctx.beginPath(); ctx.arc(540, 575, 285, 0, TAU); ctx.strokeStyle = '#fff'; ctx.lineWidth = 26; ctx.stroke();
        K.pill('WOULD YOU SAIL IT?', 540, 190, 70, RED, '#fff', pop(lt, 0.05));
        K.pill('A: YES', 300, 960, 76, BLUE, '#fff', pop(lt, wy - 0.1)); K.pill('B: NO', 780, 960, 76, ORG, '#fff', pop(lt, wn - 0.1));
        K.pill('Facts that blow your mind!', 540, 1180, 60, YEL, '#222', pop(lt, Math.min(d - 1.4, wn + 0.05))); shade(); } });
    cue(st, 'whoosh'); cue(st + wy, 'pop', { gain: 0.5 }); cue(st + wn, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}

// WHY DO CARS ROLL UPHILL AT LADAKH'S MAGNETIC HILL? bright colourful shot list (English audio)
import { ctx, C, W, H, TAU, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.26) => eob(seg(lt, t0, t0 + dur));
  const hash = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', TEAL = '#12c2b3', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff6bd6', FUR = '#ff9d2e', CREAM = '#fff1d6';
  const circ = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const rr = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const lin = (c0, c1, y0 = 0, y1 = H) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); };
  const cloud = (x, y, s) => [[0, 0, 60], [55, -22, 70], [120, 0, 58], [60, 18, 62]].forEach(([dx, dy, r]) => circ(x + dx * s, y + dy * s, r * s, 'rgba(255,255,255,.95)'));
  const shade = () => { const g = ctx.createLinearGradient(0, 1380, 0, H); g.addColorStop(0, 'rgba(25,10,70,0)'); g.addColorStop(0.35, 'rgba(25,10,70,0.5)'); g.addColorStop(1, 'rgba(25,10,70,0.75)'); ctx.fillStyle = g; ctx.fillRect(0, 1380, W, H - 1380); };
  const sky = (t) => { lin('#2aa8ff', '#c9f1ff', 0, 1400); circ(880, 260, 110, YEL); circ(880, 260, 150, 'rgba(255,210,63,.25)');
    cloud(((t * 18) % 1500) - 250, 420, 1.2); cloud(((t * 11 + 700) % 1500) - 250, 760, 0.9);
    ctx.fillStyle = '#4ddb7c'; ctx.beginPath(); ctx.ellipse(300, 1500, 900, 240, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#2fbf67'; ctx.beginPath(); ctx.ellipse(900, 1560, 800, 220, 0, 0, TAU); ctx.fill(); };
  const stripes = (c0, c1, t) => { ctx.fillStyle = c0; ctx.fillRect(0, 0, W, H); ctx.fillStyle = c1; for (let i = -2; i < 12; i++) { ctx.beginPath(); const x = i * 200 + ((t * 40) % 200); ctx.moveTo(x, 0); ctx.lineTo(x + 100, 0); ctx.lineTo(x - 500 + 100, H); ctx.lineTo(x - 500, H); ctx.fill(); } };
  const tri = (x1, y1, x2, y2, x3, y3, f) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); };
  const lab = (txt, x, y, size, col, sc = 1, rot = 0) => { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); bigText(txt, 0, 0, size, col); ctx.restore(); };
  const curved = (x, y, r, a0, a1, col, w = 18, p = 1) => { if (p <= 0) return; const a = lerp(a0, a1, p); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, a0, a, a1 < a0); ctx.stroke();
    ctx.translate(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.rotate(a + (a1 > a0 ? Math.PI / 2 : -Math.PI / 2)); ctx.beginPath(); ctx.moveTo(w * 1.6, 0); ctx.lineTo(-w * 1.2, -w * 1.4); ctx.lineTo(-w * 1.2, w * 1.4); ctx.closePath(); ctx.fill(); ctx.restore(); };


  const poly = (pts, f) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); };
  const line = (x1, y1, x2, y2, col, w = 12, dash = []) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
  const arrow = (x1, y1, x2, y2, col, w = 24, p = 1) => { if (p <= 0) return; const x = lerp(x1, x2, p), y = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1); line(x1, y1, x, y, col, w);
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); tri(w * 2.2, 0, -w * 0.6, -w * 1.7, -w * 0.6, w * 1.7, col); ctx.restore(); };
  // car: origin = ground under the middle, faces right
  const car = (x, y, s, o = {}) => { const { rot = 0, col = RED, spin = 0, face = 'wide' } = o; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(0, 4, 190, 18, 0, 0, TAU); ctx.fill();
    rr(-110, -200, 210, 110, 46, col); rr(-180, -135, 360, 100, 42, col);
    rr(-86, -178, 76, 62, 16, '#cdeeff'); rr(8, -178, 70, 62, 16, '#cdeeff');
    circ(26, -147, 11, '#1b1410'); circ(58, -147, 11, '#1b1410'); circ(29, -151, 4, '#fff'); circ(61, -151, 4, '#fff');
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); if (face === 'wide') ctx.arc(130, -80, 13, 0, TAU); else ctx.arc(125, -92, 24, 0.3, 2.4); ctx.stroke();
    circ(168, -105, 17, YEL); circ(-172, -105, 13, '#ffb3b3');
    [-105, 108].forEach((wx) => { circ(wx, -38, 48, '#2b2340'); circ(wx, -38, 22, '#e9ecff'); ctx.save(); ctx.translate(wx, -38); ctx.rotate(spin); rr(-22, -4, 44, 8, 4, '#7a74a8'); rr(-4, -22, 8, 44, 4, '#7a74a8'); ctx.restore(); });
    ctx.restore(); };
  const mountain = (x, base, w, h, col, snow = true) => { tri(x - w / 2, base, x, base - h, x + w / 2, base, col); if (snow) poly([[x - w * 0.13, base - h * 0.74], [x, base - h], [x + w * 0.13, base - h * 0.74], [x + w * 0.06, base - h * 0.79], [x, base - h * 0.72], [x - w * 0.06, base - h * 0.8]], '#fff'); };
  const ladakh = (t) => { lin('#1e9bff', '#bfeaff', 0, 1100); circ(900, 330, 90, YEL); circ(900, 330, 130, 'rgba(255,210,63,.25)'); cloud(((t * 18) % 1500) - 250, 430, 0.9);
    mountain(160, 1080, 760, 520, '#b9774a'); mountain(860, 1080, 820, 600, '#a8663f'); mountain(520, 1080, 700, 400, '#d6965c');
    ctx.fillStyle = '#e9b36b'; ctx.fillRect(0, 1060, W, H - 1060); };
  // the road as the eye sees it: climbing away to the right
  const RY = (x) => 1150 - (x - 100) * 0.25, ANG = Math.atan(-0.25);
  const slopeRoad = () => { poly([[-200, RY(-200)], [1300, RY(1300)], [1300, RY(1300) + 120], [-200, RY(-200) + 120]], '#4a4663');
    for (let x = -150; x < 1300; x += 160) line(x, RY(x) + 60, x + 80, RY(x + 80) + 60, YEL, 10);
    poly([[-200, RY(-200) + 120], [1300, RY(1300) + 120], [1300, 1920], [-200, 1920]], '#d99a55'); };

  // 0 hook
  { const st = cut(0), wl = Wd('ladakh', 0) - st, wup = Wd('uphill', 0) - st, wall = Wd('all', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 850], zoom: 0.1, note: 'red car rolls up the road by itself in Ladakh',
      draw(lt, d, t) { ladakh(t); slopeRoad(); const x = lerp(280, 790, eio(seg(lt, 0.1, d)) * 0.7 + 0.3 * seg(lt, 0.1, d)); car(x, RY(x) + 20, 1.05, { rot: ANG, spin: x / 30 });
        arrow(300, 760, 780, 640, YEL, 24, eo(seg(lt, wup - 0.4, wup + 0.2)));
        K.pill('ROLLING UPHILL?!', 540, 200, 76, RED, '#fff', pop(lt, 0.05)); K.pill('LADAKH, INDIA', 540, 350, 56, BLUE, '#fff', pop(lt, wl));
        if (lt > wall - 0.1) K.pill('NO ENGINE PUSH!', 540, 490, 54, YEL, '#222', pop(lt, wall)); shade(); } });
    cue(st, 'whoosh'); cue(st + wup, 'boing', { gain: 0.5 }); cue(st + wall, 'pop', { gain: 0.5 }); }

  // 1 neutral
  { const st = cut(1), wleh = Wd('leh', 1) - st, wn = Wd('neutral', 1) - st, wc = Wd('creeping', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 850], zoom: 0.08, note: 'gear knob to N, car in painted box starts creeping',
      draw(lt, d, t) { ladakh(t); slopeRoad(); const go = Math.pow(seg(lt, wc - 0.1, d + 0.2), 1.6); const x = 420 + go * 360;
        ctx.save(); ctx.translate(420, RY(420) + 20); ctx.rotate(ANG); ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.setLineDash([30, 20]); ctx.strokeRect(-220, -14, 440, 90); ctx.restore();
        car(x, RY(x) + 20, 0.95, { rot: ANG, spin: x / 28 });
        const a = pop(lt, wn - 0.35); if (a > 0) { ctx.save(); ctx.translate(540, 590); ctx.scale(a, a); circ(0, 0, 170, '#fff'); circ(0, 0, 145, '#2b2340');
          const k = eio(seg(lt, wn - 0.2, wn + 0.15)); line(0, 100, lerp(70, 0, k), lerp(-40, 0, k), '#c9c4ea', 26); circ(lerp(70, 0, k), lerp(-40, -5, k), 76, GRN);
          ctx.font = '900 100px Inter'; ctx.fillStyle = '#06402a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('N', lerp(70, 0, k), lerp(-40, -2, k)); ctx.restore(); }
        K.pill('NEAR LEH', 540, 200, 80, ORG, '#fff', pop(lt, wleh - 0.1)); K.pill('NEUTRAL GEAR', 540, 350, 58, GRN, '#06402a', pop(lt, wn));
        if (lt > wc - 0.1) K.pill('IT CREEPS UP!', 540, 1235, 60, RED, '#fff', pop(lt, wc)); shade(); } });
    cue(st, 'whoosh'); cue(st + wn, 'pop', { gain: 0.6 }); cue(st + wc, 'boing', { gain: 0.5 }); }

  // 2 giant magnet? nope
  { const st = cut(2), wm = Wd('magnet', 2) - st, wno = Wd('nope', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'giant horseshoe magnet in mountain pulling car, then crossed out',
      draw(lt, d, t) { lin('#7a5cff', '#ff8ad4', 0, H); mountain(540, 1330, 1250, 900, '#a8663f');
        const a = pop(lt, wm - 0.45), gone = eio(seg(lt, wno, wno + 0.3));
        ctx.save(); ctx.translate(540, 700 + Math.sin(t * 5) * 8); ctx.scale(a, a); ctx.lineWidth = 110; ctx.strokeStyle = RED; ctx.beginPath(); ctx.arc(0, 0, 170, Math.PI, 0); ctx.stroke(); rr(-225, -2, 110, 130, 0, RED); rr(115, -2, 110, 130, 0, RED); rr(-225, 125, 110, 70, 8, '#e9ecff'); rr(115, 125, 110, 70, 8, '#e9ecff'); ctx.restore();
        if (a > 0.5 && gone < 0.5) for (let i = 0; i < 3; i++) { const k = (lt * 1.2 + i / 3) % 1; ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = YEL; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(540, 840, 330 - k * 220, 0.5, Math.PI - 0.5); ctx.stroke(); ctx.restore(); }
        car(540, 1220, 0.7, { face: gone > 0.5 ? 'happy' : 'wide' });
        K.pill('GIANT MAGNET?', 540, 220, 78, YEL, '#222', pop(lt, wm - 0.2));
        if (lt > wno - 0.05) { K.redX(540, 780, 1.15 * pop(lt, wno - 0.05), 1); K.pill('NOPE!', 540, 390, 110, RED, '#fff', pop(lt, wno)); } shade(); } });
    cue(st, 'whoosh'); cue(st + wm, 'zip', { gain: 0.5 }); cue(st + wno, 'slam', { gain: 0.6 }); }

  // 3 trick on your eyes: scene tips to show it really goes down
  { const st = cut(3), wt = Wd('trick', 3) - st, wth = Wd('that', 3) - st, wd = Wd('downhill', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 850], zoom: 0.06, note: 'big eye, then road tips over: really downhill',
      draw(lt, d, t) { lin('#12c2b3', '#c4f7e0', 0, H);
        const k = eio(seg(lt, wth + 0.2, wd + 0.15)); const ang = lerp(-0.22, 0.2, k);
        ctx.save(); ctx.translate(540, 940); ctx.rotate(ang); rr(-800, 0, 1600, 100, 0, '#4a4663'); for (let x = -760; x < 760; x += 160) rr(x, 44, 80, 12, 6, YEL); rr(-800, 100, 1600, 900, 0, '#d99a55');
        const cx = lerp(-180, 230, seg(lt, 0.2, d)); car(cx, 8, 0.9, { spin: cx / 28 }); ctx.restore();
        if (k > 0.05) { line(60, 940, 1020, 940, '#fff', 10, [30, 24]); }
        const e = pop(lt, 0.05) * (1 - eio(seg(lt, wth - 0.1, wth + 0.2))); if (e > 0) { ctx.save(); ctx.translate(540, 470); ctx.scale(e, e); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-230, 0); ctx.quadraticCurveTo(0, -190, 230, 0); ctx.quadraticCurveTo(0, 190, -230, 0); ctx.fill(); circ(Math.sin(t * 5) * 30, 0, 80, BLUE); circ(Math.sin(t * 5) * 30, 0, 40, '#1b1410'); circ(Math.sin(t * 5) * 30 + 22, -24, 18, '#fff'); ctx.restore(); }
        K.pill('A TRICK ON YOUR EYES', 540, 200, 62, PINK, '#fff', pop(lt, wt - 0.2));
        if (lt > wth) K.pill(k > 0.8 ? 'REALLY: DOWNHILL!' : 'LOOK AGAIN...', 540, 380, 66, k > 0.8 ? RED : YEL, k > 0.8 ? '#fff' : '#222', pop(lt, k > 0.8 ? wd : wth));
        if (k > 0.8) { arrow(330, 1100, 760, 1195, RED, 22, eo(seg(lt, wd, wd + 0.4))); K.pill('TRUE LEVEL', 190, 870, 36, '#fff', '#222', 1); } shade(); } });
    cue(st, 'whoosh'); cue(st + wt, 'pop', { gain: 0.5 }); cue(st + wth + 0.2, 'slide', { dur: 0.8, gain: 0.5 }); cue(st + wd, 'slam', { gain: 0.5 }); }

  // 4 hidden horizon, brain guesses wrong
  { const st = cut(4), wh = Wd('horizon', 4) - st, wb = Wd('brain', 4) - st, wl = Wd('level', 4) - st, ww = Wd('wrong', 4) - st;
    add({ id: 'S05A', at: st, cam: [540, 780], zoom: 0.08, note: 'mountains rise and hide the dashed horizon line',
      draw(lt, d, t) { lin('#2f7bff', '#bfeaff', 0, 1100); ctx.fillStyle = '#e9b36b'; ctx.fillRect(0, 900, W, H - 900);
        const up = eob(seg(lt, 0.1, 0.8)); mountain(180, 1180, 780, 700 * up, '#b9774a'); mountain(850, 1180, 860, 780 * up, '#a8663f'); mountain(540, 1180, 640, 520 * up, '#d6965c');
        if (lt > wh - 0.3) { ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 8); line(40, 900, 40 + 1000 * eo(seg(lt, wh - 0.3, wh + 0.3)), 900, '#fff', 16, [40, 28]); ctx.restore(); }
        K.pill('MOUNTAINS IN THE WAY', 540, 200, 60, ORG, '#fff', pop(lt, 0.2)); K.pill('TRUE HORIZON: HIDDEN', 540, 360, 56, RED, '#fff', pop(lt, wh - 0.1));
        if (lt > wh) { circ(540, 900, 100 * pop(lt, wh), '#fff'); ctx.font = '900 130px Inter'; ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (pop(lt, wh) > 0.8) ctx.fillText('?', 540, 908); } shade(); } });
    cue(st, 'whoosh'); cue(st + wh, 'pop', { gain: 0.6 });
    const s2 = st + wb - 0.45;
    add({ id: 'S05B', at: s2, cam: [540, 800], zoom: 0.08, note: 'diagram: true level, brain guess tilted, road between looks uphill',
      draw(lt, d, t) { const off = s2 - st, b = wb - off, l = wl - off, w = ww - off; lin('#ffd23f', '#ff9a3c', 0, H);
        const x0 = 90, y0 = 720, X = 990;
        // brain
        const a = pop(lt, b - 0.2); if (a > 0) { ctx.save(); ctx.translate(540, 430); ctx.scale(a * (1 + 0.04 * Math.sin(t * 6)), a); [[-80, 0, 80], [0, -40, 95], [85, 0, 80], [-35, 45, 70], [45, 45, 70]].forEach(([dx, dy, r]) => circ(dx, dy, r, PINK));
          circ(-35, 5, 20, '#fff'); circ(45, 5, 20, '#fff'); circ(-31, 8, 10, '#1b1410'); circ(49, 8, 10, '#1b1410'); ctx.strokeStyle = '#7a1f63'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(5, 62, 22, lt > w ? 3.5 : 0.3, lt > w ? 5.9 : 2.8); ctx.stroke(); ctx.restore(); }
        line(x0, y0, X, y0, '#fff', 14, [36, 26]); K.pill('TRUE LEVEL', 840, 665, 38, '#fff', '#222', 1);
        const g = eio(seg(lt, l - 0.4, l + 0.2)); if (g > 0) { line(x0, y0, X, y0 + 340 * g, RED, 18); if (g > 0.9) K.pill('BRAIN\'S "LEVEL"', 780, 1110, 40, RED, '#fff', pop(lt, l + 0.1)); }
        line(x0, y0, X, y0 + 160, '#2b2340', 38); K.pill('REAL ROAD', 215, 640, 38, '#2b2340', '#fff', 1);
        const cx = lerp(300, 560, seg(lt, 0, d)); car(cx, y0 + (cx - x0) * 0.178 - 18, 0.55, { rot: Math.atan(0.178), spin: cx / 18 });
        K.pill('YOUR BRAIN GUESSES', 540, 200, 62, BLUE, '#fff', pop(lt, b - 0.2));
        if (lt > w - 0.1) { K.pill('IT FEELS LIKE UPHILL!', 540, 1230, 54, YEL, '#222', pop(lt, w)); } shade(); } });
    cue(s2, 'whoosh'); cue(st + wl, 'pop', { gain: 0.5 }); cue(st + ww, 'slam', { gain: 0.5 }); }

  // 5 tabletop models
  { const st = cut(5), ws = Wd('scientists', 5) - st, wil = Wd('illusion', 5) - st, wm = Wd('tabletop', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 820], zoom: 0.1, note: 'lab table with model road, ball, painted horizon board moves',
      draw(lt, d, t) { stripes('#35d07f', '#2fbf67', t);
        rr(130, 440, 820, 420, 30, '#bfeaff'); const hy = 660 + Math.sin(t * 2.2) * 55; mountain(330, 860, 420, 260, '#b9774a'); mountain(760, 860, 440, 300, '#a8663f'); line(150, hy, 930, hy, '#fff', 10, [28, 20]);
        rr(80, 900, 920, 50, 20, '#8a4b36'); rr(150, 945, 50, 300, 16, '#6e3a29'); rr(880, 945, 50, 300, 16, '#6e3a29');
        poly([[160, 900], [920, 900], [920, 835], [160, 880]], '#4a4663');
        const k = (lt * 0.42) % 1, bx = lerp(220, 860, k); circ(bx, lerp(877, 835, k) - 34, 34, RED); circ(bx - 10, lerp(877, 835, k) - 46, 10, '#fff');
        K.pill('SCIENTISTS TESTED IT', 540, 200, 60, BLUE, '#fff', pop(lt, ws)); K.pill('ILLUSION RECREATED!', 540, 350, 58, RED, '#fff', pop(lt, wil)); K.pill('TABLETOP MODELS, 2003', 540, 1130, 52, YEL, '#222', pop(lt, wm - 0.2)); shade(); } });
    cue(st, 'whoosh'); cue(st + wil, 'sparkle', { dur: 0.8 }); cue(st + wm, 'pop', { gain: 0.5 }); }

  // 6 question + tagline
  { const st = cut(6), we = Wd('eyes', 6) - st, wsp = Wd('spirit', 6) - st, wtl = Wd('tell', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.06, note: 'A: MY EYES vs B: SPIRIT LEVEL, tagline',
      draw(lt, d, t) { ladakh(t); slopeRoad(); const x = lerp(250, 800, seg(lt, 0, d)); car(x, RY(x) + 20, 0.6, { rot: ANG, spin: x / 18, face: 'happy' });
        K.pill('WHAT WOULD YOU TRUST?', 540, 200, 58, RED, '#fff', pop(lt, 0.05));
        K.pill('A: MY EYES', 540, 400, 70, GRN, '#06402a', pop(lt, we - 0.1)); K.pill('B: A SPIRIT LEVEL', 540, 550, 66, BLUE, '#fff', pop(lt, wsp - 0.1));
        const a = pop(lt, wsp); if (a > 0) { ctx.save(); ctx.translate(540, 700); ctx.scale(a, a); rr(-220, -45, 440, 90, 22, YEL); rr(-80, -26, 160, 52, 26, '#d8ffd0'); circ(Math.sin(t * 3) * 34, 0, 20, '#fff'); line(-28, -24, -28, 24, '#222', 4); line(28, -24, 28, 24, '#222', 4); ctx.restore(); }
        K.pill('Facts that blow your mind!', 540, 1220, 50, YEL, '#222', pop(lt, Math.min(d - 1.0, wtl))); shade(); } });
    cue(st, 'whoosh'); cue(st + we, 'pop', { gain: 0.5 }); cue(st + wsp, 'pop', { gain: 0.5 }); cue(st + wtl, 'sparkle', { dur: 0.6, gain: 0.2 }); }

  return { shots: S, cues: CUES };
}

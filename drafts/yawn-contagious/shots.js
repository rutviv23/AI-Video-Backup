// WHY ARE YAWNS CONTAGIOUS? bright colourful shot list (English audio)
import { ctx, W, H, TAU, clamp, lerp, seg, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.26) => eob(seg(lt, t0, t0 + dur));
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', TEAL = '#12c2b3', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff6bd6', INK = '#2b1b3d', PUR = '#7a4dff';
  const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const ell = (x, y, rx, ry, f, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const line = (pts, col, w = 12) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore(); };
  const lin = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  const rays = (c0, c1, t, cx = 540, cy = 760) => { ctx.fillStyle = c0; ctx.fillRect(0, 0, W, H); ctx.fillStyle = c1; for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU + t * 0.12; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 1900, a, a + TAU / 28); ctx.fill(); } };
  const cloud = (x, y, s) => [[0, 0, 60], [55, -22, 70], [120, 0, 58], [60, 18, 62]].forEach(([dx, dy, r]) => circ(x + dx * s, y + dy * s, r * s, '#fff'));
  const sky = (t) => { lin('#2aa8ff', '#c9f1ff'); circ(900, 240, 100, YEL); cloud(((t * 28) % 1500) - 250, 430, 1.2); cloud(((t * 18 + 700) % 1500) - 250, 800, 0.9); ell(250, 1560, 850, 260, '#4ddb7c'); ell(950, 1640, 800, 260, '#2fbf67'); };
  const shade = () => { const g = ctx.createLinearGradient(0, 1370, 0, H); g.addColorStop(0, 'rgba(25,10,70,0)'); g.addColorStop(0.35, 'rgba(25,10,70,0.5)'); g.addColorStop(1, 'rgba(25,10,70,0.75)'); ctx.fillStyle = g; ctx.fillRect(0, 1370, W, H - 1370); };
  const lab = (txt, x, y, size, col, sc = 1, rot = 0) => { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); bigText(txt, 0, 0, size, col); ctx.restore(); };
  // one yawn cycle: opens, holds, closes
  const yawnAt = (lt, t0, dur = 1.6) => { const u = seg(lt, t0, t0 + dur); return u <= 0 || u >= 1 ? 0 : Math.min(1, Math.sin(Math.PI * u) * 1.5); };

  // face: origin = head centre, radius 260. y = yawn 0..1
  const face = (x, y, s, o = {}) => { const { yawn = 0, skin = '#ffc99a', hair = '#4a2a1a', look = 0, tight = 0, smile = 0, t = 0, style = 0 } = o;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 + yawn * 0.07)); ctx.rotate(-yawn * 0.07);
    if (style === 1) { circ(-235, -90, 105, hair); circ(235, -90, 105, hair); }
    circ(-258, 20, 55, skin); circ(258, 20, 55, skin); circ(0, 0, 262, skin);
    ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(0, 0, 268, Math.PI * 1.08, Math.PI * 1.92); ctx.quadraticCurveTo(60, -140, -251, -66); ctx.fill();
    const closed = yawn > 0.35 || tight > 0.5;
    [-1, 1].forEach((g) => { const ex = g * 98, ey = -45;
      if (closed) line([[ex - g * 46, ey - 26], [ex + g * 30, ey], [ex - g * 46, ey + 24]], INK, 17);
      else { circ(ex, ey, 52, '#fff'); circ(ex + look, ey + 4, 29, INK); circ(ex + look + 10, ey - 9, 10, '#fff'); }
      line([[ex - 52, -128 - yawn * 28 + tight * g * 14], [ex + 52, -134 - yawn * 28 - tight * g * 14]], hair, 17);
      ell(g * 175, 62 - yawn * 20, 48, 30, 'rgba(255,90,110,.45)'); });
    ell(0, 30, 22, 17, '#eaa578');
    if (tight > 0) { const wob = Math.sin(t * 38) * 9; line([[-90, 135], [-45, 125 + wob], [0, 140 - wob], [45, 125 + wob], [90, 135]], INK, 17); }
    else if (yawn > 0.04) { const rx = 62 + 55 * yawn, ry = 14 + 112 * yawn, my = 92 + 46 * yawn; ell(0, my, rx, ry, '#7a1f3d'); ctx.save(); ctx.beginPath(); ctx.ellipse(0, my, rx, ry, 0, 0, TAU); ctx.clip(); ell(0, my + ry * 0.88, rx * 0.8, ry * 0.55, '#ff6b81'); rr(-rx * 0.55, my - ry - 4, rx * 1.1, ry * 0.28, 12, '#fff'); ctx.restore(); }
    else { ctx.strokeStyle = INK; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 98 - smile * 8, 62, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
    if (yawn > 0.7) { ell(-168, 6, 17, 27, '#58c8ff'); }
    ctx.restore(); };
  const puffs = (x, y, lt, t0, col = '#fff') => { for (let i = 0; i < 3; i++) { const k = seg(lt, t0 + i * 0.22, t0 + i * 0.22 + 1.1); if (k > 0 && k < 1) { ctx.save(); ctx.globalAlpha = 1 - k; lab(i === 0 ? 'aaah' : 'haa', x + i * 60 + k * 90, y - i * 80 - k * 160, 66, col, 0.7 + k * 0.5, 0.15); ctx.restore(); } } };

  // 0 hook
  { const st = cut(0), wf = Wd('feel', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 780], zoom: 0.05, note: 'huge face mid-yawn from frame one',
      draw(lt, d, t) { rays('#2f7bff', '#4a93ff', t); const y = lt < 1.9 ? Math.min(1, 0.55 + lt * 0.8) : lerp(1, 0.15, seg(lt, 1.9, d));
        face(540, 740, 1.4, { yawn: y, t }); puffs(850, 480, lt, 0.2);
        K.pill('WATCH THIS YAWN', 540, 220, 72, RED, '#fff', pop(lt, 0)); K.pill('FEEL IT COMING?', 540, 1190, 74, YEL, '#222', pop(lt, wf - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wf, 'pop', { gain: 0.6 }); }

  // 1 Duke study: video, then two of three yawn
  { const st = cut(1), wt = Wd('two', 1) - st, wc = Wd('caught', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.05, note: 'video screen of a yawn; three viewers, two yawn',
      draw(lt, d, t) { lin('#12c2b3', '#b8fff0');
        K.pill('DUKE UNIVERSITY STUDY', 540, 180, 56, PUR, '#fff', pop(lt, 0.05));
        rr(230, 270, 620, 450, 40, INK); rr(255, 295, 570, 400, 24, '#ffe9a8'); face(540, 500, 0.62, { yawn: yawnAt(lt % 1.7, 0.05, 1.6), t, hair: '#c4472d' });
        const cols = [['#ffc99a', '#4a2a1a'], ['#c98a5e', '#1d1210'], ['#ffd9b8', '#d9962e']];
        [190, 540, 890].forEach((x, i) => { const y = i < 2 ? eio(seg(lt, wc - 0.3 + i * 0.25, wc + 0.4 + i * 0.25)) : 0; ell(x, 1075, 130, 100, [RED, BLUE, '#8a8fa8'][i]); face(x, 930, 0.52, { yawn: y, skin: cols[i][0], hair: cols[i][1], look: 0, smile: 1, t });
          if (i < 2 && lt > wt) { circ(x, 760, 42 * pop(lt, wt + i * 0.2), YEL); lab(String(i + 1), x, 782, 62, '#fff', pop(lt, wt + i * 0.2)); } });
        K.pill('2 OUT OF 3 ADULTS', 540, 1200, 68, RED, '#fff', pop(lt, wt - 0.05)); shade(); } });
    cue(st, 'whoosh'); cue(st + wt, 'pop', { gain: 0.5 }); cue(st + wt + 0.2, 'pop', { gain: 0.5 }); cue(st + wc, 'boing', { gain: 0.4 }); }

  // 2 reading
  { const st = cut(2), wr = Wd('reading', 2) - st, wo = Wd('off', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.06, note: 'book page filling with the word yawn; reader yawns',
      draw(lt, d, t) { rays('#ff8a1f', '#ffa23f', t);
        face(540, 520, 0.85, { yawn: eio(seg(lt, wo - 0.7, wo)), look: Math.sin(lt * 5) * 14, t, style: 1, hair: '#6b2f8f' });
        ctx.save(); ctx.translate(540, 960); rr(-420, -190, 840, 400, 34, '#6b3fd6'); rr(-395, -210, 385, 390, 20, '#fff'); rr(10, -210, 385, 390, 20, '#fff');
        for (let i = 0; i < 10; i++) { const k = pop(lt, 0.15 + i * 0.11); const cx = i < 5 ? -202 : 202; lab('yawn', cx + (i % 2 ? 40 : -40), -140 + (i % 5) * 72, 58, [BLUE, RED, TEAL, ORG, PUR][i % 5], k); } ctx.restore();
        K.pill('JUST READING IT', 540, 190, 70, BLUE, '#fff', pop(lt, wr - 0.2)); K.pill('CAN SET YOU OFF', 540, 1215, 62, YEL, '#222', pop(lt, wo - 0.5)); shade(); } });
    cue(st, 'whoosh'); cue(st + wr, 'pop', { gain: 0.5 }); cue(st + wo - 0.4, 'boing', { gain: 0.4 }); }

  // 3 little kids
  { const st = cut(3), wk = Wd('kids', 3) - st, w4 = Wd('four', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 780], zoom: 0.05, note: 'grown-up yawns, toddler just smiles; AGE 4',
      draw(lt, d, t) { sky(t);
        ell(290, 980, 220, 170, BLUE); face(290, 720, 0.8, { yawn: yawnAt(lt, 0.15, 2.2), t });
        const hop = Math.abs(Math.sin(lt * 5)) * 30; ell(800, 1060 - hop * 0.5, 130, 110, PINK); face(800, 890 - hop, 0.55, { skin: '#ffd9b8', hair: '#d9962e', smile: 1, look: -14, t, style: 1 });
        K.pill('LITTLE KIDS?', 540, 210, 78, ORG, '#fff', pop(lt, wk - 0.2)); K.pill('RARELY CATCH IT', 700, 590, 46, PUR, '#fff', pop(lt, wk + 0.3));
        K.pill('UNTIL ABOUT AGE 4', 540, 1200, 68, RED, '#fff', pop(lt, w4 - 0.45)); shade(); } });
    cue(st, 'whoosh'); cue(st + wk, 'pop', { gain: 0.5 }); cue(st + w4 - 0.3, 'slam', { gain: 0.4 }); }

  // 4 resisting makes it stronger
  { const st = cut(4), wh = Wd('hold', 4) - st, ws = Wd('stronger', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.06, note: 'face fights the yawn, urge meter climbs, then bursts',
      draw(lt, d, t) { rays('#ff4f7b', '#ff6b91', t); const burst = seg(lt, ws, ws + 0.25), sh = burst > 0 ? 0 : Math.sin(t * 45) * 7 * seg(lt, wh, ws);
        face(430 + sh, 740, 1.05, { tight: burst > 0 ? 0 : 1, yawn: eio(burst), t });
        const k = eio(seg(lt, 0.2, ws)); rr(830, 420, 120, 640, 60, '#fff'); const hh = 600 * (0.15 + 0.85 * k); rr(850, 1040 - hh, 80, hh, 40, k > 0.75 ? RED : k > 0.45 ? ORG : YEL); lab('URGE', 890, 1140, 52, '#fff');
        K.pill('TRY TO HOLD IT IN?', 540, 200, 66, INK, '#fff', pop(lt, wh - 0.3)); K.pill('URGE GETS STRONGER!', 540, 1220, 58, YEL, '#222', pop(lt, ws - 0.15)); shade(); } });
    cue(st, 'whoosh'); cue(st + wh, 'pop', { gain: 0.5 }); cue(st + ws, 'boing', { gain: 0.6 }); }

  // 5 brain motor area
  { const st = cut(5), wb = Wd("brain's", 5) - st, wm = Wd('movement', 5) - st, wc = Wd('copy', 5) - st, wr = Wd('reflex', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.06, note: 'side-view brain, movement strip lights up and zaps a yawning face',
      draw(lt, d, t) { lin('#4b2fd0', '#9a6bff'); const b = 1 + 0.02 * Math.sin(t * 5);
        ctx.save(); ctx.translate(540, 560); ctx.scale(b * pop(lt, 0.02), b * pop(lt, 0.02));
        ell(130, 190, 150, 90, '#e8709a', -0.2); rr(40, 190, 80, 150, 36, '#d95f89');
        ell(0, 0, 370, 250, '#ff9ec0'); [[-250, -60], [-130, -150], [150, -130], [250, -10], [-210, 90], [-40, 120], [120, 70], [-90, -30], [200, 110]].forEach(([x, y], i) => { ctx.strokeStyle = '#e8709a'; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, 55, i * 1.3, i * 1.3 + 2.6); ctx.stroke(); });
        const on = eio(seg(lt, wm - 0.2, wm + 0.2)); if (on > 0) { ctx.save(); ctx.globalAlpha = on; line([[10, -240], [40, -150], [20, -50], [55, 40]], 'rgba(255,230,90,.45)', 120 + 14 * Math.sin(t * 10)); line([[10, -240], [40, -150], [20, -50], [55, 40]], YEL, 64); ctx.restore(); }
        ctx.restore();
        face(540, 1030, 0.52, { yawn: eio(seg(lt, wc - 0.1, wc + 0.35)), t });
        if (lt > wc - 0.3) for (let i = 0; i < 4; i++) { const k = (t * 1.6 + i / 4) % 1; circ(570 - 30 * k, lerp(600, 880, k), 17, YEL); }
        K.pill('MOVEMENT AREA', 540, 190, 70, ORG, '#fff', pop(lt, wm - 0.15)); K.pill('COPY!', 210, 1030, 60, TEAL, '#fff', pop(lt, wc)); K.pill('REFLEX', 870, 1030, 60, RED, '#fff', pop(lt, wr - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wm, 'sparkle', { dur: 0.6, gain: 0.3 }); cue(st + wc, 'pop', { gain: 0.5 }); cue(st + wr, 'pop', { gain: 0.5 }); }

  // 6 why? + dogs
  const dog = (x, y, s, y_ = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-y_ * 0.08);
    [-1, 1].forEach((g) => ell(g * 255, 20, 90, 180, '#8a4b1f', -g * 0.22)); circ(0, 0, 270, '#d9954f'); ell(0, -170, 65, 100, '#fff1d6'); ell(0, 110, 180, 140 + 30 * y_, '#fff1d6');
    [-1, 1].forEach((g) => { if (y_ > 0.35) line([[g * 150, -80], [g * 75, -54], [g * 150, -30]], INK, 17); else { circ(g * 105, -55, 55, '#fff'); circ(g * 105, -50, 32, INK); circ(g * 105 + 11, -64, 10, '#fff'); } });
    ell(0, 35, 80, 52, INK); ell(-24, 18, 28, 12, 'rgba(255,255,255,.5)');
    if (y_ > 0.04) { const ry = 20 + 100 * y_; ell(0, 105 + ry * 0.7, 70 + 35 * y_, ry, '#7a1f3d'); ell(0, 105 + ry * 1.25, 52, ry * 0.45, '#ff6b9a'); } else line([[-70, 135], [0, 160], [70, 135]], INK, 14);
    ctx.restore(); };
  { const st = cut(6), ws = Wd('sure', 6) - st, wb = Wd('but', 6) - st, wd = Wd('dogs', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.05, note: 'question marks, then a dog catches a yawn from a person',
      draw(lt, d, t) { if (lt < wb - 0.05) { rays('#7a4dff', '#8f68ff', t);
            lab('?', 540, 900 + Math.sin(t * 4) * 20, 560, YEL, pop(lt, 0.02)); lab('?', 200, 620 + Math.sin(t * 3) * 30, 220, '#fff', pop(lt, 0.2), -0.2); lab('?', 880, 560 + Math.cos(t * 3) * 30, 260, '#fff', pop(lt, 0.35), 0.2);
            K.pill('WHY?', 540, 220, 100, RED, '#fff', pop(lt, 0.05)); K.pill('STILL NOT SURE', 540, 1200, 70, '#fff', INK, pop(lt, ws - 0.4)); }
          else { sky(t); const l2 = lt - wb; face(260, 620, 0.62, { yawn: yawnAt(l2, 0.05, 1.5), t, look: 14 }); dog(690, 880, 0.95, eio(seg(lt, wd - 0.1, wd + 0.4)));
            K.pill('SOME DOGS TOO!', 540, 210, 76, ORG, '#fff', pop(lt, wb)); K.pill('THEY CATCH OUR YAWNS', 540, 1220, 56, BLUE, '#fff', pop(lt, wd)); }
        shade(); } });
    cue(st, 'whoosh'); cue(st + wb, 'whoosh'); cue(st + wd, 'boing', { gain: 0.5 }); }

  // 7 question + tagline
  { const st = cut(7), wy = Wd('yes', 7) - st, wn = Wd('no', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.04, note: 'A: YES vs B: NO, tagline',
      draw(lt, d, t) { rays('#12c2b3', '#2ad4c5', t); face(540, 570, 0.85, { yawn: yawnAt(lt, 1.7, 1.5), look: Math.sin(lt * 3) * 12, smile: 1, t });
        K.pill('DID YOU YAWN?', 540, 190, 80, RED, '#fff', pop(lt, 0.05));
        K.pill('A: YES', 300, 940, 76, BLUE, '#fff', pop(lt, wy - 0.1)); K.pill('B: NO', 780, 940, 76, ORG, '#fff', pop(lt, wn - 0.1));
        K.pill('Facts that blow your mind!', 540, 1170, 52, YEL, '#222', pop(lt, Math.min(d - 1.1, wn + 0.3))); shade(); } });
    cue(st, 'whoosh'); cue(st + wy, 'pop', { gain: 0.5 }); cue(st + wn, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}

// WHY DOES YOUR CAT STARE AT YOU? bright colourful shot list (English audio)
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

  // cat: origin = body centre, faces right. rot spins the whole cat, lf/lb = front/back leg swing (0 = hanging down), lenF/lenB leg length,
  // bend = arch of the middle (front half tips one way, back half the other), face = happy|wide|smug|ear
  const cat = (x, y, s, o = {}) => { const { rot = 0, lf = 0, lb = 0, lenF = 70, lenB = 70, bend = 0, tail = 0, face = 'happy', t = 0 } = o;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const leg = (hx, hy, ang, len) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); rr(-20, -10, 40, len + 10, 20, FUR); rr(-22, len - 16, 44, 28, 14, CREAM); ctx.restore(); };
    // back half
    ctx.save(); ctx.translate(0, 10); ctx.rotate(bend); ctx.translate(0, -10);
    ctx.strokeStyle = FUR; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-130, -10); ctx.quadraticCurveTo(-230, -30 + tail * 40, -215, -130 + Math.sin(t * 5) * 14 * (1 - Math.abs(tail))); ctx.stroke();
    circ(-215, -130 + Math.sin(t * 5) * 14 * (1 - Math.abs(tail)), 20, '#a85a10');
    leg(-100, 50, lb, lenB); leg(-50, 55, lb * 0.8, lenB);
    ctx.beginPath(); ctx.ellipse(-50, 0, 110, 78, 0, 0, TAU); ctx.fillStyle = FUR; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.ellipse(-50, 0, 110, 78, 0, 0, TAU); ctx.clip(); ctx.fillStyle = '#e07a10'; [[-110, -90], [-60, -90], [-10, -90]].forEach(([sx, sy]) => { ctx.beginPath(); ctx.roundRect(sx, sy, 22, 70, 11); ctx.fill(); }); ctx.restore(); ctx.restore();
    // front half
    ctx.save(); ctx.translate(0, 10); ctx.rotate(-bend); ctx.translate(0, -10);
    leg(70, 55, lf, lenF); leg(115, 50, lf * 0.8, lenF);
    ctx.beginPath(); ctx.ellipse(55, 0, 105, 78, 0, 0, TAU); ctx.fillStyle = FUR; ctx.fill();
    ctx.beginPath(); ctx.ellipse(70, 38, 70, 40, 0, 0, TAU); ctx.fillStyle = CREAM; ctx.fill();
    // head
    ctx.save(); ctx.translate(150, -60);
    tri(-62, -30, -50, -112, -8, -62, FUR); tri(62, -30, 50, -112, 8, -62, FUR); tri(-52, -42, -46, -92, -22, -62, '#ffb3c6'); tri(52, -42, 46, -92, 22, -62, '#ffb3c6');
    circ(0, 0, 78, FUR); ctx.beginPath(); ctx.ellipse(0, 28, 44, 34, 0, 0, TAU); ctx.fillStyle = CREAM; ctx.fill();
    const ew = face === 'wide' ? 17 : 13; [-30, 30].forEach((ex) => { circ(ex, -8, ew + 6, '#fff'); circ(ex + 2, -6, ew - 2, '#1b1410'); circ(ex + 6, -12, 5, '#fff'); });
    if (face === 'smug') { ctx.strokeStyle = '#1b1410'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-48, -26); ctx.lineTo(-14, -26); ctx.moveTo(14, -26); ctx.lineTo(48, -26); ctx.stroke(); }
    tri(-10, 12, 10, 12, 0, 24, '#ff6b8b');
    ctx.strokeStyle = '#1b1410'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
    if (face === 'wide') { ctx.ellipse(0, 40, 12, 14, 0, 0, TAU); } else { ctx.moveTo(-16, 36); ctx.quadraticCurveTo(-8, 48, 0, 34); ctx.quadraticCurveTo(8, 48, 16, 36); } ctx.stroke();
    ctx.lineWidth = 3; [[-1, -6], [-1, 6], [1, -6], [1, 6]].forEach(([sx, dy]) => { ctx.beginPath(); ctx.moveTo(sx * 40, 26 + dy); ctx.lineTo(sx * 96, 22 + dy * 3); ctx.stroke(); });
    ctx.restore(); ctx.restore(); ctx.restore(); };


  const line = (x1, y1, x2, y2, col, w = 12) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
  const heart = (x, y, s, col = RED) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-80, -10, -40, -75, 0, -30); ctx.bezierCurveTo(40, -75, 80, -10, 0, 40); ctx.fill(); ctx.restore(); };
  const ell = (x, y, rx, ry, f) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  // big cat face. lid 0 open .. 1 closed, pupil width, angry 0..1, look = pupil offset
  const face = (x, y, s, o = {}) => { const { lid = 0, pw = 26, angry = 0, look = 0, t = 0 } = o; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (angry > 0) for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU, r = 300 + 55 * angry + Math.sin(t * 30 + i) * 6 * angry; tri(Math.cos(a - 0.12) * 270, Math.sin(a - 0.12) * 250, Math.cos(a) * r, Math.sin(a) * r * 0.93, Math.cos(a + 0.12) * 270, Math.sin(a + 0.12) * 250, '#e07a10'); }
    const ey = angry * 90; // ears flatten
    tri(-260, -80, -230 - ey, -370 + ey * 1.7, -60, -230, FUR); tri(260, -80, 230 + ey, -370 + ey * 1.7, 60, -230, FUR); tri(-220, -140, -212 - ey, -310 + ey * 1.6, -110, -220, '#ffb3c6'); tri(220, -140, 212 + ey, -310 + ey * 1.6, 110, -220, '#ffb3c6');
    ell(0, 0, 300, 270, FUR); [-70, 0, 70].forEach((sx) => rr(sx - 18, -262, 36, 100, 18, '#e07a10')); ell(0, 110, 170, 125, CREAM);
    [-120, 120].forEach((ex) => { ell(ex, -45, 90, 80, '#fff'); ell(ex, -45, 78, 70, '#8be04e'); ell(ex + look, -45, pw, 62, '#1b1410'); circ(ex + look + 20, -75, 17, '#fff'); circ(ex + look - 18, -20, 8, '#fff');
      if (lid > 0.01) { ctx.save(); ctx.beginPath(); ctx.ellipse(ex, -45, 93, 83, 0, 0, TAU); ctx.clip(); const h = 170 * lid; rr(ex - 100, -132, 200, h * 0.75, 0, FUR); rr(ex - 100, 42 - h * 0.28, 200, h * 0.3 + 10, 0, FUR); ctx.restore(); line(ex - 72, -132 + h * 0.75, ex + 72, -132 + h * 0.75, '#7a3d08', 12); }
      if (angry > 0) line(ex - Math.sign(ex) * 90, -105, ex + Math.sign(ex) * 80, -160, '#7a3d08', 22 * angry); });
    tri(-30, 55, 30, 55, 0, 90, '#ff6b8b'); ctx.strokeStyle = '#1b1410'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); if (angry > 0.5) { ctx.moveTo(-55, 165); ctx.quadraticCurveTo(0, 120, 55, 165); } else { ctx.moveTo(-60, 120); ctx.quadraticCurveTo(-28, 160, 0, 92); ctx.quadraticCurveTo(28, 160, 60, 120); } ctx.stroke();
    [[-1, -30], [-1, 15], [-1, 60], [1, -30], [1, 15], [1, 60]].forEach(([sx, dy]) => line(sx * 130, 95 + dy * 0.5, sx * 370, 70 + dy * 1.5, '#fff', 7));
    ctx.restore(); };
  const blink = (lt, at, dur = 0.9) => Math.sin(Math.PI * seg(lt, at, at + dur));
  const person = (x, y, s, lid) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 200, 170, 120, BLUE); circ(0, 0, 140, '#f1c9a0'); ctx.fillStyle = '#4a2c1a'; ctx.beginPath(); ctx.arc(0, -15, 148, Math.PI, 0); ctx.fill();
    [-50, 50].forEach((ex) => { if (lid > 0.6) line(ex - 24, 20, ex + 24, 20, '#1b1410', 10); else { ell(ex, 20, 22, 26 * (1 - lid), '#1b1410'); circ(ex + 7, 12, 6 * (1 - lid), '#fff'); } }); ctx.strokeStyle = '#1b1410'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 62, 36, 0.3, 2.84); ctx.stroke(); ctx.restore(); };

  // 0 hook
  { const st = cut(0), ws = Wd('staring', 0) - st, ww = Wd('what', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.05, note: 'huge cat face staring, eyes follow',
      draw(lt, d, t) { stripes('#7a5cff', '#6a4cf0', t); face(540, 790, 1.2 + 0.05 * pop(lt, ws), { pw: lerp(24, 58, eio(seg(lt, ws, ww + 0.4))), look: Math.sin(lt * 2.5) * 8, t });
        K.pill('IT\'S STARING AGAIN...', 540, 230, 64, RED, '#fff', pop(lt, 0.05)); if (lt > ww - 0.1) K.pill('WHAT DOES IT WANT?', 540, 1215, 64, YEL, '#222', pop(lt, ww - 0.05)); shade(); } });
    cue(st, 'whoosh'); cue(st + ws, 'boing', { gain: 0.5 }); cue(st + ww, 'pop', { gain: 0.5 }); }

  // 1 food, play, attention
  { const st = cut(1), wf = Wd('food', 1) - st, wp = Wd('playtime', 1) - st, wa = Wd('attention', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.08, note: 'three cards: food bowl, yarn ball, wave for attention',
      draw(lt, d, t) { lin('#ff8a1f', '#ffd23f', 0, H); face(540, 520, 0.62, { pw: 50, look: lt > wa ? 0 : lt > wp ? 25 : lt > wf ? -25 : 0, t });
        const card = (x, a, c) => { ctx.save(); ctx.translate(x, 960); ctx.scale(a, a); rr(-150, -170, 300, 340, 40, '#fff'); c(); ctx.restore(); };
        card(200, pop(lt, wf - 0.1), () => { ell(0, 10, 95, 38, '#8a4b36'); for (let i = 0; i < 9; i++) circ(-60 + i * 15, -5 - (i % 3) * 15, 18, '#c8743a'); tri(-115, 15, 115, 15, 80, 100, BLUE); tri(-115, 15, -80, 100, 80, 100, BLUE); });
        card(540, pop(lt, wp - 0.1), () => { const b = Math.abs(Math.sin(t * 5)) * 30; circ(0, 20 - b, 95, PINK); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.arc(i * 40, 20 - b + 90, 120, -2.2, -0.95); ctx.stroke(); } });
        card(880, pop(lt, wa - 0.1), () => { for (let i = 0; i < 3; i++) heart(Math.sin(t * 4 + i * 2) * 20 + (i - 1) * 55, (i === 1 ? -45 : 40), i === 1 ? 1.1 : 0.7); });
        K.pill('SOMETIMES IT\'S SIMPLE', 540, 180, 58, BLUE, '#fff', pop(lt, 0.1));
        if (lt > wf) K.pill('FOOD', 200, 1190, 46, RED, '#fff', pop(lt, wf)); if (lt > wp) K.pill('PLAY', 540, 1190, 46, RED, '#fff', pop(lt, wp)); if (lt > wa) K.pill('YOU!', 880, 1190, 46, RED, '#fff', pop(lt, wa)); shade(); } });
    cue(st, 'whoosh'); cue(st + wf, 'pop', { gain: 0.6 }); cue(st + wp, 'boing', { gain: 0.5 }); cue(st + wa, 'pop', { gain: 0.6 }); }

  // 2 slow blink = safe
  { const st = cut(2), wb = Wd('blinks', 2) - st, ws = Wd('safe', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.1, note: 'cat slow blinks twice, hearts float',
      draw(lt, d, t) { lin('#ff8fb8', '#ffe0cc', 0, H); face(540, 780, 1.1, { pw: 40, lid: Math.max(blink(lt, wb - 0.5, 1.2), blink(lt, ws - 0.3, 1.4)), t });
        if (lt > ws - 0.2) for (let i = 0; i < 10; i++) { const k = ((lt - ws) * 0.5 + i / 10 + 1) % 1; ctx.save(); ctx.globalAlpha = 1 - k; heart(80 + hash(i) * 920, 1200 - k * 800, 0.6 + hash(i + 4) * 0.5); ctx.restore(); }
        K.pill('SLOW BLINK', 540, 190, 84, BLUE, '#fff', pop(lt, wb - 0.4)); if (lt > ws - 0.1) K.pill('"I FEEL SAFE"', 540, 1215, 66, GRN, '#06402a', pop(lt, ws - 0.05)); shade(); } });
    cue(st, 'whoosh'); cue(st + wb, 'pop', { gain: 0.4 }); cue(st + ws, 'sparkle', { dur: 0.8 }); }

  // 3 2020 study
  { const st = cut(3), wy = Wd('study', 3) - st, wn = Wd('narrowed', 3) - st, wp = Wd('people', 3) - st, wbl = Wd('blinked', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.07, note: 'person slow blinks, then cat narrows eyes back',
      draw(lt, d, t) { lin('#12c2b3', '#c4f7e0', 0, H);
        const pl = Math.max(blink(lt, wp - 0.2, 1.0), blink(lt, wbl + 0.2, 0.8));
        face(720, 680, 0.62, { pw: 40, lid: Math.max(0.55 * eio(seg(lt, wn - 0.1, wn + 0.4)) * (1 - eio(seg(lt, wp - 0.6, wp - 0.2))), 0.75 * blink(lt, wbl - 0.1, 1.3)), t });
        person(270, 860, 1.0 * pop(lt, 0.2), pl);
        K.pill('2020 STUDY', 540, 190, 90, YEL, '#222', pop(lt, Math.max(0.1, wy - 0.4))); K.pill('CATS NARROWED THEIR EYES', 540, 350, 52, RED, '#fff', pop(lt, wn - 0.1));
        if (lt > wbl - 0.1) K.pill('AFTER PEOPLE SLOW BLINKED', 540, 1215, 50, BLUE, '#fff', pop(lt, wbl - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wy, 'slam', { gain: 0.4 }); cue(st + wn, 'pop', { gain: 0.5 }); cue(st + wbl, 'pop', { gain: 0.5 }); }

  // 4 approach the hand
  { const st = cut(4), wa = Wd('approach', 4) - st, wh = Wd('hand', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 850], zoom: 0.08, note: 'cat walks up to an offered hand',
      draw(lt, d, t) { sky(t); const k = eio(seg(lt, 0.2, wh + 0.5)), x = lerp(180, 570, k), step = (1 - seg(lt, wh + 0.2, wh + 0.5)) * Math.sin(lt * 12);
        cat(x, 1000 - Math.abs(step) * 14, 1.1, { face: 'happy', lf: step * 0.4, lb: -step * 0.4, tail: 1, t });
        rr(900, 925, 300, 120, 40, BLUE); rr(810, 930, 140, 105, 50, '#f1c9a0'); [0, 1, 2].forEach((i) => rr(765, 935 + i * 34, 90, 30, 15, '#f1c9a0'));
        if (lt > wh) for (let i = 0; i < 6; i++) heart(660 + Math.cos(i + t) * 130, 760 + Math.sin(i * 2 + t * 2) * 80, 0.55 * pop(lt, wh));
        K.pill('EVEN BETTER...', 540, 190, 66, PINK, '#fff', pop(lt, 0.1)); K.pill('MORE LIKELY TO APPROACH', 540, 350, 52, GRN, '#06402a', pop(lt, wa - 0.15)); K.pill('A NEW PERSON\'S HAND', 540, 1215, 54, YEL, '#222', pop(lt, wh - 0.3)); shade(); } });
    cue(st, 'whoosh'); cue(st + wa, 'pop', { gain: 0.5 }); cue(st + wh, 'sparkle', { dur: 0.8 }); }

  // 5 hard stare
  { const st = cut(5), wh = Wd('hard', 5) - st, ws = Wd('stiff', 5) - st, wr = Wd('raised', 5) - st, wb = Wd('back', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 780], zoom: 0.1, note: 'red warning: hard stare, stiff body, raised fur, BACK OFF',
      draw(lt, d, t) { stripes('#ff3b57', '#e82a47', t * 3); const a = eio(seg(lt, wr - 0.15, wr + 0.2));
        face(540 + (lt > wb ? Math.sin(t * 60) * 6 : 0), 800, 1.0, { pw: 16, angry: Math.max(0.55 * eio(seg(lt, wh - 0.2, wh + 0.2)), a), t });
        K.pill('HARD STARE', 280, 190, 52, '#2b2340', '#fff', pop(lt, wh - 0.1)); K.pill('STIFF BODY', 800, 190, 52, '#2b2340', '#fff', pop(lt, ws - 0.05)); K.pill('RAISED FUR', 540, 320, 56, ORG, '#fff', pop(lt, wr)); if (lt > wb - 0.1) K.pill('BACK OFF!', 540, 1210, 100, YEL, '#222', pop(lt, wb - 0.05)); shade(); } });
    cue(st, 'whoosh'); cue(st + wh, 'thud', { gain: 0.5 }); cue(st + ws, 'pop', { gain: 0.5 }); cue(st + wr, 'zip', { gain: 0.5 }); cue(st + wb, 'slam', { gain: 0.6 }); }

  // 6 question
  { const st = cut(6), wsl = Wd('slow', 6) - st, wh = Wd('hungry', 6) - st, wt = Wd('tell', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.06, note: 'A: SLOW BLINK vs B: HUNGRY STARE, tagline',
      draw(lt, d, t) { sky(t); face(540, 600, 0.72, { pw: lt > wh ? 62 : 40, lid: lt < wh - 0.2 ? blink(lt, wsl - 0.2, 1.1) : 0, t });
        K.pill('WHAT DO YOU GET?', 540, 190, 70, RED, '#fff', pop(lt, 0.05));
        K.pill('A: SLOW BLINK', 540, 920, 68, GRN, '#06402a', pop(lt, wsl - 0.1)); K.pill('B: HUNGRY STARE', 540, 1060, 66, BLUE, '#fff', pop(lt, wh - 0.1));
        K.pill('Facts that blow your mind!', 540, 1200, 50, YEL, '#222', pop(lt, Math.min(d - 1.0, wt))); shade(); } });
    cue(st, 'whoosh'); cue(st + wsl, 'pop', { gain: 0.5 }); cue(st + wh, 'pop', { gain: 0.5 }); cue(st + wt, 'sparkle', { dur: 0.6, gain: 0.2 }); }

  return { shots: S, cues: CUES };
}

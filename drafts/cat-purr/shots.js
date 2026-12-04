// WHY DO CATS PURR? bright colourful shot list (English audio)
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
  const rings = (x, y, t, col = '255,255,255', r0 = 120, r1 = 330, a0 = -0.7, a1 = 0.7) => { for (let i = 0; i < 3; i++) { const k = (t * 0.9 + i / 3) % 1; ctx.save(); ctx.strokeStyle = `rgba(${col},${1 - k})`; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r0 + k * (r1 - r0), a0, a1); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r0 + k * (r1 - r0), Math.PI + a0, Math.PI + a1); ctx.stroke(); ctx.restore(); } };
  const heart = (x, y, s, col = RED) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-80, -10, -40, -75, 0, -30); ctx.bezierCurveTo(40, -75, 80, -10, 0, 40); ctx.fill(); ctx.restore(); };
  const purr = (x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); bigText('PRRR', 0, 0, s, YEL); ctx.restore(); };
  const wave = (y, t, amp, col, w = 14, p = 1) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); for (let x = 80; x <= 80 + 920 * p; x += 6) { const v = y + Math.sin(x * 0.07 - t * 14) * amp * (0.65 + 0.35 * Math.sin(x * 0.012 - t * 2)); x === 80 ? ctx.moveTo(x, v) : ctx.lineTo(x, v); } ctx.stroke(); ctx.restore(); };
  const shake = (t) => Math.sin(t * 62) * 4;
  const big = (x, y, s, o) => cat(x - 25 * s, y, s, o);

  // 0 hook
  { const st = cut(0), wh = Wd('happy', 0) - st, ws = Wd('scared', 0) - st, wu = Wd('hurt', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'big purring cat; HAPPY, then mood turns: SCARED, HURT',
      draw(lt, d, t) { const sad = lt > ws - 0.15; if (!sad) sky(t); else lin('#6a4cff', '#ff8ad4', 0, H);
        rings(540, 800, t, '255,255,255', 300, 520, -0.5, 0.5);
        big(540 + shake(t), 860, 1.45, { face: sad ? 'wide' : 'smug', tail: sad ? 0 : 1, t });
        purr(250 + Math.sin(t * 4) * 12, 520, 100, -0.2); purr(850, 1130 + Math.cos(t * 4) * 12, 80, 0.15);
        K.pill('CATS PURR... WHY?', 540, 190, 72, RED, '#fff', pop(lt, 0.05));
        if (!sad) K.pill('HAPPY!', 540, 340, 76, GRN, '#06402a', pop(lt, wh - 0.1));
        else { K.pill('SCARED?!', 380, 340, 66, YEL, '#222', pop(lt, ws - 0.1)); if (lt > wu - 0.1) K.pill('HURT?!', 790, 340, 66, ORG, '#fff', pop(lt, wu - 0.05)); } shade(); } });
    cue(st, 'whoosh'); cue(st + wh, 'pop', { gain: 0.5 }); cue(st + ws, 'boing', { gain: 0.5 }); cue(st + wu, 'pop', { gain: 0.5 }); }

  // 1 kittens
  { const st = cut(1), wk = Wd('kittens', 1) - st, wb = Wd('bond', 1) - st, wm = Wd('mom', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 850], zoom: 0.1, note: 'mom cat and two kittens, hearts rise',
      draw(lt, d, t) { lin('#ff8fb8', '#ffd9c2', 0, H); ctx.fillStyle = '#7ad98f'; ctx.beginPath(); ctx.ellipse(540, 1420, 900, 300, 0, 0, TAU); ctx.fill();
        big(430, 810 + shake(t) * 0.4, 1.2, { face: 'smug', tail: 0.6, t });
        const a = pop(lt, 0.05); if (a > 0) { big(330, 1110 + shake(t + 1) * 0.6, 0.52 * a, { face: 'happy', t: t + 1 }); ctx.save(); ctx.translate(790, 0); ctx.scale(-1, 1); big(0, 1120 + shake(t + 2) * 0.6, 0.48 * a, { face: 'wide', t: t + 2 }); ctx.restore(); }
        for (let i = 0; i < 9; i++) if (lt > wb - 0.4) { const k = ((lt - wb) * 0.45 + i / 9 + 1) % 1; ctx.save(); ctx.globalAlpha = 1 - k; heart(130 + hash(i) * 820, 1100 - k * 650, 0.5 + hash(i + 3) * 0.5); ctx.restore(); }
        K.pill('KITTENS PURR TOO', 540, 190, 68, BLUE, '#fff', pop(lt, wk - 0.1)); K.pill('IT HELPS THEM BOND', 540, 340, 58, RED, '#fff', pop(lt, wb - 0.1)); if (lt > wm - 0.1) K.pill('WITH MOM', 540, 475, 56, YEL, '#222', pop(lt, wm - 0.05)); shade(); } });
    cue(st, 'whoosh'); cue(st + wk, 'pop', { gain: 0.5 }); cue(st + wb, 'sparkle', { dur: 0.8 }); }

  // 2 breathing in and out
  { const st = cut(2), wi = Wd('in', 2) - st, wo = Wd('out', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.08, note: 'cat chest breathes, IN then OUT, purr wave never stops',
      draw(lt, d, t) { lin('#12c2b3', '#c4f7e0', 0, H); const out = lt > wo - 0.15; const br = out ? 1.08 - 0.1 * eio(seg(lt, wo - 0.15, wo + 0.4)) : 0.98 + 0.1 * eio(seg(lt, 0.1, wi + 0.4));
        big(540 + shake(t) * 0.5, 680, 1.2 * br, { face: 'smug', tail: 1, t });
        rr(50, 920, 980, 240, 40, '#2b2340'); wave(1040, t, 62, YEL);
        K.pill('BREATHE IN', 290, 340, 60, out ? '#9fb8b4' : BLUE, '#fff', pop(lt, wi - 0.4)); K.pill('BREATHE OUT', 780, 340, 56, out ? RED : '#9fb8b4', '#fff', pop(lt, wi - 0.2));
        K.pill('PURRING BOTH WAYS!', 540, 190, 62, RED, '#fff', pop(lt, 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wi, 'pop', { gain: 0.5 }); cue(st + wo, 'pop', { gain: 0.5 }); }

  const brain = (x, y, s, sad) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); [[-90, 0, 90], [0, -50, 105], [95, 0, 90], [-40, 40, 80], [50, 40, 80]].forEach(([dx, dy, r]) => circ(dx, dy, r, PINK)); circ(-40, 0, 22, '#fff'); circ(48, 0, 22, '#fff'); circ(-36, 3, 11, '#1b1410'); circ(52, 3, 11, '#1b1410'); ctx.strokeStyle = '#7a1f63'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(6, 65, 24, sad ? 3.5 : 0.3, sad ? 5.9 : 2.8); ctx.stroke(); ctx.restore(); };

  // 3 old idea
  { const st = cut(3), wb = Wd('brain', 3) - st, wtw = Wd('twitch', 3) - st, wp = Wd('pulse', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.08, note: 'brain sends zaps down to a twitching throat muscle, one per pulse',
      draw(lt, d, t) { stripes('#ffd23f', '#ffc000', t); const a = pop(lt, 0.05); brain(540, 530 + Math.sin(lt * 5) * 8, (1.05 + 0.2 * pop(lt, wb - 0.15) - 0.2 * pop(lt, wb + 0.25)) * a, false); K.pill('THROAT MUSCLE', 540, 1160, 40, '#fff', '#2b2340', pop(lt, 0.3));
        const on = lt > wtw - 0.2; if (a > 0.5) line(540, 660, 540, 900, '#2b2340', 16);
        if (on) for (let i = 0; i < 3; i++) { const k = (lt * 2.2 + i / 3) % 1, y = 660 + k * 230; ctx.fillStyle = BLUE; ctx.beginPath(); ctx.moveTo(555, y - 40); ctx.lineTo(505, y + 8); ctx.lineTo(537, y + 8); ctx.lineTo(522, y + 48); ctx.lineTo(578, y - 8); ctx.lineTo(545, y - 8); ctx.closePath(); ctx.fill(); }
        const tw = on ? Math.abs(Math.sin(lt * 2.2 * Math.PI * 3)) : 0; ctx.beginPath(); ctx.ellipse(540, 1000, 250 - tw * 45, 85 + tw * 30, 0, 0, TAU); ctx.fillStyle = RED; ctx.fill(); for (let i = -2; i <= 2; i++) line(540 + i * 75 - 40, 1000, 540 + i * 75 + 40, 1000, '#ff9aaa', 10);
        K.pill('THE OLD IDEA', 540, 190, 76, BLUE, '#fff', pop(lt, 0.1)); K.pill('BRAIN SAYS: TWITCH!', 540, 340, 56, RED, '#fff', pop(lt, wtw - 0.1)); K.pill('ONE FOR EVERY PULSE', 540, 1215, 54, '#2b2340', '#fff', pop(lt, wp - 0.5)); shade(); } });
    cue(st, 'whoosh'); cue(st + wb, 'pop', { gain: 0.5 }); cue(st + wtw, 'zip', { gain: 0.5 }); cue(st + wp, 'pop', { gain: 0.5 }); }

  // cartoon voice box: a friendly rounded shape with two cords
  const vbox = (x, y, s, t, on) => { ctx.save(); ctx.translate(x + (on ? shake(t) : 0), y); ctx.scale(s, s); rr(-170, -200, 340, 400, 130, '#ff9aaa'); rr(-125, -150, 250, 300, 100, '#7a2352'); const v = on ? Math.sin(t * 55) * 12 : 0; line(-55 + v, -105, -22 + v, 105, '#ffe3ea', 40); line(55 - v, -105, 22 - v, 105, '#ffe3ea', 40); ctx.restore(); };

  // 4 2023 lab
  { const st = cut(4), wl = Wd('lab', 4) - st, wv = Wd('voice', 4) - st, wp = Wd('purred', 4) - st, wn = Wd('no', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 780], zoom: 0.1, note: '2023 lab: voice box purrs, brain crossed out',
      draw(lt, d, t) { lin('#2f3fd8', '#7fc8ff', 0, H); const on = lt > wp - 0.1;
        if (on) rings(540, 760, t, '255,210,63', 230, 470);
        vbox(540, 750, 1.35 * pop(lt, 0.1), t, on);
        K.pill('2023 LAB TEST', 540, 190, 76, YEL, '#222', pop(lt, 0.15)); K.pill('CAT VOICE BOX', 540, 340, 58, '#fff', '#2b2340', pop(lt, wv - 0.1));
        if (on) purr(540, 440, 100 * pop(lt, wp - 0.1) + 1, -0.08);
        if (lt > wn - 0.15) { const a = pop(lt, wn - 0.15); brain(230, 1120, 0.75 * a, true); K.redX(230, 1120, 0.32 * a, 0.9 * a); K.pill('NO BRAIN SIGNALS!', 690, 1120, 48, RED, '#fff', pop(lt, wn)); } shade(); } });
    cue(st, 'whoosh'); cue(st + wl, 'pop', { gain: 0.5 }); cue(st + wp, 'sparkle', { dur: 0.8 }); cue(st + wn, 'slam', { gain: 0.5 }); }

  // 5 pads, mystery
  { const st = cut(5), wp = Wd('pads', 5) - st, wm = Wd('mystery', 5) - st, ws = Wd('solved', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 780], zoom: 0.1, note: 'two cords with glowing pads, then question marks',
      draw(lt, d, t) { lin('#35d07f', '#b6f5d8', 0, H); circ(540, 780, 390, '#7a2352');
        const v = Math.sin(t * 26) * 10; line(420 + v, 530, 490 + v, 1030, '#ffe3ea', 70); line(660 - v, 530, 590 - v, 1030, '#ffe3ea', 70);
        const a = pop(lt, wp - 0.1) * (1 + 0.08 * Math.sin(t * 7)); circ(455 + v, 780, 66 * a, YEL); circ(625 - v, 780, 66 * a, YEL);
        K.pill('TINY PADS MAY HELP', 540, 190, 62, BLUE, '#fff', pop(lt, wp - 0.1));
        if (lt > wm - 0.2) { [[150, 520], [930, 600], [170, 1060], [900, 1040]].forEach(([x, y], i) => bigText('?', x, y + Math.sin(t * 4 + i) * 18, 180 * pop(lt, wm - 0.2 + i * 0.1) + 1, YEL)); K.pill('NOT FULLY SOLVED!', 540, 1215, 62, RED, '#fff', pop(lt, wm)); } shade(); } });
    cue(st, 'whoosh'); cue(st + wp, 'pop', { gain: 0.5 }); cue(st + wm, 'boing', { gain: 0.5 }); cue(st + ws, 'pop', { gain: 0.4 }); }

  // 6 question
  { const st = cut(6), wh = Wd('happy', 6) - st, we = Wd('help', 6) - st, wt = Wd('tell', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.06, note: 'A: I\'M HAPPY vs B: HELP ME, tagline',
      draw(lt, d, t) { sky(t); big(540 + shake(t) * 0.5, 610, 1.0, { face: lt > we ? 'wide' : 'smug', tail: 1, t });
        K.pill('WHAT IS YOUR CAT SAYING?', 540, 190, 54, RED, '#fff', pop(lt, 0.05));
        K.pill('A: I\'M HAPPY', 540, 920, 68, GRN, '#06402a', pop(lt, wh - 0.15)); K.pill('B: HELP ME', 540, 1060, 68, BLUE, '#fff', pop(lt, we - 0.1));
        K.pill('Facts that blow your mind!', 540, 1200, 50, YEL, '#222', pop(lt, Math.min(d - 1.0, wt))); shade(); } });
    cue(st, 'whoosh'); cue(st + wh, 'pop', { gain: 0.5 }); cue(st + we, 'pop', { gain: 0.5 }); cue(st + wt, 'sparkle', { dur: 0.6, gain: 0.2 }); }

  return { shots: S, cues: CUES };
}

// WHY IS YOUR DOG NOSE WET? bright colourful shot list (English audio)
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
  const line = (x1, y1, x2, y2, col, w = 12) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
  const heart = (x, y, s, col = RED) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-80, -10, -40, -75, 0, -30); ctx.bezierCurveTo(40, -75, 80, -10, 0, 40); ctx.fill(); ctx.restore(); };
  const ell = (x, y, rx, ry, f) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const blink = (lt, at, dur = 0.9) => Math.sin(Math.PI * seg(lt, at, at + dur));
  const BRN = '#d9954f', DBR = '#8a4b1f', NOSE = '#2b1b17', DROP = '#58c8ff';
  const drop = (x, y, s, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = DROP; ctx.beginPath(); ctx.moveTo(0, -34); ctx.bezierCurveTo(30, 0, 26, 28, 0, 28); ctx.bezierCurveTo(-26, 28, -30, 0, 0, -34); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; circ(-8, 6, 6, 'rgba(255,255,255,.75)'); ctx.restore(); };
  // dog face: origin = head centre. lid 0..1 closed, lick 0..1 (tongue up to nose), tongue 0..1 hanging, wet = droplets, look = pupil dx, happy
  const dog = (x, y, s, o = {}) => { const { lid = 0, lick = 0, tongue = 0, wet = 0, look = 0, sniff = 0, t = 0, mouth = 'smile' } = o; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    [-1, 1].forEach((sg) => { ctx.save(); ctx.translate(sg * 255, -70); ctx.rotate(sg * (0.22 + Math.sin(t * 3) * 0.04)); ell(0, 80, 92, 185, DBR); ctx.restore(); });
    circ(0, 0, 290, BRN); ell(0, -190, 70, 100, CREAM); ell(0, 120, 190, 150, CREAM);
    [-1, 1].forEach((sg) => { if (lid > 0.6) { line(sg * 105 - 46, -42, sg * 105 + 46, -42, NOSE, 14); } else { circ(sg * 105, -50, 64, '#fff'); circ(sg * 105 + look, -46, 38 * (1 - lid * 0.5), NOSE); circ(sg * 105 + look + 12, -62, 11, '#fff'); } line(sg * 105 - 55, -135, sg * 105 + 55, -150 + sg * 14, DBR, 16); });
    const nz = 1 + sniff * 0.06 * Math.sin(t * 22);
    ctx.save(); ctx.translate(0, 52); ctx.scale(nz, nz); ell(0, 0, 100, 66, NOSE); ell(-32, -22, 36, 15, 'rgba(255,255,255,.55)'); ell(-42, 8, 16, 11, '#000'); ell(42, 8, 16, 11, '#000'); ctx.restore();
    if (wet > 0) { const k = (t * 0.9) % 1; drop(-46, 118 + k * 60, 0.5 * wet, 1 - k); drop(52, 112 + ((k + 0.5) % 1) * 60, 0.42 * wet, 1 - ((k + 0.5) % 1)); circ(36, 40, 7 * wet, 'rgba(255,255,255,.9)'); circ(-6, 62, 5 * wet, 'rgba(255,255,255,.9)'); }
    line(0, 118, 0, 160, NOSE, 10); ctx.strokeStyle = NOSE; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); if (mouth === 'smile') { ctx.arc(-50, 160, 50, 0.1, Math.PI * 0.95); ctx.moveTo(100, 160); ctx.arc(50, 160, 50, Math.PI * 0.05, Math.PI * 0.9 + 0.05); } else { ctx.moveTo(-60, 175); ctx.lineTo(60, 175); } ctx.stroke();
    if (tongue > 0 || lick > 0) { const len = lick > 0 ? lerp(20, -150, eio(lick)) : 90 * tongue; const ty = 185; ctx.save(); ctx.beginPath(); rr(-44, ty + Math.min(0, len) * 0 + (lick > 0 ? len : 0), 88, lick > 0 ? 150 - len * 0 : len + 40, 44, '#ff6b9a'); ctx.restore(); if (lick === 0) line(0, ty + 8, 0, ty + len * 0.7, '#e0457a', 5); }
    ctx.restore(); };
  const bgA = (t) => { lin('#2aa8ff', '#c9f1ff', 0, 1400); circ(880, 260, 110, YEL); circ(880, 260, 150, 'rgba(255,210,63,.25)'); cloud(((t * 18) % 1500) - 250, 420, 1.2); cloud(((t * 11 + 700) % 1500) - 250, 760, 0.9); };
  const smell = (x, y, s, col, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.bezierCurveTo(-20, -30, 0, 30, 10, 0); ctx.bezierCurveTo(18, -22, 30, 10, 40, -4); ctx.stroke(); ctx.restore(); };

  // 0 hook
  { const st = cut(0), ww = Wd('wet', 0) - st, wd = Wd("dog's", 0) - st;
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.06, note: 'huge dog face, nose sniffs and drips',
      draw(lt, d, t) { stripes('#2f7bff', '#2a6fee', t); dog(540, 820, 1.25 + 0.05 * pop(lt, wd), { wet: eio(seg(lt, 0.3, ww)), sniff: 1, look: Math.sin(lt * 2.5) * 10, t });
        K.pill("YOUR DOG'S NOSE", 540, 230, 66, RED, '#fff', pop(lt, 0.05)); if (lt > ww - 0.1) K.pill('ALWAYS WET?!', 540, 1200, 78, YEL, '#222', pop(lt, ww - 0.05)); shade(); } });
    cue(st, 'whoosh'); cue(st + wd, 'boing', { gain: 0.5 }); cue(st + ww, 'pop', { gain: 0.6 }); }

  // 1 glands + mucus
  { const st = cut(1), wg = Wd('glands', 1) - st, wm = Wd('mucus', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.07, note: 'magnified nose skin: glands make a blue mucus layer',
      draw(lt, d, t) { lin('#35d07f', '#d6ffc9', 0, H); circ(540, 760, 400, '#ffffff'); ctx.save(); ctx.beginPath(); ctx.arc(540, 760, 390, 0, TAU); ctx.clip(); ctx.fillStyle = '#ffe9c9'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = NOSE; ctx.fillRect(100, 880, 900, 400); ell(540, 880, 460, 40, NOSE);
        [330, 540, 750].forEach((gx, i) => { const k = pop(lt, wg - 0.1 + i * 0.12); ell(gx, 1000, 80 * k, 55 * k, '#ffb02e'); ell(gx, 990, 40 * k, 25 * k, '#ffd23f'); for (let j = 0; j < 3; j++) { const u = ((t * 0.7 + j / 3 + i * 0.3) % 1); if (lt > wg) drop(gx + Math.sin(u * 9 + j) * 18, 960 - u * 120, 0.33, 1 - u * 0.5); } });
        const th = 90 * eio(seg(lt, wg, wm + 0.5)); ctx.fillStyle = 'rgba(88,200,255,.85)'; ctx.fillRect(100, 880 - th, 900, th); ell(540, 880 - th, 460, 20, 'rgba(120,215,255,.95)'); ctx.restore(); ctx.strokeStyle = YEL; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(540, 760, 400, 0, TAU); ctx.stroke();
        K.pill('INSIDE THE NOSE', 540, 190, 62, BLUE, '#fff', pop(lt, 0.05)); K.pill('GLANDS', 540, 1060, 60, ORG, '#fff', pop(lt, wg)); if (lt > wm - 0.1) K.pill('THIN MUCUS LAYER', 540, 1210, 64, TEAL, '#fff', pop(lt, wm - 0.05)); shade(); } });
    cue(st, 'whoosh'); cue(st + wg, 'pop', { gain: 0.5 }); cue(st + wm, 'sparkle', { dur: 0.6, gain: 0.3 }); }

  // 2 smells stick like glue
  { const st = cut(2), wc = Wd('chemicals', 2) - st, wg = Wd('glue', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.07, note: 'colourful smell squiggles fly in and stick to the wet layer',
      draw(lt, d, t) { lin('#ffd23f', '#fff1b8', 0, H); ctx.fillStyle = NOSE; ctx.fillRect(0, 960, W, 400); ctx.fillStyle = 'rgba(88,200,255,.9)'; ctx.fillRect(0, 900, W, 70); ell(540, 900, 600, 16, 'rgba(150,225,255,.95)');
        const cols = [RED, PINK, BLUE, GRN, ORG, '#7a5cff'];
        for (let i = 0; i < 9; i++) { const a0 = wc - 0.3 + i * 0.16, k = eio(seg(lt, a0, a0 + 0.8)), sx = 80 + hash(i) * 920, ex = 80 + (i + 0.5) * 100, sy = 300 + hash(i + 3) * 300; smell(lerp(sx, ex, k), lerp(sy, 880, k), 1.1 + hash(i + 5) * 0.4, cols[i % 6], lerp(-0.6, 0, k) + Math.sin(t * 6 + i) * 0.1 * (1 - k)); }
        K.pill('SMELL CHEMICALS', 540, 190, 62, RED, '#fff', pop(lt, 0.05)); if (lt > wg - 0.25) K.pill('STICK LIKE GLUE!', 540, 1210, 70, GRN, '#06402a', pop(lt, wg - 0.2)); shade(); } });
    cue(st, 'whoosh'); cue(st + wc, 'pop', { gain: 0.5 }); cue(st + wg, 'slam', { gain: 0.4 }); }

  // 3 licks
  { const st = cut(3), wl = Wd('licks', 3) - st, ws = Wd('smells', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.07, note: 'dog tongue licks the nose twice',
      draw(lt, d, t) { bgA(t); const k = Math.max(Math.sin(Math.PI * seg(lt, wl - 0.1, wl + 0.45)), Math.sin(Math.PI * seg(lt, wl + 0.55, wl + 1.0)));
        dog(540, 840, 1.2, { lick: k, wet: 0.6, lid: 0.0, look: 0, mouth: 'smile', t });
        for (let i = 0; i < 5; i++) if (lt > ws - 0.3) smell(120 + i * 200, 380 + Math.sin(t * 3 + i) * 30, 0.9, [RED, PINK, ORG, GRN, '#7a5cff'][i], Math.sin(t * 2 + i) * 0.3);
        K.pill('LICK!', 540, 200, 96, PINK, '#fff', pop(lt, wl - 0.2)); if (lt > ws - 0.2) K.pill('COLLECTS THE SMELLS', 540, 1210, 60, BLUE, '#fff', pop(lt, ws - 0.15)); shade(); } });
    cue(st, 'whoosh'); cue(st + wl, 'boing', { gain: 0.5 }); cue(st + wl + 0.6, 'pop', { gain: 0.4 }); cue(st + ws, 'sparkle', { dur: 0.6, gain: 0.3 }); }

  // 4 300 million vs 6 million
  { const st = cut(4), wm = Wd('three', 4) - st, wy = Wd('six', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.06, note: 'two bars: dog 300 million sensors vs human 6 million',
      draw(lt, d, t) { lin('#ff8a1f', '#ffd23f', 0, H);
        K.pill('SMELL SENSORS', 540, 190, 76, BLUE, '#fff', pop(lt, 0.05));
        dog(240, 560, 0.42, { sniff: 1, t }); const bw = 760 * eio(seg(lt, wm - 0.2, wm + 1.2)); rr(330, 480, bw, 160, 40, RED); if (bw > 300) bigText('300 MILLION', 330 + bw / 2, 592, 70, '#fff');
        circ(240, 900, 110, '#f1c9a0'); circ(215, 885, 12, NOSE); circ(265, 885, 12, NOSE); line(220, 940, 260, 940, NOSE, 8); ell(240, 910, 14, 18, '#e8a98a'); const hw = 760 * (6 / 300) * eio(seg(lt, wy - 0.1, wy + 0.4)); rr(380, 830, Math.max(hw, 0.1), 140, 30, BLUE);
        if (lt > wy) { K.pill('YOU: 6 MILLION', 700, 1000, 54, BLUE, '#fff', pop(lt, wy)); } 
        K.pill('UP TO', 150, 400, 44, YEL, '#222', pop(lt, wm - 0.3)); shade(); } });
    cue(st, 'whoosh'); cue(st + wm, 'slam', { gain: 0.5 }); cue(st + wy, 'pop', { gain: 0.5 }); }

  // 5 heat study
  { const st = cut(5), wy = Wd('study', 5) - st, wf = Wd('feel', 5) - st, wh = Wd('heat', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.06, note: 'dog nose senses heat waves from a warm little animal',
      draw(lt, d, t) { lin('#7a5cff', '#c9b8ff', 0, H); dog(250, 860, 0.62, { sniff: 1, wet: 0.5, look: 12, t });
        const pulse = 1 + 0.05 * Math.sin(t * 8); ctx.save(); ctx.translate(820, 930); ctx.scale(pulse, pulse); ell(0, 0, 150, 120, '#ff6b3d'); circ(-70, -105, 42, '#ff6b3d'); circ(70, -105, 42, '#ff6b3d'); circ(-50, -20, 14, NOSE); circ(50, -20, 14, NOSE); tri(-14, 10, 14, 10, 0, 28, PINK); ctx.restore();
        for (let i = 0; i < 4; i++) { const k = ((t * 0.8 + i / 4) % 1); ctx.save(); ctx.globalAlpha = (1 - k) * eio(seg(lt, wf - 0.2, wf + 0.3)); ctx.strokeStyle = ORG; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(820 - k * 360, 930, 160 + k * 60, Math.PI * 0.75, Math.PI * 1.25); ctx.stroke(); ctx.restore(); }
        K.pill('2020 STUDY', 540, 190, 84, YEL, '#222', pop(lt, Math.max(0.1, wy - 0.4))); K.pill('FEELS BODY HEAT', 540, 340, 56, RED, '#fff', pop(lt, wf - 0.1)); if (lt > wh) K.pill('WITH ITS NOSE!', 540, 1210, 66, GRN, '#06402a', pop(lt, wh - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wy, 'slam', { gain: 0.4 }); cue(st + wf, 'pop', { gain: 0.5 }); cue(st + wh, 'sparkle', { dur: 0.6, gain: 0.3 }); }

  // 6 dry nose normal
  { const st = cut(6), wd = Wd('dry', 6) - st, wn = Wd('normal', 6) - st, wnap = Wd('nap', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.07, note: 'dog naps with zzz, wakes; green tick NORMAL',
      draw(lt, d, t) { bgA(t); const sl = 1 - eio(seg(lt, wnap + 0.1, wnap + 0.6)); dog(540, 860, 1.1, { lid: sl, wet: 0, mouth: 'smile', t });
        for (let i = 0; i < 3; i++) { const k = ((t * 0.6 + i / 3) % 1); ctx.save(); ctx.globalAlpha = (1 - k) * sl; bigText('Z', 900 - k * 40, 560 - k * 260, 90 - i * 14, '#fff'); ctx.restore(); }
        K.pill('DRY NOSE', 540, 200, 84, ORG, '#fff', pop(lt, wd - 0.3)); if (lt > wn - 0.15) { K.pill('NORMAL!', 540, 1200, 90, GRN, '#06402a', pop(lt, wn - 0.1)); ctx.save(); ctx.strokeStyle = GRN; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const k = eio(seg(lt, wn, wn + 0.4)); ctx.beginPath(); ctx.moveTo(840, 1050); ctx.lineTo(840 + 50 * Math.min(1, k * 2), 1050 + 50 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(840 + 50 + 110 * (k - 0.5) * 2, 1100 - 150 * (k - 0.5) * 2); ctx.stroke(); ctx.restore(); } shade(); } });
    cue(st, 'whoosh'); cue(st + wnap + 0.2, 'pop', { gain: 0.4 }); cue(st + wn, 'sparkle', { dur: 0.7, gain: 0.4 }); }

  // 7 question
  { const st = cut(7), ww = Wd('wet', 7) - st, wd = Wd('dry', 7) - st, wt = Wd('tell', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.06, note: 'A: WET vs B: DRY, tagline',
      draw(lt, d, t) { bgA(t); dog(540, 560, 0.72, { wet: lt < wd ? 0.8 : 0, look: lt > wd ? -14 : 14, tongue: lt > wd ? 1 : 0, sniff: 1, t });
        K.pill('WET OR DRY?', 540, 180, 78, RED, '#fff', pop(lt, 0.05));
        K.pill('A: USUALLY WET', 540, 940, 62, BLUE, '#fff', pop(lt, ww - 0.1)); K.pill('B: USUALLY DRY', 540, 1070, 62, GRN, '#06402a', pop(lt, wd - 0.1));
        K.pill('Facts that blow your mind!', 540, 1200, 50, YEL, '#222', pop(lt, Math.min(d - 1.0, wt))); shade(); } });
    cue(st, 'whoosh'); cue(st + ww, 'pop', { gain: 0.5 }); cue(st + wd, 'pop', { gain: 0.5 }); cue(st + wt, 'sparkle', { dur: 0.6, gain: 0.2 }); }

  return { shots: S, cues: CUES };
}

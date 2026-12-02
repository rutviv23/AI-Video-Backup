// WHY DO CATS ALWAYS LAND ON THEIR FEET? bright colourful shot list (English audio)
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

  // ---- 0 hook: upside-down cat drops and flips to land on feet
  { const st = cut(0), td = Wd('upside', 0) - st, land = Wd('feet', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'cat falls upside down, flips, lands on feet',
      draw(lt, d, t) { sky(t); const fall = eio(seg(lt, 0.15, land + 0.1)); const y = lerp(260, 1030, fall * fall * 0.6 + fall * 0.4);
        const flip = eio(seg(lt, 0.7, land + 0.05)); const rot = Math.PI * (1 - flip) + Math.sin(lt * 6) * 0.05 * (1 - flip);
        const sq = lt > land + 0.08 ? 1 - 0.16 * Math.sin(clamp((lt - land - 0.08) / 0.3) * Math.PI) : 1;
        ctx.save(); ctx.translate(540, y); ctx.scale(1 / sq, sq); ctx.translate(-540, -y);
        cat(540, y, 1.05, { rot, face: lt < land ? 'wide' : 'happy', lf: lt < land ? 0.5 : 0, lb: lt < land ? -0.4 : 0, t }); ctx.restore();
        if (lt > land + 0.08) for (let i = 0; i < 8; i++) K.sparkle(540 + (hash(i) - 0.5) * 700, 900 + hash(i + 5) * 260, (18 + hash(i + 9) * 16) / 40, lt * 2 + i, clamp(1 - (lt - land - 0.08) / 0.9));
        K.pill('UPSIDE DOWN?!', 540, 190, 76, RED, '#fff', pop(lt, 0.1)); if (lt > land) K.pill('FEET FIRST!', 540, 340, 80, GRN, '#06402a', pop(lt, land + 0.05)); shade(); } });
    cue(st, 'whoosh'); cue(st + land + 0.08, 'thud', { gain: 0.5 }); cue(st + land + 0.1, 'sparkle', { dur: 0.8 }); }

  // ---- 1 Marey 1894: 12 photos a second
  { const st = cut(1), w94 = Wd('eighteen', 1) - st, w12 = Wd('twelve', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 780], zoom: 0.08, note: '1894 pill, grid of 12 small photo frames of a cat turning, 12 PHOTOS A SECOND',
      draw(lt, d, t) { stripes('#ffd23f', '#ffc000', t); K.pill('1894', 540, 190, 110, BLUE, '#fff', pop(lt, Math.max(0.05, w94 - 0.1)));
        for (let k = 0; k < 12; k++) { const col = k % 3, row = (k / 3) | 0, fx = 205 + col * 330, fy = 440 + row * 215; const a = pop(lt, 0.6 + k * 0.36, 0.2);
          if (a <= 0) continue; ctx.save(); ctx.translate(fx, fy); ctx.scale(a, a); rr(-150, -95, 300, 190, 18, '#fffdf2'); rr(-135, -80, 270, 160, 10, '#7fd4ff');
          ctx.save(); ctx.beginPath(); ctx.roundRect(-135, -80, 270, 160, 10); ctx.clip(); cat(0, 30, 0.34, { rot: Math.PI * (1 - k / 11), lf: 0.4 * Math.sin(k), face: 'wide' }); ctx.restore();
          ctx.font = '900 30px Inter'; ctx.fillStyle = '#0b2a55'; ctx.textAlign = 'left'; ctx.fillText(String(k + 1), -132, -62); ctx.restore(); }
        if (lt > w12) K.pill('12 PHOTOS A SECOND', 540, 1190, 54, RED, '#fff', pop(lt, w12 + 0.1)); } });
    cue(st, 'whoosh'); cue(st + w94, 'slam', { gain: 0.5 }); for (let k = 0; k < 12; k += 2) cue(st + 0.6 + k * 0.36, 'tock', { gain: 0.35 }); }

  // ---- 2 turns by itself, nothing to push
  { const st = cut(2), wself = Wd('itself', 2) - st, wnoth = Wd('nothing', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.1, note: 'cat spins in mid air, hand below with red X: NOTHING TO PUSH',
      draw(lt, d, t) { lin('#7a5cff', '#ff8ad4', 0, H); for (let i = 0; i < 30; i++) K.sparkle(hash(i) * W, hash(i + 3) * 1250, (10 + hash(i + 8) * 14) / 40, t + i, 0.5 + 0.4 * Math.sin(t * 3 + i));
        const rot = Math.PI * (1 - eio(seg(lt, 0.2, wself + 0.5)));
        cat(540, 680 + Math.sin(lt * 3) * 18, 1.3, { rot, face: 'wide', lf: 0.4, lb: -0.3, t });
        K.pill('TURNS BY ITSELF', 540, 190, 70, YEL, '#222', pop(lt, wself - 0.1));
        if (lt > wnoth - 0.2) { const a = pop(lt, wnoth - 0.2); ctx.save(); ctx.translate(540, 1100); ctx.scale(a, a); circ(0, 0, 90, '#ffdcb0'); rr(-30, 60, 60, 120, 20, '#ffdcb0'); ctx.restore(); K.redX(540, 1100, 0.8 * a, a); K.pill('NOTHING TO PUSH', 540, 1230, 56, RED, '#fff', pop(lt, wnoth)); } shade(); } });
    cue(st, 'whoosh'); cue(st + wself, 'boing', { gain: 0.5 }); cue(st + wnoth, 'slam', { gain: 0.4 }); }

  // ---- 3 inner ear
  { const st = cut(3), wear = Wd('ear', 3) - st, wdown = Wd('down', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 700], zoom: 0.1, note: 'big cat head, ear pulses with rings, DOWN arrow',
      draw(lt, d, t) { lin('#12c2b3', '#b6f5d8', 0, H); circ(540, 700, 430, 'rgba(255,255,255,.2)');
        ctx.save(); ctx.translate(540, 760); ctx.scale(3.4, 3.4); ctx.translate(-150, 60); cat(0, 0, 1, { face: 'wide', t }); ctx.restore();
        ctx.save(); ctx.globalAlpha = 1; for (let i = 0; i < 3; i++) { const k = (lt * 0.8 + i / 3) % 1; ctx.strokeStyle = `rgba(255,255,255,${1 - k})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(320, 330, 40 + k * 190, 0, TAU); ctx.stroke(); } ctx.restore();
        K.pill('INNER EAR', 300, 170, 70, BLUE, '#fff', pop(lt, wear - 0.1));
        if (lt > wdown - 0.3) { const a = pop(lt, wdown - 0.3); ctx.save(); ctx.translate(900, 690); ctx.scale(a, a); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-60, -140); ctx.lineTo(60, -140); ctx.lineTo(60, 20); ctx.lineTo(120, 20); ctx.lineTo(0, 160); ctx.lineTo(-120, 20); ctx.lineTo(-60, 20); ctx.closePath(); ctx.fill(); ctx.restore(); K.pill('WHICH WAY IS DOWN', 540, 1190, 54, YEL, '#222', pop(lt, wdown - 0.1)); } shade(); } });
    cue(st, 'whoosh'); cue(st + wear, 'pop', { gain: 0.5 }); cue(st + wdown, 'pop', { gain: 0.5 }); }

  // ---- 4 bend and twist
  { const st = cut(4), wbend = Wd('bends', 4) - st, wfront = Wd('front', 4) - st, wopp = Wd('opposite', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.1, note: 'cat bends in the middle, front/back halves twist opposite ways with arrows',
      draw(lt, d, t) { lin('#ff8a1f', '#ffd23f', 0, H);
        const b = eio(seg(lt, wbend - 0.1, wbend + 0.5)), tw = eio(seg(lt, wfront, wopp + 0.4));
        cat(540, 800, 1.5, { bend: 0.5 * b, lf: -1.9 * tw, lb: 1.9 * tw, face: 'wide', t });
        K.pill('BEND IN THE MIDDLE', 540, 190, 60, BLUE, '#fff', pop(lt, wbend - 0.1));
        if (lt > wfront - 0.1) { curved(780, 520, 120, -2.6, 0.3, TEAL, 18, eio(seg(lt, wfront - 0.1, wfront + 0.5))); K.pill('FRONT HALF', 800, 330, 44, TEAL, '#fff', pop(lt, wfront)); }
        if (lt > wopp - 0.5) { curved(290, 520, 120, -0.5, -3.4, RED, 18, eio(seg(lt, wopp - 0.5, wopp + 0.2))); K.pill('BACK HALF', 260, 330, 44, RED, '#fff', pop(lt, wopp - 0.4)); }
        K.pill('OPPOSITE WAYS!', 540, 1190, 62, GRN, '#06402a', pop(lt, wopp)); shade(); } });
    cue(st, 'whoosh'); cue(st + wbend, 'boing', { gain: 0.5 }); cue(st + wfront, 'pop', { gain: 0.5 }); cue(st + wopp, 'pop', { gain: 0.5 }); }

  // ---- 5 tuck, stretch, flip
  { const st = cut(5), wtuck = Wd('tuck', 5) - st, wstr = Wd('stretch', 5) - st, wflip = Wd('flips', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.1, note: 'cat tucks legs, stretches, then flips with ghost trail',
      draw(lt, d, t) { stripes('#35d07f', '#2fbf67', t);
        const tuck = eio(seg(lt, wtuck, wtuck + 0.4)) * (1 - eio(seg(lt, wstr, wstr + 0.3))), str = eio(seg(lt, wstr, wstr + 0.4));
        const rot = Math.PI * (1 - eio(seg(lt, wflip - 0.2, wflip + 0.7)));
        for (let g = 3; g >= 1; g--) if (lt > wflip - 0.1) { ctx.save(); ctx.globalAlpha = 0.18; cat(540, 780, 1.4, { rot: rot + g * 0.35, lenF: 70, lenB: 70, face: 'wide', t }); ctx.restore(); }
        cat(540, 780, 1.4, { rot, lenF: lerp(70, 28, tuck), lenB: lerp(70, 120, str), lf: 0, lb: 0, face: 'wide', t });
        K.pill('TUCK', 270, 190, 70, BLUE, '#fff', pop(lt, wtuck)); K.pill('STRETCH', 780, 190, 70, ORG, '#fff', pop(lt, wstr)); K.pill('FLIP!', 540, 1190, 90, RED, '#fff', pop(lt, wflip - 0.05)); shade(); } });
    cue(st, 'whoosh'); cue(st + wtuck, 'pop', { gain: 0.5 }); cue(st + wstr, 'pop', { gain: 0.5 }); cue(st + wflip, 'zip', { gain: 0.6 }); }

  // ---- 6 needs space, not every cat, don't try at home
  { const st = cut(6), wsp = Wd('space', 6) - st, wnot = Wd('not', 6) - st, wnev = Wd('never', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 780], zoom: 0.08, note: 'ruler with cat, NEEDS SPACE, then red NO TRY AT HOME',
      draw(lt, d, t) { lin('#2f7bff', '#9fd3ff', 0, H);
        rr(150, 430, 780, 24, 12, '#fff'); for (let i = 0; i <= 8; i++) rr(150 + i * 97 - 3, 430, 6, i % 2 ? 40 : 70, 3, '#fff');
        const y = lerp(300, 880, eio(seg(lt, 0.1, wsp + 0.4)));
        cat(540, y, 0.8, { rot: Math.PI * (1 - eio(seg(lt, 0.8, wsp + 0.3))) * 0.9, face: 'wide', t });
        K.pill('NEEDS SPACE', 540, 190, 80, YEL, '#222', pop(lt, wsp - 0.1));
        if (lt > wnot - 0.1) K.pill('NOT EVERY CAT IS GOOD AT IT', 540, 1090, 46, PINK, '#fff', pop(lt, wnot - 0.1));
        if (lt > wnev - 0.1) { K.redX(540, 740, 0.9 * pop(lt, wnev - 0.1), pop(lt, wnev - 0.1)); K.pill('DON\'T TRY AT HOME', 540, 1210, 58, RED, '#fff', pop(lt, wnev)); } shade(); } });
    cue(st, 'whoosh'); cue(st + wsp, 'pop', { gain: 0.5 }); cue(st + wnev, 'slam', { gain: 0.5 }); }

  // ---- 7 question + tagline
  { const st = cut(7), wsp = Wd('bendy', 7) - st, wear = Wd('super', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.08, note: 'A: BENDY SPINE vs B: SUPER EARS, tagline',
      draw(lt, d, t) { sky(t); cat(540, 560 + Math.sin(t * 3) * 10, 0.95, { face: 'smug', tail: 1, t });
        K.pill('WHICH IS COOLER?', 540, 190, 66, RED, '#fff', pop(lt, 0.05));
        K.pill('A: BENDY SPINE', 540, 910, 62, GRN, '#06402a', pop(lt, wsp)); K.pill('B: SUPER EARS', 540, 1040, 62, BLUE, '#fff', pop(lt, wear));
        K.pill('Facts that blow your mind!', 540, 1180, 50, YEL, '#222', pop(lt, Math.min(d - 0.8, wear + 0.9))); shade(); } });
    cue(st, 'whoosh'); cue(st + wsp, 'pop', { gain: 0.5 }); cue(st + wear, 'pop', { gain: 0.5 }); cue(st + Math.min(T.dur - 0.8, 0) + 0.01, 'sparkle', { dur: 0.6, gain: 0.2 }); }

  return { shots: S, cues: CUES };
}

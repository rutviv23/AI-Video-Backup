// WHY IS INDIA'S TIME HALF AN HOUR OFF: bright, cheerful shot list (no country maps, only simple shapes).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.28) => eob(seg(lt, t0, t0 + dur));
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', TEAL = '#0fb5a6', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff5fb0', NAVY = '#14306b';
  const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const ln = (x1, y1, x2, y2, c, w) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); };
  const bg = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); };
  const rays = (x, y, t, c) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.12); ctx.fillStyle = c; for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1500, -130); ctx.lineTo(1500, 130); ctx.fill(); } ctx.restore(); };
  const cloud = (x, y, s) => [[0, 0, 60], [55, -22, 70], [120, 0, 58], [60, 18, 62]].forEach(([dx, dy, r]) => circ(x + dx * s, y + dy * s, r * s, '#fff'));
  const hills = () => { ctx.fillStyle = '#4ddb7c'; ctx.beginPath(); ctx.ellipse(250, 1620, 900, 300, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#2fbf67'; ctx.beginPath(); ctx.ellipse(950, 1700, 800, 300, 0, 0, TAU); ctx.fill(); };
  const sky = (t) => { bg('#2aa8ff', '#cdf3ff'); cloud(((t * 22) % 1500) - 260, 520, 1.1); cloud(((t * 15 + 800) % 1500) - 260, 1150, 0.9); hills(); };
  const sun = (x, y, r, t) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.5); for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ln(r * 1.2, 0, r * 1.55, 0, ORG, r * 0.14); } ctx.restore(); circ(x, y, r, YEL);
    circ(x - r * 0.3, y - r * 0.1, r * 0.09, '#5a3200'); circ(x + r * 0.3, y - r * 0.1, r * 0.09, '#5a3200'); ctx.beginPath(); ctx.arc(x, y + r * 0.1, r * 0.4, 0.2, Math.PI - 0.2); ctx.strokeStyle = '#5a3200'; ctx.lineWidth = r * 0.09; ctx.stroke(); };
  // clock: hour in decimal hours
  const clock = (x, y, r, hr, rim = RED, t = 0) => { circ(x, y + r * 0.06, r * 1.08, 'rgba(10,30,80,.22)'); circ(x, y, r * 1.08, rim); circ(x, y, r * 0.92, '#fff');
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; circ(x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76, r * (i % 3 ? 0.025 : 0.05), NAVY); }
    const ha = (hr % 12) / 12 * TAU - Math.PI / 2, ma = (hr % 1) * TAU - Math.PI / 2;
    ln(x, y, x + Math.cos(ha) * r * 0.45, y + Math.sin(ha) * r * 0.45, NAVY, r * 0.09); ln(x, y, x + Math.cos(ma) * r * 0.68, y + Math.sin(ma) * r * 0.68, ORG, r * 0.055); circ(x, y, r * 0.08, NAVY); };
  const globe = (x, y, r, spin) => { circ(x, y, r, '#2f8fff'); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    for (let i = 0; i < 6; i++) { const u = (((i * 0.19 + spin) % 1) + 1) % 1, gx = x - r * 1.5 + u * r * 3, gy = y + [-0.5, 0.25, -0.1, 0.55, -0.62, 0.05][i] * r; ctx.fillStyle = GRN; ctx.beginPath(); ctx.ellipse(gx, gy, r * 0.28, r * 0.19, i, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(gx + r * 0.2, gy + r * 0.13, r * 0.15, r * 0.12, -i, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { const u = (((i / 6 + spin) % 1) + 1) % 1; ctx.beginPath(); ctx.ellipse(x, y, Math.abs(Math.cos(u * Math.PI)) * r + 1, r, 0, 0, TAU); ctx.stroke(); }
    circ(x - r * 0.35, y - r * 0.4, r * 0.3, 'rgba(255,255,255,.18)'); ctx.restore(); };
  const bob = (t, a = 10, f = 3) => Math.sin(t * f) * a;
  const pill = K.pill;

  // 0 hook
  { const st = cut(0), half = Wd('half', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'big clock, WHY THE EXTRA HALF HOUR',
      draw(lt, d, t) { bg('#ffcf33', '#ff7a45'); rays(540, 720, t, 'rgba(255,255,255,.16)');
        clock(540, 740 + bob(t, 10), 340, 12 + 0.5 * eio(seg(lt, 0.2, 1.4)), RED, t);
        pill("INDIA'S TIME", 540, 200, 84, '#fff', NAVY, pop(lt, 0.02));
        pill('+5:30', 540, 1180, 130, BLUE, '#fff', pop(lt, 0.3) * (1 + 0.05 * Math.sin(t * 7)));
        pill('WHY THE :30?', 540, 350, 68, RED, '#fff', pop(lt, half)); } });
    cue(st + 0.05, 'pop', { gain: 0.7 }); cue(st + 0.3, 'pop', { gain: 0.5 }); cue(st + half, 'boing', { gain: 0.5 }); }

  // 1 earth turns 15 degrees per hour, whole-hour zones
  { const st = cut(1), f = Wd('fifteen', 1) - st, whole = Wd('whole', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'spinning globe, 15 degrees = 1 hour, whole hour chips',
      draw(lt, d, t) { bg('#1e5fd6', '#6fd3ff'); rays(540, 700, t, 'rgba(255,255,255,.08)');
        globe(540, 690, 300, lt * 0.16);
        sun(160, 260 + bob(t, 8), 75, t);
        pill('15° = 1 HOUR', 620, 250, 76, YEL, NAVY, pop(lt, f));
        ['+4', '+5', '+6'].forEach((s, i) => pill(s, 250 + i * 290, 1140 + bob(t + i, 8, 4), 90, [PINK, GRN, ORG][i], '#fff', pop(lt, whole - 0.7 + i * 0.22)));
        pill('WHOLE HOURS', 540, 390, 58, '#fff', NAVY, pop(lt, whole)); } });
    cue(st, 'whoosh'); cue(st + f, 'pop', { gain: 0.6 }); [0, 1, 2].forEach((i) => cue(st + whole - 0.7 + i * 0.22, 'plop', { gain: 0.5 })); }

  // 2 line near Mirzapur
  { const st = cut(2), mz = Wd('mirzapur', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.12, note: 'a glowing line drops past a pin labelled MIRZAPUR',
      draw(lt, d, t) { sky(t); const p = eo(seg(lt, 0.1, 1.1)); clock(215, 560 + bob(t, 10), 135, 5.5, ORG, t); clock(865, 560 - bob(t, 10), 135, 5.5, BLUE, t);
        ln(540, 280, 540, lerp(280, 1200, p), '#fff', 40); ln(540, 280, 540, lerp(280, 1200, p), RED, 20);
        const a = pop(lt, mz - 0.25); if (a > 0) { ctx.save(); ctx.translate(540, 760 + bob(t, 8, 5)); ctx.scale(a, a); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-190, -200, -130, -340, 0, -340); ctx.bezierCurveTo(130, -340, 190, -200, 0, 0); ctx.fill(); circ(0, -215, 62, '#fff'); ctx.restore(); }
        pill('ONE LINE SETS THE CLOCK', 540, 200, 56, NAVY, '#fff', pop(lt, 0.15));
        pill('MIRZAPUR', 540, 900, 90, YEL, NAVY, pop(lt, mz - 0.1));
        pill('UTTAR PRADESH', 540, 1045, 48, '#fff', NAVY, pop(lt, mz + 0.15)); } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 0.7, gain: 0.5 }); cue(st + mz - 0.2, 'pop', { gain: 0.7 }); }

  // 3 82.5 E = 5.5 hours
  { const st = cut(3), e = Wd('eighty', 3) - st, five = Wd('five', 3) - st, gw = Wd('greenwich', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: '82.5° E and two clocks: London 12:00, India 5:30',
      draw(lt, d, t) { bg('#7b4dff', '#ff6bb5'); rays(540, 500, t, 'rgba(255,255,255,.09)');
        pill('82.5° EAST', 540, 260, 118, YEL, NAVY, pop(lt, e));
        pill('82.5 ÷ 15 = 5.5 HOURS', 540, 460, 58, '#fff', NAVY, pop(lt, five));
        const hr = 12 + 5.5 * eio(seg(lt, five, five + 1.3));
        clock(285, 820, 190, 12, BLUE, t); clock(795, 820, 190, hr, ORG, t);
        pill('LONDON', 285, 1090, 52, BLUE, '#fff', pop(lt, 0.3)); pill('INDIA', 795, 1090, 52, ORG, '#fff', pop(lt, 0.5));
        pill('12:00', 285, 1195, 58, '#fff', NAVY, pop(lt, gw - 1.4)); pill('5:30', 795, 1195, 58, '#fff', NAVY, pop(lt, five + 1.3)); } });
    cue(st, 'whoosh'); cue(st + e, 'pop', { gain: 0.6 }); cue(st + five, 'tock'); cue(st + five + 0.4, 'tock'); cue(st + five + 0.8, 'tock'); cue(st + five + 1.3, 'sparkle', { dur: 0.8, gain: 0.5 }); }

  // 4 wide country: the sun reaches one end 2 hours before the other
  { const st = cut(4), wide = Wd('wide', 4) - st, two = Wd('two', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.07, note: 'sun travels from Arunachal (east, right) to Gujarat (west, left)',
      draw(lt, d, t) { const p = eio(seg(lt, 0.4, d - 0.5)); bg('#ff9a5a', '#ffe59a'); hills();
        const x = lerp(850, 230, p), y = 640 - Math.sin(p * Math.PI) * 170;
        ctx.setLineDash([4, 34]); ctx.beginPath(); ctx.moveTo(850, 640); ctx.quadraticCurveTo(540, 300, 230, 640); ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke(); ctx.setLineDash([]);
        sun(x, y, 105, t);
        // double arrow across the width
        const a = eo(seg(lt, wide, wide + 0.5)); ln(540 - 310 * a, 830, 540 + 310 * a, 830, NAVY, 18);
        if (a > 0.9) { ln(230, 830, 275, 795, NAVY, 18); ln(230, 830, 275, 865, NAVY, 18); ln(850, 830, 805, 795, NAVY, 18); ln(850, 830, 805, 865, NAVY, 18); }
        pill('SUNRISE', 540, 200, 90, '#fff', RED, pop(lt, 0.15));
        pill('GUJARAT', 260, 960, 56, BLUE, '#fff', pop(lt, 0.5)); pill('ARUNACHAL', 790, 960, 56, GRN, '#06402a', pop(lt, 0.3));
        pill('WEST', 260, 1070, 40, '#fff', NAVY, pop(lt, 0.7)); pill('EAST: SUN FIRST', 790, 1070, 40, '#fff', NAVY, pop(lt, 0.9));
        pill('ABOUT 2 HOURS', 540, 1200, 80, RED, '#fff', pop(lt, two)); } });
    cue(st, 'whoosh'); cue(st + wide, 'zip', { gain: 0.5 }); cue(st + two, 'pop', { gain: 0.8 }); }

  // 5 Assam tea gardens one hour ahead
  { const st = cut(5), assam = Wd('assam', 5) - st, one = Wd('one', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'tea garden rows, clock jumps one hour ahead',
      draw(lt, d, t) { bg('#56c8ff', '#e6fbff');
        for (let r = 0; r < 6; r++) { const y = 900 + r * 130; ctx.fillStyle = r % 2 ? '#2fae57' : '#45cf6d'; ctx.fillRect(-300, y, W + 600, 800);
          for (let i = -1; i < 10; i++) circ(i * 130 + (r % 2) * 65 + bob(t + i + r, 5, 2.5), y + 8, 74, r % 2 ? '#2fae57' : '#45cf6d'); }
        const hr = 12 + eio(seg(lt, one, one + 0.6));
        clock(540, 560 + bob(t, 8), 250, hr, GRN, t);
        pill('ASSAM TEA GARDENS', 540, 180, 66, '#fff', '#0b6b33', pop(lt, assam - 0.2));
        pill('+1 HOUR', 540, 930, 104, RED, '#fff', pop(lt, one));
        pill('"TEA GARDEN TIME"', 540, 1140, 56, YEL, NAVY, pop(lt, one + 0.45)); } });
    cue(st, 'whoosh'); cue(st + one, 'boing', { gain: 0.6 }); cue(st + one + 0.45, 'pop', { gain: 0.5 }); }

  // 6 question
  { const st = cut(6), one = Wd('one', 6) - st, two = Wd('two', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.06, note: 'A: one time zone, B: two; tagline',
      draw(lt, d, t) { bg('#19c3b1', '#2f7bff'); rays(540, 700, t, 'rgba(255,255,255,.1)');
        pill('YOUR PICK?', 540, 200, 92, '#fff', NAVY, pop(lt, 0.05));
        clock(285, 560 + bob(t, 10), 190, 5.5, ORG, t);
        clock(720, 520 - bob(t, 10), 135, 5.5, PINK, t); clock(890, 650 + bob(t, 10), 135, 6.5, GRN, t);
        pill('A: ONE', 285, 870, 78, ORG, '#fff', pop(lt, one - 0.1)); pill('B: TWO', 800, 870, 78, PINK, '#fff', pop(lt, two - 0.1));
        pill('Facts that blow your mind!', 540, 1140, 54, YEL, NAVY, pop(lt, Math.min(two + 0.3, d - 1))); } });
    cue(st, 'whoosh'); cue(st + one - 0.1, 'pop', { gain: 0.6 }); cue(st + two - 0.1, 'pop', { gain: 0.6 }); cue(st + two + 0.3, 'sparkle', { dur: 1, gain: 0.5 }); }

  return { shots: S, cues: CUES };
}

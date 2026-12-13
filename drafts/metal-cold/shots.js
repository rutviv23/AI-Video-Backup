// WHY DOES METAL FEEL COLDER THAN WOOD: bright, cheerful shot list.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.28) => eob(seg(lt, t0, t0 + dur));
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff5fb0', NAVY = '#14306b', INK = '#3a2108';
  const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const ell = (x, y, a, b, f, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, a, b, rot, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const ln = (x1, y1, x2, y2, c, w) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); };
  const arrow = (x1, y1, x2, y2, c, w) => { const a = Math.atan2(y2 - y1, x2 - x1); ln(x1, y1, x2, y2, c, w); ln(x2, y2, x2 - Math.cos(a - 0.6) * w * 2.2, y2 - Math.sin(a - 0.6) * w * 2.2, c, w); ln(x2, y2, x2 - Math.cos(a + 0.6) * w * 2.2, y2 - Math.sin(a + 0.6) * w * 2.2, c, w); };
  const bg = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); };
  const rays = (x, y, t, c) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.12); ctx.fillStyle = c; for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1500, -130); ctx.lineTo(1500, 130); ctx.fill(); } ctx.restore(); };
  const table = (y = 1110) => { ctx.fillStyle = '#fff3d6'; ctx.fillRect(-300, y, W + 600, 1200); ctx.fillStyle = '#ffd98a'; ctx.fillRect(-300, y, W + 600, 34); };
  const eyes = (x, y, d, r, mood) => { [-d, d].forEach((dx) => { circ(x + dx, y, r, INK); circ(x + dx - r * 0.3, y - r * 0.35, r * 0.34, '#fff'); });
    ctx.strokeStyle = INK; ctx.lineWidth = r * 0.55; ctx.lineCap = 'round'; ctx.beginPath();
    if (mood === 'o') { ctx.ellipse(x, y + r * 2.6, r * 0.8, r * 1, 0, 0, TAU); ctx.fillStyle = INK; ctx.fill(); }
    else if (mood === 'sad') { ctx.arc(x, y + r * 3.4, d * 0.6, Math.PI + 0.5, TAU - 0.5); ctx.stroke(); }
    else { ctx.arc(x, y + r * 1.6, d * 0.7, 0.35, Math.PI - 0.35); ctx.stroke(); } };
  // spoons: origin = centre, standing upright
  const spoon = (x, y, s, rot, wood, mood = 'smile') => { const c = wood ? '#c9813f' : '#c3d3e3', hi = wood ? '#e2a562' : '#f3f9ff', sh = wood ? '#a2622b' : '#93a9c0';
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    rr(-34, 0, 68, 360, 34, sh); rr(-30, 0, 46, 350, 23, c); ell(0, -110, 148, 190, sh); ell(-4, -116, 138, 180, c); ell(-60, -190, 32, 62, hi, 0.55);
    if (wood) { ctx.strokeStyle = 'rgba(120,70,30,.35)'; ctx.lineWidth = 7; [0, 1].forEach((i) => { ctx.beginPath(); ctx.moveTo(60 + i * 30, -230 + i * 30); ctx.quadraticCurveTo(100 + i * 20, -140, 50 + i * 30, -30 - i * 20); ctx.stroke(); }); }
    eyes(0, -120, 52, 20, mood); ctx.restore(); };
  const thermo = (x, y, v, col) => { rr(x - 34, y - 250, 68, 270, 34, '#fff'); circ(x, y + 40, 62, '#fff'); circ(x, y + 40, 44, col); rr(x - 17, y + 20 - 230 * v, 34, 230 * v, 17, col); for (let i = 0; i < 5; i++) ln(x + 46, y - 200 + i * 45, x + 74, y - 200 + i * 45, '#fff', 9); };
  // hand: a friendly open palm seen from the front
  const hand = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = '#ffb98a';
    [[-105, -190, -0.12], [-35, -235, -0.03], [35, -225, 0.05], [102, -180, 0.14]].forEach(([dx, dy, r]) => { ctx.save(); ctx.translate(dx, dy); ctx.rotate(r); rr(-32, -80, 64, 190, 32, c); ctx.restore(); });
    ctx.save(); ctx.translate(-150, 20); ctx.rotate(-0.75); rr(-36, -110, 72, 200, 36, c); ctx.restore(); rr(-145, -130, 285, 300, 100, c); ctx.restore(); };
  const heat = (x1, y1, x2, y2, lt, n, speed, w = 20) => { const a = Math.atan2(y2 - y1, x2 - x1), len = Math.hypot(x2 - x1, y2 - y1); for (let i = 0; i < n; i++) { const u = (lt * speed + i / n) % 1, d = u * len; const x = x1 + Math.cos(a) * d, y = y1 + Math.sin(a) * d; circ(x, y, w, '#fff'); circ(x, y, w * 0.7, ORG); } };
  const cube = (x, y, s, melt) => { const h = s * (1 - 0.7 * melt), w = s * (1 + 0.2 * melt); rr(x - w / 2, y - h, w, h, 26, '#9fe0ff'); rr(x - w / 2 + 16, y - h + 14, w * 0.3, h * 0.45, 14, '#e4f8ff'); if (h > 70) eyes(x, y - h * 0.55, w * 0.17, 12, melt > 0.35 ? 'o' : 'smile'); };
  const bob = (t, a = 10, f = 3) => Math.sin(t * f) * a;
  const pill = K.pill;

  // 0 hook
  { const st = cut(0), m = Wd('metal', 0) - st, cold = Wd('colder', 0) - st, wd = Wd('wooden', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'metal spoon shivers, wooden spoon smiles',
      draw(lt, d, t) { bg('#2aa8ff', '#c9f1ff'); rays(540, 720, t, 'rgba(255,255,255,.16)'); table();
        spoon(290 + bob(t, lt > cold ? 9 : 4, 38), 720, 1.15, -0.1, false, 'o'); spoon(790, 720 + bob(t, 12), 1.15, 0.1, true);
        pill('WHY SO COLD?', 540, 210, 96, '#fff', NAVY, pop(lt, 0.02));
        pill('METAL', 290, 1180, 70, BLUE, '#fff', pop(lt, Math.min(m, 0.3))); pill('WOOD', 790, 1180, 70, ORG, '#fff', pop(lt, 0.45));
        pill('BRR!', 290, 370, 76, RED, '#fff', pop(lt, cold) * (1 + 0.06 * Math.sin(t * 9))); } });
    cue(st + 0.05, 'pop', { gain: 0.7 }); cue(st + cold, 'boing', { gain: 0.5 }); cue(st + wd, 'pop', { gain: 0.4 }); }

  // 1 same temperature
  { const st = cut(1), same = Wd('temperature', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'two thermometers rise to the same level',
      draw(lt, d, t) { bg('#8a5bff', '#ff8cc6'); rays(540, 600, t, 'rgba(255,255,255,.09)'); table(1180);
        const v = 0.55 * eo(seg(lt, 0.2, 1.1));
        spoon(190, 800, 0.75, -0.08, false); spoon(890, 800, 0.75, 0.08, true); thermo(390, 800, v, RED); thermo(690, 800, v, RED);
        pill('SAME ROOM', 540, 220, 92, '#fff', NAVY, pop(lt, 0.1));
        pill('=', 540, 700 + bob(t, 10), 140, YEL, NAVY, pop(lt, same - 0.2));
        pill('SAME TEMPERATURE!', 540, 400, 72, RED, '#fff', pop(lt, same)); } });
    cue(st, 'whoosh'); cue(st + same, 'sparkle', { dur: 0.8, gain: 0.5 }); }

  // 2 skin feels heat leaving
  { const st = cut(2), fast = Wd('fast', 2) - st, leave = Wd('leaving', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'heat dots leave a hand into a cold plate',
      draw(lt, d, t) { bg('#19c3b1', '#c7fff2'); rays(540, 600, t, 'rgba(255,255,255,.1)');
        rr(120, 1010, 840, 110, 40, '#8fa6bf'); rr(120, 1000, 840, 80, 40, '#d5e2ef');
        hand(540, 590 + bob(t, 10), 1.25);
        [380, 540, 700].forEach((x, i) => heat(x, 700, x, 990, lt + i * 0.17, 3, 1.1));
        pill('YOUR SKIN FEELS...', 540, 190, 74, '#fff', NAVY, pop(lt, 0.05));
        pill('HEAT LEAVING!', 540, 1180, 80, ORG, '#fff', pop(lt, leave - 0.2)); } });
    cue(st, 'whoosh'); cue(st + fast, 'slide', { dur: 0.8, gain: 0.5 }); cue(st + leave - 0.2, 'pop', { gain: 0.6 }); }

  // 3 hundreds of times faster: a heat race
  { const st = cut(3), h = Wd('hundreds', 3) - st, wd = Wd('wood', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.07, note: 'heat race: metal bar zooms, wood bar crawls',
      draw(lt, d, t) { bg('#1e3fbf', '#5fc4ff'); rays(540, 500, t, 'rgba(255,255,255,.08)');
        pill('HEAT RACE', 540, 210, 100, YEL, NAVY, pop(lt, 0.05));
        const bar = (y, body, fill, p) => { rr(100, y, 880, 130, 65, body); rr(112, y + 12, 130 + 726 * p, 106, 53, fill); };
        const pm = eo(seg(lt, 0.4, 1.3)), pw = 0.1 * seg(lt, 0.4, d);
        pill('METAL', 260, 450, 66, '#fff', NAVY, pop(lt, 0.2)); bar(530, '#d5e2ef', RED, pm); if (pm > 0.95) heat(160, 595, 920, 595, lt, 6, 1.6, 26);
        pill('WOOD', 250, 790, 66, '#fff', INK, pop(lt, 0.35)); bar(870, '#d99a58', RED, pw);
        circ(240 + 726 * pw, 935, 40, '#fff'); eyes(240 + 726 * pw, 925, 14, 6, 'sad');
        pill('100s OF TIMES FASTER', 540, 1160, 66, RED, '#fff', pop(lt, h)); } });
    cue(st, 'whoosh'); cue(st + 0.4, 'zip', { gain: 0.6 }); cue(st + h, 'pop', { gain: 0.8 }); cue(st + wd, 'tock'); }

  // 4 tiled floor vs rug
  { const st = cut(4), tile = Wd('tiled', 4) - st, rug = Wd('rug', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.08, note: 'left foot on tiles shivers, right foot on rug is cosy',
      draw(lt, d, t) { bg('#ffcf33', '#ff8a5c'); rays(540, 500, t, 'rgba(255,255,255,.14)');
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) rr(-190 + i * 180, 870 + j * 180, 172, 172, 14, (i + j) % 2 ? '#bfe4ff' : '#e9f7ff');
        rr(570, 870, 700, 720, 40, '#e0447c'); for (let j = 0; j < 7; j++) ln(610, 930 + j * 90, 1200, 930 + j * 90, '#ff86b4', 22);
        const foot = (x, y, mood) => { rr(x - 62, y - 500, 124, 400, 40, '#2f7bff'); rr(x - 74, y - 250, 148, 50, 22, '#1c5fd6'); ell(x, y - 80, 112, 160, '#ffb98a'); [-78, -30, 18, 62].forEach((dx, i) => circ(x + dx, y + 66 - i * 7, 30 - i * 2, '#ffb98a')); eyes(x, y - 120, 40, 15, mood); };
        foot(290 + bob(t, lt > tile ? 9 : 2, 40), 950, 'o'); foot(800, 950 + bob(t, 6), 'smile');
        pill('SAME REASON!', 540, 210, 90, '#fff', NAVY, pop(lt, 0.05));
        pill('TILE: BRR!', 290, 380, 62, BLUE, '#fff', pop(lt, tile)); pill('RUG: COSY', 800, 380, 62, RED, '#fff', pop(lt, rug - 0.1)); } });
    cue(st, 'whoosh'); cue(st + tile, 'pop', { gain: 0.6 }); cue(st + rug, 'plop', { gain: 0.6 }); }

  // 5 ice cube test
  { const st = cut(5), ice = Wd('ice', 5) - st, tray = Wd('tray', 5) - st, board = Wd('board', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 780], zoom: 0.07, note: 'ice on metal tray melts into a puddle, ice on wood stays',
      draw(lt, d, t) { bg('#2ecb74', '#d8ffd0'); rays(540, 600, t, 'rgba(255,255,255,.12)'); table(980);
        const fast = eio(seg(lt, 0.7, d - 0.4)), slow = 0.18 * fast;
        rr(80, 920, 420, 90, 30, '#8fa6bf'); rr(80, 910, 420, 66, 30, '#d5e2ef'); rr(580, 920, 420, 90, 26, '#a2622b'); rr(580, 910, 420, 66, 26, '#d99a58');
        ell(290, 935, 90 + 110 * fast, 16 + 18 * fast, '#6fc8ff');
        cube(290, 938, 240, fast); cube(790, 938, 240, slow);
        pill('TRY IT!', 540, 190, 100, RED, '#fff', pop(lt, 0.05));
        pill('ICE CUBE TEST', 540, 360, 62, '#fff', NAVY, pop(lt, ice));
        pill('METAL TRAY', 290, 1090, 54, BLUE, '#fff', pop(lt, tray - 0.3)); pill('WOOD BOARD', 790, 1090, 54, ORG, '#fff', pop(lt, board - 0.4));
        pill('MELTS FIRST!', 290, 540 + bob(t, 6), 56, YEL, NAVY, pop(lt, board)); } });
    cue(st, 'whoosh'); cue(st + ice, 'pop', { gain: 0.6 }); cue(st + 0.8, 'bubbles', { dur: 1.8, gain: 0.4 }); cue(st + board, 'sparkle', { dur: 0.7, gain: 0.5 }); }

  // 6 hot sun flips it
  { const st = cut(6), flip = Wd('flips', 6) - st, hot = Wd('hotter', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.05, note: 'hot sun, metal spoon sweats and turns hot',
      draw(lt, d, t) { bg('#ff5b3d', '#ffd23f'); table(1110);
        ctx.save(); ctx.translate(540, 450); ctx.rotate(t * 0.5); for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ln(175, 0, 235, 0, '#fff3a0', 24); } ctx.restore(); circ(540, 450, 135, '#ffe14a'); eyes(540, 430, 48, 17, 'smile');
        spoon(290 + bob(t, lt > hot ? 8 : 2, 40), 760, 1.05, -0.1, false, 'o'); spoon(790, 760, 1.05, 0.1, true);
        if (lt > hot) [[140, 560], [450, 600], [160, 760]].forEach(([x, y], i) => { const u = (lt * 1.2 + i * 0.3) % 1; ell(x, y + u * 80, 18, 28, '#6fc8ff'); });
        pill('HOT SUN: IT FLIPS!', 540, 210, 64, NAVY, '#fff', pop(lt, Math.min(flip - 0.4, 0.2)));
        pill('METAL: OUCH!', 320, 1180, 56, RED, '#fff', pop(lt, hot - 0.2)); pill('WOOD: WARM', 790, 1180, 56, ORG, '#fff', pop(lt, hot + 0.1)); } });
    cue(st, 'whoosh'); cue(st + flip, 'sizzle', { dur: 1.2, gain: 0.4 }); cue(st + hot, 'boing', { gain: 0.5 }); }

  // 7 question
  { const st = cut(7), metal = Wd('metal', 7) - st, wood = Wd('wood', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.06, note: 'two benches, A metal or B wood; tagline',
      draw(lt, d, t) { bg('#19c3b1', '#2f7bff'); rays(540, 700, t, 'rgba(255,255,255,.1)');
        const bench = (x, y, c, c2) => { [0, 1].forEach((i) => rr(x - 190, y - 170 + i * 78, 380, 58, 24, c)); rr(x - 210, y, 420, 66, 26, c2); [-170, 135].forEach((dx) => rr(x + dx, y + 50, 36, 130, 14, c2)); ln(x - 170, y - 180, x - 170, y + 20, c2, 30); ln(x + 170, y - 180, x + 170, y + 20, c2, 30); };
        for (let i = 0; i < 18; i++) circ((i * 197) % 1080 + bob(t + i, 14, 2), (t * 90 + i * 131) % 1150, 9, 'rgba(255,255,255,.9)');
        bench(285, 640 + bob(t, 8), '#d5e2ef', '#8fa6bf'); bench(795, 640 - bob(t, 8), '#e2a562', '#a2622b');
        pill('COLD MORNING!', 540, 200, 88, '#fff', NAVY, pop(lt, 0.05)); pill('YOUR PICK?', 540, 360, 64, RED, '#fff', pop(lt, 0.5));
        pill('A: METAL', 285, 940, 70, BLUE, '#fff', pop(lt, metal - 0.1)); pill('B: WOOD', 795, 940, 70, ORG, '#fff', pop(lt, wood - 0.1));
        pill('Facts that blow your mind!', 540, 1140, 54, YEL, NAVY, pop(lt, Math.min(wood + 0.3, d - 1))); } });
    cue(st, 'whoosh'); cue(st + metal - 0.1, 'pop', { gain: 0.6 }); cue(st + wood - 0.1, 'pop', { gain: 0.6 }); cue(st + wood + 0.3, 'sparkle', { dur: 1, gain: 0.5 }); }

  return { shots: S, cues: CUES };
}

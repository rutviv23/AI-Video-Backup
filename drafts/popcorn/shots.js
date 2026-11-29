// WHY DOES POPCORN POP (English audio): bright, cheerful shot list.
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
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', BLUE = '#2476ff', GRN = '#35d07f', PUR = '#7a4dff', INK = '#3a1d0a';

  const rr = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circ = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const oval = (x, y, rx, ry, fill, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const path = (pts, col, w) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  const lin = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); };
  const rays = (t, x, y, col, n = 16) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.18); ctx.fillStyle = col; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1900, (i / n) * TAU, ((i + 0.5) / n) * TAU); ctx.fill(); } ctx.restore(); };
  const dots = (t, col) => { for (let i = 0; i < 26; i++) { const x = (hash(i) * 1200 + t * 14) % 1200 - 60, y = (hash(i + 40) * 1500 + Math.sin(t + i) * 18); circ(x, y, 10 + hash(i + 7) * 20, col); } };
  const floor = (col, top = 1360) => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(540, top + 330, 1100, 330, 0, 0, TAU); ctx.fill(); ctx.fillRect(-300, top + 330, W + 600, 700); };
  const shade = () => { const g = ctx.createLinearGradient(0, 1340, 0, H); g.addColorStop(0, 'rgba(40,15,60,0)'); g.addColorStop(0.35, 'rgba(40,15,60,0.45)'); g.addColorStop(1, 'rgba(40,15,60,0.68)'); ctx.fillStyle = g; ctx.fillRect(-300, 1340, W + 600, 900); };
  const pill = (...a) => K.pill(...a);

  // cute face: eyes (open / wide / happy) + mouth (smile / o / grin / wobble)
  const face = (x, y, s, eyes = 'open', mouth = 'smile', t = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const blink = Math.abs(((t + 0.7) % 2.6) - 1.3) < 0.07;
    for (const k of [-1, 1]) {
      if (eyes === 'happy') path([[k * 55 - 24, 6], [k * 55, -16], [k * 55 + 24, 6]], INK, 12);
      else if (blink && eyes === 'open') path([[k * 55 - 20, 0], [k * 55 + 20, 0]], INK, 12);
      else { const r = eyes === 'wide' ? 30 : 22; if (eyes === 'wide') circ(k * 55, 0, r + 10, '#fff'); circ(k * 55, 0, r, INK); circ(k * 55 + 8, -8, r * 0.32, '#fff'); }
      oval(k * 100, 40, 26, 16, 'rgba(255,90,90,.45)');
    }
    if (mouth === 'o') oval(0, 62, 22, 28, INK);
    else if (mouth === 'grin') { ctx.beginPath(); ctx.arc(0, 40, 42, 0, Math.PI); ctx.closePath(); ctx.fillStyle = INK; ctx.fill(); oval(0, 68, 20, 10, '#ff6b7d'); }
    else if (mouth === 'wobble') path([[-36, 58], [-18, 46], [0, 60], [18, 46], [36, 58]], INK, 11);
    else { ctx.beginPath(); ctx.arc(0, 30, 36, 0.25, Math.PI - 0.25); ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke(); }
    ctx.restore();
  };

  // corn kernel outline: round top, pointed bottom. About 400 wide x 500 tall at s 1, centred.
  const kShape = (g = 1) => { ctx.beginPath(); ctx.moveTo(0, 250 * g); ctx.bezierCurveTo(-90 * g, 220 * g, -215 * g, 40 * g, -200 * g, -90 * g); ctx.bezierCurveTo(-185 * g, -220 * g, -90 * g, -250 * g, 0, -250 * g); ctx.bezierCurveTo(90 * g, -250 * g, 185 * g, -220 * g, 200 * g, -90 * g); ctx.bezierCurveTo(215 * g, 40 * g, 90 * g, 220 * g, 0, 250 * g); ctx.closePath(); };
  const kernel = (x, y, s, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    kShape(); ctx.fillStyle = o.hot ? '#ff9418' : '#ffb21c'; ctx.fill(); ctx.lineWidth = 18; ctx.strokeStyle = '#a84f06'; ctx.stroke();
    oval(-95, -130, 38, 70, 'rgba(255,255,255,.55)', 0.5);
    ctx.beginPath(); ctx.moveTo(-40, 205); ctx.quadraticCurveTo(0, 175, 40, 205); ctx.lineTo(0, 248); ctx.closePath(); ctx.fillStyle = '#fff1c4'; ctx.fill();
    if (o.eyes) face(0, -10, 1.05, o.eyes, o.mouth, o.t);
    ctx.restore();
  };
  // cut-away kernel: thick shell + pale starch inside
  const cutaway = (x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    kShape(); ctx.fillStyle = '#b85a08'; ctx.fill();
    kShape(0.88); ctx.fillStyle = '#ffe58a'; ctx.fill();
    for (let i = 0; i < 16; i++) oval(-110 + hash(i) * 220, -150 + hash(i + 3) * 290, 20, 16, 'rgba(255,255,255,.55)', hash(i + 9) * 3);
    ctx.restore();
  };
  const drop = (x, y, s, o = {}) => {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(0, -130); ctx.bezierCurveTo(40, -70, 90, -10, 90, 40); ctx.arc(0, 40, 90, 0, Math.PI); ctx.bezierCurveTo(-90, -10, -40, -70, 0, -130); ctx.closePath();
    ctx.fillStyle = '#35a8ff'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#1565c8'; ctx.stroke(); oval(-42, 15, 14, 30, 'rgba(255,255,255,.75)', 0.35);
    if (o.eyes) face(0, 28, 0.62, o.eyes, o.mouth, o.t);
    ctx.restore();
  };
  // popped flake: cluster of cream puffs with a little brown hull piece
  const PUFF = [[0, 0, 120], [-115, -35, 85], [105, -55, 92], [-60, -115, 82], [55, -135, 75], [-110, 70, 70], [115, 55, 80], [10, 105, 78], [0, -70, 90]];
  const corn = (x, y, s, o = {}) => {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    for (const [dx, dy, r] of PUFF) circ(dx, dy, r + 12, '#c98a2e');
    for (const [dx, dy, r] of PUFF) circ(dx, dy, r, '#fff3c9');
    for (const [dx, dy, r] of PUFF) circ(dx - r * 0.18, dy - r * 0.2, r * 0.62, '#fffdf3');
    oval(-70, 130, 52, 24, '#e8901a', 0.35); oval(95, 108, 34, 18, '#e8901a', -0.5);
    if (o.eyes) face(0, 0, 0.95, o.eyes, o.mouth, o.t);
    ctx.restore();
  };
  const flying = (lt, t0, x, y, n, spread, s = 0.24) => { const u = lt - t0; if (u < 0) return; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (hash(i) - 0.5) * 4.6, v = spread * (0.6 + hash(i + 5) * 0.65); const px = x + Math.cos(a) * v * eo(clamp(u / 0.7)) + Math.sin(u * 2 + i) * 12, py = y + Math.sin(a) * v * eo(clamp(u / 0.7)) + 90 * u * u; corn(px, py, s * (0.7 + hash(i + 11) * 0.6), { rot: u * (hash(i + 2) - 0.5) * 5 + i }); } };
  const burst = (x, y, r, a, col = '#fff') => { if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 28; i++) { const q = i % 2 ? r * 0.55 : r; const g = (i / 28) * TAU; i ? ctx.lineTo(Math.cos(g) * q, Math.sin(g) * q) : ctx.moveTo(q, 0); } ctx.fill(); ctx.restore(); };
  const steam = (x, y, t, n, h, w, a = 0.85) => { for (let i = 0; i < n; i++) { const k = (t * 0.7 + i / n) % 1; ctx.save(); ctx.globalAlpha = a * (1 - k); circ(x + (hash(i) - 0.5) * w + Math.sin(t * 3 + i) * 24, y - k * h, 18 + k * 44, '#fff'); ctx.restore(); } };
  const flame = (x, y, s, t, i = 0) => { const f = 1 + 0.16 * Math.sin(t * 17 + i * 2.1); ctx.save(); ctx.translate(x, y); ctx.scale(s, s * f); for (const [col, k] of [['#ff5a1f', 1], ['#ff9d1f', 0.7], ['#ffe14d', 0.4]]) { ctx.beginPath(); ctx.moveTo(0, -150 * k); ctx.bezierCurveTo(70 * k, -70 * k, 70 * k, 0, 0, 10); ctx.bezierCurveTo(-70 * k, 0, -70 * k, -70 * k, 0, -150 * k); ctx.fillStyle = col; ctx.fill(); } ctx.restore(); };
  const arrowOut = (x, y, ang, len, col) => { if (len <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); rr(0, -17, len, 34, 17, col); ctx.beginPath(); ctx.moveTo(len + 46, 0); ctx.lineTo(len - 10, -46); ctx.lineTo(len - 10, 46); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); };

  // 0 hook: kernel shakes, explodes into popcorn
  { const st = 0, boom = Wd('explode', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.08, note: 'seed shakes, explodes into popcorn on "explode"',
      draw(lt, d, t) { lin('#ff9a1f', '#ffe14d'); rays(t, 540, 780, 'rgba(255,255,255,.22)'); floor('#ff5d73');
        if (lt < boom) { const sh = (0.3 + seg(lt, 0, boom)) * 16; kernel(540 + Math.sin(lt * 55) * sh, 780 + Math.sin(lt * 4) * 10, 1.15 + 0.12 * seg(lt, 0, boom), { eyes: lt > boom * 0.55 ? 'wide' : 'open', mouth: lt > boom * 0.55 ? 'wobble' : 'smile', t });
          for (let i = 0; i < 6; i++) corn(130 + i * 165, 1160 + Math.sin(t * 5 + i * 1.7) * 45, 0.28, { rot: t * 0.8 + i }); }
        else { burst(540, 780, 640 * eo(seg(lt, boom, boom + 0.25)), 1 - seg(lt, boom + 0.15, boom + 0.55)); flying(lt, boom, 540, 790, 16, 600); corn(540, 810, 1.45 * pop(lt, boom, 0.35), { eyes: 'happy', mouth: 'grin', rot: Math.sin(t * 5) * 0.08, t }); }
        pill('WHY DOES IT POP?', 540, 270, 68, '#fff', '#d6336c', pop(lt, -0.2));
        if (lt >= boom) pill('POP!', 540, 430, 110, RED, '#fff', pop(lt, boom));
        shade(); } });
    cue(0.05, 'pop', { gain: 0.5 }); cue(boom, 'slam', { gain: 0.7 }); cue(boom + 0.08, 'pop', { gain: 0.6 }); cue(boom + 0.2, 'sparkle', { dur: 0.6 }); }

  // 1 hidden water
  { const st = cut(1), w = Wd('water', 1) - st, hid = Wd('hiding', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 780], zoom: 0.08, note: 'cut-away kernel, water drop revealed on "hiding"',
      draw(lt, d, t) { lin('#2aa8ff', '#bdefff'); dots(t, 'rgba(255,255,255,.35)'); floor('#35d07f');
        cutaway(540, 805 + Math.sin(t * 3) * 12, 1.45);
        const a = pop(lt, hid, 0.35); if (a > 0) drop(540, 805 + Math.sin(t * 5) * 16, 1.1 * a, { eyes: 'happy', mouth: 'smile', t });
        else bigText('?', 540, 795, 260, '#fff', Math.sin(t * 6) * 0.15);
        for (let i = 0; i < 5; i++) K.sparkle(220 + hash(i) * 640, 540 + hash(i + 2) * 540, 0.5 * Math.abs(Math.sin(t * 4 + i)), t, 0.9);
        pill('INSIDE A KERNEL', 540, 250, 64, '#fff', BLUE, pop(lt, 0.05));
        pill('HIDDEN WATER!', 540, 1235, 72, BLUE, '#fff', pop(lt, w - 0.35));
        shade(); } });
    cue(st, 'whoosh'); cue(st + hid, 'plop', { gain: 0.8 }); cue(st + w - 0.1, 'bubbles', { dur: 0.6, gain: 0.6 }); }

  // 2 tough shell with lock
  { const st = cut(2), sh = Wd('shell', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 780], zoom: 0.08, note: 'shell outline spins, padlock snaps shut on "shell"',
      draw(lt, d, t) { lin('#26d69a', '#c8ff8f'); rays(t, 540, 780, 'rgba(255,255,255,.18)'); floor('#0fa56f');
        const y = 770 + Math.sin(t * 3) * 8; ctx.save(); ctx.translate(540, y); ctx.scale(1.45, 1.45); kShape(1.11 + 0.025 * Math.sin(t * 9)); ctx.strokeStyle = '#fff'; ctx.lineWidth = 16; ctx.setLineDash([36, 28]); ctx.lineDashOffset = -t * 90; ctx.stroke(); ctx.restore();
        cutaway(540, y, 1.45); drop(540, y - 75, 0.78, { eyes: 'open', mouth: 'o', t });
        const p = pop(lt, 0.15, 0.3), shut = eo(seg(lt, sh - 0.25, sh));
        if (p > 0) { ctx.save(); ctx.translate(540, y + 195); ctx.scale(p, p); ctx.beginPath(); const lift = (1 - shut) * 55; ctx.moveTo(-58, -20 - lift); ctx.lineTo(-58, -75 - lift); ctx.arc(0, -75 - lift, 58, Math.PI, 0); ctx.lineTo(58, -20 - lift * 0.2); ctx.strokeStyle = '#5b6478'; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.stroke(); rr(-105, -35, 210, 165, 34, RED); circ(0, 35, 24, '#fff'); rr(-10, 40, 20, 50, 8, '#fff'); ctx.restore(); }
        pill('LOCKED IN', 540, 250, 84, '#fff', '#0b7a53', pop(lt, 0.05));
        pill('TOUGH SHELL', 540, 1245, 72, ORG, '#fff', pop(lt, sh - 0.25)); shade(); } });
    cue(st, 'whoosh'); cue(st + sh, 'thud', { gain: 0.8 }); }

  // 3 heat -> steam -> pressure
  { const st = cut(3), stm = Wd('steam', 3) - st, pr = Wd('pressure', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.07, note: 'pan on flame, water turns to steam, pressure arrows push out',
      draw(lt, d, t) { lin('#6a3df0', '#ff7ac4'); dots(t, 'rgba(255,255,255,.18)');
        for (let i = 0; i < 5; i++) flame(300 + i * 120, 1190, 0.9, t, i);
        ctx.beginPath(); ctx.moveTo(170, 995); ctx.quadraticCurveTo(540, 1130, 910, 995); ctx.lineTo(860, 1048); ctx.quadraticCurveTo(540, 1150, 220, 1048); ctx.closePath(); ctx.fillStyle = '#34384d'; ctx.fill(); rr(885, 978, 230, 46, 23, '#222537'); rr(160, 978, 760, 40, 20, '#565c7a');
        const shk = lt > pr ? 14 : 3 + 5 * seg(lt, stm, d); const x = 540 + Math.sin(lt * 60) * shk, y = 700;
        const sc = 1.05 * (1 + 0.14 * seg(lt, pr, d));
        cutaway(x, y, sc);
        drop(x, y + 20, 0.75 * (1 - eo(seg(lt, stm - 0.2, stm + 0.6))), { eyes: 'wide', mouth: 'o', t });
        if (lt > stm - 0.2) for (let i = 0; i < 18; i++) { const a = i * 2.4 + t * (2 + hash(i) * 2), r = (35 + hash(i + 4) * 95) * eo(seg(lt, stm - 0.2, stm + 0.5)); circ(x + Math.cos(a) * r, y + Math.sin(a * 1.3) * r * 1.15, (20 + hash(i + 8) * 18) * eo(seg(lt, stm - 0.2, stm + 0.3)), 'rgba(255,255,255,.93)'); }
        if (lt > pr) { const k = pop(lt, pr, 0.3), w = Math.sin(t * 14) * 14; [-Math.PI, -2.45, -0.7, 0, -Math.PI / 2].forEach((a) => arrowOut(x + Math.cos(a) * (250 * sc + w), y + Math.sin(a) * (285 * sc + w), a, 80 * k, YEL)); }
        pill('HEAT IT!', 540, 220, 76, ORG, '#fff', pop(lt, 0.05) * (lt < pr ? 1 : 0));
        pill('PRESSURE UP!', 540, 220, 76, RED, '#fff', lt >= pr ? pop(lt, pr) : 0);
        pill('WATER → STEAM', 540, 1265, 60, '#fff', PUR, pop(lt, stm - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + 0.15, 'sizzle', { dur: 2.6, gain: 0.6 }); cue(st + stm, 'bubbles', { dur: 0.9 }); cue(st + pr, 'boing', { gain: 0.6 }); }

  // 4 temperature -> burst
  { const st = cut(4), n1 = Wd('one', 4) - st, ce = Wd('celsius', 4) - st, bu = Wd('bursts', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.07, note: 'thermometer climbs to about 180, shell bursts',
      draw(lt, d, t) { lin('#ff4d5e', '#ffb02e'); rays(t, 650, 840, 'rgba(255,255,255,.16)');
        const f = eio(seg(lt, 0.2, n1 + 0.7));
        rr(110, 430, 130, 690, 65, '#fff'); circ(175, 1120, 115, '#fff'); circ(175, 1120, 85, RED); rr(145, 1080 - 590 * f, 60, 80 + 590 * f, 30, RED);
        for (let i = 0; i < 8; i++) rr(252, 500 + i * 75, i % 2 ? 36 : 60, 12, 6, '#fff');
        if (lt < bu) { const k = seg(lt, 0, bu); kernel(650 + Math.sin(lt * 70) * (4 + 20 * k), 850, 0.9 + 0.2 * k, { eyes: 'wide', mouth: 'wobble', hot: true, t });
          if (lt > ce) { const q = seg(lt, ce, bu); path([[640, 590], [700, 650], [660, 710]].slice(0, q > 0.5 ? 3 : 2), '#fff', 16); } steam(650, 640, t, 7, 200, 240, 0.7 * k); }
        else { burst(650, 850, 600 * eo(seg(lt, bu, bu + 0.2)), 1 - seg(lt, bu + 0.12, bu + 0.5)); corn(650, 860, 1.15 * pop(lt, bu, 0.3), { eyes: 'happy', mouth: 'grin', t }); for (let i = 0; i < 8; i++) { const a = i * 0.8, r = 430 * eo(seg(lt, bu, bu + 0.45)); oval(650 + Math.cos(a) * r, 860 + Math.sin(a) * r * 0.85, 42, 20, '#c9690a', a + t * 4); } }
        if (lt > n1) bigText('about 180°C', 650, 450, 112, '#fff', 0, pop(lt, n1));
        pill('GETTING HOTTER...', 540, 240, 64, '#fff', '#d6334a', lt < bu ? pop(lt, 0.05) : 0);
        pill('BURST!', 540, 240, 100, '#fff', RED, lt >= bu ? pop(lt, bu) : 0); shade(); } });
    cue(st, 'whoosh'); cue(st + n1, 'pop', { gain: 0.5 }); cue(st + ce, 'tock'); cue(st + bu, 'slam', { gain: 0.8 }); cue(st + bu + 0.1, 'pop', { gain: 0.6 }); }

  // 5 starch puffs out, cools fluffy
  { const st = cut(5), puf = Wd('puffs', 5) - st, cool = Wd('cools', 5) - st, fl = Wd('fluffy', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 780], zoom: 0.07, note: 'starch balloons out, cools into fluffy flake',
      draw(lt, d, t) { const c = seg(lt, cool, cool + 0.6); lin('#ff7a45', '#ffd86b'); if (c > 0) { ctx.save(); ctx.globalAlpha = c; lin('#38c8ff', '#d9f8ff'); ctx.restore(); } dots(t, 'rgba(255,255,255,.3)'); floor('#7a4dff');
        const g = eo(seg(lt, puf - 0.1, puf + 1.0));
        if (g < 0.35) { const jx = Math.sin(lt * 40) * (2 + 14 * seg(lt, 0, puf)), sc = 1.15 + 0.18 * seg(lt, 0, puf) + g; cutaway(540 + jx, 800, sc); face(540 + jx, 790, 1.2, 'wide', 'wobble', t); steam(540, 560, t, 8, 240, 260, 0.75); }
        if (g > 0.05) corn(540, 800 + Math.sin(t * 3) * 14, lerp(0.35, 1.55, g), { eyes: lt > fl ? 'happy' : 'wide', mouth: lt > fl ? 'grin' : 'o', rot: Math.sin(t * 2.4) * 0.07, t });
        if (lt > puf && lt < cool + 0.4) steam(540, 530, t, 12, 330, 560, 0.8);
        if (lt > cool) for (let i = 0; i < 9; i++) { const x = (i % 2 ? 90 : 860) + hash(i) * 130, y = 480 + ((hash(i + 3) * 600 + t * 90) % 600); ctx.save(); ctx.translate(x, y); ctx.rotate(t + i); for (let k = 0; k < 3; k++) { ctx.rotate(Math.PI / 3); path([[-26, 0], [26, 0]], '#fff', 8); } ctx.restore(); }
        pill('SOFT HOT STARCH', 540, 240, 66, '#fff', '#c2410c', pop(lt, 0.05));
        pill('PUFFS OUT', 540, 375, 74, ORG, '#fff', pop(lt, puf));
        pill('COOLS = FLUFFY', 540, 1240, 66, BLUE, '#fff', pop(lt, cool + 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + puf, 'boing', { gain: 0.7 }); cue(st + puf + 0.05, 'pop', { gain: 0.6 }); cue(st + fl, 'sparkle', { dur: 0.9 }); }

  // 6 the pop sound = steam
  { const st = cut(6), pp = Wd('pop', 6) - st, sci = Wd('scientists', 6) - st, esc = Wd('escaping', 6) - st, no = Wd('not', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 790], zoom: 0.06, note: 'sound rings, steam jet = pop; shell crack crossed out',
      draw(lt, d, t) { lin('#3b2bd6', '#18c8d8'); dots(t, 'rgba(255,255,255,.16)');
        const mv = eio(seg(lt, no - 0.35, no)); const cx = lerp(540, 315, mv);
        for (let i = 0; i < 4; i++) { const k = (t * 0.8 + i / 4) % 1; ctx.save(); ctx.globalAlpha = (1 - k) * 0.7; ctx.beginPath(); ctx.arc(cx, 810, 180 + k * 380, 0, TAU); ctx.strokeStyle = '#fff'; ctx.lineWidth = 16; ctx.stroke(); ctx.restore(); }
        if (lt > esc - 0.2) for (let i = 0; i < 22; i++) { const k = (t * 1.5 + i / 22) % 1; ctx.save(); ctx.globalAlpha = clamp((1 - k) * pop(lt, esc - 0.2)); circ(cx + (hash(i) - 0.5) * (80 + k * 240), 650 - k * 300, 20 + k * 40, '#fff'); ctx.restore(); }
        corn(cx, 830 + Math.sin(t * 4) * 12, lerp(1.1, 0.85, mv), { eyes: 'wide', mouth: 'o', t });
        if (lt < sci) bigText('POP?', 540, 410, 170, YEL, Math.sin(t * 7) * 0.08, pop(lt, pp - 0.15));
        if (mv > 0) { const x = 795, y = 830, a = pop(lt, no - 0.1, 0.3); if (a > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(a, a); circ(0, 0, 190, '#fff'); kernel(0, 0, 0.55); path([[-20, -135], [35, -60], [-25, 0], [30, 70], [-5, 135]], INK, 14); ctx.restore(); K.redX(x, y, 0.85, eo(seg(lt, no + 0.15, no + 0.45))); } }
        pill('SCIENTISTS FOUND:', 540, 240, 62, '#fff', '#3b2bd6', pop(lt, sci));
        pill('STEAM = POP', 315, 1210, 56, GRN, '#06402a', pop(lt, esc));
        pill('NOT THE CRACK', 775, 1100, 46, RED, '#fff', pop(lt, no + 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + pp, 'pop', { gain: 0.8 }); cue(st + esc, 'zip', { gain: 0.5 }); cue(st + no + 0.15, 'thud', { gain: 0.7 }); }

  // 7 choice + tagline
  { const st = cut(7), sa = Wd('salty', 7) - st, ca = Wd('caramel', 7) - st;
    const bucket = (x, y, col, top, t, hi) => { ctx.save(); ctx.translate(x, y); const k = 1 + 0.09 * hi + Math.sin(t * 4 + x) * 0.015; ctx.scale(k, k);
      [[-130, -20, 0.34], [0, -75, 0.4], [125, -15, 0.34], [-65, -50, 0.34], [70, -55, 0.33]].forEach(([dx, dy, s], i) => { corn(dx, dy, s, { rot: i + Math.sin(t * 3 + i) * 0.15 }); if (top) for (const [px, py, r] of PUFF.slice(0, 6)) circ(dx + px * s * 0.7, dy + py * s * 0.7, r * s * 0.55, 'rgba(214,120,20,.78)'); });
      if (!top) for (let i = 0; i < 28; i++) rr(-180 + hash(i) * 360, -130 + hash(i + 31) * 130, 12, 12, 3, '#3fa9f5');
      ctx.beginPath(); ctx.moveTo(-190, 20); ctx.lineTo(190, 20); ctx.lineTo(145, 370); ctx.lineTo(-145, 370); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.save(); ctx.clip(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 90 - 22, 20); ctx.lineTo(i * 90 + 22, 20); ctx.lineTo(i * 69 + 17, 370); ctx.lineTo(i * 69 - 17, 370); ctx.fillStyle = col; ctx.fill(); } ctx.restore();
      circ(0, 195, 96, YEL); face(0, 180, 0.6, 'happy', 'grin', t); ctx.restore(); };
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.03, note: 'salty or caramel buckets, tagline',
      draw(lt, d, t) { lin('#2fc4ff', '#ffe36b'); rays(t, 540, 700, 'rgba(255,255,255,.2)'); floor('#35d07f');
        bucket(300, 600, RED, false, t, lt > sa && lt < ca ? pop(lt, sa) : 0);
        bucket(780, 600, PUR, true, t, lt > ca ? pop(lt, ca) : 0);
        pill('YOUR PICK?', 540, 250, 90, '#fff', '#d6336c', pop(lt, 0.05));
        pill('A: SALTY', 300, 1070, 54, BLUE, '#fff', pop(lt, sa - 0.1)); pill('B: CARAMEL', 780, 1070, 54, ORG, '#fff', pop(lt, ca - 0.1));
        pill('Facts that blow your mind!', 540, 1200, 56, PUR, '#fff', pop(lt, 0.4)); shade(); } });
    cue(st, 'whoosh'); cue(st + sa, 'pop', { gain: 0.6 }); cue(st + ca, 'pop', { gain: 0.6 }); cue(st + ca + 0.3, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}

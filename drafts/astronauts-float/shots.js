// WHY DO ASTRONAUTS FLOAT (English audio): bright, cheerful shot list.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.26) => eob(seg(lt, t0, t0 + dur));
  const hash = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', BLUE = '#2476ff', GRN = '#1fb86a', PUR = '#7a4dff', INK = '#17234d', PINK = '#ff5fa2';

  const rr = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circ = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const oval = (x, y, rx, ry, fill, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const path = (pts, col, w) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  const poly = (pts, col) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const lin = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); };
  const rays = (t, x, y, col, n = 16) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.16); ctx.fillStyle = col; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1900, (i / n) * TAU, ((i + 0.5) / n) * TAU); ctx.fill(); } ctx.restore(); };
  const stars = (t, n = 34, yMax = 1300) => { for (let i = 0; i < n; i++) { const x = hash(i) * 1080, y = hash(i + 40) * yMax, k = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); if (i % 5 === 0) K.sparkle(x, y, 0.25 + 0.25 * k, t * 0.6 + i, 0.95); else circ(x, y, 3 + hash(i + 9) * 4, `rgba(255,255,255,${0.45 + 0.5 * k})`); } };
  const shade = () => { const g = ctx.createLinearGradient(0, 1300, 0, H); g.addColorStop(0, 'rgba(10,20,70,0)'); g.addColorStop(0.35, 'rgba(10,20,70,0.5)'); g.addColorStop(1, 'rgba(10,20,70,0.74)'); ctx.fillStyle = g; ctx.fillRect(-300, 1300, W + 600, 900); };
  const pill = (...a) => K.pill(...a);
  const arrow = (x, y, ang, len, col, w = 40) => { if (len <= 1) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); rr(-8, -w / 2 - 8, len + 16, w + 16, w, '#fff'); poly([[len + w * 1.75, 0], [len - 14, -w * 1.65], [len - 14, w * 1.65]], '#fff'); rr(0, -w / 2, len, w, w / 2, col); poly([[len + w * 1.4, 0], [len - 4, -w * 1.3], [len - 4, w * 1.3]], col); ctx.restore(); };
  const text = (s, x, y, size, col, align = 'center') => { ctx.font = `900 ${size}px Inter`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); };

  // planet Earth: ocean, drifting land blobs, soft atmosphere ring
  const LAND = [[-0.55, -0.35, 0.34, 0.2], [-0.35, -0.05, 0.2, 0.26], [0.25, -0.5, 0.36, 0.18], [0.55, 0.05, 0.22, 0.32], [-0.1, 0.5, 0.3, 0.16], [0.95, -0.4, 0.25, 0.2], [-1.15, 0.25, 0.3, 0.24], [1.35, 0.35, 0.28, 0.2]];
  const earth = (x, y, r, spin = 0) => {
    circ(x, y, r * 1.09, 'rgba(170,235,255,.28)'); circ(x, y, r * 1.04, 'rgba(200,245,255,.55)'); circ(x, y, r, '#1c8cf0');
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    LAND.forEach(([a, b, w, h], i) => { const u = (((a + spin + 1.6) % 3.2) + 3.2) % 3.2 - 1.6; oval(x + u * r, y + b * r, w * r, h * r, '#3fd06a', i * 0.7); oval(x + (u + w * 0.45) * r, y + (b + h * 0.5) * r, w * r * 0.55, h * r * 0.6, '#3fd06a', i); });
    for (let i = 0; i < 7; i++) { const u = (((hash(i) * 3.2 + spin * 1.5) % 3.2) + 3.2) % 3.2 - 1.6; oval(x + u * r, y + (hash(i + 5) * 1.6 - 0.8) * r, r * 0.22, r * 0.045, 'rgba(255,255,255,.75)', 0.1); }
    ctx.restore();
  };

  // cute face
  const face = (x, y, s, eyes = 'open', mouth = 'smile', t = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const blink = Math.abs(((t + 0.7) % 2.6) - 1.3) < 0.07;
    for (const k of [-1, 1]) {
      if (eyes === 'happy') path([[k * 42 - 18, 4], [k * 42, -13], [k * 42 + 18, 4]], INK, 10);
      else if (eyes === 'closed') path([[k * 42 - 18, -4], [k * 42, 8], [k * 42 + 18, -4]], INK, 10);
      else if (blink && eyes === 'open') path([[k * 42 - 15, 0], [k * 42 + 15, 0]], INK, 10);
      else { const r = eyes === 'wide' ? 22 : 16; if (eyes === 'wide') circ(k * 42, 0, r + 8, '#fff'); circ(k * 42, 0, r, INK); circ(k * 42 + 6, -6, r * 0.32, '#fff'); }
      oval(k * 70, 30, 18, 11, 'rgba(255,80,80,.45)');
    }
    if (mouth === 'o') oval(0, 44, 16, 21, INK);
    else if (mouth === 'grin') { ctx.beginPath(); ctx.arc(0, 28, 32, 0, Math.PI); ctx.closePath(); ctx.fillStyle = INK; ctx.fill(); oval(0, 50, 15, 8, '#ff6b7d'); }
    else { ctx.beginPath(); ctx.arc(0, 22, 28, 0.25, Math.PI - 0.25); ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke(); }
    ctx.restore();
  };

  // astronaut: origin = chest centre; spans about -340..+360 at s 1. swing / arms = limb angles
  const astro = (x, y, s, rot = 0, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const E = '#3a4a86', sw = o.swing ?? 0, au = o.arms ?? 0;
    const limb = (a, b, c, w, tip) => { path([a, b, c], E, w + 20); path([a, b, c], '#f4f7ff', w); if (tip) { circ(c[0], c[1], w * 0.62, E); circ(c[0], c[1], w * 0.62 - 9, tip); } };
    rr(-150, -110, 300, 270, 70, E); rr(-139, -99, 278, 248, 60, '#c7d2f0');                      // backpack
    limb([-62, 120], [-92 - sw * 30, 225], [-110 - sw * 70, 315], 84, ORG); limb([62, 120], [95 + sw * 30, 225], [105 + sw * 70, 315], 84, ORG);
    limb([-90, -40], [-190, 10 - au * 70], [-250 + sw * 20, 40 - au * 200], 74, ORG); limb([90, -40], [190, 10 - au * 70], [250 + sw * 20, 40 - au * 200], 74, ORG);
    rr(-122, -92, 244, 262, 90, E); rr(-112, -82, 224, 242, 80, '#fff');
    rr(-66, 22, 132, 78, 22, '#dfe7fb'); circ(-34, 61, 17, RED); circ(10, 61, 17, YEL); circ(48, 61, 10, GRN);
    rr(-112, 112, 224, 30, 12, BLUE);
    circ(0, -190, 150, E); circ(0, -190, 138, '#fff'); circ(0, -184, 112, E); circ(0, -184, 103, '#bfeaff'); circ(0, -176, 88, '#ffd7b0');
    face(0, -182, 0.9, o.eyes || 'open', o.mouth || 'smile', o.t || 0);
    path([[-78, -232], [-52, -258], [-20, -272]], 'rgba(255,255,255,.9)', 17);
    ctx.restore();
  };

  // space station: origin = centre, ~900 px wide at s 1
  const station = (x, y, s, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    path([[-430, 0], [430, 0]], '#31406f', 30); path([[-430, 0], [430, 0]], '#c9d3ee', 16);
    for (const px of [-380, -250, 250, 380]) for (const k of [-1, 1]) { const y0 = k > 0 ? 28 : -218; rr(px - 52, y0, 104, 190, 12, '#7a4300'); rr(px - 43, y0 + 9, 86, 172, 8, '#ffae2b'); for (let i = 1; i < 5; i++) path([[px - 43, y0 + 9 + i * 34], [px + 43, y0 + 9 + i * 34]], '#c96a00', 5); path([[px, y0 + 9], [px, y0 + 181]], '#c96a00', 5); }
    rr(-185, -66, 370, 132, 60, '#31406f'); rr(-175, -56, 350, 112, 52, '#fff');
    rr(-62, -150, 124, 300, 56, '#31406f'); rr(-52, -140, 104, 280, 48, '#eef2ff'); rr(-175, 18, 350, 20, 8, '#d6defa');
    for (const px of [-115, 115]) { circ(px, -10, 30, '#31406f'); circ(px, -10, 21, '#5fd0ff'); circ(px - 7, -17, 6, '#fff'); }
    circ(0, -2, 38, '#31406f'); circ(0, -2, 28, '#5fd0ff'); circ(-9, -12, 8, '#fff');
    ctx.restore();
  };

  const apple = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); circ(-24, 4, 52, RED); circ(24, 4, 52, RED); circ(-30, -12, 13, '#ffb3bd'); path([[0, -40], [6, -82]], '#6b3a12', 13); oval(30, -72, 28, 13, GRN, -0.4); ctx.restore(); };
  const banana = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-90, -20); ctx.quadraticCurveTo(0, 90, 95, -35); ctx.quadraticCurveTo(10, 30, -90, -20); ctx.closePath(); ctx.fillStyle = YEL; ctx.fill(); ctx.strokeStyle = '#8a5a00'; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); };
  const sun = (x, y, r, t) => { if (r <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.8); for (let i = 0; i < 10; i++) { ctx.rotate(TAU / 10); path([[r * 1.25, 0], [r * 1.65, 0]], '#ff9f1c', r * 0.22); } ctx.restore(); circ(x, y, r, ORG); circ(x, y, r * 0.82, YEL); };

  // 0 hook: big astronaut tumbling over Earth, "no gravity?" gets crossed out on "gone"
  { const st = 0, gv = Wd('gravity', 0) - st, gn = Wd('gone', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.07, note: 'astronaut floats over Earth; NO GRAVITY? crossed out',
      draw(lt, d, t) { lin('#1f4fe0', '#59d2ff'); rays(t, 540, 720, 'rgba(255,255,255,.12)'); stars(t, 30, 1100); earth(540, 1900, 860, t * 0.06);
        const y = 735 + Math.sin(t * 2.6) * 38, rot = -0.28 + Math.sin(t * 1.7) * 0.16;
        astro(540, y, 1.15, rot, { swing: Math.sin(t * 3.4), arms: 0.6 + 0.35 * Math.sin(t * 3), eyes: lt > gn ? 'wide' : 'happy', mouth: lt > gn ? 'o' : 'grin', t });
        apple(175 + Math.sin(t * 2) * 25, 530 + Math.cos(t * 2.4) * 35, 0.9, t * 1.2); banana(895 + Math.cos(t * 2) * 22, 980 + Math.sin(t * 2.2) * 40, 0.95, -t);
        pill('WHY DO THEY FLOAT?', 540, 230, 64, '#fff', '#1740b8', pop(lt, -0.25));
        if (lt > gv - 0.15) pill('NO GRAVITY?', 540, 1175, 82, YEL, INK, pop(lt, gv - 0.15));
        if (lt > gn) { K.redX(540, 1175, 0.4 * lerp(2, 1, eo(seg(lt, gn, gn + 0.18))), 1); pill('WRONG!', 815, 420, 66, RED, '#fff', pop(lt, gn + 0.1)); }
        shade(); } });
    cue(0.05, 'pop', { gain: 0.6 }); cue(gv - 0.1, 'pop', { gain: 0.5 }); cue(gn, 'slam', { gain: 0.7 }); }

  // 1 gravity meter: about 90% at the station
  { const st = cut(1), sp = Wd('station', 1) - st, ni = Wd('ninety', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.05, note: 'station over Earth, gravity arrows pull down, meter fills to 90%',
      draw(lt, d, t) { lin('#4330c9', '#4fc3ff'); stars(t, 26, 700); earth(540, 2080, 900, t * 0.05);
        station(540 + Math.sin(t * 1.4) * 24, 500 + Math.sin(t * 2.2) * 14, 0.9, Math.sin(t) * 0.04);
        const k = eo(seg(lt, 0.15, 0.7)); [250, 540, 830].forEach((x, i) => arrow(x, 700 + Math.sin(t * 7 + i * 1.3) * 18, Math.PI / 2, 70 * k, ORG, 30));
        const q = eio(seg(lt, ni - 0.55, ni + 0.35)), pc = Math.round(90 * q);
        rr(80, 880, 920, 340, 60, '#fff'); text('GRAVITY UP THERE', 540, 945, 54, INK);
        rr(140, 1000, 800, 90, 45, '#dfe7fb'); if (q > 0.02) rr(140, 1000, Math.max(90, 800 * 0.9 * q), 90, 45, GRN);
        text(q > 0.02 ? `${pc}%` : '?%', 540, 1155, 104, q >= 1 ? '#0b8a4c' : INK); text('about', 285, 1162, 46, '#5b6b9a'); text('of ground', 812, 1162, 42, '#5b6b9a');
        pill('SPACE STATION', 540, 220, 72, '#fff', '#3b25b0', pop(lt, sp - 0.35));
        if (lt > ni + 0.3) { K.sparkle(955, 915, 1.1 * Math.abs(Math.sin(t * 7)), t * 2, 1); K.sparkle(120, 1190, 0.9 * Math.abs(Math.sin(t * 6 + 1)), -t, 1); }
        shade(); } });
    cue(st, 'whoosh'); cue(st + ni - 0.5, 'slide', { dur: 0.8, gain: 0.7 }); cue(st + ni + 0.3, 'sparkle', { dur: 0.8 }); }

  // 2 a 400 km tower: you'd stand, not float
  { const st = cut(2), tl = Wd('tall', 2) - st, wd = Wd("wouldn't", 2) - st;
    add({ id: 'S03', at: st, cam: [540, 750], zoom: 0.06, note: 'astronaut stands firmly on a station-high tower, dropped apple falls',
      draw(lt, d, t) { lin('#1b2f9e', '#7fdcff'); stars(t, 30, 560); earth(540, 2300, 1000, t * 0.03);
        const top = 920, grow = eo(seg(lt, 0, 0.5)), ty = lerp(1450, top, grow);
        path([[395, 1450], [465, ty]], '#fff', 30); path([[685, 1450], [615, ty]], '#fff', 30);
        for (let y = ty + 30; y < 1400; y += 95) { const u = (y - ty) / (1450 - ty), a = lerp(465, 395, u), b = 1080 - a; path([[a, y], [b - 6, y + 90]], '#ffd23f', 13); path([[b, y], [a + 6, y + 90]], '#ffd23f', 13); }
        rr(280, ty - 12, 520, 46, 20, RED);
        astro(480, ty - 315 * 0.82 - 42, 0.82, 0, { swing: 0, arms: lt > wd ? -0.1 : 0.15, eyes: lt > wd ? 'wide' : 'open', mouth: lt > wd ? 'o' : 'smile', t });
        const f = seg(lt, wd - 0.35, wd + 0.5), ay = lerp(ty - 250, 1370, f * f); apple(880, ay, 0.75, f * 4);
        if (f > 0.1 && f < 1) for (const dx of [-30, 0, 30]) path([[880 + dx, ay - 150], [880 + dx, ay - 85]], '#fff', 10);
        pill('A TOWER 400 km TALL', 540, 225, 62, '#fff', '#1b2f9e', pop(lt, tl - 0.45));
        pill('NO FLOATING!', 540, 1178, 82, RED, '#fff', pop(lt, wd));
        shade(); } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 0.45, gain: 0.6 }); cue(st + wd, 'pop', { gain: 0.7 }); cue(st + wd + 0.45, 'thud', { gain: 0.6 }); }

  // 3 the secret: station and everyone inside falls together
  { const st = cut(3), sc = Wd('secret', 3) - st, ev = Wd('everyone', 3) - st, fa = Wd('falling', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.05, note: 'station cutaway: astronaut and fruit fall together, wind lines race up',
      draw(lt, d, t) { lin(PINK, '#ffc34d'); rays(t, 540, 730, 'rgba(255,255,255,.16)');
        const fast = lt > fa - 0.15, sp = fast ? 1500 : 450;
        for (let i = 0; i < 18; i++) { const x = i % 2 ? 20 + hash(i) * 140 : 920 + hash(i) * 140, y = 1600 - ((hash(i + 3) * 1700 + t * sp * (0.8 + hash(i + 8) * 0.4)) % 1800); path([[x, y], [x, y + 90 + hash(i + 2) * 120]], 'rgba(255,255,255,.9)', 14); }
        const jig = fast ? Math.sin(t * 34) * 4 : 0, cy = 750 + Math.sin(t * 2) * 12 + jig;
        rr(188, cy - 420, 704, 830, 300, '#31406f'); rr(208, cy - 400, 664, 790, 282, '#fff'); rr(248, cy - 360, 584, 710, 245, '#2b3f9a');
        circ(360, cy - 230, 66, '#fff'); ctx.save(); ctx.beginPath(); ctx.arc(360, cy - 230, 53, 0, TAU); ctx.clip(); ctx.fillStyle = '#123a8a'; ctx.fillRect(280, cy - 310, 160, 160); earth(360, cy - 155, 68, t * 0.4); ctx.restore();
        const a = eo(seg(lt, 0, 0.35));
        astro(550, cy + 40 + Math.sin(t * 3) * 20, 0.84 * a + 0.01, Math.sin(t * 1.8) * 0.24, { swing: Math.sin(t * 3), arms: 0.8, eyes: lt > fa ? 'wide' : 'happy', mouth: lt > fa ? 'o' : 'grin', t });
        apple(335, cy + 200 + Math.sin(t * 3 + 1) * 24, 0.75, t * 1.4); banana(730, cy - 245 + Math.sin(t * 3 + 2) * 24, 0.75, -t * 1.1);
        if (fast) for (const x of [90, 990]) arrow(x, 470 + Math.sin(t * 9) * 20, Math.PI / 2, 230 * pop(lt, fa - 0.15, 0.3), BLUE, 40);
        pill('THE SECRET...', 540, 225, 74, '#fff', '#c2185b', lt < ev ? pop(lt, sc - 0.15) : 0);
        pill('ALL TOGETHER', 540, 225, 74, '#fff', '#c2185b', lt >= ev ? pop(lt, ev) : 0);
        pill('FALLING!', 540, 1165, 100, RED, '#fff', pop(lt, fa));
        shade(); } });
    cue(st, 'whoosh'); cue(st + sc, 'pop', { gain: 0.5 }); cue(st + fa - 0.1, 'slide', { dur: 0.6, gain: 0.8 }); cue(st + fa, 'boing', { gain: 0.6 }); }

  // 4 racing sideways at ~28,000 km/h
  { const st = cut(4), ra = Wd('racing', 4) - st, tw = Wd('twenty', 4) - st, km = Wd('kilometers', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.04, note: 'station zooms sideways, speed counter climbs to 28,000 km/h',
      draw(lt, d, t) { lin('#0e9fb8', '#8ff0c8'); stars(t, 16, 500); earth(540, 2150, 1060, t * 0.55);
        const go = eo(seg(lt, ra - 0.3, ra + 0.35)), x = lerp(330, 600, go) + Math.sin(t * 9) * 5, y = 600 + Math.sin(t * 5) * 8;
        for (let i = 0; i < 16; i++) { const yy = 360 + hash(i) * 520, xx = 1500 - ((hash(i + 4) * 1800 + t * (1100 + hash(i + 6) * 900)) % 1850); path([[xx, yy], [xx + 130 + hash(i + 9) * 190, yy]], `rgba(255,255,255,${0.35 + 0.55 * go})`, 12); }
        station(x, y, 0.72, -0.03);
        arrow(300, 890, 0, 400 * go, ORG, 54);
        const q = eio(seg(lt, tw - 0.2, km + 0.1));
        rr(110, 985, 860, 250, 70, '#fff'); text(q > 0.02 ? (Math.round(28000 * q / 100) * 100).toLocaleString('en-US') : 'HOW FAST?', 540, 1075, q > 0.02 ? 130 : 96, q >= 1 ? '#d6336c' : INK); text('km per hour (about)', 540, 1178, 48, '#4a5b8c');
        pill('SIDEWAYS!', 540, 235, 88, '#fff', '#0b6f80', pop(lt, ra - 0.1));
        shade(); } });
    cue(st, 'whoosh'); cue(st + ra - 0.2, 'zip', { gain: 0.8 }); cue(st + tw, 'slide', { dur: 1.2, gain: 0.5 }); cue(st + km + 0.1, 'pop', { gain: 0.7 }); }

  // 5 falls, but Earth curves away: three throws, the fastest keeps missing
  { const st = cut(5), fl = Wd('falls', 5) - st, cu = Wd('curves', 5) - st, mi = Wd('missing', 5) - st;
    const CX = 540, CY = 710, R = 285, RO = 385;
    const pt = (a, r) => [CX + Math.cos(a) * r, CY + Math.sin(a) * r];
    // thrown from the tower top: sweeps angle A while dropping to radius r1
    const throwPath = (A, r1, p) => { const pts = []; for (let i = 0; i <= 50; i++) { const u = (i / 50) * p; pts.push(pt(-Math.PI / 2 + A * u, lerp(RO, r1, u * u))); } return pts; };
    add({ id: 'S06', at: st, cam: [540, 770], zoom: 0.025, note: 'slow throw hits Earth, faster goes farther, fastest loops round and misses',
      draw(lt, d, t) { lin('#3a22a8', '#2f86ff'); stars(t, 40, 1300); earth(CX, CY, R, t * 0.07);
        path([pt(-Math.PI / 2, R - 6), pt(-Math.PI / 2, RO)], '#fff', 22);
        const p1 = eo(seg(lt, 0.05, fl + 0.05)), p2 = eo(seg(lt, 0.3, fl + 0.45)), p3 = seg(lt, cu - 0.35, mi + 0.1);
        const trail = (pts, col) => { ctx.save(); ctx.setLineDash([4, 30]); path(pts, col, 15); ctx.restore(); const [x, y] = pts[pts.length - 1]; circ(x, y, 22, '#fff'); circ(x, y, 15, col); };
        if (p1 > 0.01) { trail(throwPath(0.85, R, p1), ORG); if (p1 > 0.97) K.sparkle(...pt(-Math.PI / 2 + 0.85, R), 0.8, t * 3, 1); }
        if (lt > 0.3) { trail(throwPath(1.95, R, p2), PINK); if (p2 > 0.97) K.sparkle(...pt(-Math.PI / 2 + 1.95, R), 0.8, t * 3, 1); }
        if (p3 > 0) { const A = TAU * p3 + Math.max(0, lt - mi - 0.1) * 3; const pts = []; for (let i = 0; i <= 80; i++) pts.push(pt(-Math.PI / 2 + Math.min(A, TAU) * i / 80, RO)); path(pts, 'rgba(255,255,255,.9)', 22); path(pts, YEL, 12); const [x, y] = pt(-Math.PI / 2 + A, RO); station(x, y, 0.24, A); }
        pill('IT FALLS...', 540, 215, 76, '#fff', '#3a22a8', lt < cu ? pop(lt, 0.02) : 0);
        pill('EARTH CURVES AWAY', 540, 215, 64, YEL, INK, lt >= cu ? pop(lt, cu) : 0);
        pill('KEEPS MISSING!', 540, 1180, 80, RED, '#fff', pop(lt, mi - 0.15));
        shade(); } });
    cue(st, 'whoosh'); cue(st + fl, 'thud', { gain: 0.5 }); cue(st + cu - 0.2, 'slide', { dur: 1, gain: 0.7 }); cue(st + mi, 'boing', { gain: 0.65 }); }

  // 6 one lap ~90 minutes, 16 sunrises a day
  { const st = cut(6), ni = Wd('ninety', 6) - st, sx = Wd('sixteen', 6) - st, dy = Wd('day', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.04, note: 'station laps Earth, 90 min; then 16 suns pop up',
      draw(lt, d, t) { if (lt < sx - 0.4) { lin('#14227a', '#3aa6ff'); stars(t, 36, 1200);
          sun(920, 370, 70, t); earth(540, 715, 260, t * 0.12);
          const a = -Math.PI / 2 + lt * 2.6; ctx.save(); ctx.setLineDash([10, 28]); ctx.beginPath(); ctx.arc(540, 715, 375, 0, TAU); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.stroke(); ctx.restore();
          station(540 + Math.cos(a) * 375, 715 + Math.sin(a) * 375, 0.27, a + Math.PI / 2);
          pill('ONE LAP', 540, 225, 82, '#fff', '#14227a', pop(lt, 0.02));
          pill('ABOUT 90 MINUTES', 540, 1185, 66, YEL, INK, pop(lt, ni - 0.15));
        } else { const k = lt - (sx - 0.4); lin('#ff7a3d', '#ffe36b'); rays(t, 540, 720, 'rgba(255,255,255,.2)');
          const span = Math.max(0.6, dy - sx); let n = 0;
          for (let i = 0; i < 16; i++) { const t0 = 0.08 + (i / 15) * span, s = pop(k, t0, 0.2); if (k > t0) n = i + 1; const cx = 165 + (i % 4) * 250, cy = 415 + Math.floor(i / 4) * 198; if (s > 0) { circ(cx, cy, 92 * s, '#fff'); sun(cx, cy, 49 * s, t + i); } }
          if (n > 0) pill(n === 1 ? '1 SUNRISE' : `${n} SUNRISES`, 540, 225, 82, '#fff', '#c2410c', pop(k, 0.08));
          pill('EVERY DAY!', 540, 1182, 80, RED, '#fff', pop(lt, dy - 0.2));
        }
        shade(); } });
    cue(st, 'whoosh'); cue(st + ni, 'pop', { gain: 0.6 }); cue(st + sx - 0.4, 'whoosh', { gain: 0.7 }); cue(st + sx, 'sparkle', { dur: 1.2 }); cue(st + dy, 'pop', { gain: 0.6 }); }

  // 7 sleep floating or eat floating? + tagline
  { const st = cut(7), sl = Wd('sleep', 7) - st, et = Wd('eat', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 740], zoom: 0.025, note: 'two choices: sleep floating / eat floating, tagline',
      draw(lt, d, t) { lin('#2fb4ff', '#9df08a'); rays(t, 540, 700, 'rgba(255,255,255,.2)');
        const a = lt > sl - 0.1 && lt < et - 0.1 ? pop(lt, sl - 0.1) : 0, b = lt > et - 0.1 ? pop(lt, et - 0.1) : 0;
        const card = (x, hi, bg) => { rr(x - 240 - 12 * hi, 340 - 12 * hi, 480 + 24 * hi, 590 + 24 * hi, 80, hi > 0.01 ? '#fff' : 'rgba(255,255,255,.65)'); rr(x - 215, 365, 430, 540, 62, bg); };
        card(285, a, '#3b2fa8'); card(795, b, '#ffb02e');
        // sleeper in a sleeping bag
        ctx.save(); ctx.beginPath(); ctx.roundRect(70, 365, 430, 540, 62); ctx.clip();
        circ(140, 440, 40, '#ffe9a0'); circ(158, 428, 36, '#3b2fa8');
        const by = 660 + Math.sin(t * 2.4) * 16, br = -0.2 + Math.sin(t * 1.5) * 0.08;
        ctx.save(); ctx.translate(285, by); ctx.rotate(br); rr(-112, -40, 224, 270, 105, GRN); rr(-112, 30, 224, 26, 10, '#128a4c'); path([[0, 70], [0, 210]], '#eafff2', 10);
        circ(0, -95, 98, '#ffd7b0'); path([[-70, -165], [-20, -192], [45, -180], [74, -150]], '#6b3a12', 38); face(0, -90, 0.9, 'closed', 'smile', t); ctx.restore();
        ['z', 'z', 'Z'].forEach((z, i) => { const q = (t * 0.55 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - q; text(z, 370 + q * 75 + i * 6, 540 - q * 130, 50 + i * 16, '#fff'); ctx.restore(); });
        ctx.restore();
        // eater chasing floating food
        ctx.save(); ctx.beginPath(); ctx.roundRect(580, 365, 430, 540, 62); ctx.clip();
        astro(750, 700 + Math.sin(t * 2.8) * 18, 0.56, 0.16 + Math.sin(t * 2) * 0.08, { swing: Math.sin(t * 3), arms: 0.7, eyes: 'happy', mouth: 'o', t });
        banana(915 + Math.sin(t * 3) * 14, 470 + Math.cos(t * 2.6) * 22, 0.72, t * 1.3); apple(925 + Math.cos(t * 2.4) * 14, 790 + Math.sin(t * 3) * 22, 0.55, -t);
        for (let i = 0; i < 5; i++) circ(875 + hash(i) * 90 + Math.sin(t * 2 + i) * 14, 600 + hash(i + 3) * 80 + Math.cos(t * 3 + i) * 14, 12 + hash(i + 5) * 10, '#1f8fff');
        ctx.restore();
        pill('YOU CHOOSE!', 540, 230, 84, '#fff', '#d6336c', pop(lt, 0.02));
        pill('A: SLEEP', 285, 985, 62, BLUE, '#fff', pop(lt, sl - 0.15)); pill('B: EAT', 795, 985, 62, ORG, '#fff', pop(lt, et - 0.15));
        pill('Facts that blow your mind!', 540, 1170, 54, PUR, '#fff', pop(lt, 0.4)); shade(); } });
    cue(st, 'whoosh'); cue(st + sl, 'pop', { gain: 0.6 }); cue(st + et, 'pop', { gain: 0.6 }); cue(st + et + 0.35, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}

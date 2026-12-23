// WHY ARE FLAMINGOS PINK (English, short-v3 loop ending): bright, 6 shots.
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
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', TEAL = '#12c2b3', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff6bd6', PUR = '#7a4dff';
  const rr = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circ = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const ell = (x, y, rx, ry, fill, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const lin = (c0, c1, y0 = 0, y1 = H) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); };
  const pill = (txt, x, y, size, bg, fg, sc) => K.pill(txt, x, y, size, bg, fg, sc);
  const bob = (t, a = 10, f = 3) => Math.sin(t * f) * a;
  const dots = (t, col) => { for (let i = 0; i < 14; i++) { const x = hash(i) * W, y = ((hash(i + 5) * 1400 - t * (20 + hash(i + 2) * 30)) % 1400 + 1400) % 1400; ctx.globalAlpha = 0.35; circ(x, y, 14 + hash(i + 8) * 30, col); } ctx.globalAlpha = 1; };
  const star = (x, y, r, rot, fill) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i < 10; i++) { const rad = i % 2 ? r * 0.45 : r; const a = (i / 10) * TAU - Math.PI / 2; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rad, Math.sin(a) * rad); } ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); };
  const heart = (x, y, r, fill) => { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, r * 0.9); ctx.bezierCurveTo(-r * 1.6, -r * 0.2, -r * 0.7, -r * 1.3, 0, -r * 0.4); ctx.bezierCurveTo(r * 0.7, -r * 1.3, r * 1.6, -r * 0.2, 0, r * 0.9); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); };
  const txt = (s, x, y, size, fill, a = 1, rot = 0) => { ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = fill; ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * 0.08; ctx.strokeStyle = 'rgba(40,10,70,.35)'; ctx.lineJoin = 'round'; ctx.strokeText(s, 0, 0); ctx.fillText(s, 0, 0); ctx.restore(); };
  // hiccup beat: 0..1 spike every `per` seconds
  const spike = (t, per = 0.7) => { const k = (t % per) / per; return k < 0.18 ? Math.sin(k / 0.18 * Math.PI) : 0; };


  const mix = (a, b, k) => { const p = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); };
  const GRAYC = '#b9bfcc', FPINK = '#ff6fa8';
  // adult flamingo: origin = feet line centre. k = colour 0 gray .. 1 pink. head: 0 up, 1 dipped in water
  const flam = (x, y, s, k, t, head = 0, flip = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s); const c = mix(GRAYC, FPINK, k), c2 = mix('#d3d8e2', '#ff9cc4', k);
    ctx.lineCap = 'round'; ctx.strokeStyle = mix('#9aa0ad', '#ff8fb5', k); ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-10, -170); ctx.lineTo(-14, -10); ctx.moveTo(20, -170); ctx.lineTo(30, -40); ctx.lineTo(10, -60); ctx.stroke();
    ell(0, -240, 130, 90, c, -0.12); ell(70, -250, 60, 50, c2, -0.4); ell(-100, -215, 70, 36, c2, 0.5);
    const hx = 120 + head * 60, hy = -520 + head * 420 + Math.sin(t * 2) * 6 * (1 - head);
    ctx.lineWidth = 34; ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(90, -270); ctx.bezierCurveTo(170, -330, 0, -400, 60 + head * 20, -440 + head * 120); ctx.bezierCurveTo(60, -480 + head * 200, hx - 10, hy + 60, hx, hy); ctx.stroke();
    circ(hx, hy, 34, c); circ(hx + 10, hy - 8, 9, '#222'); circ(hx + 13, hy - 11, 3, '#fff');
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(hx + 20, hy - 14); ctx.quadraticCurveTo(hx + 90, hy - 10, hx + 85, hy + 40); ctx.quadraticCurveTo(hx + 60, hy + 10, hx + 20, hy + 20); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.moveTo(hx + 84, hy + 24); ctx.quadraticCurveTo(hx + 90, hy + 32, hx + 85, hy + 40); ctx.quadraticCurveTo(hx + 70, hy + 28, hx + 64, hy + 22); ctx.fill();
    ctx.restore(); };
  // chick: origin = feet centre
  const chick = (x, y, s, t, mood = 'smile') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = '#8f96a6'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, -90); ctx.lineTo(-44, 0); ctx.moveTo(40, -90); ctx.lineTo(46, 0); ctx.stroke();
    ell(0, -150, 190, 150, GRAYC); for (let i = 0; i < 7; i++) circ(-150 + i * 50, -80 + Math.sin(i * 2) * 14, 36, '#c9cfdb'); ell(-30, -190, 110, 80, '#d3d8e2');
    ctx.lineWidth = 40; ctx.strokeStyle = GRAYC; ctx.beginPath(); ctx.moveTo(80, -250); ctx.quadraticCurveTo(150, -330, 120, -400); ctx.stroke(); circ(120, -410, 70, GRAYC); circ(120, -410, 70, 'rgba(255,255,255,.2)');
    circ(142, -425, 20, '#222'); circ(148, -432, 7, '#fff'); ell(95, -385, 16, 10, 'rgba(255,107,160,.55)');
    ctx.fillStyle = '#ffb3cf'; ctx.beginPath(); ctx.moveTo(160, -400); ctx.quadraticCurveTo(230, -395, 215, -340); ctx.quadraticCurveTo(190, -370, 160, -372); ctx.closePath(); ctx.fill();
    ctx.restore(); };
  const egg = (x, y, s, crack) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#fff6e0'; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-45, -40); ctx.lineTo(-25, -10); ctx.lineTo(0, -50); ctx.lineTo(25, -10); ctx.lineTo(45, -40); ctx.lineTo(60, 0); ctx.quadraticCurveTo(0, 40, -60, 0); ctx.fill(); ctx.restore(); };
  const cloud = (x, y, s) => { circ(x, y, 50 * s, '#fff'); circ(x + 55 * s, y + 10 * s, 40 * s, '#fff'); circ(x - 55 * s, y + 14 * s, 36 * s, '#fff'); rr(x - 90 * s, y + 10 * s, 180 * s, 44 * s, 22 * s, '#fff'); };
  const water = (t, y0, c0, c1) => { lin(c0, c1, y0, H); for (let i = 0; i < 6; i++) { ctx.globalAlpha = 0.5; ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.beginPath(); for (let x = -20; x <= W + 20; x += 20) { const yy = y0 + 20 + i * 70 + Math.sin(x * 0.02 + t * 2 + i) * 8; x === -20 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); } ctx.globalAlpha = 1; };
  const shrimp = (x, y, s, rot, a = 1) => { ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth = 36; ctx.lineCap = 'round'; ctx.strokeStyle = ORG; ctx.beginPath(); ctx.arc(0, 0, 70, Math.PI * 0.9, Math.PI * 2.1); ctx.stroke(); circ(-68, 14, 26, '#ff6a3d'); circ(-74, 8, 6, '#222'); ctx.lineWidth = 6; ctx.strokeStyle = '#ff6a3d'; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(-130, -30, -140, -70); ctx.stroke(); ctx.lineWidth = 16; ctx.strokeStyle = '#ffb36b'; ctx.beginPath(); ctx.moveTo(66, 10); ctx.lineTo(100, 40); ctx.stroke(); ctx.restore(); };
  const algae = (x, y, s, t, i) => { ctx.save(); ctx.translate(x, y + Math.sin(t * 2 + i) * 8); ctx.scale(s, s); circ(0, 0, 34, GRN); circ(-26, 18, 22, '#1fae63'); circ(24, 16, 24, '#6ee89f'); ctx.restore(); };
  const SXc = 540, SYc = 1160; // shared composition for the loop (S01 = S07)
  const scene1 = (t, lt, wob) => { lin('#8fe0ff', '#d9f7ff'); ctx.globalAlpha = 0.9; circ(900, 330, 110, '#ffe27a'); ctx.globalAlpha = 1; cloud(220 + Math.sin(t * 0.6) * 20, 420, 1.2); cloud(740, 560, 0.9);
    ell(540, 1190, 400, 90, '#7fd36e'); ell(540, 1210, 340, 60, '#9be58a'); rr(240, 1180, 600, 60, 30, '#e0b46c');
    egg(250, 1190, 1.5, 1); egg(820, 1190, 1.2, 1); chick(SXc, SYc + 30 + wob, 1.2, t); };

  // 0 hook: baby gray flamingo
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'gray fluffy chick on nest, shells, sun',
      draw(lt, d, t) { scene1(t, lt, bob(t, 5, 5)); for (let i = 0; i < 8; i++) { const k = (lt * 0.7 + i / 8) % 1; ctx.globalAlpha = (1 - k) * 0.8; star(130 + hash(i) * 820, 1000 - k * 600, 16, i + t, i % 2 ? YEL : '#fff'); } ctx.globalAlpha = 1;
        pill('BORN GRAY!', 540, 250, 92, '#7a8499', '#fff', pop(lt, 0.05)); pill('NOT PINK', 540, 1270, 80, FPINK, '#fff', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.12, 'slam', { gain: 0.35 }); cue(st + 0.9, 'pop', { gain: 0.4 }); }

  // 1 food: algae and shrimp, adult dipping head
  { const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: 'flamingo dips head, algae and shrimp float in the water',
      draw(lt, d, t) { lin('#9ae6ff', '#d9f7ff'); cloud(800, 380, 1); const hd = eio(seg(lt, 0.2, 1.1)); flam(400, 1010, 1.25, 1, t, hd * 0.85);
        water(t, 1020, '#4fc3ff', '#2f7bff'); for (let i = 0; i < 6; i++) algae(120 + i * 150 + Math.sin(t + i) * 12, 1180 + (i % 2) * 90, 0.9, t, i); for (let i = 0; i < 4; i++) shrimp(220 + i * 230, 1100 + (i % 2) * 80 + Math.sin(t * 2 + i) * 10, 0.7, Math.sin(t + i) * 0.3);
        pill('PINK COMES FROM FOOD', 540, 250, 62, FPINK, '#fff', pop(lt, 0.05)); pill('ALGAE + SHRIMP', 540, 1270, 62, TEAL, '#fff', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 1.1, 'pop', { gain: 0.5 }); }

  // 2 pigment
  { const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 780], zoom: 0.1, note: 'giant shrimp with red-orange pigment droplets floating off',
      draw(lt, d, t) { lin('#ffd9a8', '#ffb3c8'); dots(t, '#fff'); shrimp(540, 780, 3.0, Math.sin(t * 1.5) * 0.08);
        for (let i = 0; i < 12; i++) { const k = ((lt * 0.6 + i / 12) % 1), a = i / 12 * TAU; ctx.globalAlpha = (1 - k); circ(540 + Math.cos(a) * (200 + k * 280), 760 + Math.sin(a) * (180 + k * 260), 24 - k * 12, i % 2 ? RED : ORG); } ctx.globalAlpha = 1;
        pill('RED-ORANGE PIGMENT', 540, 250, 62, ORG, '#fff', pop(lt, 0.05)); pill('INSIDE THE FOOD', 540, 1270, 62, PUR, '#fff', pop(lt, 1.0)); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'pop', { gain: 0.4 }); }

  // 3 stored in new feathers: colour climbs up body
  { const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'flamingo turns pink from the bottom as pigment drops rise',
      draw(lt, d, t) { lin('#c9f0ff', '#ffe3f1'); cloud(200, 420, 1); const k = eio(seg(lt, 0.3, d - 0.4)); flam(540, 1180, 1.45, k, t, 0);
        for (let i = 0; i < 10; i++) { const kk = ((lt * 0.8 + i / 10) % 1); ctx.globalAlpha = 1 - kk; circ(260 + hash(i) * 520, 1180 - kk * 700, 14, i % 2 ? RED : ORG); } ctx.globalAlpha = 1;
        pill('STORED IN NEW FEATHERS', 540, 250, 58, FPINK, '#fff', pop(lt, 0.05)); pill('AS THEY GROW', 540, 1270, 62, BLUE, '#fff', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'pop', { gain: 0.3 }); cue(st + 1.3, 'pop', { gain: 0.3 }); }

  // 4 several years: three growth stages
  { const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'chick, teen, adult flamingos side by side getting pinker',
      draw(lt, d, t) { lin('#a8e8ff', '#fff1c9'); circ(540, 460, 140, '#ffe27a'); cloud(180, 560, 0.9); cloud(860, 440, 0.8); rr(0, 1180, W, 400, 0, '#9be58a');
        const a = pop(lt, 0.1, 0.4), b = pop(lt, 0.6, 0.4), c = pop(lt, 1.1, 0.4);
        ctx.save(); ctx.translate(190, 1200); ctx.scale(a, a); chick(0, 0, 0.62, t); ctx.restore(); ctx.save(); ctx.translate(540, 1210); ctx.scale(b, b); flam(0, 0, 0.9, 0.5, t, 0); ctx.restore(); ctx.save(); ctx.translate(850, 1220); ctx.scale(c, c); flam(0, 0, 1.15, 1, t, 0); ctx.restore();
        pill('SEVERAL YEARS', 540, 250, 82, PUR, '#fff', pop(lt, 0.05)); pill('GRAY → PINK', 540, 1270, 72, FPINK, '#fff', pop(lt, 1.2)); } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.3 }); cue(st + 0.6, 'pop', { gain: 0.3 }); cue(st + 1.1, 'pop', { gain: 0.4 }); }

  // 5 no food: pale flamingo, crossed shrimp
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'pale flamingo, shrimp crossed out',
      draw(lt, d, t) { lin('#e6e0ff', '#fff'); dots(t, '#cbbcff'); flam(430, 1180, 1.4, 0.2 + 0.1 * eio(seg(lt, 0, 1)), t, 0);
        shrimp(820, 800, 1.5, 0.3 + Math.sin(t * 2) * 0.05); ctx.globalAlpha = eo(seg(lt, 0.4, 0.8)); ctx.lineWidth = 26; ctx.strokeStyle = RED; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(820, 800, 190, 0, TAU); ctx.moveTo(690, 670); ctx.lineTo(950, 930); ctx.stroke(); ctx.globalAlpha = 1;
        pill('NO SHRIMP, NO ALGAE', 540, 250, 62, RED, '#fff', pop(lt, 0.05)); pill('PALE NEW FEATHERS', 540, 1270, 62, '#8e7bd6', '#fff', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'thud', { gain: 0.35 }); }

  // 6 loop ending: same scene as S01
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'same gray chick scene as hook; follow pills last 2 s',
      draw(lt, d, t) { scene1(t, lt, bob(t, 5, 5)); const f = d - 2.0;
        if (lt < f) { pill('EVERY FLAMINGO', 540, 250, 82, '#7a8499', '#fff', pop(lt, 0.1)); pill('STARTS OUT...', 540, 1270, 80, FPINK, '#fff', pop(lt, 1.0)); }
        else { pill('FOLLOW LEARN WHY!', 540, 250, 70, RED, '#fff', pop(lt, f)); pill('NEW FACT EVERY DAY', 540, 1270, 56, PUR, '#fff', pop(lt, f + 0.3)); } } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.3 }); }

  return { shots: S, cues: CUES };
}

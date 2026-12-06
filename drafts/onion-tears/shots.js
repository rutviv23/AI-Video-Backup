// WHY DO ONIONS MAKE YOU CRY? bright colourful shot list (English audio).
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
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', TEAL = '#12c2b3', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff6bd6', PUR = '#8b5cf6';
  const rr = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circ = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const ell = (x, y, rx, ry, fill, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const lin = (c0, c1, y0 = 0, y1 = H) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); };
  const bob = (t, a = 10, f = 3) => Math.sin(t * f) * a;
  const pill = (txt, x, y, size, bg, fg, sc) => K.pill(txt, x, y, size, bg, fg, sc);
  const shade = () => { const g = ctx.createLinearGradient(0, 1380, 0, H); g.addColorStop(0, 'rgba(60,20,80,0)'); g.addColorStop(0.4, 'rgba(60,20,80,0.45)'); g.addColorStop(1, 'rgba(60,20,80,0.7)'); ctx.fillStyle = g; ctx.fillRect(0, 1380, W, H - 1380); };
  const cloud = (x, y, s) => { [[0, 0, 60], [55, -22, 70], [120, 0, 58], [60, 18, 62]].forEach(([dx, dy, r]) => circ(x + dx * s, y + dy * s, r * s, 'rgba(255,255,255,.92)')); };
  const sunny = (t) => { lin('#ffe566', '#ffb347', 0, 1400); circ(880, 250, 110, '#fff3a0'); circ(880, 250, 160, 'rgba(255,255,255,.25)');
    cloud(((t * 18) % 1500) - 250, 420, 1.1); cloud(((t * 11 + 700) % 1500) - 250, 1000, 0.9);
    ell(300, 1520, 900, 240, '#7be07b'); ell(900, 1580, 800, 220, '#4fc96a'); };
  const kitchen = (t) => { lin('#8fe3ff', '#d6f6ff', 0, 1400); rr(0, 1180, W, 400, 0, '#ffb86b'); rr(0, 1160, W, 36, 0, '#ff9a3c');
    for (let i = 0; i < 6; i++) { ell(120 + i * 180, 250 + (i % 2) * 60 + Math.sin(t + i) * 8, 40, 40, 'rgba(255,255,255,.5)'); } };
  const purple = (t) => { lin('#a78bfa', '#f0abfc', 0, H); for (let i = 0; i < 24; i++) { const k = (t * 0.12 + hash(i)) % 1; circ(hash(i + 5) * W, 1500 - k * 1500, 8 + hash(i + 2) * 20, 'rgba(255,255,255,.28)'); } };
  const blueBg = (t) => { lin('#4cc9ff', '#b9f0ff', 0, H); for (let i = 0; i < 20; i++) { const k = (t * 0.1 + hash(i)) % 1; circ(hash(i + 5) * W, 1500 - k * 1500, 10 + hash(i + 2) * 22, 'rgba(255,255,255,.3)'); } };

  // onion body: origin centre; s scale; face optional
  const onion = (x, y, s = 1, o = {}) => { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    if (o.shadow !== false) ell(0, 215, 150, 26, 'rgba(0,0,0,.12)');
    ctx.fillStyle = '#7bd36a'; ctx.beginPath(); ctx.moveTo(-18, -150); ctx.quadraticCurveTo(-10, -240, -40, -280); ctx.lineTo(40, -280); ctx.quadraticCurveTo(14, -230, 18, -150); ctx.fill();
    ctx.fillStyle = '#b76cf0'; ctx.beginPath(); ctx.moveTo(0, -170); ctx.bezierCurveTo(190, -110, 215, 120, 0, 200); ctx.bezierCurveTo(-215, 120, -190, -110, 0, -170); ctx.fill();
    ctx.strokeStyle = '#8f3fd0'; ctx.lineWidth = 8; ctx.lineCap = 'round'; [[-95, 0.55], [-45, 0.8], [45, 0.8], [95, 0.55]].forEach(([dx, k]) => { ctx.beginPath(); ctx.moveTo(dx * 0.25, -150); ctx.quadraticCurveTo(dx * 1.5, 20, dx * 0.5, 190 * k + 5); ctx.stroke(); });
    ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.ellipse(-80, -20, 20, 70, 0.3, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#e9e1b8'; ctx.lineWidth = 7; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 9, 200); ctx.lineTo(i * 14, 235); ctx.stroke(); }
    if (o.face) { const f = o.face; const sad = f.sad || 0;
      [-52, 52].forEach((ex) => { circ(ex, 10, 30, '#fff'); circ(ex + (f.look || 0), 14, 14, '#222'); circ(ex + (f.look || 0) - 4, 8, 5, '#fff'); });
      ctx.strokeStyle = '#222'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-85, -28 + sad * 4); ctx.lineTo(-30, -30 - sad * 22); ctx.moveTo(85, -28 + sad * 4); ctx.lineTo(30, -30 - sad * 22); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 112, 34, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    ctx.restore(); };
  const tears = (x, y, t, n, spread = 60, len = 380, a = 1) => { for (let i = 0; i < n; i++) { const k = (t * 0.8 + i / n) % 1; ctx.save(); ctx.globalAlpha = clamp(a) * (1 - k * 0.6); ctx.translate(x + (i % 2 ? 1 : -1) * (spread + 10 * hash(i)) * (0.6 + k * 0.5), y + k * len);
      ctx.fillStyle = '#4cc9ff'; ctx.beginPath(); ctx.moveTo(0, -26); ctx.quadraticCurveTo(22, 4, 0, 18); ctx.quadraticCurveTo(-22, 4, 0, -26); ctx.fill(); circ(-5, 4, 4, '#fff'); ctx.restore(); } };
  // big cartoon eye; open 0..1; tear amount
  const eye = (x, y, s, o = {}) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const op = o.open ?? 1;
    ctx.beginPath(); ctx.moveTo(-190, 0); ctx.quadraticCurveTo(0, -170 * op, 190, 0); ctx.quadraticCurveTo(0, 170 * op, -190, 0); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#2b2b2b'; ctx.stroke();
    if (o.red) { ctx.save(); ctx.clip(); ctx.fillStyle = `rgba(255,59,87,${o.red})`; ctx.fillRect(-190, -170, 380, 340); ctx.restore(); ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-190, 0); ctx.quadraticCurveTo(0, -170 * op, 190, 0); ctx.quadraticCurveTo(0, 170 * op, -190, 0); ctx.stroke(); }
    circ(o.lx || 0, 0, 80 * Math.min(1, op + 0.2), '#3a9bdc'); circ(o.lx || 0, 0, 38, '#10243a'); circ((o.lx || 0) - 22, -26, 14, '#fff');
    ctx.fillStyle = '#2b2b2b'; ctx.lineWidth = 8; ctx.strokeStyle = '#2b2b2b'; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 58, -90 * op + Math.abs(i) * 14); ctx.lineTo(i * 70, -140 * op + Math.abs(i) * 18); ctx.stroke(); }
    ctx.restore(); };
  const gasPuffs = (x, y, t, n, a = 1, spread = 200, len = 500, col = 'rgba(255,243,120,.9)') => { for (let i = 0; i < n; i++) { const k = (t * 0.55 + i / n) % 1; ctx.save(); ctx.globalAlpha = clamp(a) * Math.sin(k * Math.PI);
      circ(x + (hash(i) - 0.5) * spread + Math.sin(t * 2 + i) * 30, y - k * len, 26 + 22 * hash(i + 3), col); ctx.restore(); } };
  const cell = (x, y, w, h, fill, brk = 0) => { rr(x, y, w, h, 22, fill); rr(x + 8, y + 8, w - 16, h - 16, 16, 'rgba(255,255,255,.4)'); if (brk > 0) { ctx.save(); ctx.strokeStyle = '#8f3fd0'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + w * 0.2, y); ctx.lineTo(x + w * 0.45, y + h * 0.4 * brk); ctx.lineTo(x + w * 0.3, y + h * 0.7 * brk); ctx.stroke(); ctx.restore(); } };
  const blob = (x, y, r, fill, t, ph = 0, eyes = true) => { ctx.save(); ctx.translate(x, y); ctx.scale(1 + 0.06 * Math.sin(t * 6 + ph), 1 - 0.06 * Math.sin(t * 6 + ph)); circ(0, 0, r, fill); circ(-r * 0.3, -r * 0.35, r * 0.18, 'rgba(255,255,255,.5)');
    if (eyes) { circ(-r * 0.3, -r * 0.05, r * 0.2, '#fff'); circ(r * 0.3, -r * 0.05, r * 0.2, '#fff'); circ(-r * 0.27, -r * 0.03, r * 0.1, '#222'); circ(r * 0.33, -r * 0.03, r * 0.1, '#222'); ctx.strokeStyle = '#222'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, r * 0.2, r * 0.25, 0.2, Math.PI - 0.2); ctx.stroke(); } ctx.restore(); };
  const knife = (x, y, rot = 0, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = '#e8eef5'; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(220, -30); ctx.quadraticCurveTo(250, 20, 220, 50); ctx.lineTo(-20, 60); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(0, 10, 200, 8); rr(-190, 4, 180, 50, 22, '#7a4a2a'); circ(-150, 30, 6, '#d9a066'); circ(-100, 30, 6, '#d9a066'); ctx.restore(); };
  const brain = (x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + 0.03 * Math.sin(t * 5)), s * (1 + 0.03 * Math.sin(t * 5))); [[-70, 0, 90], [70, 0, 90], [0, -50, 90], [-40, 50, 80], [40, 50, 80]].forEach(([dx, dy, r]) => circ(dx, dy, r, PINK));
    ctx.strokeStyle = '#d63fa9'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -120); ctx.quadraticCurveTo(-20, 0, 0, 100); ctx.moveTo(-100, -20); ctx.quadraticCurveTo(-60, 10, -90, 60); ctx.moveTo(100, -20); ctx.quadraticCurveTo(60, 10, 90, 60); ctx.stroke(); ctx.restore(); };
  const zig = (x1, y1, x2, y2, t, col = YEL, w = 12, p = 1) => { const n = 9; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1);
    for (let i = 1; i <= n * p; i++) { const k = i / n; ctx.lineTo(lerp(x1, x2, k) + (i % 2 ? 1 : -1) * 28, lerp(y1, y2, k)); } ctx.stroke(); ctx.restore(); };
  const pan = (x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(190, -18, 250, 40, 20, '#4a4a58'); ctx.fillStyle = '#5b5b6b'; ctx.beginPath(); ctx.ellipse(0, 0, 230, 60, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#3d3d4a'; ctx.beginPath(); ctx.ellipse(0, 10, 230, 60, 0, 0, Math.PI); ctx.fill(); ctx.fillStyle = '#2f2f3a'; ctx.beginPath(); ctx.ellipse(0, -8, 200, 40, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 12; [[-110, -4], [-20, 6], [80, -2]].forEach(([dx, dy], i) => { ctx.beginPath(); ctx.ellipse(dx, dy, 62, 24, 0, 0, TAU); ctx.stroke(); });
    ctx.restore(); };
  const flame = (x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = -2; i <= 2; i++) { const f = 1 + 0.2 * Math.sin(t * 14 + i * 2); [[ORG, 80], [YEL, 55]].forEach(([c, h]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(i * 70 - 28, 0); ctx.quadraticCurveTo(i * 70, -h * 2 * f, i * 70 + 28, 0); ctx.fill(); }); } ctx.restore(); };
  const movie = (x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-170, -110, 340, 230, 22, '#2b2b3a'); rr(-150, -90, 300, 190, 12, '#6c63ff'); circ(0, 5, 70, '#fff3c4'); ctx.strokeStyle = '#444'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 35, 30, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); circ(-24, -2, 7, '#444'); circ(24, -2, 7, '#444');
    ctx.save(); ctx.rotate(-0.14 - 0.05 * Math.sin(t * 4)); rr(-170, -190, 340, 66, 14, '#222'); for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#222'; ctx.beginPath(); ctx.moveTo(-170 + i * 68, -190); ctx.lineTo(-140 + i * 68, -190); ctx.lineTo(-170 + i * 68 + 30, -124); ctx.lineTo(-200 + i * 68 + 30, -124); ctx.fill(); } ctx.restore(); ctx.restore(); };

  // 0 hook: crying onion
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'onion with a crying face on a sunny kitchen sky',
      draw(lt, d, t) { sunny(t); const y = 800 + bob(t, 14, 4); onion(540, y, 1.55, { face: { sad: 1, look: 6 * Math.sin(t * 2) }, rot: 0.04 * Math.sin(t * 3) });
        tears(540, y + 30, t, 8, 150, 420, eo(seg(lt, 1.0, 1.6)));
        pill('WHY DO ONIONS', 540, 210, 80, '#fff', '#c2185b', pop(lt, 0.15)); pill('MAKE US CRY?', 540, 350, 88, RED, '#fff', pop(lt, 0.8));
        pill('nothing sad here!', 540, 1180, 52, YEL, '#222', pop(lt, Wd('nothing', 0) - st - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.5 }); cue(st + 0.8, 'pop', { gain: 0.5 }); cue(st + 1.0, 'plop', { gain: 0.35 }); }

  // 1 slicing breaks cells
  { const st = cut(1); const wc = Wd('cells', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.1, note: 'knife slices onion, cells crack',
      draw(lt, d, t) { kitchen(t); const sl = eio(seg(lt, 0.5, 1.4)); onion(540, 830, 1.5, { shadow: false });
        const ky = lerp(250, 850, sl) + (lt > 1.4 ? 0 : 0); ctx.save(); ctx.globalAlpha = 1; knife(lerp(300, 380, sl), ky - 40, 1.5, 1.1); ctx.restore();
        if (lt > 1.2) { ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(540, 600); ctx.lineTo(540, lerp(600, 1000, eo(seg(lt, 1.2, 1.6)))); ctx.stroke(); ctx.restore(); }
        pill('SLICE!', 540, 215, 96, ORG, '#fff', pop(lt, 0.2));
        if (lt > wc) { const k = eo(seg(lt, wc, wc + 0.4)); [[240, 1080], [420, 1130], [620, 1100], [800, 1140]].forEach(([cx, cy], i) => cell(cx - 60, cy - 50 + (1 - k) * 30, 130, 100, '#d8a8ff', k)); pill('CELLS BREAK', 540, 1260 - 0, 64, PUR, '#fff', pop(lt, wc)); } shade(); } });
    cue(st, 'whoosh'); cue(st + 1.35, 'slam', { gain: 0.6 }); cue(st + wc, 'pop', { gain: 0.6 }); }

  // 1b enzyme meets sulfur
  { const st = Wd('enzyme', 1) - 0.12;
    add({ id: 'S02b', at: st, cam: [540, 800], zoom: 0.08, note: 'enzyme blob meets sulfur blob',
      draw(lt, d, t) { purple(t); const p = eio(seg(lt, 0.3, 1.9)); const mx = 540;
        blob(lerp(200, mx - 100, p), 760 + bob(t, 10), 120, ORG, t, 0); blob(lerp(880, mx + 100, p), 760 + bob(t, 10, 3.5), 100, '#ffe14d', t, 2);
        pill('ENZYME', 250, 520, 62, ORG, '#fff', pop(lt, 0.1)); pill('SULFUR', 830, 520, 62, '#ffe14d', '#222', pop(lt, 0.4));
        if (lt > 1.9) { const k = eo(seg(lt, 1.9, 2.3)); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ctx.save(); ctx.globalAlpha = 1 - k; K.sparkle(mx + Math.cos(a) * (90 + 220 * k), 760 + Math.sin(a) * (90 + 220 * k), 1.0, 0, 1 - k); ctx.restore(); } pill('MIX!', 540, 1060, 90, GRN, '#06402a', pop(lt, 1.9)); }
        shade(); } });
    cue(st, 'whoosh'); cue(st + 1.9, 'sparkle', { dur: 0.6 }); }

  // 2 second enzyme makes gas, floats to eyes
  { const st = cut(2); const wg = Wd('gas', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'second enzyme turns it into gas that floats up to the eye',
      draw(lt, d, t) { sunny(t); onion(540, 1020, 0.9); blob(300, 930, 80, PUR, t, 1); pill('2ND ENZYME', 270, 1210, 54, PUR, '#fff', pop(lt, 0.15));
        const a = eo(seg(lt, wg - 0.1, wg + 0.4)); gasPuffs(560, 880, t, 12, a, 260, 560); pill('GAS!', 790, 1060, 84, '#ffe14d', '#222', pop(lt, wg));
        eye(540, 300, 0.9 + 0.03 * Math.sin(t * 2), { open: 1 - 0.0, lx: 0 }); pill('YOUR EYES', 540, 540, 56, BLUE, '#fff', pop(lt, wg + 0.5)); shade(); } });
    cue(st, 'whoosh'); cue(st + wg, 'pop', { gain: 0.6 }); cue(st + wg, 'sparkle', { dur: 0.6 }); }

  // 3 nerves sting, brain says make tears
  { const st = cut(3); const wb = Wd('brain', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.1, note: 'eye stings, nerve line zaps to brain, MAKE TEARS',
      draw(lt, d, t) { blueBg(t); const sq = eo(seg(lt, 0.6, 1.0)); eye(540, 1000, 0.9, { open: 1 - 0.35 * sq, red: 0.35 * sq, lx: 0 }); gasPuffs(540, 1180, t, 8, 1, 200, 320);
        pill('NERVES STING', 540, 1220, 56, RED, '#fff', pop(lt, 0.4));
        zig(540, 880, 540, 520, t, YEL, 14, eo(seg(lt, 0.8, 1.6))); brain(540, 380, 1.25, t);
        if (lt > wb) pill('MAKE TEARS!', 540, 215, 78, TEAL, '#fff', pop(lt, wb)); shade(); } });
    cue(st, 'whoosh'); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + 1.5, 'zip', { gain: 0.5 }); cue(st + wb, 'pop', { gain: 0.6 }); }

  // 4 tears wash it away
  { const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.1, note: 'tears wash gas away',
      draw(lt, d, t) { blueBg(t); eye(540, 560, 0.95, { open: 0.8, lx: 8 * Math.sin(t * 2) }); tears(540, 640, t, 10, 150, 520, eo(seg(lt, 0.3, 0.9))); gasPuffs(540, 520, t, 6, 1 - eo(seg(lt, 0.8, 2.6)), 240, 260);
        pill('TEARS WASH IT AWAY', 540, 215, 62, BLUE, '#fff', pop(lt, 0.2)); pill('good job, tears!', 540, 1170, 50, YEL, '#222', pop(lt, 2.2)); shade(); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'plop', { gain: 0.4 }); cue(st + 0.7, 'plop', { gain: 0.4 }); cue(st + 1.1, 'plop', { gain: 0.4 }); }

  // 4b don't rub
  { const st = Wd('rub', 4) - 0.2;
    add({ id: 'S05b', at: st, cam: [540, 800], zoom: 0.08, note: 'hand rubbing eye with red X: do not rub',
      draw(lt, d, t) { lin('#ffd1dc', '#ff8fa3', 0, H); eye(540, 700, 0.95, { open: 0.5, red: 0.35 });
        const hx = 540 + Math.sin(t * 9) * 70; ctx.save(); ctx.translate(hx, 640); ctx.rotate(Math.sin(t * 9) * 0.1); circ(0, 0, 100, '#f7c59f'); [-60, -20, 20, 60].forEach((dx) => rr(dx - 14, -170 + Math.abs(dx) * 0.2, 28, 100, 14, '#f7c59f')); ctx.restore();
        K.redX(850, 470, 0.6, eo(seg(lt, 0.4, 0.8))); pill("DON'T RUB!", 540, 230, 92, RED, '#fff', pop(lt, 0.2)); pill('IT SPREADS THE GAS', 540, 1180, 52, '#fff', '#c2185b', pop(lt, 1.2)); shade(); } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.6 }); }

  // 5 cooked onions barely sting
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'onions in a hot pan; heat stops the enzyme; happy',
      draw(lt, d, t) { kitchen(t); pan(500, 900 + bob(t, 4, 6), 1.3, t); flame(500, 1130, 1.0, t);
        for (let i = 0; i < 8; i++) { const k = (t * 0.5 + i / 8) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); const sx = 260 + i * 70; ctx.moveTo(sx, 820 - k * 260); ctx.quadraticCurveTo(sx + 25, 770 - k * 260, sx, 720 - k * 260); ctx.stroke(); ctx.restore(); }
        pill('COOKED ONIONS', 540, 215, 72, ORG, '#fff', pop(lt, 0.15)); pill('BARELY STING!', 540, 320, 84, GRN, '#06402a', pop(lt, 0.9));
        pill('HEAT STOPS THE ENZYME', 540, 1190, 50, RED, '#fff', pop(lt, Wd('heat', 5) - st - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.5 }); cue(st + 0.9, 'pop', { gain: 0.5 }); cue(st + 0.2, 'sizzle', { dur: 2.6, gain: 0.3 }); }

  // 6 question + tagline
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.08, note: 'onion vs sad movie, two-choice question, tagline',
      draw(lt, d, t) { lin('#ffe566', '#ff9ecd', 0, H); onion(290, 640 + bob(t, 10, 3), 0.95, { face: { sad: 1 } }); tears(290, 650, t, 6, 100, 300, 1); movie(790, 640 + bob(t, 10, 3.4), 1.2, t);
        pill('WHICH MAKES YOU CRY?', 540, 215, 68, RED, '#fff', pop(lt, 0.05)); pill('A: ONIONS', 290, 1000, 56, PUR, '#fff', pop(lt, 0.6)); pill('B: SAD MOVIES', 790, 1000, 54, BLUE, '#fff', pop(lt, 1.2));
        pill('Facts that blow your mind!', 540, 1180, 56, '#fff', '#c2185b', pop(lt, 2.0)); shade(); } });
    cue(st, 'whoosh'); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + 1.2, 'pop', { gain: 0.5 }); cue(st + 2.0, 'sparkle', { dur: 0.8 }); }

  return { shots: S, cues: CUES };
}

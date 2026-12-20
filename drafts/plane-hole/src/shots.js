// WHY DO AIRPLANE WINDOWS HAVE A TINY HOLE (English, short-v2): bright, 7 shots.
import { ctx, C, W, H, TAU, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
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
  const dots = (t, col) => { ctx.globalAlpha = 0.35; for (let i = 0; i < 14; i++) { const x = hash(i) * W, y = ((hash(i + 5) * 1400 - t * (20 + hash(i + 2) * 30)) % 1400 + 1400) % 1400; circ(x, y, 14 + hash(i + 8) * 30, col); } ctx.globalAlpha = 1; };
  const star = (x, y, r, rot, fill) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i < 10; i++) { const rad = i % 2 ? r * 0.45 : r; const a = (i / 10) * TAU - Math.PI / 2; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rad, Math.sin(a) * rad); } ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); };
  const heart = (x, y, r, fill) => { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, r * 0.9); ctx.bezierCurveTo(-r * 1.6, -r * 0.2, -r * 0.7, -r * 1.3, 0, -r * 0.4); ctx.bezierCurveTo(r * 0.7, -r * 1.3, r * 1.6, -r * 0.2, 0, r * 0.9); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); };
  const cloud = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#fff'; [[0, 0, 60], [60, -25, 70], [125, 0, 55], [60, 20, 60]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill(); }); ctx.restore(); };
  const sky = (t, top = '#5ec8ff', bot = '#cdf0ff', y0 = 0, y1 = H) => { lin(top, bot, y0, y1); for (let i = 0; i < 4; i++) { const x = ((hash(i) * 1600 - t * (90 + i * 30)) % 1600 + 1600) % 1600 - 250; cloud(x, y0 + 120 + hash(i + 9) * (y1 - y0 - 240), 0.9 + hash(i + 3) * 0.7); } };
  // window: front view, x,y = centre
  const WIN = (x, y, w, h, t, o = {}) => { ctx.save(); rr(x - w / 2 - 50, y - h / 2 - 50, w + 100, h + 100, 150, '#f4ecff'); rr(x - w / 2 - 24, y - h / 2 - 24, w + 48, h + 48, 125, '#d6c8f5');
    ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 105); ctx.clip(); sky(t, '#4db8ff', '#d4f3ff', y - h / 2, y + h / 2);
    if (o.fog) { ctx.globalAlpha = o.fog; ctx.fillStyle = '#eef3f8'; ctx.fillRect(x - w / 2, y - h / 2, w, h); for (let i = 0; i < 5; i++) { circ(x - 200 + i * 100 + Math.sin(t * 2 + i) * 20, y - 150 + hash(i) * 300, 90, '#fff'); } ctx.globalAlpha = 1; }
    ctx.restore(); ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - w / 2 + 60, y - h / 2 + 20); ctx.lineTo(x - w / 2 + 160, y - h / 2 + 20); ctx.lineTo(x - w / 2 + 20, y + 200); ctx.lineTo(x - w / 2 + 20, y + 100); ctx.fill(); ctx.restore(); };
  const plane = (x, y, s, t, face = 0) => { ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 14); ctx.scale(s, s); ctx.rotate(-0.04 + Math.sin(t * 2) * 0.02);
    ctx.beginPath(); ctx.moveTo(-300, -30); ctx.lineTo(-420, -190); ctx.lineTo(-330, -190); ctx.lineTo(-170, -40); ctx.fillStyle = '#ff5a7a'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-60, 20); ctx.lineTo(-260, 190); ctx.lineTo(-140, 190); ctx.lineTo(120, 30); ctx.fillStyle = '#ff9a3c'; ctx.fill();
    ell(0, 0, 360, 105, '#ffffff'); ctx.beginPath(); ctx.ellipse(0, 0, 360, 105, 0, 0.1, Math.PI - 0.1); ctx.strokeStyle = '#d9e4ff'; ctx.lineWidth = 18; ctx.stroke();
    ell(300, -30, 80, 50, '#7fd4ff');
    for (let i = 0; i < 5; i++) circ(-230 + i * 80, -15, 26, '#4db8ff');
    if (face) { circ(160, -20, 14, '#2a1a12'); circ(230, -20, 14, '#2a1a12'); ctx.beginPath(); ctx.arc(195, 14, 34, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#c0304a'; ctx.lineWidth = 9; ctx.stroke(); ell(130, 22, 22, 14, 'rgba(255,107,160,.6)'); ell(262, 22, 22, 14, 'rgba(255,107,160,.6)'); }
    ctx.restore(); };
  const arrow = (x, y, len, col, dir = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); rr(0, -16, len - 40, 32, 16, col); ctx.beginPath(); ctx.moveTo(len - 50, -48); ctx.lineTo(len, 0); ctx.lineTo(len - 50, 48); ctx.fillStyle = col; ctx.fill(); ctx.restore(); };

  // 0 hook: window with clouds rushing past, tiny hole pulses at the bottom
  { const st = cut(0), tiny = Wd('tiny', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.12, note: 'window, clouds rush, tiny hole pulses with ring',
      draw(lt, d, t) { lin('#ffe9a8', '#ffc2e6'); dots(t, '#ffffff');
        WIN(540, 760, 520, 760, t * 1.5);
        const hy = 1090, pu = 1 + 0.25 * Math.sin(lt * 9);
        ctx.save(); ctx.globalAlpha = 0.9; ctx.strokeStyle = RED; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(540, hy, (46 + (lt * 90) % 70) * 1, 0, TAU); ctx.stroke(); ctx.restore();
        circ(540, hy, 16 * pu, '#2a1a12'); circ(540, hy, 30 * pu, 'rgba(255,59,87,0.25)');
        pill('TINY HOLE!', 540, 230, 84, RED, '#fff', pop(lt, 0.02)); pill('ON PURPOSE', 540, 1215, 58, PUR, '#fff', pop(lt, tiny + 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  // 1 three layers
  { const st = cut(1), th = Wd('three', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'three panes slide apart, labelled',
      draw(lt, d, t) { lin('#7ff0d9', '#2f9bff'); dots(t, '#fff');
        const cols = ['#b8e6ff', '#ffe27a', '#ffb3d9'], names = ['OUTER', 'MIDDLE', 'INNER'], pc = [BLUE, ORG, PINK];
        const sp = eo(seg(lt, 0.2, 1.0));
        for (let i = 0; i < 3; i++) { const k = pop(lt, th + i * 0.25 - 0.1 > 0 ? 0.1 + i * 0.3 : 0.1); const x = 200 + i * 160 * sp + (1 - sp) * i * 20, y = 500 + i * 140 * sp + bob(t + i, 8, 3);
          ctx.save(); ctx.translate(x, y); ctx.scale(k, k); rr(0, 0, 340, 480, 80, cols[i]); rr(26, 26, 288, 428, 60, 'rgba(255,255,255,0.45)'); ctx.restore();
          pill(names[i], 250 + i * 290, 410, 48, pc[i], '#fff', pop(lt, 0.7 + i * 0.25)); }
        pill('3 LAYERS', 540, 240, 84, YEL, '#222', pop(lt, 0.05)); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.4 }); cue(st + 0.6, 'pop', { gain: 0.4 }); cue(st + 0.9, 'pop', { gain: 0.4 }); }

  // 2 hole in the middle layer
  { const st = cut(2), dr = Wd('drilled', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 820], zoom: 0.12, note: 'middle pane close-up, drill makes the hole, glow',
      draw(lt, d, t) { lin('#ffe066', '#ff9a3c'); dots(t, '#fff3b0');
        rr(190, 380, 700, 780, 130, '#ffe9a0'); rr(225, 415, 630, 710, 100, 'rgba(255,255,255,0.5)');
        const hx = 540, hy = 1000, g = eo(seg(lt, dr + 0.3, dr + 0.6));
        // drill
        const dz = lt < dr + 0.35 ? 1 : 0; if (lt < dr + 0.45) { const dy = lerp(560, 970, eio(seg(lt, dr - 0.2, dr + 0.3))); ctx.save(); ctx.translate(hx + Math.sin(lt * 90) * 3, dy); rr(-34, -420, 68, 330, 20, '#8a96a8'); ctx.beginPath(); ctx.moveTo(-26, -90); ctx.lineTo(26, -90); ctx.lineTo(0, 0); ctx.fillStyle = '#c8d0dc'; ctx.fill(); ctx.restore(); }
        if (lt > dr + 0.25) { circ(hx, hy, 20 + 70 * g * (lt < dr + 0.6 ? 1 : 0.0), 'rgba(255,255,255,0.7)'); circ(hx, hy, 20, '#2a1a12'); for (let i = 0; i < 8; i++) star(hx + Math.cos(i / 8 * TAU + t) * (90 + 10 * Math.sin(t * 6 + i)), hy + Math.sin(i / 8 * TAU + t) * (90 + 10 * Math.sin(t * 6 + i)), 14, t * 2 + i, '#fff'); }
        pill('MIDDLE LAYER', 540, 240, 80, ORG, '#fff', pop(lt, 0.05)); pill('THE BREATHER HOLE', 540, 1215, 50, '#fff', '#c25b00', pop(lt, dr + 0.5)); } });
    cue(st, 'whoosh'); cue(st + dr - 0.1, 'sizzle', { dur: 0.4, gain: 0.4 }); cue(st + dr + 0.3, 'pop', { gain: 0.5 }); }

  // 3 pressure: side view, air flows through the hole, outer pane takes the push
  { const st = cut(3), cab = Wd('cabin', 3) - st, gap = Wd('gap', 3) - st, pr = Wd('pressure', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'side view: air dots pass through hole, arrows push outer pane',
      draw(lt, d, t) { lin('#c9b6ff', '#8ecbff'); dots(t, '#ffffff');
        // cabin left (warm) / outside right (cold)
        ctx.fillStyle = 'rgba(255,226,140,0.55)'; ctx.fillRect(0, 380, 470, 880); ctx.fillStyle = 'rgba(120,200,255,0.55)'; ctx.fillRect(650, 380, 430, 880);
        const px = [660, 560, 460]; const pcols = ['#7fc8ff', '#ffd54a', '#ff9ecd'];
        for (let i = 0; i < 3; i++) rr(px[i], 420, 46, 800, 20, pcols[i]);
        circ(583, 1010, 16, '#2a1a12'); // the hole (middle pane at x 560..606)
        // air dots from cabin through hole into the gap
        if (lt > cab) for (let i = 0; i < 9; i++) { const k = ((lt - cab) * 0.55 + i / 9) % 1; let x, y; if (k < 0.45) { const u = k / 0.45; x = lerp(380, 583, u); y = lerp(1160, 1010, u); } else { const u = (k - 0.45) / 0.55; x = lerp(583, 628, eo(u)); y = lerp(1010, 880 - u * 40, u); } circ(x + (k > 0.45 ? 20 * Math.sin(i) : 0), y, 15, '#ffffff'); }
        if (lt > gap) { ctx.save(); ctx.globalAlpha = 0.28 * eo(seg(lt, gap, gap + 0.4)); rr(612, 430, 40, 780, 10, '#ffffff'); ctx.restore(); }
        if (lt > pr - 0.1) { const a = eo(seg(lt, pr - 0.1, pr + 0.2)); ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) arrow(560 + Math.sin(t * 8) * 8 + 140, 560 + i * 180, 0, RED); ctx.restore(); for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = a; arrow(720 + Math.sin(t * 8) * 10 - 120, 560 + i * 180, 120, RED, -1); ctx.restore(); } }
        pill('CABIN', 240, 330, 52, ORG, '#fff', pop(lt, 0.1)); pill('SKY', 880, 330, 52, BLUE, '#fff', pop(lt, 0.2));
        pill('PRESSURE!', 540, 235, 80, RED, '#fff', pop(lt, 0.05));
        if (lt > pr - 0.2) pill('OUTER LAYER TAKES IT', 540, 1235, 52, RED, '#fff', pop(lt, pr - 0.2)); } });
    cue(st, 'whoosh'); cue(st + cab, 'pop', { gain: 0.4 }); cue(st + pr, 'slam', { gain: 0.4 }); }

  // 4 fog clears
  { const st = cut(4), sp = Wd('stops', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.1, note: 'foggy window clears on "stops", check mark',
      draw(lt, d, t) { lin('#54e39a', '#14b8c4'); dots(t, '#eafff4');
        const fog = lt < sp ? 0.85 : 0.85 * (1 - eo(seg(lt, sp, sp + 0.5)));
        WIN(540, 760, 520, 760, t, { fog });
        if (lt > sp + 0.3) { const k = pop(lt, sp + 0.3, 0.3); ctx.save(); ctx.translate(800, 1060); ctx.scale(k, k); circ(0, 0, 90, GRN); ctx.beginPath(); ctx.moveTo(-42, 4); ctx.lineTo(-10, 38); ctx.lineTo(46, -32); ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); }
        pill('NO FOG!', 540, 240, 84, '#fff', '#0a8d6b', pop(lt, 0.05)); pill('MOISTURE ESCAPES', 540, 1235, 48, PUR, '#fff', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + sp + 0.3, 'sparkle', { dur: 0.5, gain: 0.4 }); }

  // 5 closing fact: plane flying
  { const st = cut(5), cl = Wd('clear', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.1, note: 'cartoon plane flying, one window sparkles',
      draw(lt, d, t) { sky(t * 2, '#4db8ff', '#e2f6ff'); dots(t, '#ffffff');
        plane(540, 820, 0.95, t); if (lt > cl) { const k = eo(seg(lt, cl, cl + 0.3)); star(540 - 230 + 80 * 2 * 0.95 - 0, 820 - 15 * 0.95, 60 * k, t * 3, '#fff6a8'); }
        pill('STRONG & CLEAR', 540, 250, 76, GRN, '#fff', pop(lt, 0.05)); pill('HIGH IN THE SKY', 540, 1215, 54, YEL, '#222', pop(lt, 0.6)); } });
    cue(st, 'whoosh'); cue(st + cl, 'sparkle', { dur: 0.5, gain: 0.4 }); }

  // 6 follow ending
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'happy plane with face, hearts, follow pills',
      draw(lt, d, t) { lin('#ffe066', '#ff9ecd'); dots(t, '#ffffff');
        for (let i = 0; i < 5; i++) { const k = ((lt * 0.7 + i / 5) % 1); ctx.save(); ctx.globalAlpha = 1 - k; heart(200 + i * 170, 1000 - k * 520, 34, RED); ctx.restore(); }
        plane(540, 860, 0.95, t, 1);
        pill('FOLLOW LEARN WHY!', 540, 260, 70, RED, '#fff', pop(lt, 0.05)); pill('NEW FACT EVERY DAY', 540, 1190, 50, PUR, '#fff', pop(lt, 0.6)); } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.5 }); cue(st + 0.7, 'pop', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}

// WHY DO WE SEE ONLY ONE SIDE OF THE MOON? bright colourful shot list.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0) => eob(seg(lt, t0, t0 + 0.26));
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff6bb5', PUR = '#8b5cf6', SKIN = '#ffd3a8', INK = '#2b2140';
  const pill = K.pill;
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const ell = (x, y, rx, ry, f, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const stroke = (pts, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  const bg = (c0, c1, t) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(540, 780); ctx.rotate(t * 0.12); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1500, -150); ctx.lineTo(1500, 150); ctx.fill(); } ctx.restore();
    ell(250, 1830, 850, 360, '#6fd67a'); ell(900, 1880, 800, 340, '#49bf68'); };
  const shade = () => { const g = ctx.createLinearGradient(0, 1340, 0, H); g.addColorStop(0, 'rgba(40,20,80,0)'); g.addColorStop(0.35, 'rgba(40,20,80,.5)'); g.addColorStop(1, 'rgba(40,20,80,.7)'); ctx.fillStyle = g; ctx.fillRect(0, 1340, W, H - 1340); };
  const add = (i, at, note, draw, zoom = 0.08) => { S.push({ id: 'S' + i, at, cam: [540, 760], zoom, note, draw }); cue(at, 'whoosh'); };
  const stars = (t, n = 22) => { for (let i = 0; i < n; i++) K.sparkle((i * 397) % 1040 + 20, (i * 211) % 1250 + 60, 0.35 + (i % 3) * 0.2, t * 0.6 + i, 0.5 + 0.5 * Math.sin(t * 3 + i)); };
  // moon whose face (near side) points at angle a (a = PI/2 means facing the viewer-down direction)
  const topMoon = (x, y, r, a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2); circ(0, 0, r, '#fff0b8');
    ctx.fillStyle = '#b9a6d9'; ctx.beginPath(); ctx.arc(0, 0, r, Math.PI, TAU); ctx.fill(); circ(-r * 0.4, -r * 0.45, r * 0.14, '#9b86c4'); circ(r * 0.35, -r * 0.5, r * 0.2, '#9b86c4');
    [-0.33, 0.33].forEach((e) => { circ(e * r, r * 0.28, r * 0.13, INK); circ(e * r - r * 0.04, r * 0.24, r * 0.045, '#fff'); });
    ctx.strokeStyle = INK; ctx.lineWidth = r * 0.08; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, r * 0.45, r * 0.24, 0.25, Math.PI - 0.25); ctx.stroke(); ctx.restore(); };
  const moon = (x, y, r, t, o = {}) => { circ(x, y, r * 1.12, 'rgba(255,255,255,.28)'); circ(x, y, r, o.far ? '#d9ccf2' : '#fff0b8');
    const cr = o.far ? '#b39fd9' : '#f1d684'; [[-.5, -.4, .17], [.35, -.55, .12], [.55, .1, .2], [-.6, .3, .11], [.1, .62, .15], [-.1, -.15, .09]].forEach(([a, b, c]) => circ(x + a * r, y + b * r, c * r, cr));
    if (o.far) { [[.2, .1, .13], [-.3, -.1, .1], [.4, .45, .1], [-.35, .55, .12]].forEach(([a, b, c]) => circ(x + a * r, y + b * r, c * r, cr)); return; }
    [-0.3, 0.3].forEach((e) => { circ(x + e * r, y - r * 0.05, r * 0.12, INK); circ(x + e * r - r * 0.04, y - r * 0.09, r * 0.04, '#fff'); });
    ctx.strokeStyle = INK; ctx.lineWidth = r * 0.065; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y + r * 0.2, r * 0.24, 0.2, Math.PI - 0.2); ctx.stroke();
    circ(x - r * 0.52, y + r * 0.2, r * 0.1, 'rgba(255,90,120,.4)'); circ(x + r * 0.52, y + r * 0.2, r * 0.1, 'rgba(255,90,120,.4)'); };
  const earth = (x, y, r, t) => { circ(x, y, r * 1.1, 'rgba(120,220,255,.4)'); circ(x, y, r, '#2f9bff'); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    for (let i = -2; i < 3; i++) { const ox = ((t * 40 + i * r * 1.3 + r * 3.9) % (r * 3.9)) - r * 1.9; ell(x + ox, y - r * 0.3, r * 0.45, r * 0.3, GRN, 0.4); ell(x + ox + r * 0.4, y + r * 0.45, r * 0.3, r * 0.34, GRN, -0.3); } ctx.restore(); };
  const orbit = () => { ctx.save(); ctx.setLineDash([24, 26]); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, 750, 340, 0, TAU); ctx.stroke(); ctx.restore(); };
  const pos = (a) => [540 + Math.cos(a) * 340, 750 + Math.sin(a) * 340];

  { const st = cut(0); add('01', st, 'big moon face over earth horizon', (lt, d, t) => { bg('#2f6bff', '#8fe3ff', t); stars(t); const k = lerp(0.8, 1, eob(seg(lt, 0, 0.5)));
      moon(540 + Math.sin(t * 2) * 20, 760, 330 * k, t); pill('ONLY ONE SIDE?!', 540, 220, 90, YEL, INK, pop(lt, 0)); pill('EVERY. SINGLE. NIGHT.', 540, 1200, 60, RED, '#fff', pop(lt, 1.3)); shade(); }, 0.14);
    cue(st + 0.1, 'boing', { gain: 0.5 }); }

  { const st = cut(1); const wd = Wd('does', 1) - st; add('02', st, 'moon seems still, then it spins', (lt, d, t) => { bg('#8b5cf6', '#ffb3e6', t); stars(t);
      const s = lt > wd - 0.15 ? (lt - wd + 0.15) * 5 : 0; topMoon(540, 760, 300, Math.PI / 2 + s);
      if (lt <= wd - 0.15) pill('NO SPINNING?', 540, 230, 86, '#fff', '#c2185b', pop(lt, 0.2)); else pill('IT DOES SPIN!', 540, 230, 90, GRN, '#06402a', pop(lt, wd - 0.15)); shade(); });
    cue(st + wd, 'zip', { gain: 0.6 }); }

  { const st = cut(2); const wt = Wd('twenty', 2) - st, ws = Wd('same', 2) - st; add('03', st, 'moon orbits earth, face always inward', (lt, d, t) => { bg('#1fa8ff', '#9ff0d8', t); stars(t, 12); orbit();
      earth(540, 750, 130, t); const a = -Math.PI / 2 + eio(seg(lt, 0, d)) * TAU; const [x, y] = pos(a); stroke([[x, y], [540 + Math.cos(a) * 160, 750 + Math.sin(a) * 160]], YEL, 12); topMoon(x, y, 105, a + Math.PI);
      pill('1 SPIN = ABOUT 27 DAYS', 540, 210, 62, ORG, '#fff', pop(lt, wt - 0.1)); pill('1 ORBIT = ABOUT 27 DAYS', 540, 1220, 58, PUR, '#fff', pop(lt, ws)); shade(); }, 0.03);
    cue(st + wt, 'pop', { gain: 0.6 }); cue(st + ws, 'pop', { gain: 0.6 }); }

  { const st = cut(3); const wg = Wd('gravity', 3) - st, wm = Wd('matched', 3) - st; add('04', st, 'earth gravity brakes spinning moon', (lt, d, t) => { bg('#ff9a3d', '#ffe566', t); stars(t, 10);
      earth(540, 1010, 190, t); const p = seg(lt, 0, wm); const a = -Math.PI / 2 + (1 - eo(p)) * -TAU * 3; // spin slows, ends facing earth
      ctx.save(); ctx.globalAlpha = lt > wg - 0.1 ? 1 : 0; for (let i = 0; i < 5; i++) { const k = (t * 0.9 + i / 5) % 1; const yy = lerp(560, 800, k); stroke([[470, yy + 30], [540, yy + 60], [610, yy + 30]], '#fff', 18); } ctx.restore();
      topMoon(540, 470, 150, a + Math.PI);
      pill('LONG, LONG AGO...', 540, 190, 70, '#fff', '#c2185b', pop(lt, 0.05)); pill("EARTH'S GRAVITY", 255 + 285, 735, 58, BLUE, '#fff', pop(lt, wg)); if (lt > wm) pill('TIDAL LOCKING!', 540, 1230, 76, RED, '#fff', pop(lt, wm)); shade(); });
    cue(st + wg, 'slide', { dur: 1.2, gain: 0.5 }); cue(st + wm, 'slam', { gain: 0.5 }); }

  { const st = cut(4); const wd = Wd('dark', 4) - st, ws = Wd('sunlight', 4) - st; add('05', st, 'far side lit by sun', (lt, d, t) => { bg('#2f7bff', '#ffd9f0', t); stars(t);
      const sx = 190, sy = 440; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.8; stroke([[sx + Math.cos(a) * 135, sy + Math.sin(a) * 135], [sx + Math.cos(a) * 190, sy + Math.sin(a) * 190]], YEL, 20); } circ(sx, sy, 115, YEL); circ(sx, sy, 80, '#ffe97a');
      moon(630, 800, 300, t, { far: true }); if (lt > ws - 0.4) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t; K.sparkle(630 + Math.cos(a) * 350, 800 + Math.sin(a) * 330, 1.2, t, 1); }
      pill('THE FAR SIDE', 540, 200, 82, PUR, '#fff', pop(lt, 0.2)); if (lt > wd - 0.1) pill('NOT ALWAYS DARK!', 540, 1200, 68, ORG, '#fff', pop(lt, wd - 0.1)); shade(); });
    cue(st + ws, 'sparkle', { dur: 0.8 }); }

  { const st = cut(5); const wp = Wd('photos', 5) - st, wn = Wd('nineteen', 5) - st; add('06', st, 'spacecraft snaps far side', (lt, d, t) => { bg('#35c98f', '#b8f3ff', t); stars(t, 12);
      ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.06); rr(-370, -330, 740, 720, 40, '#fff'); rr(-330, -290, 660, 560, 24, '#3a2a6e'); ctx.restore(); moon(535, 730, 230, t, { far: true });
      const cx = lerp(-100, 220, eo(seg(lt, 0, 1))), cy = 1060 + Math.sin(t * 4) * 14; rr(cx - 150, cy - 25, 90, 50, 8, BLUE); rr(cx + 60, cy - 25, 90, 50, 8, BLUE); rr(cx - 60, cy - 60, 120, 120, 30, '#cfd6e6'); circ(cx, cy, 34, INK); circ(cx - 10, cy - 10, 10, '#fff');
      const f = seg(lt, wp, wp + 0.35); if (f > 0 && f < 1) { ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - f)})`; ctx.fillRect(0, 0, W, H); }
      pill('FIRST PHOTOS', 540, 215, 82, RED, '#fff', pop(lt, wp)); pill('1959', 700, 1170, 130, YEL, INK, pop(lt, wn)); shade(); });
    cue(st + wp, 'tock', { gain: 0.8 }); cue(st + wn, 'pop', { gain: 0.6 }); }

  { const st = cut(6); const wnr = Wd('near', 6) - st, wf = Wd('far', 6) - st; add('07', st, 'two sides, choose, tagline', (lt, d, t) => { bg('#58c8ff', '#fff3a0', t); stars(t);
      moon(290, 650 + Math.sin(t * 3) * 16, 215, t); moon(790, 650 + Math.sin(t * 3 + 2) * 16, 215, t, { far: true });
      pill('WHERE WOULD YOU GO?', 540, 240, 68, RED, '#fff', pop(lt, 0.05)); pill('A: NEAR SIDE', 285, 960, 52, ORG, '#fff', pop(lt, wnr - 0.15)); pill('B: FAR SIDE', 790, 960, 52, PUR, '#fff', pop(lt, wf - 0.15));
      pill('Facts that blow your mind!', 540, 1180, 56, '#fff', '#c2185b', pop(lt, 1.3)); shade(); }, 0.05);
    cue(st + wnr, 'pop', { gain: 0.5 }); cue(st + wf, 'pop', { gain: 0.5 }); cue(st + 1.3, 'sparkle', { dur: 0.8 }); }

  return { shots: S, cues: CUES };
}

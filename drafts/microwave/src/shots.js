// WHY MICROWAVES HAVE HOT + COLD SPOTS (English, short-v3 loop ending): bright, 7 shots.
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
  const dots = (t, col) => { for (let i = 0; i < 14; i++) { const x = hash(i) * W, y = ((hash(i + 5) * 1400 - t * (20 + hash(i + 2) * 30)) % 1400 + 1400) % 1400; ctx.globalAlpha = 0.35; circ(x, y, 14 + hash(i + 8) * 30, col); } ctx.globalAlpha = 1; };
  const star = (x, y, r, rot, fill) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i < 10; i++) { const rad = i % 2 ? r * 0.45 : r; const a = (i / 10) * TAU - Math.PI / 2; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rad, Math.sin(a) * rad); } ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); };
  const txt = (s, x, y, size, fill, a = 1, rot = 0) => { ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = fill; ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * 0.08; ctx.strokeStyle = 'rgba(40,10,70,.35)'; ctx.lineJoin = 'round'; ctx.strokeText(s, 0, 0); ctx.fillText(s, 0, 0); ctx.restore(); };
  const glowSpot = (x, y, r, col, a = 1) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(0.55, col); g.addColorStop(1, col.slice(0, 7) + '00'); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); };

  // microwave cavity seen from above: x 90..990, y 430..1170
  const CX0 = 90, CY0 = 430, CW = 900, CH = 740;
  const cavity = () => { rr(CX0 - 26, CY0 - 26, CW + 52, CH + 52, 70, '#c9ced8'); rr(CX0 - 8, CY0 - 8, CW + 16, CH + 16, 56, '#7b8497'); rr(CX0, CY0, CW, CH, 48, '#2b2f44'); };
  const spots = (t, k = 1, hotOnly = false, coldOnly = false) => {
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const hot = (i + j) % 2 === 0; if (hot && coldOnly) continue; if (!hot && hotOnly) continue;
      const x = 165 + i * 150, y = 545 + j * 170, p = 1 + Math.sin(t * 3 + i + j) * 0.06;
      glowSpot(x, y, 96 * p * k, hot ? '#ff4d2e' : '#3fb6ff', 0.95); }
  };
  const bigScene = (lt, t, popHot, popCold) => { lin('#9fe6ff', '#cdb8ff'); dots(t, '#ffffff'); cavity(); spots(t); };

  // 0 hook: the hidden hot/cold heat map inside the microwave
  { const st = cut(0), hs = Wd('hot', 0) - st, cs = Wd('cold', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'top-down microwave, checkerboard of glowing hot (red) and cold (blue) spots',
      draw(lt, d, t) { bigScene(lt, t); pill('HOT SPOTS', 540, 250, 86, RED, '#fff', pop(lt, Math.max(0.05, hs))); pill('COLD SPOTS', 540, 1230, 70, BLUE, '#fff', pop(lt, cs)); } });
    cue(st, 'whoosh'); cue(st + hs, 'pop', { gain: 0.45 }); cue(st + cs, 'pop', { gain: 0.45 }); }

  // 1 waves bounce around the box
  { const st = cut(1), cr = Wd('crash', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: 'yellow wave pulses ricochet inside the box, star bursts where they crash',
      draw(lt, d, t) { lin('#ffe58a', '#ffb36b'); dots(t, '#fff3c4'); cavity();
        const bx = (u, v) => { const tri = (a) => 1 - Math.abs(((a % 2) + 2) % 2 - 1); return [CX0 + 40 + tri(u) * (CW - 80), CY0 + 40 + tri(v) * (CH - 80)]; };
        for (let r = 0; r < 3; r++) { for (let k = 0; k < 14; k++) { const tt = lt * 0.9 - k * 0.035, [x, y] = bx(tt * 1.3 + r * 0.7, tt * 0.9 + r * 0.35); ctx.globalAlpha = (1 - k / 14) * 0.9; circ(x, y, 26 - k * 1.3, r === 1 ? '#ff6bd6' : YEL); } ctx.globalAlpha = 1; }
        for (let i = 0; i < 4; i++) { const a = eo(seg(lt, cr + i * 0.08, cr + 0.4 + i * 0.08)); if (a > 0) star(300 + i * 160, 700 + (i % 2) * 260, 80 * a, lt * 2 + i, i % 2 ? '#fff' : RED); }
        pill('WAVES BOUNCE', 540, 250, 82, PUR, '#fff', pop(lt, 0.08)); pill('AND CRASH!', 540, 1230, 70, RED, '#fff', pop(lt, cr)); } });
    cue(st, 'whoosh'); cue(st + cr, 'slam', { gain: 0.4 }); }

  // 2 team up = hot (waves add)
  { const st = cut(2), tu = Wd('team', 2) - st, hot = Wd('hot', 2) - st, cn = Wd('cancel', 2) - st - 0.15;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.08, note: 'two waves in step add into a big red wave, food glows hot',
      draw(lt, d, t) { lin('#ffd1a1', '#ff8a6b'); dots(t, '#fff0e0');
        const ph = t * 6; ctx.lineCap = 'round';
        const wave = (amp, off, col, y, w = 14) => { ctx.beginPath(); for (let x = 60; x <= 1020; x += 8) { const yy = y + Math.sin(x / 60 - ph) * amp; ctx[x === 60 ? 'moveTo' : 'lineTo'](x, yy); } ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); };
        wave(70, 0, BLUE, 560); wave(70, 0, PINK, 780);
        const m = eo(seg(lt, tu, tu + 0.6)); ctx.globalAlpha = m; wave(150, 0, RED, 1050, 22); ctx.globalAlpha = 1;
        glowSpot(540, 1050, 150 * m + 1, '#ff4d2e', m);
        txt('+', 960, 670, 120, '#fff', 1);
        pill('TEAM UP', 540, 250, 90, RED, '#fff', pop(lt, 0.08)); pill('= HOT!', 540, 1230, 76, ORG, '#fff', pop(lt, hot)); } });
    cue(st, 'whoosh'); cue(st + tu, 'pop', { gain: 0.45 }); S.__cn = cn; }
  // 2b cancel = cool
  { const st = cut(2) + Wd('cancel', 2) - cut(2) - 0.15;
    add({ id: 'S03b', at: st, cam: [540, 800], zoom: 0.08, note: 'two waves out of step cancel into a flat blue line, ice crystals',
      draw(lt, d, t) { lin('#b9f0ff', '#7fb8ff'); dots(t, '#ffffff');
        const ph = t * 6;
        const wave = (amp, shift, col, y, w = 14) => { ctx.beginPath(); for (let x = 60; x <= 1020; x += 8) { const yy = y + Math.sin(x / 60 - ph + shift) * amp; ctx[x === 60 ? 'moveTo' : 'lineTo'](x, yy); } ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); };
        wave(70, 0, BLUE, 560); wave(70, Math.PI, PINK, 780);
        const m = eo(seg(lt, 0.5, 1.1)); ctx.globalAlpha = m; ctx.beginPath(); ctx.moveTo(60, 1050); ctx.lineTo(1020, 1050); ctx.strokeStyle = '#2f7bff'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.stroke(); ctx.globalAlpha = 1;
        for (let i = 0; i < 5; i++) star(160 + i * 190, 1050 + bob(t + i, 14, 2), 30 * m, t + i, '#ffffff');
        pill('CANCEL OUT', 540, 250, 86, BLUE, '#fff', pop(lt, 0.08)); pill('= COOL', 540, 1230, 76, TEAL, '#fff', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'pop', { gain: 0.4 }); }

  // 3 six centimeters apart
  { const st = cut(3), sx = Wd('six', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'two spots with a ruler and a double arrow: 6 CM',
      draw(lt, d, t) { lin('#c2f5d3', '#73d6b6'); dots(t, '#effff6');
        glowSpot(250, 800, 150, '#ff4d2e'); glowSpot(830, 800, 150, '#ff4d2e'); glowSpot(540, 800, 110, '#3fb6ff', 0.9);
        const a = eo(seg(lt, sx - 0.1, sx + 0.4));
        rr(110, 1000, 860, 90, 18, '#ffe9a6'); for (let i = 0; i <= 12; i++) { ctx.fillStyle = '#7a5a12'; ctx.fillRect(140 + i * 66.7, 1000, 6, i % 2 ? 36 : 58); }
        ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#fff'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(280, 930); ctx.lineTo(800, 930); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(250, 930); ctx.lineTo(310, 895); ctx.lineTo(310, 965); ctx.fill(); ctx.beginPath(); ctx.moveTo(830, 930); ctx.lineTo(770, 895); ctx.lineTo(770, 965); ctx.fill(); ctx.restore();
        txt('6 CM', 540, 600 + bob(t, 8, 3), 230 * a + 1, '#fff', a);
        pill('ONLY ABOUT', 540, 250, 80, PUR, '#fff', pop(lt, 0.08)); pill('APART!', 540, 1230, 72, GRN, '#fff', pop(lt, sx + 0.3)); } });
    cue(st, 'whoosh'); cue(st + sx, 'pop', { gain: 0.5 }); }

  // 4 plate spins carry food through spots
  { const st = cut(4), sp = Wd('spins', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'spinning plate with a pizza slice and cookie moves through the red/blue spots',
      draw(lt, d, t) { lin('#ffe58a', '#ffa8d6'); dots(t, '#fff3c4'); cavity(); spots(t, 0.9);
        const ang = Math.max(0, lt - sp + 0.2) * 2.4; ctx.save(); ctx.translate(540, 800); ctx.rotate(ang);
        ctx.globalAlpha = 0.93; circ(0, 0, 330, '#f2f6ff'); ctx.lineWidth = 12; ctx.strokeStyle = '#cfd6e6'; ctx.beginPath(); ctx.arc(0, 0, 330, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1;
        circ(150, -90, 120, '#ffc15a'); circ(150, -90, 90, '#ff9a3c'); for (let i = 0; i < 5; i++) circ(150 + Math.cos(i * 1.3) * 55, -90 + Math.sin(i * 1.3) * 55, 16, '#c7352b');
        circ(-170, 100, 85, '#d9a066'); for (let i = 0; i < 5; i++) circ(-170 + Math.cos(i * 2.1) * 40, 100 + Math.sin(i * 2.1) * 40, 12, '#5a3418');
        ctx.restore();
        ctx.save(); ctx.translate(540, 800); ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 395, -2.2, -0.5); ctx.stroke(); const ea = -0.5; ctx.fillStyle = '#fff'; ctx.translate(Math.cos(ea) * 395, Math.sin(ea) * 395); ctx.rotate(ea + Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(-34, 24); ctx.lineTo(34, 24); ctx.fill(); ctx.restore();
        pill('THE PLATE SPINS', 540, 250, 76, ORG, '#fff', pop(lt, Math.max(0.08, sp - 0.2))); pill('FOOD MOVES THROUGH', 540, 1230, 52, PUR, '#fff', pop(lt, 1.2)); } });
    cue(st, 'whoosh'); cue(st + sp, 'zip', { gain: 0.4 }); }

  // 5 loop ending: same composition as the opening, then follow pills
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'same top-down hot/cold spot box as the opening; follow pills at the end',
      draw(lt, d, t) { bigScene(lt, t); const f = lt > d - 2.2;
        pill('HOT SPOTS', 540, 250, 86, RED, '#fff', f ? 0 : pop(lt, 0.05)); pill('COLD SPOTS', 540, 1230, 70, BLUE, '#fff', f ? 0 : pop(lt, 0.4));
        pill('FOLLOW LEARN WHY!', 540, 250, 72, RED, '#fff', f ? pop(lt, d - 2.2) : 0); pill('NEW FACT EVERY DAY', 540, 1230, 52, PUR, '#fff', f ? pop(lt, d - 1.8) : 0); } });
    cue(st, 'whoosh'); cue(Math.max(st, T.dur - 2.2), 'pop', { gain: 0.5 }); cue(Math.max(st, T.dur - 1.8), 'pop', { gain: 0.4 }); }

  delete S.__cn;
  return { shots: S, cues: CUES };
}

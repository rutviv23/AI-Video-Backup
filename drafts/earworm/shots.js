// WHY DOES A SONG GET STUCK IN YOUR HEAD? bright colourful shot list
import { ctx, W, H, TAU, clamp, lerp, seg, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.26) => eob(seg(lt, t0, t0 + dur));
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', TEAL = '#10bfae', BLUE = '#2f7bff', GRN = '#43d17a', PINK = '#ff5fb8', PUR = '#7a4dff', INK = '#2b1b3d', SKIN = '#ffc99a', HAIR = '#4a2a1a';
  const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const ell = (x, y, rx, ry, f, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const line = (pts, col, w = 12) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore(); };
  const lin = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200); };
  const rays = (x, y, col, t) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.14); ctx.fillStyle = col; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1900, -210); ctx.lineTo(1900, 210); ctx.fill(); } ctx.restore(); };
  const shade = () => { const g = ctx.createLinearGradient(0, 1330, 0, H); g.addColorStop(0, 'rgba(45,15,70,0)'); g.addColorStop(0.3, 'rgba(45,15,70,0.55)'); g.addColorStop(1, 'rgba(45,15,70,0.75)'); ctx.fillStyle = g; ctx.fillRect(-100, 1330, W + 200, H - 1230); };

  const note = (x, y, s, col, rot = 0, dbl = false) => { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const one = (ox) => { ell(ox, 40, 36, 27, col, -0.4); line([[ox + 30, 34], [ox + 30, -80]], col, 14); };
    one(0); if (dbl) { one(100); line([[30, -80], [130, -80]], col, 28); } else line([[30, -80], [68, -44], [62, -8]], col, 16); ctx.restore(); };

  // face: origin = head centre, r 260
  const face = (x, y, s, o = {}) => { const { look = [0, 0], mouth = 'o', chew = 0, happy = 0, hair = HAIR, skin = SKIN } = o;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    circ(-258, 20, 55, skin); circ(258, 20, 55, skin); circ(0, 0, 262, skin);
    ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(0, 0, 268, Math.PI * 1.07, Math.PI * 1.93); ctx.quadraticCurveTo(40, -150, -250, -64); ctx.fill();
    [-1, 1].forEach((g) => { const ex = g * 98, ey = -30;
      if (happy) line([[ex - 46, ey + 14], [ex, ey - 26], [ex + 46, ey + 14]], INK, 18);
      else { circ(ex, ey, 56, '#fff'); circ(ex + look[0], ey + look[1], 30, INK); circ(ex + look[0] + 10, ey + look[1] - 11, 10, '#fff'); }
      line([[ex - 52, -122], [ex + 52, -130]], hair, 17); ell(g * 175, 70, 46, 28, 'rgba(255,90,110,.45)'); });
    ell(0, 40, 22, 17, '#eaa578');
    if (mouth === 'o') { ell(0, 140, 48, 56, '#7a1f3d'); ell(0, 168, 32, 22, '#ff6b81'); }
    else if (mouth === 'chew') { const o2 = 0.5 + 0.5 * Math.sin(chew * 11), sx = Math.sin(chew * 5.5) * 22; ell(sx, 135, 74, 10 + 30 * o2, '#7a1f3d'); line([[sx - 80, 132], [sx, 122 - 8 * o2], [sx + 80, 132]], INK, 13); }
    else { ctx.strokeStyle = INK; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 100, 66, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke(); }
    ctx.restore(); };

  // vinyl record spinning
  const record = (x, y, r, a, lab = RED) => { ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.62); ctx.rotate(a); circ(0, 0, r, INK);
    ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 5; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.arc(0, 0, r * (0.45 + i * 0.11), 0.2, 2.2); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r * (0.45 + i * 0.11), 3.4, 5.2); ctx.stroke(); }
    circ(0, 0, r * 0.38, lab); rr(-r * 0.25, -10, r * 0.2, 20, 8, '#fff'); circ(0, 0, 12, '#fff'); ctx.restore(); };
  // head with an open top and a record inside: the signature opening picture
  const recordHead = (x, y, s, t, o = {}) => { face(x, y, s, { look: [Math.sin(t * 3) * 14, -18], mouth: o.mouth || 'o' });
    record(x, y - 285 * s, 215 * s, t * 4.5); };
  const speakerOff = (x, y, s, sc) => { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * sc, s * sc); circ(0, 0, 130, '#fff');
    ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(-70, -28); ctx.lineTo(-30, -28); ctx.lineTo(25, -72); ctx.lineTo(25, 72); ctx.lineTo(-30, 28); ctx.lineTo(-70, 28); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(35, 0, 40, -0.8, 0.8); ctx.stroke();
    line([[-88, -88], [88, 88]], RED, 30); ctx.restore(); };
  const flying = (cx, cy, t, n = 8, R = 400, grow = 1) => { const cols = ['#fff', PINK, BLUE, PUR, GRN, RED];
    for (let i = 0; i < n; i++) { const k = (((t * 0.42 + i / n) % 1) + 1) % 1, a = -Math.PI / 2 + (i % 2 ? 1 : -1) * (0.35 + k * 1.7); note(cx + Math.cos(a) * R * (0.35 + k), cy + Math.sin(a) * R * (0.35 + k) * 0.8, (0.55 + k * 0.5) * grow, cols[i % 6], Math.sin(t * 5 + i) * 0.3, i % 3 === 0); } };
  // opening composition, shared by the hook and the loop ending
  const opening = (t) => { lin('#ffd23f', '#ff8a1f'); rays(540, 560, '#ffe27a', t); flying(540, 500, t + 0.3, 9, 430); recordHead(540, 880 + Math.sin(t * 6.4) * 14, 1.05, t); };

  // 0 hook
  { const st = cut(0), ws = Wd('speaker', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.06, note: 'head with a spinning record inside, notes flying from frame one',
      draw(lt, d, t) { opening(t);
        K.pill('SONG IN YOUR HEAD', 540, 170, 62, PUR, '#fff', pop(lt, 0));
        speakerOff(870, 1100, 0.95, pop(lt, ws - 0.15)); K.pill('NO SPEAKER!', 350, 1210, 68, RED, '#fff', pop(lt, ws - 0.05)); shade(); } });
    cue(st, 'sparkle', { dur: 0.8 }); cue(st + ws, 'slam', { gain: 0.45 }); }

  // 1 earworm
  { const st = cut(1), we = Wd('earworm', 1) - st, wm = Wd('most', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.05, note: 'happy green worm with headphones; then a week of days all with notes',
      draw(lt, d, t) { lin('#10bfae', '#c6fff2');
        const x = lerp(-150, 520, eio(seg(lt, 0, 1.0))), base = 620;
        for (let i = 9; i >= 0; i--) { const px = x - i * 62, py = base + Math.sin(t * 7 - i * 0.8) * 42; circ(px, py, 72 - i * 3, i % 2 ? '#8ee04e' : '#6fca3a'); }
        const hx = x + 40, hy = base + Math.sin(t * 7) * 42 - 40; circ(hx, hy, 130, '#8ee04e');
        [-1, 1].forEach((g) => { circ(hx + g * 46, hy - 20, 34, '#fff'); circ(hx + g * 46 + 8, hy - 16, 18, INK); });
        ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(hx, hy + 30, 46, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
        ctx.strokeStyle = PINK; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(hx, hy - 10, 150, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); rr(hx - 175, hy - 40, 55, 110, 26, PINK); rr(hx + 120, hy - 40, 55, 110, 26, PINK);
        note(850, 380 + Math.sin(t * 5) * 20, 1.0, PUR, 0.15, true); note(180, 420 + Math.cos(t * 4) * 20, 0.8, '#fff', -0.15);
        K.pill('AN "EARWORM"', 540, 200, 80, PUR, '#fff', pop(lt, we - 0.1));
        ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((dn, i) => { const k = pop(lt, wm + i * 0.13); if (k <= 0) return; const cx = 130 + i * 137; ctx.save(); ctx.translate(cx, 1010); ctx.scale(k, k); rr(-58, -90, 116, 180, 26, '#fff'); ctx.fillStyle = INK; ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(dn, 0, -40); note(-8, 30, 0.5, [PINK, BLUE, PUR, ORG][i % 4], Math.sin(t * 6 + i) * 0.2); ctx.restore(); });
        K.pill('MOST PEOPLE: WEEKLY', 540, 1210, 58, YEL, INK, pop(lt, wm)); shade(); } });
    cue(st, 'whoosh'); cue(st + we, 'pop', { gain: 0.6 }); cue(st + wm, 'sparkle', { dur: 1 }); }

  // 2 features
  { const st = cut(2), wf = Math.max(0, Wd('faster', 2) - st), ws = Wd('simple', 2) - st, wj = Wd('jumps', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.04, note: 'speed dial, then a ball bouncing along a simple melody with one big jump',
      draw(lt, d, t) { lin('#7a4dff', '#b794ff');
        // speed dial
        ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 46; [[Math.PI, Math.PI * 1.33, GRN], [Math.PI * 1.33, Math.PI * 1.67, YEL], [Math.PI * 1.67, Math.PI * 2, RED]].forEach(([a, b, c]) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(540, 520, 230, a, b); ctx.stroke(); }); ctx.restore();
        const a = lerp(Math.PI * 1.05, Math.PI * 1.82, eob(seg(lt, wf, wf + 0.7))) + Math.sin(t * 25) * 0.015; line([[540, 520], [540 + Math.cos(a) * 200, 520 + Math.sin(a) * 200]], '#fff', 22); circ(540, 520, 34, '#fff');
        K.pill('FASTER', 540, 190, 80, RED, '#fff', pop(lt, wf));
        // melody
        rr(70, 700, 940, 390, 46, '#fff'); for (let i = 0; i < 5; i++) line([[110, 770 + i * 62], [970, 770 + i * 62]], '#d9ccff', 8);
        const ys = [1010, 950, 890, 950, 1010, 760, 950, 1010];
        ys.forEach((y, i) => note(150 + i * 112, y - 20, 0.6, i === 5 ? RED : INK));
        const u = clamp((lt - 0.3) / Math.max(0.5, d - 0.6)) * 7, i = Math.min(6, Math.floor(u)), f = u - i, bx = 150 + (i + f) * 112, by = lerp(ys[i], ys[i + 1], f) - 20 - Math.sin(Math.PI * f) * 90;
        circ(bx, by - 20, 32, ORG); circ(bx - 9, by - 30, 9, '#fff');
        K.pill('SIMPLE TUNE', 310, 1190, 54, YEL, INK, pop(lt, ws)); K.pill('ODD JUMPS', 790, 1190, 54, PINK, '#fff', pop(lt, wj - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wf, 'zip', { gain: 0.5 }); cue(st + ws, 'pop', { gain: 0.5 }); cue(st + wj, 'boing', { gain: 0.4 }); }

  // 3 replay
  { const st = cut(3), wr = Wd('replay', 3) - st, wa = Wd('again', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 740], zoom: 0.06, note: 'brain in a spinning replay arrow, the same three notes going round and round',
      draw(lt, d, t) { lin('#ff5fb8', '#ffb1d8'); rays(540, 700, '#ff7cc5', -t);
        ctx.save(); ctx.translate(540, 700); ctx.rotate(t * 3.2); ctx.strokeStyle = '#fff'; ctx.lineWidth = 55; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 390, 0.35, TAU - 0.35); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.save(); ctx.rotate(TAU - 0.35); ctx.translate(390, 0); ctx.beginPath(); ctx.moveTo(-80, -10); ctx.lineTo(80, -10); ctx.lineTo(0, 110); ctx.fill(); ctx.restore(); ctx.restore();
        const p = 1 + 0.05 * Math.sin(t * 9); ctx.save(); ctx.translate(540, 700); ctx.scale(p, p);
        [[-120, -40, 120], [0, -90, 135], [125, -35, 115], [-90, 70, 110], [70, 80, 120]].forEach(([x, y, r]) => circ(x, y, r, '#ffd0dc'));
        line([[-180, -50], [-110, -100], [-60, -40], [0, -130], [40, -40], [120, -90], [180, -20]], '#f27d9b', 14); line([[-150, 70], [-70, 40], [-20, 110], [50, 50], [130, 100]], '#f27d9b', 14); line([[0, -200], [0, 180]], '#f27d9b', 12);
        [-1, 1].forEach((g) => { circ(g * 60, 5, 34, '#fff'); circ(g * 60 + Math.cos(t * 3.2) * 12, 5 + Math.sin(t * 3.2) * 12, 18, INK); }); ell(0, 75, 28, 20, '#7a1f3d'); ctx.restore();
        for (let i = 0; i < 3; i++) { const a = t * 3.2 + i * 0.5 + 1; note(540 + Math.cos(a) * 390, 700 + Math.sin(a) * 390, 0.9, [PUR, BLUE, INK][i]); }
        K.pill('YOUR MEMORY', 540, 180, 64, PUR, '#fff', pop(lt, 0.05)); K.pill('REPLAY', 280, 1200, 66, YEL, INK, pop(lt, wr)); K.pill('AGAIN!', 800, 1200, 66, RED, '#fff', pop(lt, wa)); shade(); } });
    cue(st, 'whoosh'); cue(st + wr, 'zip', { gain: 0.5 }); cue(st + wa, 'pop', { gain: 0.6 }); }

  // 4 what may help
  { const st = cut(4), wg = Wd('gum', 4) - st, ww = Wd('whole', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.05, note: 'face chewing with a pink bubble; a song bar fills to the end and the notes fade',
      draw(lt, d, t) { lin('#2f7bff', '#9fe0ff'); const fade = 1 - 0.8 * seg(lt, ww + 0.2, d);
        ctx.save(); ctx.globalAlpha = fade; flying(540, 520, t, 6, 400, 0.85 * (1 - 0.4 * seg(lt, ww, d))); ctx.restore();
        face(540, 640, 1.0, { mouth: 'chew', chew: t, happy: lt > ww ? 1 : 0 });
        const b = 30 + 70 * (0.5 + 0.5 * Math.sin(t * 4 - 1)); circ(540 + 95, 800, b, 'rgba(255,95,184,.92)'); circ(540 + 95 - b * 0.3, 800 - b * 0.35, b * 0.2, '#ffd1ea');
        K.pill('GUM MAY HELP', 540, 190, 70, PINK, '#fff', pop(lt, wg - 0.1));
        if (lt > ww - 0.2) { const k = pop(lt, ww - 0.2); ctx.save(); ctx.translate(540, 1050); ctx.scale(k, k); rr(-420, -55, 840, 110, 55, '#fff'); rr(-390, -18, 780, 36, 18, '#dbe4ff'); const p = seg(lt, ww - 0.1, d - 0.15); rr(-390, -18, Math.max(36, 780 * p), 36, 18, GRN); circ(-390 + 780 * p, 0, 40, GRN); ctx.restore(); }
        K.pill('OR PLAY THE WHOLE SONG', 540, 1200, 52, YEL, INK, pop(lt, ww)); shade(); } });
    cue(st, 'whoosh'); cue(st + wg, 'plop', { gain: 0.6 }); cue(st + ww, 'pop', { gain: 0.5 }); }

  // 5 silence, then the record comes back: leads into the opening
  { const st = cut(5), ws = Wd('silence', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0, note: 'quiet face; one note sneaks in and the opening picture floods back',
      draw(lt, d, t) { const back = eio(seg(lt, ws + 0.15, d - 0.05));
        lin('#35d0c0', '#c9f7ef');
        face(540, 880, 1.05, { look: [Math.sin(t * 4) * 34, -10], mouth: 'smile' });
        K.pill('TOTAL SILENCE...', 540, 220, 68, '#fff', INK, pop(lt, 0.1));
        note(lerp(1120, 760, eio(seg(lt, 0.5, ws + 0.4))), 520 + Math.sin(t * 7) * 30, 1.3 * pop(lt, 0.5, 0.4), PUR, Math.sin(t * 5) * 0.25);
        // circular wipe back to the first picture
        if (back > 0) { ctx.save(); ctx.beginPath(); ctx.arc(760, 520, back * 1900, 0, TAU); ctx.clip(); opening(t - T.dur); K.pill('SONG IN YOUR HEAD', 540, 170, 62, PUR, '#fff', 1); ctx.restore(); }
        shade(); } });
    cue(st, 'whoosh'); cue(st + 0.6, 'pop', { gain: 0.4 }); cue(st + ws + 0.15, 'sparkle', { dur: 0.6 }); }

  return { shots: S, cues: CUES };
}

// WHY HENNA STAINS SKIN (English, short-v3 loop ending): bright, 7 shots.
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
  const heart = (x, y, r, fill) => { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, r * 0.9); ctx.bezierCurveTo(-r * 1.6, -r * 0.2, -r * 0.7, -r * 1.3, 0, -r * 0.4); ctx.bezierCurveTo(r * 0.7, -r * 1.3, r * 1.6, -r * 0.2, 0, r * 0.9); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); };
  const stroke = (col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; };


  const SKIN = '#f0a878', SKIN2 = '#c9804f';
  // hand, palm side. origin = palm centre. ink = henna colour, p = how much pattern is drawn 0..1, gloss for paste
  const hand = (x, y, s, ink, p = 1, rot = 0, paste = false) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    rr(-210, -170, 420, 440, 120, SKIN);
    for (const [fx, fy, fw, fh, fr] of [[-205, -450, 90, 330, 0], [-100, -520, 95, 380, 0], [5, -540, 95, 400, 0], [110, -480, 90, 350, 0]]) rr(fx, fy, fw, fh, 45, SKIN);
    ctx.save(); ctx.translate(-200, 90); ctx.rotate(-0.95); rr(-230, -50, 270, 105, 52, SKIN); ctx.restore();
    ctx.globalAlpha = 0.5; stroke(SKIN2, 6); ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-40, 60, 120, -10); ctx.stroke(); ctx.globalAlpha = 1;
    const a = clamp(p * 1.4, 0, 1), b = clamp(p * 1.4 - 0.4, 0, 1);
    ctx.save(); ctx.globalAlpha = 1; ctx.fillStyle = ink; ctx.strokeStyle = ink; ctx.lineCap = 'round';
    // flower in the palm
    ctx.lineWidth = paste ? 16 : 12;
    for (let i = 0; i < 8; i++) { const ang = i / 8 * TAU; ctx.save(); ctx.translate(0, 50); ctx.rotate(ang); ctx.beginPath(); ctx.ellipse(0, -78 * a, 26 * a, 62 * a, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    circ(0, 50, 34 * a, ink); ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 50, 150 * a, 0, TAU); ctx.setLineDash([2, 26]); ctx.stroke(); ctx.setLineDash([]);
    // finger lines and dots
    ctx.lineWidth = 12;
    for (const [fx, top, h] of [[-160, -450, 330], [-52, -520, 380], [52, -540, 400], [157, -480, 350]]) { const bot = top + h - 40;
      ctx.beginPath(); ctx.moveTo(fx, bot); ctx.lineTo(fx, bot - (bot - top - 60) * b); ctx.stroke();
      for (let k = 0; k < 5; k++) { if (k / 5 < b) circ(fx, bot - 40 - k * (h - 160) / 4, 9, ink); } }
    // thumb vine
    ctx.beginPath(); ctx.moveTo(-180, 110); ctx.quadraticCurveTo(-270, 20, -330, -60 * b); ctx.stroke();
    ctx.restore(); ctx.restore(); };

  // skin cell stack (side view): n layers, lawsone dots stuck when stick > 0
  const cells = (x, y, w, layers, ch, stick, t, tint = '#ffd9b8') => { const cw = 90, cols = Math.ceil(w / cw);
    for (let r = 0; r < layers; r++) for (let c = 0; c < cols; c++) { const ox = (r % 2) * cw / 2; rr(x - w / 2 + c * cw + ox, y + r * ch, cw - 6, ch - 6, 16, tint); if (stick > 0 && (c * 7 + r * 3) % 3 !== 1) circ(x - w / 2 + c * cw + ox + 25 + (c % 2) * 25, y + r * ch + ch / 2 - 3, 9 * stick, '#c2561d'); } };

  // shared opening / closing composition: one big palm with a henna flower on a sunny peach sky
  const openScene = (lt, t, finale, d0 = 99) => { lin('#ffe066', '#ff9ec7'); dots(t, '#ffffff');
    const pp = finale ? 1 : eo(seg(lt, 0.15, 1.1)); const col = finale ? '#7a2e12' : '#3fae4d';
    for (let i = 0; i < 3; i++) { const k = ((t * 0.5 + i / 3) % 1); ctx.save(); ctx.globalAlpha = (1 - k) * 0.5; stroke('#fff', 10); ctx.beginPath(); ctx.arc(540, 900, 330 + k * 220, 0, TAU); ctx.stroke(); ctx.restore(); }
    hand(540, 990 + bob(t, 8), 1.1, col, pp, bob(t, 0.03, 2.5), !finale);
    if (!finale || lt < d0 - 2.3) pill('HENNA!', 540, 260, 104, GRN, '#fff', pop(lt, finale ? 0.0 : 0.05));
    if (!finale || lt < d0 - 2.3) pill('LEAF PASTE', 540, 1225, 62, PUR, '#fff', pop(lt, finale ? 0.4 : 0.9)); };

  // 0 hook
  { const st = cut(0), wk = Wd('weeks', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 850], zoom: 0.1, note: 'green paste pattern draws itself on a palm',
      draw(lt, d, t) { openScene(lt, t, false); if (lt > wk - 0.3) pill('STAINS 2 WEEKS', 540, 1300, 56, RED, '#fff', pop(lt, wk - 0.3)); } });
    cue(st, 'whoosh'); cue(st + 0.4, 'pop', { gain: 0.5 }); cue(st + 1.1, 'sparkle', { gain: 0.3, dur: 0.6 }); }

  // 1 bright orange
  { const st = cut(1), og = Wd('orange', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 850], zoom: 0.1, note: 'green paste flakes off, bright orange stain appears',
      draw(lt, d, t) { lin('#fff1a8', '#ffb347'); dots(t, '#ffffff');
        const k = eo(seg(lt, 0.2, og + 0.5)); hand(540, 990 + bob(t, 6), 1.1, k < 0.5 ? '#3fae4d' : '#ff8a1f', 1, 0, k < 0.5);
        if (k > 0.5) for (let i = 0; i < 10; i++) { const u = ((t * 0.6 + hash(i)) % 1); ctx.globalAlpha = 1 - u; rr(200 + hash(i + 3) * 680, 800 + u * 500, 22, 22, 6, '#3fae4d'); } ctx.globalAlpha = 1;
        pill('BRIGHT ORANGE', 540, 260, 84, ORG, '#fff', pop(lt, 0.1)); } });
    cue(st, 'whoosh'); cue(st + og, 'pop', { gain: 0.5 }); }

  // 2 darkens over three days
  { const st = cut(2), dk = Wd('darkens', 2) - st, dy = Wd('days', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 850], zoom: 0.1, note: 'stain slowly turns orange to deep brown, day counter 1-3',
      draw(lt, d, t) { lin('#b7f5c8', '#ffd36e'); dots(t, '#eafff4');
        const u = eio(seg(lt, dk, dy + 0.1)); const mix = (a, b, u) => { const p = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], u)).toString(16).padStart(2, '0')).join(''); };
        hand(540, 990 + bob(t, 6), 1.1, mix('#ff8a1f', '#6e2410', u), 1, 0, false);
        const day = 1 + Math.floor(u * 2.99); pill('DAY ' + day, 540, 1250, 64, PUR, '#fff', 1);
        pill('DEEP BROWN', 540, 260, 84, '#8a3a18', '#fff', pop(lt, 0.1)); } });
    cue(st, 'whoosh'); cue(st + dk, 'pop', { gain: 0.5 }); cue(st + dy, 'pop', { gain: 0.5 }); }

  // 3 lawsone sticks to keratin
  { const st = cut(3), lw = Wd('lawsone', 3) - st, ke = Wd('keratin', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'orange dye dots drift down and stick to skin cells',
      draw(lt, d, t) { lin('#8fe3ff', '#b69cff'); dots(t, '#ffffff');
        const sk = eo(seg(lt, ke, ke + 1.2));
        cells(540, 760, 900, 5, 86, sk, t);
        for (let i = 0; i < 14; i++) { const u = ((lt * 0.5 + hash(i)) % 1), x = 120 + hash(i + 9) * 800; if (sk < 1) { ctx.globalAlpha = 1 - sk; circ(x, 320 + u * 430, 11, '#ff8a1f'); } } ctx.globalAlpha = 1;
        pill('LAWSONE DYE', 540, 260, 82, ORG, '#fff', pop(lt, Math.min(lw, 0.3))); pill('STICKS TO KERATIN', 540, 1250, 60, PUR, '#fff', pop(lt, ke)); } });
    cue(st, 'whoosh'); cue(st + lw, 'pop', { gain: 0.5 }); cue(st + ke, 'pop', { gain: 0.5 }); }

  // 4 thick skin darkest
  { const st = cut(4), pa = Wd('palms', 4) - st, th = Wd('thickest', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'thick skin stack with dark stain vs thin skin stack with pale stain',
      draw(lt, d, t) { lin('#ffe066', '#ff9a7a'); dots(t, '#fff3b0');
        const a = pop(lt, 0.15, 0.3), b = pop(lt, pa, 0.3);
        ctx.save(); ctx.translate(290, 1010); ctx.scale(a, a); ctx.translate(-290, -1010); cells(290, 560, 440, 6, 86, 1, t, '#f5b88a'); ctx.restore();
        ctx.save(); ctx.translate(790, 1010); ctx.scale(b, b); ctx.translate(-790, -1010); cells(790, 560, 360, 2, 86, 0.5, t, '#ffe0c4'); ctx.restore();
        pill('PALMS + FEET', 290, 1130, 48, RED, '#fff', pop(lt, pa)); pill('THIN SKIN', 790, 1130, 48, BLUE, '#fff', pop(lt, pa + 0.3));
        pill('THICKEST = DARKEST', 540, 260, 70, RED, '#fff', pop(lt, Math.min(th, 0.3))); } });
    cue(st, 'whoosh'); cue(st + pa, 'pop', { gain: 0.5 }); cue(st + th, 'thud', { gain: 0.4 }); }

  // 5 fades as skin sheds
  { const st = cut(5), fa = Wd('fades', 5) - st, wk = Wd('weeks', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 850], zoom: 0.1, note: 'stain fades and skin flakes float away, 1-3 weeks pill',
      draw(lt, d, t) { lin('#ffb3e6', '#ffd36e'); dots(t, '#fff');
        const u = eio(seg(lt, fa, wk + 0.4)); ctx.globalAlpha = 1; hand(540, 990 + bob(t, 6), 1.1, 'rgba(110,36,16,' + (1 - 0.85 * u).toFixed(2) + ')', 1, 0, false);
        for (let i = 0; i < 12; i++) { const v = ((t * 0.4 + hash(i)) % 1); ctx.globalAlpha = (1 - v) * u; rr(160 + hash(i + 4) * 760, 1000 - v * 700, 26, 20, 7, '#f5b88a'); } ctx.globalAlpha = 1;
        pill('SKIN SHEDS', 540, 260, 84, PUR, '#fff', pop(lt, Math.min(fa, 0.3))); pill('1-3 WEEKS', 540, 1250, 64, GRN, '#fff', pop(lt, wk)); } });
    cue(st, 'whoosh'); cue(st + fa, 'pop', { gain: 0.5 }); cue(st + wk, 'pop', { gain: 0.5 }); }

  // 6 loop ending: same composition as the opening
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 850], zoom: 0.1, note: 'same palm as the opening, follow pills in the last 2 s',
      draw(lt, d, t) { openScene(lt, t, true, d);
        const fa = d - 2.3; for (let i = 0; i < 3; i++) { const k = ((lt * 0.7 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 1 - k; heart(240 + i * 300, 1100 - k * 400, 34, RED); ctx.restore(); }
        if (lt > fa) { pill('FOLLOW LEARN WHY!', 540, 330, 66, RED, '#fff', pop(lt, fa)); pill('NEW FACT EVERY DAY', 540, 1240, 50, PUR, '#fff', pop(lt, fa + 0.3)); } } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}

// WHY THE TAJ MAHAL CHANGES COLOR (English, short-v3 loop ending): bright, 7 shots.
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
  const pill = (t, x, y, size, bg, fg, sc) => K.pill(t, x, y, size, bg, fg, sc);
  const txt = (s, x, y, size, fill, a = 1, rot = 0) => { ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = fill; ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * 0.08; ctx.strokeStyle = 'rgba(60,20,70,.35)'; ctx.lineJoin = 'round'; ctx.strokeText(s, 0, 0); ctx.fillText(s, 0, 0); ctx.restore(); };
  const mix = (a, b, p) => { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], p))).join(',')})`; };
  // sky palettes: 0 sunrise pink, 1 noon blue, 2 sunset orange
  const SKY = [['#ffc2dc', '#ffe9c9'], ['#4db8ff', '#c9f0ff'], ['#ff8a3d', '#ffd36b']];
  const MARBLE = ['#ffd9e6', '#ffffff', '#ffc98a']; // how the same white marble looks in each light
  const pal = (p, set) => { const i = Math.min(1, Math.floor(p)), f = clamp(p - i); return [mix(rgbHex(set[i][0] ?? set[i]), rgbHex(set[i + 1][0] ?? set[i + 1]), f)]; };
  function rgbHex(s) { return s; }
  const skyAt = (p) => { const i = Math.min(1, Math.floor(p)), f = clamp(p - i), e = (k) => mix(SKY[i][k], SKY[i + 1][k], f); lin(e(0), e(1)); };
  const marbleAt = (p) => { const i = Math.min(1, Math.floor(p)), f = clamp(p - i); return mix(MARBLE[i], MARBLE[i + 1], f); };
  const sunAt = (p, t) => { const x = lerp(160, 920, p / 2), y = 620 - Math.sin(clamp(p / 2) * Math.PI) * 330; K.glow(x, y, 330, '#fff2a8', 0.8); circ(x, y, 74, '#ffd23f'); circ(x - 22, y - 8, 7, '#7a4a00'); circ(x + 22, y - 8, 7, '#7a4a00'); ctx.beginPath(); ctx.arc(x, y + 8, 24, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#b33'; ctx.lineWidth = 6; ctx.stroke(); };
  const cloud = (x, y, s) => { ctx.globalAlpha = 0.8; circ(x, y, 50 * s, '#fff'); circ(x + 55 * s, y + 10 * s, 40 * s, '#fff'); circ(x - 55 * s, y + 12 * s, 38 * s, '#fff'); ctx.globalAlpha = 1; };
  // Taj Mahal: origin = bottom centre of the platform front. col = marble colour, shade = shadow colour
  const dome = (x, y, r, col, shade, fin = true) => { ctx.beginPath(); ctx.moveTo(x - r, y); ctx.bezierCurveTo(x - r * 1.25, y - r * 1.0, x - r * 0.35, y - r * 1.25, x, y - r * 1.75); ctx.bezierCurveTo(x + r * 0.35, y - r * 1.25, x + r * 1.25, y - r * 1.0, x + r, y); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = shade; ctx.globalAlpha = 0.35; ctx.fillRect(x + r * 0.25, y - r * 2, r * 2, r * 2.1); ctx.restore(); if (fin) { ctx.fillStyle = '#e8a900'; ctx.fillRect(x - 3, y - r * 1.75 - 46, 6, 50); circ(x, y - r * 1.75 - 46, 8, '#e8a900'); } };
  const taj = (x, y, s, col, shade, reveal = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (reveal < 1) { ctx.beginPath(); ctx.rect(-700, -900 + (1 - reveal) * 900, 1400, 900); ctx.clip(); }
    rr(-470, -50, 940, 50, 8, shade); rr(-420, -90, 840, 50, 8, col);
    for (const sx of [-1, 1]) { const mx = sx * 400; rr(mx - 24, -520, 48, 440, 10, col); ctx.fillStyle = shade; ctx.globalAlpha = 0.3; ctx.fillRect(mx + (sx > 0 ? 4 : 4), -520, 20, 440); ctx.globalAlpha = 1; rr(mx - 34, -380, 68, 14, 6, shade); rr(mx - 34, -240, 68, 14, 6, shade); rr(mx - 34, -540, 68, 22, 8, col); dome(mx, -540, 30, col, shade, false); ctx.fillStyle = '#e8a900'; ctx.fillRect(mx - 2, -540 - 52 - 24, 4, 30); }
    rr(-230, -380, 460, 290, 6, col); ctx.fillStyle = shade; ctx.globalAlpha = 0.25; ctx.fillRect(100, -380, 130, 290); ctx.globalAlpha = 1;
    rr(-70, -330, 140, 240, 70, shade); ctx.globalAlpha = 0.55; rr(-52, -312, 104, 222, 52, '#6d5a8f'); ctx.globalAlpha = 1;
    for (const sx of [-1, 1]) { rr(sx * 150 - 28, -300, 56, 140, 28, shade); ctx.globalAlpha = 0.5; rr(sx * 150 - 20, -292, 40, 124, 20, '#6d5a8f'); ctx.globalAlpha = 1; dome(sx * 200, -380, 26, col, shade, false); dome(sx * -200, -380, 26, col, shade, false); }
    dome(0, -380, 130, col, shade); ctx.restore(); };
  const smoke = (t, n, col) => { for (let i = 0; i < n; i++) { const x = (hash(i) * W + t * 40) % W, y = 400 + hash(i + 3) * 700 + Math.sin(t * 1.2 + i) * 30; ctx.globalAlpha = 0.45; circ(x, y, 60 + hash(i + 7) * 70, col); } ctx.globalAlpha = 1; };
  const star = (x, y, r, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot * 0.3); ctx.fillStyle = '#fffbd0'; ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rad = k % 2 ? r * 0.28 : r; ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); } ctx.closePath(); ctx.fill(); ctx.restore(); };
  const grass = () => { rr(-40, 1100, W + 80, 600, 0, '#7bd96b'); rr(-40, 1100, W + 80, 30, 0, '#5cc35a'); rr(240, 1100, 600, 500, 0, '#9fe6e8'); };

  // opening / ending scene: Taj centred, sky cycles 0..2 (finale also loops through same state)
  const mainScene = (lt, t, p, finale) => { skyAt(p); sunAt(p, t); cloud(220 + (t * 18) % 80, 360, 1); cloud(860 - (t * 12) % 60, 480, 0.8); grass();
    taj(540, 1130, 1.0, marbleAt(p), mix(marbleAt(p), '#6d5a8f', 0.28)); };

  // 0 hook: the sky + light cycle, Taj changes colour
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'Taj centre; sky and marble tint sweep sunrise to sunset immediately',
      draw(lt, d, t) { const p = clamp(lt / 2.4) * 2; mainScene(lt, t, p, false);
        pill('COLOR CHANGE!', 540, 250, 92, PINK, '#fff', pop(lt, 0.05)); pill('ALL DAY LONG', 540, 1200, 60, YEL, '#222', pop(lt, 1.2)); } });
    cue(st, 'whoosh'); cue(st + 0.2, 'sparkle', { dur: 1.2, gain: 0.3 }); }

  // 1 sunrise / noon / sunset
  { const st = cut(1), w = [Wd('sunrise', 1), Wd('noon', 1), Wd('sunset', 1)].map((x) => x - st);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: 'sky and marble snap to pink, white, orange on each word',
      draw(lt, d, t) { const p = lt < w[1] - 0.3 ? 0 : lt < w[2] - 0.3 ? 1 : 2; const sm = lt < w[1] - 0.3 ? 0 : lt < w[1] ? eio(seg(lt, w[1] - 0.3, w[1])) : lt < w[2] - 0.3 ? 1 : 1 + eio(seg(lt, w[2] - 0.3, w[2]));
        mainScene(lt, t, sm, false);
        pill('SAME PLACE, NEW COLOR', 540, 250, 60, PINK, '#fff', pop(lt, 0.05));
        if (lt < w[1] - 0.05) pill('SUNRISE', 540, 1200, 66, '#ff6bb0', '#fff', pop(lt, w[0] - 0.4)); else if (lt < w[2] - 0.05) pill('NOON: BRIGHT WHITE', 540, 1200, 56, BLUE, '#fff', pop(lt, w[1])); else pill('SUNSET: ORANGE', 540, 1200, 62, ORG, '#fff', pop(lt, w[2])); } });
    cue(st, 'whoosh'); cue(st + w[1], 'pop', { gain: 0.4 }); cue(st + w[2], 'pop', { gain: 0.4 }); }

  // 2 same marble, only sunlight changes
  { const st = cut(2), k = Wd('sunlight', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'Taj stays white (mini swatch), light bulb sun beams change colour',
      draw(lt, d, t) { const p = (lt * 0.5) % 2; skyAt(1.0 + 0 * p); lin('#bfeaff', '#fff7d6');
        const lc = ['#ffb3d1', '#fff6a0', '#ffb36b'][Math.floor((lt * 0.9) % 3)];
        K.glow(540, 330, 520 + 40 * Math.sin(t * 3), lc, 0.8); sunAt(1, t);
        for (let i = -3; i <= 3; i++) { ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = lc; ctx.beginPath(); ctx.moveTo(540, 400); ctx.lineTo(540 + i * 220 - 90, 1100); ctx.lineTo(540 + i * 220 + 90, 1100); ctx.closePath(); ctx.fill(); ctx.restore(); }
        grass(); taj(540, 1130, 1.0, '#ffffff', '#b7a9d6');
        ctx.save(); ctx.globalAlpha = 0.28; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = lc; ctx.fillRect(0, 600, W, 560); ctx.restore();
        pill('SAME WHITE MARBLE', 540, 250, 66, TEAL, '#fff', pop(lt, 0.1)); pill('ONLY LIGHT CHANGES', 540, 1200, 60, YEL, '#222', pop(lt, k)); } });
    cue(st, 'whoosh'); cue(st + k, 'sparkle', { dur: 0.6, gain: 0.4 }); }

  // 3 built 1632 to 1647
  { const st = cut(3), a = Wd('sixteen', 3) - st, b = Wd('forty', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'Taj rises with year counter 1632 to 1647',
      draw(lt, d, t) { lin('#b9a8ff', '#ffe3f3'); cloud(250, 360, 1); cloud(820, 520, 0.9); grass();
        const g = eio(seg(lt, 0.4, 4.4)); taj(540, 1130, 1.0, '#ffffff', '#b7a9d6', g);
        const yr = Math.round(lerp(1632, 1647, g)); txt(String(yr), 540, 520, 200, '#fff', 1);
        pill('ABOUT 15 YEARS', 540, 250, 82, PUR, '#fff', pop(lt, 0.15)); pill('1632 → 1647', 540, 1200, 64, YEL, '#222', pop(lt, a)); } });
    cue(st, 'whoosh'); cue(st + 0.4, 'zip', { gain: 0.3 }); cue(st + 4.4, 'thud', { gain: 0.35 }); }

  // 4 smoke and dust turn it yellow-brown
  { const st = cut(4), s = Wd('smoke', 4) - st, y = Wd('yellow', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'smoke and dust drift in, marble turns yellow-brown',
      draw(lt, d, t) { const f = eio(seg(lt, y - 0.2, y + 0.9)); lin(mix('#8fd6ff', '#d9b98a', f), mix('#e0f4ff', '#f1dcb6', f)); cloud(250, 360, 1);
        smoke(t, 9, '#8a7a68'); grass(); taj(540, 1130, 1.0, mix('#ffffff', '#c9a56b', f), mix('#b7a9d6', '#7d6338', f));
        ctx.save(); ctx.globalAlpha = 0.6 * eo(seg(lt, s - 0.1, s + 1)); smoke(t * 1.5, 8, '#6f6254'); ctx.restore();
        pill('SMOKE + DUST', 540, 250, 82, '#8a6d4a', '#fff', pop(lt, s - 0.1)); pill('YELLOW-BROWN', 540, 1200, 62, ORG, '#fff', pop(lt, y)); } });
    cue(st, 'whoosh'); cue(st + s, 'thud', { gain: 0.3 }); }

  // 5 clay mud pack cleans it
  { const st = cut(5), c = Wd('clay', 5) - st, m = Wd('mud', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'clay layer covers the Taj, then peels away to shiny white with sparkles',
      draw(lt, d, t) { lin('#9be7ff', '#fff4d6'); cloud(230, 380, 1); grass();
        const cover = eio(seg(lt, c - 0.1, c + 0.5)), peel = eio(seg(lt, m + 0.1, m + 1.0));
        taj(540, 1130, 1.0, mix('#c9a56b', '#ffffff', peel), mix('#7d6338', '#b7a9d6', peel));
        ctx.save(); ctx.globalAlpha = cover * (1 - peel) * 0.85; ctx.fillStyle = '#6b4222'; ctx.beginPath(); ctx.roundRect(60, 640, 960, 490, 40); ctx.fill(); ctx.restore();
        if (peel > 0) for (let i = 0; i < 9; i++) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(peel - 0.7); star(150 + hash(i) * 780, 650 + hash(i + 4) * 450, 26 + hash(i + 2) * 22, t * 2 + i); ctx.restore(); }
        pill('CLAY MUD PACK', 540, 250, 82, '#b4793f', '#fff', pop(lt, c)); pill('SHINY AGAIN!', 540, 1200, 64, GRN, '#fff', pop(lt, m + 0.5)); } });
    cue(st, 'whoosh'); cue(st + c, 'pop', { gain: 0.4 }); cue(st + m + 0.5, 'sparkle', { dur: 0.8, gain: 0.45 }); }

  // 6 loop ending: same composition as the opening, then follow pills
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'same Taj and sky as the opening (sunrise state), loops; follow pills at end',
      draw(lt, d, t) { const p = Math.min(0.0 + lt * 0.0, 0); mainScene(lt, t, p, true); const f = lt > d - 2.2;
        pill('COLOR CHANGE!', 540, 250, 92, PINK, '#fff', f ? 0 : pop(lt, 0.05));
        pill('FOLLOW LEARN WHY!', 540, 250, 72, RED, '#fff', f ? pop(lt, d - 2.2) : 0); pill('NEW FACT EVERY DAY', 540, 1200, 52, PUR, '#fff', f ? pop(lt, d - 1.8) : 0); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'sparkle', { dur: 1.0, gain: 0.35 }); cue(Math.max(st, T.dur - 2.2), 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}

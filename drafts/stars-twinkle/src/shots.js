// WHY DO STARS TWINKLE (English, short-v3 loop ending): bright night-sky candy palette, 7 shots.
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
  const sky = (t) => { lin('#5b3bd6', '#b46bff'); for (let i = 0; i < 26; i++) { const x = hash(i) * W, y = hash(i + 7) * 1300, tw = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.globalAlpha = 0.5 + 0.4 * tw; circ(x, y, 4 + hash(i + 3) * 7, '#fff'); } ctx.globalAlpha = 1; };
  const star = (x, y, r, rot, fill) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i < 10; i++) { const rad = i % 2 ? r * 0.5 : r; const a = (i / 10) * TAU - Math.PI / 2; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rad, Math.sin(a) * rad); } ctx.closePath(); ctx.lineJoin = 'round'; ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = r * 0.06; ctx.strokeStyle = '#ffb300'; ctx.stroke(); ctx.restore(); };
  // cute star with a face; origin = centre
  const sface = (x, y, s, t, mood = 'smile', glow = 1) => { ctx.save(); ctx.globalAlpha = 0.35 * glow; circ(x, y, 330 * s, '#fff6b0'); ctx.globalAlpha = 1; star(x, y, 260 * s, Math.sin(t * 1.5) * 0.06, YEL);
    ctx.save(); ctx.translate(x, y + 20 * s); ctx.scale(s, s); circ(-55, -10, 20, '#2a1a12'); circ(55, -10, 20, '#2a1a12'); circ(-49, -17, 7, '#fff'); circ(61, -17, 7, '#fff'); ell(-95, 38, 24, 15, 'rgba(255,107,160,.6)'); ell(95, 38, 24, 15, 'rgba(255,107,160,.6)');
    if (mood === 'smile') { ctx.beginPath(); ctx.arc(0, 28, 36, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#a33'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke(); } else ell(0, 55, 22, 18, '#a33');
    ctx.restore(); ctx.restore(); };
  const earth = (cx, cy, r) => { circ(cx, cy, r + 70, 'rgba(120,220,255,.55)'); circ(cx, cy, r + 30, 'rgba(160,235,255,.7)'); circ(cx, cy, r, BLUE); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip(); ell(cx - 120, cy - r + 80, 160, 70, GRN, 0.3); ell(cx + 200, cy - r + 130, 120, 60, GRN, -0.2); ctx.restore(); };
  const sparkleBurst = (x, y, t, n = 6, R = 360) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + t * 0.4, k = (t * 0.8 + i / n) % 1; ctx.globalAlpha = Math.sin(k * Math.PI); star(x + Math.cos(a) * R, y + Math.sin(a) * R, 28 + hash(i) * 16, k * 3, '#fff'); } ctx.globalAlpha = 1; };
  const outroPills = (lt, d) => { const a = d - 2.0; if (lt > a) { pill('FOLLOW LEARN WHY!', 540, 1130, 56, RED, '#fff', pop(lt, a)); pill('NEW FACT EVERY DAY', 540, 1230, 44, PUR, '#fff', pop(lt, a + 0.35)); } };

  // 0 hook: big happy star, steady glow
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 820], zoom: 0.1, note: 'big smiling star in purple sky, rays sparkle',
      draw(lt, d, t) { sky(t); sparkleBurst(540, 800, t); sface(540, 800 + bob(t, 12), 1.5, t);
        pill("STARS DON'T", 540, 250, 84, RED, '#fff', pop(lt, 0.05)); pill('TWINKLE!', 540, 1180, 84, YEL, '#222', pop(lt, 0.6)); } });
    cue(st, 'whoosh'); cue(st + 0.05, 'sparkle', { dur: 1.2, gain: 0.4 }); }

  // 1 steady beam travels toward Earth
  { const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: 'star top, straight steady beam runs down to the Earth',
      draw(lt, d, t) { sky(t); sface(540, 360, 0.7, t);
        const e = eo(seg(lt, 0.2, 1.6)), y1 = lerp(480, 1180, e);
        ctx.fillStyle = 'rgba(255,240,150,.85)'; ctx.fillRect(500, 480, 80, y1 - 480);
        for (let i = 0; i < 5; i++) { const k = (lt * 0.8 + i / 5) % 1; circ(540, 480 + k * (y1 - 480), 16, '#fff'); }
        earth(540, 1900, 700);
        pill('STEADY BEAM', 540, 250, 76, TEAL, '#fff', pop(lt, 0.1)); pill('TRAVELS FOR YEARS', 540, 1230, 54, YEL, '#222', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'zip', { gain: 0.35 }); }

  // 2 hits the air
  { const st = cut(2), hit = Wd('hits', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 880], zoom: 0.1, note: 'beam hits the blue air layer, splash of sparkles',
      draw(lt, d, t) { sky(t); ctx.fillStyle = 'rgba(255,240,150,.9)'; const bottom = lerp(300, 820, eo(seg(lt, 0, Math.max(hit, 0.5)))); ctx.fillRect(500, 0, 80, bottom);
        ctx.fillStyle = 'rgba(120,220,255,.55)'; ctx.fillRect(0, 780, W, 460); earth(540, 2150, 1100);
        if (lt > hit) { const k = seg(lt, hit, hit + 0.5); for (let i = 0; i < 8; i++) { const a = Math.PI + i / 7 * Math.PI; ctx.globalAlpha = 1 - k; star(540 + Math.cos(a) * 220 * k, 820 + Math.sin(a) * 160 * k, 26, k * 4, '#fff'); } ctx.globalAlpha = 1; }
        pill('OUR AIR!', 540, 260, 92, BLUE, '#fff', pop(lt, 0.1)); pill('LAST SPLIT SECOND', 540, 1250, 52, ORG, '#fff', pop(lt, 0.8)); } });
    cue(st, 'whoosh'); cue(st + hit, 'pop', { gain: 0.5 }); }

  // 3 warm/cool pockets bend the beam
  { const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.1, note: 'zigzag beam bounces through warm red and cool blue air blobs',
      draw(lt, d, t) { sky(t); lin('#9ee8ff', '#ffd6f0', 330, 1230);
        const blobs = [[250, 520, '#ff8a6b'], [800, 640, '#6bb8ff'], [330, 800, '#6bb8ff'], [780, 930, '#ff8a6b'], [440, 1090, '#ff8a6b']];
        blobs.forEach((b, i) => { ctx.globalAlpha = 0.75; ell(b[0] + Math.sin(t * 2 + i) * 22, b[1] + Math.cos(t * 1.6 + i) * 16, 150, 95, b[2]); }); ctx.globalAlpha = 1;
        ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 26; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(540, 300);
        const pts = [[470, 520], [610, 640], [420, 800], [650, 930], [500, 1090], [540, 1230]]; const n = Math.max(1, Math.round(eo(seg(lt, 0.1, 1.6)) * pts.length));
        for (let i = 0; i < n; i++) ctx.lineTo(pts[i][0] + Math.sin(t * 9 + i) * 14, pts[i][1]); ctx.stroke();
        pill('WARM + COOL AIR', 540, 250, 66, PUR, '#fff', pop(lt, 0.1)); pill('BENDS THE LIGHT', 540, 1280, 56, RED, '#fff', pop(lt, 1.0)); } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.5 + i * 0.5, 'tock', { gain: 0.35 }); }

  // 4 star flickers
  { const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'star flickers in size and brightness',
      draw(lt, d, t) { sky(t); const f = 0.5 + 0.5 * Math.sin(t * 26) * Math.sin(t * 11.3); const s = 1.2 + 0.25 * f; ctx.globalAlpha = 0.55 + 0.45 * f; sface(540, 780, s, t, 'o'); ctx.globalAlpha = 1;
        sparkleBurst(540, 780, t * 2.5, 8, 380);
        pill('FLICKER!', 540, 250, 96, PINK, '#fff', pop(lt, 0.1)); pill('BUT IT SHINES STEADILY', 540, 1200, 48, '#fff', PUR, pop(lt, 1.1)); } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.3 + i * 0.4, 'sparkle', { dur: 0.3, gain: 0.3 }); }

  // 5 astronaut: steady stars
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 780], zoom: 0.1, note: 'astronaut helmet, visor shows calm steady stars',
      draw(lt, d, t) { lin('#0f1b5c', '#3b2bb5'); for (let i = 0; i < 30; i++) circ(hash(i) * W, hash(i + 7) * 1300, 4 + hash(i + 3) * 6, '#fff');
        const y = 800 + bob(t, 14, 1.6); ctx.save(); ctx.translate(540, y); ctx.rotate(Math.sin(t * 1.2) * 0.04);
        rr(-200, 250, 400, 330, 130, '#e9eefc'); circ(0, 0, 330, '#f4f6ff'); circ(0, 0, 330, 'rgba(0,0,0,0)'); ell(0, 10, 250, 215, '#243a9a');
        for (let i = 0; i < 6; i++) star(-150 + hash(i + 20) * 300, -110 + hash(i + 30) * 240, 20 + hash(i) * 14, 0, YEL);
        ctx.globalAlpha = 0.25; ell(-90, -80, 80, 40, '#fff', -0.5); ctx.globalAlpha = 1; rr(-60, 400, 120, 80, 20, ORG); circ(-110, 440, 14, RED); circ(110, 440, 14, GRN); ctx.restore();
        pill('IN SPACE', 540, 250, 90, TEAL, '#fff', pop(lt, 0.1)); pill('STARS STAY STEADY', 540, 1230, 54, YEL, '#222', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.9, 'pop', { gain: 0.4 }); }

  // 6 loop: same composition as the opening
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 820], zoom: 0.1, note: 'big smiling star again (matches opening), follow pills at the end',
      draw(lt, d, t) { sky(t); sparkleBurst(540, 800, t); sface(540, 800 + bob(t, 12), 1.5, t);
        pill("STARS DON'T", 540, 250, 84, RED, '#fff', 1); if (lt < d - 2.0) pill('TWINKLE!', 540, 1180, 84, YEL, '#222', 1); outroPills(lt, d); } });
    cue(st, 'whoosh'); cue(st + 0.1, 'sparkle', { dur: 1, gain: 0.3 }); cue(L(6) + (Le(6) - L(6)) + 0.1, 'pop', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}

// WHY INDIAN FOOD WASN'T ALWAYS SPICY (English, short-v2): bright, 7 shots.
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
  const shade = () => { const g = ctx.createLinearGradient(0, 1380, 0, H); g.addColorStop(0, 'rgba(40,10,70,0)'); g.addColorStop(0.35, 'rgba(40,10,70,0.5)'); g.addColorStop(1, 'rgba(40,10,70,0.75)'); ctx.fillStyle = g; ctx.fillRect(0, 1380, W, H - 1380); };
  const pill = (txt, x, y, size, bg, fg, sc) => K.pill(txt, x, y, size, bg, fg, sc);
  const bob = (t, a = 10, f = 3) => Math.sin(t * f) * a;
  const dots = (t, col) => { for (let i = 0; i < 14; i++) { const x = hash(i) * W, y = ((hash(i + 5) * 1400 - t * (20 + hash(i + 2) * 30)) % 1400 + 1400) % 1400; ctx.globalAlpha = 0.35; circ(x, y, 14 + hash(i + 8) * 30, col); } ctx.globalAlpha = 1; };
  const star = (x, y, r, rot, fill) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i < 10; i++) { const rad = i % 2 ? r * 0.45 : r; const a = (i / 10) * TAU - Math.PI / 2; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rad, Math.sin(a) * rad); } ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); };
  const heart = (x, y, r, fill) => { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, r * 0.9); ctx.bezierCurveTo(-r * 1.6, -r * 0.2, -r * 0.7, -r * 1.3, 0, -r * 0.4); ctx.bezierCurveTo(r * 0.7, -r * 1.3, r * 1.6, -r * 0.2, 0, r * 0.9); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); };

  // chili character: origin = centre of the body (stem top at y -150)
  const chili = (x, y, s, rot, t, mood = 'happy', glow = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (glow > 0) { ctx.globalAlpha = glow * 0.45; circ(30, 40, 240, '#fff3a0'); ctx.globalAlpha = 1; }
    ctx.beginPath(); ctx.moveTo(-60, -140); ctx.bezierCurveTo(-110, 20, -40, 190, 120, 280); ctx.bezierCurveTo(70, 150, 75, 20, 62, -140); ctx.closePath(); ctx.fillStyle = RED; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-34, -110); ctx.bezierCurveTo(-70, 10, -20, 150, 40, 215); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.stroke();
    ell(0, -146, 70, 28, '#27b24a'); ctx.beginPath(); ctx.moveTo(0, -160); ctx.quadraticCurveTo(10, -220, 60, -240); ctx.strokeStyle = '#1e9a3d'; ctx.lineWidth = 26; ctx.stroke();
    circ(-22, -55, 20, '#fff'); circ(28, -55, 20, '#fff'); circ(-18, -52, 11, '#222'); circ(32, -52, 11, '#222');
    ell(-48, -8, 18, 11, 'rgba(255,200,200,.7)'); ell(58, -8, 18, 11, 'rgba(255,200,200,.7)');
    if (mood === 'happy') { ctx.beginPath(); ctx.arc(5, -22, 30, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#7a0f1c'; ctx.lineWidth = 9; ctx.stroke(); }
    else if (mood === 'hot') { ell(5, 0, 18, 24, '#7a0f1c'); }
    ctx.restore(); };
  const peppercorn = (x, y, r) => { circ(x, y, r, '#2b2b33'); circ(x - r * 0.3, y - r * 0.3, r * 0.28, 'rgba(255,255,255,.35)'); };
  const wave = (y, t, col, amp = 14, ph = 0) => { ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, y); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.012 + t * 2.2 + ph) * amp); ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const flame = (x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 + 0.08 * Math.sin(t * 14 + x))); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-60, -50, -20, -110, 0, -170); ctx.bezierCurveTo(20, -110, 60, -50, 0, 0); ctx.fillStyle = ORG; ctx.fill(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-28, -20, -8, -60, 0, -90); ctx.bezierCurveTo(8, -60, 28, -20, 0, 0); ctx.fillStyle = YEL; ctx.fill(); ctx.restore(); };

  // 0 hook: a plain bowl of curry, a chili drops in and splashes
  { const st = cut(0), drop = 1.0, fiveH = Wd('five', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 820], zoom: 0.1, note: 'curry bowl, a giant chili drops in and splashes, 500 years pill',
      draw(lt, d, t) { lin('#ffe066', '#ff9a3c'); dots(t, '#fff3b0');
        for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#fff'; ctx.lineWidth = 16; ctx.lineCap = 'round'; const sx = 400 + i * 140, k = (t * 0.6 + i / 3) % 1; ctx.beginPath(); ctx.moveTo(sx, 800 - k * 200); ctx.bezierCurveTo(sx - 40, 740 - k * 200, sx + 40, 690 - k * 200, sx, 640 - k * 200); ctx.stroke(); ctx.restore(); }
        const fall = eio(seg(lt, 0.1, drop)), cy = lerp(180, 760, fall * fall), landed = lt > drop;
        if (!landed) chili(540, cy, 0.85, lerp(-0.6, 0.3, fall), t);
        ell(540, 930, 400, 80, '#9b3d12'); ctx.beginPath(); ctx.moveTo(140, 930); ctx.bezierCurveTo(160, 1230, 920, 1230, 940, 930); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
        ctx.beginPath(); ctx.moveTo(190, 1010); ctx.bezierCurveTo(260, 1180, 820, 1180, 890, 1010); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 16; ctx.stroke();
        ell(540, 930, 372, 64, '#f4a02c'); ell(540, 925, 300, 40, '#f8b84a');
        if (landed) { const k = lt - drop; if (k < 1) for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + i * 0.1), r = 40 + k * 460; ctx.globalAlpha = clamp(1 - k * 1.6); circ(540 + Math.cos(a) * r, 920 + Math.sin(a) * r * 0.9 + k * k * 500, Math.max(0, 22 - k * 10), '#f4a02c'); } ctx.globalAlpha = 1; chili(540, 880 + bob(lt, 6, 5), 0.6, 0.25, t); }
        pill('500 YEARS AGO', 540, 250, 78, RED, '#fff', pop(lt, 0.05)); pill('NO CHILI IN INDIAN FOOD', 540, 1230, 48, '#fff', RED, pop(lt, Math.max(fiveH, 0.6))); } });
    cue(st, 'whoosh'); cue(st + drop, 'plop', { gain: 0.55 }); cue(st + drop + 0.05, 'pop', { gain: 0.4 }); }

  // 1 Americas
  { const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: 'blue sky, green landmass with chili plants sprouting, AMERICAS pill, India crossed out',
      draw(lt, d, t) { lin('#7fd8ff', '#c9f1ff'); dots(t, '#fff'); circ(900, 330, 110, YEL);
        for (let i = 0; i < 12; i++) { ctx.save(); ctx.globalAlpha = 0.9; ell(100 + hash(i) * 880 + Math.sin(t * 0.5 + i) * 20, 420 + hash(i + 4) * 160, 120, 40, '#fff'); ctx.restore(); }
        ctx.beginPath(); ctx.moveTo(0, 1000); ctx.bezierCurveTo(200, 820, 500, 880, 700, 960); ctx.bezierCurveTo(850, 1030, 950, 1100, 1080, 1100); ctx.lineTo(1080, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fillStyle = '#35d07f'; ctx.fill();
        for (let i = 0; i < 4; i++) { const g = eob(seg(lt, 0.5 + i * 0.25, 0.9 + i * 0.25)); const px = 170 + i * 230, py = 1050 + i * 30; ctx.save(); ctx.translate(px, py); ctx.scale(g, g); ctx.strokeStyle = '#1e9a3d'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke(); ell(-40, -110, 44, 20, '#27b24a', -0.5); ell(40, -90, 44, 20, '#27b24a', 0.5); ctx.restore(); chili(px, py - 30, 0.22 * g, Math.sin(t * 2 + i) * 0.1 + 3.14, t); }
        pill('FROM THE AMERICAS', 540, 250, 66, GRN, '#fff', pop(lt, 0.05));
        const x = eob(seg(lt, 1.2, 1.5)); pill('NOT INDIA', 540, 1230, 62, RED, '#fff', pop(lt, 1.2)); ctx.save(); ctx.globalAlpha = x; ctx.strokeStyle = RED; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(820, 560); ctx.lineTo(1000, 720); ctx.moveTo(1000, 560); ctx.lineTo(820, 720); ctx.stroke(); ctx.restore(); } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.55 + i * 0.25, 'pop', { gain: 0.3 }); cue(st + 1.3, 'slam', { gain: 0.4 }); }

  // 2 ship
  { const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 860], zoom: 0.12, note: 'ship with chili crates sailing over waves, pill PORTUGUESE TRADERS',
      draw(lt, d, t) { lin('#9be7ff', '#fff2b8'); dots(t, '#fff'); circ(160, 420, 100, YEL);
        wave(1040, t, '#3aa8ff', 18, 0);
        const sx = lerp(-80, 120, eio(seg(lt, 0, 3))), sy = 930 + Math.sin(t * 2.2) * 18, rot = Math.sin(t * 2.2) * 0.05;
        ctx.save(); ctx.translate(sx + 320, sy); ctx.rotate(rot);
        ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(700, 0); ctx.lineTo(600, 140); ctx.lineTo(40, 140); ctx.closePath(); ctx.fillStyle = '#9a4f1f'; ctx.fill(); rr(-60, -14, 760, 24, 8, '#6e3512');
        rr(300, -520, 22, 520, 8, '#6e3512'); ctx.beginPath(); ctx.moveTo(328, -500); ctx.bezierCurveTo(560, -440, 560, -140, 328, -100); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
        ctx.beginPath(); ctx.moveTo(306, -500); ctx.bezierCurveTo(130, -440, 130, -160, 306, -110); ctx.closePath(); ctx.fillStyle = '#ffe9ef'; ctx.fill();
        rr(406, -330, 24, 110, 4, RED); rr(366, -300, 104, 24, 4, RED);
        ctx.beginPath(); ctx.moveTo(322, -520); ctx.lineTo(470, -480); ctx.lineTo(322, -450); ctx.closePath(); ctx.fillStyle = RED; ctx.fill();
        for (let i = 0; i < 3; i++) { rr(60 + i * 90, -80, 80, 70, 8, '#d9a066'); chili(100 + i * 90, -62, 0.14, 1.2, t); }
        chili(630, -50, 0.22, 0.1, t); ctx.restore();
        wave(1090, t, '#1f8ff0', 16, 2); wave(1150, t, '#0b6fd0', 14, 4);
        pill('PORTUGUESE TRADERS', 540, 250, 64, BLUE, '#fff', pop(lt, 0.05)); pill('SAILED THEM TO INDIA', 540, 1230, 50, YEL, '#222', pop(lt, 1.0)); } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 1.2, gain: 0.3 }); cue(st + 1.0, 'pop', { gain: 0.4 }); }

  // 3 black pepper
  { const st = cut(3), bp = Wd('black', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 820], zoom: 0.1, note: 'bowl of black peppercorns with flame, heat lines, pill BLACK PEPPER',
      draw(lt, d, t) { lin('#c9b6ff', '#ffd0ef'); dots(t, '#fff');
        ctx.beginPath(); ctx.moveTo(180, 880); ctx.bezierCurveTo(200, 1170, 880, 1170, 900, 880); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ell(540, 880, 360, 60, '#e9defc');
        for (let i = 0; i < 26; i++) { const k = eob(seg(lt, 0.15 + i * 0.03, 0.45 + i * 0.03)); peppercorn(540 + (hash(i) - 0.5) * 560, 840 - hash(i + 9) * 90 * k + (1 - k) * -300, 34 * k); }
        const on = eo(seg(lt, bp + 0.1, bp + 0.5)); ctx.save(); ctx.globalAlpha = on; for (let i = 0; i < 5; i++) flame(260 + i * 140, 760 - hash(i) * 60, 1.1 + hash(i + 2) * 0.5, t); ctx.restore();
        pill('BLACK PEPPER', 540, 250, 84, '#2b2b33', '#fff', pop(lt, 0.05)); pill('THE OLD WAY TO ADD HEAT', 540, 1230, 48, YEL, '#222', pop(lt, 1.2)); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'pop', { gain: 0.35 }); cue(st + bp + 0.1, 'sizzle', { dur: 0.8, gain: 0.3 }); }

  // 4 spread
  { const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'mint green; chilies pop in everywhere, a big hot-faced chili wobbles in the middle',
      draw(lt, d, t) { lin('#7ff0b0', '#28b8a0'); dots(t, '#eafff4');
        for (let i = 0; i < 14; i++) { const g = eob(seg(lt, 0.2 + i * 0.12, 0.5 + i * 0.12)); const a = i / 14 * TAU, r = 380 + (i % 3) * 90; chili(540 + Math.cos(a + 0.3) * r * 1.1, 760 + Math.sin(a + 0.3) * r * 0.9 + Math.sin(t * 2 + i) * 8, 0.2 * g, a + t * 0.2, t); }
        chili(540, 780 + bob(t, 10, 4), 0.95, Math.sin(t * 5) * 0.08, t, 'hot', 1);
        pill('EVERYONE LOVED IT', 540, 250, 72, ORG, '#fff', pop(lt, 0.05)); pill('IT SPREAD EVERYWHERE', 540, 1230, 52, '#fff', '#0a8d6b', pop(lt, 1.0)); } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.3 + i * 0.3, 'pop', { gain: 0.25 }); }

  // 5 India #1
  { const st = cut(5), big = Wd('biggest', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'trophy podium #1, India chili on top with crown, sparkles; pill #1 CHILI EXPORTER',
      draw(lt, d, t) { lin('#ffe066', '#ffb14a'); dots(t, '#fff3b0');
        for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * 0.6; ctx.save(); star(540 + Math.cos(a) * 470, 760 + Math.sin(a) * 420, 20 + 8 * Math.sin(t * 5 + i), a, '#fff8c0'); ctx.restore(); }
        rr(300, 1010, 480, 220, 24, '#ff3b57'); ctx.fillStyle = '#fff'; ctx.font = '900 190px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('1', 540, 1130);
        const dr = eob(seg(lt, 0.2, 0.7)); chili(540, 760 - (1 - dr) * 500 + bob(t, 10, 4), 0.9, Math.sin(t * 3) * 0.06, t);
        ctx.save(); ctx.translate(540, 460 - (1 - dr) * 500 + bob(t, 10, 4)); ctx.beginPath(); ctx.moveTo(-90, 40); ctx.lineTo(-100, -50); ctx.lineTo(-45, -10); ctx.lineTo(0, -80); ctx.lineTo(45, -10); ctx.lineTo(100, -50); ctx.lineTo(90, 40); ctx.closePath(); ctx.fillStyle = YEL; ctx.fill(); ctx.strokeStyle = '#d99a00'; ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
        pill('INDIA', 540, 250, 90, '#fff', RED, pop(lt, 0.05)); pill('BIGGEST CHILI EXPORTER', 540, 1300 > 1250 ? 1245 : 1245, 50, RED, '#fff', pop(lt, Math.max(big, 0.5))); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'boing', { gain: 0.4 }); cue(st + big, 'sparkle', { dur: 0.6, gain: 0.35 }); }

  // 6 follow ending
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'happy chili, follow pill, hearts',
      draw(lt, d, t) { lin('#ffe066', '#ff9ecd'); dots(t, '#ffffff');
        for (let i = 0; i < 5; i++) { const k = ((lt * 0.7 + i / 5) % 1); ctx.save(); ctx.globalAlpha = 1 - k; heart(200 + i * 170, 1000 - k * 520, 34, RED); ctx.restore(); }
        chili(540, 800 + bob(lt, 14, 5), 1.0, Math.sin(lt * 4) * 0.08, lt);
        pill('FOLLOW LEARN WHY!', 540, 260, 70, RED, '#fff', pop(lt, 0.05)); pill('NEW FACT EVERY DAY', 540, 1190, 50, PUR, '#fff', pop(lt, 0.6)); } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.5 }); cue(st + 0.7, 'pop', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}

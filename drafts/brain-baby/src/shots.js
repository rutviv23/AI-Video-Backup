// WHY YOU CAN'T REMEMBER BEING A BABY (English, short-v2): bright, 6 shots, loops to the first line.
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
  // baby: origin = head centre
  const baby = (x, y, s, t, mood = 'happy') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 3) * 0.05);
    ell(0, 250, 120, 140, '#ff9ecd'); ell(-70, 360, 36, 26, '#ffd9b8'); ell(70, 360, 36, 26, '#ffd9b8');
    ell(0, 0, 180, 165, '#ffd9b8'); ell(-185, 8, 28, 40, '#ffc79a'); ell(185, 8, 28, 40, '#ffc79a');
    ctx.strokeStyle = '#7a4a2b'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -160); ctx.quadraticCurveTo(40, -230, 10, -250); ctx.stroke();
    circ(-72, -5, 22, '#2a1a12'); circ(72, -5, 22, '#2a1a12'); circ(-65, -13, 7, '#fff'); circ(79, -13, 7, '#fff');
    ell(-110, 50, 30, 20, 'rgba(255,107,160,.55)'); ell(110, 50, 30, 20, 'rgba(255,107,160,.55)');
    if (mood === 'happy') { ctx.beginPath(); ctx.arc(0, 55, 42, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#a33'; ctx.lineWidth = 10; ctx.stroke(); }
    else { ell(0, 70, 22, 26, '#a33'); }
    ctx.restore(); };
  const bubble = (x, y, r, kind, a = 1, t = 0) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); circ(x, y, r, 'rgba(255,255,255,.92)'); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(122,77,255,.5)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
    if (kind === 0) star(x, y, r * 0.6, t, YEL); else if (kind === 1) heart(x, y, r * 0.5, RED); else if (kind === 2) circ(x, y, r * 0.45, BLUE); else { ell(x, y, r * 0.5, r * 0.4, ORG); } ctx.restore(); };
  const brain = (x, y, s, glow = 0, t = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    [[-110, -30, 120], [20, -70, 130], [120, -10, 115], [-60, 60, 110], [70, 70, 115], [-150, 40, 90], [150, 50, 85]].forEach(([dx, dy, r]) => circ(dx, dy, r, '#ff8fb8'));
    ctx.strokeStyle = '#e0508c'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-120 + i * 62, -10 + (i % 2) * 40, 40, 3.4, 5.6); ctx.stroke(); }
    // hippocampus: yellow seahorse-ish curve
    const p = 1 + 0.1 * Math.sin(t * 6); if (glow > 0) { ctx.globalAlpha = glow * 0.5; circ(10, 40, 120 * p, '#fff3a0'); ctx.globalAlpha = 1; }
    ctx.strokeStyle = glow > 0 ? YEL : '#ffcf3f'; ctx.lineWidth = 36 * (glow > 0 ? p : 1); ctx.beginPath(); ctx.moveTo(-60, 10); ctx.quadraticCurveTo(70, -30, 80, 60); ctx.quadraticCurveTo(80, 110, 20, 100); ctx.stroke(); circ(-60, 10, 26 * (glow > 0 ? p : 1), glow > 0 ? YEL : '#ffcf3f');
    ctx.restore(); };

  // 0 hook: baby bouncing, memory bubbles float up and pop on "back"
  { const st = cut(0), popT = Wd('back', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'baby bounces; memory bubbles rise from the head and pop',
      draw(lt, d, t) { lin('#c9b6ff', '#ffc2e6'); dots(t, '#ffffff');
        baby(540, 930 + bob(lt, 18, 5), 1.55, lt);
        for (let i = 0; i < 6; i++) { const k0 = i * 0.45, kk = clamp((lt - 0.1 - k0) / 2.4); if (lt < 0.1 + k0) continue; const x = 540 + (i - 2.5) * 130 + Math.sin(lt * 2 + i) * 30, y = lerp(560, 370 + (i % 2) * 110, eo(kk)); const gone = lt > popT + i * 0.06 ? 0 : 1; const burst = lt > popT + i * 0.06 && lt < popT + i * 0.06 + 0.25; if (gone) bubble(x, y, 70 - (i % 3) * 8, i % 4, 1, lt * 2); else if (burst) { ctx.save(); ctx.globalAlpha = 1 - (lt - popT - i * 0.06) / 0.25; ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, 70 + (lt - popT - i * 0.06) * 260, 0, TAU); ctx.stroke(); ctx.restore(); } }
        pill('BABY BRAIN', 540, 230, 74, PUR, '#fff', pop(lt, 0.05)); pill('MAKES MEMORIES', 540, 1210, 56, YEL, '#222', pop(lt, 1.2)); } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.1 + i * 0.45 + 0.5, 'pop', { gain: 0.3 }); cue(st + popT, 'slam', { gain: 0.45 }); }

  // 1 scanner: baby slides into a brain scanner
  { const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'baby slides into scanner donut, scan line',
      draw(lt, d, t) { lin('#7ff0d9', '#2f9bff'); dots(t, '#fff');
        const slide = eio(seg(lt, 0.2, 1.6)); rr(120, 980, 840, 60, 30, '#ffffff');
        baby(lerp(180, 560, slide), 880 + bob(t, 6), 0.75, t); 
        ctx.save(); ctx.lineWidth = 120; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.arc(660, 880, 270, 0, TAU); ctx.stroke(); ctx.lineWidth = 40; ctx.strokeStyle = BLUE; ctx.beginPath(); ctx.arc(660, 880, 330, 0, TAU); ctx.stroke(); ctx.restore();
        const sc = 0.5 + 0.5 * Math.sin(lt * 4); ctx.save(); ctx.globalAlpha = 0.35 * seg(lt, 1.2, 1.6); rr(600, 560 + sc * 640, 130, 22, 10, '#fff'); ctx.restore();
        pill('BRAIN SCAN', 540, 240, 76, '#fff', '#0b5cff', pop(lt, 0.1)); pill('BABIES, 4 MONTHS TO 2 YEARS', 540, 1190, 40, YEL, '#222', pop(lt, 1.0)); } });
    cue(st, 'whoosh'); cue(st + 1.2, 'zip', { gain: 0.5 }); }

  // 2 hippocampus lights up
  { const st = cut(2), lit = Wd('lit', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.1, note: 'brain with hippocampus lighting up',
      draw(lt, d, t) { lin('#5b3bd6', '#b06bff'); dots(t, '#d8c7ff');
        const g = eo(seg(lt, lit, lit + 0.3)); brain(540, 740 + bob(t, 8), 1.75, g, t);
        if (g > 0) for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * 2; star(540 + 40 + Math.cos(a) * (330 + 20 * Math.sin(t * 6 + i)), 800 + Math.sin(a) * 250, 18, a, '#fff6a8'); }
        pill('HIPPOCAMPUS', 540, 240, 82, YEL, '#222', pop(lt, 0.15)); pill('THE MEMORY AREA', 540, 1200, 54, '#fff', PUR, pop(lt, 0.5)); } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.5 }); cue(st + lit, 'pop', { gain: 0.5 }); }

  // 3 where do they go: bubbles drift into a big question mark
  { const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'memory bubbles fly into a giant question mark',
      draw(lt, d, t) { lin('#ffe066', '#ff9a3c'); dots(t, '#fff3b0');
        ctx.save(); ctx.globalAlpha = eo(seg(lt, 0.4, 1.0)); ctx.fillStyle = '#fff'; ctx.font = '900 760px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 560 + bob(t, 6), 760); ctx.restore();
        for (let i = 0; i < 5; i++) { const k = clamp((lt - 0.2 - i * 0.35) / 1.9); if (lt < 0.2 + i * 0.35) continue; const x = lerp(140 + i * 20, 560, eio(k)), y = lerp(1000 - i * 70, 760, eio(k)); bubble(x, y, lerp(78, 20, k), i % 4, 1 - k * 0.6, t * 2); }
        pill('WHERE DO', 300, 250, 70, RED, '#fff', pop(lt, 0.1)); pill('THEY GO?', 740, 380, 70, RED, '#fff', pop(lt, 0.6)); } });
    cue(st, 'whoosh'); cue(st + 0.6, 'pop', { gain: 0.5 }); }

  // 4 maybe locked away
  { const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 780], zoom: 0.1, note: 'brain with a padlock, tiny memory bubbles inside, key wobbles',
      draw(lt, d, t) { lin('#54e39a', '#14b8c4'); dots(t, '#eafff4');
        brain(540, 700 + bob(t, 8), 1.55, 0, t);
        for (let i = 0; i < 4; i++) bubble(430 + i * 75, 640 + Math.sin(t * 3 + i) * 18, 30, i % 4, 0.95, t);
        const lk = eob(seg(lt, 0.6, 1.0)); ctx.save(); ctx.translate(540, 1000); ctx.scale(lk, lk); ctx.lineWidth = 34; ctx.strokeStyle = '#555'; ctx.beginPath(); ctx.arc(0, -60, 70, Math.PI, 0); ctx.stroke(); rr(-110, -60, 220, 170, 30, YEL); circ(0, 20, 20, '#7a4a00'); ctx.restore();
        ctx.save(); ctx.translate(840 + Math.sin(t * 3) * 10, 1090); ctx.rotate(Math.sin(t * 3) * 0.2); ctx.strokeStyle = '#fff'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.moveTo(34, 0); ctx.lineTo(150, 0); ctx.moveTo(110, 0); ctx.lineTo(110, 30); ctx.stroke(); ctx.restore();
        pill('STILL IN THERE?', 540, 240, 72, '#fff', '#0a8d6b', pop(lt, 0.1)); pill('HARD TO REACH', 540, 1230, 54, PUR, '#fff', pop(lt, 1.8)); } });
    cue(st, 'whoosh'); cue(st + 0.6, 'slam', { gain: 0.4 }); cue(st + 1.8, 'pop', { gain: 0.5 }); }

  // 5 mystery: baby with question marks (loop back to the first scene)
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'baby thinking, question marks, bubbles start rising again',
      draw(lt, d, t) { lin('#c9b6ff', '#ffc2e6'); dots(t, '#ffffff');
        baby(540, 930 + bob(lt, 18, 5), 1.55, lt, 'o');
        for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = eo(seg(lt, 0.2 + i * 0.25, 0.6 + i * 0.25)); ctx.fillStyle = PUR; ctx.font = '900 150px Inter'; ctx.textAlign = 'center'; ctx.fillText('?', 330 + i * 210, 400 + bob(t + i, 14, 4)); ctx.restore(); }
        pill('THE MYSTERY', 540, 230, 78, PUR, '#fff', pop(lt, 0.05)); pill('OF YOUR BABY BRAIN', 540, 1210, 52, YEL, '#222', pop(lt, 0.6)); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.4 }); cue(st + 0.55, 'pop', { gain: 0.4 }); cue(st + 0.8, 'pop', { gain: 0.4 }); }

  // 6 follow ending
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'happy baby, follow pill, hearts',
      draw(lt, d, t) { lin('#ffe066', '#ff9ecd'); dots(t, '#ffffff');
        for (let i = 0; i < 5; i++) { const k = ((lt * 0.7 + i / 5) % 1); ctx.save(); ctx.globalAlpha = 1 - k; heart(200 + i * 170, 1000 - k * 520, 34, RED); ctx.restore(); }
        baby(540, 960 + bob(lt, 18, 5), 1.5, lt);
        pill('FOLLOW LEARN WHY!', 540, 260, 70, RED, '#fff', pop(lt, 0.05)); pill('NEW FACT EVERY DAY', 540, 1190, 50, PUR, '#fff', pop(lt, 0.6)); } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.5 }); cue(st + 0.7, 'pop', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}

// WHY DO WE GET DEJA VU (English, short-v3 loop ending): bright, 7 shots.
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
  const star = (x, y, r, rot, fill) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i < 10; i++) { const rad = i % 2 ? r * 0.45 : r; const a = (i / 10) * TAU - Math.PI / 2; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rad, Math.sin(a) * rad); } ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); };
  const txt = (s, x, y, size, fill, a = 1, rot = 0) => { ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = fill; ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * 0.08; ctx.strokeStyle = 'rgba(40,10,70,.35)'; ctx.lineJoin = 'round'; ctx.strokeText(s, 0, 0); ctx.fillText(s, 0, 0); ctx.restore(); };

  const cloud = (x, y, s) => { circ(x, y, 50 * s, '#fff'); circ(x + 55 * s, y + 10 * s, 40 * s, '#fff'); circ(x - 55 * s, y + 14 * s, 36 * s, '#fff'); rr(x - 90 * s, y + 10 * s, 180 * s, 44 * s, 22 * s, '#fff'); };
  const SKIN = '#ffdcb8', HAIR = '#7a3b1e', SHIRT = '#7a4dff';
  // girl: origin = feet centre, ~560 px tall at s 1. mood: n | wow | think
  const girl = (x, y, s, t, mood = 'n', shirt = SHIRT, hair = HAIR) => { ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 5 * s); ctx.scale(s, s);
    rr(-60, -200, 120, 210, 50, shirt); rr(-55, -10, 38, 90, 18, '#2f7bff'); rr(17, -10, 38, 90, 18, '#2f7bff');
    circ(0, -330, 150, hair); circ(0, -300, 120, SKIN); circ(-130, -330, 36, hair); circ(130, -330, 36, hair);
    ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(0, -330, 130, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
    const ew = mood === 'wow' ? 20 : 15; circ(-45, -300, ew, '#fff'); circ(45, -300, ew, '#fff'); circ(-45, -300, ew * 0.55, '#222'); circ(45, -300, ew * 0.55, '#222');
    ell(-80, -255, 18, 11, 'rgba(255,107,160,.6)'); ell(80, -255, 18, 11, 'rgba(255,107,160,.6)');
    ctx.strokeStyle = '#7a3b1e'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-70, -340 - (mood === 'wow' ? 14 : 0)); ctx.lineTo(-25, -345); ctx.moveTo(70, -340 - (mood === 'wow' ? 14 : 0)); ctx.lineTo(25, -345); ctx.stroke();
    if (mood === 'wow') { ell(0, -235, 20, 26, '#a53a4a'); } else if (mood === 'think') { ctx.beginPath(); ctx.moveTo(-20, -232); ctx.lineTo(20, -238); ctx.stroke(); } else { ctx.beginPath(); ctx.arc(0, -245, 26, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
    ctx.restore(); };
  const brain = (x, y, s, t, col = '#ff8fc0', glow = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (glow) { ctx.globalAlpha = 0.5 * glow; circ(0, 0, 250 + Math.sin(t * 8) * 14, '#fff3a0'); ctx.globalAlpha = 1; }
    circ(-70, 0, 130, col); circ(70, 0, 130, col); circ(0, -60, 120, col); circ(0, 60, 110, col);
    ctx.strokeStyle = 'rgba(160,40,90,.55)'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, 150); ctx.moveTo(-150, -30); ctx.quadraticCurveTo(-90, -70, -50, -20); ctx.moveTo(150, 20); ctx.quadraticCurveTo(90, 70, 50, 10); ctx.moveTo(-120, 80); ctx.quadraticCurveTo(-70, 40, -40, 90); ctx.moveTo(110, -70); ctx.quadraticCurveTo(70, -110, 40, -60); ctx.stroke(); ctx.restore(); };
  const room = (x, y, s, alpha, wall, floor, a2) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = alpha; rr(-250, -300, 500, 400, 20, wall); rr(-250, 40, 500, 60, 0, floor); rr(-190, -220, 130, 150, 12, '#9be7ff'); rr(-170, -200, 90, 110, 6, '#d9f7ff');
    rr(60, -110, 150, 150, 14, a2); rr(80, -140, 110, 40, 12, '#fff'); circ(130, -200, 40, '#ffe27a'); ctx.restore(); };
  const ring = (x, y, r, col, a, w = 14) => { ctx.globalAlpha = clamp(a); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; };
  const bell = (x, y, s, ang) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.fillStyle = YEL; ctx.beginPath(); ctx.moveTo(-90, 60); ctx.quadraticCurveTo(-90, -100, 0, -110); ctx.quadraticCurveTo(90, -100, 90, 60); ctx.closePath(); ctx.fill(); rr(-110, 50, 220, 30, 15, ORG); circ(0, 100, 24, ORG); circ(0, -120, 18, ORG); ctx.restore(); };
  const qmark = (x, y, size, a, rot = 0) => txt('?', x, y, size, '#fff', a, rot);
  const scene1 = (t, lt, mood) => { lin('#b9a4ff', '#ffe3f1'); for (let i = 0; i < 5; i++) { const k = ((t * 0.5 + i / 5) % 1); ring(540, 930, 120 + k * 760, i % 2 ? '#fff' : YEL, 0.7 * (1 - k), 18); }
    dots(t, '#fff'); girl(540, 1180, 1.45, t, mood); qmark(190 + Math.sin(t * 2) * 12, 700, 160, 0.9, -0.2); qmark(890, 640 + Math.sin(t * 2.4) * 12, 190, 0.9, 0.25); };

  // 0 hook
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'girl wide-eyed, rings pulse, question marks bob',
      draw(lt, d, t) { scene1(t, lt, 'wow');
        pill('DEJA VU!', 540, 250, 110, PUR, '#fff', pop(lt, 0.05)); pill('"I LIVED THIS BEFORE!"', 540, 1270, 62, YEL, '#3a1a6e', pop(lt, 1.1)); } });
    cue(st, 'whoosh'); cue(st + 0.12, 'slam', { gain: 0.35 }); cue(st + 1.1, 'pop', { gain: 0.4 }); }

  // 1 familiar feeling, empty memory
  { const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: 'brain glows FAMILIAR, empty memory frame beside it',
      draw(lt, d, t) { lin('#ffe9a8', '#ffc9de'); dots(t, '#fff'); const g = eio(seg(lt, 0.2, 0.9)); brain(360, 840, 1.15, t, '#ff8fc0', g);
        rr(640, 640, 300, 360, 24, '#fff'); rr(660, 660, 260, 320, 12, '#e9e4ff'); qmark(790, 820, 180, 0.9 + 0.1 * Math.sin(t * 3));
        ctx.globalAlpha = eo(seg(lt, 1.6, 2.1)); ctx.lineWidth = 22; ctx.strokeStyle = RED; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(680, 680); ctx.lineTo(900, 960); ctx.moveTo(900, 680); ctx.lineTo(680, 960); ctx.stroke(); ctx.globalAlpha = 1;
        pill('FAMILIAR FEELING', 540, 250, 76, ORG, '#fff', pop(lt, 0.05)); pill('NO REAL MEMORY', 540, 1270, 72, RED, '#fff', pop(lt, 1.5)); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.4 }); cue(st + 1.6, 'thud', { gain: 0.35 }); }

  // 2 most people, young
  { const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'row of kids and adults pop in, sparkles',
      draw(lt, d, t) { lin('#a8e8ff', '#e8ffd9'); cloud(200, 420, 1); cloud(850, 520, 0.8); rr(0, 1180, W, 400, 0, '#9be58a');
        const cols = ['#ff6bd6', '#12c2b3', '#ff8a1f', '#2f7bff']; for (let i = 0; i < 4; i++) { const a = pop(lt, 0.15 + i * 0.28, 0.4); ctx.save(); ctx.translate(150 + i * 250, 1120); ctx.scale(a, a); girl(0, 0, i < 3 ? 0.8 : 0.62, t + i, i % 2 ? 'wow' : 'n', cols[i], i % 2 ? '#222' : HAIR); ctx.restore(); if (i < 3) { star(150 + i * 250 + 70, 790 - Math.sin(t * 3 + i) * 12, 34, t + i, YEL); } }
        pill('MOST PEOPLE FEEL IT', 540, 250, 66, BLUE, '#fff', pop(lt, 0.05)); pill('MOST COMMON WHEN YOUNG', 540, 1270, 50, GRN, '#fff', pop(lt, 1.4)); } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.2 + i * 0.28, 'pop', { gain: 0.3 }); }

  // 3 idea 1: forgotten similar place
  { const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'faded old room slides into a similar new room',
      draw(lt, d, t) { lin('#d7f7ff', '#fff6d6'); const k = eio(seg(lt, 0.2, 1.3));
        room(300 + k * 240, 720 - k * 0, 1.0 + 0.3 * k, 0.45 - 0.2 * k, '#cfd6f5', '#aab4e8', '#c3b2f0');
        room(560, 980, 1.25, 0.4 + 0.6 * eio(seg(lt, 0.6, 1.4)), '#ffd1a1', '#ff9d5c', '#7a4dff');
        ctx.globalAlpha = 0.9 * eo(seg(lt, 1.0, 1.4)); qmark(840, 560 + Math.sin(t * 3) * 10, 170, 0.95, 0.2); ctx.globalAlpha = 1;
        pill('IDEA 1', 540, 250, 96, TEAL, '#fff', pop(lt, 0.05)); pill('SIMILAR PLACE YOU FORGOT', 540, 1270, 56, PUR, '#fff', pop(lt, 1.3)); } });
    cue(st, 'whoosh'); cue(st + 0.7, 'pop', { gain: 0.4 }); }

  // 4 idea 2: false alarm
  { const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'bell rings on brain, false alarm',
      draw(lt, d, t) { lin('#ffd4a8', '#ffb3c8'); dots(t, '#fff'); const ang = Math.sin(t * 16) * 0.22 * (lt > 0.5 ? 1 : 0.3); brain(540, 900, 1.35, t, '#ff8fc0', 0.8 + 0.2 * Math.sin(t * 8)); bell(800, 500 + Math.sin(t * 5) * 6, 1.1, ang);
        for (let i = 0; i < 3; i++) ring(800, 520, 140 + ((t * 1.3 + i / 3) % 1) * 160, YEL, 0.8 * (1 - ((t * 1.3 + i / 3) % 1)), 10);
        pill('IDEA 2', 540, 250, 96, ORG, '#fff', pop(lt, 0.05)); pill('"FAMILIAR!" BY MISTAKE', 540, 1270, 62, RED, '#fff', pop(lt, 1.3)); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'pop', { gain: 0.4 }); cue(st + 1.0, 'pop', { gain: 0.3 }); cue(st + 1.6, 'pop', { gain: 0.3 }); }

  // 5 not sure
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'girl thinking, big question marks swirl',
      draw(lt, d, t) { lin('#e6e0ff', '#c9f0ff'); dots(t, '#cbbcff'); for (let i = 0; i < 6; i++) { const a = t * 0.9 + i / 6 * TAU; qmark(540 + Math.cos(a) * 380, 820 + Math.sin(a) * 260, 120 + (i % 3) * 30, 0.85, Math.sin(a) * 0.4); }
        girl(540, 1210, 1.3, t, 'think', '#12c2b3');
        pill('SCIENTISTS ARE', 540, 250, 76, BLUE, '#fff', pop(lt, 0.05)); pill('STILL NOT SURE', 540, 380, 76, PUR, '#fff', pop(lt, 0.4)); pill('WHICH IDEA IS RIGHT', 540, 1270, 58, YEL, '#3a1a6e', pop(lt, 1.0)); } });
    cue(st, 'whoosh'); cue(st + 0.4, 'pop', { gain: 0.3 }); }

  // 6 loop ending: same scene as S01
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'same girl scene as hook; follow pills last 2 s',
      draw(lt, d, t) { scene1(t, lt, 'wow'); const f = d - 2.0;
        if (lt < f) { pill('THAT STRANGE FEELING', 540, 250, 66, PUR, '#fff', pop(lt, 0.1)); pill('IS CALLED...', 540, 1270, 80, YEL, '#3a1a6e', pop(lt, 1.2)); }
        else { pill('FOLLOW LEARN WHY!', 540, 250, 70, RED, '#fff', pop(lt, f)); pill('NEW FACT EVERY DAY', 540, 1270, 56, PUR, '#fff', pop(lt, f + 0.3)); } } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.3 }); }

  return { shots: S, cues: CUES };
}

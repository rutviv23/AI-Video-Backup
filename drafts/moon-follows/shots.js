// WHY DOES THE MOON FOLLOW YOUR CAR: bright, cheerful shot list.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.28) => eob(seg(lt, t0, t0 + dur));
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', BLUE = '#2f7bff', GRN = '#22b866', PINK = '#ff5fb0', NAVY = '#14306b', INK = '#3a2108', SKIN = '#ffc193', HAIR = '#5a2f86';
  const pill = K.pill;
  const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const ell = (x, y, a, b, f, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, a, b, rot, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const ln = (x1, y1, x2, y2, c, w) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); };
  const arc = (x, y, r, a0, a1, c, w) => { ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); };
  const bg = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); };
  const rays = (x, y, t, c) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.12); ctx.fillStyle = c; for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1500, -130); ctx.lineTo(1500, 130); ctx.fill(); } ctx.restore(); };
  const wrap = (v, p) => ((v % p) + p) % p;

  // the friendly Moon. mood: smile | wink | grin
  const moon = (x, y, r, t, mood = 'smile') => {
    circ(x, y, r * 1.42, 'rgba(255,246,190,.22)'); circ(x, y, r * 1.2, 'rgba(255,246,190,.35)'); circ(x, y, r, '#fff1a8');
    [[-0.45, -0.5, 0.17], [0.5, -0.3, 0.12], [0.4, 0.5, 0.2], [-0.55, 0.42, 0.1]].forEach(([a, b, c]) => circ(x + a * r, y + b * r, c * r, '#f0d877'));
    const blink = (t % 2.4) > 2.28;
    [-1, 1].forEach((k) => { const ex = x + k * r * 0.28, ey = y - r * 0.08; if (mood === 'grin' || blink || (mood === 'wink' && k > 0)) arc(ex, ey + r * 0.04, r * 0.11, Math.PI * 1.1, Math.PI * 1.9, INK, r * 0.055); else { circ(ex, ey, r * 0.085, INK); circ(ex - r * 0.03, ey - r * 0.03, r * 0.03, '#fff'); } });
    ell(x - r * 0.5, y + r * 0.17, r * 0.13, r * 0.08, 'rgba(255,120,110,.45)'); ell(x + r * 0.5, y + r * 0.17, r * 0.13, r * 0.08, 'rgba(255,120,110,.45)');
    arc(x, y + r * 0.12, r * 0.26, 0.25, Math.PI - 0.25, INK, r * 0.065);
  };
  // head: origin = face centre
  const head = (x, y, s, mood = 'smile', t = 0, shirt = PINK, body = true) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (body) { rr(-190, 190, 380, 300, 130, shirt); rr(-60, 165, 120, 90, 30, '#f2a56f'); }
    [-1, 1].forEach((k) => { ell(k * 232, 10, 48, 66, '#f2a56f'); });
    circ(0, 0, 230, SKIN);
    ctx.fillStyle = HAIR; ctx.beginPath(); ctx.arc(0, -10, 236, Math.PI * 1.04, Math.PI * 1.96); ctx.quadraticCurveTo(90, -90, -40, -150); ctx.quadraticCurveTo(-130, -70, -228, -38); ctx.fill();
    const blink = (t % 2.6) > 2.48;
    [-85, 85].forEach((dx) => { if (mood === 'shock') { circ(dx, 0, 52, '#fff'); circ(dx, -8, 22, INK); circ(dx - 8, -16, 8, '#fff'); } else if (blink) ln(dx - 28, 0, dx + 28, 0, INK, 14); else { circ(dx, -4, 28, INK); circ(dx - 9, -14, 10, '#fff'); } });
    ell(-140, 75, 36, 22, 'rgba(255,90,120,.45)'); ell(140, 75, 36, 22, 'rgba(255,90,120,.45)');
    if (mood === 'shock') ell(0, 125, 44, 54, '#7a2230'); else if (mood === 'grin') { ctx.beginPath(); ctx.arc(0, 90, 80, 0, Math.PI); ctx.fillStyle = '#7a2230'; ctx.fill(); rr(-62, 92, 124, 24, 8, '#fff'); } else arc(0, 70, 75, 0.35, Math.PI - 0.35, INK, 15);
    ctx.restore(); };
  const cloud = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circ(0, 0, 60, '#fff'); circ(62, 12, 46, '#fff'); circ(-62, 14, 44, '#fff'); rr(-106, 14, 214, 44, 22, '#fff'); ctx.restore(); };
  const tree = (x, y, s) => { rr(x - 22 * s, y - 210 * s, 44 * s, 210 * s, 14 * s, '#8a5232'); circ(x, y - 300 * s, 120 * s, '#1f9e55'); circ(x - 80 * s, y - 230 * s, 86 * s, '#27b864'); circ(x + 80 * s, y - 232 * s, 86 * s, '#27b864'); circ(x - 30 * s, y - 340 * s, 56 * s, '#3fd07a'); };
  const hills = (off, baseY, col, h = 150, p = 520) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-300, H + 300); for (let x = -300; x <= W + 300; x += 20) ctx.lineTo(x, baseY - h * Math.abs(Math.sin((x + off) * Math.PI / p))); ctx.lineTo(W + 300, H + 300); ctx.closePath(); ctx.fill(); };
  const road = (t, y = 1180, speed = 700) => { ctx.fillStyle = '#4a4f6e'; ctx.fillRect(-300, y, W + 600, 190); ctx.fillStyle = '#2fbf67'; ctx.fillRect(-300, y + 190, W + 600, H); for (let i = 0; i < 9; i++) rr(wrap(i * 200 - t * speed, 1800) - 360, y + 88, 110, 16, 8, YEL); };
  // car: origin = between wheels, on the road
  const car = (x, y, s, t, mood = 'shock') => { ctx.save(); ctx.translate(x, y + Math.sin(t * 14) * 3); ctx.scale(s, s);
    rr(-200, -320, 380, 200, 80, RED); rr(-165, -292, 145, 130, 34, '#bfe8ff'); rr(8, -292, 140, 130, 34, '#bfe8ff');
    ctx.save(); ctx.beginPath(); ctx.roundRect(8, -292, 140, 130, 34); ctx.clip(); head(78, -205, 0.27, mood, t, YEL, false); ctx.restore();
    rr(-290, -180, 580, 150, 62, RED); rr(262, -130, 34, 40, 14, YEL); rr(-294, -130, 26, 40, 10, '#ffd0d8');
    [-170, 170].forEach((wx) => { circ(wx, -30, 68, '#232843'); circ(wx, -30, 30, '#cfd6ea'); const a = t * 14; ln(wx - 26 * Math.cos(a), -30 - 26 * Math.sin(a), wx + 26 * Math.cos(a), -30 + 26 * Math.sin(a), '#8891ad', 9); });
    ctx.restore(); };
  // evening-bright sky for road scenes
  const sky = (t) => { bg('#2f86ff', '#ffd9a8'); [[0, 560, 0.8, 16], [700, 700, 0.6, 11]].forEach(([o, y, s, v]) => cloud(wrap(o + t * -v * 3, 1500) - 200, y, s)); };
  const scenery = (t, treeSpeed, hillSpeed, trees = true) => { hills(t * hillSpeed, 1090, '#6ad6a0', 190, 640); hills(t * hillSpeed * 2 + 200, 1180, '#3cc47c', 90, 420); if (trees) for (let i = 0; i < 4; i++) tree(wrap(i * 480 - t * treeSpeed, 1920) - 420, 1180, 0.8); };
  const speed = (t, y0, n = 5) => { for (let i = 0; i < n; i++) { const x = wrap(i * 431 - t * 1900, 1700) - 300; ln(x, y0 + i * 62, x + 190, y0 + i * 62, 'rgba(255,255,255,.85)', 12); } };
  const earth = (x, y, r) => { circ(x, y, r, '#2a8bff'); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); [[-0.4, -0.35, 0.5, 0.32], [0.45, 0.1, 0.34, 0.5], [-0.2, 0.6, 0.42, 0.24]].forEach(([a, b, c, d]) => ell(x + a * r, y + b * r, c * r, d * r, '#35c46a', 0.4)); ctx.restore(); };
  const space = (t) => { bg('#3b2fb8', '#9a5cf0'); for (let i = 0; i < 70; i++) { const h = (n) => (Math.sin((i + 1) * n) * 43758.5453 % 1 + 1) % 1; ctx.save(); ctx.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(t * 2 + i)); circ(h(12.9) * W, h(78.2) * 1400, 3 + h(3.7) * 5, i % 4 ? '#fff' : YEL); ctx.restore(); } };

  // 0 hook
  { const st = cut(0), m = Wd('moon', 0) - st, f = Wd('follow', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 850], zoom: 0.08, note: 'car drives, trees rush, Moon stays',
      draw(lt, d, t) { sky(t); moon(800, 540 + Math.sin(t * 3) * 8, 150, t, lt > f ? 'wink' : 'smile'); scenery(t, 750, 60); road(t); car(440, 1290, 1.05, t);
        pill('IS THE MOON', 540, 180, 88, NAVY, '#fff', pop(lt, 0.02)); pill('FOLLOWING YOU?!', 540, 330, 82, RED, '#fff', pop(lt, m)); } });
    cue(st + 0.05, 'pop'); cue(st + f, 'boing'); }
  // 1 trees zoom
  { const st = cut(1), tr = Wd('trees', 1) - st, zoom = Wd('zoom', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 850], note: 'big trees rush past fast',
      draw(lt, d, t) { sky(t); moon(840, 460, 90, t); hills(t * 50, 1090, '#6ad6a0', 160, 640); road(t, 1180, 1500);
        for (let i = 0; i < 3; i++) tree(wrap(i * 640 - t * 1500, 1920) - 420, 1200, 1.45);
        speed(t, 700);
        pill('NEARBY TREES', 420, 220, 76, GRN, '#fff', pop(lt, tr)); pill('ZOOOM!', 540, 360, 110, RED, '#fff', pop(lt, zoom)); } });
    cue(st, 'whoosh'); cue(st + zoom, 'zip'); }
  // 2 hills slow
  { const st = cut(2), h = Wd('hills', 2) - st, sl = Wd('slowly', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 900], note: 'far hills slide slowly',
      draw(lt, d, t) { sky(t); moon(840, 460, 90, t); hills(t * 70, 1060, '#8b7bea', 330, 700); hills(t * 120 + 300, 1190, '#3cc47c', 120, 480); road(t, 1180, 600); car(400, 1290, 0.75, t, 'smile');
        const x = lerp(760, 320, seg(lt, 0, d)); ln(x + 110, 640, x - 80, 640, '#fff', 20); ln(x - 80, 640, x - 36, 605, '#fff', 20); ln(x - 80, 640, x - 36, 675, '#fff', 20);
        pill('FARAWAY HILLS', 540, 220, 76, '#6a4fe0', '#fff', pop(lt, h)); pill('SLOOOW...', 540, 360, 92, YEL, INK, pop(lt, sl)); } });
    cue(st, 'whoosh'); cue(st + sl, 'pop'); }
  // 3 distance
  { const st = cut(3), al = Wd('almost', 3) - st, km = Wd('kilometres', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 750], zoom: 0.07, note: 'Earth to Moon distance',
      draw(lt, d, t) { space(t); earth(230, 1010, 170); moon(830, 540, 100, t);
        const p = eio(seg(lt, 0.15, km)), x0 = 355, y0 = 890, x1 = 750, y1 = 618; for (let i = 0; i <= 16 * p; i++) circ(lerp(x0, x1, i / 16), lerp(y0, y1, i / 16), 11, YEL);
        pill('THE MOON IS...', 540, 210, 76, NAVY, '#fff', pop(lt, 0.05)); pill('ALMOST', 540, 340, 66, PINK, '#fff', pop(lt, al)); pill('400,000 KM AWAY!', 600, 1180, 72, YEL, INK, pop(lt, al + 0.35)); } });
    cue(st, 'whoosh'); cue(st + km, 'sparkle', { dur: 0.6 }); }
  // 4 thirty Earths (to scale: 30 Earth widths, Moon about a quarter of Earth)
  { const st = cut(4), th = Wd('thirty', 4) - st, row = Wd('row', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.04, note: '30 little Earths fill the gap, to scale',
      draw(lt, d, t) { space(t); const D = 34, x0 = 100, y0 = 1130, ux = 0.82, uy = -0.572;
        earth(x0, y0, D / 2);
        const n = Math.round(30 * eio(seg(lt, 0.1, row))); for (let i = 1; i <= n; i++) { const ex = x0 + ux * D * i, ey = y0 + uy * D * i; circ(ex, ey, D / 2 + 2, '#fff'); earth(ex, ey, D / 2 - 1); }
        moon(x0 + ux * D * 30.9, y0 + uy * D * 30.9, D * 0.42, t);
        ln(x0, y0 + 50, x0, y0 + 110, '#fff', 8); pill('EARTH', x0 + 80, y0 + 140, 44, BLUE, '#fff', 1); pill('MOON', x0 + ux * D * 30.9 - 40, y0 + uy * D * 30.9 - 80, 44, YEL, INK, 1);
        pill('ABOUT 30 EARTHS', 540, 210, 76, NAVY, '#fff', pop(lt, th));
        bigText(String(n), 290, 540, 250, YEL, -0.05, 1); pill('IN A ROW!', 740, 1000, 74, RED, '#fff', pop(lt, row)); } });
    cue(st, 'whoosh'); cue(st + 0.15, 'bubbles', { dur: 1.4 }); cue(st + row, 'pop'); }
  // 5 one kilometre later: sight lines stay almost parallel
  { const st = cut(5), one = Wd('kilometre', 5) - st, bare = Wd('barely', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 850], zoom: 0.05, note: 'car moves, direction to Moon stays the same',
      draw(lt, d, t) { sky(t); hills(0, 1120, '#6ad6a0', 90, 640); road(t, 1180, 500);
        const x = lerp(230, 760, eio(seg(lt, 0.2, one + 0.6)));
        const arrowUp = (px, col, a) => { ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([28, 22]); ln(px, 1000, px, 640, col, 16); ctx.setLineDash([]); ln(px, 632, px - 40, 690, col, 16); ln(px, 632, px + 40, 690, col, 16); ctx.restore(); };
        arrowUp(230, '#fff', 0.55); arrowUp(x, YEL, 1); car(x, 1290, 0.68, t, 'smile');
        moon(230 + (x - 230) * 1, 500, 100, t);
        pill('1 KM LATER...', 540, 190, 80, NAVY, '#fff', pop(lt, one)); pill('SAME DIRECTION!', 540, 320, 70, RED, '#fff', pop(lt, bare)); } });
    cue(st, 'whoosh'); cue(st + bare, 'pop'); }
  // 6 brain
  { const st = cut(6), br = Wd('brain', 6) - st, put = Wd('stay', 6) - st, ev = Wd('everything', 6) - st, ch = Wd('thinks', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 850], zoom: 0.07, note: 'brain: Moon stays, world rushes, thinks chase',
      draw(lt, d, t) { bg('#ff6fb5', '#ffe0f0'); rays(540, 920, t, 'rgba(255,255,255,.25)');
        moon(800 + (lt > ch ? Math.sin(t * 8) * 14 : 0), 520, 130, t, lt > ch ? 'grin' : 'smile');
        if (lt > ev) { for (let i = 0; i < 4; i++) tree(wrap(i * 420 - t * 1300, 1680) - 300, 1350, 0.6); speed(t, 640, 6); }
        head(360, 850 + Math.sin(t * 3) * 8, 0.9, lt > ch ? 'shock' : 'smile', t, BLUE);
        pill('YOUR BRAIN', 330, 200, 76, NAVY, '#fff', pop(lt, br)); pill('STAYS PUT', 800, 330, 60, BLUE, '#fff', pop(lt, put)); pill('"IT\'S CHASING ME!"', 540, 1190, 64, RED, '#fff', pop(lt, ch)); } });
    cue(st, 'whoosh'); cue(st + put, 'pop'); cue(st + ch, 'boing'); }
  // 7 question
  { const st = cut(7), car1 = Wd('car', 7) - st, walk = Wd('walk', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.04, note: 'two choices: car or walk',
      draw(lt, d, t) { bg('#35b8ff', '#fff0a8'); rays(540, 700, t, 'rgba(255,255,255,.25)');
        moon(540, 460, 100, t, 'wink');
        rr(60, 620, 450, 420, 60, '#7b4dff'); rr(570, 620, 450, 420, 60, '#2fd07a');
        car(285, 930, 0.62, t, 'grin');
        const sw = Math.sin(t * 7) * 40; ln(795, 880, 795 - sw, 975, NAVY, 30); ln(795, 880, 795 + sw, 975, NAVY, 30); rr(755, 790, 80, 110, 34, ORG); head(795, 735, 0.3, 'grin', t, ORG, false); ln(765, 815, 735 + sw * 0.5, 885, SKIN, 22); ln(825, 815, 855 - sw * 0.5, 885, SKIN, 22);
        pill('CAR?', 285, 1040, 80, '#fff', '#5a2fd0', 0.85 + 0.15 * pop(lt, car1)); pill('WALK?', 795, 1040, 80, '#fff', '#138a48', 0.85 + 0.15 * pop(lt, walk));
        pill('FIRST NOTICED IT...', 540, 210, 74, NAVY, '#fff', pop(lt, 0.05));
        pill('Facts that blow your mind!', 540, 1180, 56, YEL, INK, pop(lt, 0.4)); } });
    cue(st, 'whoosh'); cue(st + car1, 'pop'); cue(st + walk, 'pop'); }

  return { shots: S, cues: CUES };
}

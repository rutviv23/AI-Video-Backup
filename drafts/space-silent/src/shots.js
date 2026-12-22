// WHY IS SPACE SILENT (English, short-v3 loop ending): bright, 6 shots.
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
  const heart = (x, y, r, fill) => { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, r * 0.9); ctx.bezierCurveTo(-r * 1.6, -r * 0.2, -r * 0.7, -r * 1.3, 0, -r * 0.4); ctx.bezierCurveTo(r * 0.7, -r * 1.3, r * 1.6, -r * 0.2, 0, r * 0.9); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); };
  const txt = (s, x, y, size, fill, a = 1, rot = 0) => { ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = fill; ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * 0.08; ctx.strokeStyle = 'rgba(40,10,70,.35)'; ctx.lineJoin = 'round'; ctx.strokeText(s, 0, 0); ctx.fillText(s, 0, 0); ctx.restore(); };
  // hiccup beat: 0..1 spike every `per` seconds
  const spike = (t, per = 0.7) => { const k = (t % per) / per; return k < 0.18 ? Math.sin(k / 0.18 * Math.PI) : 0; };

  // astronaut: origin = helmet centre. ear = 0..1 hand-to-ear, mood smile|o|flat
  const astro = (x, y, s, t, ear = 0, mood = 'smile') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(-110, 140, 220, 280, 90, '#ffffff'); rr(-70, 210, 140, 90, 30, '#ff6bd6'); circ(-40, 255, 14, '#ffd23f'); circ(0, 255, 14, '#35d07f'); circ(40, 255, 14, '#2f7bff');
    rr(-190, 180, 80, 190, 40, '#ffffff'); rr(110, 180, 80, 190, 40, '#ffffff'); circ(-150, 380, 38, '#ffd23f');
    if (ear > 0.5) { rr(100, -70, 80, 230, 40, '#ffffff'); circ(150, -70, 38, '#ffd23f'); } else circ(150, 380, 38, '#ffd23f');
    circ(0, 0, 190, '#ffffff'); circ(0, 0, 190, 'rgba(0,0,0,0)'); ctx.lineWidth = 12; ctx.strokeStyle = '#c9d7ff'; ctx.beginPath(); ctx.arc(0, 0, 190, 0, TAU); ctx.stroke();
    ell(0, 5, 150, 135, '#2a3a8c'); ell(-50, -45, 40, 22, 'rgba(255,255,255,.35)', -0.5);
    ell(0, 15, 100, 90, '#ffd1a1');
    circ(-38, 5, 15, '#2a1a12'); circ(38, 5, 15, '#2a1a12'); circ(-33, -1, 5, '#fff'); circ(43, -1, 5, '#fff'); ell(-62, 38, 18, 11, 'rgba(255,107,160,.6)'); ell(62, 38, 18, 11, 'rgba(255,107,160,.6)');
    if (mood === 'smile') { ctx.beginPath(); ctx.arc(0, 38, 24, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#a33'; ctx.lineWidth = 8; ctx.stroke(); } else if (mood === 'o') ell(0, 52, 14, 18, '#a33'); else { ctx.strokeStyle = '#a33'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-18, 52); ctx.lineTo(18, 52); ctx.stroke(); }
    rr(-18, -200, 36, 50, 14, '#ff3b57'); circ(0, -212, 20, '#ffd23f');
    ctx.restore(); };
  const spark = (x, y, r, rot, fill) => star(x, y, r, rot, fill);
  const sky = (t, a, b) => { lin(a, b); for (let i = 0; i < 26; i++) { const x = hash(i + 1) * W, y = hash(i + 40) * 1300, tw = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.globalAlpha = 0.5 + 0.4 * tw; spark(x, y, 8 + hash(i + 9) * 14, i, '#ffffff'); } ctx.globalAlpha = 1; };
  const planet = (x, y, r, c1, c2, ring) => { if (ring) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.3); ctx.lineWidth = r * 0.16; ctx.strokeStyle = c2; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.7, r * 0.45, 0, Math.PI, TAU); ctx.stroke(); ctx.restore(); } circ(x, y, r, c1); ell(x - r * 0.25, y - r * 0.3, r * 0.5, r * 0.28, 'rgba(255,255,255,.3)', -0.5); if (ring) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.3); ctx.lineWidth = r * 0.16; ctx.strokeStyle = c2; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.7, r * 0.45, 0, 0, Math.PI); ctx.stroke(); ctx.restore(); } };
  // exploding star at (x,y). k 0..1+ blast progress; calm = swelling star before blast
  const blast = (x, y, k, t) => { if (k <= 0) return;
    for (let i = 0; i < 3; i++) { const kk = clamp(k - i * 0.12); if (kk <= 0) continue; ctx.globalAlpha = (1 - kk) * 0.8; ctx.lineWidth = 36 * (1 - kk) + 6; ctx.strokeStyle = [YEL, ORG, PINK][i]; ctx.beginPath(); ctx.arc(x, y, 60 + kk * 520, 0, TAU); ctx.stroke(); }
    ctx.globalAlpha = 1; const r = 80 + 200 * eo(clamp(k * 1.6)); spark(x, y, r * 1.5, t * 0.5, ORG); spark(x, y, r * 1.1, -t * 0.4, YEL); circ(x, y, r * 0.45, '#fff');
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, d0 = 120 + k * 480; ctx.globalAlpha = 1 - clamp(k); circ(x + Math.cos(a) * d0, y + Math.sin(a) * d0, 16 - k * 8, i % 2 ? YEL : PINK); } ctx.globalAlpha = 1; };
  const noSpeaker = (x, y, s, a = 1, t = 0) => { ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-70, -30); ctx.lineTo(-30, -30); ctx.lineTo(30, -80); ctx.lineTo(30, 80); ctx.lineTo(-30, 30); ctx.lineTo(-70, 30); ctx.closePath(); ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = RED; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 130, 0, TAU); ctx.moveTo(-92, -92); ctx.lineTo(92, 92); ctx.stroke(); ctx.restore(); };
  const bell = (x, y, s, ring) => { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(ring * 30) * 0.12 * (ring > 0 ? 1 : 0)); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-90, 60); ctx.quadraticCurveTo(-90, -110, 0, -110); ctx.quadraticCurveTo(90, -110, 90, 60); ctx.closePath(); ctx.fillStyle = YEL; ctx.fill(); rr(-110, 50, 220, 26, 12, ORG); circ(0, 95, 24, ORG); circ(0, -122, 16, ORG); ctx.restore(); };

  const AX = 540, AY = 880, SX = 540, SY = 470; // shared composition for the loop (S01 = S06)
  const ap = (lt) => 1 + 0.02 * Math.sin(lt * 4);

  // 0 hook: star explodes behind an astronaut, no sound
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'big star explodes, astronaut stares, crossed-out speaker',
      draw(lt, d, t) { sky(t, '#7fd6ff', '#c9a6ff'); planet(180, 1130, 120, '#ff8a1f', '#ffd23f', true); planet(930, 350, 90, '#35d07f', '#35d07f', false);
        blast(SX, SY, clamp((lt - 0.05) / 1.6), t);
        astro(AX, AY + bob(t, 8), 0.9, t, 0, 'o');
        noSpeaker(850, 820, 0.8, eo(seg(lt, 0.8, 1.1)));
        pill('BIGGEST EXPLOSION', 540, 240, 70, RED, '#fff', pop(lt, 0.05)); pill('ZERO SOUND', 540, 1320, 70, YEL, '#222', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.12, 'slam', { gain: 0.35 }); cue(st + 1.0, 'pop', { gain: 0.4 }); }

  // 1 sound needs air or water: bell rings, wave travels through dots
  { const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: 'bell rings, wave ripples through a field of air dots to a listening ear',
      draw(lt, d, t) { lin('#b7f5c8', '#7fd6ff'); dots(t, '#ffffff'); bell(210, 720, 1.2, lt);
        for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) { const x = 360 + c * 90, y = 560 + r * 90, ph = lt * 6 - c * 0.7; const off = Math.sin(ph) * 22 * clamp(1 - Math.abs(ph - 2) / 9) * (lt > 0.3 ? 1 : 0); circ(x + off, y, 18, c % 2 ? '#2f7bff' : '#12c2b3'); }
        txt('♪', 260 + (lt * 300) % 600, 980 - Math.sin(lt * 5) * 30, 120, '#fff', 0.9);
        pill('SOUND NEEDS', 540, 240, 76, BLUE, '#fff', pop(lt, 0.05)); pill('AIR OR WATER', 540, 1200, 70, YEL, '#222', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.5 }); cue(st + 0.9, 'pop', { gain: 0.3 }); }

  // 2 space is empty
  { const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'bell rings but only a few dots; the wave dies',
      draw(lt, d, t) { sky(t, '#9b8cff', '#ffb3e6'); bell(210, 720, 1.2, lt);
        for (let i = 0; i < 4; i++) { const x = 480 + i * 160 + Math.sin(t + i) * 10, y = 620 + hash(i + 3) * 300; circ(x, y, 14, '#ffffff'); }
        for (let i = 0; i < 3; i++) { const k = ((lt * 0.8 + i / 3) % 1); ctx.globalAlpha = (1 - k) * 0.7 * (1 - eo(seg(k, 0.1, 0.5))); ctx.lineWidth = 10; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(210, 720, 100 + k * 360, -0.8, 0.8); ctx.stroke(); } ctx.globalAlpha = 1;
        txt('...', 760 + bob(t, 6), 800, 200, '#fff', eo(seg(lt, 1.0, 1.4)));
        pill('SPACE IS EMPTY', 540, 240, 76, PUR, '#fff', pop(lt, 0.05)); pill('NOTHING TO CARRY IT', 540, 1200, 56, RED, '#fff', pop(lt, 1.0)); } });
    cue(st, 'whoosh'); cue(st + 0.4, 'pop', { gain: 0.4 }); cue(st + 1.0, 'thud', { gain: 0.3 }); }

  // 3 thin gas clouds, too deep
  { const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'pink gas cloud with very slow big waves, ear marked too deep',
      draw(lt, d, t) { lin('#ffd1f0', '#a58bff'); dots(t, '#fff');
        for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + t * 0.15; ctx.globalAlpha = 0.75; circ(540 + Math.cos(a) * 200, 760 + Math.sin(a) * 120, 130, i % 2 ? '#ff8fd0' : '#c78bff'); } ctx.globalAlpha = 1; circ(540, 760, 150, '#ffb3e6');
        for (let i = 0; i < 3; i++) { const k = ((lt * 0.35 + i / 3) % 1); ctx.globalAlpha = (1 - k) * 0.9; ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(540, 760, 260 + k * 380, 0, TAU); ctx.stroke(); } ctx.globalAlpha = 1;
        const e = pop(lt, 1.4); ctx.save(); ctx.translate(540, 1110); ctx.scale(e, e); ell(0, 0, 70, 90, '#ffd1a1'); ctx.lineWidth = 12; ctx.strokeStyle = '#e8a56d'; ctx.beginPath(); ctx.arc(10, -5, 36, 0, TAU * 0.75); ctx.stroke(); ctx.lineWidth = 18; ctx.strokeStyle = RED; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-110, -110); ctx.lineTo(110, 110); ctx.stroke(); ctx.restore();
        pill('THIN GAS CLOUDS', 540, 240, 70, ORG, '#fff', pop(lt, 0.05)); pill('TOO DEEP TO HEAR', 540, 1250, 62, BLUE, '#fff', pop(lt, 1.6)); } });
    cue(st, 'whoosh'); cue(st + 1.4, 'pop', { gain: 0.5 }); }

  // 4 black hole octaves
  { const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 780], zoom: 0.1, note: 'black hole with ripples, counter climbs to +57 octaves, headphones',
      draw(lt, d, t) { lin('#4b2bd6', '#c06bff'); for (let i = 0; i < 26; i++) { ctx.globalAlpha = 0.6; spark(hash(i + 1) * W, hash(i + 40) * 1300, 8 + hash(i + 9) * 12, i, '#fff'); } ctx.globalAlpha = 1;
        for (let i = 0; i < 5; i++) { const k = ((lt * 0.5 + i / 5) % 1); ctx.globalAlpha = (1 - k) * 0.8; ctx.lineWidth = 14; ctx.strokeStyle = [YEL, PINK, TEAL, ORG, '#fff'][i]; ctx.beginPath(); ctx.arc(540, 700, 150 + k * 420, 0, TAU); ctx.stroke(); } ctx.globalAlpha = 1;
        ctx.save(); ctx.translate(540, 700); ctx.rotate(t * 0.8); ctx.lineWidth = 26; ctx.strokeStyle = ORG; ctx.beginPath(); ctx.ellipse(0, 0, 190, 60, 0, 0, TAU); ctx.stroke(); ctx.restore(); circ(540, 700, 110, '#0b0720');
        const n = Math.round(57 * eio(seg(lt, 0.8, 3.6))); txt('+' + n, 540, 1040, 250, '#fff', eo(seg(lt, 0.6, 1.0)));
        txt('OCTAVES', 540, 1190, 100, YEL, eo(seg(lt, 0.9, 1.3)));
        pill('BLACK HOLE WAVES', 540, 240, 70, PINK, '#fff', pop(lt, 0.05)); pill('RAISED SO WE CAN LISTEN', 540, 1290, 44, '#fff', PUR, pop(lt, 3.4)); } });
    cue(st, 'whoosh'); cue(st + 0.8, 'zip', { gain: 0.4 }); cue(st + 3.6, 'pop', { gain: 0.5 }); }

  // 5 loop ending: same composition as S01, star swells right before the blast; follow pills last 2 s
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'same scene as hook: star swells, astronaut listens; follow pills at the end',
      draw(lt, d, t) { sky(t, '#7fd6ff', '#c9a6ff'); planet(180, 1130, 120, '#ff8a1f', '#ffd23f', true); planet(930, 350, 90, '#35d07f', '#35d07f', false);
        const sw = eio(clamp(lt / (d - 0.1))); const r = 50 + sw * 90; ctx.globalAlpha = 0.5; circ(SX, SY, r * 1.8, YEL); ctx.globalAlpha = 1; spark(SX, SY, r * 1.2, t * 0.5, ORG); spark(SX, SY, r * 0.8, -t * 0.4, YEL); circ(SX, SY, r * 0.35, '#fff');
        astro(AX, AY + bob(t, 8), 0.9, t, 1, 'o');
        const f = d - 2.0;
        if (lt < f) pill('LISTEN CLOSELY...', 540, 240, 66, PUR, '#fff', pop(lt, 0.2));
        else { pill('FOLLOW LEARN WHY!', 540, 250, 70, RED, '#fff', pop(lt, f)); pill('NEW FACT EVERY DAY', 540, 1320, 56, PUR, '#fff', pop(lt, f + 0.3)); } } });
    cue(st, 'whoosh'); cue(st + Math.max(0, 0.1), 'pop', { gain: 0.3 }); }

  return { shots: S, cues: CUES };
}

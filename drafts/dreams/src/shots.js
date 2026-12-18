// WHY DO WE FORGET OUR DREAMS (English): night-to-dawn, 7 shots.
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
  // kid: origin = head centre. mood: sleep | confused | happy | up
  const kid = (x, y, s, t, mood = 'sleep', rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot);
    ell(0, 0, 170, 160, '#ffd9b8'); ell(-175, 8, 26, 38, '#ffc79a'); ell(175, 8, 26, 38, '#ffc79a');
    ctx.fillStyle = '#6b3f26'; ctx.beginPath(); ctx.ellipse(0, -70, 178, 110, 0, Math.PI, TAU); ctx.fill(); circ(-130, -60, 44, '#6b3f26'); circ(130, -60, 44, '#6b3f26'); circ(0, -165, 36, '#6b3f26');
    ell(-105, 55, 28, 18, 'rgba(255,107,160,.55)'); ell(105, 55, 28, 18, 'rgba(255,107,160,.55)');
    ctx.lineCap = 'round'; ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 12;
    if (mood === 'sleep') { ctx.beginPath(); ctx.arc(-68, 0, 26, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(68, 0, 26, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 70, 22, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); }
    else { const ly = mood === 'confused' ? -10 : 0; circ(-68, ly, 22, '#2a1a12'); circ(68, ly, 22, '#2a1a12'); circ(-61, ly - 8, 7, '#fff'); circ(75, ly - 8, 7, '#fff');
      if (mood === 'confused') { ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-100, -50); ctx.lineTo(-40, -38); ctx.moveTo(100, -62); ctx.lineTo(40, -50); ctx.stroke(); ell(0, 80, 20, 14, '#a33'); }
      else { ctx.strokeStyle = '#a33'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 55, 40, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); } }
    ctx.restore(); };
  const room = (t, night = 1) => { lin(night ? '#1b2a6b' : '#ffd98a', night ? '#5a3fb0' : '#ffb6a0'); rr(60, 300, 300, 360, 24, night ? '#0d1647' : '#ffe9b8'); if (night) { circ(210, 480, 90, '#fff3b0'); circ(240, 460, 80, '#0d1647'); for (let i = 0; i < 4; i++) star(110 + hash(i) * 200, 360 + hash(i + 3) * 120, 10, t * 0.5 + i, '#fff3b0'); } else { circ(210, 480, 100, '#ffd23f'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.3; ctx.strokeStyle = 'rgba(255,210,63,.6)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(210 + Math.cos(a) * 125, 480 + Math.sin(a) * 125); ctx.lineTo(210 + Math.cos(a) * 165, 480 + Math.sin(a) * 165); ctx.stroke(); } } };
  const bed = (night = 1) => { rr(60, 1040, 960, 120, 30, '#8a5a3a'); rr(80, 940, 920, 150, 40, night ? '#7a4dff' : '#ff8fb8'); rr(110, 900, 260, 110, 50, '#fff'); };
  const bubble = (x, y, r, kind, a = 1, t = 0) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); circ(x, y, r, 'rgba(255,255,255,.92)'); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(122,77,255,.5)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
    if (kind === 0) star(x, y, r * 0.6, t, YEL); else if (kind === 1) heart(x, y, r * 0.5, RED); else if (kind === 2) circ(x, y, r * 0.45, BLUE); else if (kind === 3) { ell(x, y + r * 0.15, r * 0.55, r * 0.3, GRN); ell(x, y + r * 0.35, r * 0.6, r * 0.18, BLUE); } else { circ(x, y, r * 0.4, '#e8e0ff'); circ(x + r * 0.15, y - r * 0.05, r * 0.38, 'rgba(122,77,255,.9)'); } ctx.restore(); };
  const brain = (x, y, s, glow = 0, t = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    [[-110, -30, 120], [20, -70, 130], [120, -10, 115], [-60, 60, 110], [70, 70, 115], [-150, 40, 90], [150, 50, 85]].forEach(([dx, dy, r]) => circ(dx, dy, r, '#ff8fb8'));
    ctx.strokeStyle = '#e0508c'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-120 + i * 62, -10 + (i % 2) * 40, 40, 3.4, 5.6); ctx.stroke(); }
    // hippocampus: yellow seahorse-ish curve
    const p = 1 + 0.1 * Math.sin(t * 6); if (glow > 0) { ctx.globalAlpha = glow * 0.5; circ(10, 40, 120 * p, '#fff3a0'); ctx.globalAlpha = 1; }
    ctx.strokeStyle = glow > 0 ? YEL : '#ffcf3f'; ctx.lineWidth = 36 * (glow > 0 ? p : 1); ctx.beginPath(); ctx.moveTo(-60, 10); ctx.quadraticCurveTo(70, -30, 80, 60); ctx.quadraticCurveTo(80, 110, 20, 100); ctx.stroke(); circ(-60, 10, 26 * (glow > 0 ? p : 1), glow > 0 ? YEL : '#ffcf3f');
    ctx.restore(); };

  // 0 hook: kid asleep, dream bubbles with scenes float up
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'kid sleeping, dream bubbles rise',
      draw(lt, d, t) { room(t); bed(); kid(300, 900 + bob(t, 5, 2), 0.95, t, 'sleep', -0.12);
        for (let i = 0; i < 5; i++) { const k = clamp((lt - 0.15 * i) / 3); if (lt < 0.15 * i) continue; const x = 420 + i * 130 + Math.sin(t * 2 + i) * 24, y = lerp(740, 400 + (i % 2) * 130, eo(k)); bubble(x, y, 60 + i * 9, [3, 0, 1, 4, 3][i], 1, t); }
        ctx.fillStyle = '#fff'; ctx.font = '900 70px Inter'; ctx.textAlign = 'center'; ['z', 'Z', 'Z'].forEach((z, i) => { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 3 + i); ctx.fillText(z, 480 + i * 46, 760 - i * 70 + bob(t + i, 8, 3)); }); ctx.globalAlpha = 1;
        pill('AMAZING DREAM', 540, 230, 74, PUR, '#fff', pop(lt, 0.1)); } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.2 + i * 0.5, 'pop', { gain: 0.25 }); cue(st + Wd('forgotten', 0) - st, 'slam', { gain: 0.4 }); }

  // 1 here's why
  { const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.12, note: "big HERE'S WHY with a brain popping in",
      draw(lt, d, t) { lin('#2b1f8f', '#7a4dff'); dots(t, '#c9b6ff'); brain(540, 800, 1.6 * pop(lt, 0.1, 0.35), 0.5, t); pill("HERE'S WHY!", 540, 250, 92, YEL, '#222', pop(lt, 0.05)); } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.6 }); }

  // 2 brain creates dream experiences
  { const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.1, note: 'brain floating, sparks, dream bubbles pass',
      draw(lt, d, t) { lin('#16205e', '#4a35b8'); dots(t, '#8f7cff'); for (let i = 0; i < 14; i++) star(hash(i) * W, hash(i + 9) * 1300, 6 + hash(i + 3) * 8, t, 'rgba(255,243,176,' + (0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))) + ')');
        brain(540, 760 + bob(t, 10), 1.7, 0.6, t);
        for (let i = 0; i < 4; i++) { const k = ((lt * 0.35 + i / 4) % 1); bubble(lerp(120, 960, k), 420 + Math.sin(k * 7 + i) * 80 + (i % 2) * 560, 55, [3, 0, 1, 4][i], Math.sin(k * Math.PI), t); }
        pill('YOUR BRAIN', 540, 230, 80, YEL, '#222', pop(lt, 0.15)); pill('MAKES DREAMS', 540, 1200, 56, '#fff', PUR, pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); }

  // 3 not always stored: some bubbles fade, some go in a glass jar
  { const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 780], zoom: 0.1, note: 'bubbles fade; only a few drop into a memory jar',
      draw(lt, d, t) { lin('#16205e', '#6a3fb8'); dots(t, '#8f7cff');
        rr(660, 780, 300, 380, 40, 'rgba(255,255,255,.2)'); ctx.lineWidth = 8; ctx.strokeStyle = '#fff3b0'; ctx.beginPath(); ctx.roundRect(660, 780, 300, 380, 40); ctx.stroke(); rr(690, 740, 240, 50, 16, '#ffd23f');
        brain(330, 520 + bob(t, 8), 1.0, 0, t);
        for (let i = 0; i < 6; i++) { const k = clamp((lt - 0.2 - i * 0.28) / 1.6); if (lt < 0.2 + i * 0.28) continue; const keep = i === 1; const x = lerp(330, keep ? 810 : 330 + (i - 2.5) * 140, eio(k)), y = lerp(560, keep ? 1040 : 330 - (i % 3) * 40, eio(k)); bubble(x, y, 56, i % 5, keep ? 1 : 1 - Math.max(0, k - 0.3) / 0.7, t); }
        pill('LASTING MEMORIES?', 540, 230, 66, YEL, '#222', pop(lt, 0.1)); pill('NOT ALWAYS!', 540, 1210, 60, RED, '#fff', pop(lt, 1.4)); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'pop', { gain: 0.4 }); cue(st + 1.4, 'slam', { gain: 0.4 }); }

  // 4 wake up: distractions push bubbles away
  { const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 780], zoom: 0.1, note: 'morning; alarm clock, phone, thoughts push dream bubbles off screen',
      draw(lt, d, t) { room(t, 0); bed(0); kid(300, 900, 0.95, t, 'up', 0);
        const k = eio(seg(lt, 0.8, 3.2)); bubble(lerp(420, 1200, k), lerp(600, 300, k), 70, 0, 1 - k * 0.5, t); bubble(lerp(560, 1250, k), lerp(520, 420, k), 60, 3, 1 - k * 0.5, t);
        ctx.save(); ctx.translate(780 + Math.sin(t * 40) * 5, 560); circ(0, 0, 90, RED); circ(0, 0, 70, '#fff'); ctx.strokeStyle = '#222'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -45); ctx.moveTo(0, 0); ctx.lineTo(35, 15); ctx.stroke(); circ(-70, -80, 30, YEL); circ(70, -80, 30, YEL); ctx.restore();
        pill('NEW THOUGHTS', 390, 240, 58, ORG, '#fff', pop(lt, 0.2)); pill('DISTRACTIONS', 720, 350, 58, BLUE, '#fff', pop(lt, 1.2)); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'zip', { gain: 0.5 }); cue(st + 0.8, 'pop', { gain: 0.5 }); }

  // 5 confused kid, bubble turns to sparkles
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'confused kid, dream bubble dissolves to particles by morning',
      draw(lt, d, t) { room(t, 0); kid(540, 1040 + bob(t, 10, 2), 1.5, t, 'confused', Math.sin(t * 2) * 0.05);
        const k = clamp((lt - 1.2) / 2.2); if (k < 1) bubble(540, lerp(520, 400, k), 90 * (1 - k * 0.5), 3, 1 - k, t);
        for (let i = 0; i < 18; i++) { const a = hash(i) * TAU, r = 40 + k * 260 * hash(i + 4); ctx.globalAlpha = k > 0 ? clamp(1.2 - k) * 0.9 : 0; star(540 + Math.cos(a) * r, 450 - k * 150 + Math.sin(a) * r * 0.6, 12, t, '#ffd23f'); } ctx.globalAlpha = 1;
        pill('DISAPPEAR', 540, 230, 80, PUR, '#fff', pop(lt, 0.2)); pill('BY MORNING', 540, 360, 80, YEL, '#222', pop(lt, 0.7)); } });
    cue(st, 'whoosh'); cue(st + 1.2, 'pop', { gain: 0.4 }); cue(st + 2.0, 'zip', { gain: 0.3 }); }

  // 6 closer: navy and gold, one bubble becomes sparkles
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'navy gold finish, bubble to sparkles',
      draw(lt, d, t) { lin('#0d1647', '#2b3a9a'); dots(t, '#ffd23f'); kid(540, 1000, 1.2, t, 'happy');
        const k = clamp((lt - 0.8) / 1.4); bubble(540, lerp(560, 380, k), 80 * (1 - k * 0.4), 0, 1 - k * 0.6, t);
        for (let i = 0; i < 14; i++) { const a = hash(i) * TAU; ctx.globalAlpha = k * (1 - k * 0.3); star(540 + Math.cos(a) * 180 * k, 380 - 30 * k + Math.sin(a) * 120 * k, 14, t + i, '#ffd23f'); } ctx.globalAlpha = 1;
        pill('FOLLOW LEARN WHY!', 540, 230, 66, YEL, '#222', pop(lt, 0.2)); } });
    cue(st, 'whoosh'); cue(st + 0.8, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}

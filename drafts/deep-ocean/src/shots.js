// WHY IS THE DEEP OCEAN DARK (English, short-v3 loop ending): bright, 7 shots.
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
  const bob = (t, a = 10, f = 3) => Math.sin(t * f) * a;
  const bubbles = (t, n = 14, col = '#ffffff') => { for (let i = 0; i < n; i++) { const x = hash(i) * W, y = H - ((t * (60 + hash(i + 2) * 70) + hash(i + 5) * H) % H); ctx.globalAlpha = 0.35; circ(x + Math.sin(t + i) * 14, y, 8 + hash(i + 8) * 20, col); } ctx.globalAlpha = 1; };
  const txt = (s, x, y, size, fill, a = 1, rot = 0) => { ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = fill; ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * 0.08; ctx.strokeStyle = 'rgba(10,20,70,.4)'; ctx.lineJoin = 'round'; ctx.strokeText(s, 0, 0); ctx.fillText(s, 0, 0); ctx.restore(); };
  const seabed = (y) => { ell(200, y + 40, 420, 120, '#2a7d8f'); ell(860, y + 60, 460, 130, '#2f8c9a'); };
  // cute submarine: origin = body centre
  const sub = (x, y, s, t, beam = 1) => { ctx.save(); ctx.translate(x, y + bob(t, 10, 2)); ctx.scale(s, s);
    if (beam > 0) { ctx.save(); ctx.globalAlpha = 0.35 * beam; const g = ctx.createLinearGradient(190, 0, 760, 0); g.addColorStop(0, '#fff7b0'); g.addColorStop(1, 'rgba(255,247,176,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(190, -20); ctx.lineTo(760, -190); ctx.lineTo(760, 190); ctx.lineTo(190, 30); ctx.closePath(); ctx.fill(); ctx.restore(); }
    rr(-30, -200, 40, 90, 12, '#e8a900'); rr(-30, -215, 130, 28, 12, '#e8a900');
    ell(0, 0, 230, 125, YEL); ell(0, 60, 210, 55, '#f2b705');
    ctx.save(); ctx.translate(-250, 0); ctx.rotate(t * 9); ell(0, 0, 14, 80, '#c98f00'); ell(0, 0, 80, 14, '#c98f00'); ctx.restore();
    circ(60, -10, 70, '#fff'); circ(60, -10, 56, '#8fe3ff');
    circ(40, -18, 11, '#1a2a55'); circ(84, -18, 11, '#1a2a55'); circ(43, -22, 4, '#fff'); circ(87, -22, 4, '#fff');
    ctx.beginPath(); ctx.arc(62, 2, 20, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#a33'; ctx.lineWidth = 6; ctx.stroke();
    circ(-110, -10, 34, '#fff'); circ(-110, -10, 26, '#8fe3ff');
    ctx.restore(); };
  // glowing creature: a round fish with a light. origin = body centre
  const gfish = (x, y, s, t, col, dir = 1, a = 1, lure = true) => { ctx.save(); ctx.translate(x, y + bob(t, 12, 2.4 + (x % 3) * 0.2)); ctx.scale(s * dir, s); ctx.globalAlpha = a;
    K.glow(lure ? 90 : 0, lure ? -150 : 0, 240, col, 0.75);
    ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-170, -50 + Math.sin(t * 7) * 15); ctx.lineTo(-170, 50 - Math.sin(t * 7) * 15); ctx.closePath(); ctx.fillStyle = '#5b3fb5'; ctx.fill();
    ell(0, 0, 110, 85, '#6d4fd6'); ell(0, 30, 80, 40, '#8a6cf0'); circ(50, -15, 24, '#fff'); circ(56, -15, 12, '#1a1a40'); circ(60, -19, 4, '#fff');
    ctx.beginPath(); ctx.arc(70, 25, 24, 0.1 * Math.PI, 0.8 * Math.PI); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 6; ctx.stroke();
    if (lure) { ctx.strokeStyle = '#8a6cf0'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(30, -75); ctx.quadraticCurveTo(70, -170, 90, -150); ctx.stroke(); circ(90, -150, 22, '#fff'); circ(90, -150, 14, col); }
    for (let i = 0; i < 4; i++) circ(-50 + i * 38, 62, 7, col);
    ctx.restore(); };
  const jelly = (x, y, s, t, col, a = 1) => { ctx.save(); ctx.translate(x, y + bob(t, 16, 2)); ctx.scale(s, s * (1 + Math.sin(t * 3) * 0.05)); ctx.globalAlpha = a; K.glow(0, 0, 260, col, 0.7);
    ctx.beginPath(); ctx.arc(0, 0, 120, Math.PI, 0); ctx.quadraticCurveTo(100, 40, 0, 30); ctx.quadraticCurveTo(-100, 40, -120, 0); ctx.fillStyle = col; ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round'; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 40, 30); ctx.bezierCurveTo(i * 40 + Math.sin(t * 3 + i) * 30, 100, i * 40 - Math.sin(t * 3 + i) * 30, 170, i * 40 + Math.sin(t * 3 + i + 1) * 20, 240); ctx.stroke(); }
    circ(-40, -30, 14, '#1a1a40'); circ(40, -30, 14, '#1a1a40'); circ(-36, -34, 5, '#fff'); circ(44, -34, 5, '#fff');
    ctx.beginPath(); ctx.arc(0, -8, 20, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#1a1a40'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); };
  const sun = (x, y, r, t, a = 1) => { ctx.save(); ctx.globalAlpha = a; K.glow(x, y, r * 3, YEL, 0.8); ctx.translate(x, y); ctx.rotate(t * 0.4); ctx.fillStyle = '#ffb703'; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(r * 1.1, -16); ctx.lineTo(r * 1.6, 0); ctx.lineTo(r * 1.1, 16); ctx.fill(); } ctx.restore(); circ(x, y, r, YEL); circ(x - r * 0.3, y - r * 0.1, r * 0.1, '#7a4a00'); circ(x + r * 0.3, y - r * 0.1, r * 0.1, '#7a4a00'); ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x, y + r * 0.1, r * 0.35, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#a33'; ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); };

  // scene shared by shot 0 and the final shot (loop): sub at the same spot
  const subScene = (lt, t, finale) => {
    lin('#4fc3ff', '#12307f'); bubbles(t, 16, '#cfefff'); seabed(1450);
    if (finale) { gfish(220, 560, 0.7, t, '#7dffd4', 1); gfish(880, 1000, 0.65, t, '#ffe066', -1); jelly(860, 480, 0.55, t, '#ff9be8'); jelly(180, 1050, 0.5, t, '#9bd1ff'); }
    sub(430, 830, 1.15, t, finale ? 1 : 1);
  };

  // 0 hook: sub dives, no sunlight
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'yellow sub dives past bubbles, NO SUNLIGHT pill',
      draw(lt, d, t) { subScene(lt, t, false); sun(900, 330, 70, t, clamp(1 - lt * 0.35));
        pill('NO SUNLIGHT!', 540, 250, 92, RED, '#fff', pop(lt, 0.05)); pill('DEEP IN THE OCEAN', 540, 1200, 56, YEL, '#222', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'bubbles', { dur: 1.8, gain: 0.35 }); }

  // 1 depth meter to 1,000 m
  { const st = cut(1), k = Wd('thousand', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: 'depth counter 0 to 1000 m, background turns pitch black',
      draw(lt, d, t) { const p = eio(seg(lt, 0.1, 2.0)); lin(`rgb(${lerp(79, 5, p) | 0},${lerp(195, 8, p) | 0},${lerp(255, 30, p) | 0})`, `rgb(${lerp(18, 2, p) | 0},${lerp(48, 3, p) | 0},${lerp(127, 15, p) | 0})`); bubbles(t, 10, '#9fd8ff');
        txt(Math.round(1000 * p).toLocaleString('en-US'), 540, 700, 300, '#fff', 1); txt('METERS', 540, 920, 120, YEL, eo(seg(lt, 0.3, 0.7)));
        ctx.save(); ctx.globalAlpha = 0.9; rr(500, 1030, 80, 160 * p + 10, 40, '#ffffff'); ctx.restore();
        pill('PITCH BLACK', 540, 250, 88, '#1b1f4a', '#fff', pop(lt, 1.7)); pill('BELOW 1,000 m', 540, 1200, 54, BLUE, '#fff', pop(lt, k)); } });
    cue(st, 'whoosh'); cue(st + 0.1, 'zip', { gain: 0.35 }); cue(st + 2.0, 'thud', { gain: 0.4 }); }

  // 2 light fades by 200 m
  { const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'sun at top, light rays fade out by 200 m marker',
      draw(lt, d, t) { lin('#8fe3ff', '#0b1b55'); bubbles(t, 10, '#cfefff');
        sun(540, 400, 80, t, 1);
        for (let i = -2; i <= 2; i++) { ctx.save(); const g = ctx.createLinearGradient(0, 500, 0, 1150); g.addColorStop(0, 'rgba(255,245,160,.75)'); g.addColorStop(0.55, 'rgba(255,245,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(540 + i * 50, 480); ctx.lineTo(540 + i * 170, 1150); ctx.lineTo(540 + i * 170 + 130, 1150); ctx.lineTo(540 + i * 50 + 40, 480); ctx.fill(); ctx.restore(); }
        const m = eo(seg(lt, 0.9, 1.3)); ctx.save(); ctx.globalAlpha = m; ctx.setLineDash([24, 18]); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(80, 860); ctx.lineTo(1000, 860); ctx.stroke(); ctx.restore();
        txt('200 m', 800, 810, 90, '#fff', m);
        pill('LIGHT FADES FAST', 540, 250, 70, ORG, '#fff', pop(lt, 0.1)); pill('ALMOST NONE LEFT', 540, 1200, 56, PINK, '#fff', pop(lt, 1.7)); } });
    cue(st, 'whoosh'); cue(st + 0.9, 'pop', { gain: 0.4 }); }

  // 3 animals make own light
  { const st = cut(3), on = 0.9;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.12, note: 'dark water, cute anglerfish lights its lure',
      draw(lt, d, t) { lin('#0a1240', '#02051c'); bubbles(t, 12, '#6fa8ff'); const a = eo(seg(lt, on - 0.2, on + 0.4));
        gfish(540, 820, 1.7, t, '#7dffd4', 1, 1, true); ctx.save(); ctx.globalAlpha = 1 - a * 0.85; ctx.fillStyle = '#02051c'; ctx.fillRect(0, 0, W, H); ctx.restore();
        gfish(540, 820, 1.7, t, '#7dffd4', 1, a, true);
        pill('THEIR OWN LIGHT', 540, 250, 78, TEAL, '#fff', pop(lt, 0.7)); pill('ANIMALS GLOW!', 540, 1200, 62, YEL, '#222', pop(lt, 1.3)); } });
    cue(st, 'whoosh'); cue(st + on, 'sparkle', { dur: 0.8, gain: 0.4 }); }

  // 4 three quarters could glow
  { const st = cut(4), three = Wd('three', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'four fish, three light up: about 3 in 4',
      draw(lt, d, t) { lin('#1d2f8f', '#080f45'); bubbles(t, 10, '#7fb0ff');
        const cols = ['#7dffd4', '#ffe066', '#ff9be8', null];
        for (let i = 0; i < 4; i++) { const x = 290 + (i % 2) * 500, y = 560 + Math.floor(i / 2) * 400, on = i < 3 && lt > three + i * 0.35 - 0.2;
          if (on) K.glow(x, y, 260, cols[i], 0.7); ctx.save(); ctx.globalAlpha = on || i === 3 ? 1 : 0.55; ctx.translate(x, y + bob(t, 10, 2 + i * 0.3)); ctx.scale(0.8, 0.8);
          ell(0, 0, 110, 85, on ? cols[i] : '#4d5aa8'); ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-165, -45); ctx.lineTo(-165, 45); ctx.closePath(); ctx.fillStyle = on ? cols[i] : '#4d5aa8'; ctx.fill();
          circ(50, -15, 22, '#fff'); circ(56, -15, 11, '#1a1a40'); ctx.beginPath(); ctx.arc(68, 25, 20, 0.1 * Math.PI, 0.8 * Math.PI); ctx.strokeStyle = '#1a1a40'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
        pill('ABOUT 3 IN 4', 540, 250, 92, GRN, '#fff', pop(lt, 0.1)); pill('COULD GLOW', 540, 1200, 62, YEL, '#222', pop(lt, three)); } });
    cue(st, 'whoosh'); for (let i = 0; i < 3; i++) cue(st + three + i * 0.35 - 0.2, 'sparkle', { dur: 0.4, gain: 0.35 }); }

  // 5 flash to find food, hide, scare
  { const st = cut(5), w1 = Wd('food', 5) - st, w2 = Wd('hide', 5) - st, w3 = Wd('scare', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'jellyfish flashes rings on find food / hide / scare',
      draw(lt, d, t) { lin('#2b1a7a', '#0a0a3a'); bubbles(t, 10, '#b79bff');
        const flash = Math.max(...[w1, w2, w3].map((w) => (lt > w && lt < w + 0.5 ? 1 - (lt - w) / 0.5 : 0)));
        jelly(540, 760, 1.5, t, '#ff9be8');
        for (const w of [w1, w2, w3]) if (lt > w && lt < w + 0.7) { const k = (lt - w) / 0.7; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(540, 760, 150 + k * 420, 0, TAU); ctx.stroke(); ctx.restore(); }
        ctx.save(); ctx.globalAlpha = flash * 0.3; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore();
        pill('FLASH!', 540, 250, 90, PINK, '#fff', pop(lt, 0.05));
        if (lt >= w1 && lt < w2) pill('FIND FOOD', 540, 1200, 66, GRN, '#fff', pop(lt, w1)); else if (lt >= w2 && lt < w3) pill('HIDE', 540, 1200, 66, BLUE, '#fff', pop(lt, w2)); else if (lt >= w3) pill('SCARE ENEMIES', 540, 1200, 66, RED, '#fff', pop(lt, w3)); } });
    cue(st, 'whoosh'); for (const w of [w1, w2, w3]) cue(st + w, 'pop', { gain: 0.5 }); }

  // 6 loop ending: same scene as the opening, now full of lights, with the follow pills at the end
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'same sub spot as the opening, glowing friends, follow pills',
      draw(lt, d, t) { subScene(lt, t, true); const f = lt > d - 2.2;
        pill('FOLLOW LEARN WHY!', 540, 250, 72, RED, '#fff', f ? pop(lt, d - 2.2) : 0); pill('NEW FACT EVERY DAY', 540, 1200, 52, PUR, '#fff', f ? pop(lt, d - 1.8) : 0); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'sparkle', { dur: 1.0, gain: 0.35 }); cue(Math.max(st, T.dur - 2.2), 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}

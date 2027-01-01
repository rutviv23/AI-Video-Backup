// WHY YOU SEE FACES IN EVERYTHING (face pareidolia; English, short-v3 loop ending): bright, 6 shots.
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

  // power outlet: origin = plate centre. look 0..1 wide-eyed, face = draw the eyes/mouth look or just slots/hole
  const outlet = (x, y, s, look = 0, mouth = 'o', tilt = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
    rr(-230, -290, 460, 600, 70, 'rgba(60,20,90,.22)'); ctx.translate(0, -10);
    rr(-230, -300, 460, 600, 70, '#fffaf0'); rr(-200, -270, 400, 540, 52, '#f1e7d2');
    for (const [a, b] of [[-150, -225], [150, -225], [-150, 225], [150, 225]]) circ(a, b, 13, '#b9ab8d');
    const w = 1 + look * 0.25; rr(-108 - 18 * w / 2, -140, 36 * w, 170 * w, 18, '#2a1a22'); rr(108 - 18 * w / 2, -140, 36 * w, 170 * w, 18, '#2a1a22');
    if (look > 0.05) { circ(-108, -60, 8 * look, '#fff'); circ(108, -60, 8 * look, '#fff'); }
    if (mouth === 'smile') { ctx.beginPath(); ctx.arc(0, 60, 80, 0.1 * Math.PI, 0.9 * Math.PI); ctx.closePath(); ctx.fillStyle = '#2a1a22'; ctx.fill(); ell(0, 128, 32, 14, '#ff6b8b'); }
    else circ(0, 120, 52, '#2a1a22');
    ctx.restore(); };

  // objects that look like faces (origin = centre)
  const house = (x, y, s, mood) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-210, -30); ctx.lineTo(0, -230); ctx.lineTo(210, -30); ctx.closePath(); ctx.fillStyle = RED; ctx.fill();
    rr(-170, -30, 340, 250, 16, '#ffe9b0'); rr(-120, 10, 70, 80, 10, '#7fd4ff'); rr(50, 10, 70, 80, 10, '#7fd4ff'); rr(-40, 110, 80, 110, 14, '#8a4b36');
    if (mood < 0) { stroke('#3b2314', 14); ctx.beginPath(); ctx.moveTo(-135, -5); ctx.lineTo(-35, 28); ctx.moveTo(135, -5); ctx.lineTo(35, 28); ctx.stroke(); }
    ctx.restore(); };
  const car = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(-240, -20, 480, 170, 60, ORG); rr(-160, -120, 320, 120, 50, '#ffb45c'); rr(-130, -100, 260, 90, 34, '#a8e6ff');
    circ(-150, 40, 50, '#fff7d1'); circ(150, 40, 50, '#fff7d1'); circ(-150, 40, 22, '#2a1a22'); circ(150, 40, 22, '#2a1a22');
    rr(-110, 100, 220, 26, 13, '#2a1a22'); circ(-200, 160, 42, '#2a1a22'); circ(200, 160, 42, '#2a1a22');
    ctx.restore(); };
  const toaster = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(-200, -110, 400, 240, 70, '#cfd8e6'); rr(-200, -110, 400, 90, 70, '#e7eef8'); rr(-130, -150, 100, 44, 12, '#2a1a22'); rr(30, -150, 100, 44, 12, '#2a1a22');
    circ(-70, 20, 34, '#2a1a22'); circ(70, 20, 34, '#2a1a22'); circ(-60, 10, 10, '#fff'); circ(80, 10, 10, '#fff'); ctx.beginPath(); ctx.arc(0, 50, 60, 0.15 * Math.PI, 0.85 * Math.PI); stroke('#2a1a22', 14); ctx.stroke();
    ctx.restore(); };

  // shared opening / closing composition: one outlet face on a sunny sky, eyes widen and it smiles
  const openScene = (lt, t, finale, d0 = 99) => { lin('#ffe066', '#ff9ec7'); dots(t, '#ffffff');
    const hit = finale ? 0.15 : 0.5, lk = eo(seg(lt, hit, hit + 0.25));
    for (let i = 0; i < 3; i++) { const k = ((t * 0.5 + i / 3) % 1); ctx.save(); ctx.globalAlpha = (1 - k) * 0.6 * lk; stroke('#fff', 10); ctx.beginPath(); ctx.arc(540, 800, 300 + k * 200, 0, TAU); ctx.stroke(); ctx.restore(); }
    outlet(540, 800 + bob(t, 8), 1.25, lk, lk > 0.5 ? 'smile' : 'o', bob(t, 0.03, 2.5));
    if (!finale || lt < d0 - 2.3) pill('A FACE?!', 540, 260, 96, RED, '#fff', pop(lt, finale ? 0.0 : 0.05));
    if (!finale || lt < d0 - 2.3) pill("IT'S AN OUTLET", 540, 1225, 62, PUR, '#fff', pop(lt, finale ? 0.4 : 0.9)); };

  // 0 hook
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'outlet wakes up: eyes widen, smiles',
      draw(lt, d, t) { openScene(lt, t, false); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'pop', { gain: 0.5 }); cue(st + 1.5, 'sparkle', { gain: 0.3, dur: 0.6 }); }

  // 1 two slots and a hole
  { const st = cut(1), sl = Wd('slots', 1) - st, ho = Wd('hole', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: 'plain outlet, rings circle two slots and a hole',
      draw(lt, d, t) { lin('#8fe3ff', '#b69cff'); dots(t, '#ffffff');
        outlet(540, 860, 1.4, 0, 'o', 0);
        const a1 = pop(lt, sl, 0.3), a2 = pop(lt, ho, 0.3);
        if (lt > sl) { stroke(YEL, 12); for (const sx of [-108, 108]) { ctx.beginPath(); ctx.ellipse(540 + sx * 1.4, 830, 55 * a1, 150 * a1, 0, 0, TAU); ctx.stroke(); } }
        if (lt > ho) { stroke(YEL, 12); ctx.beginPath(); ctx.arc(540, 1000, 90 * a2, 0, TAU); ctx.stroke(); }
        pill('TWO SLOTS', 540, 250, 84, BLUE, '#fff', pop(lt, 0.1)); pill('+ ONE HOLE', 540, 1260, 72, ORG, '#fff', pop(lt, ho)); } });
    cue(st, 'whoosh'); cue(st + sl, 'pop', { gain: 0.5 }); cue(st + ho, 'pop', { gain: 0.5 }); }

  // 2 shortcut: two eyes above a mouth
  { const st = cut(2), ey = Wd('eyes', 2) - st, mo = Wd('mouth', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'dashed face template fills in; house, car, toaster appear below',
      draw(lt, d, t) { lin('#b7f5c8', '#3fd1b0'); dots(t, '#eafff4');
        const e = pop(lt, ey, 0.3), m = pop(lt, mo, 0.3);
        ctx.save(); ctx.translate(540, 760); circ(0, 0, 310, 'rgba(255,255,255,.55)'); stroke('#fff', 12); ctx.setLineDash([26, 22]); ctx.beginPath(); ctx.arc(0, 0, 310, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
        circ(-105, -55, 48 * e, PUR); circ(105, -55, 48 * e, PUR); circ(-95, -68, 13 * e, '#fff'); circ(115, -68, 13 * e, '#fff');
        stroke(PUR, 30 * m); ctx.beginPath(); ctx.arc(0, 40, 140 * m, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke(); ctx.restore();
        const ok = eo(seg(lt, mo + 0.4, mo + 0.9)); ctx.save(); ctx.globalAlpha = ok;
        house(190, 1150 + bob(t, 6, 3), 0.34, 1); car(540, 1130 + bob(t + 1, 6, 3), 0.34); toaster(890, 1150 + bob(t + 2, 6, 3), 0.34); ctx.restore();
        pill('2 EYES + A MOUTH', 540, 250, 76, PUR, '#fff', pop(lt, 0.1)); pill('BRAIN SHORTCUT', 540, 1300, 60, YEL, '#222', pop(lt, mo)); } });
    cue(st, 'whoosh'); cue(st + ey, 'pop', { gain: 0.5 }); cue(st + mo, 'pop', { gain: 0.5 }); cue(st + mo + 0.5, 'sparkle', { gain: 0.3, dur: 0.6 }); }

  // 3 pareidolia and mood
  { const st = cut(3), pa = Wd('pareidolia', 3) - st, md = Wd('mood', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'grumpy house, happy car, surprised toaster with mood pills',
      draw(lt, d, t) { lin('#ffb3e6', '#ffd36e'); dots(t, '#fff');
        const sc = (i) => pop(lt, 0.1 + i * 0.12, 0.28);
        ctx.save(); ctx.translate(250, 720); ctx.scale(sc(0), sc(0)); house(0, 0, 0.95, -1); ctx.restore();
        ctx.save(); ctx.translate(790, 790 + bob(t, 6)); ctx.scale(sc(1), sc(1)); car(0, 0, 0.8); ctx.restore();
        ctx.save(); ctx.translate(540, 1080); ctx.scale(sc(2), sc(2)); toaster(0, 0, 0.7); ctx.restore();
        if (lt > md) { pill('GRUMPY', 250, 960, 50, RED, '#fff', pop(lt, md)); pill('HAPPY', 790, 960, 50, GRN, '#fff', pop(lt, md + 0.2)); pill('SURPRISED', 540, 1290, 50, BLUE, '#fff', pop(lt, md + 0.4)); }
        pill('FACE PAREIDOLIA', 540, 250, 72, PUR, '#fff', pop(lt, Math.min(pa, 0.2))); } });
    cue(st, 'whoosh'); cue(st + pa, 'pop', { gain: 0.5 }); cue(st + md, 'pop', { gain: 0.4 }); cue(st + md + 0.2, 'pop', { gain: 0.3 }); cue(st + md + 0.4, 'pop', { gain: 0.3 }); }

  // 4 missing a real face is worse
  { const st = cut(4), ms = Wd('missing', 4) - st, fk = Wd('fake', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'see-saw: missed real face tips heavy side, fake face is light',
      draw(lt, d, t) { lin('#ffe066', '#ff9a7a'); dots(t, '#fff3b0');
        const tilt = 0.13 * eio(seg(lt, ms - 0.1, ms + 0.6));
        ctx.save(); ctx.translate(540, 900); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, 210); ctx.lineTo(90, 210); ctx.closePath(); ctx.fillStyle = '#5a36c9'; ctx.fill();
        ctx.rotate(-tilt); rr(-440, -14, 880, 28, 14, '#7a4dff');
        ctx.save(); ctx.translate(-330, -14); circ(0, -140, 130, '#ffd6b0'); circ(-45, -155, 15, '#2a1a12'); circ(45, -155, 15, '#2a1a12'); stroke('#2a1a12', 10); ctx.beginPath(); ctx.arc(0, -120, 45, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.translate(330, -14); rr(-110, -170, 220, 140, 40, '#f1e7d2'); circ(-40, -110, 12, '#2a1a22'); circ(40, -110, 12, '#2a1a22'); ctx.restore(); ctx.restore();
        pill('MISSED', 330, 1250, 44, RED, '#fff', pop(lt, ms)); pill('FAKE', 760, 1250, 44, GRN, '#fff', pop(lt, fk));
        pill('SAFER TO SPOT', 540, 250, 80, RED, '#fff', pop(lt, 0.1)); } });
    cue(st, 'whoosh'); cue(st + ms, 'thud', { gain: 0.5 }); cue(st + fk, 'pop', { gain: 0.5 }); }

  // 5 loop ending: same composition as the opening
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'same outlet as the opening, follow pills in the last 2 s',
      draw(lt, d, t) { openScene(lt, t, true, d);
        const fa = d - 2.3; for (let i = 0; i < 3; i++) { const k = ((lt * 0.7 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 1 - k; heart(240 + i * 300, 1100 - k * 400, 34, RED); ctx.restore(); }
        if (lt > fa) { pill('FOLLOW LEARN WHY!', 540, 330, 66, RED, '#fff', pop(lt, fa)); pill('NEW FACT EVERY DAY', 540, 1240, 50, PUR, '#fff', pop(lt, fa + 0.3)); } } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}

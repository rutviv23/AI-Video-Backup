// WHY DO DOGS TILT THEIR HEADS (English, short-v3 loop ending): bright, 7 shots.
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

  // dog: origin = head centre. tilt = radians of head tilt, body stays. fur colour param
  const dog = (x, y, s, tilt, fur = '#e9a15b', ear = '#a8602a', mood = 'smile', t = 0, listen = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ell(0, 330, 150, 190, fur); ell(-70, 500, 46, 30, '#fff'); ell(70, 500, 46, 30, '#fff'); ell(0, 380, 80, 120, '#fff3e0');
    ctx.save(); ctx.rotate(tilt);
    ell(-175, -10 + 40, 60, 130, ear, 0.25 + listen * 0.1); ell(175, -10 + 40, 60, 130, ear, -0.25 - listen * 0.1);
    ell(0, 0, 185, 170, fur); ell(0, 70, 105, 85, '#fff3e0'); ell(-40, -120, 40, 55, '#fff3e0', 0.3);
    circ(-70, -20, 26, '#2a1a12'); circ(70, -20, 26, '#2a1a12'); circ(-62, -29, 9, '#fff'); circ(78, -29, 9, '#fff');
    ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-100, -64); ctx.lineTo(-45, -82 - listen * 14); ctx.moveTo(100, -64); ctx.lineTo(45, -82 - listen * 14); ctx.stroke();
    ell(0, 35, 40, 28, '#2a1a12'); ell(-10, 28, 12, 7, '#7a6a60');
    ctx.beginPath(); ctx.moveTo(0, 62); ctx.lineTo(0, 85); ctx.stroke();
    if (mood === 'smile') { ctx.beginPath(); ctx.arc(-24, 85, 26, 0.05 * Math.PI, 0.95 * Math.PI); ctx.arc(24, 85, 26, 0.05 * Math.PI, 0.95 * Math.PI); ctx.stroke(); ell(0, 130 + Math.sin(t * 6) * 3, 24, 30, '#ff6b8b'); } else { ctx.beginPath(); ctx.moveTo(-30, 100); ctx.lineTo(30, 100); ctx.stroke(); }
    ell(-105, 60, 26, 16, 'rgba(255,107,160,.5)'); ell(105, 60, 26, 16, 'rgba(255,107,160,.5)');
    ctx.restore(); ctx.restore(); };
  // smooth repeating tilt that eases to one side, holds, returns
  const tiltAt = (lt, side = 1, per = 1.6) => { const k = (lt % per) / per; const a = k < 0.2 ? eo(k / 0.2) : k < 0.7 ? 1 : 1 - eo((k - 0.7) / 0.3); return a * 0.38 * side; };
  const miniDog = (x, y, s, fur, ear, gold) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (gold) { circ(0, 0, 70, 'rgba(255,255,255,.9)'); } ell(-52, 8, 20, 42, ear, 0.25); ell(52, 8, 20, 42, ear, -0.25); ell(0, 0, 50, 46, fur); ell(0, 20, 28, 22, '#fff3e0'); circ(-17, -7, 6, '#2a1a12'); circ(17, -7, 6, '#2a1a12'); ell(0, 10, 10, 7, '#2a1a12'); ctx.restore(); };
  const pawBubble = (word, x, y, r, a, rot = 0) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); circ(x, y, r, '#fff'); ctx.lineWidth = 8; ctx.strokeStyle = PUR; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore(); txt(word, x, y, r * 0.5, PUR, a, rot); };
  // shared opening / closing composition
  const openScene = (lt, t, finale) => { lin('#8fe3ff', '#c9b6ff'); dots(t, '#ffffff');
    const tl = tiltAt(lt + 0.35, 1, 1.5);
    dog(540, 930 + bob(t, 6), 1.5, tl, '#e9a15b', '#a8602a', 'smile', t, tl > 0.2 ? 1 : 0);
    const words = ['BALL', 'TOY', 'SIT', 'WALK'];
    for (let i = 0; i < 4; i++) { const k = (((lt * 0.5) + i / 4) % 1); const dir = i % 2 ? 1 : -1; pawBubble(words[i], 540 + dir * (330 + (i > 1 ? 30 : 0)), 700 - k * 260 + (i > 1 ? 150 : 0), 78, Math.sin(k * Math.PI) * 1.2, dir * 0.15); }
    txt('?', 880, 560 + bob(t, 10, 4), 220, '#fff', tl > 0.1 ? 1 : 0.4, 0.2);
    pill('HEAD TILT', 540, 250, 92, RED, '#fff', pop(lt, finale ? 0.0 : 0.05));
    if (!finale) pill('KNOWS WORDS?', 540, 1200, 62, YEL, '#222', pop(lt, 0.8)); };

  // 0 hook
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'dog tilts head, word bubbles float up, pills',
      draw(lt, d, t) { openScene(lt, t, false); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'pop', { gain: 0.45 }); cue(st + 1.7, 'pop', { gain: 0.35 }); }

  // 1 forty dogs, seven gold
  { const st = cut(1), sv = Wd('seven', 1) - st, fo = Wd('forty', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: '40 mini dogs in a grid, 7 light up gold',
      draw(lt, d, t) { lin('#ffe066', '#ffb36b'); dots(t, '#fff3b0');
        const gold = new Set([3, 11, 14, 22, 27, 33, 38]);
        for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) { const i = r * 8 + c; const a = pop(lt, 0.1 + i * 0.02, 0.22); const g = gold.has(i) && lt > sv; const cols = [['#e9a15b', '#a8602a'], ['#c9c2b8', '#8a8378'], ['#6b4a35', '#3e2a1d'], ['#f3d9a4', '#c9a15b']][i % 4];
          const k = g ? 1 + 0.25 * Math.sin((lt - sv) * 8 + i) * Math.exp(-(lt - sv) * 1.2) : 1; miniDog(100 + c * 125, 440 + r * 150 + (g ? -6 : 0), 0.9 * a * k, cols[0], cols[1], g); if (g) star(100 + c * 125 + 40, 440 + r * 150 - 50, 22, t * 2, '#fff'); }
        pill('40 DOGS', 540, 240, 90, ORG, '#fff', pop(lt, 0.1)); pill('7 KNEW TOY NAMES', 540, 1220, 56, PUR, '#fff', pop(lt, sv)); } });
    cue(st, 'whoosh'); cue(st + fo, 'pop', { gain: 0.4 }); cue(st + sv, 'zip', { gain: 0.5 }); }

  // 2 43 percent
  { const st = cut(2), hf = Wd('half', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'big 43% counter, smart dog tilting',
      draw(lt, d, t) { lin('#b7f5c8', '#3fd1b0'); dots(t, '#eafff4');
        const n = Math.round(43 * eio(seg(lt, 0.2, 1.6))); txt(n + '%', 540, 520, 330, '#fff', 1);
        dog(540, 1020 + bob(t, 6), 1.0, tiltAt(lt, -1, 1.3), '#2b2b2b', '#111', 'smile', t, 1);
        star(180, 800, 60, t * 1.5, YEL); star(900, 740, 50, -t * 1.5, YEL);
        pill('THE 7 SMART DOGS', 540, 250, 66, RED, '#fff', pop(lt, 0.05)); pill('ALMOST HALF!', 540, 1250, 70, YEL, '#222', pop(lt, hf)); } });
    cue(st, 'whoosh'); cue(st + 1.6, 'pop', { gain: 0.5 }); }

  // 3 2 percent
  { const st = cut(3), tw = Wd('two', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'regular dog stares straight, 2% tiny',
      draw(lt, d, t) { lin('#ffb3e6', '#a58bff'); dots(t, '#fff');
        const n = Math.round(2 * eio(seg(lt, tw, tw + 0.3))); txt(n + '%', 540, 520, 330, '#fff', 1);
        dog(540, 1020 + bob(t, 6), 1.0, 0, '#d9b98a', '#9c7a4d', 'flat', t, 0);
        txt('hmm', 840, 780, 80, '#fff', 0.8 + Math.sin(t * 4) * 0.2, 0.15);
        pill('REGULAR DOGS', 540, 250, 76, BLUE, '#fff', pop(lt, 0.05)); pill('ONLY A TINY BIT', 540, 1250, 60, ORG, '#fff', pop(lt, tw)); } });
    cue(st, 'whoosh'); cue(st + tw + 0.2, 'pop', { gain: 0.4 }); }

  // 4 own side
  { const st = cut(4), fv = Wd('favorite', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'two dogs, one tilts left one tilts right',
      draw(lt, d, t) { lin('#7ff0d9', '#6fb1ff'); dots(t, '#ffffff');
        dog(290, 960 + bob(t, 8, 3), 0.85, tiltAt(lt, -1, 1.5), '#e9a15b', '#a8602a', 'smile', t, 1);
        dog(790, 960 + bob(t, 8, 3.4), 0.85, tiltAt(lt + 0.4, 1, 1.5), '#f3e9d8', '#c9a15b', 'smile', t, 1);
        pill('LEFT', 290, 600, 56, GRN, '#fff', pop(lt, fv)); pill('RIGHT', 790, 600, 56, PINK, '#fff', pop(lt, fv + 0.2));
        pill('EACH DOG HAS A SIDE', 540, 250, 62, PUR, '#fff', pop(lt, 0.1)); pill('ITS FAVORITE!', 540, 1250, 64, YEL, '#222', pop(lt, fv)); } });
    cue(st, 'whoosh'); cue(st + fv, 'pop', { gain: 0.5 }); cue(st + fv + 0.2, 'pop', { gain: 0.4 }); }

  // 5 mystery
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'giant question mark, puzzled dog',
      draw(lt, d, t) { lin('#ffe066', '#ff7eb6'); dots(t, '#fff3b0');
        txt('?', 540 + bob(t, 6), 600, 800, '#fff', eo(seg(lt, 0.1, 0.6)));
        dog(540, 1060 + bob(t, 10, 3), 0.85, tiltAt(lt, 1, 1.2), '#e9a15b', '#a8602a', 'flat', t, 0);
        pill('SCIENTISTS', 540, 250, 80, PUR, '#fff', pop(lt, 0.1)); pill('STILL NOT SURE', 540, 1260, 60, RED, '#fff', pop(lt, 0.7)); } });
    cue(st, 'whoosh'); cue(st + 0.7, 'pop', { gain: 0.5 }); }

  // 6 loop ending: same composition as the opening
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'same dog as the opening, ears perk, follow pills in the last 2 s',
      draw(lt, d, t) { openScene(lt, t, true);
        const fa = d - 2.3; for (let i = 0; i < 3; i++) { const k = ((lt * 0.7 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 1 - k; heart(240 + i * 300, 1100 - k * 400, 34, RED); ctx.restore(); }
        if (lt > fa) { pill('FOLLOW LEARN WHY!', 540, 400, 66, RED, '#fff', pop(lt, fa)); pill('NEW FACT EVERY DAY', 540, 1190, 50, PUR, '#fff', pop(lt, fa + 0.3)); } } });
    cue(st, 'whoosh'); cue(st + 0.6, 'pop', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}

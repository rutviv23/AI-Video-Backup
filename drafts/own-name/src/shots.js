// WHY YOU HEAR YOUR OWN NAME IN A CROWD (English, short-v3 loop ending): bright, 7 shots.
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


  const SKIN = ['#ffd6b0', '#e8b48a', '#a96f48', '#f6c9a0'], HAIR = ['#3b2314', '#1c1c1c', '#c0502b', '#f2c14e'];
  // person: origin = head centre. surprise 0..1 widens eyes/mouth; ear = ear glow
  const person = (x, y, s, skin, hair, shirt, surprise = 0, t = 0, ear = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-150, 150, 300, 330, 90); ctx.fillStyle = shirt; ctx.fill();
    ell(0, 160, 52, 30, skin);
    circ(-168, 10, 38, skin); circ(168, 10, 38, skin);
    if (ear > 0) { ctx.save(); ctx.globalAlpha = 0.6 * ear; circ(168, 10, 62 + Math.sin(t * 9) * 8, '#fff6a8'); circ(-168, 10, 62 + Math.sin(t * 9 + 1) * 8, '#fff6a8'); ctx.restore(); }
    circ(0, 0, 170, skin);
    ctx.beginPath(); ctx.arc(0, -10, 176, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(60, -90, 0, -105); ctx.quadraticCurveTo(-80, -100, -170, -20); ctx.fillStyle = hair; ctx.fill();
    const er = 24 + surprise * 12; circ(-62, -5, er, '#fff'); circ(62, -5, er, '#fff'); circ(-62 + surprise * 4, -3, 13 + surprise * 3, '#2a1a12'); circ(62 + surprise * 4, -3, 13 + surprise * 3, '#2a1a12');
    ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-95, -52 - surprise * 18); ctx.lineTo(-30, -60 - surprise * 18); ctx.moveTo(95, -52 - surprise * 18); ctx.lineTo(30, -60 - surprise * 18); ctx.stroke();
    if (surprise > 0.4) ell(0, 85, 30, 38 * surprise, '#7a2a2a'); else { ctx.beginPath(); ctx.arc(0, 60, 42, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
    ell(-100, 50, 24, 14, 'rgba(255,107,160,.45)'); ell(100, 50, 24, 14, 'rgba(255,107,160,.45)');
    ctx.restore(); };
  const bubble = (word, x, y, r, a, fill = '#fff', tc = '#7a7a8c', rot = 0) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.roundRect(-r * 1.5, -r * 0.8, r * 3, r * 1.6, r * 0.8); ctx.fillStyle = fill; ctx.fill(); ctx.beginPath(); ctx.moveTo(-r * 0.4, r * 0.7); ctx.lineTo(-r * 0.8, r * 1.2); ctx.lineTo(0, r * 0.75); ctx.fill(); ctx.restore(); txt(word, x, y, r * 0.8, tc, a, rot); };
  const GREYW = ['blah', 'yada', 'talk', 'chat', 'hmm', 'blah'];
  // shared opening / closing composition: person centre, grey chatter drifts, gold name bubble pops
  const openScene = (lt, t, finale) => { lin('#ffd36e', '#ff9ec7'); dots(t, '#ffffff');
    const hit = finale ? 0.2 : 1.0, sur = eo(seg(lt, hit, hit + 0.25));
    for (let i = 0; i < 6; i++) { const k = ((lt * 0.35 + i / 6) % 1); const dir = i % 2 ? 1 : -1; bubble(GREYW[i], 540 + dir * (330 - (i > 3 ? 60 : 0)), 650 + (i % 3) * 190 - k * 90, 62, Math.sin(k * Math.PI) * 0.9 * (1 - sur * 0.5), '#ffffff', '#8c8ca0', dir * 0.1); }
    person(540, 930 + bob(t, 6), 1.35, SKIN[1], HAIR[0], BLUE, sur, t, sur);
    const g = pop(lt, hit, 0.3); bubble('ALEX!', 790, 600 - sur * 20 + bob(t, 8, 5), 95 * g, g, YEL, '#c2180f', 0.12);
    ctx.save(); ctx.globalAlpha = sur; for (let i = 0; i < 3; i++) { const a = -0.6 + i * 0.5; ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(720 + Math.cos(a) * 60 - 150, 900 + Math.sin(a) * 60 - 20); ctx.lineTo(720 + Math.cos(a) * 110 - 150, 900 + Math.sin(a) * 110 - 20); ctx.stroke(); } ctx.restore();
    pill('YOUR OWN NAME', 540, 250, 86, RED, '#fff', pop(lt, finale ? 0.0 : 0.05));
    if (!finale) pill('HEARD IT?', 540, 1200, 64, PUR, '#fff', pop(lt, 0.9)); };

  // 0 hook
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'person ignores grey chatter, gold ALEX! bubble pops, eyes widen',
      draw(lt, d, t) { openScene(lt, t, false); } });
    cue(st, 'whoosh'); cue(st + 1.0, 'pop', { gain: 0.5 }); cue(st + 1.8, 'pop', { gain: 0.35 }); }

  // 1 loud crowd
  { const st = cut(1), tu = Wd('tune', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.1, note: 'crowd of faces with chatter, volume bars, dims on tune out',
      draw(lt, d, t) { lin('#8fe3ff', '#b69cff'); dots(t, '#ffffff');
        const dim = eo(seg(lt, tu, tu + 0.4));
        for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const i = r * 4 + c, a = pop(lt, 0.05 + i * 0.04, 0.24); const x = 160 + c * 250 + (r % 2) * 40, y = 520 + r * 270 + bob(t + i, 8, 3 + (i % 3));
          person(x, y, 0.3 * a, SKIN[i % 4], HAIR[(i * 3) % 4], [RED, GRN, ORG, PINK, TEAL][i % 5], 0, t);
          ctx.globalAlpha = 1 - dim * 0.6; bubble(GREYW[i % 6], x + 60, y - 90 - ((t * 40 + i * 30) % 50), 34, a * (1 - dim * 0.6), '#fff', '#8c8ca0'); ctx.globalAlpha = 1; }
        for (let i = 0; i < 9; i++) { const h = 40 + Math.abs(Math.sin(t * 7 + i * 1.7)) * 120 * (1 - dim * 0.85); rr(110 + i * 100, 1180 - h, 60, h, 24, [RED, ORG, YEL, GRN, TEAL, BLUE, PUR, PINK, RED][i]); }
        pill('LOUD CROWD', 540, 250, 86, ORG, '#fff', pop(lt, 0.05)); pill('YOU TUNE OUT', 540, 1235, 60, BLUE, '#fff', pop(lt, tu)); } });
    cue(st, 'whoosh'); cue(st + tu, 'zip', { gain: 0.45 }); }

  // 2 cocktail party effect
  { const st = cut(2), ck = Wd('cocktail', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'two cocktail glasses clink, confetti, 1953',
      draw(lt, d, t) { lin('#ffb3e6', '#ffd36e'); dots(t, '#fff');
        const cl = eio(seg(lt, 0.2, 0.9)); const glass = (x, rot, fill) => { ctx.save(); ctx.translate(x, 800); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-170, -200); ctx.lineTo(170, -200); ctx.lineTo(0, 60); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-135, -150); ctx.lineTo(135, -150); ctx.lineTo(0, 30); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-8, 60, 16, 190); ell(0, 260, 100, 22, '#fff'); circ(40, -120, 24, GRN); ctx.restore(); };
        glass(250 + cl * 120, -0.25 + cl * 0.2, '#ff5d8f'); glass(830 - cl * 120, 0.25 - cl * 0.2, '#35d07f');
        if (lt > 0.85) { const k = (lt - 0.85); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = 40 + k * 220; star(540 + Math.cos(a) * r, 620 + Math.sin(a) * r, 20 * (1 - clamp(k / 1.2)), a, [YEL, '#fff', PINK][i % 3]); } }
        pill('COCKTAIL PARTY', 540, 250, 76, PUR, '#fff', pop(lt, 0.05)); pill('EFFECT', 540, 400, 90, RED, '#fff', pop(lt, ck)); pill('NAMED IN 1953', 540, 1250, 62, YEL, '#222', pop(lt, 1.2)); } });
    cue(st, 'whoosh'); cue(st + 0.85, 'pop', { gain: 0.6 }); }

  // 3 a third
  { const st = cut(3), th = Wd('third', 3) - st, nm = Wd('name', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.1, note: 'three people with headphones, one lights gold and hears ALEX',
      draw(lt, d, t) { lin('#b7f5c8', '#3fd1b0'); dots(t, '#eafff4');
        for (let i = 0; i < 3; i++) { const x = 190 + i * 350, a = pop(lt, 0.1 + i * 0.12, 0.26), hit = i === 1 && lt > nm; const sur = hit ? eo(seg(lt, nm, nm + 0.2)) : 0;
          if (hit) { ctx.save(); ctx.globalAlpha = 0.8; circ(x, 800, 210 + Math.sin(t * 8) * 10, '#fff7b0'); ctx.restore(); }
          person(x, 800 + bob(t + i, 6, 3), 0.62 * a, SKIN[(i + 1) % 4], HAIR[i], [BLUE, ORG, PINK][i], sur, t, sur);
          ctx.strokeStyle = '#222'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x, 800 - 30 * a, 112 * a, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); circ(x - 105 * a, 800 - 10, 26 * a, '#222'); circ(x + 105 * a, 800 - 10, 26 * a, '#222'); }
        bubble('ALEX!', 540 + 0, 480 + bob(t, 8, 5), 90 * pop(lt, nm, 0.3), pop(lt, nm, 0.3), YEL, '#c2180f', -0.08);
        pill('CLASSIC TEST', 540, 250, 78, BLUE, '#fff', pop(lt, 0.05)); pill('ABOUT 1 IN 3', 540, 1235, 80, RED, '#fff', pop(lt, th)); } });
    cue(st, 'whoosh'); cue(st + th, 'pop', { gain: 0.5 }); cue(st + nm, 'zip', { gain: 0.5 }); }

  // 4 65 vs 20
  { const st = cut(4), sx = Wd('sixty-five', 4) - st, tw = Wd('twenty', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'two bars grow: 65% low working memory vs 20%',
      draw(lt, d, t) { lin('#ffe066', '#ff9a7a'); dots(t, '#fff3b0');
        const h1 = 560 * eio(seg(lt, sx, sx + 1.0)) * 0.65 / 0.65, h2 = 560 * (20 / 65) * eio(seg(lt, tw, tw + 0.7));
        rr(200, 1180 - h1, 280, h1, 40, PINK); rr(600, 1180 - h2, 280, h2, 40, TEAL);
        txt(Math.round(65 * eio(seg(lt, sx, sx + 1.0))) + '%', 340, 1180 - h1 - 80, 150, '#fff'); txt(Math.round(20 * eio(seg(lt, tw, tw + 0.7))) + '%', 740, 1180 - h2 - 80, 150, '#fff');
        person(340, 1100, 0.0001, SKIN[0], HAIR[0], BLUE);
        pill('LOW', 340, 1235, 58, PUR, '#fff', pop(lt, 0.3)); pill('HIGH', 740, 1235, 58, BLUE, '#fff', pop(lt, 0.4));
        pill('WORKING MEMORY', 540, 250, 76, RED, '#fff', pop(lt, 0.05)); pill('HEARD THEIR NAME', 540, 390, 52, ORG, '#fff', pop(lt, 0.2)); } });
    cue(st, 'whoosh'); cue(st + sx + 0.8, 'pop', { gain: 0.5 }); cue(st + tw + 0.5, 'pop', { gain: 0.4 }); }

  // 5 tiny watch
  { const st = cut(5), tn = Wd('tiny', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'head profile with radar rings, tiny guard watching for ALEX',
      draw(lt, d, t) { lin('#7ff0d9', '#6fb1ff'); dots(t, '#ffffff');
        for (let i = 0; i < 4; i++) { const k = ((t * 0.6 + i / 4) % 1); ctx.save(); ctx.globalAlpha = (1 - k) * 0.7; ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(540, 820, 120 + k * 420, 0, TAU); ctx.stroke(); ctx.restore(); }
        person(540, 860 + bob(t, 6), 1.0, SKIN[2], HAIR[1], GRN, 0.3, t, 0.8);
        const e = pop(lt, tn, 0.3); ctx.save(); ctx.translate(540, 560 - 30 * Math.sin(t * 3)); ctx.scale(e, e); circ(0, 0, 70, '#fff'); circ(Math.sin(t * 2) * 18, 0, 34, '#2a1a12'); circ(Math.sin(t * 2) * 18 - 8, -10, 10, '#fff'); ctx.restore();
        bubble('ALEX', 840, 560 + bob(t, 8, 4), 70, 1, YEL, '#c2180f', 0.12);
        pill('BRAIN ON WATCH', 540, 250, 80, PUR, '#fff', pop(lt, 0.05)); pill('FOR YOUR NAME', 540, 1230, 66, YEL, '#222', pop(lt, tn)); } });
    cue(st, 'whoosh'); cue(st + tn, 'pop', { gain: 0.5 }); }

  // 6 loop ending: same composition as the opening
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'same person as the opening, name bubble pops, follow pills in the last 2 s',
      draw(lt, d, t) { openScene(lt, t, true);
        const fa = d - 2.3; for (let i = 0; i < 3; i++) { const k = ((lt * 0.7 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 1 - k; heart(240 + i * 300, 1100 - k * 400, 34, RED); ctx.restore(); }
        if (lt > fa) { pill('FOLLOW LEARN WHY!', 540, 400, 66, RED, '#fff', pop(lt, fa)); pill('NEW FACT EVERY DAY', 540, 1190, 50, PUR, '#fff', pop(lt, fa + 0.3)); } } });
    cue(st, 'whoosh'); cue(st + 0.6, 'pop', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}

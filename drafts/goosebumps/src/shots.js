// WHY WE GET GOOSEBUMPS (English, short-v3 loop ending): bright, 7 shots.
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
  const pill = (txt, x, y, size, bg, fg, sc) => K.pill(txt, x, y, size, bg, fg, sc);
  const bob = (t, a = 10, f = 3) => Math.sin(t * f) * a;
  const dots = (t, col) => { for (let i = 0; i < 14; i++) { const x = hash(i) * W, y = ((hash(i + 5) * 1400 - t * (20 + hash(i + 2) * 30)) % 1400 + 1400) % 1400; ctx.globalAlpha = 0.35; circ(x, y, 14 + hash(i + 8) * 30, col); } ctx.globalAlpha = 1; };
  const line = (x0, y0, x1, y1, col, w) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); };
  const flake = (x, y, r, rot, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); line(-r, 0, r, 0, '#fff', r * 0.16); } ctx.restore(); };

  // forearm close-up: k = how far the hairs stand up (0 flat .. 1 upright), bumps grow with k
  const arm = (t, k, sparse = false, ymid = 820) => {
    rr(30, ymid - 270, 1020, 540, 140, '#f0a97b'); rr(50, ymid - 250, 980, 500, 125, '#ffcfa6');
    const cols = 7, rows = 4;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const n = j * cols + i; if (sparse && n % 5 !== 2) continue;
      const x = 150 + i * 130 + (j % 2) * 55, y = ymid - 190 + j * 125;
      if (!sparse) { const g = ctx.createRadialGradient(x - 10, y - 12, 4, x, y, 44 * (0.5 + 0.5 * k) + 6); g.addColorStop(0, '#ffe9d2'); g.addColorStop(1, '#ffcfa600'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 50, 0, TAU); ctx.fill(); circ(x, y + 8, 30 * k, 'rgba(196,120,80,.22)'); }
      const lean = (1 - k) * (1.15 + hash(n) * 0.25) * (hash(n + 9) > 0.5 ? 1 : -1) + Math.sin(t * 2 + n) * 0.04;
      const len = sparse ? 82 : 66;
      line(x, y, x + Math.sin(lean) * len, y - Math.cos(lean) * len, '#5a3a2a', sparse ? 9 : 8); }
  };

  // 0 hook: skin with goosebumps rising
  const hook = (lt, d, t, final) => {
    lin('#b9a8ff', '#8fe0ff'); dots(t, '#ffffff');
    const k = eo(seg(lt, 0.05, 0.9)); arm(t, final ? 1 : k, false, 790 + bob(t, 8, 2.5));
    const f = final && lt > d - 2.2;
    pill('GOOSEBUMPS', 540, 250, 90, PUR, '#fff', f ? 0 : pop(lt, 0.05));
    pill('FURRY ANCESTORS', 540, 1230, 66, ORG, '#fff', f ? 0 : pop(lt, final ? 0.3 : Math.max(0.3, Wd('furry', 0) - cut(0))));
    pill('FOLLOW LEARN WHY!', 540, 250, 72, RED, '#fff', f ? pop(lt, d - 2.2) : 0);
    pill('NEW FACT EVERY DAY', 540, 1230, 52, PUR, '#fff', f ? pop(lt, d - 1.8) : 0);
  };
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.08, note: 'close-up of a forearm, hairs lift and bumps appear', draw(lt, d, t) { hook(lt, d, t, false); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.45 }); }

  // 1 tiny muscle under the skin
  { const st = cut(1), mw = Wd('tiny', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.08, note: 'cutaway of skin: a hair with a pink muscle attached',
      draw(lt, d, t) { lin('#ffe58a', '#ffb7c8'); dots(t, '#fff6cf');
        rr(0, 560, W, 90, 0, '#f2b88c'); rr(0, 640, W, 620, 0, '#ffc9b5');
        for (let i = 0; i < 9; i++) circ(80 + i * 120, 1010 + (i % 3) * 70, 30, 'rgba(255,255,255,.25)');
        ell(580, 930, 70, 85, '#d9885a');
        line(580, 920, 560, 600, '#5a3a2a', 24); line(560, 610, 420, 430, '#5a3a2a', 24);
        const pulse = 1 + Math.sin(t * 6) * 0.06 * eo(seg(lt, mw, mw + 0.3));
        ctx.save(); ctx.translate(540, 760); ctx.scale(pulse, pulse); ctx.translate(-540, -760);
        line(330, 690, 560, 830, '#ff3f8e', 54); line(330, 690, 560, 830, '#ff86b8', 24); ctx.restore();
        const a = pop(lt, mw);
        if (a > 0) { ctx.save(); ctx.globalAlpha = clamp(a); line(300, 990, 400, 770, '#fff', 12); ctx.restore(); }
        pill('TINY MUSCLE', 540, 250, 88, PINK, '#fff', pop(lt, Math.max(0.08, mw - 0.1)));
        pill('ONE PER HAIR', 540, 1230, 66, PUR, '#fff', pop(lt, Wd('hair', 1) - st)); } });
    cue(st, 'whoosh'); cue(st + mw, 'pop', { gain: 0.5 }); }

  // 2 cold or scared: face shivers, snow, then ghost scare
  { const st = cut(2), sc = Wd('scared', 2) - st, pl = Wd('pulls', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.08, note: 'shivering face in snow, turns pale and startled on "scared"; hairs on head rise',
      draw(lt, d, t) { const scared = lt > sc; lin(scared ? '#c9a8ff' : '#b8ecff', scared ? '#7a6bff' : '#6fc3ff');
        for (let i = 0; i < 12; i++) flake(hash(i) * W, ((hash(i + 3) * 1500 + t * (90 + hash(i) * 80)) % 1500) - 100, 24 + hash(i + 1) * 22, t + i, scared ? 0.25 : 0.9);
        const sh = Math.sin(t * 38) * (scared ? 5 : 9), cy = 800;
        ctx.save(); ctx.translate(540 + sh, cy);
        const up = eo(seg(lt, pl - 0.1, pl + 0.5));
        for (let i = 0; i < 13; i++) { const a = -Math.PI * (0.12 + 0.76 * i / 12) - 0.0; const bx = Math.cos(a) * 215, by = Math.sin(a) * 215; const lean = (1 - up) * (hash(i) - 0.5) * 3; line(bx, by, bx + Math.sin(lean) * 90 + Math.cos(a) * 60 * up, by - Math.cos(lean) * 60 + Math.sin(a) * 60 * up - 30 * up, '#5a3a2a', 10); }
        circ(0, 0, 230, scared ? '#e9e4ff' : '#bfe3ff'); ctx.lineWidth = 10; ctx.strokeStyle = '#4a3a7a'; ctx.beginPath(); ctx.arc(0, 0, 230, 0, TAU); ctx.stroke();
        const er = scared ? 46 : 32; circ(-85, -40, er, '#fff'); circ(85, -40, er, '#fff'); circ(-85, -40, scared ? 12 : 16, '#2b2350'); circ(85, -40, scared ? 12 : 16, '#2b2350');
        ctx.beginPath(); if (scared) { ctx.ellipse(0, 100, 50, 64, 0, 0, TAU); ctx.fillStyle = '#2b2350'; ctx.fill(); } else { for (let x = -90; x <= 90; x += 10) ctx[x === -90 ? 'moveTo' : 'lineTo'](x, 100 + (Math.floor((x + 90) / 20) % 2 ? 14 : -14)); ctx.strokeStyle = '#2b2350'; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.stroke(); }
        ctx.restore();
        txt(scared ? 'EEK!' : 'BRRR!', 540, 1075, 120, '#fff', 1);
        pill(scared ? 'SCARED' : 'COLD', 540, 250, 96, scared ? PUR : BLUE, '#fff', pop(lt, 0.08));
        pill('IT PULLS HAIR UP!', 540, 1230, 62, RED, '#fff', pop(lt, pl)); } });
    cue(st, 'whoosh'); cue(st + sc, 'pop', { gain: 0.5 }); cue(st + pl, 'zip', { gain: 0.4 }); }
  function txt(s, x, y, size, fill, a = 1) { ctx.save(); ctx.globalAlpha = clamp(a); ctx.fillStyle = fill; ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * 0.08; ctx.strokeStyle = 'rgba(40,10,70,.35)'; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); ctx.fillText(s, x, y); ctx.restore(); }

  // 3 furry animal fluffs up
  { const st = cut(3), tr = Wd('traps', 3) - st, bg = Wd('bigger', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.08, note: 'fluffy orange cat puffs up, warm dots trapped in fur, grows bigger',
      draw(lt, d, t) { lin('#c9f5d8', '#8fe0c8'); dots(t, '#ffffff');
        const fl = eo(seg(lt, 0.15, 0.8)), big = 1 + 0.28 * eo(seg(lt, bg - 0.1, bg + 0.5));
        ctx.save(); ctx.translate(540, 830); ctx.scale(big, big);
        const spikes = (R, len, col, n) => { for (let i = 0; i < n; i++) { const a = i / n * TAU, l = len * fl * (0.8 + 0.4 * hash(i)); ctx.beginPath(); ctx.moveTo(Math.cos(a - 0.09) * R, Math.sin(a - 0.09) * R); ctx.lineTo(Math.cos(a) * (R + l), Math.sin(a) * (R + l)); ctx.lineTo(Math.cos(a + 0.09) * R, Math.sin(a + 0.09) * R); ctx.fillStyle = col; ctx.fill(); } };
        spikes(215, 70, '#ff9a3c', 40);
        [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(s * 70, -200); ctx.lineTo(s * 190, -340 - 20 * fl); ctx.lineTo(s * 230, -140); ctx.fillStyle = '#ff9a3c'; ctx.fill(); ctx.beginPath(); ctx.moveTo(s * 100, -200); ctx.lineTo(s * 180, -300); ctx.lineTo(s * 205, -170); ctx.fillStyle = '#ffb3c8'; ctx.fill(); });
        circ(0, 0, 220, '#ffab4d');
        circ(-80, -20, 36, '#fff'); circ(80, -20, 36, '#fff'); circ(-80, -20, 18, '#2b2350'); circ(80, -20, 18, '#2b2350');
        ctx.beginPath(); ctx.moveTo(-18, 40); ctx.lineTo(18, 40); ctx.lineTo(0, 62); ctx.fillStyle = '#ff6b8f'; ctx.fill();
        line(0, 62, -30, 90, '#2b2350', 8); line(0, 62, 30, 90, '#2b2350', 8);
        for (let i = 0; i < 3; i++) { line(-140, 40 + i * 24, -270, 20 + i * 44, '#fff', 7); line(140, 40 + i * 24, 270, 20 + i * 44, '#fff', 7); }
        ctx.restore();
        const w = eo(seg(lt, tr, tr + 0.4));
        for (let i = 0; i < 12; i++) { const y = ((hash(i) * 400 + 1100 - (t * 60 + i * 37) % 300)), x = 300 + hash(i + 4) * 480; ctx.globalAlpha = 0.9 * w; circ(x, 700 + ((y - 700) % 300 + 300) % 300 - 120, 14 + hash(i + 7) * 12, '#ff5a2a'); } ctx.globalAlpha = 1;
        pill('FURRY ANIMAL', 540, 250, 84, ORG, '#fff', pop(lt, 0.08));
        pill('WARM + BIGGER', 540, 1230, 70, RED, '#fff', pop(lt, Math.max(tr + 0.2, 0.5))); } });
    cue(st, 'whoosh'); cue(st + tr, 'pop', { gain: 0.45 }); cue(st + bg, 'zip', { gain: 0.4 }); }

  // 4 humans: barely any hair, heat escapes
  { const st = cut(4), br = Wd('barely', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.08, note: 'bare arm with just a few hairs, warmth dots float away',
      draw(lt, d, t) { lin('#fff0b3', '#ffc7a0'); dots(t, '#ffffff');
        arm(t, eo(seg(lt, 0.1, 0.6)), true, 860);
        for (let i = 0; i < 10; i++) { const p = ((t * 0.35 + hash(i)) % 1), x = 120 + hash(i + 2) * 840, y = 640 - p * 330; ctx.globalAlpha = (1 - p) * 0.95 * eo(seg(lt, br - 0.2, br + 0.3)); circ(x + Math.sin(t * 3 + i) * 20, y, 18 + hash(i + 6) * 12, '#ff5a2a'); } ctx.globalAlpha = 1;
        pill('LITTLE BODY HAIR', 540, 250, 70, TEAL, '#fff', pop(lt, 0.08));
        pill('BARELY HELPS US', 540, 1230, 66, RED, '#fff', pop(lt, Math.max(br, 0.4))); } });
    cue(st, 'whoosh'); cue(st + br, 'pop', { gain: 0.45 }); }

  // 5 mice: new hair may grow
  { const st = cut(5), mi = Wd('mice', 5) - st, nh = Wd('new', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.08, note: 'cartoon mouse in the snow, fur tufts grow on its back',
      draw(lt, d, t) { lin('#d4e4ff', '#f0d6ff'); dots(t, '#ffffff');
        for (let i = 0; i < 8; i++) flake(hash(i + 20) * W, ((hash(i + 23) * 1500 + t * 70) % 1500) - 100, 22, t + i, 0.7);
        ctx.save(); ctx.translate(560 + bob(t, 4, 5), 880); ctx.scale(1.2, 1.2);
        ctx.beginPath(); ctx.moveTo(250, 120); ctx.bezierCurveTo(420, 120, 470, -60, 400, -170); ctx.strokeStyle = '#ffb3c8'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.stroke();
        ell(0, 60, 280, 190, '#b9bdd0'); ell(-250, 20, 140, 120, '#c6cad9');
        circ(-245, -110, 70, '#c6cad9'); circ(-245, -110, 44, '#ffb3c8'); circ(-110, -140, 70, '#c6cad9'); circ(-110, -140, 44, '#ffb3c8');
        circ(-310, 0, 24, '#fff'); circ(-304, 0, 12, '#2b2350'); circ(-395, 50, 18, '#ff6b8f');
        for (let i = 0; i < 3; i++) { line(-390, 62 + i * 14, -480, 40 + i * 36, '#fff', 6); }
        const g = eo(seg(lt, nh - 0.2, nh + 1.2));
        for (let i = 0; i < 16; i++) { const x = -120 + i * 24, y = -85 + Math.sin(i * 0.45) * -4 + 20; line(x, y + 14, x + 6, y - (50 + 30 * hash(i)) * g, '#7a5a8a', 12); }
        ctx.restore();
        pill('MICE STUDY', 540, 250, 84, PUR, '#fff', pop(lt, Math.max(0.08, mi - 0.1)));
        pill('MAYBE NEW HAIR!', 540, 1230, 66, GRN, '#fff', pop(lt, nh)); } });
    cue(st, 'whoosh'); cue(st + mi, 'pop', { gain: 0.4 }); cue(st + nh, 'zip', { gain: 0.4 }); }

  // 6 loop ending: same arm composition as the opening, then follow pills
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.08, note: 'same close-up forearm as the opening; follow pills at the end', draw(lt, d, t) { hook(lt, d, t, true); } });
    cue(st, 'whoosh'); cue(Math.max(st, T.dur - 2.2), 'pop', { gain: 0.5 }); cue(Math.max(st, T.dur - 1.8), 'pop', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}

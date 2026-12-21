// WHY DO WE GET HICCUPS (English, short-v2): bright, 8 shots.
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
  // guy: origin = head centre. hic = 0..1 jolt
  const guy = (x, y, s, t, hic = 0, mood = 'smile', hair = '#5a3418', shirt = '#2f7bff') => { ctx.save(); ctx.translate(x, y - hic * 28); ctx.scale(s * (1 + hic * 0.05), s * (1 - hic * 0.06)); ctx.rotate(hic * 0.06);
    rr(-120, 150, 240, 300, 90, shirt); rr(-210, 190, 80, 220, 40, shirt); rr(130, 190, 80, 220, 40, shirt); circ(-170, 420, 40, '#ffd1a1'); circ(170, 420, 40, '#ffd1a1');
    ell(0, 0, 170, 165, '#ffd1a1'); ell(0, -105, 175, 100, hair); ell(-172, 10, 24, 36, '#f5b980'); ell(172, 10, 24, 36, '#f5b980');
    const sq = hic > 0.3; if (sq) { ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-100, -5); ctx.lineTo(-45, 5); ctx.moveTo(100, -5); ctx.lineTo(45, 5); ctx.stroke(); } else { circ(-70, -5, 22, '#2a1a12'); circ(70, -5, 22, '#2a1a12'); circ(-63, -13, 7, '#fff'); circ(77, -13, 7, '#fff'); }
    ell(-105, 55, 28, 18, 'rgba(255,107,160,.55)'); ell(105, 55, 28, 18, 'rgba(255,107,160,.55)');
    if (mood === 'smile') { ctx.beginPath(); ctx.arc(0, 55, 40, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#a33'; ctx.lineWidth = 10; ctx.stroke(); } else ell(0, 78, 24 + hic * 10, 20 + hic * 16, '#a33');
    ctx.restore(); };
  const baby = (x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 3) * 0.05);
    ell(0, 250, 120, 140, '#ff9ecd'); ell(-70, 360, 36, 26, '#ffd9b8'); ell(70, 360, 36, 26, '#ffd9b8');
    ell(0, 0, 180, 165, '#ffd9b8'); ctx.strokeStyle = '#7a4a2b'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -160); ctx.quadraticCurveTo(40, -230, 10, -250); ctx.stroke();
    circ(-72, -5, 22, '#2a1a12'); circ(72, -5, 22, '#2a1a12'); circ(-65, -13, 7, '#fff'); circ(79, -13, 7, '#fff'); ell(-110, 50, 30, 20, 'rgba(255,107,160,.55)'); ell(110, 50, 30, 20, 'rgba(255,107,160,.55)');
    ctx.beginPath(); ctx.arc(0, 55, 42, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#a33'; ctx.lineWidth = 10; ctx.stroke(); ctx.restore(); };
  const hicBubble = (x, y, r, a, rot = 0) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); circ(x, y, r, '#fff'); ctx.lineWidth = 8; ctx.strokeStyle = PUR; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore(); txt('HIC!', x, y, r * 0.62, PUR, a, rot); };

  // 0 hook: guy hiccups, HIC! bubbles pop out every beat
  { const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, note: 'guy jolts with every hiccup, HIC bubbles fly out',
      draw(lt, d, t) { lin('#8fe3ff', '#c9b6ff'); dots(t, '#ffffff');
        const h = spike(lt + 0.05); guy(540, 930 + bob(t, 6), 1.5, t, h, h > 0.2 ? 'o' : 'smile');
        for (let i = 0; i < 4; i++) { const k = ((lt + 0.05 - i * 0.7 / 1) % 2.8 + 2.8) % 2.8 / 2.8; const dir = i % 2 ? 1 : -1; if (lt < 0.05 + i * 0.7) continue; hicBubble(540 + dir * (260 + k * 140), 720 - k * 380 - (i % 2) * 40, 90 - k * 20, 1 - k * 0.8, dir * 0.2); }
        pill('68 YEARS', 540, 240, 90, RED, '#fff', pop(lt, 0.05)); pill('OF HICCUPS', 540, 1200, 62, YEL, '#222', pop(lt, 0.8)); } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.05 + i * 0.7 + 0.1, 'pop', { gain: 0.45 }); }

  // 1 counter
  { const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 780], zoom: 0.1, note: 'big counter ticks up to 430 million, HIC bubbles rain',
      draw(lt, d, t) { lin('#ffe066', '#ff9a3c'); dots(t, '#fff3b0');
        const n = Math.round(430 * eio(seg(lt, 0.2, 2.4))); txt(String(n), 540, 760, 330, '#fff', 1);
        txt('MILLION', 540, 960, 130, RED, eo(seg(lt, 0.4, 0.8)));
        for (let i = 0; i < 7; i++) { const k = ((lt * 0.5 + i / 7) % 1); hicBubble(100 + i * 135, 200 + k * 1000, 55, 0.9 * (1 - Math.abs(k - 0.5) * 1.2), (i % 2 ? 1 : -1) * 0.2); }
        pill('ESTIMATED', 540, 250, 76, PUR, '#fff', pop(lt, 0.1)); pill('HICCUPS IN HIS LIFE', 540, 1200, 52, '#fff', '#c2410c', pop(lt, 1.0)); } });
    cue(st, 'whoosh'); cue(st + 0.2, 'zip', { gain: 0.4 }); cue(st + 2.4, 'pop', { gain: 0.5 }); }

  // 2 diaphragm
  { const st = cut(2), jerk = Wd('jerks', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'cutaway torso: lungs, diaphragm dome snaps down with arrow',
      draw(lt, d, t) { lin('#b7f5c8', '#3fd1b0'); dots(t, '#eafff4');
        const dn = eo(seg(lt, jerk, jerk + 0.15)), dd = dn * 90 + (lt < jerk ? Math.sin(t * 3) * 6 : 0);
        rr(190, 330, 700, 880, 300, '#ffd1a1'); rr(230, 370, 620, 800, 270, '#ffeedd');
        ell(400, 640, 130, 220, '#ff8fa8'); ell(680, 640, 130, 220, '#ff8fa8');
        ctx.beginPath(); ctx.moveTo(250, 960 + dd); ctx.quadraticCurveTo(540, 760 + dd * 0.4, 830, 960 + dd); ctx.lineTo(830, 1020 + dd); ctx.lineTo(250, 1020 + dd); ctx.closePath(); ctx.fillStyle = ORG; ctx.fill();
        if (lt > jerk) { ctx.save(); ctx.globalAlpha = eo(seg(lt, jerk, jerk + 0.2)); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(540, 1130); ctx.lineTo(450, 1030); ctx.lineTo(510, 1030); ctx.lineTo(510, 900); ctx.lineTo(570, 900); ctx.lineTo(570, 1030); ctx.lineTo(630, 1030); ctx.closePath(); ctx.fill(); ctx.restore(); }
        pill('DIAPHRAGM', 540, 240, 84, ORG, '#fff', pop(lt, 0.1)); pill('JERKS DOWN!', 540, 1250, 60, YEL, '#222', pop(lt, jerk)); } });
    cue(st, 'whoosh'); cue(st + jerk, 'thud', { gain: 0.5 }); }

  // 3 vocal cords snap shut
  { const st = cut(3), snap = Wd('snap', 3) - st, hic = Wd('hic', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.1, note: 'throat tube: two cords close, HIC burst',
      draw(lt, d, t) { lin('#ffb3e6', '#a58bff'); dots(t, '#fff');
        const cl = eo(seg(lt, snap, snap + 0.12)), gap = lerp(190, 6, cl);
        rr(240, 280, 600, 900, 240, '#ff9ab8'); rr(300, 330, 480, 800, 200, '#ffd0dc');
        ctx.fillStyle = '#9b2c4f'; ctx.beginPath(); ctx.moveTo(300, 760); ctx.quadraticCurveTo(440, 700, 540 - gap / 2, 780); ctx.lineTo(540 - gap / 2, 860); ctx.quadraticCurveTo(440, 880, 300, 840); ctx.fill();
        ctx.beginPath(); ctx.moveTo(780, 760); ctx.quadraticCurveTo(640, 700, 540 + gap / 2, 780); ctx.lineTo(540 + gap / 2, 860); ctx.quadraticCurveTo(640, 880, 780, 840); ctx.fill();
        if (lt < snap) for (let i = 0; i < 3; i++) { const k = ((lt * 0.9 + i / 3) % 1); ctx.globalAlpha = 0.7; circ(540, 1100 - k * 420, 20, '#fff'); ctx.globalAlpha = 1; }
        if (lt > hic) txt('HIC!', 540, 480, 220 * eob(seg(lt, hic, hic + 0.25)), YEL, 1, -0.08);
        pill('VOCAL CORDS', 540, 240, 80, PUR, '#fff', pop(lt, 0.1)); pill('SNAP SHUT!', 540, 1250, 60, RED, '#fff', pop(lt, snap)); } });
    cue(st, 'whoosh'); cue(st + snap, 'slam', { gain: 0.4 }); cue(st + hic, 'pop', { gain: 0.6 }); }

  // 4 babies before birth
  { const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.1, note: 'baby floating in a big bubble, hiccups',
      draw(lt, d, t) { lin('#7ff0d9', '#6fb1ff'); dots(t, '#ffffff');
        const h = spike(lt, 0.8); ctx.save(); ctx.translate(540, 860); ctx.scale(1 + h * 0.03, 1 - h * 0.03); ctx.globalAlpha = 0.5; circ(0, 0, 440, '#ffffff'); ctx.globalAlpha = 1; ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 440, 0, TAU); ctx.stroke(); ctx.restore();
        baby(540, 800 + bob(t, 14, 2) - h * 20, 1.05, t);
        hicBubble(850, 520 - ((lt * 80) % 100), 70, h > 0 ? 1 : 0.6, 0.2);
        for (let i = 0; i < 6; i++) { const k = ((lt * 0.4 + i / 6) % 1); ctx.globalAlpha = 0.6; circ(300 + hash(i) * 480, 1150 - k * 620, 14 + hash(i + 3) * 14, '#fff'); ctx.globalAlpha = 1; }
        pill('BABIES HICCUP', 540, 240, 76, '#fff', BLUE, pop(lt, 0.1)); pill('BEFORE THEY ARE BORN', 540, 1230, 48, PINK, '#fff', pop(lt, 0.9)); } });
    cue(st, 'whoosh'); cue(st + 0.5, 'bubbles', { dur: 1.2, gain: 0.4 }); }

  // 5 ancestors: fish
  { const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'cartoon fish swims over, then waves to the guy: leftover from ancestors',
      draw(lt, d, t) { lin('#3fa9ff', '#1e5bd6'); dots(t, '#bfe6ff');
        const fx = lerp(1250, 330, eo(seg(lt, 0.1, 1.4))), fy = 880 + bob(t, 20, 3);
        ctx.save(); ctx.translate(fx, fy); ctx.scale(1.7, 1.7); ell(0, 0, 150, 90, ORG); ctx.beginPath(); ctx.moveTo(130, 0); ctx.lineTo(240, -80 + Math.sin(t * 8) * 20); ctx.lineTo(240, 80 - Math.sin(t * 8) * 20); ctx.closePath(); ctx.fillStyle = ORG; ctx.fill(); ell(0, 45, 100, 30, YEL); circ(-85, -20, 22, '#fff'); circ(-90, -20, 11, '#222'); ctx.beginPath(); ctx.arc(-110, 25, 28, 0.1 * Math.PI, 0.9 * Math.PI); ctx.strokeStyle = '#a33'; ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
        const g = pop(lt, 1.3); ctx.save(); ctx.translate(880, 1050); ctx.scale(0.5 * g, 0.5 * g); guy(0, 0, 1, t, 0); ctx.restore();
        for (let i = 0; i < 6; i++) { const k = ((lt * 0.35 + i / 6) % 1); ctx.globalAlpha = 0.55; circ(150 + hash(i + 9) * 800, 1250 - k * 900, 12 + hash(i) * 18, '#fff'); ctx.globalAlpha = 1; }
        pill('ONE IDEA', 540, 240, 78, YEL, '#222', pop(lt, 0.1)); pill('A LEFTOVER FROM ANCESTORS?', 540, 1230, 44, '#fff', '#1e5bd6', pop(lt, 1.0)); } });
    cue(st, 'whoosh'); cue(st + 1.3, 'pop', { gain: 0.5 }); cue(st + 0.2, 'bubbles', { dur: 1.2, gain: 0.3 }); }

  // 6 mystery
  { const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'giant question mark, guy shrugs, HIC bubbles',
      draw(lt, d, t) { lin('#ffe066', '#ff7eb6'); dots(t, '#fff3b0');
        txt('?', 540 + bob(t, 6), 650, 800, '#fff', eo(seg(lt, 0.1, 0.6)));
        guy(540, 1000 + bob(t, 10, 3), 0.9, t, 0, 'o'); const h = spike(lt, 0.9); hicBubble(830, 420 - h * 20, 90, 1, 0.15);
        pill('SCIENTISTS', 540, 230, 80, PUR, '#fff', pop(lt, 0.1)); pill('STILL NOT SURE', 540, 1260, 60, RED, '#fff', pop(lt, 0.7)); } });
    cue(st, 'whoosh'); cue(st + 0.7, 'pop', { gain: 0.5 }); }

  // 7 follow ending
  { const st = cut(7);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.1, note: 'happy guy, follow pill, hearts',
      draw(lt, d, t) { lin('#8fe3ff', '#ffd1f0'); dots(t, '#ffffff');
        for (let i = 0; i < 5; i++) { const k = ((lt * 0.7 + i / 5) % 1); ctx.save(); ctx.globalAlpha = 1 - k; heart(200 + i * 170, 1000 - k * 520, 34, RED); ctx.restore(); }
        guy(540, 960 + bob(lt, 18, 5), 1.5, lt, 0);
        pill('FOLLOW LEARN WHY!', 540, 260, 70, RED, '#fff', pop(lt, 0.05)); pill('NEW FACT EVERY DAY', 540, 1190, 50, PUR, '#fff', pop(lt, 0.6)); } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.5 }); cue(st + 0.7, 'pop', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}

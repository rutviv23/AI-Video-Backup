// WHY IS JAIPUR PAINTED PINK? bright colourful shot list (English audio)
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
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', TEAL = '#12c2b3', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff6bd6', FUR = '#ff9d2e', CREAM = '#fff1d6';
  const circ = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const rr = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const lin = (c0, c1, y0 = 0, y1 = H) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); };
  const cloud = (x, y, s) => [[0, 0, 60], [55, -22, 70], [120, 0, 58], [60, 18, 62]].forEach(([dx, dy, r]) => circ(x + dx * s, y + dy * s, r * s, 'rgba(255,255,255,.95)'));
  const shade = () => { const g = ctx.createLinearGradient(0, 1380, 0, H); g.addColorStop(0, 'rgba(25,10,70,0)'); g.addColorStop(0.35, 'rgba(25,10,70,0.5)'); g.addColorStop(1, 'rgba(25,10,70,0.75)'); ctx.fillStyle = g; ctx.fillRect(0, 1380, W, H - 1380); };
  const sky = (t) => { lin('#2aa8ff', '#c9f1ff', 0, 1400); circ(880, 260, 110, YEL); circ(880, 260, 150, 'rgba(255,210,63,.25)');
    cloud(((t * 18) % 1500) - 250, 420, 1.2); cloud(((t * 11 + 700) % 1500) - 250, 760, 0.9);
    ctx.fillStyle = '#4ddb7c'; ctx.beginPath(); ctx.ellipse(300, 1500, 900, 240, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#2fbf67'; ctx.beginPath(); ctx.ellipse(900, 1560, 800, 220, 0, 0, TAU); ctx.fill(); };
  const stripes = (c0, c1, t) => { ctx.fillStyle = c0; ctx.fillRect(0, 0, W, H); ctx.fillStyle = c1; for (let i = -2; i < 12; i++) { ctx.beginPath(); const x = i * 200 + ((t * 40) % 200); ctx.moveTo(x, 0); ctx.lineTo(x + 100, 0); ctx.lineTo(x - 500 + 100, H); ctx.lineTo(x - 500, H); ctx.fill(); } };
  const tri = (x1, y1, x2, y2, x3, y3, f) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); };
  const lab = (txt, x, y, size, col, sc = 1, rot = 0) => { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); bigText(txt, 0, 0, size, col); ctx.restore(); };
  const curved = (x, y, r, a0, a1, col, w = 18, p = 1) => { if (p <= 0) return; const a = lerp(a0, a1, p); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, a0, a, a1 < a0); ctx.stroke();
    ctx.translate(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.rotate(a + (a1 > a0 ? Math.PI / 2 : -Math.PI / 2)); ctx.beginPath(); ctx.moveTo(w * 1.6, 0); ctx.lineTo(-w * 1.2, -w * 1.4); ctx.lineTo(-w * 1.2, w * 1.4); ctx.closePath(); ctx.fill(); ctx.restore(); };


  const poly = (pts, f) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); };
  const line = (x1, y1, x2, y2, col, w = 12) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
  const P1 = '#f0807f', P2 = '#dd6670', P3 = '#f89c8f', TRIM = '#fff3e6', DARK = '#8e3550';
  const PALE = { a: '#fff0cf', b: '#efd9ad', c: '#fff7e2' }, PINKS = { a: P1, b: P2, c: P3 }, BLUES = { a: '#5aa6f2', b: '#3f86d8', c: '#86c2fa' };
  // arched window: origin = bottom centre
  const arch = (x, y, w, h, f = DARK) => { ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2, y - h + w / 2); ctx.quadraticCurveTo(x - w / 2, y - h, x, y - h - w * 0.2); ctx.quadraticCurveTo(x + w / 2, y - h, x + w / 2, y - h + w / 2); ctx.lineTo(x + w / 2, y); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); ctx.lineWidth = Math.max(3, w * 0.12); ctx.strokeStyle = TRIM; ctx.stroke(); };
  const dome = (x, y, r, f) => { ctx.beginPath(); ctx.moveTo(x - r, y); ctx.bezierCurveTo(x - r * 1.25, y - r, x - r * 0.2, y - r * 1.05, x, y - r * 1.5); ctx.bezierCurveTo(x + r * 0.2, y - r * 1.05, x + r * 1.25, y - r, x + r, y); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); line(x, y - r * 1.5, x, y - r * 1.85, YEL, Math.max(4, r * 0.1)); };
  // house: origin = base left
  const house = (x, y, w, h, pal, key = 'a') => { rr(x, y - h, w, h, 8, pal[key]); rr(x - 8, y - h - 18, w + 16, 30, 8, TRIM); for (let i = 0; i < 5; i++) dome(x + w * (i + 0.5) / 5, y - h - 16, w / 14, pal.b);
    const cols = Math.max(2, Math.round(w / 100)); for (let r = 0; r < Math.floor((h - 150) / 120); r++) for (let c = 0; c < cols; c++) arch(x + w * (c + 0.5) / cols, y - h + 120 + r * 120, 44, 72); arch(x + w / 2, y, 80, 110); };
  // tiered honeycomb palace front: origin = base centre
  const palace = (x, y, s, pal) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const tiers = [[860, 190, 7], [760, 130, 7], [600, 130, 5], [420, 120, 3], [240, 110, 1]]; let b = 0;
    tiers.forEach(([w, h, n], k) => { rr(-w / 2, b - h, w, h, 10, k % 2 ? pal.c : pal.a); rr(-w / 2 - 10, b - h - 8, w + 20, 18, 8, TRIM);
      const cw = w / n; for (let i = 0; i < n; i++) { const cx = -w / 2 + cw * (i + 0.5); rr(cx - cw * 0.36, b - h + 14, cw * 0.72, h - 14, 14, pal.b); arch(cx, b - 14, cw * 0.28, h * 0.6); dome(cx, b - h - 8, cw * 0.27, pal.a); }
      b -= h + 8; }); dome(0, b, 70, pal.b); ctx.restore(); };
  const csky = (t, c0 = '#27a9ff', c1 = '#cdf3ff') => { lin(c0, c1, 0, H); circ(900, 300, 90, YEL); circ(900, 300, 135, 'rgba(255,210,63,.25)'); cloud(((t * 22) % 1500) - 250, 520, 1.0); cloud(((t * 13 + 760) % 1500) - 250, 680, 0.7); };
  const ground = (c = '#f4c77b') => { ctx.fillStyle = c; ctx.fillRect(-100, 1320, W + 200, 700); };
  const street = (t, pal, rise = 1) => { const y = 1330 + (1 - rise) * 600; house(-40, y, 270, 520, pal, 'c'); house(850, y, 270, 560, pal, 'c'); palace(540, y, 0.82, pal); ground(); };
  const turban = (x, y, s) => { ctx.save(); ctx.translate(x, y - 400 * s); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, -100, 142, 92, 0, Math.PI, TAU); ctx.lineTo(132, -76); ctx.quadraticCurveTo(0, -122, -132, -76); ctx.closePath(); ctx.fillStyle = ORG; ctx.fill();
    for (let i = -2; i <= 2; i++) line(i * 52, -108, i * 24 + 20, -184 + Math.abs(i) * 14, YEL, 9); circ(0, -128, 24, GRN); circ(-7, -135, 7, '#fff'); poly([[0, -150], [-22, -250], [28, -228]], '#fff'); ctx.restore(); };
  const crown = (x, y, s) => { ctx.save(); ctx.translate(x, y - 505 * s); ctx.scale(s, s); poly([[-90, 0], [-105, -100], [-45, -50], [0, -125], [45, -50], [105, -100], [90, 0]], YEL); rr(-95, -8, 190, 30, 10, '#f2a900'); circ(0, 7, 12, RED); circ(0, -125, 14, RED); circ(-105, -100, 12, BLUE); circ(105, -100, 12, BLUE); ctx.restore(); };
  const confetti = (t, n, cols) => { for (let i = 0; i < n; i++) { const y = ((hash(i) * 1500 + t * (180 + hash(i + 9) * 160)) % 1500) - 60, x = hash(i + 40) * W + Math.sin(t * 3 + i) * 30; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 4 + i); rr(-12, -7, 24, 14, 4, cols[i % cols.length]); ctx.restore(); } };

  // 0 hook
  { const st = cut(0), wp = Wd('pink', 0) - st, wb = Wd('but', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 850], zoom: 0.1, note: 'pink palace and street under blue sky',
      draw(lt, d, t) { csky(t); street(t, PINKS, 0.75 + 0.25 * eo(seg(lt, 0, 0.7))); confetti(t, 26, [PINK, YEL, '#fff']);
        K.pill('A PINK CITY?!', 540, 210, 92, '#e8447a', '#fff', pop(lt, 0.02)); K.pill('IN INDIA', 540, 370, 56, BLUE, '#fff', pop(lt, 0.3));
        if (lt > wb - 0.05) lab('WHY?', 320, 580, 140, YEL, pop(lt, wb - 0.05), -0.12); shade(); } });
    cue(st, 'whoosh'); cue(st + wp, 'pop', { gain: 0.7 }); cue(st + wb, 'boing', { gain: 0.5 }); }

  // 1 planned city
  { const st = cut(1), wj = Wd('jaipur', 1) - st, wy = Wd('seventeen', 1) - st, wpl = Wd('planned', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 830], zoom: 0.09, note: 'city blocks pop into a neat grid',
      draw(lt, d, t) { stripes('#35d07f', '#2fbf67', t); rr(130, 520, 820, 680, 40, '#fff3d6');
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const a = pop(lt, 0.2 + (r * 3 + c) * 0.18); if (a <= 0) continue; ctx.save(); ctx.translate(285 + c * 255, 670 + r * 195); ctx.scale(a, a); rr(-108, -78, 216, 156, 22, '#f7b98f'); house(-82, 62, 74, 86, PALE, 'b'); house(10, 62, 74, 106, PALE, 'a'); ctx.restore(); }
        const g = seg(lt, wpl - 0.7, wpl + 0.1); if (g > 0) { [767, 962].forEach((y) => line(160, y, 160 + 760 * g, y, '#6b6490', 22)); [412, 667].forEach((x) => line(x, 550, x, 550 + 620 * g, '#6b6490', 22));
          const cx = 160 + ((t * 260) % 740); circ(cx, 767, 20, RED); circ(412, 560 + ((t * 200) % 600), 20, BLUE); }
        K.pill('JAIPUR', 540, 190, 100, '#e8447a', '#fff', pop(lt, wj - 0.1)); K.pill('FOUNDED 1727', 540, 360, 70, YEL, '#222', pop(lt, wy)); K.pill('PLANNED CITY', 540, 1230, 62, BLUE, '#fff', pop(lt, wpl - 0.45)); shade(); } });
    cue(st, 'whoosh'); cue(st + wj, 'pop', { gain: 0.6 }); cue(st + wy, 'thud', { gain: 0.4 }); cue(st + wpl, 'slide', { dur: 0.7, gain: 0.4 }); }

  // 2 royal visit
  { const st = cut(2), wy = Wd('eighteen', 2) - st, wpr = Wd('prince', 2) - st, wv = Wd('visit', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 850], zoom: 0.08, note: 'prince with crown walks up a red carpet; pale city',
      draw(lt, d, t) { csky(t, '#ffb13b', '#fff0b8'); house(-30, 1290, 340, 600, PALE, 'a'); house(330, 1290, 420, 470, PALE, 'c'); house(780, 1290, 340, 640, PALE, 'a'); ground('#e9b36b');
        poly([[330, 1290], [750, 1290], [940, 1920], [140, 1920]], '#d6304c');
        for (let i = 0; i < 11; i++) { const x = i * 108; poly([[x, 470], [x + 100, 470], [x + 50, 545 + Math.sin(t * 5 + i) * 8]], [RED, BLUE, GRN, YEL][i % 4]); } line(-20, 470, 1100, 470, '#7a4a2b', 8);
        const x = lerp(120, 540, eo(seg(lt, 0, wv + 0.2))), walking = lt < wv + 0.2; const y = 1320, s = 1.0;
        K.person({ x, y, s, coat: BLUE, coatShade: '#2563cc', walk: walking ? lt * 11 : null, scarf: RED, arm: walking ? K.POSE.down : K.POSE.cheer, eyes: 'happy', mouth: 'grin' }); crown(x, y, s);
        K.pill('1876', 540, 200, 120, RED, '#fff', pop(lt, wy)); K.pill('A ROYAL VISITOR', 540, 370, 56, '#fff', '#222', pop(lt, wpr - 0.4)); K.pill('PRINCE OF WALES', 540, 1235, 60, YEL, '#222', pop(lt, wpr)); shade(); } });
    cue(st, 'whoosh'); cue(st + wy, 'slam', { gain: 0.5 }); cue(st + wpr, 'pop', { gain: 0.5 }); cue(st + wv, 'sparkle', { dur: 0.7, gain: 0.3 }); }

  // 3 the repaint
  { const st = cut(3), wsy = Wd('story', 3) - st, wm = Wd('maharaja', 3) - st, wh = Wd('had', 3) - st, wp = Wd('pink', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 850], zoom: 0.07, note: 'paint sweeps cream city into pink; maharaja cheers',
      draw(lt, d, t) { csky(t); street(t, PALE); const k = eio(seg(lt, wh - 0.2, wp + 0.35)); const ex = -40 + k * 1160;
        if (k > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-60, 0, ex + 60, 1322); ctx.clip(); street(t, PINKS); ctx.restore(); }
        if (k > 0.01 && k < 0.99) { rr(ex - 30, 620, 60, 640, 26, '#e8447a'); rr(ex - 36, 600, 72, 50, 18, '#fff'); line(ex, 1260, ex + 110, 1330, '#7a4a2b', 26); for (let i = 0; i < 8; i++) circ(ex + 40 + hash(i) * 60, 640 + ((hash(i + 3) * 600 + t * 500) % 600), 12, '#e8447a'); }
        const mx = 230, a = pop(lt, wm - 0.45); if (a > 0) { const s = 0.8 * a; K.person({ x: mx, y: 1370, s, coat: '#8e44d6', coatShade: '#7232b5', stache: true, arm: lt > wp ? K.POSE.cheer : K.POSE.point, eyes: 'happy', mouth: 'grin' }); turban(mx, 1370, s); }
        K.pill('THE POPULAR STORY...', 540, 200, 60, BLUE, '#fff', pop(lt, wsy - 0.4)); K.pill('THE MAHARAJA', 540, 350, 62, '#8e44d6', '#fff', pop(lt, wm)); if (lt > wp) K.pill('PAINT IT PINK!', 640, 1220, 70, '#e8447a', '#fff', pop(lt, wp)); shade(); } });
    cue(st, 'whoosh'); cue(st + wm, 'pop', { gain: 0.5 }); cue(st + wh - 0.2, 'slide', { dur: 1.2, gain: 0.5 }); cue(st + wp + 0.3, 'sparkle', { dur: 0.9, gain: 0.4 }); }

  // 4 colour of welcome
  { const st = cut(4), ws = Wd('seen', 4) - st, ww = Wd('welcome', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 850], zoom: 0.12, note: 'pink gate doors swing open, host welcomes',
      draw(lt, d, t) { stripes('#ffd23f', '#ffbf2f', t); rr(150, 520, 780, 800, 40, P1); for (let i = 0; i < 5; i++) dome(240 + i * 150, 525, 52, P2); arch(540, 1320, 480, 680, '#7ad8ff');
        const o = eio(seg(lt, 0.15, ws + 0.4)); const dw = 232 * (1 - 0.82 * o); rr(304, 800, dw, 520, 14, DARK); rr(776 - dw, 800, dw, 520, 14, DARK);
        const a = pop(lt, ws - 0.3); if (a > 0) K.person({ x: 540, y: 1330, s: 0.82 * a, coat: '#e8447a', coatShade: '#c42f62', arm: K.POSE.cheer, eyes: 'happy', mouth: 'grin', blush: 1, bob: Math.sin(t * 7) * 8 });
        for (let i = 0; i < 17; i++) { const u = i / 16; circ(170 + u * 740, 600 + Math.sin(u * Math.PI) * 90 + Math.sin(t * 4 + i) * 5, 27, i % 2 ? ORG : YEL); }
        confetti(t, 20, ['#e8447a', '#fff', GRN]);
        K.pill('WHY PINK?', 540, 200, 96, '#e8447a', '#fff', pop(lt, 0.05)); if (lt > ww - 0.1) K.pill('A COLOUR OF WELCOME', 540, 370, 60, GRN, '#06402a', pop(lt, ww - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + 0.15, 'slide', { dur: 0.6, gain: 0.4 }); cue(st + ww, 'sparkle', { dur: 0.8, gain: 0.4 }); }

  // 5 rule + today
  { const st = cut(5), wr = Wd('rule', 5) - st, wc = Wd('old', 5) - st, wt = Wd('today', 5) - st;
    add({ id: 'S06A', at: st, cam: [540, 820], zoom: 0.1, note: 'scroll rule: keep it pink, stamp',
      draw(lt, d, t) { lin('#7a5cff', '#c9b8ff', 0, H); rr(190, 470, 700, 720, 30, '#fff3d6'); rr(150, 435, 780, 80, 40, '#e9b36b'); rr(150, 1150, 780, 80, 40, '#e9b36b');
        for (let i = 0; i < 4; i++) rr(260, 575 + i * 62, (560 - (i % 3) * 90) * eo(seg(lt, 0.15 + i * 0.15, 0.6 + i * 0.15)), 24, 12, '#c9a97c');
        house(430, 1100, 220, 250, PINKS, 'a');
        if (lt > wr - 0.05) { ctx.save(); ctx.translate(540, 860); const k = lerp(2.2, 1, eo(seg(lt, wr - 0.05, wr + 0.15))); ctx.scale(k, k); ctx.rotate(-0.16); ctx.lineWidth = 16; ctx.strokeStyle = RED; ctx.beginPath(); ctx.roundRect(-290, -80, 580, 160, 26); ctx.stroke(); rr(-282, -72, 564, 144, 20, 'rgba(255,243,214,.9)'); ctx.font = '900 86px Inter'; ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('KEEP IT PINK', 0, 5); ctx.restore(); }
        K.pill('SOON AFTER...', 540, 190, 70, YEL, '#222', pop(lt, 0.05)); K.pill('IT BECAME A RULE', 540, 335, 62, RED, '#fff', pop(lt, wr)); shade(); } });
    cue(st, 'whoosh'); cue(st + wr, 'slam', { gain: 0.6 });
    const s2 = st + wc - 0.2;
    add({ id: 'S06B', at: s2, cam: [540, 850], zoom: 0.08, note: 'today: auto rickshaw drives past pink buildings',
      draw(lt, d, t) { const td = wt - (s2 - st); csky(t); for (let i = 0; i < 4; i++) house(-60 + i * 300, 1150, 280, 480 + (i % 2) * 110, PINKS, i % 2 ? 'c' : 'a'); ground('#f4c77b'); rr(-100, 1160, 1300, 150, 0, '#6b6490'); for (let x = -80; x < 1100; x += 170) rr(x, 1228, 90, 14, 7, YEL);
        const x = lerp(150, 880, seg(lt, 0, d)), y = 1250 + Math.sin(t * 22) * 3; ctx.save(); ctx.translate(x, y); rr(-150, -215, 280, 70, 36, YEL); rr(-140, -165, 20, 100, 6, '#127a52'); rr(-30, -165, 20, 100, 6, '#127a52'); rr(100, -165, 22, 100, 6, '#127a52'); rr(-155, -95, 310, 85, 30, '#17a06b'); circ(160, -55, 16, YEL);
          [-100, 105].forEach((wx) => { circ(wx, -5, 42, '#2b2340'); circ(wx, -5, 16, '#e9ecff'); line(wx - Math.cos(t * 12) * 30, -5 - Math.sin(t * 12) * 30, wx + Math.cos(t * 12) * 30, -5 + Math.sin(t * 12) * 30, '#e9ecff', 6); }); circ(45, -128, 36, '#f1dfc8'); circ(56, -133, 6, '#1b1410'); ctx.restore();
        K.pill('THE OLD CITY', 540, 200, 76, BLUE, '#fff', pop(lt, 0.05)); if (lt > td - 0.5) K.pill('STILL PINK TODAY!', 540, 360, 70, '#e8447a', '#fff', pop(lt, td - 0.5)); shade(); } });
    cue(s2, 'whoosh'); cue(st + wt, 'sparkle', { dur: 0.7, gain: 0.35 }); }

  // 6 question + tagline
  { const st = cut(6), wp = Wd('pink', 6) - st, wbl = Wd('blue', 6) - st, wtl = Wd('tell', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 780], zoom: 0.05, note: 'A pink city vs B blue city, tagline',
      draw(lt, d, t) { csky(t); ground(); const a = pop(lt, 0.1), b = pop(lt, 0.25);
        const side = (x, pal, sc, hi) => { if (sc <= 0) return; ctx.save(); ctx.translate(x, 1100 - hi * 25); ctx.scale(sc * (1 + hi * 0.05), sc * (1 + hi * 0.05)); house(-220, 0, 180, 360, pal, 'c'); house(40, 0, 180, 400, pal, 'a'); house(-100, 20, 200, 290, pal, 'b'); ctx.restore(); };
        const ha = eo(seg(lt, wp, wp + 0.2)) * (1 - eo(seg(lt, wbl, wbl + 0.2))), hb = eo(seg(lt, wbl, wbl + 0.2));
        side(285, PINKS, a, ha); side(795, BLUES, b, hb);
        K.pill('YOUR CITY: WHICH COLOUR?', 540, 200, 54, '#222', '#fff', pop(lt, 0.05)); K.pill('A: PINK', 285, 480, 66, '#e8447a', '#fff', pop(lt, wp - 0.1)); K.pill('B: BLUE', 795, 480, 66, BLUE, '#fff', pop(lt, wbl - 0.1));
        lab('VS', 540, 640, 100, YEL, pop(lt, wp + 0.1));
        K.pill('Facts that blow your mind!', 540, 1220, 52, YEL, '#222', pop(lt, Math.min(d - 1.0, wtl))); shade(); } });
    cue(st, 'whoosh'); cue(st + wp, 'pop', { gain: 0.5 }); cue(st + wbl, 'pop', { gain: 0.5 }); cue(st + wtl, 'sparkle', { dur: 0.6, gain: 0.2 }); }

  return { shots: S, cues: CUES };
}

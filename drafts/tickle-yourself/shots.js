// WHY CAN'T YOU TICKLE YOURSELF? bright colourful shot list (English audio)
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
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', TEAL = '#12c2b3', BLUE = '#2f7bff', GRN = '#35d07f', PINK = '#ff6bd6', SKIN = '#ffd2a6', BRAIN = '#ff8fb1', INK = '#1b1410';
  const circ = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const rr = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const stroke = (pts, col, w) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  const lin = (c0, c1, y0 = 0, y1 = H) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); };
  const cloud = (x, y, s) => [[0, 0, 60], [55, -22, 70], [120, 0, 58], [60, 18, 62]].forEach(([dx, dy, r]) => circ(x + dx * s, y + dy * s, r * s, 'rgba(255,255,255,.95)'));
  const shade = () => { const g = ctx.createLinearGradient(0, 1370, 0, H); g.addColorStop(0, 'rgba(25,10,70,0)'); g.addColorStop(0.3, 'rgba(25,10,70,0.55)'); g.addColorStop(1, 'rgba(25,10,70,0.75)'); ctx.fillStyle = g; ctx.fillRect(-100, 1370, W + 200, H - 1370 + 100); };
  const sky = (t) => { lin('#2aa8ff', '#c9f1ff', 0, H); circ(900, 330, 90, YEL); circ(900, 330, 125 + Math.sin(t * 3) * 8, 'rgba(255,210,63,.25)');
    cloud(((t * 28) % 1500) - 250, 480, 1.2); cloud(((t * 17 + 700) % 1500) - 250, 690, 0.9);
    ctx.fillStyle = '#4ddb7c'; ctx.beginPath(); ctx.ellipse(300, 1430, 900, 260, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#2fbf67'; ctx.beginPath(); ctx.ellipse(900, 1520, 800, 240, 0, 0, TAU); ctx.fill(); };
  const rays = (c0, c1, t, cx = 540, cy = 750) => { ctx.fillStyle = c0; ctx.fillRect(0, 0, W, H); ctx.fillStyle = c1; for (let i = 0; i < 14; i++) { const a = i * TAU / 14 + t * 0.15; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 1900, a, a + TAU / 28); ctx.closePath(); ctx.fill(); } };
  const feather = (x, y, s, rot, col = YEL) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, -90, 44, 105, 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); stroke([[0, -180], [0, 60]], '#fff', 10); for (let i = 0; i < 6; i++) { stroke([[0, -150 + i * 28], [-34, -170 + i * 28]], ORG, 5); stroke([[0, -150 + i * 28], [34, -170 + i * 28]], ORG, 5); } ctx.restore(); };
  // brain seen from the side, facing left; cb = cerebellum highlight 0..1
  const brain = (x, y, s, t, cb = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(40, 110, 70, 150, 35, '#e66f93');
    [[-170, 10, 110], [-80, -80, 130], [60, -95, 135], [175, -20, 115], [-70, 55, 125], [70, 40, 130]].forEach(([a, b, r]) => circ(a, b, r + 12, '#c94f78'));
    [[-170, 10, 110], [-80, -80, 130], [60, -95, 135], [175, -20, 115], [-70, 55, 125], [70, 40, 130]].forEach(([a, b, r]) => circ(a, b, r, BRAIN));
    ctx.strokeStyle = '#e66f93'; ctx.lineWidth = 14; ctx.lineCap = 'round'; [[-170, -10], [-70, -120], [60, -130], [160, -40], [-90, 40], [40, 0], [-10, -50]].forEach(([a, b], i) => { ctx.beginPath(); ctx.arc(a, b, 46, i * 1.3, i * 1.3 + 2.4); ctx.stroke(); });
    const k = 1 + cb * 0.08 * Math.sin(t * 7);
    ctx.save(); ctx.translate(165, 140); ctx.scale(k, k); if (cb > 0) circ(0, 0, 150, `rgba(255,255,120,${0.5 * cb})`);
    ctx.beginPath(); ctx.ellipse(0, 0, 112, 78, -0.25, 0, TAU); ctx.fillStyle = cb > 0.5 ? YEL : '#e66f93'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = cb > 0.5 ? ORG : '#c94f78'; ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(0, i * 25 - 40, 90 - Math.abs(i) * 12, 45, -0.25, 0.5, 2.6); ctx.stroke(); } ctx.restore(); ctx.restore(); };
  const hand = (x, y, s, rot, col = SKIN, sleeve = true) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); [-54, -18, 18, 54].forEach((fx, i) => rr(fx - 17, -150 + (i === 0 || i === 3 ? 30 : 0), 34, 130, 17, col)); ctx.save(); ctx.translate(-66, 20); ctx.rotate(-0.9); rr(-18, -90, 36, 110, 18, col); ctx.restore(); rr(-76, -50, 152, 150, 60, col); rr(-60, 70, 120, 200, 30, col); if (sleeve) rr(-70, 190, 140, 100, 24, BLUE); ctx.restore(); };
  const kid = (o) => K.person({ coat: ORG, coatShade: '#d96f10', pants: '#2b4a8a', ...o });
  const laughs = (lt, x, y, a = 1) => { for (let i = 0; i < 4; i++) { const k = (lt * 0.9 + i / 4) % 1; ctx.save(); ctx.globalAlpha = a * (1 - k); bigText('HA!', x + (i % 2 ? 1 : -1) * (230 + k * 90), y - k * 260 + i * 60, 64, '#fff', (i % 2 ? 0.2 : -0.2)); ctx.restore(); } };
  const bot = (x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-110, -110, 220, 200, 44, '#dfe8ff'); rr(-84, -78, 168, 100, 30, '#22305f'); const bl = Math.sin(t * 2.3) > 0.96 ? 4 : 18; [-38, 38].forEach((e) => rr(e - 18, -28 - bl, 36, bl * 2, 14, '#4dffd2')); stroke([[0, -110], [0, -160]], '#dfe8ff', 14); circ(0, -172, 22, Math.sin(t * 6) > 0 ? RED : YEL); rr(-80, 90, 160, 150, 30, '#aebbe0'); ctx.restore(); };

  // ---- 0 hook
  { const st = cut(0), wy = Wd('why', 0) - st, wb = Wd('barely', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 820], zoom: 0.1, note: 'kid tickles own belly with a feather, bored face: BARELY WORKS',
      draw(lt, d, t) { sky(t); const wig = Math.sin(lt * 16);
        kid({ x: 500, y: 1240, s: 1.4, arm: { l: [-150 , -170], r: [175 + wig * 18, -190] }, eyes: lt < wy ? 'happy' : 'n', mouth: lt < wy ? 'smile' : 'flat', brow: lt > wy ? 0.8 : 0.2, holdR: (hx, hy) => feather(hx - 10, hy, 1.15, -1.75 + wig * 0.22, PINK) });
        for (let i = 0; i < 3; i++) stroke([[300 - i * 8, 880 + i * 55], [240 - i * 8 + wig * 14, 870 + i * 62]], '#fff', 12);
        K.pill('TICKLE YOURSELF?', 540, 260, 76, RED, '#fff', pop(lt, 0.05)); if (lt > wb - 0.1) { K.pill('BARELY WORKS!', 540, 420, 76, YEL, '#222', pop(lt, wb - 0.1)); }
        shade(); } });
    cue(st, 'whoosh'); cue(st + 0.3, 'boing', { gain: 0.45 }); cue(st + wb, 'slam', { gain: 0.45 }); }

  // ---- 1 brain predicts
  { const st = cut(1), wg = Wd('guesses', 1) - st, wf = Wd('before', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.09, note: 'brain with thought bubble showing the hand before it arrives',
      draw(lt, d, t) { rays('#7a5cff', '#8b70ff', t);
        brain(450, 920 + Math.sin(lt * 4) * 12, 1.25, t);
        const a = pop(lt, wg - 0.1); if (a > 0) { circ(640, 690, 24 * a, '#fff'); circ(690, 630, 36 * a, '#fff'); ctx.save(); ctx.translate(760, 480); ctx.scale(a, a); circ(0, 0, 190, '#fff'); hand(0, 0 + Math.sin(lt * 8) * 14, 0.6, -0.3 + Math.sin(lt * 8) * 0.12); ctx.restore(); }
        K.pill('YOUR BRAIN GUESSES', 540, 220, 68, YEL, '#222', pop(lt, 0.05)); if (lt > wf - 0.1) K.pill('BEFORE YOU FEEL IT', 540, 1210, 62, GRN, '#06402a', pop(lt, wf - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wg, 'pop', { gain: 0.5 }); cue(st + wf, 'pop', { gain: 0.5 }); }

  // ---- 2 cerebellum
  { const st = cut(2), wb = Wd('back', 2) - st, wc = Wd('cerebellum', 2) - st;
    add({ id: 'S03', at: st, cam: [600, 800], zoom: 0.14, note: 'brain, cerebellum at the back lights up',
      draw(lt, d, t) { lin('#12c2b3', '#b6f5d8', 0, H); circ(540, 760, 430, 'rgba(255,255,255,.28)');
        const cb = eo(seg(lt, wb - 0.1, wb + 0.4)); brain(490, 720, 1.35, t, cb);
        if (lt > wb) { const a = eo(seg(lt, wb, wb + 0.4)); stroke([[720, 1130], [720, lerp(1130, 1020, a)]], '#222', 16); }
        K.pill('AT THE BACK', 540, 250, 70, BLUE, '#fff', pop(lt, wb - 0.1)); K.pill('CEREBELLUM', 600, 1180, 86, YEL, '#222', pop(lt, wc - 0.05));
        for (let i = 0; i < 6; i++) K.sparkle(720 + (hash(i) - 0.5) * 380, 910 + (hash(i + 7) - 0.5) * 300, 0.45, t * 2 + i, cb * (0.5 + 0.5 * Math.sin(t * 5 + i))); shade(); } });
    cue(st, 'whoosh'); cue(st + wb, 'pop', { gain: 0.5 }); cue(st + wc, 'sparkle', { dur: 0.7, gain: 0.4 }); }

  // ---- 3 turned down, scans weaker
  { const st = cut(3), wd = Wd('down', 3) - st, ws = Wd('scans', 3) - st, ww = Wd('weaker', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'volume slider drops; two bars: someone else big vs your own small',
      draw(lt, d, t) { lin('#ff8a1f', '#ffd23f', 0, H);
        const k = eio(seg(lt, wd - 0.45, wd + 0.25));
        const first = 1 - eo(seg(lt, ws - 0.25, ws));
        if (first > 0) { ctx.save(); ctx.globalAlpha = first; rr(440, 420, 200, 720, 100, '#fff'); const top = lerp(470, 920, k); rr(470, top, 140, 1110 - top, 70, RED); circ(540, top + 40, 115, BLUE); bigText('FEEL', 540, top + 40, 56, '#fff'); ctx.restore();
          K.pill('TURNED DOWN', 540, 270, 76, BLUE, '#fff', pop(lt, wd - 0.3) * (first > 0.5 ? 1 : 0)); }
        if (first < 1) { const g = eo(seg(lt, ws - 0.1, ws + 0.5));
          K.pill('BRAIN SCANS', 540, 270, 76, '#fff', '#c2185b', pop(lt, ws - 0.1));
          rr(130, 1040, 820, 20, 10, '#7a3b00');
          rr(210, 1040 - 560 * g, 270, 560 * g, 30, PINK); rr(600, 1040 - lerp(560, 240, eio(seg(lt, ww - 0.2, ww + 0.4))) * g, 270, lerp(560, 240, eio(seg(lt, ww - 0.2, ww + 0.4))) * g, 30, TEAL);
          K.pill('SOMEONE ELSE', 345, 1140, 40, PINK, '#fff', g); K.pill('YOURSELF', 735, 1140, 40, TEAL, '#fff', g);
          if (lt > ww) K.pill('WEAKER!', 735, 660 + Math.sin(lt * 7) * 8, 58, RED, '#fff', pop(lt, ww)); } shade(); } });
    cue(st, 'whoosh'); cue(st + wd - 0.3, 'zip', { gain: 0.5 }); cue(st + ws, 'whoosh', { gain: 0.5 }); cue(st + ww, 'pop', { gain: 0.5 }); }

  // the robot rig: left hand pushes a lever, the robot moves a feather on the right palm after `lag` seconds
  const rig = (lt, t, lag, laugh) => {
    const move = (tt) => Math.sin(tt * 7);
    rr(60, 1080, 960, 60, 26, '#9a5b2e');
    // lever + own hand
    const a = move(lt) * 0.35; ctx.save(); ctx.translate(250, 1080); ctx.rotate(a); rr(-18, -250, 36, 250, 18, '#44507a'); circ(0, -255, 46, RED); ctx.restore();
    hand(250 + Math.sin(a) * 255, 1080 - Math.cos(a) * 255 + 40, 0.72, a);
    // other palm
    ctx.save(); ctx.translate(820, 960); ctx.rotate(laugh ? Math.sin(lt * 30) * 0.05 : 0); hand(0, -20, 0.95, 0); ctx.restore();
    bot(560, 590, 0.85, t);
    const fx = 820 + move(lt - lag) * 70; stroke([[620, 730], [720, 640], [fx + 40, 720]], '#aebbe0', 30); circ(720, 640, 24, '#dfe8ff'); feather(fx + 20, 790, 0.7, 2.9 + move(lt - lag) * 0.2, YEL);
  };

  // ---- 4 robot experiment
  { const st = cut(4), wsci = Wd('scientists', 4) - st, wown = Wd('own', 4) - st, wrob = Wd('robot', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.07, note: 'lever moves, robot feather copies on the other palm',
      draw(lt, d, t) { stripesBg(t, '#2f7bff', '#3d88ff'); rig(lt, t, 0, false);
        K.pill('ROBOT TEST', 540, 250, 82, YEL, '#222', pop(lt, wsci - 0.1));
        if (lt > wown - 0.2) K.pill('YOU MOVE IT...', 320, 1200, 52, '#fff', '#222', pop(lt, wown - 0.2)); if (lt > wrob - 0.15) K.pill('ROBOT TICKLES', 730, 415, 54, GRN, '#06402a', pop(lt, wrob - 0.15)); shade(); } });
    cue(st, 'whoosh'); cue(st + wsci, 'pop', { gain: 0.5 }); cue(st + wrob, 'boing', { gain: 0.45 }); }
  function stripesBg(t, c0, c1) { ctx.fillStyle = c0; ctx.fillRect(0, 0, W, H); ctx.fillStyle = c1; for (let i = -2; i < 14; i++) { const x = i * 200 + ((t * 40) % 200); ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 100, 0); ctx.lineTo(x - 600, H); ctx.lineTo(x - 700, H); ctx.fill(); } }

  // ---- 5 delay -> more tickly
  { const st = cut(5), wwait = Wd('waited', 5) - st, wfif = Wd('fifth', 5) - st, wmore = Wd('more', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.09, note: 'stopwatch 0.2 s delay, then kid laughing: MORE TICKLY',
      draw(lt, d, t) { const felt = lt > wmore - 0.45;
        if (!felt) { rays('#ff4f8b', '#ff629a', t); circ(540, 780, 320, '#22305f'); circ(540, 780, 285, '#fff'); rr(500, 400, 80, 80, 20, '#22305f');
          for (let i = 0; i < 20; i++) { const a = i * TAU / 20; stroke([[540 + Math.sin(a) * 235, 780 - Math.cos(a) * 235], [540 + Math.sin(a) * 265, 780 - Math.cos(a) * 265]], '#22305f', 10); }
          const p = eio(seg(lt, wwait - 0.1, wfif + 0.5)); ctx.beginPath(); ctx.moveTo(540, 780); ctx.arc(540, 780, 220, -TAU / 4, -TAU / 4 + TAU * 0.2 * p); ctx.closePath(); ctx.fillStyle = ORG; ctx.fill();
          const a = TAU * 0.2 * p; stroke([[540, 780], [540 + Math.sin(a) * 240, 780 - Math.cos(a) * 240]], RED, 20); circ(540, 780, 28, RED);
          K.pill('TINY DELAY', 540, 250, 82, YEL, '#222', pop(lt, wwait - 0.1)); if (lt > wfif - 0.1) K.pill('0.2 SECONDS', 540, 1190, 80, BLUE, '#fff', pop(lt, wfif - 0.1)); }
        else { rays('#35d07f', '#46da8d', t); const j = Math.sin(lt * 26);
          kid({ x: 540 + j * 10, y: 1180, s: 1.22, bob: -Math.abs(j) * 18, arm: K.POSE.cheer, eyes: 'happy', mouth: 'grin', blush: 1, lean: 0 });
          laughs(lt, 540, 800); feather(800 + j * 25, 1080, 0.9, -0.9 + j * 0.2, PINK);
          K.pill('MORE TICKLY!', 540, 260, 88, RED, '#fff', pop(lt, wmore - 0.35)); }
        shade(); } });
    cue(st, 'whoosh'); cue(st + wwait, 'tock', { gain: 0.5 }); cue(st + wfif, 'tock', { gain: 0.5 }); cue(st + wmore - 0.4, 'boing', { gain: 0.55 }); cue(st + wmore, 'sparkle', { dur: 0.7, gain: 0.4 }); }

  // ---- 6 why useful
  { const st = cut(6), wp = Wd('probably', 6) - st, wn = Wd('notice', 6) - st, wbug = Wd('bug', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.1, note: 'bug walks onto an arm, alert burst: NOTICE SURPRISES',
      draw(lt, d, t) { sky(t);
        ctx.save(); ctx.translate(540, 900); rr(-640, -80, 330, 190, 40, BLUE); rr(-380, -70, 620, 170, 80, SKIN); ctx.restore(); hand(860, 915, 0.85, Math.PI / 2, SKIN, false);
        const bx = lerp(1000, 520, eio(seg(lt, 0.3, wbug + 0.2))), by = 795 + Math.sin(lt * 18) * 5;
        for (let i = -1; i <= 1; i++) { const w = Math.sin(lt * 26 + i * 2) * 14; stroke([[bx + i * 38, by], [bx + i * 54 + w, by + 52]], INK, 9); stroke([[bx + i * 38, by - 10], [bx + i * 54 - w, by - 62]], INK, 9); }
        ctx.beginPath(); ctx.ellipse(bx, by - 8, 76, 52, 0, 0, TAU); ctx.fillStyle = RED; ctx.fill(); stroke([[bx - 20, by - 8], [bx + 74, by - 8]], INK, 7); circ(bx - 74, by - 8, 34, INK); circ(bx - 86, by - 18, 8, '#fff'); [[0, -34], [34, -28], [10, 18], [42, 14]].forEach(([a, b]) => circ(bx + a, by + b, 10, INK));
        if (lt > wn) for (let i = 0; i < 3; i++) { const k = (lt * 1.1 + i / 3) % 1; ctx.strokeStyle = `rgba(255,59,87,${1 - k})`; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(bx, by, 100 + k * 150, 0, TAU); ctx.stroke(); }
        if (lt > wbug - 0.1) bigText('!', bx, 570, 190 * pop(lt, wbug - 0.1), YEL);
        K.pill('PROBABLY HELPS YOU', 540, 260, 62, '#fff', '#222', pop(lt, 0.08)); K.pill('NOTICE SURPRISES', 540, 400, 68, RED, '#fff', pop(lt, wn - 0.1)); K.pill('LIKE A BUG!', 540, 1200, 66, YEL, '#222', pop(lt, wbug - 0.1)); shade(); } });
    cue(st, 'whoosh'); cue(st + wn, 'pop', { gain: 0.5 }); cue(st + wbug, 'boing', { gain: 0.5 }); }

  // ---- 7 question + tagline
  { const st = cut(7), wf = Wd('friend', 7) - st, wfam = Wd('family', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.06, note: 'A: FRIEND vs B: FAMILY, tagline',
      draw(lt, d, t) { sky(t);
        K.pill('WHO GETS YOU WORSE?', 540, 260, 62, RED, '#fff', pop(lt, 0.05));
        const j = Math.sin(t * 9);
        kid({ x: 290, y: 890, s: 0.85, bob: -Math.abs(j) * 12, arm: K.POSE.cheer, eyes: 'happy', mouth: 'grin', coat: GRN, coatShade: '#22a862', blush: 0.7 });
        K.person({ x: 790, y: 890, s: 0.9, bob: -Math.abs(Math.cos(t * 9)) * 12, arm: K.POSE.cheer, eyes: 'happy', mouth: 'grin', coat: PINK, coatShade: '#d94fb4', pants: '#2b4a8a', blush: 0.7, hat: 'flat', hatCol: BLUE });
        K.pill('A: FRIEND', 285, 1000, 62, GRN, '#06402a', pop(lt, wf - 0.05)); K.pill('B: FAMILY', 795, 1000, 62, BLUE, '#fff', pop(lt, wfam - 0.15));
        K.pill('Facts that blow your mind!', 540, 1180, 50, YEL, '#222', pop(lt, Math.min(d - 1.2, wfam + 0.5))); shade(); } });
    cue(st, 'whoosh'); cue(st + wf, 'pop', { gain: 0.5 }); cue(st + wfam, 'pop', { gain: 0.5 }); cue(st + wfam + 0.6, 'sparkle', { dur: 0.6, gain: 0.25 }); }

  return { shots: S, cues: CUES };
}

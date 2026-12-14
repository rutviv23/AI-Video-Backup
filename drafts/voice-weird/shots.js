// WHY DOES YOUR VOICE SOUND WEIRD IN A RECORDING: bright, cheerful shot list.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, t0, dur = 0.28) => eob(seg(lt, t0, t0 + dur));
  const RED = '#ff3b57', YEL = '#ffd23f', ORG = '#ff8a1f', BLUE = '#2f7bff', GRN = '#22b866', PINK = '#ff5fb0', NAVY = '#14306b', INK = '#3a2108', SKIN = '#ffc193', SKINS = '#f2a56f', HAIR = '#5a2f86';
  const pill = K.pill;
  const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const ell = (x, y, a, b, f, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, a, b, rot, 0, TAU); ctx.fillStyle = f; ctx.fill(); };
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const ln = (x1, y1, x2, y2, c, w) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); };
  const arc = (x, y, r, a0, a1, c, w) => { ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); };
  const bg = (c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); };
  const rays = (x, y, t, c) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.12); ctx.fillStyle = c; for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1500, -130); ctx.lineTo(1500, 130); ctx.fill(); } ctx.restore(); };
  // sound rings spreading from (x,y) between angles
  const waves = (x, y, t, c, r0, r1, a0 = 0, a1 = TAU, n = 3, w = 18, speed = 0.9) => { for (let i = 0; i < n; i++) { const u = (t * speed + i / n) % 1; ctx.save(); ctx.globalAlpha = 1 - u * 0.85; arc(x, y, lerp(r0, r1, u), a0, a1, c, w); ctx.restore(); } };
  // head: origin = face centre. mood: smile | talk | shock | cringe | grin
  const head = (x, y, s, mood = 'smile', t = 0, o = {}) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (!o.noBody) { rr(-190, 210, 380, 300, 130, o.shirt || PINK); rr(-60, 170, 120, 100, 30, SKINS); }
    [-1, 1].forEach((k) => { ell(k * 232, 10, 48, 66, SKINS); ell(k * 236, 10, 24, 38, '#e08c5a'); });
    circ(0, 0, 230, SKIN);
    ctx.fillStyle = HAIR; ctx.beginPath(); ctx.arc(0, -10, 236, Math.PI * 1.04, Math.PI * 1.96); ctx.quadraticCurveTo(90, -90, -40, -150); ctx.quadraticCurveTo(-130, -70, -228, -38); ctx.fill();
    const blink = (t % 2.6) > 2.48;
    [-85, 85].forEach((dx) => { if (mood === 'cringe') { ln(dx - 30, -22, dx + 8 * Math.sign(-dx), 0, INK, 15); ln(dx - 30, 22, dx + 8 * Math.sign(-dx), 0, INK, 15); }
      else if (mood === 'grin') arc(dx, 10, 34, Math.PI * 1.1, Math.PI * 1.9, INK, 15);
      else if (mood === 'shock') { circ(dx, 0, 52, '#fff'); circ(dx, 2, 22, INK); circ(dx - 8, -6, 8, '#fff'); }
      else if (blink) ln(dx - 28, 0, dx + 28, 0, INK, 14); else { circ(dx, 0, 28, INK); circ(dx - 9, -10, 10, '#fff'); } });
    ell(-140, 75, 36, 22, 'rgba(255,90,120,.45)'); ell(140, 75, 36, 22, 'rgba(255,90,120,.45)');
    if (mood === 'talk') { const m = 22 + 28 * Math.abs(Math.sin(t * 11)); ell(0, 115, 55, m, '#7a2230'); }
    else if (mood === 'shock') ell(0, 125, 44, 58, '#7a2230');
    else if (mood === 'cringe') { ctx.beginPath(); ctx.moveTo(-75, 125); for (let i = 1; i <= 6; i++) ctx.lineTo(-75 + i * 25, 125 + (i % 2 ? -20 : 8)); ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.lineJoin = 'round'; ctx.stroke(); }
    else if (mood === 'grin') { ctx.beginPath(); ctx.arc(0, 90, 80, 0, Math.PI); ctx.fillStyle = '#7a2230'; ctx.fill(); rr(-62, 92, 124, 24, 8, '#fff'); }
    else arc(0, 70, 75, 0.35, Math.PI - 0.35, INK, 15);
    ctx.restore(); };
  // phone with a little waveform; origin = centre
  const phone = (x, y, s, t, col = RED, amp = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    rr(-150, -270, 300, 540, 56, NAVY); rr(-128, -240, 256, 480, 34, '#fff');
    for (let i = 0; i < 9; i++) { const h = 30 + amp * 150 * Math.abs(Math.sin(t * 7 + i * 1.3)) * (1 - Math.abs(i - 4) / 7); rr(-112 + i * 26, -40 - h / 2, 17, h, 8, col); }
    circ(0, 140, 54, col); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-18, 112); ctx.lineTo(32, 140); ctx.lineTo(-18, 168); ctx.fill(); ctx.restore(); };
  // equaliser: hs = bar heights (low -> high notes)
  const bars = (x, y, hs, cols, t) => { rr(x - 420, y - 470, 840, 540, 50, '#fff'); hs.forEach((h, i) => { const hh = h * (0.92 + 0.08 * Math.sin(t * 6 + i)); rr(x - 355 + i * 122, y - hh, 90, hh, 30, cols[i]); });
    ctx.fillStyle = NAVY; ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.fillText('LOW', x - 280, y + 50); ctx.fillText('HIGH', x + 280, y + 50); };

  // 0 hook
  { const st = cut(0), weird = Wd('weird', 0) - st, rec = Wd('recording', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.1, draw(lt, d, t) { bg('#35b8ff', '#c9f4ff'); rays(540, 780, t, 'rgba(255,255,255,.22)');
      head(380, 740 + Math.sin(t * 3) * 10, 1.05, lt > weird ? 'cringe' : 'shock', t);
      waves(800, 830, t, '#fff', 130, 330, Math.PI * 0.65, Math.PI * 1.35);
      phone(840, 850 + Math.sin(t * 4) * 14, 0.9, t, RED, 1, 0.12);
      pill('IS THAT ME?!', 540, 320, 96, RED, '#fff', pop(lt, 0.05));
      pill('WEIRD!', 800, 500, 66, YEL, INK, pop(lt, weird)); pill('RECORDING', 540, 1190, 62, NAVY, '#fff', pop(lt, rec)); } });
    cue(st + 0.05, 'pop'); cue(st + weird, 'boing'); }
  // 1 two ways
  { const st = cut(1), two = Wd('two', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], draw(lt, d, t) { bg('#ffd23f', '#fff3b8'); rays(540, 820, t, 'rgba(255,255,255,.3)');
      waves(540, 920, t, ORG, 130, 470, -0.5, 0.5); waves(540, 920, t, BLUE, 130, 470, Math.PI - 0.5, Math.PI + 0.5);
      head(540, 800, 1, 'talk', t, { shirt: GRN });
      pill('YOU HEAR YOURSELF', 540, 330, 68, NAVY, '#fff', pop(lt, 0.05));
      pill('2 WAYS!', 540, 470, 100, RED, '#fff', pop(lt, two));
      pill('1', 180, 1150, 90, BLUE, '#fff', pop(lt, two + 0.1)); pill('2', 900, 1150, 90, ORG, '#fff', pop(lt, two + 0.3)); } });
    cue(st, 'whoosh'); cue(st + two, 'pop'); }
  // 2 air path
  { const st = cut(2), air = Wd('air', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], draw(lt, d, t) { bg('#2f9bff', '#b8ecff');
      [[150, 470], [880, 560], [220, 1180], [930, 1150]].forEach(([x, y], i) => { const xx = x + Math.sin(t + i) * 30; circ(xx, y, 60, '#fff'); circ(xx + 60, y + 10, 46, '#fff'); circ(xx - 60, y + 14, 44, '#fff'); });
      head(540, 820, 0.95, 'talk', t, { shirt: YEL });
      // sound travels out of the mouth and round to both ears
      [-1, 1].forEach((k) => { const P = (u) => { const a = 1 - u, x0 = 540, y0 = 935, cx = 540 + k * 560, cy = 1080, x1 = 540 + k * 255, y1 = 830; return [a * a * x0 + 2 * a * u * cx + u * u * x1, a * a * y0 + 2 * a * u * cy + u * u * y1]; };
        for (let i = 0; i < 7; i++) { const u = (lt * 0.8 + i / 7) % 1; const [x, y] = P(u); circ(x, y, 26, '#fff'); circ(x, y, 17, ORG); } });
      pill('PATH 1: AIR', 540, 340, 88, NAVY, '#fff', pop(lt, air - 0.3)); pill('TO YOUR EARS', 540, 480, 58, ORG, '#fff', pop(lt, air + 0.5)); } });
    cue(st, 'whoosh'); cue(st + air, 'pop'); }
  // 3 bone path
  { const st = cut(3), bone = Wd('bones', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 840], zoom: 0.12, draw(lt, d, t) { bg('#2bc77a', '#c8f7d8'); rays(540, 820, t, 'rgba(255,255,255,.2)');
      const j = Math.sin(t * 45) * 5; ctx.save(); ctx.translate(j, 0);
      circ(540, 800, 290, SKIN); [-1, 1].forEach((k) => ell(540 + k * 292, 820, 46, 68, SKINS));
      circ(540, 760, 235, '#fffdf0'); rr(420, 900, 240, 140, 55, '#fffdf0');
      [-90, 90].forEach((dx) => ell(540 + dx, 790, 66, 72, '#5a3a78')); ctx.fillStyle = '#5a3a78'; ctx.beginPath(); ctx.moveTo(540, 860); ctx.lineTo(505, 915); ctx.lineTo(575, 915); ctx.fill();
      for (let i = 0; i < 6; i++) ln(465 + i * 30, 965, 465 + i * 30, 1005, '#c9bfa8', 10);
      waves(540, 990, t, ORG, 60, 330, Math.PI * 1.02, Math.PI * 1.98, 4, 22, 1.2);
      [-1, 1].forEach((k) => circ(540 + k * 240, 830, 34 + 8 * Math.sin(t * 20), RED));
      ctx.restore();
      pill('PATH 2: BONE', 540, 340, 88, NAVY, '#fff', pop(lt, 0.05)); pill('BZZZ!', 830, 520, 62, YEL, INK, pop(lt, bone)); } });
    cue(st, 'whoosh'); cue(st + bone, 'boing'); }
  // 4 deeper
  { const st = cut(4), deep = Wd('deeper', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 820], draw(lt, d, t) { bg('#7b4dff', '#d9c8ff'); const g = eio(seg(lt, 0.2, deep + 0.3));
      head(540, 560, 0.55, 'grin', t, { noBody: true });
      bars(540, 1160, [130 + 260 * g, 130 + 220 * g, 130 + 130 * g, 160, 140, 110], [ORG, ORG, YEL, GRN, BLUE, BLUE], t);
      pill('WHAT YOU HEAR', 540, 320, 70, NAVY, '#fff', pop(lt, 0.05)); pill('DEEPER!', 850, 520, 58, RED, '#fff', pop(lt, deep)); } });
    cue(st, 'whoosh'); cue(st + deep, 'pop'); }
  // 5 recording misses it
  { const st = cut(5), miss = Wd('misses', 5) - st, hi = Wd('higher', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 820], draw(lt, d, t) { bg('#ff7a59', '#ffd9c2'); const g = eio(seg(lt, miss, hi + 0.2));
      phone(540, 560, 0.62, t, BLUE, 0.6);
      bars(540, 1160, [390 - 320 * g, 350 - 260 * g, 260 - 140 * g, 160 + 60 * g, 140 + 190 * g, 110 + 180 * g], [ORG, ORG, YEL, GRN, BLUE, BLUE], t);
      pill('NO BONE SOUND', 540, 300, 72, RED, '#fff', pop(lt, miss)); pill('HIGHER + THINNER', 540, 790, 62, NAVY, '#fff', pop(lt, hi)); } });
    cue(st, 'whoosh'); cue(st + miss, 'thud', { gain: 0.6 }); cue(st + hi, 'pop'); }
  // 6 what others hear
  { const st = cut(6), close = Wd('closer', 6) - st, every = Wd('everyone', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 850], draw(lt, d, t) { bg('#ff5fb0', '#ffd0e8'); rays(540, 700, t, 'rgba(255,255,255,.22)');
      phone(540, 650, 0.8, t, PINK); waves(540, 650, t, '#fff', 230, 520);
      [[185, BLUE, 1], [540, GRN, 2], [895, YEL, 3]].forEach(([x, c, i]) => head(x, 1070 + Math.abs(Math.sin(t * 4 + i)) * -18, 0.58, 'grin', t + i, { shirt: c }));
      pill('MUCH CLOSER TO', 540, 250, 68, NAVY, '#fff', pop(lt, close)); pill('WHAT OTHERS HEAR!', 540, 380, 68, RED, '#fff', pop(lt, every)); } });
    cue(st, 'whoosh'); cue(st + close, 'pop'); cue(st + every, 'sparkle', { dur: 0.6 }); }
  // 7 try it
  { const st = cut(7), hello = Wd('hello', 7) - st, boom = Wd('boom', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 840], zoom: 0.1, draw(lt, d, t) { bg('#12c2b3', '#c5fbf3'); const sh = lt > boom ? Math.sin(t * 50) * 9 : 0;
      if (lt > hello) waves(540 + sh, 850, t, '#fff', 250, 520, 0, TAU, 3, 26, 1.1);
      head(540 + sh, 830, 0.95, lt > hello ? 'talk' : 'smile', t, { shirt: ORG });
      const k = eo(seg(lt, 0.05, 0.5)); [-1, 1].forEach((s) => { const x = 540 + sh + s * lerp(520, 235, k); ln(540 + sh + s * 330, 1280, x + s * 20, 900, SKINS, 90); ell(x, 840, 66, 108, SKIN); for (let i = 0; i < 3; i++) ln(x - s * 30, 800 + i * 40, x + s * 30, 800 + i * 40, SKINS, 10); });
      pill('TRY IT!', 540, 310, 100, RED, '#fff', pop(lt, 0.05)); pill('"HELLO"', 540, 470, 70, NAVY, '#fff', pop(lt, hello)); pill('BOOM!', 785, 560, 80, YEL, INK, pop(lt, boom)); } });
    cue(st, 'whoosh'); cue(st + boom, 'thud'); }
  // 8 question
  { const st = cut(8), yes = Wd('yes', 8) - st, no = Wd('no', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.05, draw(lt, d, t) { bg('#35b8ff', '#fff0a8'); rays(540, 700, t, 'rgba(255,255,255,.25)');
      rr(60, 500, 450, 520, 60, '#2fd07a'); rr(570, 500, 450, 520, 60, '#ff5f74');
      head(285, 720 + Math.sin(t * 5) * 10, 0.7, 'grin', t, { noBody: true }); head(795, 720 + Math.sin(t * 5 + 2) * 10, 0.7, 'cringe', t, { noBody: true });
      pill('YES!', 285, 950, 90, '#fff', GRN, 0.85 + 0.15 * pop(lt, yes)); pill('NO!', 795, 950, 90, '#fff', RED, 0.85 + 0.15 * pop(lt, no));
      pill('DO YOU LIKE IT?', 540, 320, 84, NAVY, '#fff', pop(lt, 0.05));
      pill('Facts that blow your mind!', 540, 1150, 60, YEL, INK, pop(lt, 0.4)); } });
    cue(st, 'whoosh'); cue(st + yes, 'pop'); cue(st + no, 'pop'); }

  return { shots: S, cues: CUES };
}

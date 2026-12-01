# Whisper is unavailable here, so words are spread inside exact line times. Anchor them to the real pauses at punctuation.
import json, re, sys
import numpy as np
from scipy.io import wavfile
sys.path.insert(0, sys.argv[1])
from voice import silences
sr, x = wavfile.read('data/narration.wav'); x = x.astype(float) / 32768
W = json.load(open('data/words.json')); L = json.load(open('data/lines.json'))['lines']
for i, ln in enumerate(L):
    ws = [w for w in W if w['line'] == i]
    a, b = ln['start'], ln['end']
    seg = x[int(a * sr):int(b * sr)]
    P = [(a + s, a + e) for s, e in silences(seg, thr=0.02, min_len=0.07) if s > 0.15 and e < (b - a) - 0.15]
    marks = [k for k, w in enumerate(ws[:-1]) if re.search(r'[,.?!]$', w['w'])]
    anchors, used = [], set()
    for k in marks:
        near = [p for p in P if p not in used and abs((p[0] + p[1]) / 2 - (ws[k]['e'] + ws[k + 1]['s']) / 2) < 0.45]
        if near:
            p = min(near, key=lambda p: abs((p[0] + p[1]) / 2 - ws[k + 1]['s'])); used.add(p); anchors.append((k, p))
    print(i, 'pauses', [(round(s, 2), round(e, 2)) for s, e in P], 'anchored', [(ws[k]['w'], round(p[1], 2)) for k, p in anchors])
    if not anchors: continue
    bounds = [(0, a)] + [(k + 1, p[1]) for k, p in anchors]
    ends = [p[0] for k, p in anchors] + [b]
    for n, (k0, t0) in enumerate(bounds):
        k1 = bounds[n + 1][0] if n + 1 < len(bounds) else len(ws); t1 = ends[n]
        o0, o1 = ws[k0]['s'], ws[k1 - 1]['e']
        for w in ws[k0:k1]:
            f = lambda v: t0 + (v - o0) * (t1 - t0) / max(o1 - o0, 1e-3)
            w['s'], w['e'] = round(f(w['s']), 3), round(f(w['e']), 3)
json.dump(W, open('data/words.json', 'w'), indent=1)
open('data/words.txt', 'w').write('\n'.join(f"{w['s']:7.2f} {w['e']:7.2f}  L{w['line']:<2d} {w['w']}" for w in W))

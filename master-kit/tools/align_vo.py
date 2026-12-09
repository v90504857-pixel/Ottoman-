#!/usr/bin/env python3
"""Align a voice-over file to its script text (no speech recognition needed; the exact script text is required).
   python3 align_vo.py voice.mp3 script.txt timing.json
script.txt = the plain voice-over text (paragraphs separated by blank lines).
How: find speech segments from the pauses, split the script into clauses (at , : ; . ? !), then match them in order with
dynamic programming (segment length vs words, sentence ends vs longer pauses). Words are then spread inside each clause by letters.
Output: {duration, sent:[start of each sentence], sentences:[text], words:[[word,start,end,sentenceIndex]], quality:{...}}"""
import sys, json, re, subprocess, tempfile, os
import numpy as np
from scipy.io import wavfile
voice, script, out = sys.argv[1:4]
tmp = tempfile.mktemp(suffix='.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', voice, '-ac', '1', '-ar', '16000', tmp], check=True)
sr, x = wavfile.read(tmp); os.remove(tmp); x = x.astype(np.float32) / 32768; dur = len(x) / sr
hop = int(sr * 0.02); n = len(x) // hop
db = 20 * np.log10(np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-9)
thr = max(np.percentile(db, 10) + 8, -48); sp = db > thr
segs = []; start = None; gap = 0
for i, v in enumerate(sp):
    t = i * 0.02
    if v:
        if start is None: start = t
        gap = 0
    elif start is not None:
        gap += 0.02
        if gap >= 0.22: segs.append((start, t - gap + 0.02)); start = None; gap = 0
if start is not None: segs.append((start, n * 0.02))
D = np.array([b - a for a, b in segs]); P = np.array([segs[i + 1][0] - segs[i][1] for i in range(len(segs) - 1)])
text = open(script).read().strip()
atoms = []
for para in re.split(r'\n\s*\n', text):
    para = re.sub(r'\s+', ' ', para.strip())
    for sent in re.split(r'(?<=[.?!])\s+', para):
        parts = re.split(r'(?<=[,:;])\s+', sent)
        for k, p in enumerate(parts):
            atoms.append([p, len(re.findall(r"[\w'’\-$%]+", p)), '.' if k == len(parts) - 1 else p[-1]])
    atoms[-1][2] = 'P'
m, na = len(segs), len(atoms)
if m == 0 or m > na * 1.3: print('WARNING: speech segments', m, 'vs clauses', na, '- the audio may not match this script')
W = np.array([a[1] for a in atoms]); cum = np.concatenate([[0], np.cumsum(W)]); INF = 1e18
def run(a, b, MAXG=10):
    best = np.full((m + 1, na + 1), INF); arg = np.zeros((m + 1, na + 1), int); best[0, 0] = 0; sig2 = 0.35 ** 2
    for j in range(1, m + 1):
        for i in range(j, na + 1):
            for k in range(max(j - 1, i - MAXG), i):
                bk = best[j - 1, k]
                if bk >= INF: continue
                cost = (D[j - 1] - (a * (cum[i] - cum[k]) + b)) ** 2 / sig2
                if j > 1:
                    end = atoms[k - 1][2]; pause = P[j - 2]
                    if end in '.?!P':
                        if pause < 0.36: cost += 4
                    elif pause > 0.52: cost += 2
                if bk + cost < best[j, i]: best[j, i] = bk + cost; arg[j, i] = k
    return best, arg
a, b = 0.28, 0.12
for it in range(3):
    best, arg = run(a, b); i = na; groups = []
    for j in range(m, 0, -1): k = int(arg[j, i]); groups.append((k, int(i))); i = k
    groups = groups[::-1]
    X = np.array([[cum[i] - cum[k], 1] for k, i in groups]); sol = np.linalg.lstsq(X, D, rcond=None)[0]; a, b = sol
res = D - X @ sol; rms = float(np.sqrt((res ** 2).mean()))
atom_t = [None] * na
for (k, i), (s0, e0) in zip(groups, segs):
    ww = [atoms[q][1] for q in range(k, i)]; tot = max(sum(ww), 1); t = s0
    for q, w in zip(range(k, i), ww): d = (e0 - s0) * w / tot; atom_t[q] = (t, t + d); t += d
words = []; sent_t = []; sentences = []; sent_idx = 0; cur_txt = []; cur_start = None
for ai, (txt, nw, end) in enumerate(atoms):
    ws = re.findall(r"[\w'’\-$%]+", txt); a0, a1 = atom_t[ai]; L = [len(w) + 1 for w in ws]; tt = a0
    if cur_start is None: cur_start = a0
    for w, l in zip(ws, L):
        d = (a1 - a0) * l / sum(L); words.append([w, round(tt, 2), round(tt + d, 2), sent_idx]); tt += d
    cur_txt.append(txt)
    if end in '.?!P': sent_t.append(round(cur_start, 2)); sentences.append(' '.join(cur_txt)); sent_idx += 1; cur_txt = []; cur_start = None
nwords = int(W.sum())
q = {'speech_segments': m, 'clauses': na, 'rms_residual_s': round(rms, 2), 'words': nwords, 'audio_s': round(dur, 1), 'words_per_min': round(nwords / dur * 60, 1)}
json.dump({'duration': round(dur, 3), 'sent': sent_t, 'sentences': sentences, 'words': words, 'quality': q}, open(out, 'w'), separators=(',', ':'))
print(json.dumps(q)); print('OK' if rms < 0.6 and 0.6 < m / na < 1.1 else 'CHECK: alignment quality is low, review the sentence times')

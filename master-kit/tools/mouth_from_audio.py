#!/usr/bin/env python3
"""Per-frame mouth openness (0..1) from a voice file. Usage: mouth_from_audio.py voice.mp3 out.json [frames] [fps]"""
import sys, json, subprocess, tempfile, os
import numpy as np
from scipy.io import wavfile
src, out = sys.argv[1], sys.argv[2]
frames = int(sys.argv[3]) if len(sys.argv) > 3 else 300
fps = int(sys.argv[4]) if len(sys.argv) > 4 else 30
tmp = tempfile.mktemp(suffix='.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ac', '1', '-ar', '16000', tmp], check=True)
sr, x = wavfile.read(tmp); os.remove(tmp)
x = x.astype(np.float32) / 32768
rms = []
for f in range(frames):
    c = int((f + 0.5) / fps * sr); h = int(0.025 * sr)
    seg = x[max(0, c - h): c + h]
    rms.append(float(np.sqrt((seg ** 2).mean())) if len(seg) else 0.0)
rms = np.array(rms)
ref = np.percentile(rms[rms > 0.01], 90) if (rms > 0.01).any() else 1.0
m = np.clip((rms / ref) ** 0.85 * 1.05, 0, 1)
m[rms < 0.008] = 0
m = np.convolve(m, [0.25, 0.5, 0.25], mode='same')           # light smoothing, keeps it natural
json.dump([round(float(v), 3) for v in m], open(out, 'w'))
print('mouth frames', len(m), 'open frames', int((m > 0.12).sum()))

#!/bin/bash
# usage: bash gg.sh PROJECT_DIR      Resumable renderer. Run it again and again until it prints DONE.
# Each run stays under the 300 s command limit (BUDGET seconds, default 200). Output: PROJECT_DIR/out/
PROJ=$(cd "$1" && pwd); HERE=$(cd "$(dirname "$0")" && pwd); WORK=/home/claude/render-work; OUT=$PROJ/out
export NODE_PATH=/home/claude/.npm-global/lib/node_modules; TSX=/home/claude/.npm-global/bin/tsx
BUDGET=${BUDGET:-200}; CH=${CH:-500}; START=$(date +%s)
DUR=$(python3 -c "import json;print(json.load(open('$PROJ/timing.json'))['duration'])")
N=$(python3 -c "import math;print(math.ceil(($DUR+0.6)*30))")
MAPW=$(python3 -c "import json;print(json.load(open('$PROJ/project.json')).get('mapW',3840))"); MAPH=$(python3 -c "import json;print(json.load(open('$PROJ/project.json')).get('mapH',2160))")
mkdir -p $OUT/chunks
[ -f $WORK/.ready ] || bash $HERE/setup.sh $PROJ || { echo "SETUP FAILED"; exit 1; }
starts=(); s=0; while [ $s -lt $N ]; do starts+=($s); s=$((s+CH)); done; total=${#starts[@]}
for idx in "${!starts[@]}"; do
  s=${starts[$idx]}; e=$((s+CH)); [ $e -gt $N ] && e=$N
  f=$OUT/chunks/c_$(printf %06d $s).mp4; [ -f "$f" ] && continue
  el=$(( $(date +%s) - START )); need=$(( (e-s)/8 + 12 )); [ $((el + need)) -gt $BUDGET ] && break
  rm -rf $WORK/pvc; mkdir -p $WORK/pvc
  (cd $WORK && $TSX gen2.ts $s $e && node shoot2.js $WORK/pvc $MAPW $MAPH) >/dev/null 2>&1
  ffmpeg -v error -y -framerate 30 -start_number $s -i $WORK/pvc/%06d.png -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 $f.tmp.mp4 && mv $f.tmp.mp4 $f
  rm -rf $WORK/pvc
done
have=0; for s in "${starts[@]}"; do [ -f $OUT/chunks/c_$(printf %06d $s).mp4 ] && have=$((have+1)); done
echo "chunks done: $have / $total"; [ $have -lt $total ] && { echo "NOT FINISHED: run gg.sh again"; exit 0; }
if [ ! -f $OUT/final_1080p30.mp4 ]; then
  cd $WORK; ls $OUT/chunks/c_*.mp4 | sort | sed "s/^/file '/;s/\$/'/" > list.txt
  python3 - <<PY
import json, numpy as np
from scipy.io import wavfile
SR=44100; ev=json.load(open('$WORK/events.json')); track=np.zeros(int(($DUR+3)*SR),np.float32)
for e in ev:
    sr,x=wavfile.read(f"$WORK/public/sfx/{e['sfx']}.wav"); x=x.astype(np.float32)/32768*0.375
    s=int(e['t']*SR); track[s:s+len(x)]+=x[:len(track)-s]
wavfile.write('$WORK/sfx_full.wav',SR,(np.clip(track,-1,1)*32767).astype(np.int16))
PY
  ffmpeg -v error -y -f concat -safe 0 -i list.txt -i $PROJ/voice.mp3 -i $WORK/public/music.wav -i $WORK/sfx_full.wav -filter_complex "[1:a]aresample=44100,apad[v];[2:a]aresample=44100,volume=0.15[m];[3:a]volume=1.0[s];[v][m][s]amix=inputs=3:normalize=0,alimiter=limit=0.95[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t $(python3 -c "print($DUR+0.6)") $OUT/final_1080p30.mp4
  ffmpeg -v error -y -i $OUT/final_1080p30.mp4 -c copy -f segment -segment_time 200 -reset_timestamps 1 $OUT/part_%02d.mp4
fi
ls -la $OUT/*.mp4; echo DONE

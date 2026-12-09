#!/bin/bash
# usage: ci_shard.sh PROJECT_DIR SHARD NSHARDS
# Renders this shard's share of the 500-frame chunks into PROJECT_DIR/out/chunks (same chunk names as gg.sh).
set -e
PROJ=$(cd "$1" && pwd); HERE=$(cd "$(dirname "$0")" && pwd); SHARD=$2; NS=$3
WORK=/home/claude/render-work; OUT=$PROJ/out; CH=500
export NODE_PATH=/home/claude/.npm-global/lib/node_modules; TSX=/home/claude/.npm-global/bin/tsx
DUR=$(python3 -c "import json;print(json.load(open('$PROJ/timing.json'))['duration'])")
N=$(python3 -c "import math;print(math.ceil(($DUR+0.6)*30))")
MAPW=$(python3 -c "import json;print(json.load(open('$PROJ/project.json')).get('mapW',3840))"); MAPH=$(python3 -c "import json;print(json.load(open('$PROJ/project.json')).get('mapH',2160))")
mkdir -p "$OUT/chunks"
[ -f $WORK/.ready ] || bash $HERE/setup.sh $PROJ
total=$(( (N + CH - 1) / CH )); per=$(( (total + NS - 1) / NS )); lo=$(( SHARD * per )); hi=$(( lo + per )); [ $hi -gt $total ] && hi=$total
echo "shard $SHARD/$NS: chunks $lo..$((hi-1)) of $total (frames $N)"
for ((idx=lo; idx<hi; idx++)); do
  s=$((idx*CH)); e=$((s+CH)); [ $e -gt $N ] && e=$N
  f=$OUT/chunks/c_$(printf %06d $s).mp4; [ -f "$f" ] && continue
  rm -rf $WORK/pvc; mkdir -p $WORK/pvc
  (cd $WORK && $TSX gen2.ts $s $e && node shoot2.js $WORK/pvc $MAPW $MAPH)
  ffmpeg -v error -y -framerate 30 -start_number $s -i $WORK/pvc/%06d.png -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 $f.tmp.mp4 && mv $f.tmp.mp4 $f
  rm -rf $WORK/pvc; echo "chunk $s done"
done

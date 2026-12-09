#!/bin/bash
# usage: setup.sh PROJECT_DIR   (PROJECT_DIR holds video.tsx, map.png, voice.mp3, timing.json). Rebuilds the scratch render environment.
PROJ=$(cd "$1" && pwd); HERE=$(cd "$(dirname "$0")" && pwd); WORK=/home/claude/render-work
export NODE_PATH=/home/claude/.npm-global/lib/node_modules; TSX=/home/claude/.npm-global/bin/tsx
rm -rf $WORK; mkdir -p $WORK/src $WORK/node_modules/remotion $WORK/node_modules/@remotion/media-utils $WORK/node_modules/@remotion/google-fonts
ln -sfn /home/claude/.npm-global/lib/node_modules/react $WORK/node_modules/react
ln -sfn /home/claude/.npm-global/lib/node_modules/react-dom $WORK/node_modules/react-dom
echo 'const N=()=>null;module.exports={Audio:N,Composition:N,Img:N,Sequence:N,registerRoot:()=>{},staticFile:(s)=>"/"+s,useCurrentFrame:()=>0,useVideoConfig:()=>({fps:30})};' > $WORK/node_modules/remotion/index.js
echo 'module.exports={useAudioData:()=>null,visualizeAudio:()=>[0]};' > $WORK/node_modules/@remotion/media-utils/index.js
echo 'module.exports={loadFont:()=>({fontFamily:"Poppins"})};' > $WORK/node_modules/@remotion/google-fonts/Poppins.js
cp $PROJ/video.tsx $WORK/src/video.tsx
cp $WORK/src/video.tsx $WORK/src/rt.tsx && printf '\nexport {frameParts, BEATS, sfxEvents, T, SENT, DURATION};\n' >> $WORK/src/rt.tsx
cp $HERE/gen2.ts $HERE/shoot2.js $HERE/ev.ts $WORK/ && cp $PROJ/map.png $WORK/map.png
cd $WORK && $TSX src/video.tsx --sfx --music >/dev/null && $TSX ev.ts && python3 $HERE/../tools/mouth_from_audio.py $PROJ/voice.mp3 mouth.json 40000 30 >/dev/null && touch .ready && echo "setup ok"

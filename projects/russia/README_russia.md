# Russia in 11 minutes: render package (Route A, your own machine)

Audio 676.7 s -> 20,320 frames at 30 fps (1920x1080).

## Setup (once)
```
npm init -y
npm i remotion @remotion/cli @remotion/media-utils @remotion/google-fonts react react-dom tsx
```
Keep this layout: `src/video.tsx`, `public/voice.mp3`, `public/map.png`.

## Make sound effects and music (code-generated, no AI)
```
npx tsx src/video.tsx --sfx --music
```

## Preview
```
npx remotion studio src/video.tsx
```

## Render in 4 parts (safer for long videos), then join
```
npx remotion render src/video.tsx MasterVideo out/p1.mp4 --frames=0-4999
npx remotion render src/video.tsx MasterVideo out/p2.mp4 --frames=5000-9999
npx remotion render src/video.tsx MasterVideo out/p3.mp4 --frames=10000-14999
npx remotion render src/video.tsx MasterVideo out/p4.mp4 --frames=15000-20319
printf "file 'out/p1.mp4'\nfile 'out/p2.mp4'\nfile 'out/p3.mp4'\nfile 'out/p4.mp4'\n" > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy out/video.mp4
```
If the audio drifts or is missing after the join, render the whole thing in one command instead:
`npx remotion render src/video.tsx MasterVideo out/video.mp4`

## Honest status
- Audio length 676.7 s vs about 661 s expected from the script (+2%).
- Alignment quality OK (rms residual 0.48 s, 253 speech segments for 347 clauses).
- The scene code was run headlessly over 220 sampled frames (4 per scene, 55 scenes) with no errors, but NO frames were drawn or viewed.
- Not checked visually: map polygon overlays vs coastlines, text overlaps, character positions. Expect to review the preview in `remotion studio` and send me screenshots of anything off.

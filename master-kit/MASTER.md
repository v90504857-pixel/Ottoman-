# MASTER FILE: animated history video system (script → visuals → final MP4)

Use this file in ANY new chat to make NEW videos on DIFFERENT topics. It contains only the reusable system. No topic, script text, scene list or code from any old video is part of it.

**How to use:** upload this file and `master-kit.zip` to a new chat, then type `start`. The assistant unzips the kit to `/mnt/user-data/outputs/master-kit/`, reads this file, and works ONE STAGE AT A TIME (see section 3).

---------------------------------------------------------------------------------------------------
## 0. KIT CONTENTS (inside master-kit.zip)

```
MASTER.md                    this file
assets/world-ref-style.png   whole-world base map, 3600x2400 (shaded relief, flat ocean). Generic asset.
template/build.py            builds the ONE Remotion code file for a project
template/parts/              reusable engine: 00_header, 10_lib (characters/props/backgrounds), 15_mapkit,
                             20_geo_world (world projection), 30_engine (scene runner), 90_tail (Remotion + sound + music)
template/example/            tiny neutral example project (project.json, timing.json, beats.ts) that shows the API
tools/align_vo.py            voice file + exact script text -> timing.json (sentence and word times)
tools/mouth_from_audio.py    voice file -> per-frame mouth openness for the lip-synced guide
tools/make_region_map.py     your own coastline polygons -> styled regional map image + land clip path
render/setup.sh gg.sh gen2.ts shoot2.js ev.ts   resumable in-chat renderer (Chromium frames + ffmpeg), 1080p30
```
A project folder holds: `project.json`, `timing.json`, `beats.ts`, then (after build) `video.tsx`, plus `map.png` and `voice.mp3`.

---------------------------------------------------------------------------------------------------
## 1. STYLE DNA OF THE SCRIPT (learned from the reference scripts)

Reference niche channels: Historically, Ziro History, Ethos, Archive in Minutes, The Entire History. Reference formats: "The ENTIRE History of [X] in [N] minutes", "Why did [X] ...?", single-story videos with a surprising angle.

**Measured pacing (long reference scripts, 45–57 min):** 140–148 spoken words per minute; average sentence 9.5–12 words; median 8–10.5; 27–38% of sentences are 6 words or fewer; only 2–5% are 25 words or longer; 6–8 questions per 1,000 words (a few scripts use almost none); 7–15 years/dates per 1,000 words; 18–39 numbers per 1,000 words. Faster, lighter reference (≈12 min): ≈175 wpm.
**ElevenLabs voice used by this creator** (voice id `g14YnDYCsy3k7XLlcKlO`, "Todd - Clear, Engaging and Educational"): average 166 wpm including pauses. **Word budget = target minutes × 165.** (10:30 → ≈1,730 words; 9:00 → ≈1,490 words.) Always check real audio length after generation.

**Structure of a 10–11 minute video**
1. HOOK (≈ 4–10% of runtime, 120–180 words, 40–60 s): ① a shock fact with a number or date → ② a contrast with what people expect (underdog flip) → ③ a rapid list of 4–6 wild events in one breath → ④ a one-line thesis ("here's the part nobody tells you ... the same loop") → ⑤ two big "how/why" questions → ⑥ "Let's start in [year/place]."
2. BODY: 5–6 chapters of 80–120 s, in strict time order. Each chapter = a small story: setup → twist → punch line → cliff into the next chapter. Per chapter: at least one number or date, one short punch line ("Big mistake."), a mini-skit or dry joke every 2–3 minutes, one "Here's the twist" / "nobody tells you" open loop every 2–3 minutes.
3. ENDING (100–150 words): one-line recap that calls back to the thesis → bookend (return to the hook's wildest images) → a shocking teaser for the next video → "Click here."

**Tone:** conversational, confident, dry humour, slightly dark. Treat history as gossip with receipts. Plain words, concrete nouns, strong verbs. Explain every term the moment it appears ("[term], the [plain meaning]"). Never lecture.
**Transitions that work:** "But...", "Then...", "Here's the twist.", "Here's the part nobody tells you.", "Big mistake.", "That's right.", "So...", "By [year]...", "Let's start in [year]."
**Sentence rules:** median 8–10 words; at least a quarter of sentences ≤6 words; short punches after long lines; no sentence over 30 words. Skits are written as narrated lines ("X says, ... Y answers, ...") with NO speaker labels (the narrator voices them). Write numbers and dates the way they are spoken; avoid symbols, brackets and stage directions inside the VO text. Paragraph breaks = longer pauses.
**Facts:** research with web search before writing; use "allegedly/reportedly" for disputed or ancient claims; mark invented dialogue as invented; never invent quotes; add a "claims worth a quick check" list.

**Copyable script template (fill the [brackets])**
```
[HOOK]
In [year], [shock fact with a number]. [Contrast with expectation]. And [one more surprising turn].
Over the next [period], [subject] would give us [wild event 1]. [Wild event 2]. [Wild event 3]. And [wild event 4 with a number].
[Scale fact]. Yet here's the part nobody tells you. [One-line thesis]. Over and over, the same loop: [step 1], [step 2], and then [step 3].
So how did [question 1]? And [question 2]? Let's start in [year].

[CHAPTER n: title]   (80–120 s, 200–280 words)
[Year/place setup in 1–2 short sentences.] [Concrete detail with a number.] [Twist: "But..." / "Here's the twist."]
[Mini-skit or dry joke in narrated lines.] [Punch line, 2–4 words.] [Cliff line that opens the next chapter.]

[ENDING]
So what really held [subject] together? Not [obvious answer]. Not [obvious answer]. [Real answer in one line]. Different [actors], same loop: [loop in 4 steps].
[Bookend: return to hook images in one sentence.] [Last big question about the next thing.] If you thought this was wild, wait until you see the next one. Click here.
```
Deliver every script as THREE files: (1) full script with chapter headings + estimated timestamps and no scene directions, (2) VO-only plain text for ElevenLabs, (3) scene map (see 2.6).

---------------------------------------------------------------------------------------------------
## 2. VISUAL STYLE

**2.1 Output:** 1920×1080, 30 fps, H.264 (x264, CRF 18, yuv420p), AAC 192 kbps 44.1 kHz. Tail of 0.6 s after the last word. Frame count = ceil((audio seconds + 0.6) × 30).

**2.2 Three scene types (mix them constantly; change the picture at least every 6–8 s)**
- `char` (people): a painted background + tall blob characters acting out the story; speech bubbles for skits; props.
- `map` (place + year): the map image with a smooth camera; territories as solid fills; routes drawn with a line and a travelling icon; city dots with labels; a tiny year stamp.
- `data` (numbers): BLANK cream background, the number/chart/pictogram on the left, the guide character on the right lip-syncing to the voice and pointing.
Rule of use: a named person → char scene; "in [year] at [place]" → map scene; a number or comparison → data scene.

**2.3 Characters (original design, never copy another channel's characters)**
- Tall blob people: round head (ellipse rx 34, ry 30, white), tall slim torso, long legs, short stub arms. Total height ≈ 217 units (head top −54 → feet +163); draw at scale 2.2–2.6, feet at y≈985 on 1080p.
- Outline #2B2B2B, 3 px, round joins. Small black oval eyes (rx 3, ry 4.5), rosy cheeks #F4A6A6, tiny mouth (smile line; open ellipse when talking). Variants: wide eyes, X eyes, worried/angry brows, grin, "o".
- Hats/hair define the role (wreath, crown, helmet, crested helmet, fur cap, cone hat, curly hair, white hair, safari hat). Capes and colours differentiate people; names appear only as small fade-in tags.
- Idle life: slow bob (±2.5 units), blink every ~110 frames. Entrances slide in with ease-out; falls rotate about the feet.
- The GUIDE (safari hat, red scarf, moustache) is the permanent presenter in data scenes at x≈1700; mouth opens with the audio loudness; arm points when the number lands.
- Archetype names in the kit: toga, leader, elder, guard, soldier, ruler, flashy, fighter, tribal, envoy, kid, plain, guide, queen (override colours/hats per use).

**2.4 Backgrounds (flat vector, warm, layered; never a plain gradient for char scenes)**
hall (columns + steps), palace (curtains + tile floor), night (skyline + moon + glow), arena (arches ring), garden (sea band + hills), tent, throne room, market hall, field (hills), dusk (banded sky), cream (data). Add props for story beats (banners, coins, scrolls, ships, fire, volcano, crates, gavel, crowns, crosses, horse). Build new backgrounds the same way: sky bands + 2–3 hill/floor layers + a few props.
**Map look:** shaded-relief land with soft hillshade, flat ocean (#005E9B or #2A669A) with a light shore halo and a soft drop shadow under the land, thin dark coast line. Territories: solid flat fills (one fixed colour per power, never changing meaning), 5 px white outline on the focused one, labels in white italic with a dark stroke, small year caption bottom-centre. Highlighted units glow with a white outline. Keep zoom ≤ 4.2× on a 3840-px map (soft above that).

**2.5 Colours and fonts**
Cream #F4E7C8 (data bg), brown text #4A3A22 / #6B5A3E, outline #2B2B2B, highlight red #D9473A (use red for the biggest/most massive item), navy #2F4A7D, purple #7A3FA0, gold #F2C230, green #4F9A45, wipe red #8B2E2A.
Font: Poppins 600/700/800 for all captions and numbers (loaded with @remotion/google-fonts); italic script font for map labels. Sizes at 1080p: big numbers 150–210 px (weight 800, 10 px cream stroke), headlines 56–100 px, captions 36–60 px, year stamp 36–38 px bold at 0.9 opacity in the top-left corner (40, 66), speech-bubble text 36 px.
**Year stamp:** tiny, top-left on every scene that talks about a period; it ticks like a counter during a span ("1914 → 1918") and changes with a 0.35 s slide-fade.

**2.6 Motion and transitions**
- Ordinary text: simple fade or slide-fade (0.3–0.6 s, 14 px slide). No bouncing letters.
- SMASH animation (zoom 3×→1×, accelerating, 22 frames, then squash, 16 px shake, dust puffs, falling numbers that bounce) is ONLY for presenting massive things: a very large vs a very small country, dollars vs rupees, a giant total. Everything else stays calm.
- Data reveal order for comparisons: all items on screen first → camera zooms on the biggest (red) → slides to the next → next.
- Scene type changes use a red swipe (#8B2E2A with a 14 px gold edge, 0.52 s) hiding the cut; map→map keeps a continuous camera (1.3 s ease).
- Route lines draw on with a travelling icon; fills fade in 0.3 s; pictograms and counters pop one by one; crossed-out icons use a red circle-slash.
**Scene map (deliverable with every script):** a list `beat(firstSentence, lastSentence, type, background/camera, stamp, what appears on which spoken word)`.

**2.7 Syncing scenes to the voice-over**
1. Run `tools/align_vo.py voice.mp3 vo.txt timing.json` (needs the EXACT script text; the assistant cannot transcribe audio). It finds speech segments from pauses and matches them to the script clauses by dynamic programming; check `quality` (rms residual < 0.6 s and segments/clauses ≈ 0.6–1.1; else say so and review).
2. Every scene starts at the first word of its sentence (`T(i)`); every picture/sound appears on its spoken word (`W(i,'word')`). Word times inside a clause are estimates (±0.3 s).
3. Lip-sync comes from the real audio loudness per frame. Sound effects are placed on the same word cues.
**Audio mix:** voice 100%; sound effects 37.5% (about 75% of the original level); background music 15% (range 10–20%), generated by code to match the tone (slow minor strings + drone + soft timpani for serious history; change chords/tempo for other moods); limiter at 0.95. Optional final loudness −14 LUFS.

---------------------------------------------------------------------------------------------------
## 3. WORKFLOW AND COMMANDS (one stage at a time; wait for the user between stages)

**`start`** → unzip the kit if needed, read this file, then say only: "Master kit loaded. Type `continue` to get 10 viral topics." Do nothing else.

**`continue`** → find 10 viral topics in this niche.
- Research with web search: current top videos of the reference channels and similar channels (views, age, length, title patterns), what is trending, gaps. Use several searches.
- Winning patterns: "The ENTIRE History of [country/civilization/organisation] in [N] minutes"; an underdog that became huge; a "Why did ...?" mystery; one dramatic event/person; a war/treaty/collapse explained on a map; big recognisable subjects with a built-in paradox.
- Output exactly 10 topics, each with: title (viral formula), one-line hook angle, why it should perform (cite the pattern or data found), target length, visual difficulty (map-heavy / character-heavy / data-heavy), and sensitivity note if monetisation could be limited. No repeats of topics the user already made.
- End with: "Reply `topic: <your choice>`."

**`topic: X`** → write the script in the style of section 1.
1. Research X (web search) for facts, numbers, dates, and 5–8 surprising details; plan 5–6 chapters.
2. Write to the word budget (minutes × 165), run a word/runtime count, check the checklist (hook shape, short sentences ≥25%, question/open-loop spacing, punch lines, skits, bookend, teaser).
3. Deliver the 3 files (full script, VO-only text, scene map) as a zip + links, plus the "claims worth checking" list and the ElevenLabs instructions (voice id above, one generation, no pauses added, export mp3).
4. Ask: "Send the voice file with `vo`." Do not start visuals.

**`vo`** (+ audio file) → build the visuals.
1. Verify: audio length vs the script (expected seconds = words/165×60; warn if off by >25%), and that the VO text file is available (ask for it if not).
2. Align with `tools/align_vo.py` → `timing.json`; print the first 10 sentence times as a sanity check.
3. Design the beats from the scene map; write `beats.ts` using the kit API (section 4.3); choose/make the map (world map, or a regional map with `tools/make_region_map.py`); register new country outlines on the map (see 4.4).
4. Build `video.tsx`, then run the quality check: render one frame from every beat at ~78% of its length into contact sheets and fix overlaps, cut-off characters, text collisions, wrong order, stray dots.
5. Render with `render/gg.sh` (4.2) until DONE; present the final MP4 (parts if large) plus the single code file for the user's own GitHub render.
6. Report honestly what was verified and what was not (see rules).

**`description`** → write the YouTube package from the finished script and `timing.json`:
- 3 title options (formula + curiosity gap, ≤70 chars), thumbnail text ideas (≤4 words) and thumbnail scene idea.
- Description: first two lines = hook + keywords; 3–4 line summary; CHAPTERS with accurate timestamps taken from `timing.json`; "next video" line; subscribe line; credits/sources line; 5–8 hashtags.
- Tags (≈15 comma-separated, ≤500 characters), pinned comment (a question that starts debate), end-screen text, and a 3-item "sources" list from the research.

---------------------------------------------------------------------------------------------------
## 4. RENDER METHOD (repeatable without any old files)

**4.1 Two routes**
- Route A, user's own render: `npm i remotion @remotion/cli @remotion/media-utils @remotion/google-fonts react react-dom tsx`; put `video.tsx` in `src/`, `voice.mp3` and `map.png` in `public/`; `npx tsx src/video.tsx --sfx --music` (creates `public/sfx/*.wav` and `public/music.wav`, no AI); `npx remotion render src/video.tsx MasterVideo out/video.mp4`. For long videos split frames across jobs (`--frames=0-4999`, `5000-9999`, ...) and join with ffmpeg concat.
- Route B, inside the chat (what the kit automates). Environment facts: one CPU; each shell command is killed after 300 s; background processes die when a command ends; `/mnt/user-data/outputs` persists inside a chat, `/mnt/user-data/uploads` is read-only; Chromium (Playwright), Node, tsx, ffmpeg, Python with numpy/scipy/opencv are available; no internet in the sandbox shell (only the web-search tool has internet).

**4.2 Route B steps**
```
unzip master-kit.zip -d /mnt/user-data/outputs/            # once per chat
mkdir -p /mnt/user-data/outputs/projects/<name>
# put in the project folder: voice.mp3, vo.txt (exact script text), map.png (+ project.json with "map":"world","mapW":3600,"mapH":2400 for the world map)
python3 master-kit/tools/align_vo.py <proj>/voice.mp3 <proj>/vo.txt <proj>/timing.json
# write <proj>/beats.ts, then:
python3 master-kit/template/build.py <proj>                 # -> <proj>/video.tsx
bash master-kit/render/gg.sh <proj>                         # repeat until it prints DONE (each run < 230 s)
```
`gg.sh` does: setup (stubs for remotion, sound effects and music generated by the file itself, lip-sync data, SFX event list) → renders frames in chunks of 500 (Chromium screenshots of an SVG scene + persistent map image) → encodes each chunk with x264 CRF 18 (`-preset veryfast`, yuv420p, 30 fps) → when all chunks exist, concatenates them and mixes audio with ffmpeg:
`[voice 1.0] + [music × 0.15] + [sfx track × 1.0 (each effect already × 0.375)] → amix normalize=0 → alimiter 0.95 → AAC 192k`, then cuts `part_XX.mp4` pieces of 200 s for easy delivery.
Speed: about 0.12 s per frame → 10 minutes of video ≈ 18,000 frames ≈ 35–45 minutes ≈ 12–16 `gg.sh` runs. Files persist, so a stopped run resumes. Tell the user to type "continue" between runs if needed. Typical output ≈ 6–7 MB per minute.
**Never** run the whole render in one command, never rely on background jobs, never render before the script and scene map are approved.

**4.3 The code template (only script, audio and scenes change)**
`template/build.py` joins: header (timing + config) + `10_lib` (props, characters, backgrounds) + `15_mapkit` + `20_geo_world` (or your own geography part) + `30_engine` + your `beats.ts` + `90_tail` (Remotion components, SFX and music synthesis, CLI).
Kit API used inside `beats.ts` (see `template/example/beats.ts`):
```ts
beat(firstSent, lastSent, 'char'|'data'|'map', {
  cam, cam2,                     // map only: {lon, lat, z}; the camera eases to cam, then drifts to cam2
  st: [[T(i), '1900'], [T(j), (t)=>`${Math.round(1900+14*...)}`]],   // top-left year stamp: text or a function of time
  sfx: [[W(i,'word'), 'pop']],   // pop, soft, whoosh, clunk, thud, thud_small
  draw: (c) => `...svg...`,      // c.f frame, c.t seconds, c.s map scale, c.fd(t0,len) 0..1 fade, c.mouth lip-sync value
  ov: (c) => `...svg...`,        // optional overlay in screen coordinates (drawn above a map)
});
T(i) start of sentence i; W(i,'word') start of that spoken word (W(i,'word',true) = its end).
P(kind, c.f, {x, y, s, rot, flip, op, cfg:{hat, tc, mouth, eyes, brow, al, ar, prop}})   // characters
BG.hall|palace|night|arena|garden|tent|throne|market|field|dusk|cream(f)                 // backgrounds
txt(str,x,y,{size,c,op,st}), bubble(str,x,y,{op,dir}), GUIDE(c, point 0..1), iconGrid(n,c,t0,per,x0,y0,cols,sp,icon),
loopDia(c, [t1,t2,t3,t4], x, y, labels[4], icons[4]), pplP(n,color,cols,size)            // pictograms
props: crownP coinP scrollP swordP shieldP bannerP crossP noP horseP gavelP crateP fireP volcanoP shipP
map: dotAt(lon,lat,S,color,r)  labelAt(text,lon,lat,S,{size,dx,dy,op})  routeLine(points,progress,S,color,w,dashed)
     polyIn(points,color,opacity)  atMap(lon,lat,svg,S,scale)  along(points,progress)  mapWrap(innerSvg) = clip to land
```
Characters are always drawn after curtains/foreground when they must be visible; map text uses `S` (camera scale) so sizes stay constant on screen.

**4.4 Maps for new topics**
- World topics: `assets/world-ref-style.png` + `20_geo_world.ts` (calibrated Miller-style projection: pixel x=(343.063+1.80475·lon)·K, y=(270.93−120.5·miller(lat))·K, K=3600/735). Add country outlines as lon/lat polygons in `CTRY` (≈40–80 points, from your own coordinate knowledge, then smoothed); register each outline on the coast by searching a small shift/scale that minimises the distance of its coast vertices to the map's coastline; clip overlays with the land path so seas are never painted. Equal-area normalise outlines when comparing sizes (draw area ∝ real area).
- Regional topics: write water polygons and islands in lon/lat into `region.json`, run `tools/make_region_map.py region.json outdir` (crisp coasts with natural wiggle, hillshade, shadow), paste `land_path.txt` into a new `20_geo_<name>.ts` that defines the same names as `20_geo_world.ts` (MAPW, MAPH, mpx, polyD, lineD, Cam, camT, LAND_D, CITY), set `"map":"<name>"` in `project.json`. Never zoom beyond ≈4× on a 3840-px image. Draw region overlays generously over water and let the land clip cut them.
- If a country's exact shape matters and cannot be drawn well, ask the user for a PNG cut-out.

---------------------------------------------------------------------------------------------------
## 5. RULES (never break these)

1. NEVER reuse content, scenes, characters' names, maps, scripts or code from any previous video. Use only this kit and the style rules; every new video is built from the template fresh.
2. WORK ONE STAGE AT A TIME: start → continue (topics) → topic (script) → vo (visuals) → description. Never jump ahead, never render before approval, always wait for the user's next command.
3. NEVER FALL BELOW THIS QUALITY: 1080p30, CRF 18, the three scene types mixed, a new visual at least every 6–8 s, every scene tied to spoken words, tall-blob characters with full faces, layered backgrounds (not plain), crisp maps (no soft zoom, no jagged edges), tiny year stamp top-left, red only for the biggest item, calm fades with smash only for massive comparisons, SFX 37.5% and music 15% under the voice, no stray dots/overlaps/cut-off characters.
4. THE ASSISTANT CANNOT HEAR OR TRANSCRIBE AUDIO: always get the exact script text with the voice file; check the audio length first; if alignment quality is low, say so before building.
5. BE HONEST: say what was rendered and checked and what was not; never claim a feature works without testing it; do not promise results from other chats' files; respect command limits (300 s per command, no background jobs).
6. Facts: research before writing; hedge uncertain claims; never invent quotes; list claims to double-check; keep sensitive topics factual and neutral.
7. If the user types `gg` or another saved trigger, do exactly what the saved instruction says; otherwise follow the commands above.
8. Keep replies short on mobile: lead with the result, one question at most, files delivered as a zip plus the key file.

---------------------------------------------------------------------------------------------------
## 6. QA CHECKLIST BEFORE DELIVERING A VIDEO
- [ ] audio length matches the script (±25%), alignment quality OK
- [ ] one contact-sheet frame per scene reviewed (≈78% of each scene)
- [ ] no text overlapping characters/props, no cut-off objects, no tiny unreadable text
- [ ] stamps correct and fading; biggest item red; labels readable on the map
- [ ] mouth moves with the voice; SFX/music audible but quiet; no clipping
- [ ] final frame count = ceil((audio+0.6)×30); video and audio durations equal
- [ ] description package with chapter timestamps from `timing.json`

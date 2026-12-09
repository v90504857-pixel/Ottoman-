// ============================== 6. REMOTION COMPONENTS ==============================
const Stage: React.FC<{mouth: number}> = ({mouth}) => {
  const frame = useCurrentFrame();
  const font = React.useMemo(() => loadPoppins('normal', {weights: ['600', '700', '800']}).fontFamily, []);
  const {map, svg} = frameParts(frame, mouth);
  const doc = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VW} ${VH}" width="${VW}" height="${VH}" font-family="${font}, Arial, sans-serif">${svg}</svg>`;
  return (
    <div style={{width: VW, height: VH, position: 'relative', overflow: 'hidden', background: '#000'}}>
      {map ? <Img src={staticFile('map.png')} style={{position: 'absolute', left: 0, top: 0, width: MAPW, height: MAPH, transformOrigin: '0 0', transform: `translate(${map.tx}px, ${map.ty}px) scale(${map.s})`}} /> : null}
      <div style={{position: 'absolute', left: 0, top: 0}} dangerouslySetInnerHTML={{__html: doc}} />
    </div>
  );
};
// the guide's mouth follows the loudness of public/voice.mp3
const WithVoice: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audioData = useAudioData(staticFile('voice.mp3'));
  let mouth = 0;
  if (audioData) { const bins = visualizeAudio({fps, frame, audioData, numberOfSamples: 32}); mouth = Math.min(1, (bins.slice(0, 10).reduce((a, b) => a + b, 0) / 10) * MOUTH_GAIN); }
  return <Stage mouth={mouth} />;
};
export const MasterVideo: React.FC<{music?: boolean; sfx?: boolean}> = ({music = true, sfx = true}) => (
  <>
    <Audio src={staticFile('voice.mp3')} />
    {music ? <Audio src={staticFile('music.wav')} volume={MUSIC_VOL} /> : null}
    {sfx ? sfxEvents().map((e, i) => (<Sequence key={i} from={Math.max(0, Math.round(e.t * FPS))}><Audio src={staticFile(`sfx/${e.sfx}.wav`)} volume={SFX_VOL} /></Sequence>)) : null}
    <WithVoice />
  </>
);
export const RemotionRoot: React.FC = () => (
  <Composition id="MasterVideo" component={MasterVideo} durationInFrames={Math.ceil((DURATION + 0.6) * FPS)} fps={FPS} width={VW} height={VH} defaultProps={{music: true, sfx: true}} />
);
if (typeof window !== 'undefined' && typeof document !== 'undefined') registerRoot(RemotionRoot);

// ============================== 7. SOUND EFFECTS + BACKGROUND MUSIC (terminal only) ==============================
// npx tsx src/rome-video.tsx --sfx      -> public/sfx/*.wav
// npx tsx src/rome-video.tsx --music    -> public/music.wav   (slow D-minor strings, drone and soft timpani; made by code, no AI)
const SR = 44100;
function lcg(seed: number) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296) * 2 - 1; }
function normalize(a: Float32Array, peak: number) { let m = 1e-9; for (const v of a) m = Math.max(m, Math.abs(v)); for (let i = 0; i < a.length; i++) a[i] = (a[i] / m) * peak; return a; }
function sfxWhoosh(d = 0.5, vol = 0.6) { const n = Math.floor(SR * d), out = new Float32Array(n), r = lcg(3); let y1 = 0, y2 = 0; for (let i = 0; i < n; i++) { const t = i / n, a = 0.02 + 0.3 * Math.pow(Math.sin(Math.PI * t), 2); y1 += a * (r() - y1); y2 += a * (y1 - y2); out[i] = y2 * Math.pow(Math.sin(Math.PI * t), 2); } return normalize(out, vol); }
function sfxClunk(d = 0.3, base = 220, vol = 0.8) { const n = Math.floor(SR * d), out = new Float32Array(n), r = lcg(5); for (let i = 0; i < n; i++) { const t = i / SR; out[i] = (Math.sin(2 * Math.PI * base * t) + 0.6 * Math.sin(2 * Math.PI * base * 1.51 * t) + 0.3 * Math.sin(2 * Math.PI * base * 2.4 * t)) * Math.exp(-t * 22) + r() * Math.exp(-t * 250) * 0.5; } return normalize(out, vol); }
function sfxPop(d = 0.16, vol = 0.7) { const n = Math.floor(SR * d), out = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const t = i / SR; ph += (2 * Math.PI * (300 + 500 * Math.exp(-t * 40))) / SR; out[i] = Math.sin(ph) * Math.exp(-t * 30); } return normalize(out, vol); }
function sfxThud(d = 0.7, f0 = 95, f1_ = 32, noise = 0.5, vol = 0.95) { const n = Math.floor(SR * d), out = new Float32Array(n), r = lcg(9); let ph = 0, lp = 0; for (let i = 0; i < n; i++) { const t = i / SR, f = f1_ + (f0 - f1_) * Math.exp(-t * 14); ph += (2 * Math.PI * f) / SR; lp += 0.08 * (r() - lp); out[i] = Math.sin(ph) * Math.exp(-t * 6.5) + lp * Math.exp(-t * 28) * noise + r() * Math.exp(-t * 400) * 0.25; } return normalize(out, vol); }
function wavBuffer(data: Float32Array, sr = SR) {
  const b = Buffer.alloc(44 + data.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + data.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(data.length * 2, 40);
  for (let i = 0; i < data.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, data[i])) * 32767), 44 + i * 2);
  return b;
}
// background music: slow, serious D minor. Pads (additive strings with vibrato) + drone + soft timpani + sparse harp plucks.
function makeMusic(seconds: number) {
  const MSR = 22050, n = Math.floor(seconds * MSR), out = new Float32Array(n), r = lcg(77);
  const chords = [[146.83, 174.61, 220.0, 73.42], [116.54, 146.83, 174.61, 58.27], [98.0, 116.54, 146.83, 49.0], [110.0, 138.59, 164.81, 55.0], [146.83, 174.61, 220.0, 73.42], [174.61, 220.0, 261.63, 87.31], [130.81, 164.81, 196.0, 65.41], [110.0, 138.59, 164.81, 55.0]];
  const SEG = 8; // seconds per chord
  const voice = (f: number, t0: number, dur: number, amp: number) => {
    const s0 = Math.floor(t0 * MSR), len = Math.floor(dur * MSR);
    for (let i = 0; i < len && s0 + i < n; i++) { const t = i / MSR, env = Math.min(1, t / 2.2) * Math.min(1, (dur - t) / 2.2), vib = 1 + 0.003 * Math.sin(2 * Math.PI * 5.2 * t + f);
      let v = 0; for (let h = 1; h <= 5; h++) v += Math.sin(2 * Math.PI * f * h * vib * t) / (h * h * 0.7 + 0.3);
      out[s0 + i] += v * env * amp; }
  };
  for (let k = 0; k * SEG < seconds + SEG; k++) { const ch = chords[k % chords.length]; ch.forEach((f, j) => { voice(f * 0.997, k * SEG - 1.2, SEG + 2.6, j === 3 ? 0.55 : 0.28); voice(f * 1.003, k * SEG - 1.2, SEG + 2.6, j === 3 ? 0.3 : 0.2); }); }
  // soft timpani on each chord change and half-way
  for (let k = 0; k * SEG / 2 < seconds; k++) { const t0 = k * SEG / 2, s0 = Math.floor(t0 * MSR), amp = k % 2 === 0 ? 0.9 : 0.5; for (let i = 0; i < MSR * 1.6 && s0 + i < n; i++) { const t = i / MSR; out[s0 + i] += (Math.sin(2 * Math.PI * (62 + 40 * Math.exp(-t * 9)) * t) * Math.exp(-t * 3.2) + r() * Math.exp(-t * 30) * 0.12) * amp; } }
  // sparse harp plucks (D minor scale)
  const sc = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 698.46]; let tp = 4;
  while (tp < seconds - 2) { const f = sc[Math.floor(Math.abs(r()) * sc.length) % sc.length], s0 = Math.floor(tp * MSR); for (let i = 0; i < MSR * 1.4 && s0 + i < n; i++) { const t = i / MSR; out[s0 + i] += (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(4 * Math.PI * f * t)) * Math.exp(-t * 4.5) * 0.16; } tp += 2.5 + Math.abs(r()) * 5; }
  // soften, normalise, fade in/out
  let lp = 0; for (let i = 0; i < n; i++) { lp += 0.35 * (out[i] - lp); out[i] = lp; }
  normalize(out, 0.55); const fi = MSR * 3; for (let i = 0; i < fi; i++) { out[i] *= i / fi; out[n - 1 - i] *= i / fi; }
  return {data: out, sr: MSR};
}
async function cli() {
  const args = process.argv.slice(2);
  const nodeImport = new Function('m', 'return import(m)') as (m: string) => Promise<any>;   // keeps node modules out of the browser bundle
  const fs = await nodeImport('node:fs/promises'); const path = await nodeImport('node:path'); const root = process.cwd();
  if (args.includes('--sfx')) { await fs.mkdir(path.join(root, 'public/sfx'), {recursive: true}); const files: Record<string, Float32Array> = {whoosh: sfxWhoosh(0.5, 0.6), soft: sfxWhoosh(0.4, 0.35), clunk: sfxClunk(), pop: sfxPop(), thud: sfxThud(0.8, 95, 30, 0.6), thud_small: sfxThud(0.5, 140, 55, 0.4, 0.8)}; for (const [k, v] of Object.entries(files)) await fs.writeFile(path.join(root, `public/sfx/${k}.wav`), wavBuffer(v)); console.log('sound effects written to public/sfx/'); }
  if (args.includes('--music')) { const m = makeMusic(DURATION + 4); await fs.writeFile(path.join(root, 'public/music.wav'), wavBuffer(m.data, m.sr)); console.log('music written to public/music.wav'); }
}
if (typeof process !== 'undefined' && process.argv && /video\.tsx?$/.test(process.argv[1] || '') && (process.argv.includes('--sfx') || process.argv.includes('--music'))) { cli().catch((e) => { console.error(e.message || e); process.exit(1); }); }

// ============================== 4. ENGINE: beats -> one SVG per frame ==============================
type Ctx = {f: number; t: number; lt: number; s: number; mouth: number; b0: number; b1: number; fd: (t0: number, len?: number) => number};
type Beat = {a: number; b: number; type: 'map' | 'char' | 'data'; cam?: Cam; cam2?: Cam; wipe?: boolean; st?: [number, any][]; draw: (c: Ctx) => string; ov?: (c: Ctx) => string; sfx?: [number, string][]};
const T = (i: number) => (i >= SENT.length ? DURATION : SENT[i]);
const WBY: any[][] = (() => { const r: any[][] = SENT.map(() => []); WORDS.forEach((w: any) => r[w[3]].push(w)); return r; })();
const W = (si: number, word: string, end = false) => { const k = word.toLowerCase().replace(/[^a-z0-9]/g, ''); const w = (WBY[si] || []).find((x: any) => x[0].toLowerCase().replace(/[^a-z0-9]/g, '') === k); return w ? (end ? w[2] : w[1]) : T(si); };
const BEATS: Beat[] = [];
const beat = (a: number, b: number, type: Beat['type'], o: Partial<Beat> & {draw: Beat['draw']}) => { BEATS.push({a, b, type, ...o} as Beat); };
const GUIDE = (c: Ctx, point = 0, extra: any = {}) => { const sl = eo(clamp((c.t - c.b0) / 0.5)); return P('guide', c.f, {x: 1700 + 140 * (1 - sl), y: 1010, s: 2.6, op: sl, cfg: {mouth: c.mouth, al: 12 + 70 * point, ...extra}}); };
// grid of n icons that pop in one by one (default icon = crown)
const iconGrid = (n: number, c: Ctx, t0: number, per: number, x0: number, y0: number, cols: number, sp = 70, icon = crownP(0.9)) => { let s = ''; for (let i = 0; i < n; i++) { const p = eb(clamp((c.t - (t0 + i * per)) / 0.25)); if (p > 0) s += `<g transform="translate(${x0 + (i % cols) * sp} ${y0 + Math.floor(i / cols) * sp}) scale(${f2(p)})">${icon}</g>`; } return s; };
// loop / cycle diagram: labels = 4 short texts, icons = 4 svg snippets, ts = 4 appear times (seconds), centred at (x, y)
const loopDia = (c: Ctx, ts: number[], x: number, y: number, labels: string[], icons: string[]) => {
  const pos = [[0, -190], [260, 0], [0, 190], [-260, 0]];
  let s = `<g transform="translate(${x} ${y})">`;
  pos.forEach((p, i) => { const a = eo(clamp((c.t - ts[i]) / 0.4)); const q = pos[(i + 1) % 4]; s += `<path d="M${p[0] * 0.7} ${p[1] * 0.7} L${p[0] * 0.7 + (q[0] * 0.7 - p[0] * 0.7) * 0.72} ${p[1] * 0.7 + (q[1] * 0.7 - p[1] * 0.7) * 0.72}" stroke="#d9473a" stroke-width="10" fill="none" stroke-linecap="round" opacity="${f2(clamp((c.t - ts[(i + 1) % 4] + 0.5) / 0.4) * a)}" marker-end="url(#ah)"/>`; });
  pos.forEach((p, i) => { const a = eo(clamp((c.t - ts[i]) / 0.4)); s += `<g opacity="${f2(a)}" transform="translate(${p[0]} ${p[1] + 14 * (1 - a)})"><circle r="78" fill="#fff" stroke="#6b5a3e" stroke-width="5"/><g transform="translate(0 -6)">${icons[i]}</g>${txt(labels[i], 0, 106, {size: 30, c: '#4a3a22'})}</g>`; });
  return s + `</g>`;
};
// ---- one frame ----
function frameParts(f: number, mouth: number): {map: null | {tx: number; ty: number; s: number}; svg: string} {
  const t = f / FPS;
  let bi = 0; for (let i = 0; i < BEATS.length; i++) if (t >= T(BEATS[i].a)) bi = i;
  const b = BEATS[bi], b0 = T(b.a), b1 = bi + 1 < BEATS.length ? T(BEATS[bi + 1].a) : DURATION;
  let cam: Cam | null = null, S = 1, mapT: any = null;
  if (b.type === 'map') {
    const prev = bi > 0 && BEATS[bi - 1].type === 'map' ? BEATS[bi - 1] : null;
    const tgt = b.cam as Cam, fin = (b.cam2 || b.cam) as Cam;
    const p0 = prev ? ((prev.cam2 || prev.cam) as Cam) : tgt;
    const e = prev ? eio(clamp((t - b0) / 1.3)) : 1, d = eio(clamp((t - b0) / (b1 - b0)));
    const mix = (k: 'lon' | 'lat' | 'z') => { const base = tgt[k] + (fin[k] - tgt[k]) * d; return p0[k] + (base - p0[k]) * e; };
    cam = {lon: mix('lon'), lat: mix('lat'), z: Math.exp(Math.log(p0.z) * (1 - e) + Math.log(tgt.z + (fin.z - tgt.z) * d) * e)};
    const k = camT(cam); S = k.s; mapT = k;
  }
  const c: Ctx = {f, t, lt: t - b0, s: S, mouth, b0, b1, fd: (t0, len = 0.4) => clamp((t - t0) / len)};
  let s = '';
  if (b.type !== 'map') s += (b.type === 'data' ? BG.cream(f) : '');
  const body = b.draw(c);
  if (b.type === 'map') s += `<defs><clipPath id="land"><path d="${LAND_D}" clip-rule="evenodd"/></clipPath><marker id="ah" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#d9473a"/></marker></defs><g transform="translate(${f1(mapT.tx)} ${f1(mapT.ty)}) scale(${mapT.s.toFixed(4)})">${body}</g>`;
  else s += `<defs><marker id="ah" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#d9473a"/></marker></defs>` + body;
  if (b.ov) s += b.ov(c);
  // tiny date stamp (top-left)
  if (b.st) { let cur: any = null, ts = 0; for (const [tt, v] of b.st) if (t >= tt) { cur = v; ts = tt; } if (cur != null) { const a = clamp((t - ts) / 0.35); const label = typeof cur === 'function' ? cur(t) : cur; const light = b.type === 'map'; s += `<text x="40" y="${f1(66 + 10 * (1 - a))}" font-size="38" font-weight="700" fill="${light ? '#f4f1e6' : '#6b5a3e'}" fill-opacity="0.9" opacity="${f2(a)}"${light ? ' stroke="rgba(20,20,30,0.55)" stroke-width="6" paint-order="stroke"' : ''}>${label}</text>`; } }
  // swipe transition where the scene type changes
  const prevB = bi > 0 ? BEATS[bi - 1] : null, nextB = bi + 1 < BEATS.length ? BEATS[bi + 1] : null;
  const wipeAt = (tb: number) => { const p = clamp((t - (tb - 0.26)) / 0.52); if (p <= 0 || p >= 1) return ''; const x = p < 0.5 ? p * 2 * 1920 : 0, x2 = p < 0.5 ? 0 : (p - 0.5) * 2 * 1920; return p < 0.5 ? `<rect x="0" width="${f1(x)}" height="1080" fill="#8b2e2a"/><rect x="${f1(x - 14)}" width="14" height="1080" fill="#f2c230"/>` : `<rect x="${f1(x2)}" width="${f1(1920 - x2)}" height="1080" fill="#8b2e2a"/><rect x="${f1(x2)}" width="14" height="1080" fill="#f2c230"/>`; };
  if (prevB && (prevB.type !== b.type || b.wipe)) s += wipeAt(b0);
  if (nextB && (nextB.type !== b.type || nextB.wipe)) s += wipeAt(b1);
  return {map: mapT, svg: s};
}
function sfxEvents() { const ev: {t: number; sfx: string}[] = []; BEATS.forEach((b) => { (b.sfx || []).forEach(([tt, n]) => ev.push({t: tt, sfx: n})); if (b.type) { const wp = (bi: number) => ev; } }); BEATS.forEach((b, i) => { if (i > 0 && (BEATS[i - 1].type !== b.type || b.wipe)) ev.push({t: T(b.a) - 0.2, sfx: 'whoosh'}); }); return ev.filter((e) => e.t >= 0).sort((a, b) => a.t - b.t); }


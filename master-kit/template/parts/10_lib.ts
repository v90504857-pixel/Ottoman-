// ============================== 2. SCENE LIBRARY (drawn as SVG strings) ==============================
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eo = (t: number) => 1 - Math.pow(1 - t, 3);
const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const eb = (t: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const bounce = (x: number) => { const n1 = 7.5625, d1 = 2.75; if (x < 1 / d1) return n1 * x * x; if (x < 2 / d1) { x -= 1.5 / d1; return n1 * x * x + 0.75; } if (x < 2.5 / d1) { x -= 2.25 / d1; return n1 * x * x + 0.9375; } x -= 2.625 / d1; return n1 * x * x + 0.984375; };
const f1 = (n: number) => n.toFixed(1);
const f2 = (n: number) => n.toFixed(2);

// ---- props (all drawn around their own origin) ----
const crownP = (s = 1) => `<g transform="scale(${s})" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"><polygon points="-22,10 -26,-18 -12,-6 0,-24 12,-6 26,-18 22,10" fill="#f2c230"/><circle cx="0" cy="-2" r="4" fill="#d9473a" stroke="none"/></g>`;
const coinP = (s = 1) => `<g transform="scale(${s})" stroke="#8a6a10" stroke-width="3"><circle r="18" fill="#f2c230"/><circle r="11" fill="none"/><path d="M-4 -6 H4 M0 -6 V7" stroke-linecap="round"/></g>`;
const scrollP = (s = 1) => `<g transform="scale(${s})" stroke="#6b5a3e" stroke-width="3"><rect x="-26" y="-18" width="52" height="36" rx="6" fill="#f6ecd0"/><path d="M-16 -6 H16 M-16 2 H10 M-16 10 H16" stroke-linecap="round"/></g>`;
const swordP = (s = 1) => `<g transform="scale(${s})" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"><path d="M0 -70 L6 -52 L6 12 L-6 12 L-6 -52 Z" fill="#c9ced6"/><rect x="-18" y="12" width="36" height="9" rx="3" fill="#8a5a32"/><rect x="-4" y="21" width="8" height="20" fill="#6b4a2f"/></g>`;
const shieldP = (c = '#b5352b', s = 1) => `<g transform="scale(${s})" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"><rect x="-22" y="-34" width="44" height="68" rx="14" fill="${c}"/><circle r="8" fill="#f2c230"/></g>`;
const bannerP = (c = '#b5352b', s = 1) => `<g transform="scale(${s})" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"><rect x="-2" y="-50" width="4" height="100" fill="#6b4a2f"/><rect x="-22" y="-44" width="44" height="40" fill="${c}"/><path d="M-16 -34 H16" stroke="#f2c230" stroke-width="4"/><circle cx="0" cy="-20" r="6" fill="#f2c230" stroke="none"/></g>`;
const crossP = (s = 1, c = '#f2c230') => `<g transform="scale(${s})" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"><rect x="-8" y="-40" width="16" height="80" rx="3" fill="${c}"/><rect x="-26" y="-20" width="52" height="16" rx="3" fill="${c}"/></g>`;
const noP = (r = 60, w = 14) => `<g stroke="#d9473a" stroke-width="${w}" fill="none" stroke-linecap="round"><circle r="${r}"/><path d="M${-r * 0.7} ${-r * 0.7} L${r * 0.7} ${r * 0.7}"/></g>`;
const horseP = (s = 1) => `<g transform="scale(${s})" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"><path d="M-70 90 L-60 10 Q-58 -40 -20 -62 L-8 -88 L8 -62 Q60 -62 76 -8 Q86 22 62 36 L40 30 Q20 60 20 90 Z" fill="#8a5a32"/><path d="M-8 -88 L-2 -64 L10 -64 Z" fill="#6b4a2f"/><path d="M-20 -62 Q-48 -30 -60 10" fill="none" stroke="#3b2a18" stroke-width="12"/><circle cx="34" cy="-18" r="6" fill="#2b2b2b" stroke="none"/><circle cx="72" cy="6" r="4" fill="#2b2b2b" stroke="none"/></g>`;
const gavelP = (s = 1) => `<g transform="scale(${s})" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"><rect x="-8" y="-4" width="16" height="70" rx="4" fill="#8a5a32" transform="rotate(25)"/><rect x="-30" y="-30" width="60" height="26" rx="6" fill="#6b4a2f" transform="rotate(25)"/></g>`;
const crateP = (w = 200, h = 110) => `<g stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"><rect x="${-w / 2}" y="0" width="${w}" height="${h}" fill="#b08d4a"/><path d="M${-w / 2} 36 H${w / 2} M${-w / 2} 72 H${w / 2}" stroke-width="3"/></g>`;
const fireP = (s = 1, t = 0) => `<g transform="scale(${s})">` + [0, 1, 2].map((i) => { const k = 1 + 0.12 * Math.sin(t * 9 + i * 2); return `<path d="M${-30 + i * 30} 0 Q${-44 + i * 30} -50 ${-30 + i * 30} -90 Q${-24 + i * 30} -50 ${-10 + i * 30} -30 Q${i * 30} -60 ${i * 30} -80 Q${24 + i * 30} -40 ${30 + i * 30} 0 Z" transform="scale(1 ${k})" fill="${i === 1 ? '#f2c230' : '#e8562a'}" stroke="#a8322b" stroke-width="3"/>`; }).join('') + `</g>`;
const volcanoP = (s = 1, t = 0) => `<g transform="scale(${s})" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"><path d="M-180 0 L-30 -170 L30 -170 L180 0 Z" fill="#6b4a3a"/>${[0, 1, 2, 3].map((i) => `<circle cx="${-20 + i * 14}" cy="${-200 - ((t * 60 + i * 40) % 160)}" r="${22 + i * 5}" fill="#4a4a4a" opacity="${f2(0.8 - ((t * 60 + i * 40) % 160) / 220)}" stroke="none"/>`).join('')}<path d="M-30 -170 L-60 -130 M30 -170 L50 -120" stroke="#e8562a" stroke-width="10"/></g>`;
const shipP = (c = '#b5352b', s = 1) => `<g transform="scale(${s})" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"><path d="M-34 0 L34 0 L24 14 L-24 14 Z" fill="#8a5a32"/><rect x="-1" y="-44" width="3" height="44" fill="#6b4a2f"/><path d="M2 -44 L2 -8 L26 -8 Z" fill="${c}"/><path d="M-2 -40 L-2 -10 L-22 -10 Z" fill="#fff"/></g>`;
const pplP = (n: number, c = '#b5352b', cols = 10, size = 18) => { let s = ''; for (let i = 0; i < n; i++) { const x = (i % cols) * size * 1.15, y = Math.floor(i / cols) * size * 2; s += `<circle cx="${x}" cy="${y}" r="${size * 0.27}" fill="${c}"/><rect x="${x - size * 0.25}" y="${y + size * 0.35}" width="${size * 0.5}" height="${size * 0.7}" rx="${size * 0.22}" fill="${c}"/>`; } return s; };

// ---- text helpers ----
const txt = (s: string, x: number, y: number, o: any = {}) => `<text x="${f1(x + (o.dx || 0))}" y="${f1(y + (o.dy || 0))}" text-anchor="${o.a || 'middle'}" font-size="${o.size || 48}" font-weight="${o.w || 700}" fill="${o.c || '#4a3a22'}" opacity="${f2(o.op == null ? 1 : o.op)}"${o.st ? ` stroke="${o.st}" stroke-width="${o.sw || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}${o.it ? ' font-style="italic"' : ''}>${s}</text>`;
const bubble = (s: string, x: number, y: number, o: any = {}) => {
  const w = Math.max(140, s.length * 19 + 50), h = 78, op = o.op == null ? 1 : o.op, dir = o.dir == null ? 1 : o.dir;
  return `<g opacity="${f2(op)}" transform="translate(${f1(x)} ${f1(y + 14 * (1 - op))})"><path d="M${-w / 2} -${h / 2} Q${-w / 2} -${h / 2 + 8} ${-w / 2 + 12} -${h / 2 + 8} H${w / 2 - 12} Q${w / 2} -${h / 2 + 8} ${w / 2} -${h / 2} V${h / 2 - 4} Q${w / 2} ${h / 2 + 4} ${w / 2 - 12} ${h / 2 + 4} H${dir * 30 + 18} L${dir * 46} ${h / 2 + 40} L${dir * 24} ${h / 2 + 4} H${-w / 2 + 12} Q${-w / 2} ${h / 2 + 4} ${-w / 2} ${h / 2 - 4} Z" fill="#fff" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>` +
    `<text y="12" text-anchor="middle" font-size="36" font-weight="600" fill="#2b2b2b">${s}</text></g>`;
};

// ---- characters: tall blob people. Archetypes in PRE: toga, leader, elder, guard, soldier, ruler, flashy, fighter, tribal, envoy, kid, plain, guide, queen ----
type Cfg = {tc?: string; pc?: string; hat?: string; cape?: string; stripe?: string; beard?: string; hair?: string; look?: number; brow?: string; mouth?: any; eyes?: string; al?: number; ar?: number; shield?: boolean; prop?: string; hatc?: string; scarf?: boolean};
const PRE: Record<string, Cfg> = {
  toga: {tc: '#f3ecd9', stripe: '#7a3fa0', hat: 'laurel', pc: '#f3ecd9'},
  leader: {tc: '#f3ecd9', stripe: '#7a3fa0', hat: 'laurel', cape: '#7a3fa0', pc: '#f3ecd9'},
  elder: {tc: '#f3ecd9', stripe: '#7a3fa0', hat: 'hair', hair: '#dedede', pc: '#f3ecd9'},
  guard: {tc: '#7a2a24', hat: 'crest', shield: true, pc: '#5b2420'},
  soldier: {tc: '#b5352b', hat: 'helmet', shield: true, pc: '#7a2a24'},
  ruler: {tc: '#7a3fa0', hat: 'laurel', cape: '#a8322b', pc: '#f3ecd9'},
  flashy: {tc: '#b5352b', hat: 'laurel', cape: '#7a3fa0', pc: '#f3ecd9', mouth: 'grin'},
  fighter: {tc: '#8a5a32', hat: 'helmet', pc: '#6b4a2f', shield: true},
  tribal: {tc: '#7a5a3a', hat: 'fur', beard: '#8a5a32', pc: '#5b3a24', hatc: '#8a7766'},
  envoy: {tc: '#3f6b8a', hat: 'cone', beard: '#2b2b2b', pc: '#2f4f66'},
  kid: {tc: '#7a3fa0', hat: 'laurel', pc: '#f3ecd9'},
  plain: {tc: '#e8d9b0', pc: '#8a7a5a', hat: 'hair', hair: '#6b4a2f'},
  guide: {tc: '#b9a47a', pc: '#8a7a5a', hat: 'safari', scarf: true, beard: '#cfcfcf'},
  queen: {tc: '#7a3fa0', hat: 'crown', hair: '#2b2b2b', pc: '#7a3fa0'},
};
function blob(cfg: Cfg, f: number): string {
  const tc = cfg.tc || '#e8564a', pc = cfg.pc || '#8a7a5a', st = '#2b2b2b';
  const arm = (side: number, a: number) => { const r = (a * Math.PI) / 180, sx = side * 22, hx = sx + side * 44 * Math.sin(r), hy = 40 + 44 * Math.cos(r); return `<path d="M${sx} 40 L${f1(hx)} ${f1(hy)}" fill="none" stroke="${st}" stroke-width="12"/><path d="M${sx} 40 L${f1(hx)} ${f1(hy)}" fill="none" stroke="${tc}" stroke-width="6"/><circle cx="${f1(hx)}" cy="${f1(hy + 2)}" r="5" fill="#fff"/>`; };
  const al = cfg.al == null ? 12 : cfg.al, ar = cfg.ar == null ? 12 : cfg.ar;
  const blink = f % 110 < 4, ery = blink ? 0.8 : 4.5, lk = cfg.look || 0;
  let eyes = `<ellipse cx="${-12 + lk}" cy="4" rx="3" ry="${ery}" fill="${st}" stroke="none"/><ellipse cx="${12 + lk}" cy="4" rx="3" ry="${ery}" fill="${st}" stroke="none"/>`;
  if (cfg.eyes === 'x') eyes = `<path d="M-17 -1 L-8 9 M-8 -1 L-17 9 M8 -1 L17 9 M17 -1 L8 9" stroke="${st}" stroke-width="3" fill="none"/>`;
  if (cfg.eyes === 'wide') eyes = `<circle cx="-12" cy="3" r="7" fill="#fff"/><circle cx="12" cy="3" r="7" fill="#fff"/><circle cx="${-12 + lk}" cy="3" r="2.5" fill="${st}" stroke="none"/><circle cx="${12 + lk}" cy="3" r="2.5" fill="${st}" stroke="none"/>`;
  const brow = cfg.brow === 'angry' ? `<path d="M-19 -6 L-6 -1 M19 -6 L6 -1" fill="none" stroke-width="3"/>` : cfg.brow === 'worried' ? `<path d="M-19 -1 L-7 -7 M19 -1 L7 -7" fill="none" stroke-width="2.5"/>` : '';
  const m = cfg.mouth == null ? 'smile' : cfg.mouth;
  let mouth = `<path d="M-5 15 Q0 20 5 15" fill="none"/>`;
  if (typeof m === 'number') mouth = m < 0.12 ? mouth : `<ellipse cx="0" cy="${f1(16 + m * 3)}" rx="${f1(4 + 4 * m)}" ry="${f1(1.5 + 7 * m)}" fill="#8e2f2f" stroke-width="2.5"/>`;
  else if (m === 'grin') mouth = `<path d="M-9 14 Q0 25 9 14 Z" fill="#8e2f2f" stroke-width="2.5"/>`;
  else if (m === 'frown') mouth = `<path d="M-6 20 Q0 13 6 20" fill="none"/>`;
  else if (m === 'o') mouth = `<ellipse cx="0" cy="18" rx="5" ry="6" fill="#8e2f2f" stroke-width="2.5"/>`;
  else if (m === 'flat') mouth = `<path d="M-6 17 H6" fill="none"/>`;
  const hair = cfg.hair || '#6b4a2f';
  let hat = '';
  switch (cfg.hat) {
    case 'laurel': hat = `<path d="M-32 -4 Q-35 -32 0 -33 Q35 -32 32 -4" fill="none" stroke="#c9a227" stroke-width="7"/>` + [-30, -22, -12, 0, 12, 22, 30].map((x, i) => `<ellipse cx="${x}" cy="${-30 + Math.abs(x) * 0.6}" rx="5" ry="9" fill="#d4b23a" stroke="none" transform="rotate(${x * 2.2} ${x} ${-30 + Math.abs(x) * 0.6})"/>`).join(''); break;
    case 'crown': hat = `<polygon points="-19,-26 -22,-50 -11,-40 0,-54 11,-40 22,-50 19,-26" fill="#f2c230"/>`; break;
    case 'helmet': hat = `<path d="M-35 -2 Q-36 -38 0 -38 Q36 -38 35 -2 Z" fill="#9aa3ad"/>`; break;
    case 'crest': hat = `<path d="M-35 -2 Q-36 -38 0 -38 Q36 -38 35 -2 Z" fill="#9aa3ad"/><path d="M-24 -34 Q0 -66 24 -34 Q0 -44 -24 -34 Z" fill="#d9473a"/>`; break;
    case 'fur': hat = `<ellipse cx="0" cy="-24" rx="36" ry="17" fill="${cfg.hatc || '#8a7766'}"/>`; break;
    case 'cone': hat = `<path d="M-30 -14 L0 -62 L30 -14 Q0 -22 -30 -14 Z" fill="#d9473a"/>`; break;
    case 'hair': hat = [-22, -8, 8, 22].map((x, i) => `<circle cx="${x}" cy="${-22 - (i % 2 ? 8 : 0)}" r="12" fill="${hair}"/>`).join('') + `<path d="M-33 -4 Q-30 -22 0 -24 Q30 -22 33 -4 Q0 -14 -33 -4 Z" fill="${hair}" stroke-width="2"/>`; break;
    case 'safari': hat = `<path d="M-26 -22 Q-25 -52 0 -52 Q25 -52 26 -22 Z" fill="#e2cfae"/><path d="M-25 -29 L25 -29 L26 -22 L-26 -22 Z" fill="#8a6a45" stroke="none"/><ellipse cx="0" cy="-22" rx="38" ry="9" fill="#e2cfae"/>`; break;
  }
  const beard = cfg.beard ? `<path d="M-26 8 Q-24 34 0 36 Q24 34 26 8 Q14 20 0 20 Q-14 20 -26 8 Z" fill="${cfg.beard}" stroke-width="2.5"/>` : '';
  const legs = `<rect x="-17" y="100" width="13" height="56" rx="6.5" fill="${pc}"/><rect x="4" y="100" width="13" height="56" rx="6.5" fill="${pc}"/><ellipse cx="-14" cy="158" rx="10" ry="5" fill="#5b3a24"/><ellipse cx="14" cy="158" rx="10" ry="5" fill="#5b3a24"/>`;
  const cape = cfg.cape ? `<path d="M-24 30 L-36 134 Q0 148 36 134 L24 30 Z" fill="${cfg.cape}"/>` : '';
  const torso = `<path d="M-20 26 Q-26 60 -24 104 Q0 114 24 104 Q26 60 20 26 Z" fill="${tc}"/>` + (cfg.stripe ? `<path d="M-5 30 L5 30 L8 106 L-8 106 Z" fill="${cfg.stripe}" stroke="none"/>` : '') + (cfg.scarf ? `<path d="M-24 24 Q0 36 24 24 L22 38 Q0 50 -22 38 Z" fill="#c0392b"/>` : '');
  const shield = cfg.shield ? `<g transform="translate(46 70)">${shieldP('#b5352b', 0.9)}</g>` : '';
  const prop = cfg.prop === 'scroll' ? `<g transform="translate(40 76) rotate(-10)">${scrollP(0.7)}</g>` : cfg.prop === 'sword' ? `<g transform="translate(46 40) rotate(20)">${swordP(0.8)}</g>` : cfg.prop === 'coin' ? `<g transform="translate(40 80)">${coinP(0.9)}</g>` : cfg.prop === 'crown' ? `<g transform="translate(38 72)">${crownP(0.8)}</g>` : '';
  return `<g stroke="${st}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${cape}${legs}${torso}${shield}${arm(-1, al)}${arm(1, ar)}${prop}<ellipse cx="0" cy="0" rx="34" ry="30" fill="#fff"/>${hat}${eyes}${brow}<circle cx="-21" cy="15" r="5" fill="#f4a6a6" stroke="none"/><circle cx="21" cy="15" r="5" fill="#f4a6a6" stroke="none"/>${beard}${mouth}</g>`;
}
// place a character: foot point (x,y), scale s, optional rotation/flip/opacity; extra cfg overrides the preset
function P(kind: string, f: number, o: any = {}): string {
  const cfg = {...(PRE[kind] || PRE.ruler), ...(o.cfg || {})};
  const s = o.s || 2.2, x = o.x, y = o.y == null ? 985 : o.y, rot = o.rot || 0, op = o.op == null ? 1 : o.op;
  const bob = o.still ? 0 : 2.5 * Math.sin(f * 0.15 + (o.ph || 0));
  return `<g opacity="${f2(op)}"><ellipse cx="${f1(x)}" cy="${f1(y + 4)}" rx="${f1(70 * s / 2.2)}" ry="${f1(10 * s / 2.2)}" fill="#2b1b0a" opacity="${f2(0.18 * op)}"/>` +
    `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${o.flip ? -s : s} ${s}) translate(0 ${f1(-163 + bob)})">${blob(cfg, f)}</g></g>`;
}
// ---- backgrounds (1920x1080) ----
const bgRect = (c: string, y = 0, h = 1080) => `<rect y="${y}" width="1920" height="${h}" fill="${c}"/>`;
const col = (x: number, h = 560, w = 70) => `<g stroke="#8a6a45" stroke-width="3"><rect x="${x - w / 2}" y="${900 - h}" width="${w}" height="${h}" fill="#f1dcae"/><rect x="${x - w / 2 - 10}" y="${890 - h}" width="${w + 20}" height="18" fill="#f1dcae"/><rect x="${x - w / 2 - 10}" y="890" width="${w + 20}" height="18" fill="#f1dcae"/></g>`;
const BG: Record<string, (f: number) => string> = {
  cream: () => bgRect('#f4e7c8'),
  hall: () => bgRect('#e9d3a0') + bgRect('#d8bf86', 880, 200) + [200, 560, 960, 1360, 1720].map((x) => col(x)).join('') + `<path d="M0 900 H1920" stroke="#a8884a" stroke-width="5"/>` + [0, 1, 2].map((i) => `<rect x="${60 + i * 20}" y="${920 + i * 36}" width="${1800 - i * 40}" height="30" fill="${['#cdb682', '#c2a975', '#b79e68'][i]}" stroke="#8a6a45" stroke-width="3"/>`).join(''),
  palace: () => bgRect('#e8b86c') + bgRect('#a8623a', 880, 200) + [260, 1660].map((x) => col(x, 640)).join('') + `<path d="M0 0 H420 Q380 300 400 880 H0 Z" fill="#a8322b" stroke="#6b1f1a" stroke-width="4"/><path d="M1920 0 H1500 Q1540 300 1520 880 H1920 Z" fill="#a8322b" stroke="#6b1f1a" stroke-width="4"/><path d="M0 930 H1920 M0 1000 H1920" stroke="#7d4529" stroke-width="3"/>`,
  night: (f) => bgRect('#1d1f3a') + bgRect('#3a2740', 600, 480) + `<circle cx="1500" cy="200" r="60" fill="#f1ecd6"/>` + [80, 300, 520, 760, 1020, 1280, 1500, 1740].map((x, i) => `<rect x="${x}" y="${560 - (i * 53) % 160}" width="${150 + (i * 37) % 60}" height="${520 + (i * 53) % 160}" fill="#2a2036"/>`).join('') + `<rect y="900" width="1920" height="180" fill="#2b2230"/><ellipse cx="960" cy="860" rx="1100" ry="260" fill="#e8562a" opacity="${f2(0.28 + 0.06 * Math.sin(f * 0.4))}"/>`,
  arena: () => bgRect('#bfe0ee') + bgRect('#e2cf9c', 860, 220) + `<path d="M0 860 Q960 560 1920 860" fill="#cfa86a" stroke="#8a6a45" stroke-width="4"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<path d="M${120 + i * 180} 840 V760 Q${170 + i * 180} 700 ${220 + i * 180} 760 V840 Z" fill="#8a6a45"/>`).join('') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<path d="M${120 + i * 180} 700 V640 Q${170 + i * 180} 590 ${220 + i * 180} 640 V700 Z" fill="#9a7a55"/>`).join(''),
  garden: () => bgRect('#cfe3ee') + bgRect('#6fb3d8', 520, 140) + `<path d="M0 660 Q400 600 800 650 T1920 620 V1080 H0 Z" fill="#9bbc6a"/>` + bgRect('#7fa24f', 860, 220) + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${100 + i * 300} 640 h120 v-80 l-60 -50 l-60 50 z" fill="#f1e2bd" stroke="#8a6a45" stroke-width="3"/>`).join(''),
  tent: () => bgRect('#e9dcb8') + `<path d="M0 0 H1920 L1500 300 H420 Z" fill="#cdb98a"/><path d="M0 1080 L420 300 M1920 1080 L1500 300" stroke="#a8884a" stroke-width="6"/>` + bgRect('#b79e68', 900, 180),
  throne: () => bgRect('#e8b86c') + bgRect('#a8623a', 880, 200) + `<path d="M0 0 H360 Q330 400 350 880 H0 Z M1920 0 H1560 Q1590 400 1570 880 H1920 Z" fill="#a8322b" stroke="#6b1f1a" stroke-width="4"/><rect x="780" y="220" width="360" height="600" rx="40" fill="#d9a02a" stroke="#8a5a10" stroke-width="6"/><rect x="740" y="640" width="440" height="140" rx="20" fill="#c0881f" stroke="#8a5a10" stroke-width="6"/>`,
  market: () => bgRect('#caa76b') + bgRect('#8a5a32', 880, 200) + `<rect x="560" y="140" width="800" height="150" rx="16" fill="#f6ecd0" stroke="#6b4a2f" stroke-width="6"/>` + [200, 1720].map((x) => col(x, 600, 80)).join(''),
  field: () => bgRect('#cfe3ee') + `<path d="M0 640 Q480 560 960 640 T1920 600 V1080 H0 Z" fill="#a3b57e"/>` + bgRect('#82a15a', 860, 220),
  dusk: () => bgRect('#f28c78', 0, 280) + bgRect('#f7a98a', 280, 220) + bgRect('#fbc39a', 500, 200) + bgRect('#fed9a8', 700, 180) + bgRect('#7d8f3f', 880, 200),
};

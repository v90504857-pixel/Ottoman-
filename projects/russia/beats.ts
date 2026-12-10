// ============================== 5. BEATS: The ENTIRE History of Russia in 11 Minutes ==============================
const RED = '#d9473a', NAVY = '#2F4A7D', GOLD = '#F2C230', GREEN = '#4F9A45', PURP = '#7A3FA0';
const CT: Record<string, number[]> = {moscow: [37.6, 55.75], novgorod: [31.3, 58.5], kiev: [30.5, 50.45], constant: [29, 41], ryazan: [39.7, 54.6], vladimir: [40.4, 56.13], kazan: [49.1, 55.8], astrakhan: [48, 46.35], spb: [30.3, 59.9], poltava: [34.55, 49.6], amsterdam: [4.9, 52.4], paris: [2.35, 48.85], warsaw: [21, 52.2], nizhny: [44, 56.3], crimea: [34, 45], vlad: [131.9, 43.1]};
const POLY: Record<string, number[][]> = {
  rus: [[24, 50], [24, 55], [28, 58], [30, 60.5], [36, 60.5], [41, 59], [48, 58], [50, 55], [44, 51], [38, 48], [34, 46], [30, 46], [26, 47]],
  tribes: [[26, 56], [28, 60], [34, 61], [40, 60], [42, 57], [36, 55]],
  musc62: [[34, 54], [36, 57.5], [42, 58.5], [45, 56], [43, 53]],
  musc78: [[28, 57], [29, 62], [40, 65], [52, 62], [50, 56], [44, 52], [34, 52]],
  crimea: [[32.5, 45.6], [34, 46.1], [36.6, 45.4], [36.6, 44.5], [34, 44.3], [33.4, 44.6]],
  poland: [[17, 50], [17, 54], [24, 54.5], [28, 53], [28, 50], [22, 49.3]],
  ussr: [[23, 52], [22, 56], [24, 58], [28, 60], [30, 70], [40, 68], [60, 70], [80, 73], [100, 77], [115, 74], [140, 72], [170, 70], [180, 66], [180, 64], [160, 58], [155, 52], [142, 53], [135, 43], [130, 43], [120, 50], [108, 50], [90, 48], [80, 43], [72, 38], [60, 36], [55, 38], [48, 41], [44, 40], [40, 42], [34, 44], [30, 46], [26, 47], [23, 48]],
  russia: [[28, 56], [28, 60], [30, 70], [40, 68], [60, 70], [80, 73], [100, 77], [115, 74], [140, 72], [170, 70], [180, 66], [180, 64], [160, 58], [155, 52], [142, 53], [135, 43], [130, 43], [120, 52], [108, 50], [90, 50], [80, 51], [60, 51], [48, 46], [40, 45], [38, 48], [32, 52], [28, 56]],
  ukr: [[22, 48.5], [24, 51.5], [32, 52.3], [40, 50], [40, 48], [38, 47], [34, 46], [30, 46], [28, 48]],
  kaz: [[50, 51], [60, 54], [75, 54], [85, 50], [80, 45], [70, 42], [56, 42], [50, 46]],
  stan: [[56, 42], [70, 42], [80, 43], [72, 38], [60, 36], [55, 38]],
  caucasus: [[40, 43], [48, 42], [50, 40], [44, 38.5], [40, 41]],
  balt: [[21, 54], [22, 57], [26, 59.5], [28, 57], [27, 54.5]],
};
const wrap = (s: string) => `<g clip-path="url(#land)">${s}</g>`;
const ap = (c: any, t0: number, d = 0.4) => eo(clamp((c.t - t0) / d));
const sl = (c: any, from = 520, d = 0.6) => from * (1 - eo(clamp((c.t - c.b0) / d)));
const tg = (s: string, x: number, y: number, a = 1, size = 42) => txt(s, x, y + 12 * (1 - a), {size, c: '#fff', st: '#2b2b2b', sw: 9, op: a});
const cur = (c: any, a: number, b: number) => { let k = a; for (let i = a; i <= b; i++) if (c.t >= T(i)) k = i; return k; };
const rect = (x: number, y: number, w: number, h: number, fill: string, o = 1, st = '#2b2b2b') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${f2(o)}" stroke="${st}" stroke-width="3"/>`;
const at = (x: number, y: number, inner: string, sc = 1, rot = 0, op = 1) => `<g opacity="${f2(op)}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${sc})">${inner}</g>`;
const mapDot = (k: string, S: number, a = 1, col = '#fff') => `<g opacity="${f2(a)}">${dotAt(CT[k][0], CT[k][1], S, col, 16)}</g>`;
const mapLab = (s: string, k: string, S: number, a = 1, dy = -34, dx = 0) => labelAt(s, CT[k][0], CT[k][1], S, {dy, dx, op: a, size: 40});

// ---------- HOOK ----------
beat(0, 1, 'map', {cam: {lon: 38, lat: 56, z: 4}, cam2: {lon: 37, lat: 55.7, z: 4.2}, st: [[T(0), '1240']], sfx: [[W(0, 'twelve'), 'soft'], [T(1), 'thud_small']],
  draw: (c) => { const S = c.s, a = ap(c, W(0, 'Moscow')), b = ap(c, T(1));
    return mapDot('moscow', S, a) + mapLab('Moscow', 'moscow', S, a) + mapDot('vladimir', S, 1) + `<g opacity="${f2(b)}">${atMap(CT.vladimir[0], CT.vladimir[1], fireP(1.1, c.t), S, 1)}</g>` + labelAt('burned', CT.vladimir[0], CT.vladimir[1], S, {dy: -110, op: b, size: 40}); }});
beat(2, 2, 'data', {sfx: [[W(2, 'sixth'), 'pop']],
  draw: (c) => { const a = ap(c, W(2, 'sixth') - 0.2); let sq = ''; for (let i = 0; i < 6; i++) sq += `<g opacity="${f2(a)}">${rect(120 + (i % 3) * 190, 330 + Math.floor(i / 3) * 190, 170, 170, i === 0 ? RED : '#e8d9b0')}</g>`;
    return sq + txt('1/6', 960, 480, {size: 190, w: 800, c: RED, st: '#f4e7c8', sw: 10, op: a}) + txt('of all land on Earth', 960, 580, {size: 56, c: '#6b5a3e', op: a}) + GUIDE(c, a); }});
beat(3, 8, 'char', {sfx: [[T(3), 'pop'], [T(4), 'pop'], [T(5), 'pop'], [T(6), 'pop'], [T(7), 'thud_small'], [T(8), 'pop']],
  draw: (c) => { const k = cur(c, 3, 8), a = ap(c, T(k), 0.3), f = c.f; let s = BG.field(f);
    if (k === 3) s += P('tribal', f, {x: 960, s: 2.6, cfg: {hat: 'helmet', prop: 'sword', beard: '#8a5a32'}}) + tg('Viking', 960, 300, a);
    if (k === 4) s += P('tribal', f, {x: 960, s: 2.6, cfg: {prop: 'coin'}}) + tg('Mongol tax collector', 960, 300, a);
    if (k === 5) s += P('ruler', f, {x: 960, s: 2.6, cfg: {hat: 'crown', mouth: 'grin', brow: 'angry'}}) + tg('A tsar nicknamed Terrible', 960, 300, a);
    if (k === 6) s += rect(300, 900, 1320, 120, '#6fb3d8', 1, '#4b8aa8') + [0, 1, 2, 3, 4].map((i) => rect(560 + i * 170, 700 - (i % 2) * 70, 130, 200 + (i % 2) * 70, ['#f1dcae', '#e8b86c', '#d9a02a', '#f1dcae', '#e8b86c'][i])).join('') + tg('A capital on a swamp', 960, 300, a);
    if (k === 7) s += at(960, 300 + 480 * eo(clamp((c.t - T(7)) / 1.0)), crownP(4.5), 1, 30 * eo(clamp((c.t - T(7)) / 1.0))) + tg('A dynasty wiped out', 960, 220, a);
    if (k === 8) s += txt('27 million', 960, 520, {size: 170, w: 800, c: RED, st: '#f4e7c8', sw: 10, op: a}) + txt('estimated lives lost', 960, 620, {size: 56, c: '#4a3a22', op: a});
    return s; }});
beat(9, 11, 'data', {sfx: [[W(9, 'Eleven'), 'pop'], [T(10), 'pop']],
  draw: (c) => { const a = ap(c, W(9, 'Eleven'), 0.8), b = ap(c, T(10), 0.5); const n = Math.round(11 * a);
    return txt(String(n), 560, 430, {size: 200, w: 800, c: NAVY, st: '#f4e7c8', sw: 10}) + txt('time zones', 560, 520, {size: 60}) + txt('1,000+', 560, 760, {size: 160, w: 800, c: RED, st: '#f4e7c8', sw: 10, op: b}) + txt('years', 560, 850, {size: 60, op: b}) + GUIDE(c, b); }});
beat(12, 16, 'data', {sfx: [[W(13, 'Grab'), 'pop'], [W(14, 'Tighten'), 'pop'], [W(15, 'Crack'), 'thud_small'], [W(16, 'somebody'), 'pop']],
  draw: (c) => loopDia(c, [W(13, 'Grab'), W(14, 'Tighten'), W(15, 'Crack'), W(16, 'somebody')], 800, 520, ['Grab land', 'Tighten grip', 'Crack', 'Someone new'], [swordP(0.9), shieldP(NAVY, 1.1), noP(40, 10), crownP(1.4)]) + GUIDE(c, ap(c, W(16, 'Then'))) });
beat(17, 19, 'map', {cam: {lon: 34, lat: 57, z: 3.2}, cam2: {lon: 32, lat: 58, z: 4}, st: [[T(17), '862']], sfx: [[W(19, 'start'), 'soft']],
  draw: (c) => { const S = c.s, a = ap(c, T(18), 0.6); return wrap(polyIn(POLY.tribes, GREEN, 0.4 * a)) + mapDot('novgorod', S) + mapLab('Novgorod', 'novgorod', S); }});

// ---------- CHAPTER 1 ----------
beat(20, 24, 'char', {sfx: [[W(24, 'rule'), 'pop']],
  draw: (c) => { const f = c.f, b = ap(c, T(24), 0.3); return BG.hall(f) + P('tribal', f, {x: 520, s: 2.4, cfg: {brow: 'angry', al: 60}, ph: 0}) + P('tribal', f, {x: 1020, s: 2.4, flip: true, cfg: {brow: 'angry', ar: 60}, ph: 1}) + P('envoy', f, {x: 1480 + sl(c, 400), s: 2.4, cfg: {prop: 'scroll'}}) + (b > 0 ? bubble('Come and rule us', 1400, 470, {op: b, dir: 1}) : ''); }});
beat(25, 28, 'char', {sfx: [[W(25, 'Rurik'), 'pop'], [W(26, 'Allegedly'), 'pop']],
  draw: (c) => { const f = c.f, a = ap(c, W(25, 'Rurik')), q = ap(c, W(26, 'Allegedly')); return BG.field(f) + P('tribal', f, {x: 900 - sl(c, 600), s: 2.8, cfg: {hat: 'helmet', prop: 'sword', beard: '#b5352b'}}) + tg('Rurik', 900, 250, a) + txt('?', 1300, 520, {size: 260, w: 800, c: RED, st: '#f4e7c8', sw: 10, op: q}); }});
beat(29, 32, 'map', {cam: {lon: 32, lat: 54, z: 3.4}, cam2: {lon: 32, lat: 50, z: 3.0}, st: [[T(29), '882']], sfx: [[W(30, 'Rus'), 'soft']],
  draw: (c) => { const S = c.s, p = eo(clamp((c.t - T(29)) / (T(30) - T(29)))), q = eo(clamp((c.t - T(31)) / (T(32) - T(31) + 1)));
    return wrap(polyIn(POLY.rus, GREEN, 0.45 * ap(c, W(30, 'Rus'), 0.5))) + routeLine([CT.novgorod, [31, 56], [31, 53], CT.kiev], p, S, RED, 8) + routeLine([CT.kiev, [31, 48], [31.5, 46], [31, 43], CT.constant], q, S, GOLD, 8, true) + mapDot('novgorod', S) + mapDot('kiev', S) + mapDot('constant', S) + mapLab('Novgorod', 'novgorod', S) + mapLab('Kiev', 'kiev', S, ap(c, W(30, 'Kievan'))) + mapLab('Constantinople', 'constant', S, q, 44); }});
beat(33, 39, 'char', {sfx: [[T(36), 'pop'], [T(37), 'pop'], [T(38), 'pop'], [W(39, 'Sold'), 'pop']],
  draw: (c) => { const f = c.f, k = cur(c, 33, 39); let s = BG.tent(f) + P('ruler', f, {x: 620, s: 2.5, cfg: {hat: 'crown'}}) + P('envoy', f, {x: 1320, s: 2.5, flip: true});
    const a = ap(c, T(k), 0.3);
    if (k === 36) s += bubble('No drinking?', 1320, 430, {op: a, dir: -1});
    if (k === 37) s += bubble('No thanks.', 620, 400, {op: a, dir: 1});
    if (k === 38) s += bubble('The churches!', 1320, 430, {op: a, dir: -1});
    if (k === 39) s += bubble('Sold.', 620, 400, {op: a, dir: 1});
    return s; }});
beat(40, 41, 'char', {st: [[T(40), '988']], sfx: [[W(40, 'baptized'), 'soft']],
  draw: (c) => { const f = c.f, a = ap(c, T(40), 0.5); return BG.garden(f) + rect(0, 900, 1920, 180, '#6fb3d8', 1, '#4b8aa8') + at(520, 640, crossP(4), a) + P('ruler', f, {x: 1100, y: 960, s: 2.5, cfg: {hat: 'crown'}}) + P('plain', f, {x: 1450, y: 960, s: 2.3}) + P('plain', f, {x: 1700, y: 960, s: 2.3, flip: true}); }});
beat(42, 45, 'data', {sfx: [[T(43), 'soft'], [W(45, 'Big'), 'thud_small']],
  draw: (c) => { const sp = eo(clamp((c.t - T(44)) / 0.8)), g = 70 * sp; let s = '';
    for (let i = 0; i < 4; i++) { const dx = (i % 2 ? 1 : -1) * g, dy = (i < 2 ? -1 : 1) * g * 0.7; s += rect(250 + (i % 2) * 300 + dx, 320 + Math.floor(i / 2) * 200 + dy, 290, 190, [NAVY, GREEN, PURP, '#8a5a32'][i], 1); }
    const b = ap(c, W(45, 'Big'), 0.3);
    return s + txt('Big mistake', 760, 900, {size: 90, w: 800, c: RED, st: '#f4e7c8', sw: 10, op: b}) + GUIDE(c, b); }});
beat(46, 53, 'map', {cam: {lon: 50, lat: 54, z: 3.2}, cam2: {lon: 34, lat: 52, z: 4}, st: [[T(46), '1237'], [T(51), '1240']], sfx: [[W(46, 'riders'), 'whoosh'], [W(51, 'Kiev'), 'clunk']],
  draw: (c) => { const S = c.s, p = eo(clamp((c.t - T(46)) / (T(52) - T(46)))); const hit = (k: string, t0: number) => c.t >= t0 ? `<g>${atMap(CT[k][0], CT[k][1], fireP(0.8, c.t), S, 1)}</g>` : '';
    return routeLine([[75, 52], [60, 52], [50, 54.5], CT.ryazan, CT.moscow, CT.vladimir, [36, 53], CT.kiev], p, S, RED, 9) + mapDot('ryazan', S) + mapDot('vladimir', S) + mapDot('moscow', S) + mapDot('kiev', S) + mapLab('Ryazan', 'ryazan', S, 1, 44) + mapLab('Vladimir', 'vladimir', S, 1, -34) + mapLab('Moscow', 'moscow', S, 1, 44, -40) + mapLab('Kiev', 'kiev', S, 1, 44) + hit('ryazan', W(48, 'Ryazan')) + hit('vladimir', W(49, 'Vladimir')) + hit('moscow', W(50, 'Moscow')) + hit('kiev', W(51, 'Kiev')); }});

// ---------- CHAPTER 2 ----------
beat(54, 57, 'char', {st: [[T(54), '1240 to 1480']], sfx: [[W(56, 'Golden'), 'pop']],
  draw: (c) => { const f = c.f, a = ap(c, W(56, 'Golden')), bow = 28 * eo(clamp((c.t - W(56, 'bow')) / 0.8)); return BG.throne(f) + P('tribal', f, {x: 960, y: 850, s: 2.5, cfg: {hat: 'crown', brow: 'angry', beard: '#2b2b2b'}}) + P('plain', f, {x: 450, s: 2.5, rot: bow}) + tg('Golden Horde', 960, 190, a); }});
beat(58, 62, 'char', {sfx: [[T(59), 'pop'], [T(60), 'pop'], [W(61, 'cut'), 'pop']],
  draw: (c) => { const f = c.f, k = cur(c, 58, 62), a = ap(c, T(k), 0.3); let s = BG.market(f) + P('tribal', f, {x: 1400, s: 2.5, flip: true, cfg: {hat: 'crown'}}) + P('plain', f, {x: 520, s: 2.5, cfg: {prop: k >= 61 ? 'coin' : 'scroll', mouth: k >= 61 ? 'grin' : 'smile'}});
    if (k === 59) s += bubble('Collect my taxes.', 1400, 470, {op: a, dir: -1});
    if (k === 60) s += bubble('Gladly!', 520, 470, {op: a, dir: 1});
    if (k >= 62) s += [0, 1, 2].map((i) => at(760 + i * 80, 820 - 20 * ap(c, T(62) + i * 0.3, 0.4), coinP(2.2), ap(c, T(62) + i * 0.3, 0.3))).join('');
    return s; }});
beat(63, 68, 'map', {cam: {lon: 39, lat: 56, z: 4}, cam2: {lon: 38, lat: 56, z: 4.2}, st: [[T(63), '1325']], sfx: [[W(64, 'Moneybag'), 'pop'], [T(67), 'soft']],
  draw: (c) => { const S = c.s, a = ap(c, W(64, 'Moneybag')), p = eo(clamp((c.t - T(67)) / (T(68) - T(67) + 0.6)));
    return mapDot('moscow', S) + mapDot('vladimir', S) + mapLab('Moscow', 'moscow', S, 1, 44) + mapLab('Vladimir', 'vladimir', S, 1, -34) + atMap(CT.moscow[0], CT.moscow[1], `<g opacity="${f2(a)}">${coinP(2.4)}</g>`, S, 1) + labelAt('Moneybag', CT.moscow[0], CT.moscow[1], S, {dy: -90, op: a, size: 44}) + routeLine([CT.vladimir, CT.moscow], p, S, GOLD, 8) + (c.t >= T(67) ? atMap(CT.moscow[0], CT.moscow[1], `<g opacity="${f2(p)}">${crossP(0.7)}</g>`, S, 1) : ''); }});
beat(69, 72, 'char', {st: [[T(69), '1380'], [T(71), '1382']], sfx: [[T(70), 'pop'], [W(72, 'Ouch'), 'thud_small']],
  draw: (c) => { const f = c.f, ret = c.t > T(70) ? 200 * eo(clamp((c.t - T(70)) / 1.5)) : 0, b = ap(c, T(71), 0.5); let s = BG.field(f) + P('soldier', f, {x: 420, s: 2.4}) + P('soldier', f, {x: 700, s: 2.4}) + at(560, 640, bannerP('#b5352b', 3)) + P('tribal', f, {x: 1250 + ret, s: 2.4, flip: true, cfg: {mouth: 'o'}}) + P('tribal', f, {x: 1550 + ret, s: 2.4, flip: true});
    if (b > 0) s += `<g opacity="${f2(b)}">${at(1100, 900, fireP(2.2, c.t))}</g>` + tg('Moscow burns anyway', 1100, 250, b);
    return s; }});
beat(73, 75, 'map', {cam: {lon: 36, lat: 56, z: 3.4}, cam2: {lon: 36, lat: 57, z: 2.8}, st: [[T(73), '1462'], [T(75), '1478']], sfx: [[T(74), 'soft'], [W(75, 'Novgorod'), 'clunk']],
  draw: (c) => { const S = c.s, g = ap(c, T(74), 1.4); return wrap(polyIn(POLY.musc62, NAVY, 0.55) + polyIn(POLY.musc78, NAVY, 0.4 * g)) + mapDot('moscow', S) + mapLab('Moscow', 'moscow', S, 1, 44) + mapDot('novgorod', S, ap(c, T(75))) + mapLab('Novgorod', 'novgorod', S, ap(c, T(75))); }});
beat(76, 80, 'char', {st: [[T(76), '1480']], sfx: [[W(79, 'left'), 'whoosh'], [W(80, 'staring'), 'pop']],
  draw: (c) => { const f = c.f, go = 600 * eo(clamp((c.t - T(79)) / 1.6)), a = ap(c, W(80, 'staring')); return BG.field(f) + rect(820, 880, 280, 120, '#6fb3d8', 1, '#4b8aa8') + P('soldier', f, {x: 420, s: 2.3}) + P('soldier', f, {x: 640, s: 2.3}) + at(520, 660, bannerP('#b5352b', 2.8)) + P('tribal', f, {x: 1320 + go, s: 2.3, flip: true}) + P('tribal', f, {x: 1560 + go, s: 2.3, flip: true}) + tg('A staring contest', 960, 230, a); }});
beat(81, 84, 'char', {sfx: [[W(82, 'Third'), 'pop'], [T(83), 'pop']],
  draw: (c) => { const f = c.f, a = ap(c, W(82, 'Third')), b = ap(c, T(83), 0.5); return BG.palace(f) + P('ruler', f, {x: 800, s: 2.5, cfg: {hat: 'crown'}}) + P('queen', f, {x: 1130, s: 2.4}) + at(960, 280, crownP(3), ap(c, T(81), 0.5)) + tg('The Third Rome', 960, 170, a) + P('kid', f, {x: 1560, s: 1.9, op: b}); }});

// ---------- CHAPTER 3 ----------
beat(85, 87, 'char', {st: [[T(85), '1547']], sfx: [[W(87, 'first'), 'pop']],
  draw: (c) => { const f = c.f, a = ap(c, W(87, 'first')); return BG.throne(f) + P('kid', f, {x: 960, y: 850, s: 2.1, cfg: {hat: 'crown', prop: 'crown'}}) + tg('First tsar of all Russia', 960, 190, ap(c, T(86))) + tg('The first one ever', 960, 280, a, 36); }});
beat(88, 89, 'map', {cam: {lon: 45, lat: 55, z: 3.4}, cam2: {lon: 60, lat: 57, z: 2.6}, st: [[T(88), '1552']], sfx: [[W(89, 'Kazan'), 'soft']],
  draw: (c) => { const S = c.s, p = eo(clamp((c.t - T(88)) / (T(90) - T(88)))); return routeLine([CT.moscow, [44, 56.3], CT.kazan, [49, 51], CT.astrakhan], p, S, RED, 9) + routeLine([CT.kazan, [60, 57], [70, 58], [82, 56]], eo(clamp((c.t - W(89, 'opened')) / 2)), S, GOLD, 9, true) + mapDot('moscow', S) + mapDot('kazan', S) + mapDot('astrakhan', S) + mapLab('Kazan', 'kazan', S) + mapLab('Astrakhan', 'astrakhan', S, 1, 44) + labelAt('Siberia', 75, 58, S, {dy: -40, op: ap(c, W(89, 'Siberia')), size: 44}); }});
beat(90, 97, 'char', {st: [[T(90), '1560'], [T(93), '1565'], [T(94), '1570']], sfx: [[T(93), 'thud_small'], [W(94, 'Novgorod'), 'thud'], [W(97, 'Saint'), 'pop']],
  draw: (c) => { const f = c.f, k = cur(c, 90, 97), b = ap(c, T(94), 0.5), d = ap(c, T(97), 0.5); let s = BG.dusk(f) + P('ruler', f, {x: 960, s: 2.6, cfg: {hat: 'crown', brow: k >= 92 ? 'angry' : 'worried'}});
    if (k >= 93) s += P('guard', f, {x: 520 - (k === 93 ? sl(c, 300) : 0), s: 2.4, cfg: {tc: '#2b2b2b', pc: '#2b2b2b'}}) + P('guard', f, {x: 1400 + (k === 93 ? sl(c, 300) : 0), s: 2.4, flip: true, cfg: {tc: '#2b2b2b', pc: '#2b2b2b'}});
    if (b > 0 && k < 97) s += `<g opacity="${f2(b)}">${at(260, 940, fireP(1.8, c.t))}${at(1660, 940, fireP(1.8, c.t + 1))}</g>` + tg('Novgorod', 960, 220, b);
    if (k === 97) s += `<g opacity="${f2(d)}">${rect(1380, 560, 120, 340, '#d9473a')}${[0, 1, 2].map((i) => `<ellipse cx="${1370 + i * 70}" cy="${540 - (i % 2) * 40}" rx="48" ry="70" fill="${[GOLD, GREEN, PURP][i]}" stroke="#2b2b2b" stroke-width="3"/>`).join('')}</g>` + tg("Saint Basil's", 1450, 220, d);
    return s; }});
beat(98, 101, 'char', {st: [[T(98), '1581']], sfx: [[W(99, 'died'), 'thud_small']],
  draw: (c) => { const f = c.f, fall = 80 * eo(clamp((c.t - T(99)) / 0.6)), b = ap(c, T(100), 0.4); return BG.palace(f) + P('ruler', f, {x: 760, s: 2.6, cfg: {hat: 'crown', brow: 'angry', ar: 140}}) + `<path d="M900 380 L960 880" stroke="#6b4a2f" stroke-width="12" stroke-linecap="round" opacity="${c.t < T(99) ? 1 : 0}"/>` + P('kid', f, {x: 1340, s: 2.1, rot: fall, cfg: {eyes: c.t >= T(99) ? 'x' : undefined}}) + tg('Disputed by historians', 960, 190, b); }});
beat(102, 104, 'data', {sfx: [[W(104, 'over'), 'clunk']],
  draw: (c) => { const p = eo(clamp((c.t - T(102)) / (T(104) - T(102) + 0.5))), end = ap(c, W(104, 'over'), 0.3); return rect(150, 500, 1100, 60, '#e8d9b0') + rect(150, 500, 1100 * p, 60, end > 0.5 ? RED : NAVY) + txt('862', 150, 460, {size: 64, a: 'middle'}) + txt('1598', 1250, 460, {size: 64}) + txt('Rurik line ends', 700, 700, {size: 80, w: 800, c: RED, st: '#f4e7c8', sw: 10, op: end}) + GUIDE(c, end); }});
beat(105, 109, 'char', {st: [[T(105), (t: number) => `${Math.round(1598 + 15 * clamp((t - T(105)) / (T(110) - T(105))))}`]], sfx: [[T(107), 'pop'], [T(108), 'pop'], [W(109, 'really'), 'pop']],
  draw: (c) => { const f = c.f, k = cur(c, 105, 109); let s = BG.market(f) + [300, 560, 1500, 1700].map((x, i) => P('plain', f, {x, s: 2.2, ph: i, cfg: {brow: 'worried', mouth: 'frown'}})).join('') + tg('Time of Troubles', 960, 200, ap(c, T(105)));
    if (c.t >= T(107)) s += P('kid', f, {x: 800, s: 2.4, cfg: {hat: 'crown'}, op: ap(c, T(107), 0.4)}) + bubble("I'm Dmitri!", 800, 420, {op: ap(c, T(107)), dir: 1});
    if (c.t >= T(108)) s += P('kid', f, {x: 1150, s: 2.4, flip: true, cfg: {hat: 'crown'}, op: ap(c, T(108), 0.4)}) + bubble("No, I'm Dmitri!", 1150, 420, {op: ap(c, T(108)), dir: -1});
    return s; }});
beat(110, 111, 'map', {cam: {lon: 37, lat: 55.5, z: 4}, cam2: {lon: 37, lat: 55.5, z: 4.2}, st: [[T(110), '1610'], [T(111), '1612']], sfx: [[W(111, 'threw'), 'whoosh']],
  draw: (c) => { const S = c.s, p = eo(clamp((c.t - T(110)) / (T(111) - T(110)))), q = eo(clamp((c.t - T(111)) / 3)); return routeLine([CT.warsaw, [27, 53], [32, 54.8], CT.moscow], p, S, RED, 9) + routeLine([CT.nizhny, [41, 56], CT.moscow], q, S, GREEN, 9) + mapDot('moscow', S) + mapLab('Moscow', 'moscow', S, 1, 44) + mapDot('nizhny', S) + mapLab('Nizhny', 'nizhny', S, 1, 44); }});
beat(112, 115, 'char', {st: [[T(112), '1613']], sfx: [[W(115, 'three'), 'pop']],
  draw: (c) => { const f = c.f, a = ap(c, W(115, 'three')); return BG.throne(f) + P('kid', f, {x: 960, y: 850, s: 2.0, cfg: {hat: 'crown', prop: 'crown'}}) + tg('Michael Romanov', 960, 190, ap(c, T(113))) + txt('304 years', 1500, 420, {size: 100, w: 800, c: '#fff', st: '#6b1f1a', sw: 10, op: a}); }});

// ---------- CHAPTER 4 ----------
beat(116, 119, 'char', {st: [[T(116), '1682']], sfx: [[W(117, 'six'), 'pop']],
  draw: (c) => { const f = c.f, a = ap(c, W(117, 'six')); return BG.hall(f) + P('ruler', f, {x: 700, s: 3.3, cfg: {hat: 'crown'}}) + P('plain', f, {x: 1400, s: 2.2}) + tg('Peter', 700, 120, ap(c, T(116))) + tg('6 feet 8 inches', 1000, 300, a, 38); }});
beat(120, 122, 'map', {cam: {lon: 20, lat: 54, z: 3.4}, cam2: {lon: 12, lat: 53, z: 3.8}, st: [[T(120), '1697']], sfx: [[W(121, 'left'), 'whoosh']],
  draw: (c) => { const S = c.s, p = eo(clamp((c.t - T(121)) / (T(123) - T(121)))); return routeLine([CT.moscow, [30, 58], [24, 56.9], [18, 54], [10, 53], CT.amsterdam], p, S, RED, 8, true) + mapDot('moscow', S) + mapDot('amsterdam', S, ap(c, T(122))) + mapLab('Amsterdam', 'amsterdam', S, ap(c, T(122))) + atMap(CT.amsterdam[0], CT.amsterdam[1], shipP('#b5352b', 2.4), S, 1); }});
beat(123, 128, 'char', {st: [[T(123), '1698']], sfx: [[T(126), 'pop'], [T(127), 'pop'], [W(128, 'Pay'), 'pop']],
  draw: (c) => { const f = c.f, k = cur(c, 123, 128), a = ap(c, T(k), 0.3); let s = BG.market(f) + P('ruler', f, {x: 1350, s: 2.6, flip: true, cfg: {hat: 'crown', mouth: 'grin'}}) + P('elder', f, {x: 560, s: 2.5, cfg: {beard: k >= 125 ? '' : '#dedede', mouth: k >= 125 ? 'o' : 'smile'}});
    if (k === 126) s += bubble('My beard is sacred!', 560, 430, {op: a, dir: 1});
    if (k === 127) s += bubble('So is your money.', 1350, 400, {op: a, dir: -1});
    if (k >= 128) s += [0, 1, 2].map((i) => at(940 + i * 70, 800, coinP(2.2), ap(c, T(128) + i * 0.15, 0.3))).join('');
    return s; }});
beat(129, 134, 'map', {cam: {lon: 28, lat: 58, z: 3.6}, cam2: {lon: 30, lat: 57, z: 3.4}, st: [[T(129), '1700'], [T(131), '1703'], [T(132), '1709'], [W(133, 'emperor'), '1721']], sfx: [[W(131, 'Saint'), 'soft'], [W(132, 'crushed'), 'thud_small'], [W(133, 'emperor'), 'clunk']],
  draw: (c) => { const S = c.s; return atMap(23, 58.2, shipP('#b5352b', 2.2), S, 1) + atMap(21, 57, shipP('#2F4A7D', 2.2), S, 1) + mapDot('spb', S, ap(c, W(131, 'Saint'))) + mapLab('Saint Petersburg', 'spb', S, ap(c, W(131, 'Saint')), -34) + mapDot('poltava', S, ap(c, W(132, 'Poltava'))) + mapLab('Poltava', 'poltava', S, ap(c, W(132, 'Poltava')), 44) + `<g opacity="${f2(ap(c, W(133, 'emperor')))}">${atMap(CT.spb[0], CT.spb[1], crownP(1.6), S, 1)}</g>`; }});
beat(135, 138, 'char', {st: [[T(135), '1762']], sfx: [[W(137, 'died'), 'thud_small']],
  draw: (c) => { const f = c.f, fall = 80 * eo(clamp((c.t - T(136) - 1.2) / 0.6)), a = ap(c, T(138), 0.3); return BG.palace(f) + P('queen', f, {x: 960, s: 2.5, cfg: {mouth: 'grin'}}) + P('guard', f, {x: 520, s: 2.4}) + P('guard', f, {x: 1400, s: 2.4, flip: true}) + P('flashy', f, {x: 1700, s: 2.2, rot: fall, flip: true, cfg: {eyes: fall > 40 ? 'x' : undefined}}) + tg('Catherine', 960, 170, ap(c, T(136))) + tg('Officially, illness', 960, 260, a, 36); }});
beat(139, 142, 'map', {cam: {lon: 30, lat: 49, z: 3.6}, cam2: {lon: 28, lat: 50, z: 3.0}, st: [[T(139), '1762'], [T(140), '1783']], sfx: [[W(140, 'Crimea'), 'soft'], [W(140, 'Poland'), 'soft']],
  draw: (c) => { const S = c.s, a = ap(c, W(140, 'Crimea'), 0.6), b = ap(c, W(140, 'carved'), 0.6); return wrap(polyIn(POLY.crimea, NAVY, 0.6 * a) + polyIn(POLY.poland, PURP, 0.45 * b)) + labelAt('Crimea', 34.5, 45, S, {dy: 50, op: a, size: 40}) + labelAt('Poland', 21, 52, S, {op: b, size: 44}); }});
beat(143, 144, 'data', {sfx: [[W(144, 'millions'), 'pop']],
  draw: (c) => { const a = ap(c, W(144, 'serfs'), 0.6); return `<g transform="translate(150 300)" opacity="${f2(a)}">${pplP(60, '#8a7a5a', 12, 26)}</g>` + `<g opacity="${f2(a)}">${at(900, 560, crownP(2.4))}</g>` + txt('Serfs: millions', 760, 160, {size: 80, w: 800, c: '#6b5a3e', op: a}) + GUIDE(c, a); }});

// ---------- CHAPTER 5 ----------
beat(145, 152, 'map', {cam: {lon: 22, lat: 52, z: 3.2}, cam2: {lon: 34, lat: 54, z: 3.8}, st: [[T(145), '1812'], [T(152), '1814']], sfx: [[W(147, 'burned'), 'thud'], [W(150, 'winter'), 'soft']],
  draw: (c) => { const S = c.s, go = eo(clamp((c.t - T(145)) / (T(147) - T(145)))), back = eo(clamp((c.t - T(150)) / (T(152) - T(150)))), win = eo(clamp((c.t - T(152)) / 3));
    return routeLine([CT.paris, [13.4, 52.5], CT.warsaw, [32, 54.8], CT.moscow], go, S, RED, 9) + routeLine([CT.moscow, [32, 54.8], CT.warsaw, [13.4, 52.5]], back, S, '#8a7a5a', 7, true) + routeLine([CT.moscow, [32, 54.8], CT.warsaw, [13.4, 52.5], CT.paris], win, S, NAVY, 9) + mapDot('paris', S) + mapLab('Paris', 'paris', S, 1, 44) + mapDot('moscow', S) + mapLab('Moscow', 'moscow', S, 1, 44) + (c.t >= W(147, 'Moscow') ? atMap(CT.moscow[0], CT.moscow[1], fireP(0.8, c.t), S, 1) : ''); }});
beat(153, 157, 'data', {st: [[T(153), '1861']], sfx: [[W(153, 'twentythree'), 'pop'], [W(155, 'freed'), 'soft']],
  draw: (c) => { const a = ap(c, T(153), 0.6), x = ap(c, W(155, 'freed'), 0.4); return `<g transform="translate(150 280)" opacity="${f2(a)}">${pplP(23, '#8a7a5a', 8, 40)}</g>` + `<g opacity="${f2(x)}">${at(480, 430, noP(250, 20))}</g>` + txt('23 million serfs', 760, 160, {size: 80, w: 800, c: '#6b5a3e', op: a}) + GUIDE(c, x); }});
beat(158, 158, 'map', {cam: {lon: 85, lat: 54, z: 2.2}, cam2: {lon: 100, lat: 52, z: 2.2}, st: [[T(158), '1891']], sfx: [[T(158), 'soft']],
  draw: (c) => { const S = c.s, p = eo(clamp((c.t - T(158)) / (T(159) - T(158)))); return routeLine([CT.moscow, [50, 56], [60, 56.8], [73, 55], [83, 55], [104, 52], [113, 51], [132, 48], CT.vlad], p, S, RED, 8) + mapDot('moscow', S) + mapDot('vlad', S, p) + mapLab('Moscow', 'moscow', S, 1, 44); }});
beat(159, 164, 'char', {st: [[T(159), '1894'], [T(161), '1905']], sfx: [[T(162), 'pop'], [W(164, 'Rasputin'), 'pop']],
  draw: (c) => { const f = c.f, k = cur(c, 159, 164), a = ap(c, W(164, 'Rasputin')); let s = BG.palace(f) + P('ruler', f, {x: 800, s: 2.5, cfg: {hat: 'crown'}}) + P('elder', f, {x: 1500, s: 2.4, op: a, cfg: {tc: '#2b2b2b', pc: '#2b2b2b', hair: '#2b2b2b', beard: '#2b2b2b'}}) + tg('Rasputin', 1500, 230, a);
    if (k === 162) s += bubble('A parliament!', 800, 420, {op: ap(c, T(162), 0.3), dir: 1});
    if (k === 163) s += at(1100, 460, scrollP(3), ap(c, T(163), 0.3));
    return s; }});
beat(165, 167, 'data', {st: [[T(165), '1914']], sfx: [[W(167, 'Millions'), 'pop']],
  draw: (c) => { const a = ap(c, T(166), 0.5), b = ap(c, W(167, 'Millions'), 0.6); return txt('1914', 560, 320, {size: 190, w: 800, c: NAVY, st: '#f4e7c8', sw: 10}) + `<g transform="translate(150 420)" opacity="${f2(b)}">${pplP(60, NAVY, 15, 26)}</g>` + txt('Millions drafted', 700, 880, {size: 70, op: b}) + GUIDE(c, b); }});
beat(168, 172, 'char', {st: [[T(168), '1917']], sfx: [[W(169, 'gave'), 'thud_small'], [T(170), 'pop']],
  draw: (c) => { const f = c.f, d = eo(clamp((c.t - W(169, 'gave')) / 1.0)), a = ap(c, T(170), 0.4); return BG.night(f) + [300, 600, 1300, 1600].map((x, i) => P('plain', f, {x, s: 2.2, ph: i, cfg: {al: 150, ar: 150, mouth: 'o'}})).join('') + P('soldier', f, {x: 960, s: 2.4}) + at(960, 260 + 560 * d, crownP(4), 1, 40 * d) + tg('300 years of Romanov rule', 960, 140, a); }});
beat(173, 177, 'char', {st: [[T(173), '1917'], [T(175), '1918']], sfx: [[W(173, 'November'), 'clunk'], [T(176), 'pop']],
  draw: (c) => { const f = c.f, k = cur(c, 173, 177), a = ap(c, T(k), 0.4); let s = BG.hall(f);
    if (k <= 174) s += P('plain', f, {x: 800, s: 2.5, cfg: {hat: '', beard: '#6b4a2f', tc: '#3f3f3f'}}) + at(1300, 700, bannerP('#b5352b', 4)) + tg('Lenin', 800, 250, a);
    if (k === 175) s += rect(700, 280, 520, 620, '#5b3a24') + rect(780, 380, 360, 520, '#3a2414') + tg('July 1918', 960, 200, a);
    if (k >= 176) s += at(900, 740, bannerP('#b5352b', 5)) + P('soldier', f, {x: 1400, s: 2.4}) + tg('The Reds win', 960, 200, a);
    return s; }});
// ---------- CHAPTER 6 ----------
beat(178, 179, 'map', {cam: {lon: 75, lat: 55, z: 1.9}, cam2: {lon: 70, lat: 55, z: 1.9}, st: [[T(178), '1922']], sfx: [[W(178, 'Soviet'), 'clunk']],
  draw: (c) => { const S = c.s, a = ap(c, T(178), 0.8); return wrap(polyIn(POLY.ussr, '#b5352b', 0.65 * a)) + labelAt('USSR', 75, 58, S, {op: a, size: 70}); }});
beat(180, 185, 'data', {st: [[T(180), '1929 to 1938']], sfx: [[T(182), 'pop'], [W(184, 'seven'), 'pop'], [T(185), 'pop']],
  draw: (c) => { const k = cur(c, 180, 185), a = ap(c, T(k), 0.5); let s = '';
    if (k <= 182) s += at(380, 520, crateP(300, 160), a) + txt('Collective farms', 380, 440, {size: 54, op: a}) + (k === 182 ? txt('Famine: millions', 960, 800, {size: 84, w: 800, c: RED, st: '#f4e7c8', sw: 10, op: a}) : '');
    if (k === 183 || k === 184) s += `<g transform="translate(150 260)" opacity="${f2(a)}">${pplP(70, RED, 14, 28)}</g>` + txt('about 700,000 executed in two years', 760, 860, {size: 56, op: ap(c, W(184, 'seven'))});
    if (k === 185) s += rect(300, 340, 700, 400, '#8a7a5a', a) + txt('Gulag: millions', 650, 880, {size: 84, w: 800, c: '#6b5a3e', op: a});
    return s + GUIDE(c, a); }});
beat(186, 189, 'map', {cam: {lon: 26, lat: 52, z: 3.6}, cam2: {lon: 34, lat: 54, z: 3.4}, st: [[T(186), '1939'], [T(188), '1941']], sfx: [[T(187), 'pop'], [W(188, 'June'), 'thud']],
  draw: (c) => { const S = c.s, a = ap(c, T(187), 0.5), p = eo(clamp((c.t - T(188)) / (T(190) - T(188)))); return routeLine([[24, 56], [23.5, 52], [22.5, 49.5]], a, S, GOLD, 8, true) + routeLine([[21, 54], [30, 55], CT.moscow], p, S, RED, 9) + routeLine([[22, 50], CT.kiev], p, S, RED, 9) + routeLine([[24, 57], CT.spb], p, S, RED, 9) + mapDot('moscow', S) + mapLab('Moscow', 'moscow', S, 1, 44); }});
beat(190, 193, 'char', {st: [[T(190), '1942'], [T(192), '1943'], [T(193), '1945']], sfx: [[W(192, 'surrendered'), 'clunk'], [W(193, 'flag'), 'pop']],
  draw: (c) => { const f = c.f, k = cur(c, 190, 193), a = ap(c, T(k), 0.4); let s = BG.dusk(f) + [100, 330, 1500, 1750].map((x, i) => rect(x, 560 - (i % 2) * 90, 150, 330 + (i % 2) * 90, '#8a7a5a')).join('');
    if (k <= 191) s += P('soldier', f, {x: 700, s: 2.4}) + P('soldier', f, {x: 1050, s: 2.4}) + tg('Stalingrad', 960, 210, a);
    if (k === 192) s += P('soldier', f, {x: 700, s: 2.4}) + P('soldier', f, {x: 1250, s: 2.4, flip: true, cfg: {tc: '#7a7a7a', pc: '#5a5a5a', al: 150}}) + at(1280, 600, bannerP('#f4f1e6', 3)) + tg('1943: a whole army surrenders', 960, 210, a, 36);
    if (k === 193) s += at(960, 560 - 40 * eo(clamp((c.t - T(193)) / 1)), bannerP('#b5352b', 6)) + P('soldier', f, {x: 700, s: 2.4}) + tg('Berlin, May 1945', 960, 210, a);
    return s; }});
beat(194, 196, 'data', {sfx: [[W(195, 'twentytwo'), 'thud']],
  draw: (c) => { const t0 = W(195, 'Estimates'), p = clamp((c.t - t0) / 0.73), sc = p < 1 ? 3 - 2 * p * p : 1, sh = p >= 1 && c.t - t0 < 1.0 ? 16 * Math.sin((c.t - t0) * 60) * (1 - (c.t - t0 - 0.73) / 0.3) : 0, a = ap(c, t0, 0.2), b = ap(c, T(196), 0.4);
    return `<g transform="translate(${f1(760 + sh)} 440) scale(${f2(sc)}) translate(-760 -440)" opacity="${f2(a)}">` + txt('27 million', 760, 470, {size: 190, w: 800, c: RED, st: '#f4e7c8', sw: 10}) + `</g>` + txt('Soviet lives, estimates 22 to 27 million', 760, 600, {size: 52, op: a}) + txt('Exact figures are disputed', 760, 700, {size: 50, c: '#6b5a3e', op: b}) + GUIDE(c, b); }});
beat(197, 200, 'char', {sfx: [[T(198), 'pop'], [T(199), 'pop'], [T(200), 'pop']],
  draw: (c) => { const f = c.f, a = ap(c, T(198), 0.4), b = ap(c, T(199), 0.4), d = ap(c, T(200), 0.4); return BG.night(f) + P('guard', f, {x: 400, s: 2.4}) + `<g opacity="${f2(a)}">${at(780, 700, `<circle r="70" fill="#444" stroke="#2b2b2b" stroke-width="4"/><path d="M-20 -60 L0 -100 L20 -60" fill="#d9473a" stroke="#2b2b2b" stroke-width="3"/>`)}</g>` + `<g opacity="${f2(b)}">${at(1150, 560 - 20 * b, `<circle r="44" fill="#c9ced6" stroke="#2b2b2b" stroke-width="4"/><path d="M-80 -80 L-30 -30 M80 -80 L30 -30 M-80 80 L-30 30 M80 80 L30 30" stroke="#2b2b2b" stroke-width="5"/>`)}</g>` + P('plain', f, {x: 1560, s: 2.3, op: d, cfg: {hat: 'helmet'}}) + txt('Cold War', 960, 160, {size: 90, c: '#fff', st: '#2b2b2b', sw: 10, op: ap(c, T(197))}); }});
beat(201, 205, 'map', {cam: {lon: 65, lat: 52, z: 2.0}, cam2: {lon: 60, lat: 52, z: 2.0}, st: [[T(201), '1985'], [T(204), '1991']], sfx: [[W(204, 'flag'), 'whoosh'], [W(205, 'Fifteen'), 'pop']],
  draw: (c) => { const S = c.s, sp = ap(c, W(205, 'Fifteen'), 0.8); const base = polyIn(POLY.ussr, '#b5352b', 0.6 * (1 - sp)); const parts = polyIn(POLY.russia, '#b5352b', 0.6 * sp) + polyIn(POLY.ukr, GOLD, 0.6 * sp) + polyIn(POLY.kaz, GREEN, 0.6 * sp) + polyIn(POLY.stan, PURP, 0.6 * sp) + polyIn(POLY.caucasus, NAVY, 0.6 * sp) + polyIn(POLY.balt, '#2a9d8f', 0.6 * sp);
    return wrap(base + parts) + labelAt('15 countries', 75, 58, S, {op: sp, size: 60}); }});
beat(206, 209, 'map', {cam: {lon: 70, lat: 58, z: 2.2}, cam2: {lon: 55, lat: 55, z: 2.6}, st: [[T(206), '1990s'], [T(207), '2000'], [T(208), '2014'], [T(209), '2022']], sfx: [[W(208, 'Crimea'), 'soft']],
  draw: (c) => { const S = c.s, a = ap(c, T(206), 0.8); return wrap(polyIn(POLY.russia, NAVY, 0.55 * a)) + labelAt('Russia', 90, 60, S, {op: a, size: 60}) + mapDot('crimea', S, ap(c, W(208, 'Crimea'))) + labelAt('Crimea', 34, 45, S, {dy: 50, op: ap(c, W(208, 'Crimea')), size: 36}) + mapDot('kiev', S, ap(c, T(209))) + labelAt('Ukraine', 31, 50, S, {dy: -34, op: ap(c, T(209)), size: 36}); }});

// ---------- ENDING ----------
beat(210, 215, 'data', {sfx: [[T(211), 'pop'], [T(212), 'pop'], [T(213), 'pop'], [T(214), 'pop']],
  draw: (c) => { const f = c.f; let s = ''; const ic = [shipP('#b5352b', 2.2), crossP(1.8), crownP(2.4)];
    ic.forEach((g, i) => { const a = ap(c, T(211 + i), 0.4), x = 320 + i * 330; s += `<g opacity="${f2(a)}">${at(x, 460, g)}${at(x, 460, noP(110, 16))}</g>`; });
    const b = ap(c, T(214), 0.5); s += txt('A strong hand + lots of land', 760, 760, {size: 66, w: 800, c: '#4a3a22', op: b});
    return s + GUIDE(c, b); }});
beat(216, 219, 'data', {sfx: [[W(216, 'Expand'), 'pop'], [W(217, 'Squeeze'), 'pop'], [W(218, 'Crack'), 'thud_small'], [W(219, 'Rebuild'), 'pop']],
  draw: (c) => loopDia(c, [W(216, 'Expand'), W(217, 'Squeeze'), W(218, 'Crack'), W(219, 'Rebuild')], 800, 520, ['Expand', 'Squeeze', 'Crack', 'Rebuild'], [swordP(0.9), shieldP(NAVY, 1.1), noP(40, 10), crownP(1.4)]) + GUIDE(c, ap(c, W(219, 'Rebuild'))) });
beat(220, 223, 'char', {st: [[T(223), '1240']], sfx: [[T(221), 'thud_small'], [T(222), 'whoosh'], [W(223, 'outpost'), 'soft']],
  draw: (c) => { const f = c.f, k = cur(c, 220, 223), a = ap(c, T(k), 0.4); let s = BG.dusk(f);
    if (k === 220) s += rect(300, 780, 1320, 120, '#6fb3d8', 1, '#4b8aa8') + [0, 1, 2, 3, 4].map((i) => rect(560 + i * 170, 560 - (i % 2) * 70, 130, 220 + (i % 2) * 70, ['#f1dcae', '#e8b86c', '#d9a02a', '#f1dcae', '#e8b86c'][i])).join('') + tg('A swamp city', 960, 250, a);
    if (k === 221) s += at(960, 920, fireP(3.2, c.t)) + tg('A burned Moscow', 960, 250, a);
    if (k === 222) s += at(960, 380 + 220 * eo(clamp((c.t - T(222)) / 1.4)), bannerP('#b5352b', 5)) + tg('The flag comes down', 960, 250, a);
    if (k === 223) s += rect(760, 700, 400, 220, '#8a5a32') + `<path d="M720 700 L960 540 L1200 700 Z" fill="#6b4a2f" stroke="#2b2b2b" stroke-width="4"/>` + tg('A muddy outpost', 960, 250, a);
    return s; }});
beat(224, 226, 'map', {cam: {lon: 95, lat: 60, z: 1.8}, cam2: {lon: 90, lat: 60, z: 1.8}, sfx: [[W(224, 'largest'), 'soft']],
  draw: (c) => { const S = c.s, a = ap(c, T(224), 0.8); return wrap(polyIn(POLY.russia, NAVY, 0.55 * a)) + labelAt('Largest country on Earth', 95, 62, S, {op: a, size: 60}) + labelAt('11 time zones', 95, 54, S, {op: ap(c, W(224, 'eleven')), size: 54}); }});
beat(227, 229, 'char', {sfx: [[W(229, 'Click'), 'pop']],
  draw: (c) => { const f = c.f, a = ap(c, W(229, 'Click'), 0.4); return BG.field(f) + P('tribal', f, {x: 640 - sl(c, 500), s: 2.6, cfg: {prop: 'sword'}}) + at(1250, 930, horseP(2.2)) + txt('Click here', 960, 250, {size: 130, w: 800, c: RED, st: '#f4e7c8', sw: 10, op: a}); }});
BEATS.sort((a, b) => a.a - b.a);

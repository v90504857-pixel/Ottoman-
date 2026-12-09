// ============================== 5. BEATS (example: shows the API; replace with scenes for your script) ==============================
// beat(firstSentence, lastSentence, type, {...}) - a scene lasts from the start of firstSentence to the start of the sentence after lastSentence.
// type: 'char' (own background), 'data' (blank cream, guide on the side), 'map' (camera over the map image).
// W(sentence, 'word') = exact start time (seconds) of a spoken word; T(sentence) = start of a sentence; c.fd(t0, len) = 0..1 fade progress.
beat(0, 0, 'char', {st: [[T(0), '1900']], sfx: [[W(0, 'two'), 'pop']], draw: (c) => { const f = c.f, t = c.t; const a = eo(clamp((t - W(0, 'two')) / 0.4));
  let s = BG.hall(f) + P('leader', f, {x: 700, s: 2.5}) + P('elder', f, {x: 1250, s: 2.3});
  s += bubble('Hello!', 700, 250, {op: a, dir: 1});            // speech bubble (fade)
  return s; }});
beat(1, 2, 'data', {sfx: [[W(1, 'six'), 'pop']], draw: (c) => { const t = c.t; const a = eo(clamp((t - W(1, 'six')) / 0.5));
  return txt('12.5 million', 760, 420 + 14 * (1 - a), {size: 150, c: '#d9473a', op: a, st: '#f4e7c8'}) + txt('a number slides and fades in', 760, 500, {size: 52, c: '#6b5a3e', op: a}) + GUIDE(c, a); }});   // guide lip-syncs on the right
beat(3, 5, 'map', {cam: {lon: 20, lat: 30, z: 1.2}, cam2: {lon: 60, lat: 35, z: 2.0}, st: [[T(3), '1950']], sfx: [[W(3, 'fourteen'), 'soft']], draw: (c) => { const S = c.s, t = c.t; const a = eo(clamp((t - W(3, 'fourteen')) / 0.5));
  return dotAt(31.2, 30.0, S, '#fff', 16) + labelAt('a place', 31.2, 30.0, S, {size: 54, dy: -40, op: a}); }});   // map overlays are drawn in map coordinates (lon/lat) with dotAt / labelAt / routeLine / polyIn
BEATS.sort((a, b) => a.a - b.a);

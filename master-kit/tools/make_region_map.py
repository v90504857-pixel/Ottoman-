#!/usr/bin/env python3
"""Make a styled, crisp regional map image from hand-written coastlines (lon/lat), plus a land clip path for overlays.
   python3 make_region_map.py region.json outdir
region.json = {
  "view": {"lon0": -14, "lon1": 58, "latTop": 59.2, "refLat": 43, "W": 3840, "H": 2160},
  "water":   [ [[lon,lat],...], ... ],          // seas/oceans as polygons that may extend beyond the view; land = everything else
  "islands": { "name": [[lon,lat],...] },       // land polygons drawn on top of water
  "style": {"ocean": "#2a669a", "greenNorth": "#6c9757", "greenSouth": "#9aa55e", "dry": "#d4b87e", "dryBelowLat": null}
}
Outputs: map.png (the base image) and land_path.txt (SVG even-odd path in map pixels, paste into the geography part as LAND_D).
The Remotion geography part for this map must use the same projection: x = (lon-lon0)*kx, y = (latTop-lat)*ky, kx=W/(lon1-lon0), ky=kx/cos(refLat)."""
import cv2, numpy as np, json, math, sys, os
cfg = json.load(open(sys.argv[1])); outd = sys.argv[2]; os.makedirs(outd, exist_ok=True)
V = cfg['view']; W, H = V['W'], V['H']; kx = W / (V['lon1'] - V['lon0']); ky = kx / math.cos(math.radians(V['refLat']))
St = {'ocean': '#2a669a', 'greenNorth': '#6c9757', 'greenSouth': '#9aa55e', 'dry': '#d4b87e', 'dryBelowLat': None}; St.update(cfg.get('style', {}))
hx = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
rng = np.random.default_rng(21)
px = lambda lon, lat: ((lon - V['lon0']) * kx, (V['latTop'] - lat) * ky)
def chaikin(P, it=2):
    P = np.array(P, float)
    for _ in range(it):
        Q = []
        for i in range(len(P)):
            a, b = P[i], P[(i + 1) % len(P)]; Q.append(.75 * a + .25 * b); Q.append(.25 * a + .75 * b)
        P = np.array(Q)
    return P
def poly(m, pts, val):
    P = chaikin([px(*p) for p in pts], 2).astype(np.float32); cv2.fillPoly(m, [np.round(P * 16).astype(np.int32)], val, lineType=cv2.LINE_AA, shift=4)
def noise(sig):
    f = max(1, int(sig / 6)); z = rng.standard_normal((H // f + 2, W // f + 2)).astype(np.float32)
    z = cv2.GaussianBlur(z, (0, 0), sig / f); z = cv2.resize(z, (W, H), interpolation=cv2.INTER_CUBIC); return z / (np.abs(z).max() + 1e-6)
land = np.full((H, W), 255, np.uint8)
for w in cfg['water']: poly(land, w, 0)
for v in cfg.get('islands', {}).values(): poly(land, v, 255)
a = cv2.GaussianBlur(land.astype(np.float32) / 255, (0, 0), 2.2); near = np.clip(1 - np.abs(a - 0.5) / 0.35, 0, 1)
a = a + near * (0.55 * noise(14) + 0.35 * noise(5) + 0.2 * noise(2)) * 0.9      # natural, fractal-looking coasts
lm = (a > 0.5).astype(np.uint8)
for inv in (0, 1):
    m_ = lm if inv == 0 else 1 - lm; n, lab, st, _ = cv2.connectedComponentsWithStats(m_); keep = st[:, cv2.CC_STAT_AREA] >= 120; keep[0] = False; r_ = keep[lab].astype(np.uint8); lm = r_ if inv == 0 else 1 - r_
alpha = np.clip((cv2.GaussianBlur(lm.astype(np.float32), (0, 0), 0.9) - 0.5) * 5 + 0.5, 0, 1)
d_in = cv2.distanceTransform(lm, cv2.DIST_L2, 5); d_out = cv2.distanceTransform(1 - lm, cv2.DIST_L2, 5)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); lat = V['latTop'] - yy / ky
G = np.clip((lat - 40.5) / 9, 0, 1)[..., None]
col = hx(St['greenSouth']) * (1 - G) + hx(St['greenNorth']) * G
if St['dryBelowLat'] is not None:
    D = np.clip((St['dryBelowLat'] - lat) / 1.3 + 0.5, 0, 1)[..., None]; col = col * (1 - D) + hx(St['dry']) * D
relief = 0.40 * noise(60) + 0.30 * noise(22) + 0.20 * noise(9) + 0.10 * noise(3.5)
hf = cv2.GaussianBlur((np.clip(d_in / 150, 0, 1) * 0.25 + relief * 0.55).astype(np.float32), (0, 0), 1.6)
gx = cv2.Sobel(hf, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(hf, cv2.CV_32F, 0, 1, ksize=3); lit = -(gx + gy)
lit = np.clip(lit / (np.percentile(np.abs(lit[lm > 0]), 99) + 1e-6), -1, 1) if lm.any() else lit
landc = np.clip(col * (1 + 0.34 * lit[..., None]), 0, 255)
ab = cv2.GaussianBlur(alpha, (0, 0), 1.6); rx = cv2.Sobel(ab, cv2.CV_32F, 1, 0, ksize=3); ry = cv2.Sobel(ab, cv2.CV_32F, 0, 1, ksize=3)
rim = np.clip((rx + ry) / (np.percentile(np.abs(rx + ry), 99.5) + 1e-6), -1, 1); landc = np.clip(landc * (1 + 0.2 * rim[..., None] * np.exp(-d_in / 10)[..., None]), 0, 255)
edge = np.clip(np.hypot(rx, ry) / (np.percentile(np.hypot(rx, ry), 99.5) + 1e-6), 0, 1); landc = landc * (1 - 0.28 * edge[..., None])
ocean = np.empty((H, W, 3), np.float32); ocean[:] = hx(St['ocean'])
r2 = ((xx - W * 0.5) / (W * 0.7)) ** 2 + ((yy - H * 0.5) / (H * 0.7)) ** 2
ocean *= (1 - 0.22 * np.clip(r2, 0, 1.4))[..., None]; ocean *= (1 + 0.035 * noise(40))[..., None]
t = np.clip(1 - d_out / 26, 0, 1) ** 2.2 * 0.55; ocean = ocean * (1 - t[..., None]) + (hx(St['ocean']) * 1.25 + 10) * t[..., None]
sh = cv2.GaussianBlur(cv2.warpAffine(alpha, np.float32([[1, 0, 9], [0, 1, 11]]), (W, H)), (0, 0), 12); ocean *= (1 - 0.4 * sh * (1 - alpha))[..., None]
out = ocean * (1 - alpha[..., None]) + landc * alpha[..., None]
cv2.imwrite(os.path.join(outd, 'map.png'), np.clip(out, 0, 255).astype(np.uint8)[..., ::-1])
cs, _ = cv2.findContours(lm, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
def sp(pts):
    pts = pts.reshape(-1, 2).astype(float)
    if len(pts) < 3: return ''
    mid = lambda p, q: ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); m0 = mid(pts[0], pts[1]); d = f"M{m0[0]:.0f} {m0[1]:.0f}"
    for i in range(1, len(pts) + 1): c = pts[i % len(pts)]; m = mid(c, pts[(i + 1) % len(pts)]); d += f"Q{c[0]:.0f} {c[1]:.0f} {m[0]:.0f} {m[1]:.0f}"
    return d + 'Z'
open(os.path.join(outd, 'land_path.txt'), 'w').write(''.join(sp(cv2.approxPolyDP(c, 2.2, True)) for c in cs if len(c) >= 12)); print('wrote map.png and land_path.txt')

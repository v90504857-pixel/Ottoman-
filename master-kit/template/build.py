#!/usr/bin/env python3
"""Build the single Remotion code file for a project.
   python3 template/build.py <project_dir> [--out <file>]
Project folder = project.json {title, map:"world"} + timing.json (from tools/align_vo.py) + beats.ts (the scenes)."""
import json, sys, os
here = os.path.dirname(os.path.abspath(__file__))
proj = sys.argv[1]; out = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else os.path.join(proj, 'video.tsx')
cfg = json.load(open(os.path.join(proj, 'project.json'))); tm = json.load(open(os.path.join(proj, 'timing.json')))
P = lambda n: open(os.path.join(here, 'parts', n)).read()
head = (P('00_header.tmpl.ts').replace('__TITLE__', cfg.get('title', 'Video')).replace('__DURATION__', str(tm['duration']))
        .replace('__SENT__', json.dumps(tm['sent'])).replace('__WORDS__', json.dumps(tm['words'], separators=(',', ':'))))
geo = P('20_geo_%s.ts' % cfg.get('map', 'world'))
beats = open(os.path.join(proj, 'beats.ts')).read()
src = '\n'.join([head, P('10_lib.ts'), P('15_mapkit.ts'), geo, P('30_engine.ts'), beats, P('90_tail.ts')])
open(out, 'w').write(src); print('built', out, len(src), 'chars')

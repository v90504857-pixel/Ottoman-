import * as fs from 'node:fs';
import {frameParts} from './src/rt.tsx';
const mouth=JSON.parse(fs.readFileSync('mouth.json','utf8'));
const a=+process.argv[2], b=+process.argv[3]; const out:any[]=[];
for(let f=a;f<b;f++){ out.push({f,...frameParts(f,mouth[f]||0)}); }
fs.writeFileSync('frames.json',JSON.stringify(out));

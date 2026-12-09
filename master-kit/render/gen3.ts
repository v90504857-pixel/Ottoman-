import * as fs from 'node:fs';
import {frameParts, BEATS, T, DURATION} from './src/rt.tsx';
const mouth=JSON.parse(fs.readFileSync('mouth.json','utf8'));
const pct=+(process.argv[2]||0.78); const only=process.argv[3]?process.argv[3].split(',').map(Number):null;
const out:any[]=[]; const errs:any[]=[];
BEATS.forEach((b:any,i:number)=>{ if(only&&!only.includes(i+1)) return; const t0=T(b.a), t1=i+1<BEATS.length?T(BEATS[i+1].a):DURATION; const f=Math.floor((t0+(t1-t0)*pct)*30);
 try{ out.push({f,n:i+1,...frameParts(f,mouth[f]||0)}); }catch(e:any){ errs.push([i+1,String(e.message).slice(0,120)]); }});
fs.writeFileSync('frames.json',JSON.stringify(out)); console.log('frames',out.length,'errors',JSON.stringify(errs));

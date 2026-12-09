import * as fs from 'node:fs';
import {sfxEvents} from './src/rt.tsx';
fs.writeFileSync('events.json',JSON.stringify(sfxEvents()));

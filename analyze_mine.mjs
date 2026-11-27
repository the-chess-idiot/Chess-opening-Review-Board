import fs from 'node:fs';
import { Chess } from './node_modules/chess.js/dist/esm/chess.js';
import { pool } from './sf.mjs';
const rows = JSON.parse(fs.readFileSync('data/rows.json'));
const PLIES = 20; const SINCE = JSON.parse(fs.readFileSync('data/stats.json')).since;
const rep = r => { const m = r.mv; if (r.me==='w' && m[0]==='c4') return 'english'; if (r.me==='b' && m[0]==='e4' && m[1]==='d5') return 'scandi'; if (m[0]==='d4' && m[1]==='d5') return 'd4d5'; return null; };
const R = rows.filter(r => r.tc==='rapid' && r.m>=SINCE).map(r => ({...r, op: rep(r)})).filter(r=>r.op);
const key = f => f.split(' ').slice(0,4).join(' ');
const games = []; const uniq = new Map();
for (const r of R) { const c = new Chess(); const ps=[{fen:c.fen()}];
  for (const s of r.mv.slice(0,PLIES)) { let m; try { m=c.move(s);} catch(e){ break; } ps[ps.length-1].san=m.san; ps[ps.length-1].uci=m.from+m.to+(m.promotion||''); ps.push({fen:c.fen()}); }
  ps.forEach(p=>uniq.set(key(p.fen),p.fen)); games.push({...r, ps}); }
console.log("games", games.length, 'unique positions', uniq.size);
const P = await pool(2); const cache = {}; let n=0; const t0=Date.now();
await Promise.all([...uniq].map(async ([k,f]) => { cache[k] = await P.eval(f, 12, 1); if(++n%500===0) console.log(n, ((Date.now()-t0)/1000|0)+'s'); }));
P.close();
fs.writeFileSync('data/mine_eval.json', JSON.stringify({ games: games.map(g=>({m:g.m,me:g.me,s:g.s,r:g.r,end:g.end,op:g.op,eco:g.eco,ps:g.ps})), cache }));
console.log('done', (Date.now()-t0)/1000);

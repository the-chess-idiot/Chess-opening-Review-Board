// Step: how often each repertoire line actually comes up in IXXXIXI's games (no engine needed).
// Reads data/rows.json (from fetch.py), site/openings.js and site/mydata.js; writes MY.freq, MY.tree and MY.freqInfo back into site/mydata.js.
//   MY.freq[lineId] = { n, W, D, L, wk, mo, last, sh }  n = games that reached the line, wk/mo = in the last 7/30 days,
//                                                       last = unix time of the latest one, sh = share of that opening's games (0-1)
//   MY.tree[op]["w|c4 e5"] = { Nc3: 41, ... }          next moves your opponents (and you) really played at each repertoire position
import fs from 'node:fs';
import { Chess } from './node_modules/chess.js/dist/esm/chess.js';
import { OPENINGS, compileLine } from './site/openings.js';
import { MY, EXTRA } from './site/mydata.js';

const rows = JSON.parse(fs.readFileSync('data/rows.json'));
const SINCE = JSON.parse(fs.readFileSync('data/stats.json')).since;
const PLIES = 24;
const rep = r => { const m = r.mv; if (r.me === 'w' && m[0] === 'c4') return 'english'; if (r.me === 'b' && m[0] === 'e4' && m[1] === 'd5') return 'scandi'; if (m[0] === 'd4' && m[1] === 'd5') return 'd4d5'; return null; };
// normalise SAN the same way chess.js prints it
const games = rows.filter(r => r.tc === 'rapid' && r.m >= SINCE).map(r => ({ ...r, op: rep(r) })).filter(r => r.op).map(r => {
  const c = new Chess(); const san = [];
  for (const s of r.mv.slice(0, PLIES)) { try { san.push(c.move(s).san); } catch (e) { break; } }
  return { op: r.op, me: r.me, s: r.s, end: r.end, san };
});
const now = Math.max(...games.map(g => g.end), Math.floor(Date.now() / 1000));
const lines = [];
for (const o of OPENINGS) for (const l of o.lines.concat(EXTRA[o.id] || [])) {
  const c = compileLine(Chess, l.pgn); if (!c.ok) continue;
  if (lines.some(x => x.id === l.id)) continue;
  lines.push({ id: l.id, op: o.id, as: l.as === 'b' ? 'b' : 'w', puzzleAt: l.kind === 'puzzle' ? l.puzzleAt : null, san: c.moves.map(m => m.san) });
}
const common = (a, b) => { let k = 0; while (k < a.length && k < b.length && a[k] === b[k]) k++; return k; };
const freq = {}; const tree = {};
for (const l of lines) {
  // the ply where this line becomes different from every other line of the same opening and side
  let d = 1; for (const x of lines) if (x !== l && x.op === l.op && x.as === l.as && x.puzzleAt == null) d = Math.max(d, common(l.san, x.san) + 1);
  d = Math.min(d, l.san.length);
  // if that move is yours, the line is "met" as soon as you reach the position where you choose it
  let need = (d - 1) % 2 === (l.as === 'w' ? 0 : 1) ? d - 1 : d;
  if (l.puzzleAt != null) need = l.puzzleAt;
  need = Math.max(2, need);
  const pre = l.san.slice(0, need);
  const gs = games.filter(g => g.op === l.op && g.me === l.as && pre.every((s, i) => g.san[i] === s));
  const tot = games.filter(g => g.op === l.op && g.me === l.as).length;
  const f = { n: gs.length, W: 0, D: 0, L: 0, wk: 0, mo: 0, last: 0, sh: tot ? +(gs.length / tot).toFixed(4) : 0 };
  for (const g of gs) { f[g.s]++; if (now - g.end <= 7 * 86400) f.wk++; if (now - g.end <= 30 * 86400) f.mo++; f.last = Math.max(f.last, g.end); }
  freq[l.id] = f;
}
// real move choices at every position along the repertoire lines
for (const l of lines) {
  if (l.puzzleAt != null) continue;
  const T = tree[l.op] || (tree[l.op] = {});
  for (let k = 0; k < l.san.length; k++) {
    const key = l.as + '|' + l.san.slice(0, k).join(' ');
    if (T[key]) continue;
    const cnt = {}; for (const g of games) if (g.op === l.op && g.me === l.as && g.san.length > k && l.san.slice(0, k).every((s, i) => g.san[i] === s)) cnt[g.san[k]] = (cnt[g.san[k]] || 0) + 1;
    if (Object.keys(cnt).length) T[key] = cnt;
  }
}
MY.freq = freq; MY.tree = tree;
// the games themselves (moves only, no names), so the site can count this account and the player's other account together
MY.games = rows.filter(r => r.tc === 'rapid' && r.m >= SINCE).map(r => { const c = new Chess(), san = []; for (const s of r.mv.slice(0, PLIES)) { try { san.push(c.move(s).san); } catch (e) { break; } } return `${r.me}|${r.s}|${r.end}|${san.join(' ')}`; });
MY.freqInfo = { asOf: new Date(now * 1000).toISOString().slice(0, 10), games: Object.fromEntries(['english', 'scandi', 'd4d5'].map(op => [op, { w: games.filter(g => g.op === op && g.me === 'w').length, b: games.filter(g => g.op === op && g.me === 'b').length }])) };
const src = fs.readFileSync('site/mydata.js', 'utf8'); const head = src.split('\n')[0].startsWith('//') ? src.split('\n')[0] + '\n' : '';
fs.writeFileSync('site/mydata.js', `${head}export const MY = ${JSON.stringify(MY)};\nexport const EXTRA = ${JSON.stringify(EXTRA)};\n`);
const top = Object.entries(freq).sort((a, b) => b[1].n - a[1].n).slice(0, 8).map(([id, f]) => `${id}:${f.n}`).join(' ');
console.log('FREQ:', lines.length, 'lines,', games.length, 'games; most met:', top);

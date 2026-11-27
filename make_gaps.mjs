// Step: give every common opponent reply its own "From your games" line.
// Walks each of your games along the existing lines (book lines, last week's lines from your games, and this week's starts);
// where an opponent move leaves every line and that move was played in at least MIN of your games, a new start is added.
// gen_lines.mjs then builds the line: your opponents' most common moves, your usual moves (replaced if Stockfish rejects them),
// and Stockfish fills in once your games run out. Run after make_starts.py, before gen_lines.mjs.
import fs from 'node:fs';
import { Chess } from './node_modules/chess.js/dist/esm/chess.js';
import { OPENINGS, compileLine } from './site/openings.js';
const MIN = 5, MAXPLY = 16;
const starts = JSON.parse(fs.readFileSync('data/starts.json'));
const games = JSON.parse(fs.readFileSync('data/mine_eval.json')).games.map(g => ({ op: g.op, me: g.me, san: g.ps.filter(p => p.san).map(p => p.san) }));
let prev = {}; try { prev = (await import('./data/mydata.prev.js')).EXTRA || {}; } catch (e) { console.log('no previous lines', e.message); }
const lines = [];
for (const o of OPENINGS) for (const l of o.lines.concat(prev[o.id] || [])) { if (l.kind === 'puzzle') continue; const c = compileLine(Chess, l.pgn); if (c.ok) lines.push({ op: o.id, as: l.as, san: c.moves.map(m => m.san) }); }
const meOf = (op, path) => { if (op === 'scandi') return 'b'; if (op === 'english') return 'w'; const gs = games.filter(g => g.op === op && path.every((s, i) => g.san[i] === s)); return gs.filter(g => g.me === 'b').length >= gs.length / 2 ? 'b' : 'w'; };
for (const st of starts) lines.push({ op: st.op, as: meOf(st.op, st.path), san: st.path, start: true });
const gaps = new Map();
for (const g of games) {
  for (let k = 0; k < Math.min(g.san.length, MAXPLY); k++) {
    const pre = g.san.slice(0, k);
    const on = lines.filter(l => l.op === g.op && l.as === g.me && pre.every((s, i) => l.san[i] === s) && (l.san.length > k || l.start));
    if (!on.length) break;
    if (on.some(l => l.san.length > k && l.san[k] === g.san[k])) continue;
    if (on.every(l => l.start && l.san.length <= k)) break; // past the end of a start: gen_lines follows the games from here
    const opp = (k % 2 === 0) !== (g.me === 'w');
    if (opp) { const key = g.op + '|' + g.san.slice(0, k + 1).join(' '); gaps.set(key, (gaps.get(key) || 0) + 1); }
    break;
  }
}
const txt = p => { let s = ''; p.forEach((m, i) => { if (i % 2 === 0) s += `${i / 2 + 1}.`; s += m + ' '; }); return s.trim(); };
const have = new Set(starts.map(s => s.op + '|' + s.path.join(' ')));
let added = 0;
for (const [k, n] of [...gaps].sort((a, b) => b[1] - a[1])) {
  if (n < MIN || have.has(k)) continue;
  const [op, p] = k.split('|'); const path = p.split(' ');
  starts.push({ op, name: txt(path), group: 'From your games', path, why: `A reply your opponents play often (${n} of your games) that no other line covered.` });
  have.add(k); added++;
}
fs.writeFileSync('data/starts.json', JSON.stringify(starts));
console.log('GAPS: added', added, 'branch starts (opponent replies seen in at least', MIN, 'games with no line); starts now', starts.length);

// Final step: build site/mydata.js (stats, findings, your-game lines, repeat-mistake puzzles). Keeps the master-game lines already there.
import fs from 'node:fs';
import { Chess } from './node_modules/chess.js/dist/esm/chess.js';
import { pool } from './sf.mjs';
import { MY as OLD, EXTRA as OLDX } from './site/mydata.js';
const rd = f => JSON.parse(fs.readFileSync('data/' + f));
const R = rd('mine_report.json'), ST = rd('stats.json'), ML = rd('mine_lines.json'), games = rd('mine_eval.json').games, api = rd('stats_api.json');
const P = await pool(2);
const wp = cp => { cp = Math.max(-1000, Math.min(1000, cp)); return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1); };
const moveText = (s, n) => { let t = ''; s.slice(0, n).forEach((m, i) => { if (i % 2 === 0) t += `${i / 2 + 1}.`; t += m + ' '; }); return t.trim(); };
const short = (path, mv) => { const i = path.length, n = Math.floor(i / 2) + 1; return i % 2 ? `${moveText(path, i)} ${mv}` : `${moveText(path, i)} ${n}.${mv}`.trim(); };
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);
const EXTRA = { english: [], scandi: [], d4d5: [] };
const usedIds = new Set();
for (const l of ML) {
  let id = 'my-' + l.op + '-' + slug(l.name); for (let k = 2; usedIds.has(id); k++) id = 'my-' + l.op + '-' + slug(l.name) + '-' + k; usedIds.add(id); l.id = id;
  const fx = l.fixes.length ? ` Corrected: your usual ${l.fixes.map(f => f.played).join(', ')} is replaced by ${l.fixes.map(f => f.best).join(', ')}.` : ' Your usual moves here hold up.';
  const ec = Math.abs(l.end) >= 150 ? ` Engine check: the final position is about ${l.end > 0 ? '+' : '−'}${(Math.abs(l.end) / 100).toFixed(1)} for ${l.end > 0 ? 'White' : 'Black'}.` : '';
  EXTRA[l.op].push({ id, group: 'From your games', name: l.name + (l.pathFixed ? ' (corrected)' : ''), as: l.as, src: [], mine: true, fixed: !!l.fixes.length, summary: `${l.n} of your games, +${l.rec.W} =${l.rec.D} −${l.rec.L}.${fx}${ec} Checked with full Stockfish 19.`, pgn: l.pgn });
}
for (const [op, ls] of Object.entries(OLDX)) for (const l of ls) if (l.master) EXTRA[op].push(l);
const MY = { user: 'IXXXIXI', asOf: new Date().toISOString().slice(0, 10), since: ST.since, scanned: games.length, ratings: {}, hist: ST.hist, fam: [], ops: {}, findings: [], trend: '', changes: [] };
for (const k of ['rapid', 'blitz', 'bullet']) { const x = api['chess_' + k]; if (x) MY.ratings[k] = { cur: x.last.rating, best: x.best ? x.best.rating : x.last.rating, W: x.record.win, D: x.record.draw, L: x.record.loss }; }
MY.fam = Object.entries(ST.fam).map(([name, v]) => ({ name, W: v.W || 0, D: v.D || 0, L: v.L || 0 })).sort((a, b) => (b.W + b.D + b.L) - (a.W + a.D + a.L));
const recOf = (op, path) => { const r = { W: 0, D: 0, L: 0 }; games.filter(g => g.op === op && path.every((s, i) => g.ps[i] && g.ps[i].san === s)).forEach(g => r[g.s]++); return r; };
const lineFor = (op, path) => { const c = ML.filter(l => l.op === op && l.path.length <= path.length + 1 && l.path.slice(0, path.length).every((s, i) => s === path[i])); return c.length ? c.sort((a, b) => a.path.length - b.path.length)[0].id : null; };
for (const [op, o] of Object.entries(R.ops)) {
  const s = { n: o.n, W: o.W, D: o.D, L: o.L, acc: o.acc, book: Math.max(1, Math.round((o.avg_book || 0) + 1)), devOpp: [], devMe: [], mistakes: [] };
  for (const [path, mv, n] of o.dev_opp.slice(0, 6)) { const f = path.concat([mv]); s.devOpp.push({ t: short(path, mv), n, ...recOf(op, f), line: lineFor(op, f) }); }
  for (const [path, mv, n] of o.dev_me.slice(0, 5)) { const f = path.concat([mv]); s.devMe.push({ t: short(path, mv), n, line: lineFor(op, f) }); }
  for (const m of o.mistakes.filter(m => m.n >= 2).slice(0, 8)) {
    if (s.mistakes.length >= 6) break;
    const r = await P.eval(m.fen, 20, 2); const c = new Chess(m.fen); const sg = c.turn() === 'w' ? 1 : -1;
    const best = r.lines[0]; const pm = c.move(m.san); const uci = pm.from + pm.to + (pm.promotion || ''); c.undo();
    if (!best || best.uci === uci) continue;
    let after = (r.lines.find(x => x.uci === uci) || {}).cp; if (after == null) { const c2 = new Chess(m.fen); c2.move(m.san); const r2 = await P.eval(c2.fen(), 18, 1); after = r2.lines[0] ? r2.lines[0].cp : best.cp; }
    const loss = wp(sg * best.cp) - wp(sg * after); if (loss < 8) continue;
    const gap2 = r.lines[1] ? wp(sg * best.cp) - wp(sg * r.lines[1].cp) : 99;
    const turn = c.turn(); const bsan = c.move({ from: best.uci.slice(0, 2), to: best.uci.slice(2, 4), promotion: best.uci[4] || 'q' }).san;
    const pv = []; for (const u of best.pv.slice(1, 4)) { try { pv.push(c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }).san); } catch (e) { break; } }
    const id = `pz-${op}-${m.path.length}-${slug(m.path.slice(-2).join('-') + '-' + m.san)}`;
    const seq = m.path.concat([bsan], pv); let pg = ''; seq.forEach((x, i) => { if (i % 2 === 0) pg += `${i / 2 + 1}. `; pg += x + (i === m.path.length - 1 ? ` {You played ${m.san} here in ${m.n} games. It gives away about ${Math.round(loss)}% of your winning chances. Find the better move.}` : i === m.path.length ? ' {The proper move.}' : '') + ' '; });
    EXTRA[op].push({ id, group: 'From your games', kind: 'puzzle', puzzleAt: m.path.length, name: `Your repeat mistake: ${short(m.path, m.san)}`, as: turn, src: [], mine: true, hint: `You usually play ${m.san} here. Look for a more forcing or more central move.${gap2 < 5 ? " (One other move is nearly as good, but this drill wants the engine's first choice.)" : ''}`, summary: `${m.n} of your games. Find the move you should play instead of ${m.san}.`, pgn: pg.trim() });
    s.mistakes.push({ t: `${short(m.path, m.san)}? → ${bsan}`, n: m.n, loss: Math.round(loss), line: id });
  }
  MY.ops[op] = s;
}
P.close();
// what changed since the last update
const oldM = new Set(Object.values(OLD.ops || {}).flatMap(o => o.mistakes.map(m => m.t))), newM = new Set(Object.values(MY.ops).flatMap(o => o.mistakes.map(m => m.t)));
const added = [...newM].filter(t => !oldM.has(t)), gone = [...oldM].filter(t => !newM.has(t));
const dr = MY.ratings.rapid && OLD.ratings && OLD.ratings.rapid ? MY.ratings.rapid.cur - OLD.ratings.rapid.cur : 0;
MY.changes = [`Rapid rating ${dr >= 0 ? '+' : ''}${dr} since ${OLD.asOf} (now ${MY.ratings.rapid ? MY.ratings.rapid.cur : '?'}).`];
if (added.length) MY.changes.push(`New repeat mistake${added.length > 1 ? 's' : ''} to drill: ${added.join('; ')}.`);
if (gone.length) MY.changes.push(`No longer repeating: ${gone.join('; ')}. Nice.`);
if (!added.length && !gone.length) MY.changes.push('No new repeat mistakes this week.');
MY.history = (OLD.history || []).concat([{ d: MY.asOf, r: MY.ratings.rapid ? MY.ratings.rapid.cur : null, mistakes: newM.size }]).slice(-26);
// findings, all computed
const F = MY.fam.map(f => ({ ...f, n: f.W + f.D + f.L, sc: Math.round((f.W + f.D / 2) / Math.max(1, f.W + f.D + f.L) * 100) }));
const by = n => F.find(f => f.name === n);
const h = ST.hist.filter(x => x[2] >= 3), first = h.find(x => x[0] >= ST.since) || h[0], last = h[h.length - 1];
MY.trend = `From ${first[1]} in ${first[0].replace('/', '-')} to ${last[1]} in ${last[0].replace('/', '-')}: ${last[1] - first[1] >= 0 ? '+' : ''}${last[1] - first[1]} over the period shown.`;
const big = F.filter(f => f.n >= 30).sort((a, b) => b.sc - a.sc);
if (big.length >= 2) MY.findings.push(`<b>Your best-scoring opening is ${big[0].name}</b> at ${big[0].sc}% (${big[0].n} games); your weakest regular choice is ${big[big.length - 1].name} at ${big[big.length - 1].sc}% (${big[big.length - 1].n} games).`);
const d5 = by('1.d4 d5'), du = by('Dutch (1.d4 f5)');
if (d5 && du && du.n >= 10 && d5.sc - du.sc >= 6) MY.findings.push(`<b>Against 1.d4, 1...d5 scores better than the Dutch</b>: ${d5.sc}% against ${du.sc}% (${du.n} Dutch games). Playing 1...d5 every time is an easy gain.`);
for (const [op, nm] of [['english', 'English'], ['scandi', 'Scandinavian'], ['d4d5', '1.d4 d5']]) { const m = MY.ops[op] && MY.ops[op].mistakes[0]; if (m) MY.findings.push(`<b>${nm}: your most repeated opening mistake</b> is ${m.t.replace('? →', ', where the proper move is')} (${m.n} games). It is a puzzle in the Openings tab.`); }
const avgBook = Object.values(MY.ops).reduce((a, o) => a + o.book * o.n, 0) / Math.max(1, Object.values(MY.ops).reduce((a, o) => a + o.n, 0));
MY.findings.push(`<b>You stay in book until about move ${avgBook.toFixed(1)}</b> on average. Every frequent position where you or your opponents leave the book has a "From your games" line, with weak moves of yours corrected.`);
const sa = (ST.stale || {}).ahead || 0, sb = (ST.stale || {}).behind || 0;
if (sa) MY.findings.push(`<b>${sa} win${sa > 1 ? 's' : ''} thrown away by stalemate</b> in this period while ahead on material. When far ahead, make sure the enemy king has a legal move before every quiet move.${sb ? ` You also saved ${sb} lost games by stalemate.` : ''}`);
const e = ST.ends; const lost = (e.checkmated || 0) + (e.resigned || 0) + (e.timeout || 0) + (e.abandoned || 0);
if (lost) MY.findings.push(`<b>${Math.round((e.checkmated || 0) / lost * 100)}% of your losses end in checkmate</b> and ${Math.round((e.timeout || 0) / lost * 100)}% on time.`);
fs.writeFileSync('site/mydata.js', `// Generated weekly by Claude from IXXXIXI's public chess.com games, checked with full Stockfish 19. Master-game lines come from PGN Mentor. Regenerate rather than edit by hand.\nexport const MY = ${JSON.stringify(MY)};\nexport const EXTRA = ${JSON.stringify(EXTRA)};\n`);
console.log('CHANGES:', MY.changes.join(' | ')); console.log('lines', Object.fromEntries(Object.entries(EXTRA).map(([k, v]) => [k, v.length])));

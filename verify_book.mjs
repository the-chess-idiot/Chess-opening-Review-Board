// Re-check every built-in opening line against primary sources:
//  1. Lichess Masters database (over-the-board games, both players 2200+): how many master games played each move.
//  2. lichess-org/chess-openings (ECO codes and official names).
//  3. Stockfish 19: does any move of YOUR side lose more than 6% winning chances? Is every puzzle answer the engine's choice?
// Writes data/book_check.json. Resumable: caches explorer answers in data/masters_cache.json.
import fs from 'node:fs';
import { Chess } from './node_modules/chess.js/dist/esm/chess.js';
import { OPENINGS, compileLine } from './site/openings.js';
import { pool } from './sf.mjs';

const CACHE_F = 'data/masters_cache.json';
const cache = fs.existsSync(CACHE_F) ? JSON.parse(fs.readFileSync(CACHE_F)) : {};
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function masters(ucis){
  const k = ucis.join(','); if (cache[k]) return cache[k];
  for (let t = 0; t < 8; t++) {
    const r = await fetch(`https://explorer.lichess.ovh/masters?play=${k}&moves=40&topGames=0&recentGames=0`, { headers: { 'User-Agent': 'IXXXIXI-review-board (verification)' } });
    if (r.status === 429) { await sleep(65000); continue; }
    if (!r.ok) { await sleep(3000); continue; }
    const j = await r.json(); const total = j.white + j.draws + j.black;
    cache[k] = { total, moves: Object.fromEntries(j.moves.map(m => [m.san, m.white + m.draws + m.black])), name: j.opening ? `${j.opening.eco} ${j.opening.name}` : null };
    fs.writeFileSync(CACHE_F, JSON.stringify(cache)); await sleep(350); return cache[k];
  }
  throw new Error('explorer unreachable');
}
// ECO dataset
const eco = [];
for (const f of 'abcde') for (const row of fs.readFileSync(`eco/${f}.tsv`, 'utf8').trim().split('\n').slice(1)) {
  const [code, name, pgn] = row.split('\t'); const c = new Chess(); const sans = [];
  for (const t of pgn.split(/\s+/)) { if (/^\d+\.$/.test(t)) continue; try { sans.push(c.move(t).san); } catch (e) { break; } }
  eco.push({ code, name, sans });
}
const ecoOf = sans => { let best = null; for (const e of eco) if (e.sans.length <= sans.length && e.sans.every((s, i) => s === sans[i]) && (!best || e.sans.length > best.sans.length)) best = e; return best ? { eco: best.code, name: best.name, plies: best.sans.length } : null; };

const wp = cp => { cp = Math.max(-1000, Math.min(1000, cp)); return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1); };
const P = await pool(2);
const memo = new Map();
const E = (fen, d) => { const k = fen.split(' ').slice(0, 4).join(' ') + '|' + d; if (!memo.has(k)) memo.set(k, P.eval(fen, d, 3)); return memo.get(k); };
async function moveLoss(fen, uci, d){
  const r = await E(fen, d); const s = fen.split(' ')[1] === 'w' ? 1 : -1; const best = r.lines[0]; if (!best) return { loss: 0 };
  const hit = r.lines.find(l => l.uci === uci); let after;
  if (hit) after = hit.cp; else { const c = new Chess(fen); c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' }); if (c.isCheckmate()) return { loss: 0, best: best.uci }; const r2 = await E(c.fen(), d - 2); after = r2.lines[0] ? r2.lines[0].cp : best.cp; }
  const c = new Chess(fen); const bsan = c.move({ from: best.uci.slice(0, 2), to: best.uci.slice(2, 4), promotion: best.uci[4] || 'q' }).san;
  return { loss: Math.max(0, wp(s * best.cp) - wp(s * after)), best: bsan, bestCp: best.cp, cp: after };
}

const out = {}; const t0 = Date.now(); let done = 0; const all = OPENINGS.flatMap(o => o.lines.map(l => [o, l]));
for (const [o, l] of all) {
  const c = compileLine(Chess, l.pgn); if (!c.ok) { out[l.id] = { error: c.error }; continue; }
  const sans = c.moves.map(m => m.san), ucis = c.moves.map(m => m.uci);
  // 1. masters, move by move
  const m = [];
  for (let k = 0; k < sans.length; k++) { const r = await masters(ucis.slice(0, k)); m.push({ n: r.moves[sans[k]] || 0, of: r.total, top: Object.entries(r.moves).sort((a, b) => b[1] - a[1])[0]?.[0] || null }); if (!r.moves[sans[k]] && k > 0 && (m[k - 1].n || 0) === 0) { for (let j = k + 1; j < sans.length; j++) m.push({ n: 0, of: 0, top: null }); break; } }
  let depth = 0; while (depth < m.length && m[depth].n >= 5) depth++;
  // 2. ECO name
  const e = ecoOf(sans);
  // 3. engine: your moves (and the puzzle answer)
  const eng = [];
  for (let k = 0; k < c.moves.length; k++) {
    const mv = c.moves[k]; const isPz = l.kind === 'puzzle' && k === l.puzzleAt;
    if (mv.color !== l.as && !isPz) continue;
    if (l.kind === 'puzzle' && k < l.puzzleAt) continue; // set-up moves of a puzzle are the opponent's mistake on purpose
    let r = await moveLoss(c.fens[k], mv.uci, 16);
    if (r.loss > 6) r = await moveLoss(c.fens[k], mv.uci, 20);
    if (r.loss > 3 || isPz) eng.push({ ply: k, san: mv.san, loss: +r.loss.toFixed(1), best: r.best, masters: m[k] ? m[k].n : 0, puzzle: isPz || undefined });
  }
  // opponent mistakes in the line (traps): useful to label, not errors
  out[l.id] = { op: o.id, name: l.name, as: l.as, kind: l.kind || 'line', plies: sans.length, masters: m.map(x => x.n), mastersDepth: depth, gamesAtDepth: depth ? m[depth - 1].n : 0, firstMove: m[0] ? m[0].of : 0, eco: e, eng };
  done++; if (done % 5 === 0) console.log(`${done}/${all.length}`, ((Date.now() - t0) / 60000).toFixed(1) + ' min');
  fs.writeFileSync('data/book_check.json', JSON.stringify(out, null, 1));
}
P.close();
console.log('DONE', done);

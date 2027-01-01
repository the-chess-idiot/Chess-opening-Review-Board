// Builds a personal profile (stats, repeat mistakes, "From your games" lines) from a player's own PGN files.
// Runs in the player's browser. Same idea as the weekly job in pipeline/, made lighter: only positions that the
// player reached with the same move at least twice are sent to the engine.
const MAXPLY = 24, REPEAT = 2, MAX_FENS = 150, BAD = 8;
const wp = cp => { cp = Math.max(-1000, Math.min(1000, cp)); return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1); };
const key4 = fen => fen.split(' ').slice(0, 4).join(' ');
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
export const moveText = (s, n = s.length) => { let t = ''; s.slice(0, n).forEach((m, i) => { if (i % 2 === 0) t += `${i / 2 + 1}.`; t += m + ' '; }); return t.trim(); };
const short = (path, mv) => { const i = path.length; return i % 2 ? `${moveText(path)} ${mv}` : `${moveText(path)} ${i / 2 + 1}.${mv}`.trim(); };

/* ---------- reading the files ---------- */
export function readPgn(text) {
  const out = [];
  for (const part of text.replace(/\r/g, '').split(/\n(?=\[Event )/)) {
    const h = {}; const re = /^\[(\w+)\s+"([^"]*)"\]\s*$/gm; let m, end = 0;
    while ((m = re.exec(part))) { h[m[1]] = m[2]; end = re.lastIndex; }
    if (!h.White || !h.Black) continue;
    const body = part.slice(end).replace(/\{[^}]*\}/g, ' ').replace(/\([^)]*\)/g, ' ').replace(/\$\d+/g, ' ');
    const san = body.split(/\s+/).filter(t => t && !/^\d+\.+$/.test(t) && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t)).map(t => t.replace(/^\d+\.+/, '').replace(/[!?]+$/, '')).filter(Boolean);
    if (h.Variant && !/^standard$/i.test(h.Variant)) continue;
    if (h.SetUp === '1' || h.FEN) continue;
    out.push({ h, san, raw: part.trim() });
  }
  return out;
}
export function timeClass(tc) {
  if (!tc || tc === '-') return 'other'; if (String(tc).includes('/')) return 'daily';
  const [b, i] = String(tc).split('+').map(Number); const t = (b || 0) + 40 * (i || 0);
  return t < 180 ? 'bullet' : t < 600 ? 'blitz' : 'rapid';
}
const when = h => { const d = (h.UTCDate || h.Date || '').replace(/\./g, '-'), t = h.UTCTime || h.EndTime || '00:00:00'; const x = Date.parse(`${d}T${String(t).slice(0, 8)}Z`); return Number.isFinite(x) ? Math.floor(x / 1000) : 0; };
// Keeps this player's games, newest first, without duplicates.
export function gamesOf(parsed, user) {
  const u = user.trim().toLowerCase(); const seen = new Set(); const out = [];
  for (const g of parsed) {
    const me = g.h.White.toLowerCase() === u ? 'w' : g.h.Black.toLowerCase() === u ? 'b' : null; if (!me) continue;
    const id = g.h.Link || g.h.Site + '|' + g.h.White + '|' + g.h.Black + '|' + (g.h.UTCDate || g.h.Date) + '|' + (g.h.UTCTime || '') + '|' + g.san.length; if (seen.has(id)) continue; seen.add(id);
    const r = g.h.Result; const s = r === '1/2-1/2' ? 'D' : r === '1-0' ? (me === 'w' ? 'W' : 'L') : r === '0-1' ? (me === 'b' ? 'W' : 'L') : null; if (!s || g.san.length < 2) continue;
    out.push({ me, s, end: when(g.h), tc: timeClass(g.h.TimeControl), elo: +(me === 'w' ? g.h.WhiteElo : g.h.BlackElo) || null, san: g.san, term: g.h.Termination || '', family: familyOf(g), raw: g.raw });
  }
  return out.sort((a, b) => b.end - a.end);
}
const FIX = [[/\b(King|Queen|Petrov|Alekhine|Bird|Bishop|Anderssen|Van)s\b/g, "$1's"], [/\bCaro Kann\b/, 'Caro-Kann'], [/\bNimzo (Indian|Larsen)\b/, 'Nimzo-$1'], [/\bSemi Slav\b/, 'Semi-Slav'], [/\bReti\b/, 'Réti']];
function familyOf(g) {
  let n = ''; const m = (g.h.ECOUrl || '').match(/\/openings\/([^"?#]+)/);
  if (m) { const w = decodeURIComponent(m[1]).split('...')[0].split('-').filter(x => !/^\d/.test(x)); const k = w.findIndex(x => /^(Game|Opening|Defense|Gambit|Attack|System|Countergambit)$/.test(x)); n = w.slice(0, k < 0 ? 3 : k + 1).join(' '); }
  else if (g.h.Opening && g.h.Opening !== '?') n = g.h.Opening.split(/[:,]/)[0];
  for (const [a, b] of FIX) n = n.replace(a, b);
  return (n || `1.${g.san[0]} ${g.san[1]}`).slice(0, 48);
}
// Which built-in opening does a game belong to?
export function openingOf(me, m) {
  if (me === 'w' && m[0] === 'c4') return 'english';
  if (m[0] === 'd4' && m[1] === 'd5') return 'd4d5';
  if (me !== 'b') return null;
  if (m[0] === 'e4' && m[1] === 'd5') return 'scandi';
  if (m[3] !== 'd5') return null;
  const a = m.slice(0, 3).join(' ');
  if (a.startsWith('e4 e6')) return 'french'; if (a.startsWith('e4 c6')) return 'caro';
  if (a === 'e4 e5 f4') return 'falkbeer'; if (a === 'e4 e5 Nf3') return 'elephant';
  if (a === 'e4 Nc6 d4') return 'nimzoscandi'; if (a === 'e4 Nf6 Nc3') return 'alekscandi';
  if (a.startsWith('e4 c5')) return 'sicd5'; if (/^e4 (e5|d6)/.test(a)) return 'opend5';
  if (m[0] === 'c4') return 'engd5'; if (/^d4 (Nf6|f5)/.test(a)) return 'd4d5two';
  return m[0] === 'e4' || m[0] === 'd4' ? null : 'flankd5';
}

/* ---------- building the profile ---------- */
export async function buildProfile({ user, games, cls, openings, compileLine, Chess, analyze, onProgress = () => {}, stopped = () => false, old = null, also = null }) {
  const now = Math.floor(Date.now() / 1000);
  const P = { user, custom: true, asOf: new Date(now * 1000).toISOString().slice(0, 10), cls, ratings: {}, hist: [], fam: [], ops: {}, findings: [], trend: '', changes: [], freq: {}, tree: {} };
  const EX = {}, dyn = [];
  // ratings and record for every time control in the files
  for (const c of ['rapid', 'blitz', 'bullet', 'daily']) {
    const g = games.filter(x => x.tc === c); if (!g.length) continue; const e = g.filter(x => x.elo);
    P.ratings[c] = { cur: e.length ? e[0].elo : null, best: e.length ? Math.max(...e.map(x => x.elo)) : null, W: g.filter(x => x.s === 'W').length, D: g.filter(x => x.s === 'D').length, L: g.filter(x => x.s === 'L').length };
  }
  const G = games.filter(x => x.tc === cls).slice(0, 1500); P.scanned = G.length;
  if (!G.length) throw new Error('no games');
  const mon = t => { const d = new Date(t * 1000); return `${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`; };
  const byM = new Map(); for (const g of G.slice().reverse()) if (g.end && g.elo) { const k = mon(g.end); const v = byM.get(k) || [k, 0, 0]; v[1] = g.elo; v[2]++; byM.set(k, v); }
  P.hist = [...byM.values()]; P.since = G[G.length - 1].end ? mon(G[G.length - 1].end) : 'the first game';

  // sort games into openings; what the board has no theory for becomes an opening of its own
  const loose = new Map();
  for (const g of G) { g.op = openingOf(g.me, g.san); if (!g.op) { const k = g.me + '|' + g.family; (loose.get(k) || loose.set(k, []).get(k)).push(g); } }
  for (const [k, gs] of [...loose].filter(x => x[1].length >= 8).sort((a, b) => b[1].length - a[1].length).slice(0, 8)) {
    const me = k[0], fam = k.slice(2), id = `u-${me}-${slug(fam)}`; gs.forEach(g => { g.op = id; });
    dyn.push({ id, name: `${fam} (as ${me === 'w' ? 'White' : 'Black'})`, short: '', side: me, own: true, blurb: `Built from ${gs.length} of your own ${cls} games. The board has no written theory for this opening yet, so it shows what your opponents play against you and which of your moves need fixing.`, src: [], lines: [] });
  }
  const fam = new Map(); for (const g of G) { const k = `${g.family} (${g.me === 'w' ? 'White' : 'Black'})`; const v = fam.get(k) || { name: k, W: 0, D: 0, L: 0 }; v[g.s]++; fam.set(k, v); }
  const cnt = f => f.W + f.D + f.L; const pc = f => Math.round((f.W + f.D / 2) / Math.max(1, cnt(f)) * 100);
  P.fam = [...fam.values()].sort((a, b) => cnt(b) - cnt(a)).slice(0, 12);

  // one move tree per opening and side
  const trees = new Map(); const fens = new Map(); let done = 0;
  const root = new Chess().fen();
  const mk = (san, uci, fen, path) => ({ san, uci, fen, path, n: 0, W: 0, D: 0, L: 0, wk: 0, mo: 0, last: 0, kids: new Map() });
  for (const g of G) {
    if (++done % 60 === 0) { onProgress('read', done / G.length); await new Promise(r => setTimeout(r)); if (stopped()) return null; }
    if (!g.op) continue; const tk = g.op + '|' + g.me; if (!trees.has(tk)) trees.set(tk, mk('', '', root, []));
    let node = trees.get(tk);
    const hit = x => { x.n++; x[g.s]++; if (now - g.end <= 7 * 86400) x.wk++; if (now - g.end <= 30 * 86400) x.mo++; x.last = Math.max(x.last, g.end); }; hit(node);
    for (const s of g.san.slice(0, MAXPLY)) {
      let kid = node.kids.get(s);
      if (!kid) { let mv = null; const c = new Chess(node.fen); try { mv = c.move(s); } catch (e) { /* unreadable move: stop here */ } if (!mv) break; kid = node.kids.get(mv.san); if (!kid) { kid = mk(mv.san, mv.from + mv.to + (mv.promotion || ''), c.fen(), node.path.concat(mv.san)); node.kids.set(mv.san, kid); } }
      if (node.path.length && (node.path.length % 2 === 0 ? 'w' : 'b') === g.me) {
        const k = g.op + '|' + key4(node.fen); const f = fens.get(k) || { op: g.op, me: g.me, fen: node.fen, path: node.path, n: 0, moves: new Map() };
        const v = f.moves.get(kid.san) || { san: kid.san, uci: kid.uci, n: 0 }; v.n++; f.moves.set(kid.san, v); f.n++; fens.set(k, f);
      }
      node = kid; hit(node);
    }
  }

  // the same player's other account: a mistake made once on each counts as a repeat
  for (const s of also || []) { const [me, , , mv] = s.split('|'), m = (mv || '').split(' '), op = openingOf(me, m); let node = trees.get(op + '|' + me); for (let i = 0; node && i < m.length; i++) { if (i && (i % 2 === 0 ? 'w' : 'b') === me) { const f = fens.get(op + '|' + key4(node.fen)), v = f && f.moves.get(m[i]); if (v) v.x = (v.x || 0) + 1; } node = node.kids.get(m[i]); } }
  const reps = v => v.n + (v.x || 0);
  // engine: your repeated moves only, most frequent positions first
  const todo = [...fens.values()].filter(f => [...f.moves.values()].some(v => v.n >= REPEAT)).sort((a, b) => b.n - a.n).slice(0, MAX_FENS);
  if (also) { const in1 = new Set(todo); todo.push(...[...fens.values()].filter(f => !in1.has(f) && [...f.moves.values()].some(v => reps(v) >= REPEAT)).sort((a, b) => b.n - a.n).slice(0, 60)); }
  const EV = new Map(); const sanOf = (fen, uci) => { try { return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' }).san; } catch (e) { return null; } };
  const lossOf = async (f, v, r, depth) => { const s = f.me === 'w' ? 1 : -1; const hit = r.lines.find(l => l.pv[0] === v.uci); let after;
    if (hit) after = hit.score.v; else { const c = new Chess(f.fen); c.move(v.san); if (c.isGameOver()) return c.isCheckmate() ? 0 : Math.max(0, wp(s * r.lines[0].score.v) - 50); const q = await analyze(c.fen(), depth - 1, 1); if (!q || !q.lines[0]) return null; after = q.lines[0].score.v; }
    return Math.max(0, wp(s * r.lines[0].score.v) - wp(s * after)); };
  let ev = 0;
  await Promise.all(todo.map(async f => {
    if (stopped()) return; let r = await analyze(f.fen, 12, 3); if (stopped() || !r || !r.lines[0]) return;
    const rec = { best: r.lines[0].pv[0], pv: r.lines[0].pv, cp: r.lines[0].score.v, moves: {} };
    for (const v of f.moves.values()) { if (reps(v) < REPEAT) continue; let loss = await lossOf(f, v, r, 12); if (loss == null) return;
      if (loss >= BAD - 2) { const r2 = await analyze(f.fen, 16, 3); if (!r2 || !r2.lines[0]) return; loss = await lossOf(f, v, r2, 16); if (loss == null) return; rec.best = r2.lines[0].pv[0]; rec.pv = r2.lines[0].pv; rec.cp = r2.lines[0].score.v; rec.gap = r2.lines[1] ? Math.abs(wp(rec.cp) - wp(r2.lines[1].score.v)) : 99; }
      rec.moves[v.san] = loss; }
    rec.san = sanOf(f.fen, rec.best); EV.set(f.op + '|' + key4(f.fen), rec); onProgress('engine', ++ev / todo.length);
  }));
  if (stopped()) return null;

  // each opening: record, repeat mistakes, lines from the games
  const base = new Map(openings.map(o => [o.id, o]));
  const ids = new Set(); const uid = s => { let id = s, k = 2; while (ids.has(id)) id = s + '-' + k++; ids.add(id); return id; };
  for (const op of new Set(G.map(g => g.op).filter(Boolean))) {
    if (stopped()) return null;
    const gs = G.filter(g => g.op === op); if (gs.length < 5) continue; const st = { n: gs.length, W: 0, D: 0, L: 0, acc: null, book: null, devOpp: [], devMe: [], mistakes: [] }; gs.forEach(g => st[g.s]++); P.ops[op] = st; const X = EX[op] = [];
    // repeat mistakes
    const bad = []; for (const f of todo) { if (f.op !== op) continue; const e = EV.get(op + '|' + key4(f.fen)); if (!e || !e.san) continue; const before = wp((f.me === 'w' ? 1 : -1) * e.cp); if (before > 92 || before < 12) continue;
      for (const v of f.moves.values()) if (e.moves[v.san] >= BAD && v.uci !== e.best) bad.push({ f, v, e, loss: e.moves[v.san] }); }
    bad.sort((a, b) => b.v.n - a.v.n || b.loss - a.loss);
    const own = bad.filter(b => b.v.n >= REPEAT).slice(0, 8); for (const { f, v, e, loss } of own.concat(bad.filter(b => b.v.n < REPEAT).slice(0, 8))) {
      const id = uid(`me-pz-${op}-${slug(f.path.slice(-3).join('-') + '-' + v.san)}`); const c = new Chess(f.fen); const tail = []; for (const u of e.pv.slice(0, 4)) { try { tail.push(c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }).san); } catch (x) { break; } }
      const seq = f.path.concat(tail); let pg = ''; seq.forEach((x, i) => { if (i % 2 === 0) pg += `${i / 2 + 1}. `; pg += x + (i === f.path.length - 1 ? ` {You played ${v.san} here in ${v.n} game${v.n === 1 ? '' : 's'}. It gives away about ${Math.round(loss)}% of your winning chances. Find the better move.}` : i === f.path.length ? ' {The better move.}' : '') + ' '; });
      X.push({ id, group: 'From your games', kind: 'puzzle', puzzleAt: f.path.length, name: `Your repeat mistake: ${short(f.path, v.san)}`, as: f.me, src: [], mine: true, hint: `You usually play ${v.san} here. Look for something more forcing or more central.${e.gap < 5 ? " (Another move is nearly as good, but this drill wants the engine's first choice.)" : ''}`, summary: `${v.n} of your games. Find the move to play instead of ${v.san}.`, pgn: pg.trim() });
      if (v.n >= REPEAT) st.mistakes.push({ t: `${short(f.path, v.san)}? → ${e.san}`, n: v.n, loss: Math.round(loss), line: id });
    }
    // lines: your usual moves, one branch for each reply your opponents play often
    for (const me of ['w', 'b']) {
      const tree = trees.get(op + '|' + me); if (!tree) continue; const minB = Math.max(3, Math.round(tree.n * 0.03)); const found = [];
      const emit = (acc, node, last, fix) => { if (acc.length >= 5 && node.n >= 3) found.push({ acc, node, last, fix }); };
      const walk = (node, acc, last) => {
        const mine = (acc.length % 2 === 0 ? 'w' : 'b') === me; const kids = [...node.kids.values()].sort((a, b) => b.n - a.n);
        if (acc.length >= 20 || !kids.length) return emit(acc, node, last);
        if (mine) { const top = kids[0]; if (!acc.length) return walk(top, [{ san: top.san }], last); if (top.n < REPEAT) return emit(acc, node, last);
          const e = EV.get(op + '|' + key4(node.fen)); const loss = e && e.moves[top.san]; if (loss == null) return emit(acc, node, last);
          if (loss >= BAD && e.san && top.uci !== e.best) { const c = new Chess(node.fen); const add = []; for (const u of e.pv.slice(0, 4)) { try { add.push({ san: c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }).san }); } catch (x) { break; } } if (add[0]) add[0].note = `You usually play ${top.san} here (${top.n} games). It costs about ${Math.round(loss)}% of your winning chances. The better move is ${e.san}.`; return emit(acc.concat(add), node, last, { played: top.san, best: e.san }); }
          return walk(top, acc.concat({ san: top.san, note: top.n >= 3 && acc.length === last ? `Your usual reply (${top.n} games).` : '' }), last); }
        const go = kids.filter(k => k.n >= minB); if (!go.length) return emit(acc, node, last);
        for (const k of go) walk(k, acc.concat({ san: k.san, note: k.n < node.n ? `Your opponents play this in ${k.n} of ${node.n} games here.` : '' }), acc.length + 1);
      };
      walk(tree, [], 0);
      for (const l of found.sort((a, b) => b.node.n - a.node.n).slice(0, 14)) {
        if (!l.fix && l.acc.length < 14) { // your games run out here: let the engine show the next moves
          const c = new Chess(); for (const x of l.acc) c.move(x.san); const r = c.isGameOver() ? null : await analyze(c.fen(), 12, 1);
          if (r && r.lines[0]) { let first = true; for (const u of r.lines[0].pv.slice(0, 6)) { try { l.acc.push({ san: c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }).san, note: first ? 'Your games split up here, so the engine shows good moves for both sides.' : '' }); first = false; } catch (x) { break; } } } }
        const sans = l.acc.map(x => x.san); const id = uid(`me-${op}-${slug(sans.slice(0, Math.max(l.last, 3)).join('-'))}`); let pg = ''; l.acc.forEach((x, i) => { if (i % 2 === 0) pg += `${i / 2 + 1}. `; pg += x.san + (x.note ? ` {${x.note}}` : '') + ' '; });
        X.push({ id, group: 'From your games', name: moveText(sans, Math.max(l.last, 3)) + (l.fix ? ' (corrected)' : ''), as: me, src: [], mine: true, fixed: !!l.fix, summary: `${l.node.n} of your games, +${l.node.W} =${l.node.D} −${l.node.L}.${l.fix ? ` Corrected: your usual ${l.fix.played} is replaced by ${l.fix.best}.` : ' Your usual moves here hold up.'} Checked with Stockfish 19 Lite.`, pgn: pg.trim() });
      }
    }
    // where the book ends (only for openings with written theory)
    const B = base.get(op); if (B) { const book = new Set(); for (const l of B.lines) { if (l.kind === 'puzzle') continue; const c = compileLine(Chess, l.pgn, l.fen); if (c.ok) { let k = ''; for (const m of c.moves) { k += m.san + ' '; book.add(k); } } }
      let sum = 0; const opp = new Map(), mine = new Map(); for (const g of gs) { let k = '', i = 0; while (i < g.san.length && book.has(k + g.san[i] + ' ')) k += g.san[i++] + ' '; sum += i; if (i < g.san.length && i > 0) { const m = (i % 2 === 0 ? 'w' : 'b') === g.me ? mine : opp; const t = short(g.san.slice(0, i), g.san[i]); const v = m.get(t) || { t, n: 0, W: 0, D: 0, L: 0, pre: g.san.slice(0, i + 1).join(' ') }; v.n++; v[g.s]++; m.set(t, v); } }
      st.book = Math.max(1, Math.round(sum / gs.length / 2 + 1));
      const line = v => { const l = X.find(l => l.kind !== 'puzzle' && compileLine(Chess, l.pgn).moves.map(m => m.san).join(' ').startsWith(v.pre)); return l ? l.id : null; };
      const top = m => [...m.values()].filter(v => v.n >= 3).sort((a, b) => b.n - a.n).slice(0, 5).map(({ pre, ...v }) => ({ ...v, line: line({ pre }) })); st.devOpp = top(opp); st.devMe = top(mine); }
    // how often every line of this opening comes up
    const all = (B ? B.lines : []).concat(X).map(l => ({ l, c: compileLine(Chess, l.pgn, l.fen) })).filter(x => x.c.ok && !x.l.fen).map(({ l, c }) => ({ id: l.id, as: l.as, at: l.kind === 'puzzle' ? l.puzzleAt : null, san: c.moves.map(m => m.san) }));
    const com = (a, b) => { let k = 0; while (k < a.length && k < b.length && a[k] === b[k]) k++; return k; };
    const T = P.tree[op] = {};
    for (const l of all) { let d = 1; for (const x of all) if (x !== l && x.as === l.as && x.at == null) d = Math.max(d, com(l.san, x.san) + 1); d = Math.min(d, l.san.length); let need = (d - 1) % 2 === (l.as === 'w' ? 0 : 1) ? d - 1 : d; if (l.at != null) need = l.at; need = Math.max(2, need);
      const tree = trees.get(op + '|' + l.as); let node = tree; for (let i = 0; node && i < need; i++) node = node.kids.get(l.san[i]);
      if (node && node.n) P.freq[l.id] = { n: node.n, W: node.W, D: node.D, L: node.L, wk: node.wk, mo: node.mo, last: node.last, sh: +(node.n / tree.n).toFixed(4) };
      if (l.at == null) { node = tree; for (let i = 0; node && node.kids.size && i < l.san.length; i++) { const k = l.as + '|' + l.san.slice(0, i).join(' '); if (!T[k]) T[k] = Object.fromEntries([...node.kids.values()].map(x => [x.san, x.n])); node = node.kids.get(l.san[i]); } } }
  }
  P.freqInfo = { asOf: P.asOf, games: Object.fromEntries(Object.keys(P.ops).map(op => [op, { w: G.filter(g => g.op === op && g.me === 'w').length, b: G.filter(g => g.op === op && g.me === 'b').length }])) };

  // plain findings
  const big = P.fam.filter(f => cnt(f) >= Math.max(10, G.length * 0.03)).sort((a, b) => pc(b) - pc(a));
  if (big.length >= 2) P.findings.push([`Your best-scoring opening is ${big[0].name}`, ` at ${pc(big[0])}% (${cnt(big[0])} games). Your weakest regular one is ${big[big.length - 1].name} at ${pc(big[big.length - 1])}% (${cnt(big[big.length - 1])} games).`]);
  const nameOf = op => (base.get(op) || dyn.find(o => o.id === op) || {}).name || op; const worst = Object.entries(P.ops).flatMap(([op, o]) => o.mistakes.map(m => ({ op, ...m }))).sort((a, b) => b.n * b.loss - a.n * a.loss);
  worst.slice(0, 3).forEach((m, i) => P.findings.push([i ? 'Also fix this' : 'Your costliest repeat mistake', `: ${m.t.replace('? →', ', where the better move is')} (${m.n} games, about ${m.loss}% of your winning chances each time). It is a puzzle under ${nameOf(m.op)}.`]));
  if (!worst.length) P.findings.push(['No repeat mistakes found', ' in the positions you reach most often. More games will show more.']);
  const lost = G.filter(g => g.s === 'L' && g.term); if (lost.length >= 10) P.findings.push([`${Math.round(lost.filter(g => /checkmate/i.test(g.term)).length / lost.length * 100)}% of your losses end in checkmate`, ` and ${Math.round(lost.filter(g => /on time/i.test(g.term)).length / lost.length * 100)}% on time.`]);
  const sd = c => { const g = G.filter(x => x.me === c); return g.length ? pc({ W: g.filter(x => x.s === 'W').length, D: g.filter(x => x.s === 'D').length, L: g.filter(x => x.s === 'L').length }) : null; }; const sw = sd('w'), sb = sd('b');
  if (sw != null && sb != null && G.length >= 20) P.findings.push([`You score ${sw}% as White and ${sb}% as Black`, Math.abs(sw - sb) >= 6 ? `. Your ${sw < sb ? 'White' : 'Black'} openings have the most room to grow.` : '. That is well balanced.']);
  if (P.hist.length >= 2) { const a = P.hist[0], b = P.hist[P.hist.length - 1]; P.trend = `From ${a[1]} in ${a[0].replace('/', '-')} to ${b[1]} in ${b[0].replace('/', '-')}: ${b[1] - a[1] >= 0 ? '+' : ''}${b[1] - a[1]} over the games you added.`; }
  if (old && old.user && old.user.toLowerCase() === user.toLowerCase() && old.cls === cls) {
    const a = new Set(Object.values(old.ops).flatMap(o => o.mistakes.map(m => m.t))), b = new Set(Object.values(P.ops).flatMap(o => o.mistakes.map(m => m.t))); const o = old.ratings[cls] && old.ratings[cls].cur, n = P.ratings[cls].cur;
    if (o && n) P.changes.push(`${cls[0].toUpperCase() + cls.slice(1)} rating ${n - o >= 0 ? '+' : ''}${n - o} since ${old.asOf} (now ${n}).`);
    const add = [...b].filter(t => !a.has(t)), gone = [...a].filter(t => !b.has(t)); if (add.length) P.changes.push(`New to drill: ${add.join('; ')}.`); if (gone.length) P.changes.push(`No longer repeating: ${gone.join('; ')}.`);
  }
  return { v: 1, MY: P, EXTRA: EX, dyn, games: G.map(g => `${g.me}|${g.s}|${g.end}|${g.san.slice(0, MAXPLY).join(' ')}`) };
}

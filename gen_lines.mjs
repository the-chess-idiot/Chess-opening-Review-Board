import fs from 'node:fs';
import { Chess } from './node_modules/chess.js/dist/esm/chess.js';
import { pool } from './sf.mjs';
const P = await pool(2);
const wp = cp => { cp = Math.max(-1000, Math.min(1000, cp)); return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1); };
const memo = new Map();
const E = async (fen, d = 16) => { const k = fen.split(' ').slice(0, 4).join(' ') + '|' + d; if (!memo.has(k)) memo.set(k, P.eval(fen, d, 2)); return memo.get(k); };
// loss (win% for the mover) of playing uci in fen
async function moveLoss(fen, uci, d = 16){
  const r = await E(fen, d); const turn = fen.split(' ')[1]; const s = turn === 'w' ? 1 : -1;
  const best = r.lines[0]; if (!best) return { loss: 0, best: null };
  const hit = r.lines.find(l => l.uci === uci);
  let after; if (hit) after = hit.cp; else { const c = new Chess(fen); c.move({ from: uci.slice(0,2), to: uci.slice(2,4), promotion: uci[4] || 'q' }); if (c.isCheckmate()) return { loss: 0, best: best.uci }; const r2 = await E(c.fen(), d - 2); after = r2.lines[0] ? r2.lines[0].cp : best.cp; }
  return { loss: Math.max(0, wp(s * best.cp) - wp(s * after)), best: best.uci, bestCp: best.cp };
}
const san = (fen, uci) => { const c = new Chess(fen); return c.move({ from: uci.slice(0,2), to: uci.slice(2,4), promotion: uci[4] || 'q' }).san; };
const fmtPgn = (moves) => { let s = '', n = 1; moves.forEach((m, i) => { if (i % 2 === 0) s += `${n}. `; s += m.san + (m.note ? ` {${m.note.replace(/[{}]/g, '')}}` : '') + ' '; if (i % 2 === 1) n++; }); return s.trim(); };
const THR = 6; // win% a move may lose before we replace it
const job = process.argv[2];

if (job === 'masters') {
  const pick = JSON.parse(fs.readFileSync('master_pick.json')); const lines = JSON.parse(fs.readFileSync('lines.json'));
  const SKIP = new Set(['en-hedge','en-ultra','sc-port','sc-bg4c4','co-greek','en-symbotv','co-main','qg-semitar']);
  const out = {};
  await Promise.all(lines.map(async l => {
    const p = pick[l.id]; if (!p || SKIP.has(l.id)) return;
    const g = p.g; const c = new Chess(); const mv = [];
    const target = Math.min(g.mv.length, Math.max(l.san.length + 12, 26), 34);
    let fixed = null;
    for (let i = 0; i < target; i++) {
      const fen = c.fen(); let m; try { m = c.move(g.mv[i]); } catch (e) { break; }
      const uci = m.from + m.to + (m.promotion || ''); const mover = m.color === 'w' ? g.w : g.b;
      if (i >= Math.min(p.k, l.san.length) - 0) {
        let r = await moveLoss(fen, uci);
        if (r.loss > THR && r.best && r.best !== uci) r = await moveLoss(fen, uci, 20);
        if (r.loss > THR && r.best && r.best !== uci) {
          c.undo(); const bs = san(fen, r.best); c.move(bs);
          mv.push({ san: bs, note: `${mover.split(',')[0]} played ${m.san} here, which the engine rates as a ${r.loss > 15 ? 'mistake' : 'inaccuracy'} (about ${Math.round(r.loss)}% of the winning chances). The proper move is ${bs}.` });
          fixed = { ply: i, played: m.san, best: bs, by: mover, loss: Math.round(r.loss) };
          // continue with engine moves for a few plies
          for (let k = 0; k < 4 && !c.isGameOver(); k++) { const rr = await E(c.fen()); if (!rr.lines[0]) break; mv.push({ san: c.move({ from: rr.best.slice(0,2), to: rr.best.slice(2,4), promotion: rr.best[4] || 'q' }).san, note: k === 3 ? 'Engine continuation.' : '' }); }
          break;
        }
      }
      mv.push({ san: m.san, note: '' });
    }
    const last = await E(c.fen(), 14); const cp = last.lines[0] ? last.lines[0].cp : 0;
    const name = `${g.w.split(',')[0]} vs ${g.b.split(',')[0]}, ${g.d}`;
    out[l.id] = { op: l.op, after: l.id, as: l.as, name, game: g, fixed, end: cp, pgn: fmtPgn(mv), len: mv.length };
    console.log(l.id.padEnd(18), name.padEnd(40), mv.length, fixed ? `FIX ply ${fixed.ply} ${fixed.played}->${fixed.best} (${fixed.loss}%)` : '', (cp/100).toFixed(2));
  }));
  fs.writeFileSync('master_lines.json', JSON.stringify(out));
}

if (job === 'mine') {
  const D = JSON.parse(fs.readFileSync('data/mine_eval.json')); const games = D.games;
  const starts = JSON.parse(fs.readFileSync('data/starts.json'));
  const out = [];
  for (const st of starts) {
    const gs = games.filter(g => g.op === st.op && st.path.every((s, i) => g.ps[i] && g.ps[i].san === s));
    const rec = { W: 0, D: 0, L: 0 }; gs.forEach(g => rec[g.s]++);
    const me = st.op === 'scandi' ? 'b' : st.op === 'english' ? 'w' : (gs.filter(g => g.me === 'b').length >= gs.length / 2 ? 'b' : 'w');
    const c = new Chess(); const mv = []; let offGames = false; let fixes = []; let pathFixed = false;
    const recTxt = `${st.why} Reached in ${gs.length} of your rapid games (you scored +${rec.W} =${rec.D} -${rec.L}).`;
    for (const s of st.path) {
      const fen = c.fen(); const m = new Chess(fen).move(s); const uci = m.from + m.to + (m.promotion || '');
      if (m.color === me) {
        let r = await moveLoss(fen, uci); if (r.loss > THR && r.best !== uci) r = await moveLoss(fen, uci, 20);
        if (r.loss > THR && r.best && r.best !== uci) { const bs = san(fen, r.best); c.move(bs); mv.push({ san: bs, note: `${recTxt} You usually play ${m.san} here. It costs about ${Math.round(r.loss)}% of your winning chances; the proper move is ${bs}.` }); fixes.push({ played: m.san, best: bs, n: gs.length, loss: Math.round(r.loss), path: mv.slice(0, -1).map(x => x.san) }); offGames = true; pathFixed = true; break; }
      }
      c.move(s); mv.push({ san: m.san, note: '' });
    }
    if (!pathFixed) mv[mv.length - 1].note = recTxt;
    let pool_ = gs; const target = Math.max(st.path.length + 12, 20);
    while (mv.length < target && !c.isGameOver()) {
      const fen = c.fen(); const ply = mv.length; const turn = c.turn();
      let choice = null;
      if (!offGames && pool_.length) { const cnt = {}; pool_.forEach(g => { const p = g.ps[ply]; if (p && p.san) cnt[p.san] = (cnt[p.san] || 0) + 1; }); const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0]; if (top && top[1] >= 2) choice = { san: top[0], n: top[1] }; }
      if (choice) {
        const m = new Chess(fen).move(choice.san); const uci = m.from + m.to + (m.promotion || '');
        if (turn === me) {
          let r = await moveLoss(fen, uci);
          if (r.loss > THR && r.best !== uci) r = await moveLoss(fen, uci, 20);
          if (r.loss > THR && r.best !== uci) { const bs = san(fen, r.best); c.move(bs); mv.push({ san: bs, note: `You usually played ${choice.san} here (${choice.n} games). It costs about ${Math.round(r.loss)}% of your winning chances; the proper move is ${bs}.` }); fixes.push({ played: choice.san, best: bs, n: choice.n, loss: Math.round(r.loss), path: mv.slice(0, -1).map(x => x.san) }); offGames = true; continue; }
          c.move(choice.san); mv.push({ san: choice.san, note: choice.n >= 3 && ply === st.path.length + 1 ? `Your usual reply (${choice.n} games), and a good one.` : '' });
        } else {
          const r = await moveLoss(fen, uci);
          c.move(choice.san); mv.push({ san: choice.san, note: r.loss > 12 ? `Your opponents often play this (${choice.n} games), but it is a mistake. Watch how to punish it.` : '' });
        }
        pool_ = pool_.filter(g => g.ps[ply] && g.ps[ply].san === choice.san);
      } else {
        offGames = true; const r = await E(fen); if (!r.lines[0]) break;
        mv.push({ san: c.move({ from: r.best.slice(0,2), to: r.best.slice(2,4), promotion: r.best[4] || 'q' }).san, note: '' });
      }
    }
    if (offGames) { const i = mv.findIndex((x, k) => k > st.path.length && !x.note && k >= mv.length - 6); }
    const last = await E(c.fen(), 14); const cp = last.lines[0] ? last.lines[0].cp : 0;
    out.push({ ...st, as: me, n: gs.length, rec, fixes, pathFixed, end: cp, pgn: fmtPgn(mv), len: mv.length });
    console.log(st.op, st.name.padEnd(40), gs.length, `+${rec.W}=${rec.D}-${rec.L}`, fixes.map(f => `${f.played}->${f.best}`).join(','), (cp/100).toFixed(2));
  }
  fs.writeFileSync('data/mine_lines.json', JSON.stringify(out));
}
P.close();

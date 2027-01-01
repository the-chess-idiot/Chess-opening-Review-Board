// The player's other account, studied the same way the site does it in the browser (scan.js). Adds `export const ALT` to site/mydata.js.
// If its games could not be read this week, last week's result is kept. Never stops the main refresh.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { Chess } from './node_modules/chess.js/dist/esm/chess.js';
import { OPENINGS, compileLine } from './site/openings.js';
import { pool } from './sf.mjs';
const USER = 'HesaplagueTony', load = async p => import(pathToFileURL(path.resolve(p)).href + '?' + Date.now());
let prev = null; try { fs.copyFileSync('data/mydata.prev.js', 'data/mydata.prev.mjs'); prev = (await load('data/mydata.prev.mjs')).ALT || null; } catch (e) { console.log('no earlier result', e.message); }
let alt = null, P = null;
try {
  const { readPgn, gamesOf, buildProfile } = await load(['../scan.js', 'site/scan.js', 'scan.js'].find(f => fs.existsSync(f)));
  const games = gamesOf(readPgn(fs.readFileSync('data/alt.pgn', 'utf8')), USER); if (!games.length) throw new Error('no games found');
  const { MY } = await load('site/mydata.js'); const c = games.reduce((m, g) => { m[g.tc] = (m[g.tc] || 0) + 1; return m; }, {}), cls = c.rapid >= 30 ? 'rapid' : Object.keys(c).sort((a, b) => c[b] - c[a])[0];
  P = await pool(2);
  const analyze = async (fen, depth, multipv) => ({ lines: (await P.eval(fen, depth, multipv)).lines.map(l => ({ pv: l.pv, score: { v: l.cp, mate: l.mate } })) });
  alt = await buildProfile({ user: USER, games, cls, openings: OPENINGS, compileLine, Chess, analyze, also: MY.games || null, old: prev && prev.MY });
  alt.hosted = 1; alt.auto = 1;
  let bad = 0; for (const k in alt.EXTRA) alt.EXTRA[k] = alt.EXTRA[k].filter(l => { const ok = compileLine(Chess, l.pgn).ok; if (!ok) bad++; return ok; });
  console.log(`ALT: ${alt.MY.scanned} ${cls} games of ${USER}, ${Object.values(alt.MY.ops).reduce((a, o) => a + o.mistakes.length, 0)} repeat mistakes, ${Object.values(alt.EXTRA).flat().length} lines, ${bad} dropped`);
} catch (e) { alt = prev; console.log(`ALT: not updated (${e.message}).${prev ? ' Last result kept.' : ''}`); }
finally { if (P) P.close(); }
if (alt) { const f = 'site/mydata.js', s = fs.readFileSync(f, 'utf8').replace(/\nexport const ALT = [^\n]*\n?/, '\n'); fs.writeFileSync(f, s.replace(/\n*$/, '\n') + `export const ALT = ${JSON.stringify(alt).replace(/</g, '\\u003c')};\n`); }
process.exit(0);

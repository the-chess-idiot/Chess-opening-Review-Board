// Step: export the built-in book lines (SAN) from site/openings.js to data/lines.json
import fs from 'node:fs';
import { Chess } from './node_modules/chess.js/dist/esm/chess.js';
import { OPENINGS, compileLine } from './site/openings.js';
const out = []; for (const o of OPENINGS) for (const l of o.lines) { if (l.kind === 'puzzle') continue; const c = compileLine(Chess, l.pgn); if (c.ok) out.push({ op: o.id, id: l.id, name: l.name, as: l.as, san: c.moves.map(m => m.san) }); }
fs.writeFileSync('data/lines.json', JSON.stringify(out)); console.log('book lines', out.length);

// Check every line in site/mydata.js is legal and every puzzle answer belongs to the right side. Exit 1 on any problem.
import { Chess } from './node_modules/chess.js/dist/esm/chess.js';
import { compileLine } from './site/openings.js';
import { EXTRA } from './site/mydata.js';
let bad = 0, n = 0;
for (const ls of Object.values(EXTRA)) for (const l of ls) { n++; const c = compileLine(Chess, l.pgn); if (!c.ok) { bad++; console.log('BAD', l.id, c.error); continue; } if (l.kind === 'puzzle' && (!c.moves[l.puzzleAt] || c.moves[l.puzzleAt].color !== l.as)) { bad++; console.log('PUZZLE SIDE', l.id); } }
console.log(n, 'lines checked,', bad, 'problems'); process.exit(bad ? 1 : 0);

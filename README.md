# Weekly refresh pipeline for the IXXXIXI Review Board

Run by a weekly scheduled task. Steps:
1. Copy every file under `pipeline/` from the artifact into a working folder, and `openings.js` + `mydata.js` into `site/` inside it.
2. `./run.sh` (about 10 minutes): pulls the chess.com games, scans the opening phase of the last 6 months of rapid games with full Stockfish 19 (npm package "stockfish", single-thread build),
   gives every opponent reply seen in 5+ of your games its own branch line (make_gaps.mjs: where no other line covers it), rebuilds the "From your games" lines (weak usual moves replaced by the engine move, confirmed at depth 20) and the
   "Your repeat mistake" puzzles, recomputes the stats and findings, keeps the master-game lines, counts how often each repertoire line comes up in the games (freq.mjs: MY.freq, MY.tree, MY.freqInfo; this drives the "Most met" order, Next up and the Real-game drill in the Openings tab), and checks every line for legality.
3. Publish `site/mydata.js` back to the artifact as `mydata.js` (patch mode; nothing else changes).
`base_starts.json` lists the positions that always get a line; frequent new ones are added automatically.


## Re-checking the built-in book lines (manual, not weekly)
`verify_book.mjs` re-checks every line in `openings.js` against the Lichess Masters database (move by move), the lichess-org/chess-openings ECO dataset (put its a-e.tsv files in `eco/`) and Stockfish 19 (your side's moves and puzzle answers). It writes `data/book_check.json`; the `check` field on each line in `openings.js` comes from it. Last run: Nov 27 2026 (91 lines, 1 move corrected).

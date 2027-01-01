#!/usr/bin/env bash
# Weekly refresh for the IXXXIXI Review Board. Needs site/openings.js and site/mydata.js (downloaded from the artifact).
set -euo pipefail
cd "$(dirname "$0")"
# Exact versions from package-lock.json; --ignore-scripts so no package can run code at install time.
[ -d node_modules/stockfish ] || npm ci --ignore-scripts --no-audit --no-fund --silent >/dev/null
# Hash-checked: pip refuses the download if it is not byte-for-byte the file this repo was tested with.
python3 -c "import chess" 2>/dev/null || pip install -q --require-hashes -r requirements.txt --break-system-packages
mkdir -p data
cp site/mydata.js data/mydata.prev.js
python3 fetch.py
node export_lines.mjs
node analyze_mine.mjs
python3 mine_report.py > data/report.txt
python3 make_starts.py
node make_gaps.mjs
node gen_lines.mjs mine > data/gen.txt
node build_mydata.mjs
node freq.mjs
python3 fetch_alt.py || true
node build_alt.mjs
node verify.mjs
echo "OK: site/mydata.js is ready to publish"

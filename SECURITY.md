# Security

This is a static site (HTML, JavaScript, WebAssembly) plus a weekly GitHub Actions job. It has no server, no accounts and no passwords.

## Reporting a problem

Please report security problems privately through **Security → Report a vulnerability** on this repository (GitHub private vulnerability reporting), not in a public issue.

## What the project does to stay safe

- **Page:** everything from outside (chess.com data, PGN files, imported openings) is escaped before it is shown; links built from data must be `https://`. A Content-Security-Policy limits scripts to this site and network calls to this site and `api.chess.com`.
- **Storage:** the browser only stores your settings, progress and loaded games (localStorage). Nothing secret is stored.
- **Dependencies:** exact versions with a lockfile (`npm ci --ignore-scripts`) and a hash-checked Python package (`pip --require-hashes`). Stockfish 19 is shipped as-is under its GPL-3.0 licence (see STOCKFISH-LICENSE.txt).
- **Automation:** GitHub Actions are pinned to commit SHAs, the token is read-only except for the one job that commits `mydata.js`, and the job runs only on a schedule or by hand.

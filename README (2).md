# IXXXIXI Review Board (app)

Chess game review, opening drills and stats for chess.com player **IXXXIXI**. Stockfish 19 runs on your own device.
Open the site on your phone and add it to your home screen to use it as an app.

* **Engine:** the full Stockfish 19 is the default (downloaded once, 99 MB, then saved on the device).
  Tap **⚡ Optimize** to switch to Stockfish 19 Lite (2 MB, faster, easier on battery) or change the depth.
  If the full engine ever crashes the page, the app switches to Lite by itself.
* **Weekly update:** every Sunday GitHub Actions (`.github/workflows/weekly.yml`) pulls the latest games from the
  chess.com public API, re-scans them with Stockfish and updates `mydata.js`. Run it any time from the Actions tab
  (Weekly refresh → Run workflow).
* **Offline:** after the first visit the app works without a connection (fetching new games needs one).

Stockfish is free software under the GPLv3 (see STOCKFISH-LICENSE.txt). Rules: chess.js. Pieces: Colin M.L. Burnett set.
Opening names: lichess-org/chess-openings. Master-game checks: Lichess Masters database. Not affiliated with Chess.com.

## Privacy

This repository is public. It contains only public chess.com data for IXXXIXI (games, ratings, opponents' public usernames)
and statistics made from it. The app stores your settings and progress in your own browser; nothing is sent anywhere except
requests to the chess.com public API: when you press "Fetch my recent chess.com games", and once a week when you open the app, to update the second account (HesaplagueTony).

## Setting up the repo safely (one time)

1. Settings → Pages: deploy from the `main` branch, root folder, and tick **Enforce HTTPS**.
2. Settings → Code security: turn on **Secret scanning**, **Push protection**, **Dependabot alerts** and **Private vulnerability reporting**.
3. Settings → Actions → General → Workflow permissions: keep **Read repository contents** (the weekly job asks for write access on its own).
4. Never put tokens, passwords or API keys in any file here. The weekly job needs none.

See SECURITY.md for how to report a problem.

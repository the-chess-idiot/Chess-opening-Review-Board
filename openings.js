// Opening theory for the Review Board. Lines are PGN-style text: "1. c4 {idea} e5 {idea} ..." so the same
// format is used for built-in lines and for openings you add through the "Add opening" protocol.
// Each line lists the source ids it was checked against (see SOURCES); "eng" is a Stockfish check of the final
// position (White's point of view) where it matters. Every line is replayed through chess.js when the page
// loads; a line with an illegal move is dropped, not shown.

export const SOURCES = [
  { id: 1, tier: 'B', name: 'Wikipedia: English Opening', url: 'https://en.wikipedia.org/wiki/English_Opening' },
  { id: 2, tier: 'B', name: 'Wikipedia: Scandinavian Defense', url: 'https://en.wikipedia.org/wiki/Scandinavian_Defense' },
  { id: 3, tier: 'B', name: "Wikipedia: Queen's Gambit Accepted", url: 'https://en.wikipedia.org/wiki/Queen%27s_Gambit_Accepted' },
  { id: 4, tier: 'B', name: 'Wikipedia: Colle System', url: 'https://en.wikipedia.org/wiki/Colle_System' },
  { id: 5, tier: 'B', name: "Wikipedia: Queen's Gambit Declined (incl. Cambridge Springs, Elephant Trap, Lasker, Ragozin)", url: 'https://en.wikipedia.org/wiki/Queen%27s_Gambit_Declined' },
  { id: 6, tier: 'B', name: 'Wikipedia: ECO list / openings named after people', url: 'https://en.wikipedia.org/wiki/List_of_chess_openings' },
  { id: 7, tier: 'B', name: "ChessBase Learn: Scandinavian, Slav, QGA and QGD pages", url: 'https://learn.chessbase.com/en/page/slav-defence' },
  { id: 8, tier: 'B', name: 'Chess.com Openings: English, Slav, London, Tarrasch, Scandinavian', url: 'https://www.chess.com/openings/english-opening' },
  { id: 9, tier: 'B', name: '365Chess opening guides: London, Scandinavian, English (A10), QGD', url: 'https://www.365chess.com/eco/London-System' },
  { id: 10, tier: 'B', name: 'New in Chess / Everyman / Gambit book contents and samples (English, QGD, Scandinavian, Smerdon)', url: 'https://www.newinchess.com/media/wysiwyg/product_pdf/7743.pdf' },
  { id: 13, tier: 'B', name: 'Exeter Chess Club: The Colle System / Ideas behind the English', url: 'https://exeterchessclub.org.uk/node/803' },
  { id: 15, tier: 'B', name: 'Wikipedia: Tarrasch and Semi-Tarrasch Defense', url: 'https://en.wikipedia.org/wiki/Tarrasch_Defense' },
  { id: 16, tier: 'B', name: 'Wikipedia: Albin Countergambit and Lasker Trap', url: 'https://en.wikipedia.org/wiki/Albin_Countergambit,_Lasker_Trap' },
  { id: 17, tier: 'B', name: 'Wikipedia: Catalan Opening', url: 'https://en.wikipedia.org/wiki/Catalan_Opening' },
  { id: 18, tier: 'B', name: 'Wikibooks: Chess Opening Theory (1.c4, 1.e4 d5, 1.d4 d5 trees)', url: 'https://en.wikibooks.org/wiki/Chess_Opening_Theory/1._c4' },
  { id: 19, tier: 'B', name: 'Wikipedia: Blackmar-Diemer Gambit; NZ Chess Magazine Oct 2018', url: 'https://en.wikipedia.org/wiki/Blackmar%E2%80%93Diemer_Gambit' },
  { id: 23, tier: 'A', name: 'PGN Mentor master game database (game records, by opening)', url: 'https://www.pgnmentor.com/files.html' },
  { id: 24, tier: 'A', name: 'Chess.com public API: your games and stats (IXXXIXI)', url: 'https://api.chess.com/pub/player/ixxxixi/stats' },
  { id: 25, tier: 'B', name: 'Soszynski, M. Scandinavian Defence: Winning with 2...Nf6 (MarekMedia, rev. 2023)', url: 'https://masterinchess.com/Media/2024/07/Scandinavian%20Defence%20Winning%20with%202.%20nf6.pdf' },
  { id: 27, tier: 'B', name: 'Chess.com: The Icelandic Gambit by GM Arun and GM Magesh', url: 'https://www.chess.com/article/the-icelandic-gambit-by-arun-and-magesh2' },
  { id: 28, tier: 'A', name: 'Lichess Masters database: over-the-board games, both players rated 2200+ (about 2.7 million games), queried move by move on Nov 27 2026', url: 'https://lichess.org/analysis#explorer' },
  { id: 29, tier: 'A', name: 'lichess-org/chess-openings: ECO codes and standard opening names (open dataset)', url: 'https://github.com/lichess-org/chess-openings' },
  { id: 30, tier: 'A', name: 'Stockfish 19 check of every move of your side (depth 16, depth 20 where a move looked weak) and every puzzle answer', url: 'https://stockfishchess.org/' },
];

export const OPENINGS = [
  // =========================================================================================== ENGLISH
  {
    id: 'english', name: 'English Opening', short: '1.c4', side: 'w',
    blurb: 'A flank opening. White fights for d5 from the side and keeps the center flexible. Black\'s main replies: 1...e5 (Reversed Sicilian), 1...c5 (Symmetrical), 1...Nf6 (Anglo-Indian), and 1...e6, 1...c6, 1...f5, 1...d5 or 1...b6.',
    plans: {
      you: ['Control d5 with Nc3, Bg2 and the c4 pawn.', 'Fianchetto (g3, Bg2) and castle short.', 'Gain queenside space with a3, Rb1 and b4, or play d3 and e4 (Botvinnik setup).', 'Transpose when it suits you: many lines turn into Queen\'s Gambit, Catalan or King\'s Indian structures.'],
      opp: ['Take the center with ...e5, then ...d5 or a ...g6 setup.', 'Mirror with ...c5 and build the Hedgehog (a6, b6, d6, e6), or break with ...d5.', 'Hit the center fast with ...Nf6, ...e6 and ...c5 against an early e4 (Mikenas).'],
    },
    mistakes: [
      'Moving the same piece twice before the king is safe.',
      'Allowing ...d5 for free when Nc3 or Nf3 is misplaced.',
      'Playing f4 or e4 too early without finishing development.',
      'In the Four Knights, playing Nd5 too casually: it can run into ...e4 with tempo.',
      'Treating the opening as quiet: the Reversed Sicilian and Mikenas lines get sharp.',
    ],
    src: [1, 8, 10, 18],
    lines: [
      // 1...e5
      { id: 'en-four', group: 'Reversed Sicilian (1...e5)', name: 'Four Knights: 4.g3 d5 (main line)', as: 'w', check: {"md": 18, "n": 2143, "plies": 18, "eco": "A29", "ecoName": "English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with Nb6", "eng": "ok"}, src: [1, 8, 28, 29, 30],
        summary: 'The main test of 1.c4 e5. Black strikes at d5, White uses the long diagonal and queenside space.',
        pgn: `1. c4 {Claims d5 from the flank without committing a center pawn.} e5 {A Sicilian with colors reversed, and you are a move ahead.}
2. Nc3 {A second attacker on d5.} Nf6 3. Nf3 {Develops and stops ...e4 ideas.} Nc6
4. g3 {Prepares Bg2 to press d5 and b7.} d5 {The main test.} 5. cxd5 Nxd5 6. Bg2 {The bishop eyes the d5 knight.} Nb6 {The knight retreats but keeps an eye on c4.}
7. O-O Be7 8. a3 {Prepares b4: queenside space is your main plan.} O-O 9. b4 {A reversed Sicilian with the extra move. Next: Rb1, d3, Bb2.} Be6` },
      { id: 'en-four-bb4', group: 'Reversed Sicilian (1...e5)', name: 'Four Knights with ...Bb4 and ...e4', as: 'w', check: {"md": 14, "n": 310, "plies": 14, "eco": "A29", "ecoName": "English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, Delayed .. Nc6", "eng": "ok"}, src: [10, 28, 29, 30],
        summary: 'Black pins the c3 knight and plays ...e4 to chase the f3 knight.',
        pgn: `1. c4 e5 2. Nc3 Nf6 3. g3 Bb4 {Pins the knight and prepares ...e4.} 4. Bg2 O-O 5. Nf3 Re8 6. O-O e4 {Kicks the knight.} 7. Nd4 {The knight jumps to the center.} Nc6 {Black hits d4 at once. White usually answers with Nc2 or Nxc6 and keeps the bishop pair ideas.}` },
      { id: 'en-quiet', group: 'Reversed Sicilian (1...e5)', name: 'Four Knights, quiet: 4.e3 Bb4 5.Qc2', as: 'w', check: {"md": 12, "n": 519, "plies": 12, "eco": "A28", "ecoName": "English Opening: King's English Variation, Four Knights Variation, Quiet Line", "eng": "ok"}, src: [28, 29, 30],
        summary: 'A calmer way to meet 1...e5 that avoids the sharpest fianchetto lines.',
        pgn: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. e3 {Solid: prepares d4 or d3.} Bb4 5. Qc2 {Recaptures on c3 with the queen if needed.} O-O 6. Nd5 {Trades off the pinning bishop's target and discourages ...e4 tricks.} Re8` },
      { id: 'en-4d4', group: 'Reversed Sicilian (1...e5)', name: 'Four Knights, open: 4.d4 exd4 5.Nxd4', as: 'w', check: {"md": 16, "n": 104, "plies": 16, "eco": "A28", "ecoName": "English Opening: King's English Variation, Four Knights Variation", "eng": "ok"}, src: [28, 29, 30],
        summary: 'A reversed Scotch: open lines and quick piece play.',
        pgn: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. d4 {Opens the center at once.} exd4 5. Nxd4 Bb4 {Pins c3 again.} 6. Bg5 h6 7. Bh4 Bxc3+ 8. bxc3 Ne5 {Black has given the bishop pair for a better structure and targets c4.}` },
      { id: 'en-bremen', group: 'Reversed Sicilian (1...e5)', name: 'Bremen / Reversed Dragon: 3.g3 d5', as: 'w', check: {"md": 17, "n": 2504, "plies": 17, "eco": "A22", "ecoName": "English Opening: King's English Variation, Two Knights Variation, Reversed Dragon", "eng": "ok"}, src: [10, 9, 28, 29, 30],
        summary: 'A Dragon with colors reversed and an extra move for White.',
        pgn: `1. c4 e5 2. Nc3 Nf6 3. g3 {The Bremen System: fianchetto before Nf3.} d5 {The Reversed Dragon.} 4. cxd5 Nxd5 5. Bg2 Nb6 6. Nf3 Nc6 7. O-O Be7 8. a3 O-O 9. b4 {Same plan as in the Four Knights: queenside space with a3 and b4.}` },
      { id: 'en-keres', group: 'Reversed Sicilian (1...e5)', name: 'Bremen, Keres: 3...c6', as: 'w', check: {"md": 10, "n": 108, "plies": 10, "eco": "A23", "ecoName": "English Opening: King's English Variation, Two Knights Variation, Keres Variation", "eng": "ok"}, src: [6, 28, 29, 30],
        summary: 'Black builds a big center with ...c6 and ...d5.',
        pgn: `1. c4 e5 2. Nc3 Nf6 3. g3 c6 {Prepares ...d5 with a pawn recapture.} 4. Bg2 d5 5. cxd5 cxd5 {Black has pawns on d5 and e5; White targets them with d4 breaks, Qb3 and Bg5 ideas.}` },
      { id: 'en-botv', group: 'Reversed Sicilian (1...e5)', name: 'Closed System and Botvinnik setup', as: 'w', check: {"md": 11, "n": 515, "plies": 11, "eco": "A26", "ecoName": "English Opening: King's English Variation, Botvinnik System", "eng": "ok"}, src: [6, 28, 29, 30],
        summary: 'A "reversed Closed Sicilian". Space and a long game.',
        pgn: `1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 {Keeps the center solid and prepares e4.} d6 6. e4 {The Botvinnik setup: c4, d3 and e4 grip d5 and f5. Plans: Nge2, O-O, f4 or a3 and Rb1.}` },
      // 1...c5
      { id: 'en-sym4', group: 'Symmetrical (1...c5)', name: 'Symmetrical Four Knights: 4.g3 d5', as: 'w', check: {"md": 12, "n": 1945, "plies": 12, "eco": "A35", "ecoName": "English Opening: Symmetrical Variation, Four Knights Variation", "eng": "ok"}, src: [1, 8, 18, 28, 29, 30],
        summary: 'Both sides mirror each other. The first player to break symmetry usually decides the game.',
        pgn: `1. c4 c5 2. Nf3 Nf6 3. Nc3 Nc6 4. g3 d5 {Black breaks in the center.} 5. cxd5 Nxd5 6. Bg2 {The long diagonal presses on d5 and b7.} Nc7 {The knight heads for e6. White plays O-O and d3, or a3 and Rb1.}` },
      { id: 'en-symd4', group: 'Symmetrical (1...c5)', name: 'Symmetrical, open: 3.d4 cxd4 4.Nxd4 e6', as: 'w', check: {"md": 12, "n": 1228, "plies": 12, "eco": "A30", "ecoName": "English Opening: Symmetrical Variation", "eng": "ok"}, src: [6, 28, 29, 30],
        summary: 'White breaks symmetry at once and gets a Sicilian-like open center.',
        pgn: `1. c4 c5 2. Nf3 Nf6 3. d4 {Breaks symmetry: a reversed open Sicilian.} cxd4 4. Nxd4 e6 5. Nc3 Nc6 6. g3 Qb6 {The Geller line: hits the d4 knight and b2. White usually retreats Nb3 and develops Bg2.}` },
      { id: 'en-symbotv', group: 'Symmetrical (1...c5)', name: 'Botvinnik setup vs 1...c5', as: 'w', check: {"md": 15, "n": 1094, "plies": 15, "eco": "A36", "ecoName": "English Opening: Symmetrical Variation, Two Knights, Fianchetto Variation", "eng": "ok"}, src: [9, 10, 28, 29, 30],
        summary: 'Same pawn shape as against 1...e5: c4, e4, d3 with a fianchetto.',
        pgn: `1. c4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. e4 {Grabs d5 with pawns.} Nf6 6. Nge2 O-O 7. O-O d6 8. d3 {Plans: f4 and a kingside push, or a3, Rb1 and b4.}` },
      { id: 'en-hedge', group: 'Symmetrical (1...c5)', name: 'Hedgehog setup (what Black builds)', as: 'w', check: {"md": 18, "n": 46, "plies": 18, "eco": "A30", "ecoName": "English Opening: Symmetrical Variation", "eng": "ok"}, src: [28, 29, 30],
        summary: 'Black keeps pawns on a6, b6, d6, e6 and waits to break with ...b5 or ...d5.',
        pgn: `1. c4 c5 2. Nf3 Nf6 3. g3 b6 4. Bg2 Bb7 5. O-O e6 6. Nc3 Be7 7. d4 {Opens the center while you are better developed.} cxd4 8. Qxd4 d6 9. e4 {Takes space. Watch the ...b5 and ...d5 breaks.} a6` },
      { id: 'en-ultra', group: 'Symmetrical (1...c5)', name: 'Ultra-symmetrical: double fianchetto', as: 'w', check: {"md": 18, "n": 39, "plies": 18, "eco": "A37", "ecoName": "English Opening: Symmetrical Variation, Three Knights, Fianchetto Variation", "eng": "ok"}, src: [28, 29, 30],
        summary: 'A maneuvering race: whoever pushes b4 or ...b5 first at the right moment gets the better version.',
        pgn: `1. c4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. Nf3 Nf6 6. O-O O-O 7. d3 d6 8. Rb1 {Prepares b4.} Rb8 9. a3 a6` },
      // 1...Nf6
      { id: 'en-mikenas', group: 'Anglo-Indian (1...Nf6)', name: 'Mikenas-Carls: 3.e4 c5 4.e5 Ng8', as: 'w', check: {"md": 22, "n": 309, "plies": 22, "eco": "A17", "ecoName": "English Opening: Anglo-Indian Defense, Hedgehog System", "eng": "ok"}, src: [1, 28, 29, 30],
        summary: 'White grabs the center with c4 and e4. Sharp and direct.',
        pgn: `1. c4 Nf6 2. Nc3 e6 3. e4 {The Mikenas-Carls: both center pawns forward.} c5 4. e5 Ng8 {The knight goes back home; Black will undermine e5.} 5. Nf3 Nc6 6. d4 cxd4 7. Nxd4 Nxe5 {Black grabs the pawn.} 8. Ndb5 a6 9. Nd6+ Bxd6 10. Qxd6 {White has the bishop pair and dark-square pressure for the pawn.} f6 11. Be3 Ne7` },
      { id: 'en-mikenas-d5', group: 'Anglo-Indian (1...Nf6)', name: 'Mikenas-Carls: 3...d5 4.e5 d4', as: 'w', check: {"md": 12, "n": 1362, "plies": 12, "eco": "A17", "ecoName": "English Opening: Anglo-Indian Defense, Hedgehog System", "eng": "ok"}, src: [28, 29, 30],
        summary: 'A forcing line that leads to a balanced, unbalanced structure.',
        pgn: `1. c4 Nf6 2. Nc3 e6 3. e4 d5 4. e5 d4 5. exf6 dxc3 6. bxc3 Qxf6 {Material is level. White has the center pawns, Black has quick development.}` },
      { id: 'en-nimzo', group: 'Anglo-Indian (1...Nf6)', name: 'Nimzo-English: 3.Nf3 Bb4 4.Qc2', as: 'w', check: {"md": 11, "n": 1529, "plies": 11, "eco": "A17", "ecoName": "English Opening: Anglo-Indian Defense, Nimzo-English", "eng": "ok"}, src: [9, 10, 28, 29, 30],
        summary: 'Black pins the knight like a Nimzo-Indian. 4.Qc2 keeps the structure intact.',
        pgn: `1. c4 Nf6 2. Nc3 e6 3. Nf3 Bb4 4. Qc2 {Recapture on c3 with the queen.} O-O 5. a3 Bxc3 6. Qxc3 {White has the bishop pair; Black plays ...b6 and ...d6 or ...d5.}` },
      { id: 'en-grunfeld', group: 'Anglo-Indian (1...Nf6)', name: 'Anglo-Grunfeld: 2...d5 3.cxd5 Nxd5 4.g3', as: 'w', check: {"md": 16, "n": 261, "plies": 16, "eco": "A16", "ecoName": "English Opening: Anglo-Indian Defense, Anglo-Grünfeld Variation", "eng": "ok"}, src: [28, 29, 30],
        summary: 'Black plays a Grunfeld setup; White pressures the long diagonal.',
        pgn: `1. c4 Nf6 2. Nc3 d5 3. cxd5 Nxd5 4. g3 g6 5. Bg2 Nb6 {The Czech line: the knight leaves the diagonal.} 6. d3 Bg7 7. Nf3 O-O 8. O-O Nc6 {Plans: Be3, Rc1, Qd2 for White; ...e5 for Black.}` },
      { id: 'en-kid', group: 'Anglo-Indian (1...Nf6)', name: 'King\'s Indian setup: 2...g6 3.e4', as: 'w', check: {"md": 10, "n": 43547, "plies": 10, "eco": "A16", "ecoName": "English Opening: Anglo-Indian Defense, Queen's Knight Variation", "eng": "ok"}, src: [9, 18, 28, 29, 30],
        summary: 'Transposes to a King\'s Indian Defense. Know it, or play 3.g3 to stay English.',
        pgn: `1. c4 Nf6 2. Nc3 g6 3. e4 d6 4. d4 Bg7 5. Nf3 O-O {A main-line King's Indian. If you want to avoid it, play g3 and Bg2 instead of e4.}` },
      // Others
      { id: 'en-aginc', group: 'Other replies', name: 'Agincourt / Neo-Catalan: 1...e6 2.Nf3 d5 3.g3', as: 'w', check: {"md": 12, "n": 2435, "plies": 12, "eco": "A14", "ecoName": "English Opening: Agincourt Defense, Neo-Catalan Declined", "eng": "ok"}, src: [6, 18, 28, 29, 30],
        summary: 'Black plays a QGD setup; White fianchettos and keeps the English character.',
        pgn: `1. c4 e6 2. Nf3 d5 3. g3 Nf6 4. Bg2 Be7 5. O-O O-O 6. b3 {Double fianchetto: Bb2 next.} c5` },
      { id: 'en-slav', group: 'Other replies', name: 'Anglo-Slav: 1...c6 2.Nf3 d5 3.g3', as: 'w', check: {"md": 10, "n": 1183, "plies": 10, "eco": "A11", "ecoName": "Réti Opening: Anglo-Slav Variation, with g3", "eng": "ok"}, src: [18, 28, 29, 30],
        summary: 'Black plays Slav-style; White can let c4 go and regain it later.',
        pgn: `1. c4 c6 2. Nf3 d5 3. g3 Nf6 4. Bg2 dxc4 5. O-O Nbd7 {Black tries to hold c4 with ...Nb6. White plays Qc2 or Na3 to win it back.}` },
      { id: 'en-caro', group: 'Other replies', name: 'Caro-Kann setup: 1...c6 2.e4 d5', as: 'w', check: {"md": 10, "n": 2575, "plies": 10, "eco": "A11", "ecoName": "English Opening: Caro-Kann Defensive System", "eng": "ok"}, src: [9, 6, 28, 29, 30],
        summary: 'White goes for an open game with an isolated-pawn-free center.',
        pgn: `1. c4 c6 2. e4 d5 3. exd5 cxd5 4. cxd5 Nf6 5. Nc3 Nxd5 {A Panov-like open position. White develops with Nf3, Bc4 or d4.}` },
      { id: 'en-dutch', group: 'Other replies', name: 'Anglo-Dutch: 1...f5', as: 'w', check: {"md": 10, "n": 792, "plies": 10, "eco": "A10", "ecoName": "English Opening: Anglo-Dutch Defense", "eng": "ok"}, src: [18, 9, 28, 29, 30],
        summary: 'Black plays a Dutch. Fianchetto and aim for an e4 break later.',
        pgn: `1. c4 f5 2. Nf3 Nf6 3. g3 g6 4. Bg2 Bg7 5. O-O O-O {A Leningrad Dutch structure. White plays Nc3, d3 and e4 or d4.}` },
      { id: 'en-scandi', group: 'Other replies', name: 'Anglo-Scandinavian: 1...d5', as: 'w', check: {"md": 5, "n": 17, "plies": 8, "eco": "A10", "ecoName": "English Opening: Anglo-Scandinavian Defense", "eng": "ok"}, src: [9, 18, 28, 29, 30],
        summary: 'Black copies the Scandinavian. The queen gets chased and White grabs the center.',
        pgn: `1. c4 d5 2. cxd5 Qxd5 3. Nc3 {Attack the queen with tempo.} Qd8 4. d4 Nf6 {White has the center; play e4 when it is safe.}` },
      { id: 'en-defence', group: 'Other replies', name: 'English Defence: 1...b6', as: 'w', check: {"md": 6, "n": 1201, "plies": 6, "eco": "A10", "ecoName": "English Opening", "eng": "ok"}, src: [18, 28, 29, 30],
        summary: 'Black allows a big center and attacks it with pieces.',
        pgn: `1. c4 b6 2. d4 e6 3. e4 Bb7 {The bishop hits e4. Defend it with Nc3 or Bd3 and keep the center.}` },
    ],
  },
  // ===================================================================================== SCANDINAVIAN (MODERN 2...Nf6)
  {
    id: 'scandi', name: 'Scandinavian Defense: Modern (2...Nf6)', short: '1.e4 d5 2.exd5 Nf6', side: 'b',
    blurb: 'Black challenges e4 and, after 2.exd5, recaptures with the knight instead of the queen (2...Nf6), so White cannot gain time with Nc3. Includes the Portuguese Gambit (3.d4 Bg4), the Icelandic Gambit (3.c4 e6), and answers to 3.Bb5+, 3.Nf3 and 3.Nc3. White can also avoid it with 2.e5, 2.Nc3 or the 2.d4 gambit.',
    plans: {
      you: ['Recapture on d5 with the knight, not the queen: your queen stays safe at home.', 'After 3.d4 choose: solid with ...Nxd5 and ...Bf5, or sharp with the Portuguese 3...Bg4.', 'In the gambits (Portuguese, Icelandic) develop fast, castle long, and use the open e- and d-files against the white king.', 'Aim pieces at d4 (...Nc6, ...Bg4, ...Bg7) and at c2 (...Bf5, ...Nb4).'],
      opp: ['Give the pawn back with 3.d4 and use c4 to kick the knight and build a big center.', 'Try to keep the pawn with c4 or Bb5+, or meet the Portuguese with f3 and g4 to chase the bishop.'],
    },
    mistakes: [
      'Recapturing 2...Qxd5 out of habit: that is the classical line, not this repertoire.',
      'Playing 4...Nb4? after 3.d4 Nxd5 4.c4: the knight gets kicked by a3 and White takes the center.',
      'Retreating 5...Bg6 after 4.f3 Bf5 5.g4: 5...Bc8 is safer.',
      'Grabbing back the pawn too early in the gambits instead of developing (6...Nc6!, not 6...fxe6, in the Banker).',
      'Playing 4...e6?? after 4.Be2 in the Portuguese: just take 4...Bxe2 first, or the bishop on g4 is lost.',
    ],
    src: [2, 8, 9, 10, 18, 25, 27],
    lines: [
      // 3.d4 Nxd5 (Marshall)
      { id: 'scm-nf3bf5', group: '3.d4 Nxd5 (Marshall)', name: '4.Nf3 Bf5 5.Bd3 Bxd3 (main line)', as: 'b', check: {"md": 20, "n": 6, "plies": 20, "eco": "B01", "ecoName": "Scandinavian Defense: Marshall Variation", "eng": "ok"}, src: [2, 25, 18, 28, 29, 30],
        summary: 'The main line of 3.d4. Trade the light bishops and build a solid Caro-Kann-style position. Engine check: White about +0.7, normal for an opening edge.',
        pgn: `1. e4 d5 2. exd5 Nf6 {Do not take back with the queen yet: the knight will recapture, so Nc3 cannot gain a tempo on your queen.} 3. d4 {White's most common reply: give the pawn back and take the center.} Nxd5 4. Nf3 Bf5 {Develop the light bishop before ...e6, Caro-Kann style.} 5. Bd3 Bxd3 {Trade White's best attacking bishop.} 6. Qxd3 e6 7. O-O Nd7 8. c4 N5f6 {Retreat toward f6, where the knight guards the king.} 9. Nc3 Be7 10. Bf4 O-O {A solid, level position. Plan: ...c6, ...Qa5 or ...Qc7, and ...Rfd8.}` },
      { id: 'scm-c4nb6', group: '3.d4 Nxd5 (Marshall)', name: '4.c4 Nb6 5.Nf3 g6 (fianchetto)', as: 'b', check: {"md": 16, "n": 223, "plies": 16, "eco": "B01", "ecoName": "Scandinavian Defense: Marshall Variation", "eng": "ok"}, src: [2, 9, 28, 29, 30],
        summary: 'White grabs space with c4; Black fianchettoes and hits d4. Engine check: White keeps about +0.9, so play actively against d4.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. c4 {Kicks the knight and builds a big center.} Nb6 {The most active retreat: the knight hits c4 and d5.} 5. Nf3 g6 {The bishop on g7 will pressure d4.} 6. Nc3 Bg7 7. Be3 O-O 8. h3 Nc6 {Black attacks d4 with knight and bishop. Next: ...e5 or ...Bf5 and ...Rd8.}` },
      { id: 'scm-c4nf6', group: '3.d4 Nxd5 (Marshall)', name: '4.c4 Nf6 5.Nc3 e6 (Marshall Retreat)', as: 'b', check: {"md": 15, "n": 5, "plies": 16, "eco": "B01", "ecoName": "Scandinavian Defense: Marshall Variation", "eng": "ok"}, src: [2, 25, 28, 29, 30],
        summary: 'The quiet retreat. Solid, but White has more space. Engine check: White about +0.9.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. c4 Nf6 {Back to f6: the safest square. Tartakower called it the soundest retreat.} 5. Nc3 e6 6. Nf3 Be7 7. Bd3 O-O 8. O-O b6 {Black sets up a Queen's Gambit-style position. White has more space; Black is solid. Plan: ...Bb7, ...c5 to hit d4.}` },
      { id: 'scm-bg4c5', group: '3.d4 Nxd5 (Marshall)', name: '4.Nf3 Bg4 5.c4 Nb6 6.c5 N6d7!', as: 'b', check: {"md": 14, "n": 97, "plies": 17, "eco": "B01", "ecoName": "Scandinavian Defense: Modern Variation, Gipslis Variation", "eng": "ok"}, src: [2, 18, 28, 29, 30],
        summary: 'A sharp sideline. Know 6...N6d7 (see the puzzle). Engine check: 7.Bc4 is not White\'s best; with best play after 6.c5 White is about +1, so 4...Bf5 is the safer move order.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. Nf3 Bg4 5. c4 Nb6 6. c5 {Sharp: White kicks the knight again.} N6d7 {The right square. 6...Nd5? runs into 7.Qb3, hitting b7 and the knight.} 7. Bc4 e6 8. Qb3 Bxf3 9. gxf3 {White has the bishop pair but a broken kingside. Black plays ...Nc6 and ...Qh4 or ...Be7 and castles.}` },
      { id: 'scm-kiel', group: '3.d4 Nxd5 (Marshall)', name: 'Warning: 4.c4 Nb4? (Kiel) 5.a3', as: 'b', check: {"md": 10, "n": 12, "plies": 16, "eco": "B01", "ecoName": "Scandinavian Defense: Kiel Variation", "eng": "warn", "engNote": "Stockfish confirms the warning: 4...Nb4 gives away about 8% of your winning chances (4...Nf6 is best)."}, src: [2, 18, 28, 29, 30],
        summary: 'A trap to avoid. The knight on b4 gets kicked and White takes over the center. Engine check: White about +0.6 and much easier to play.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. c4 Nb4? {Looks aggressive, but the knight is loose on b4.} 5. a3 N4c6 6. d5 Ne5 7. Bf4 Ng6 8. Bg3 e5 {White has a big space advantage. Do not play 4...Nb4: retreat to b6 or f6 instead.}` },
      // Portuguese Gambit (3.d4 Bg4)
      { id: 'scp-banker', group: 'Portuguese Gambit (3.d4 Bg4)', name: '4.f3 Bf5 5.c4 e6 (Banker)', as: 'b', check: {"md": 14, "n": 14, "plies": 18, "eco": "B01", "ecoName": "Scandinavian Defense: Portuguese Gambit, Banker Variation", "eng": "ok"}, src: [10, 28, 29, 30],
        summary: 'The Portuguese main line. You give one or two pawns for a big lead in development. Engine check: White about +0.7, but very hard to play for White at club level.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Bg4 {The Portuguese: pin first and leave the d5 pawn for later.} 4. f3 {The critical answer: kick the bishop.} Bf5 {Stay active, aiming at c2 and b1.} 5. c4 {White holds the extra pawn.} e6 {The gambit: open lines for fast development.} 6. dxe6 Nc6 {Do not recapture! Develop instead. Black gives a second pawn for a big lead.} 7. Be3 Qe7 {Hits e6 and lines up on the e-file.} 8. exf7+ Kxf7 9. Kf2 Re8 {Every Black piece is active: ...Bb4 or ...Qd7 and ...Rxe3 tricks against the king on f2.}` },
      { id: 'scp-jadoul', group: 'Portuguese Gambit (3.d4 Bg4)', name: '4.f3 Bf5 5.Bb5+ Nbd7 6.c4 (Jadoul)', as: 'b', check: {"md": 15, "n": 23, "plies": 18, "eco": "B01", "ecoName": "Scandinavian Defense: Portuguese Gambit, Jadoul Variation", "eng": "ok"}, src: [2, 10, 28, 29, 30],
        summary: 'White checks first, then plays c4. Black opens the queenside with ...a6 and ...b5. Engine check: about equal (Black -0.4 for White).',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3 Bf5 5. Bb5+ {The normal continuation: check first, then c4.} Nbd7 6. c4 a6 {Question the bishop right away.} 7. Ba4 b5 {Black gambits more pawns to rip open the queenside.} 8. cxb5 Nb6 9. Bb3 axb5 {Black has open files on the queenside and will win back d5. Next: ...Nbxd5 or ...e6.}` },
      { id: 'scp-g4', group: 'Portuguese Gambit (3.d4 Bg4)', name: 'Warning: 4.f3 Bf5 5.g4 (Correspondence Refutation)', as: 'b', check: {"md": 10, "n": 5, "plies": 15, "eco": "B01", "ecoName": "Scandinavian Defense: Portuguese Gambit, Correspondence Refutation", "eng": "ok"}, src: [10, 28, 29, 30],
        summary: 'The most testing answer to the Portuguese. Retreat to c8 and develop calmly. Engine check: White about +0.3 at the end, but the ...Bg6 lines are much worse for Black.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3 Bf5 5. g4 {White's most testing move: chase the bishop and grab space.} Bc8 {Strong players consider the retreat to c8 the safest. 5...Bg6 6.c4 c6 7.Nc3 cxd5 8.g5 is dangerous for Black.} 6. c4 c6 7. Nc3 cxd5 8. c5 {Engine check: White is better here (about +1.5). If your opponent knows 5.g4, play solidly and develop: ...e6, ...Nc6, ...Be7.}` },
      { id: 'scp-wuss', group: 'Portuguese Gambit (3.d4 Bg4)', name: '4.Be2 Bxe2 5.Qxe2 Qxd5 (Wuss)', as: 'b', check: {"md": 20, "n": 5, "plies": 20, "eco": "B01", "ecoName": "Scandinavian Defense: Portuguese Gambit, Wuss Variation", "eng": "ok"}, src: [10, 28, 29, 30],
        summary: 'White trades bishops and gives the pawn back. Castle long and attack. Engine check: White about +0.3, a normal game.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. Be2 {White simply offers the bishop trade.} Bxe2 5. Qxe2 Qxd5 {Black wins the pawn back at once.} 6. Nf3 e6 7. O-O Bd6 {7.c4! is White's only real try.} 8. c4 Qh5 9. Nc3 Nc6 10. h3 O-O-O {Opposite-side castling: Black attacks with ...g5-g4 on the kingside.}` },
      { id: 'scp-nf3', fixed: true, group: 'Portuguese Gambit (3.d4 Bg4)', name: '4.Nf3 Qxd5 5.Be2 Nc6 (Classical)', as: 'b', check: {"md": 13, "n": 11, "plies": 16, "eco": "B01", "ecoName": "Scandinavian Defense: Portuguese Gambit, Classical Variation", "eng": "fixed", "engNote": "Corrected: the old 7...e6 (2 master games) gave away about 9% of your winning chances. Stockfish 19 at depth 22 prefers 7...h5."}, src: [8, 28, 29, 30],
        summary: 'White just develops. You win the pawn back and castle long against d4. Engine check: about equal (White +0.3) with the corrected 7...h5.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. Nf3 Qxd5 {The pawn comes back with no tempo lost.} 5. Be2 Nc6 6. O-O O-O-O {All Black pieces hit d4.} 7. c3 h5 {Corrected by Stockfish: the old 7...e6 gave White a lasting edge. ...h5 keeps the bishop on g4 and eyes ...h4.} 8. Nbd2 e5 {Strikes at d4 at once.} 9. c4 Qd7 {Engine line: about equal (White +0.3).}` },
      // 3.c4 (White keeps the pawn)
      { id: 'sci-icelandic', group: '3.c4 (White keeps the pawn)', name: 'Icelandic Gambit: 3...e6 4.dxe6 Bxe6 5.Nf3 Qe7', as: 'b', check: {"md": 13, "n": 29, "plies": 14, "eco": "B01", "ecoName": "Scandinavian Defense: Icelandic-Palme Gambit", "eng": "ok"}, src: [10, 2, 27, 28, 29, 30],
        summary: 'If White holds the pawn with c4, gambit with ...e6. Engine check: White about +0.6 with a pawn more, but Black has lots of play.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. c4 {White tries to keep the extra pawn.} e6 {The Icelandic Gambit.} 4. dxe6 Bxe6 {Black has two pieces out already.} 5. Nf3 {The most critical move.} Qe7 {Pins along the e-file: White's king cannot castle easily.} 6. Qe2 Nc6 7. d4 Bf5 {Excellent compensation: ...O-O-O and ...Nb4 ideas against c2.}` },
      { id: 'sci-icel-d4', group: '3.c4 (White keeps the pawn)', name: 'Icelandic: 5.d4?! Bb4+ 6.Bd2 Qe7', as: 'b', check: {"md": 16, "n": 14, "plies": 20, "eco": "B01", "ecoName": "Scandinavian Defense: Icelandic-Palme Gambit", "eng": "ok"}, src: [10, 28, 29, 30],
        summary: '5.d4 lets Black attack fast. Engine check: equal, with the easier game for Black.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. c4 e6 4. dxe6 Bxe6 5. d4 Bb4+ {Check before White settles.} 6. Bd2 Qe7 7. Bxb4 Qxb4+ 8. Qd2 Nc6 9. Nc3 O-O-O 10. d5 Bg4 {Hodgson's attack: ...Rhe8 and ...Qb3 ideas. Black's pieces are far more active.}` },
      { id: 'sci-panov', group: '3.c4 (White keeps the pawn)', name: '3...c6 4.d4 cxd5 5.Nc3 Nc6 (Panov)', as: 'b', check: {"md": 18, "n": 964, "plies": 18, "eco": "B01", "ecoName": "Scandinavian Defense: Panov Transfer", "eng": "ok"}, src: [2, 25, 28, 29, 30],
        summary: 'Give the pawn back and reach a Caro-Kann Panov. Engine check: White about +0.3.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. c4 c6 {Give the pawn back for a Caro-Kann Panov.} 4. d4 cxd5 5. Nc3 Nc6 6. Nf3 Bg4 {Pressure on d4.} 7. cxd5 Nxd5 8. Qb3 Bxf3 9. gxf3 e6 {Do not fear 10.Qxb7: after 10...Nxd4 Black is fine. Level game.}` },
      { id: 'sci-dxc6', group: '3.c4 (White keeps the pawn)', name: '3...c6 4.dxc6 Nxc6 (pawn grab)', as: 'b', check: {"md": 11, "n": 9, "plies": 18, "eco": "B01", "ecoName": "Scandinavian Defense: Panov Transfer", "eng": "ok"}, src: [2, 25, 28, 29, 30],
        summary: 'White grabs a pawn and falls behind. Engine check: Black is better (about -0.5 for White).',
        pgn: `1. e4 d5 2. exd5 Nf6 3. c4 c6 4. dxc6 {A "miserly pawn grab": White falls behind in development.} Nxc6 5. Nf3 e5 {Black owns the center.} 6. d3 e4 7. dxe4 Qxd1+ 8. Kxd1 Nxe4 9. Be3 Bf5 {White's king is stuck in the middle. Black castles long with the better game.}` },
      // 3.Bb5+ / 3.Nf3 / 3.Nc3
      { id: 'sco-bb5be2', group: '3.Bb5+ / 3.Nf3 / 3.Nc3', name: '3.Bb5+ Bd7 4.Be2 Nxd5 5.d4', as: 'b', check: {"md": 16, "n": 24, "plies": 16, "eco": "B01", "ecoName": "Scandinavian Defense: Modern Variation", "eng": "ok"}, src: [2, 28, 29, 30],
        summary: 'The annoying check. Black\'s bishop on d7 is misplaced, so White keeps a small edge. Engine check: White about +0.7.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. Bb5+ Bd7 4. Be2 {Now the bishop on d7 is in the way.} Nxd5 5. d4 Bf5 {Put the bishop on its best diagonal.} 6. Nf3 e6 7. O-O Be7 8. c4 Nb6 {White is a little better thanks to space. Plan: ...O-O, ...Nc6 and ...Bf6 against d4.}` },
      { id: 'sco-bb5bc4', group: '3.Bb5+ / 3.Nf3 / 3.Nc3', name: '3.Bb5+ Bd7 4.Bc4 Bg4 5.f3 Bf5', as: 'b', check: {"md": 15, "n": 7, "plies": 15, "eco": "B01", "ecoName": "Scandinavian Defense: Modern Variation", "eng": "ok"}, src: [2, 28, 29, 30],
        summary: 'The old line with Bc4. Black wins the pawn back. Engine check: about equal.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. Bb5+ Bd7 4. Bc4 {The old main line: White guards d5.} Bg4 5. f3 Bf5 {Like the Portuguese: White's f3 weakens the kingside.} 6. Nc3 Nbd7 7. Qe2 Nb6 8. Bb3 {Black wins back d5 with ...Nbxd5 or ...a5-a4.}` },
      { id: 'sco-bb5nbd7', group: '3.Bb5+ / 3.Nf3 / 3.Nc3', name: '3.Bb5+ Nbd7 4.c4 a6 (Benko-style)', as: 'b', check: {"md": 14, "n": 6, "plies": 16, "eco": "B01", "ecoName": "Scandinavian Defense: Modern Variation", "eng": "ok"}, src: [25, 2, 28, 29, 30],
        summary: 'Block with the knight and play a Benko-style gambit. Engine check: about equal (+0.2).',
        pgn: `1. e4 d5 2. exd5 Nf6 3. Bb5+ Nbd7 {Gaining attention: the bishop on c8 stays free.} 4. c4 a6 5. Ba4 b5 {A Benko-style gambit.} 6. cxb5 Nxd5 7. Nc3 N5b6 8. Bc2 axb5 {Open a- and b-files for Black's rooks and pressure on the queenside.}` },
      { id: 'sco-nf3', group: '3.Bb5+ / 3.Nf3 / 3.Nc3', name: '3.Nf3 Nxd5 4.c4 Nb4!', as: 'b', check: {"md": 7, "n": 25, "plies": 16, "eco": "B01", "ecoName": "Scandinavian Defense: Modern Variation", "eng": "ok"}, src: [25, 2, 28, 29, 30],
        summary: 'A flexible move order. ...Nb4 and ...Bf5 hit c2. Engine check: equal.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. Nf3 {Flexible: often transposes after 3...Nxd5 4.d4.} Nxd5 4. c4 Nb4 {Here ...Nb4 works because d2-d4 is not yet played.} 5. d4 Bf5 {The bishop and knight hit c2.} 6. Na3 e6 7. Be2 Be7 8. O-O O-O {Equal. Black's knight on b4 and bishop on f5 are well placed.}` },
      { id: 'sco-nc3', group: '3.Bb5+ / 3.Nf3 / 3.Nc3', name: '3.Nc3 Nxd5 4.Bc4 e6', as: 'b', check: {"md": 16, "n": 11, "plies": 16, "eco": "B01", "ecoName": "Scandinavian Defense: Modern Variation", "eng": "ok"}, src: [25, 2, 28, 29, 30],
        summary: 'An Alekhine-like position. Keep it simple with ...e6. Engine check: equal (+0.2).',
        pgn: `1. e4 d5 2. exd5 Nf6 3. Nc3 {Transposes to an Alekhine's Defense line.} Nxd5 4. Bc4 e6 {Solid. 4...Nxc3 5.Qf3! is a trick to avoid.} 5. Nf3 Be7 6. O-O O-O 7. d4 Nxc3 8. bxc3 Nd7 {Equal: ...c5 and ...b6 come next.}` },
      // White declines 2.exd5
      { id: 'sc-2e5', group: 'White declines 2.exd5', name: '2.e5 (Advance): 2...c5', as: 'b', check: {"md": 6, "n": 7, "plies": 8, "eco": "B01", "ecoName": "Scandinavian Defense", "eng": "ok"}, src: [28, 29, 30],
        summary: 'A French Advance where your light bishop gets out first.',
        pgn: `1. e4 d5 2. e5 c5 3. c3 Bf5 {The bishop is out before ...e6.} 4. d4 e6 {A comfortable French structure for Black.}` },
      { id: 'sc-2nc3', group: 'White declines 2.exd5', name: '2.Nc3 d4', as: 'b', check: {"md": 6, "n": 458, "plies": 6, "eco": "B01", "ecoName": "Scandinavian Defense", "eng": "ok"}, src: [28, 29, 30],
        summary: 'Gain space with tempo.',
        pgn: `1. e4 d5 2. Nc3 d4 {Kicks the knight.} 3. Nce2 e5 {Black has a nice center. You can also play 2...dxe4 3.Nxe4 and a normal game.}` },
      { id: 'sc-bdg', group: 'White declines 2.exd5', name: '2.d4 (Blackmar-Diemer Gambit): 5...c6', as: 'b', check: {"md": 15, "n": 10, "plies": 15, "eco": "B01", "ecoName": "Scandinavian Defense", "eng": "ok"}, src: [19, 28, 29, 30],
        summary: 'White gambits a pawn. Engine check: Black is about a pawn better after 5...c6, so stay calm and develop.',
        pgn: `1. e4 d5 2. d4 {Transposes to the Blackmar-Diemer Gambit.} dxe4 3. Nc3 Nf6 4. f3 exf3 5. Nxf3 c6 {Most modern authors' choice.} 6. Bc4 Bf5 7. O-O e6 8. Ne5 {White has attacking chances for the pawn. Keep calm, castle and trade pieces.}` },
      // Puzzles
      { id: 'scz-wuss', group: 'Puzzles', name: 'Puzzle: punish 6.Nbc3? in the Wuss (Black to move)', as: 'b', check: {"md": 10, "n": 63, "plies": 12, "eco": "B01", "ecoName": "Scandinavian Defense: Portuguese Gambit, Wuss Variation", "eng": "ok"}, src: [28, 29, 30], kind: 'puzzle', puzzleAt: 11,
        summary: 'White attacks your queen but forgets g2. Engine: Black about +0.7 after the right move.',
        hint: 'The knight on e2 no longer has a friend guarding g2. What is your queen looking at?',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. Be2 Bxe2 5. Nxe2 Qxd5 6. Nbc3 {Attacks your queen, but leaves g2 weak.} Qxg2 {Grab the pawn and hit the rook on h1.}` },
      { id: 'scz-banker', group: 'Puzzles', name: 'Puzzle: punish 6.g4? in the Banker (Black to move)', as: 'b', check: {"md": 10, "n": 82, "plies": 16, "eco": "B01", "ecoName": "Scandinavian Defense: Portuguese Gambit, Banker Variation", "eng": "ok"}, src: [10, 28, 29, 30], kind: 'puzzle', puzzleAt: 11,
        summary: '6.g4? kicks the bishop but opens the king. Engine: Black about +0.8.',
        hint: 'White pushed g4 to kick your bishop. Can a knight take it?',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3 Bf5 5. c4 e6 6. g4 {Kicks the bishop, but weakens e1-h4.} Nxg4 7. fxg4 Qh4+ 8. Kd2 Be4 {Black's attack is crushing: the rook on h1 and the king are both in danger.}` },
      { id: 'scz-panov', group: 'Puzzles', name: 'Puzzle: punish 9.Qxb7?? in the Panov (Black to move)', as: 'b', check: {"md": 16, "n": 1345, "plies": 18, "eco": "B01", "ecoName": "Scandinavian Defense: Panov Transfer", "eng": "ok"}, src: [25, 28, 29, 30], kind: 'puzzle', puzzleAt: 17,
        summary: '9.Qxb7?? instead of 9.gxf3 lets your knight jump in. Engine: Black about +3.5.',
        hint: 'Recapturing is natural, but there is a stronger knight move that threatens a fork.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. c4 c6 4. d4 cxd5 5. Nc3 Nc6 6. Nf3 Bg4 7. cxd5 Nxd5 8. Qb3 Bxf3 9. Qxb7 {Greedy.} Ndb4 {Threatens ...Nc2+ and ...Nxd4. Black is winning.}` },
      { id: 'scz-c5', group: 'Puzzles', name: 'Puzzle: 6.c5 kicks your knight (Black to move)', as: 'b', check: {"md": 12, "n": 156, "plies": 12, "eco": "B01", "ecoName": "Scandinavian Defense: Modern Variation, Gipslis Variation", "eng": "ok"}, src: [2, 18, 28, 29, 30], kind: 'puzzle', puzzleAt: 11,
        summary: '6.c5 attacks your knight. Only one retreat avoids Qb3 tricks. Engine: N6d7 is best, though White keeps about +1.',
        hint: '6...Nd5 walks into Qb3. Find the square that keeps the knight safe.',
        pgn: `1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. Nf3 Bg4 5. c4 Nb6 6. c5 N6d7 {Safe, and it eyes the c5 pawn.}` },
    ],
  },
  // ====================================================================================== 1.d4 d5
  {
    id: 'd4d5', name: "Queen's Pawn: 1.d4 d5", short: '1.d4 d5', side: 'w',
    blurb: "Closed games. After 2.c4 Black chooses the QGD (2...e6), Slav (2...c6), QGA (2...dxc4) or a sideline (Albin, Chigorin, Baltic, Marshall, Austrian). White can also skip c4 with the London, Colle, Jobava or the Blackmar-Diemer Gambit.",
    plans: {
      you: ['As White: develop, castle, then aim for c4 pressure, the e4 break (Colle, Catalan), the minority attack (Carlsbad) or a kingside attack (London, Colle).', 'As Black: support d5 with ...e6 or ...c6, free the light bishop, and break with ...c5 or ...e5 at the right moment.'],
      opp: ['Challenge d4 with ...c5 and hit b2 with ...Qb6 against Bf4 setups.', 'In the QGA, give the pawn back for quick development; in the Albin, keep the d4 wedge.'],
    },
    mistakes: [
      'Taking on d5 with the knight in the QGD (Elephant Trap).',
      'Playing 4.e3? against the Albin (Lasker Trap) instead of 4.Nf3.',
      'Developing the Slav bishop to f5 without checking Qb3 and the b7 pawn.',
      'London: ignoring ...Qb6 and losing b2 or d4.',
      'QGA: trying to keep the extra pawn with ...b5 and getting hit by a4 and Qf3.',
      'Colle: playing e4 before the pieces support it.',
    ],
    src: [3, 4, 5, 7, 8, 9, 10, 13, 15, 16, 17, 18, 19],
    lines: [
      // QGD
      { id: 'qg-orth', group: "QGD (2...e6)", name: 'Orthodox: 4.Bg5 Be7 5.e3 O-O 6.Nf3 Nbd7 7.Rc1 c6', as: 'b', check: {"md": 18, "n": 738, "plies": 18, "eco": "D67", "ecoName": "Queen's Gambit Declined: Orthodox Defense, Capablanca System", "eng": "ok"}, src: [5, 10, 28, 29, 30],
        summary: 'The classical QGD. Solid, with clear plans on both sides.',
        pgn: `1. d4 d5 2. c4 {The Queen's Gambit.} e6 {Declines and keeps the center.} 3. Nc3 Nf6 4. Bg5 {Pins the knight and adds pressure on d5.} Be7 5. e3 O-O 6. Nf3 Nbd7
7. Rc1 c6 8. Bd3 dxc4 {Black takes once the bishop has moved.} 9. Bxc4 Nd5 {Capablanca's freeing idea: trade pieces to relieve the cramp.}` },
      { id: 'qg-tmb', group: "QGD (2...e6)", name: 'Tartakower: 6...h6 7.Bh4 b6', as: 'b', check: {"md": 14, "n": 6459, "plies": 14, "eco": "D53", "ecoName": "Queen's Gambit Declined", "eng": "ok"}, src: [5, 28, 29, 30],
        summary: 'Black fianchettos the problem bishop on b7. One of the most solid lines.',
        pgn: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 {Asks the bishop where it is going.} 7. Bh4 b6 {The Tartakower: the bishop goes to b7, then ...c5.}` },
      { id: 'qg-lasker', group: "QGD (2...e6)", name: 'Lasker: 6...h6 7.Bh4 Ne4', as: 'b', check: {"md": 16, "n": 1862, "plies": 16, "eco": "D53", "ecoName": "Queen's Gambit Declined", "eng": "ok"}, src: [5, 7, 10, 28, 29, 30],
        summary: 'Black trades two pairs of minor pieces to free the position.',
        pgn: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 Ne4 {The Lasker idea: trade off pieces.} 8. Bxe7 Qxe7 {Next ...Nxc3 and ...c6 or ...dxc4 and ...e5. Very solid, slightly passive.}` },
      { id: 'qg-exch', group: "QGD (2...e6)", name: 'Exchange (Carlsbad) and the minority attack', as: 'w', check: {"md": 21, "n": 161, "plies": 22, "eco": "D35", "ecoName": "Queen's Gambit Declined: Normal Defense", "eng": "ok"}, src: [9, 10, 28, 29, 30],
        summary: 'After cxd5 exd5 White plays b4-b5 to damage the queenside. Engine check: a clear, lasting edge for White.',
        pgn: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 {Resolves the tension: the Carlsbad structure.} exd5 5. Bg5 c6 6. Qc2 Be7 7. e3 Nbd7 8. Bd3 O-O 9. Nge2 Re8 10. O-O Nf8
11. Rab1 {The minority attack: b4-b5 will damage the c6 pawn.} Ne6 {Black counters on the kingside with ...Ne6, ...g6 and ...Ng7 ideas.}` },
      { id: 'qg-bf4', group: "QGD (2...e6)", name: '5.Bf4 line: 4.Nf3 Be7 5.Bf4 O-O 6.e3 c5', as: 'w', check: {"md": 14, "n": 3467, "plies": 14, "eco": "D35", "ecoName": "Queen's Gambit Declined: Normal Defense", "eng": "ok"}, src: [10, 28, 29, 30],
        summary: 'A modern alternative to Bg5: the bishop goes to f4 and Black hits back with ...c5.',
        pgn: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Be7 5. Bf4 {The bishop avoids being traded with ...h6 and ...Ne4.} O-O 6. e3 c5 {The principled reply.} 7. dxc5 Bxc5 {Equal and rich. White plays Qc2, a3, Rd1; Black ...Nc6 and ...Qa5.}` },
      { id: 'qg-cambridge', group: "QGD (2...e6)", name: 'Cambridge Springs: 4...Nbd7 5.Nf3 c6 6.e3 Qa5', as: 'b', check: {"md": 14, "n": 1071, "plies": 14, "eco": "D51", "ecoName": "Queen's Gambit Declined: Modern Variation, Knight Defense", "eng": "ok"}, src: [5, 28, 29, 30],
        summary: 'Black uses the pin on c3. Full of traps for White.',
        pgn: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 {Unpins and prepares ...c6 and ...Qa5.} 5. Nf3 c6 6. e3 Qa5 {The queen attacks the c3 knight, pinned to the g5 bishop.} 7. Nd2 {Protects the knight and stops ...Ne4.} Bb4 {Piles on c3 and prepares ...Ne4.}` },
      { id: 'qg-ragozin', group: "QGD (2...e6)", name: 'Ragozin, Vienna: 4.Nf3 Bb4 5.Bg5 dxc4 6.e4', as: 'b', check: {"md": 11, "n": 1136, "plies": 11, "eco": "D35", "ecoName": "Queen's Gambit Declined: Normal Defense", "eng": "ok"}, src: [5, 28, 29, 30],
        summary: 'Black plays Nimzo-style with ...Bb4. Sharp and modern.',
        pgn: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb4 {The Ragozin: pin first.} 5. Bg5 dxc4 6. e4 {The Vienna: White gives a pawn for a big center. Black usually plays ...c5 or ...b5 here.}` },
      { id: 'qg-tarrasch', group: "QGD (2...e6)", name: 'Tarrasch: 3...c5 4.cxd5 exd5 5.Nf3 Nc6 6.g3', as: 'b', check: {"md": 16, "n": 5868, "plies": 16, "eco": "D34", "ecoName": "Tarrasch Defense: Classical Variation", "eng": "ok"}, src: [8, 15, 28, 29, 30],
        summary: 'Black accepts an isolated d-pawn for active pieces.',
        pgn: `1. d4 d5 2. c4 e6 3. Nc3 c5 {The Tarrasch: active, accepts an isolated pawn.} 4. cxd5 exd5 5. Nf3 Nc6 6. g3 {The Rubinstein setup: the g2 bishop presses on d5.} Nf6 7. Bg2 Be7 8. O-O O-O {The traditional main line. White targets d5; Black plays for piece activity.}` },
      { id: 'qg-semitar', group: "QGD (2...e6)", name: 'Semi-Tarrasch: 4.Nf3 c5 5.cxd5 Nxd5', as: 'b', check: {"md": 18, "n": 1424, "plies": 18, "eco": "D35", "ecoName": "Queen's Gambit Declined: Normal Defense", "eng": "ok"}, src: [15, 28, 29, 30],
        summary: 'Like the Tarrasch, but Black recaptures with the knight and avoids the isolated pawn.',
        pgn: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 c5 5. cxd5 Nxd5 {No isolated pawn for Black.} 6. e3 Nc6 7. Bd3 cxd4 8. exd4 Be7 9. O-O O-O {Now White has the isolated d-pawn and attacking chances.}` },
      { id: 'qg-catalan-open', group: "QGD (2...e6)", name: 'Open Catalan: 4.g3 dxc4 5.Bg2 a6', as: 'w', check: {"md": 16, "n": 939, "plies": 16, "eco": "D30", "ecoName": "Queen's Gambit Declined", "eng": "ok"}, src: [17, 28, 29, 30],
        summary: 'White fianchettos; Black takes c4 and tries to hold it with ...b5.',
        pgn: `1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. g3 {The Catalan: the g2 bishop hits the queenside.} dxc4 5. Bg2 a6 6. O-O Nc6 7. e3 Bd7 8. Qe2 b5 {Black holds the pawn for now; White plays Rd1, b3 or Ne5 to win it back with pressure.}` },
      { id: 'qg-catalan-closed', group: "QGD (2...e6)", name: 'Closed Catalan: 4...Be7 5.Bg2 O-O 6.O-O Nbd7', as: 'w', check: {"md": 15, "n": 1334, "plies": 15, "eco": "D30", "ecoName": "Queen's Gambit Declined", "eng": "ok"}, src: [28, 29, 30],
        summary: 'A slow squeeze. White prepares e4.',
        pgn: `1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. g3 Be7 5. Bg2 O-O 6. O-O Nbd7 7. Qc2 c6 8. Nbd2 {White prepares e4 to open the center for the g2 bishop.}` },
      // Slav
      { id: 'qg-slav', group: 'Slav (2...c6)', name: 'Main line: 4...dxc4 5.a4 Bf5 6.e3 e6', as: 'b', check: {"md": 20, "n": 939, "plies": 20, "eco": "D19", "ecoName": "Slav Defense: Czech Variation, Dutch Variation", "eng": "ok"}, src: [7, 8, 28, 29, 30],
        summary: 'The Slav gets the light bishop out before closing the pawn chain.',
        pgn: `1. d4 d5 2. c4 c6 {Supports d5 without blocking the c8 bishop.} 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 {Stops ...b5.} Bf5 6. e3 e6 7. Bxc4 Bb4 8. O-O Nbd7 9. Qe2 O-O 10. e4 Bg6 {Equal. Black's plan: ...c5 or ...e5.}` },
      { id: 'qg-slav-quiet', group: 'Slav (2...c6)', name: 'Quiet 4.e3 Bf5 5.Nc3 e6 6.Bd3', as: 'w', check: {"md": 14, "n": 467, "plies": 14, "eco": "D12", "ecoName": "Slav Defense: Quiet Variation, Schallopp Defense", "eng": "ok"}, src: [8, 28, 29, 30],
        summary: 'Low theory for White: simple development and a solid structure.',
        pgn: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. Nc3 e6 6. Bd3 {Offers the bishop trade.} Bxd3 7. Qxd3 Nbd7 {Balanced. White plays O-O and e4 at the right moment.}` },
      { id: 'qg-slav-exch', group: 'Slav (2...c6)', name: 'Exchange Slav and the ...Bf5 / Qb3 idea', as: 'w', check: {"md": 15, "n": 916, "plies": 16, "eco": "D10", "ecoName": "Slav Defense: Exchange Variation", "eng": "ok"}, src: [8, 28, 29, 30],
        summary: 'Symmetrical and solid. Watch b7 when Black plays ...Bf5.',
        pgn: `1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Bf4 Nc6 6. e3 Bf5 {Natural, but b7 now has only the queen to guard it.} 7. Qb3 {Hits b7 and d5. Engine: only a small edge for White, but Black must be accurate.} Na5 8. Qa4+ Nc6` },
      { id: 'qg-cheb', group: 'Slav (2...c6)', name: 'Chebanenko: 4.Nc3 a6 5.c5', as: 'w', check: {"md": 9, "n": 3300, "plies": 9, "eco": "D15", "ecoName": "Slav Defense: Chebanenko Variation, Advance System", "eng": "ok"}, src: [8, 28, 29, 30],
        summary: 'Black prepares ...b5; White locks the queenside with c5.',
        pgn: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 a6 {Prepares ...b5.} 5. c5 {Gains space and stops ...b5 from opening lines. Plans: Bf4, e3, Bd3 and an e4 break.}` },
      { id: 'qg-meran', group: 'Slav (2...c6)', name: 'Semi-Slav Meran: 5.e3 Nbd7 6.Bd3 dxc4 7.Bxc4 b5', as: 'b', check: {"md": 15, "n": 8441, "plies": 15, "eco": "D43", "ecoName": "Semi-Slav Defense", "eng": "ok"}, src: [7, 28, 29, 30],
        summary: 'Black takes on c4 after Bd3 and grabs queenside space.',
        pgn: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Bd3 dxc4 7. Bxc4 b5 {Kicks the bishop.} 8. Bd3 {The Meran tabiya. Black plays ...a6 or ...Bb7 and ...c5.}` },
      { id: 'qg-antimeran', group: 'Slav (2...c6)', name: 'Anti-Meran: 6.Qc2 Bd6', as: 'w', check: {"md": 12, "n": 20206, "plies": 12, "eco": "D43", "ecoName": "Semi-Slav Defense", "eng": "ok"}, src: [7, 28, 29, 30],
        summary: 'White avoids the Meran and prepares e4.',
        pgn: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Qc2 {Prepares e4 without allowing the Meran.} Bd6 {Black prepares ...e5 or ...dxc4 and ...e5.}` },
      { id: 'qg-moscow', group: 'Slav (2...c6)', name: 'Semi-Slav Moscow: 5.Bg5 h6 6.Bxf6 Qxf6', as: 'w', check: {"md": 12, "n": 6746, "plies": 12, "eco": "D43", "ecoName": "Semi-Slav Defense: Moscow Variation", "eng": "ok"}, src: [7, 28, 29, 30],
        summary: 'White takes the knight; Black gets the bishop pair in a solid position.',
        pgn: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bxf6 Qxf6 {Black has two bishops, White has a lead in development and space.}` },
      { id: 'qg-botv', group: 'Slav (2...c6)', name: 'Semi-Slav Botvinnik: 5.Bg5 dxc4 6.e4 b5', as: 'w', check: {"md": 20, "n": 3295, "plies": 20, "eco": "D44", "ecoName": "Semi-Slav Defense: Botvinnik Variation", "eng": "ok"}, src: [7, 28, 29, 30],
        summary: 'One of the sharpest lines in chess. Know it or avoid it.',
        pgn: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 dxc4 6. e4 b5 7. e5 h6 8. Bh4 g5 9. Nxg5 hxg5 10. Bxg5 Nbd7 {Wild: material is unbalanced and both kings are exposed.}` },
      // QGA
      { id: 'qg-qga', group: 'QGA (2...dxc4)', name: 'Classical: 3.Nf3 Nf6 4.e3 e6 5.Bxc4 c5 6.O-O a6', as: 'w', check: {"md": 16, "n": 1245, "plies": 16, "eco": "D27", "ecoName": "Queen's Gambit Accepted: Classical Defense, Main Line", "eng": "ok"}, src: [3, 7, 28, 29, 30],
        summary: 'Black takes the pawn and gives it back for activity.',
        pgn: `1. d4 d5 2. c4 dxc4 {Accepts the gambit.} 3. Nf3 {Controls e5 and stops ...e5.} Nf6 4. e3 e6 5. Bxc4 {The pawn is back.} c5 6. O-O a6 7. dxc5 {Simplest: Black's center is gone.} Qxd1 8. Rxd1 Bxc5 {A queenless game with a small edge for White.}` },
      { id: 'qg-qga-e4', group: 'QGA (2...dxc4)', name: 'Central: 3.e4 e5 4.Nf3 exd4 5.Bxc4 Nc6', as: 'w', check: {"md": 12, "n": 1196, "plies": 12, "eco": "D20", "ecoName": "Queen's Gambit Accepted: Central Variation, McDonnell Defense", "eng": "ok"}, src: [3, 10, 28, 29, 30],
        summary: 'White takes the whole center; Black hits back with ...e5.',
        pgn: `1. d4 d5 2. c4 dxc4 3. e4 {Grabs the center.} e5 {Strikes back.} 4. Nf3 {Best; 4.d5 is a common mistake.} exd4 5. Bxc4 Nc6 6. O-O Be6 {Black holds d4 for now; White plays Bxe6, Nbd2 or b4 ideas.}` },
      { id: 'qg-qga-e3', group: 'QGA (2...dxc4)', name: '3.e3 e5 (isolated pawn)', as: 'w', check: {"md": 9, "n": 1007, "plies": 9, "eco": "D20", "ecoName": "Queen's Gambit Accepted: Old Variation", "eng": "ok"}, src: [3, 28, 29, 30],
        summary: 'A quiet move answered by ...e5, leading to an isolated-pawn position.',
        pgn: `1. d4 d5 2. c4 dxc4 3. e3 e5 {Strikes the center at once.} 4. Bxc4 exd4 5. exd4 {White has an isolated d-pawn with free piece play.}` },
      // Sidelines after 2.c4
      { id: 'qg-albin', group: 'Other 2nd moves', name: 'Albin Countergambit: 2...e5 3.dxe5 d4 4.Nf3', as: 'w', check: {"md": 11, "n": 84, "plies": 11, "eco": "D09", "ecoName": "Queen's Gambit Declined: Albin Countergambit, Fianchetto Variation, Bg4 Line", "eng": "ok"}, src: [16, 18, 28, 29, 30],
        summary: 'Black gambits for a wedge on d4. 4.Nf3 is the safe answer. Engine check: White keeps the pawn and about +1.',
        pgn: `1. d4 d5 2. c4 e5 {The Albin.} 3. dxe5 d4 {The wedge.} 4. Nf3 {Avoids the Lasker Trap (4.e3?).} Nc6 5. g3 Bg4 6. Bg2 {White keeps the extra pawn and plans Nbd2, O-O and queenside play.}` },
      { id: 'qg-chigorin', group: 'Other 2nd moves', name: 'Chigorin: 2...Nc6 3.Nc3 Nf6 4.Nf3 Bg4', as: 'w', check: {"md": 10, "n": 57, "plies": 10, "eco": "D07", "ecoName": "Queen's Gambit Declined: Chigorin Defense", "eng": "ok"}, src: [9, 18, 28, 29, 30],
        summary: 'Black ignores the pawn and develops pieces fast.',
        pgn: `1. d4 d5 2. c4 Nc6 {The Chigorin.} 3. Nc3 Nf6 4. Nf3 Bg4 5. cxd5 Nxd5 {White has a small edge: play e4 when ready.}` },
      { id: 'qg-baltic', group: 'Other 2nd moves', name: 'Baltic: 2...Bf5 3.cxd5 Bxb1 4.Qa4+', as: 'w', check: {"md": 10, "n": 235, "plies": 10, "eco": "D06", "ecoName": "Queen's Gambit Declined: Baltic Defense", "eng": "ok"}, src: [9, 18, 28, 29, 30],
        summary: 'Black develops the bishop at once. 3.cxd5 is the critical reply.',
        pgn: `1. d4 d5 2. c4 Bf5 {The Baltic.} 3. cxd5 Bxb1 4. Qa4+ c6 5. Rxb1 Qxd5 {White has the bishop pair and an edge.}` },
      { id: 'qg-marshall', group: 'Other 2nd moves', name: 'Marshall: 2...Nf6 3.cxd5 Nxd5', as: 'w', check: {"md": 8, "n": 17, "plies": 9, "eco": "D06", "ecoName": "Queen's Gambit Declined: Marshall Defense", "eng": "ok"}, src: [18, 28, 29, 30],
        summary: 'A dubious move: White takes the center.',
        pgn: `1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Bf5 5. Qb3 {Hits b7. White is better; e4 is coming.}` },
      { id: 'qg-austrian', group: 'Other 2nd moves', name: 'Austrian: 2...c5 3.cxd5 Nf6 4.e4', as: 'w', check: {"md": 10, "n": 14, "plies": 10, "eco": "D06", "ecoName": "Queen's Gambit Declined: Austrian Defense, Gusev Countergambit", "eng": "ok"}, src: [18, 28, 29, 30],
        summary: 'Black mirrors c4. White grabs the center.',
        pgn: `1. d4 d5 2. c4 c5 3. cxd5 Nf6 4. e4 Nxe4 5. dxc5 Nxc5 {White has a small edge with better development.}` },
      // Without 2.c4
      { id: 'lo-classic', group: 'London System', name: 'London: 2.Bf4 Nf6 3.e3 c5 4.c3 Nc6', as: 'w', check: {"md": 13, "n": 41, "plies": 15, "eco": "D00", "ecoName": "Queen's Pawn Game: Accelerated London System", "eng": "ok"}, src: [8, 9, 28, 29, 30],
        summary: 'Bf4 first, then e3, c3, Nd2, Ngf3, Bd3 and O-O.',
        pgn: `1. d4 d5 2. Bf4 {The bishop comes out before e3.} Nf6 3. e3 c5 {Black strikes at d4.} 4. c3 Nc6 5. Nd2 Bf5 6. Ngf3 e6 {The most popular main line among strong players.} 7. Bb5 {An active try: pin the knight.} Bd6 8. Bg3 {White keeps the bishop pair.}` },
      { id: 'lo-setup', group: 'London System', name: 'London standard setup vs ...e6, ...Bd6', as: 'w', check: {"md": 15, "n": 1673, "plies": 15, "eco": "D02", "ecoName": "Queen's Pawn Game: London System", "eng": "ok"}, src: [9, 28, 29, 30],
        summary: 'The plan you play against almost everything.',
        pgn: `1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 Bd6 5. Bg3 O-O 6. Nbd2 c5 7. c3 Nc6 8. Bd3 {Next: O-O, Qe2 and e4, or Ne5.}` },
      { id: 'lo-qb6', group: 'London System', name: 'London vs ...Qb6: 2...c5 3.e3 Nc6 4.c3 Qb6', as: 'w', check: {"md": 9, "n": 161, "plies": 15, "eco": "D00", "ecoName": "Queen's Pawn Game: Accelerated London System, Steinitz Countergambit", "eng": "ok"}, src: [9, 28, 29, 30],
        summary: 'Black attacks b2 and d4 at the same time. Do not ignore it.',
        pgn: `1. d4 d5 2. Bf4 c5 3. e3 Nc6 4. c3 Qb6 {Attacks b2 and d4.} 5. Qb3 {Offers the trade.} Qxb3 6. axb3 {The a-file opens for your rook.} cxd4 7. exd4 Nf6 8. Nf3` },
      { id: 'lo-nh5', group: 'London System', name: 'London vs ...Nh5', as: 'w', check: {"md": 8, "n": 5, "plies": 13, "eco": "D00", "ecoName": "Queen's Pawn Game: Accelerated London System", "eng": "ok"}, src: [28, 29, 30],
        summary: 'Black wants to trade your bishop. Recapture with the h-pawn.',
        pgn: `1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 Nh5 {Goes for your bishop.} 5. Bg3 Nxg3 6. hxg3 {The h-file opens for your rook.} Bd6 7. Bd3` },
      { id: 'lo-slav', group: 'London System', name: 'London vs Slav setup: 2...c6 3.e3 Bf5 4.c4', as: 'w', check: {"md": 13, "n": 27, "plies": 13, "eco": "D00", "ecoName": "Queen's Pawn Game: Accelerated London System", "eng": "ok"}, src: [9, 28, 29, 30],
        summary: 'Against ...c6 and ...Bf5, switch to c4 and Qb3 to hit b7.',
        pgn: `1. d4 d5 2. Bf4 c6 3. e3 Bf5 4. c4 e6 5. Nc3 Nf6 6. Qb3 {Hits b7.} Qc8 7. Rc1 {Pressure on the c-file.}` },
      { id: 'lo-kid', group: 'London System', name: 'London vs ...g6 (Grunfeld setup)', as: 'w', check: {"md": 13, "n": 27, "plies": 13, "eco": "D00", "ecoName": "Queen's Pawn Game: Accelerated London System", "eng": "ok"}, src: [9, 28, 29, 30],
        summary: 'Same setup; meet ...c5 with c3.',
        pgn: `1. d4 d5 2. Bf4 Nf6 3. e3 g6 4. Nf3 Bg7 5. Bd3 O-O 6. Nbd2 c5 7. c3 {Black chooses between ...Nc6, ...Qb6 and ...b6.}` },
      { id: 'lo-jobava', group: 'London System', name: 'Jobava London: 2.Nc3 Nf6 3.Bf4', as: 'w', check: {"md": 8, "n": 208, "plies": 8, "eco": "D01", "ecoName": "Rapport-Jobava System", "eng": "ok"}, src: [9, 18, 28, 29, 30],
        summary: 'A sharper London: Nc3 and Bf4 aim at c7 and an early e4.',
        pgn: `1. d4 d5 2. Nc3 Nf6 3. Bf4 {Nb5 ideas against c7 and an early e4.} e6 4. e3 Bb4 {Black pins the knight.}` },
      { id: 'co-main', group: 'Colle System', name: 'Colle-Koltanowski: 3.e3 e6 4.Bd3 c5 5.c3', as: 'w', check: {"md": 16, "n": 46, "plies": 16, "eco": "D05", "ecoName": "Queen's Pawn Game: Colle System", "eng": "ok"}, src: [4, 13, 28, 29, 30],
        summary: 'Build c3-d4-e3, develop behind it, prepare e4.',
        pgn: `1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 {The c3-d4-e3 triangle.} Nbd7 6. Nbd2 Bd6 7. O-O O-O 8. Re1 {Prepares e4 with every piece supporting.} Qc7 {Black prepares ...e5.}` },
      { id: 'co-zuk', group: 'Colle System', name: 'Colle-Zukertort: 5.b3 and Bb2', as: 'w', check: {"md": 15, "n": 256, "plies": 15, "eco": "D02", "ecoName": "Queen's Pawn Game: Zukertort Variation", "eng": "ok"}, src: [4, 28, 29, 30],
        summary: 'The b3 version adds pressure on the long diagonal.',
        pgn: `1. d4 d5 2. Nf3 e6 3. e3 Nf6 4. Bd3 c5 5. b3 {The bishop will go to b2.} Nc6 6. O-O Bd6 7. Bb2 O-O 8. Nbd2 {White plays e4 or c4; both bishops aim at the kingside.}` },
      { id: 'co-greek', group: 'Colle System', name: 'Model game: Colle vs O\'Hanlon, Nice 1930 (Greek gift)', as: 'w', check: {"md": 15, "n": 82, "plies": 39, "eco": "D04", "ecoName": "Queen's Pawn Game: Colle System", "eng": "ok"}, src: [4, 13, 28, 29, 30],
        summary: 'A famous attack. Engine check: 12.Bxh7+ is only equal with best defense; Black went wrong later. Study the pattern, not the sacrifice as "winning".',
        pgn: `1. d4 d5 2. Nf3 Nf6 3. e3 c5 4. c3 e6 5. Bd3 Bd6 6. Nbd2 Nbd7 7. O-O O-O 8. Re1 Re8 9. e4 dxe4 10. Nxe4 Nxe4 11. Bxe4 cxd4 12. Bxh7+ {The Greek gift. Stockfish rates it about equal; 12.Bc2 keeps a small edge.} Kxh7 13. Ng5+ Kg6 14. h4 Rh8 15. Rxe6+ Nf6 16. h5+ Kh6 17. Rxd6 Qa5 18. Nxf7+ Kh7 19. Ng5+ Kg8 20. Qb3+ {White wins.}` },
      { id: 'bdg-main', group: 'Blackmar-Diemer Gambit', name: 'BDG: 2.e4 dxe4 3.Nc3 Nf6 4.f3 exf3 5.Nxf3', as: 'w', check: {"md": 15, "n": 10, "plies": 15, "eco": "D00", "ecoName": "Blackmar-Diemer Gambit Accepted: Ziegler Defense", "eng": "gambit", "engNote": "Stockfish rates the gambit 2.e4 about 8% worse than 2.Nf3, as the summary says; it is still played in 231 master games."}, src: [19, 28, 29, 30],
        summary: 'White gives a pawn for fast development and attack. Engine check: Black is objectively better (about −1); it is a practical weapon, not a refutation.',
        pgn: `1. d4 d5 2. e4 {The Blackmar-Diemer Gambit.} dxe4 3. Nc3 Nf6 4. f3 {Offers a second pawn to open the f-file.} exf3 5. Nxf3 c6 {Black's most recommended answer.} 6. Bc4 Bf5 7. O-O e6 8. Ne5 {The old main line: pressure on f7.}` },
      // Puzzles
      { id: 'qg-elephant', group: 'Puzzles', name: 'Puzzle: the Elephant Trap (Black to move)', as: 'b', check: {"md": 10, "n": 312, "plies": 18, "eco": "D51", "ecoName": "Queen's Gambit Declined: Modern Variation, Knight Defense", "eng": "ok"}, src: [5, 28, 29, 30], kind: 'puzzle', puzzleAt: 11,
        summary: 'White takes a "free" pawn on d5. Punish it.',
        hint: 'Take the knight, and after Bxd8 remember the bishop check on b4.',
        pgn: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 5. cxd5 exd5 6. Nxd5 {A natural-looking pawn grab.} Nxd5 {Takes the knight. Your queen is attacked, but not for long.} 7. Bxd8 Bb4+ {The check wins the queen back.} 8. Qd2 Bxd2+ 9. Kxd2 Kxd8 {Black has won a knight for a pawn.}` },
      { id: 'qg-lasker-trap', group: 'Puzzles', name: 'Puzzle: the Lasker Trap in the Albin (Black to move)', as: 'b', check: {"md": 6, "n": 1300, "plies": 16, "eco": "D08", "ecoName": "Queen's Gambit Declined: Albin Countergambit, Lasker Trap", "eng": "ok"}, src: [16, 18, 28, 29, 30], kind: 'puzzle', puzzleAt: 11,
        summary: 'White grabbed the bishop on b4. A pawn march and an underpromotion follow.',
        hint: 'Push the pawn with check, and when it reaches g1 promote to the piece that gives check.',
        pgn: `1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 {A mistake: it allows the trap.} Bb4+ 5. Bd2 dxe3 6. Bxb4 {Looks like it wins a piece.} exf2+ {7.Kxf2 would lose the queen to ...Qxd1.} 7. Ke2 fxg1=N+ {Underpromotion! A queen would allow Qxd8+.} 8. Rxg1 Bg4+ {The skewer wins the white queen.}` },
      { id: 'qg-salvio', group: 'Puzzles', name: 'Puzzle: the QGA 3...b5 trap (White to move)', as: 'w', check: {"md": 7, "n": 42, "plies": 11, "eco": "D20", "ecoName": "Queen's Gambit Accepted: Old Variation", "eng": "ok"}, src: [3, 28, 29, 30], kind: 'puzzle', puzzleAt: 10,
        summary: 'Black tries to keep the pawn with ...b5 and falls for a queen move.',
        hint: 'The long diagonal opened when the c-pawn left. Which queen move hits a8 and b7?',
        pgn: `1. d4 d5 2. c4 dxc4 3. e3 b5 {Tries to keep the pawn.} 4. a4 c6 5. axb5 cxb5 6. Qf3 {Hits a8 through b7. Black loses a minor piece.}` },
      { id: 'bdg-trap', group: 'Puzzles', name: 'Puzzle: Diemer\'s knight mate (White to move)', as: 'w', check: {"md": 7, "n": 7, "plies": 15, "eco": "D00", "ecoName": "Blackmar-Diemer Gambit: Lemberger Countergambit, Lange Gambit", "eng": "ok"}, src: [19, 28, 29, 30], kind: 'puzzle', puzzleAt: 14,
        summary: 'Black grabs the bishop on c4 and misses a one-move mate.',
        hint: 'The black king is still on e8. Which knight move gives a check it cannot escape?',
        pgn: `1. d4 d5 2. e4 dxe4 3. Nc3 e5 4. Nxe4 exd4 5. Bb5+ c6 6. Bc4 Be6 7. Qe2 Bxc4 {A blunder.} 8. Nf6# {Double check from the knight and the queen on the e-file: mate.}` },
    ],
  },
];

// ---------------------------------------------------------------------------------------------
// The protocol behind the "Add opening" button. It is the same research recipe used for the three
// built-in openings, written as a prompt you can paste to Claude, plus an importer for the result.
export function researchPrompt({ name, side, rating }) {
  return `/verified-research Opening theory for the ${name} (I play it as ${side === 'b' ? 'Black' : 'White'}; my rating is about ${rating || 1100}).

Research at least 10 searches. Grade every source A/B/C and use at least two independent sources for any line. Give me:
1. The 4 to 6 main lines of the ${name} as SAN, each at least 8 plies long.
2. For each line, a short idea after the important moves, written as PGN comments like: 1. c4 {why this move} e5 {why this reply}
3. Plans for both sides, the traps (as separate "puzzle" lines with the move number where the puzzle starts), and the typical mistakes at 1000 to 1400.
4. The source list with tiers, and say which lines are single-sourced.

Then output ONLY the lines in this exact format so I can paste them into the Review Board:

[Line "Name of the line"]
[As "w" or "b"]
[Sources "wiki, chessbase"]
1. e4 {idea} e5 {idea} 2. ...

(Use one block per line. For a trap puzzle add [Kind "puzzle"] and [PuzzleAt "11"], where 11 is the number of plies shown before I have to find the move.)`;
}

// Parses text like the format above (or plain PGN with {comments}) into line objects.
export function parseImported(text, Chess) {
  const out = [];
  const blocks = text.replace(/\r/g, '').split(/\n\s*\n(?=\s*\[Line )/).map(s => s.trim()).filter(Boolean);
  for (const b of blocks) {
    const tag = k => { const m = b.match(new RegExp('\\[' + k + '\\s+"([^"]*)"\\]', 'i')); return m ? m[1] : ''; };
    const body = b.replace(/^\s*\[[^\]]*\]\s*$/gm, '').trim();
    if (!body) continue;
    out.push({
      id: 'imp-' + Math.random().toString(36).slice(2, 8), name: tag('Line') || 'Imported line', as: tag('As') === 'b' ? 'b' : 'w',
      src: [], srcText: tag('Sources'), kind: tag('Kind') === 'puzzle' ? 'puzzle' : 'line', puzzleAt: +tag('PuzzleAt') || 0,
      summary: 'Imported from research.', hint: '', pgn: body,
    });
  }
  if (!out.length && text.trim()) out.push({ id: 'imp-' + Math.random().toString(36).slice(2, 8), name: 'Imported line', as: 'w', src: [], kind: 'line', puzzleAt: 0, summary: 'Imported from pasted PGN.', hint: '', pgn: text.trim() });
  return out;
}

// Turns "1. e4 {idea} e5 ..." into { moves: [{san, note}], fens: [start, ...] } and checks every move for legality.
export function compileLine(Chess, pgn, startFen) {
  const clean = pgn.replace(/\[[^\]]*\]/g, ' ');
  const toks = []; const re = /\{([^}]*)\}|(\d+\.(?:\.\.)?)|([^\s{}]+)/g; let m;
  while ((m = re.exec(clean))) { if (m[1] != null) { if (toks.length) toks[toks.length - 1].note = ((toks[toks.length - 1].note || '') + ' ' + m[1]).trim(); } else if (m[3] && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(m[3])) toks.push({ san: m[3].replace(/[!?]+$/, '') }); }
  const c = new Chess(startFen); const moves = []; const fens = [c.fen()];
  for (const t of toks) {
    let mv; try { mv = c.move(t.san); } catch (e) { mv = null; }
    if (!mv) return { ok: false, error: 'Illegal move "' + t.san + '" after ' + moves.map(x => x.san).join(' ') };
    moves.push({ san: mv.san, uci: mv.from + mv.to + (mv.promotion || ''), from: mv.from, to: mv.to, color: mv.color, note: t.note || '' });
    fens.push(c.fen());
  }
  return { ok: true, moves, fens };
}

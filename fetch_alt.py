# The player's other account: last 6 monthly files from chess.com's published data API, one request at a time. Writes data/alt.pgn.
import json, os, time, urllib.request
U = 'hesaplaguetony'; os.makedirs('data', exist_ok=True)
if os.path.exists('data/alt.pgn'): os.remove('data/alt.pgn')
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'IXXXIXI-review-board (github.com/the-chess-idiot)'}), timeout=40).read().decode('utf-8')
        except Exception as e: print('retry', u, e); time.sleep(3 * (k + 1))
    raise SystemExit('ALT: chess.com could not be read for ' + U)
arch = json.loads(get(f'https://api.chess.com/pub/player/{U}/games/archives'))['archives'][-6:]
txt = '\n\n'.join(get(a + '/pgn') for a in arch)
open('data/alt.pgn', 'w').write(txt); print('alt files', len(arch), 'size', len(txt))

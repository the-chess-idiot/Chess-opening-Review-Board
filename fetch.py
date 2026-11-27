# Step 1: pull IXXXIXI's chess.com games and stats. Writes data/rows.json, data/stats.json, data/stats_api.json, data/all.json
import json, re, os, urllib.request, time, datetime, chess
from collections import Counter, defaultdict
U = 'ixxxixi'; os.makedirs('data', exist_ok=True)
def get(u):
    for k in range(4):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'IXXXIXI-review-board'}), timeout=40))
        except Exception as e: print('retry', u, e); time.sleep(3)
    raise SystemExit('chess.com unreachable: ' + u)
json.dump(get(f'https://api.chess.com/pub/player/{U}/stats'), open('data/stats_api.json', 'w'))
arch = get(f'https://api.chess.com/pub/player/{U}/games/archives')['archives']
allg = []
for u in arch:
    for x in get(u)['games']: x['_m'] = u[-7:]; allg.append(x)
json.dump(allg, open('data/all.json', 'w'))
def moves(p):
    body = p.split('\n\n', 1)[1] if '\n\n' in p else p
    body = re.sub(r'\{[^}]*\}', '', body); body = re.sub(r'\d+\.\.\.', '', body)
    return [t for t in body.split() if not re.match(r'^\d+\.$', t) and t not in ('1-0', '0-1', '1/2-1/2', '*')]
DRAW = ('agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient')
rows = []
for x in allg:
    if x.get('rules') != 'chess' or 'pgn' not in x: continue
    me = 'w' if x['white']['username'].lower() == U else 'b'; mine = x['white'] if me == 'w' else x['black']
    rows.append(dict(m=x['_m'], tc=x['time_class'], me=me, mv=moves(x['pgn']), s='W' if mine['result'] == 'win' else 'D' if mine['result'] in DRAW else 'L', end=x['end_time'], r=mine['rating']))
json.dump(rows, open('data/rows.json', 'w'))
# rolling window: last 6 months
now = datetime.date.today(); since = f"{(now.year if now.month > 6 else now.year - 1)}/{((now.month - 7) % 12) + 1:02d}"
hist = defaultdict(list)
for r in rows:
    if r['tc'] == 'rapid': hist[r['m']].append((r['end'], r['r']))
rh = [(m, sorted(v)[-1][1], len(v)) for m, v in sorted(hist.items())]
R = [r for r in rows if r['tc'] == 'rapid' and r['m'] >= since]
def fam(r):
    m = r['mv']
    if r['me'] == 'w': return {'c4': 'English (1.c4)', 'e4': '1.e4 (Vienna etc.)'}.get(m[0], 'Other White')
    if m[0] == 'e4': return 'Scandinavian (1.e4 d5)' if m[1] == 'd5' else 'Other vs 1.e4'
    if m[0] == 'd4': return {'d5': '1.d4 d5', 'f5': 'Dutch (1.d4 f5)'}.get(m[1], 'Other vs 1.d4')
    return 'Other vs flank openings'
st = defaultdict(Counter)
for r in R: st[fam(r)][r['s']] += 1
ends = Counter(); stale = Counter(); V = {'p': 1, 'n': 3, 'b': 3, 'r': 5, 'q': 9, 'k': 0}
for x in allg:
    if x['time_class'] != 'rapid' or x['_m'] < since or x.get('rules') != 'chess': continue
    me = 'white' if x['white']['username'].lower() == U else 'black'; res = x[me]['result']; ends[res] += 1
    if res == 'stalemate':
        b = chess.Board(x['fen']); mat = sum(V[p.symbol().lower()] * (1 if p.color == (me == 'white') else -1) for p in b.piece_map().values())
        stale['ahead' if mat > 0 else 'behind' if mat < 0 else 'level'] += 1
json.dump({'since': since, 'hist': rh, 'fam': {k: dict(v) for k, v in st.items()}, 'ends': dict(ends), 'stale': dict(stale)}, open('data/stats.json', 'w'))
print('games', len(rows), 'rapid in window', len(R), 'since', since)

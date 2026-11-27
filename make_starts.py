# Step: decide which positions from your games get a "From your games" line: the base list plus any frequent new ones.
import json
base = json.load(open('base_starts.json')); R = json.load(open('data/mine_report.json'))['ops']
def txt(path, mv):
    s = ''
    for i, m in enumerate(path + [mv]):
        if i % 2 == 0: s += f'{i // 2 + 1}.'
        s += m + ' '
    return s.strip()
have = {(b['op'], ' '.join(b['path'])) for b in base}; out = list(base)
for op, o in R.items():
    for lst, need, why in ((o['dev_opp'], 8, "A move your opponents often play against you."), (o['dev_me'], 7, "Your own move order here.")):
        for path, mv, n in lst:
            full = path + [mv]; k = (op, ' '.join(full))
            if n < need or k in have or len(full) > 12: continue
            have.add(k); out.append({'op': op, 'name': txt(path, mv), 'group': 'From your games', 'path': full, 'why': why})
json.dump(out, open('data/starts.json', 'w')); print('starts', len(out), 'new', len(out) - len(base))

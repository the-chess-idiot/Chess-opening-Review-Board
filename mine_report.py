import json, math, chess
from collections import Counter, defaultdict
D=json.load(open('data/mine_eval.json')); C=D['cache']; G=D['games']
L=json.load(open('data/lines.json'))
key=lambda f:' '.join(f.split(' ')[:4])
def wp(cp): cp=max(-1000,min(1000,cp)); return 50+50*(2/(1+math.exp(-0.00368208*cp))-1)
def ev(f): return C[key(f)]['lines'][0]['cp'] if C.get(key(f)) and C[key(f)]['lines'] else 0
# repertoire trie per opening (SAN prefixes)
book=defaultdict(set)
for l in L:
    for k in range(1,len(l['san'])+1): book[l['op']].add(tuple(l['san'][:k]))
out={'ops':{}}
for op in ['english','scandi','d4d5']:
    gs=[g for g in G if g['op']==op]
    rec=Counter(g['s'] for g in gs)
    dev_me=Counter(); dev_opp=Counter(); mist=defaultdict(list); accs=[]; path_cnt=Counter(); first_dev_ply=[]
    for gi,g in enumerate(gs):
        ps=g['ps']; sans=[p['san'] for p in ps if 'san' in p]
        k=0
        while k<len(sans) and tuple(sans[:k+1]) in book[op]: k+=1
        if k<len(sans):
            who='w' if k%2==0 else 'b'
            node=(tuple(sans[:k]), sans[k])
            (dev_me if who==g['me'] else dev_opp)[node]+=1
            first_dev_ply.append(k)
        for n in range(1,min(len(sans),16)+1): path_cnt[tuple(sans[:n])]+=1
        losses=[]
        for i,p in enumerate(ps[:-1]):
            if 'san' not in p: continue
            mover='w' if i%2==0 else 'b'
            if mover!=g['me']: continue
            sgn=1 if mover=='w' else -1
            b=wp(sgn*ev(p['fen'])); a=wp(sgn*ev(ps[i+1]['fen'])); loss=max(0,b-a)
            losses.append(loss)
            best=C[key(p['fen'])]['best'] if C.get(key(p['fen'])) else None
            if loss>=10 and b<90 and best and best!=p['uci']:
                mist[key(p['fen'])].append({'gi':gi,'ply':i,'san':p['san'],'best':best,'loss':round(loss,1),'fen':p['fen'],'path':sans[:i]})
        if losses: accs.append(sum(max(0,min(100,103.1668*math.exp(-0.04354*x)-3.1669)) for x in losses)/len(losses))
    rec_m=sorted(mist.values(), key=lambda v:(-len(v),-sum(x['loss'] for x in v)))
    out['ops'][op]={'n':len(gs),'W':rec['W'],'D':rec['D'],'L':rec['L'],'acc':round(sum(accs)/len(accs),1) if accs else None,
        'dev_me':[(list(a),b,c) for (a,b),c in dev_me.most_common(12)],'dev_opp':[(list(a),b,c) for (a,b),c in dev_opp.most_common(15)],
        'avg_book':round(sum(first_dev_ply)/len(first_dev_ply)/2,1) if first_dev_ply else None,
        'mistakes':[{'n':len(v),'san':Counter(x['san'] for x in v).most_common(1)[0][0],'best':v[0]['best'],'loss':round(sum(x['loss'] for x in v)/len(v),1),'fen':v[0]['fen'],'path':v[0]['path'],'ply':v[0]['ply']} for v in rec_m[:12]],
        'paths':{' '.join(k):c for k,c in path_cnt.items() if c>=3}}
    o=out['ops'][op]; print(f"\n== {op}: {o['n']} games  +{o['W']} ={o['D']} -{o['L']}  acc {o['acc']}  book until move ~{o['avg_book']}")
    print(' opp leaves book:', [(' '.join(a[-3:]), b, c) for a,b,c in o['dev_opp'][:10]])
    print(' I leave book:', [(' '.join(a[-3:]), b, c) for a,b,c in o['dev_me'][:8]])
    print(' recurring mistakes:', [(m['n'], ' '.join(m['path'][-2:]), m['san'], '->', m['best'], m['loss']) for m in o['mistakes'][:8]])
json.dump(out,open('data/mine_report.json','w'))

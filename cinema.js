/* The cinema look: the lobby, the seats you move around with, the film strip and the scene behind the page.
   The board, engine, openings, puzzles and stats all live in app.js; this file only reads them through window.RB. */
{
const $=i=>document.getElementById(i),P2=Math.PI*2,sin=Math.sin,cos=Math.cos;
let seed=7;const rnd=(a=0,b=1)=>{seed=seed*16807%2147483647;return a+(b-a)*(seed/2147483647)};
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const E=s=>RB.esc(s);
const svg=(vb,x,c='')=>`<svg viewBox="${vb}" class="${c}" aria-hidden="true">${x}</svg>`;
const full=x=>`<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">${x}</svg>`;
/* a small still board for film frames, cards and sleeves; colours come from --L and --D */
const mini=(fen,flip)=>{let o='<rect width="8" height="8" fill="var(--L)"/>'+many(64,i=>(i%8+(i>>3))%2?`<rect x="${i%8}" y="${i>>3}" width="1.01" height="1.01" fill="var(--D)"/>`:'');
  fen.split(' ')[0].split('/').forEach((r,y)=>{let x=0;for(const c of r){if(c>'0'&&c<'9')x+=+c;else{const k=(c<'a'?'w':'b')+c.toLowerCase();o+=`<use href="#p-${k}" x="${flip?7-x:x}" y="${flip?7-y:y}" width="1" height="1"/>`;x++}}});return `<svg viewBox="0 0 8 8" class="mini" aria-hidden="true">${o}</svg>`};
const symbols=()=>{const d=$('syms')||document.createElement('div');d.id='syms';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.innerHTML='<svg>'+Object.entries(PIECES).map(([k,u])=>`<symbol id="p-${k}" viewBox="0 0 45 45"><image href="${u}" width="45" height="45"/></symbol>`).join('')+'</svg>';document.body.prepend(d)};
const pc=(k,x,y,s,c='')=>`<use href="#p-${k}" x="${x}" y="${y}" width="${s}" height="${s}" class="${c}"/>`;

/* ---------- facts the rooms are built from ---------- */
const SHORT=[[/^English/,'English','english','1.c4','wn'],[/^Scand/,'Scandinavian','scandi','1.e4 d5','bq'],[/Vienna/,'Vienna','vienna','1.e4','wb'],[/^1\.d4 d5|Queen/,"Queen's Pawn",'d4d5','1.d4 d5','bp'],[/Dutch/,'Dutch','dutch','1.d4 f5','br'],[/French/,'French','french','1.e4 e6','bb'],[/Caro/,'Caro-Kann','caro','1.e4 c6','bp'],[/Alekhine/,'Alekhine','alekscandi','1.e4 Nf6','bn'],[/Sicilian/,'Sicilian','sicd5','1.e4 c5','bp'],[/Nimzowitsch Def|Nimzowitsch: Sc/,'Nimzowitsch','nimzoscandi','1.e4 Nc6','bn'],[/Falkbeer|King's Gambit/,'Falkbeer','falkbeer','1.e4 e5 2.f4 d5','bp'],[/Elephant/,'Elephant','elephant','1.e4 e5 2.Nf3 d5','bp'],[/^Other 1\.e4/,'Open games','opend5','1.e4 e5','bp'],[/^Against the English/,'Anti-English','engd5','1.c4','bp'],[/^Against flank/,'Flank openings','flankd5','1.Nf3','bn'],[/^Queen's Pawn with/,"Queen's Pawn",'d4d5two','1.d4 Nf6','bp']];
/* these lines are for Black only; a White game in the same family has no page of its own */
const BLACKONLY=['alekscandi','sicd5','nimzoscandi','falkbeer','elephant'];
function pageOf(f,h){const own=RB.OPENINGS.find(o=>o.name===f.name.replace(/\((White|Black)\)$/,'(as $1)')),id=h&&RB.OPENINGS.some(o=>o.id===h[2])&&!(/\(White\)$/.test(f.name)&&BLACKONLY.includes(h[2]))?h[2]:'',n=i=>((RB.CB.ops||{})[i]||{}).n||0;return own&&(!id||n(own.id)>n(id))?own.id:id}
function facts(){
  const M=RB.MY,C=RB.CB,cls=M.cls||'rapid',r=M.ratings&&M.ratings[cls]||{},ops=[];
  if(C.both){const m=new Map();C.fams.forEach((l,a)=>{for(const f of l){if(/^Other/.test(f.name)||a&&/^1\./.test(f.name))continue;const h=SHORT.find(s=>s[0].test(f.name)),id=pageOf(f,h),w=/\(White\)$/.test(f.name)?'w':/\(Black\)$/.test(f.name)?'b':h&&/^(english|vienna)$/.test(h[2])?'w':'b',name=h?h[1]:f.name.replace(/ \(.*/,''),k=name+w,o=m.get(k)||{as:w==='w'?'as White':'as Black',W:0,D:0,L:0,name,id,m:h?h[3]:'',k:h?h[4]:'wp'};o.W+=f.W;o.D+=f.D;o.L+=f.L;if(!o.id)o.id=id;m.set(k,o)}});for(const o of m.values()){const q=(C.ops||{})[o.id];if(q&&q.n)Object.assign(o,{W:q.W,D:q.D,L:q.L})}for(const o of[...m.values()].map(o=>({...o,n:o.W+o.D+o.L,p:RB.pct(o.W,o.D,o.L)})).sort((a,b)=>b.n-a.n).slice(0,5))ops.push(o)}
  else for(const f of M.fam||[]){if(/^Other/.test(f.name))continue;const h=SHORT.find(s=>s[0].test(f.name)),n=f.W+f.D+f.L;ops.push({as:/\(White\)$/.test(f.name)?'as White':/\(Black\)$/.test(f.name)?'as Black':'',n,p:RB.pct(f.W,f.D,f.L),name:h?h[1]:f.name.replace(/ \(.*/,''),id:pageOf(f,h),m:h?h[3]:'',k:h?h[4]:'wp'});if(ops.length===5)break}
  for(const o of ops)o.two=ops.filter(x=>x.name===o.name).length>1?o.as+', ':'';
  if(!ops.length)for(const o of RB.OPENINGS.slice(0,5)){const h=SHORT.find(s=>s[2]===o.id);ops.push({n:0,p:null,name:h?h[1]:o.name.split(':')[0],id:o.id,m:h?h[3]:'',k:h?h[4]:'wp'})}
  const rest=RB.OPENINGS.filter(o=>!ops.some(x=>x.id===o.id)).map(o=>{const h=SHORT.find(s=>s[2]===o.id),q=(C.ops||{})[o.id],n=q&&q.n||0;return{id:o.id,name:h?h[1]:o.name.replace(/ \(.*/,''),two:'',n,p:n?RB.pct(q.W,q.D,q.L):null,m:h?h[3]:'',k:h?h[4]:o.side==='b'?'bp':'wp'}}).sort((a,b)=>b.n-a.n);
  let nx=null,nxo=null;for(const id of['english','scandi','d4d5']){const o=RB.getOpening(id);const l=o&&RB.nextUp(o);if(l){nx=l;nxo=o;break}}
  const g=RB.S.g,ht=g&&g.headers||{},res=g?RB.resultFor(ht):null;
  const mine=[ht.White,ht.Black].some(RB.isMe);
  return{mine,who:M.user||'',cls,cur:r.cur,best:r.best,games:M.scanned||0,hist:(M.hist||[]).filter(h=>h[2]>=3),ops,rest,nx,nxn:nx?RB.fq(nx).n:0,g,res,vs:g?(RB.S.player==='w'?ht.Black:ht.White)||'?':'',date:ht.Date||'',title:g?title(g,res):'No game yet',pz:RB.PZ.me.r,solved:Object.values(RB.PZ.done).filter(v=>v===1).length,rec:RB.store.get('recent',[]),lines:RB.OPENINGS.reduce((a,o)=>a+o.lines.length,0),nop:RB.OPENINGS.length,streak:RB.streak(),lv:RB.levelOf(RB.XP.xp)};
}
function wins(g){return g.pos.map(p=>{const s=p.terminal?p.terminal.score:p.lines&&p.lines[0]?p.lines[0].score:null;return s?RB.winPct(s,'w'):null})}
/* the position before 16.Qb8+ */
const OPERA='4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 1 16';
/* the famous game shown until you load one of your own: Morphy, Paris 1858 */
function opera(g){return /Morphy/.test((g.headers||{}).White||'')&&g.moves.length===33&&g.moves[30].san==='Qb8+'}
function title(g,res){const h=g.headers||{},vs=(RB.S.player==='w'?h.Black:h.White)||'your opponent',mine=[h.White,h.Black].some(RB.isMe);
  if(opera(g))return 'The Night at the Opera';if(!mine)return `${h.White||'White'} against ${h.Black||'Black'}`;if(res.cls==='loss')return `Lost to ${vs}`;if(res.cls==='win')return `Beat ${vs}`;return res.t==='½'?`Drew with ${vs}`:`Game with ${vs}`}
/* the move that cost the most, for the still on the home page */
function turn(g){if(!g||!g.done||!g.moves.length)return null;const w=RB.S.player==='w';let last=50;const y=wins(g).map(v=>{v=v==null?last:(last=v);return w?v:100-v});
  let b=null;for(let p=1;p<y.length;p++){if((p%2===1)!==w)continue;const d=y[p-1]-y[p];if(d>12&&(!b||d>b.d))b={p,d,was:y[p-1]}}
  return b&&{...b,san:`${Math.ceil(b.p/2)}${b.p%2?'.':'...'}${g.moves[b.p-1].san}`,fen:g.pos[b.p-1].fen}}
const MON=['Jan','Feb','Mar','Apr','May','June','July','Aug','Sept','Oct','Nov','Dec'];
const day=d=>{const m=/^(\d{4})\.(\d\d)\.(\d\d)/.exec(d||'');return m?`${MON[m[2]-1]} ${+m[3]}`:''};
/* what the prop shows: a game, or progress through a line or puzzle */
function state(){
  const S=RB.S;
  if(S.op){const c=RB.compiled(S.op.l);return{kind:'op',n:c.moves.length,i:S.op.idx,fens:c.fens,side:S.op.side,done:S.op.done,name:S.op.l.name}}
  const g=S.g;if(!g||!g.moves.length)return null;
  let last=50;const y=wins(g).map(v=>v==null?last:(last=v));
  return{kind:'game',n:g.moves.length,i:S.ply,y,cls:g.cls||[],fens:g.pos.map(p=>p.fen),san:g.moves.map(m=>m.san),side:S.player,g};
}
const PW=()=>Math.max(320,Math.round($('prop').clientWidth||1000));
const lab=(s,p)=>p?`${Math.ceil(p/2)}${p%2?'.':'...'} ${s.san[p-1]}`:'Start';
const BADS={blunder:1,mistake:1,miss:1},hurt=(s,p)=>BADS[s.cls[p-1]];
const at=(s,w,h,m=10)=>p=>[m+p/s.n*(w-2*m),h-m-(s.y[p]/100)*(h-2*m)];
const path=(s,f,a=0,b=s.n)=>{let d='';for(let p=a;p<=b;p++){const[x,y]=f(p);d+=(p===a?'M':'L')+x.toFixed(1)+' '+y.toFixed(1)}return d};
const hits=(s,w,h)=>many(s.n+1,p=>`<rect data-ply="${p}" x="${(p-.5)/s.n*w}" width="${w/s.n+.5}" height="${h}" fill="transparent"/>`);
const go=(t,x,c='btn pri')=>`<button class="${c}" data-tabgo="${t}">${x}</button>`;
const opb=(o,x,c,st='')=>`<button class="${c}" data-opgoto="${o.id}" style="${st}" title="${E(o.name)}">${x}</button>`;
const won=o=>o.p==null?'not played yet':`${o.p}% score`;
const nxb=f=>f.nx?`<button class="btn pri" data-opopen="${f.nx&&RB.OPENINGS.find(o=>o.lines.includes(f.nx)).id}|${f.nx.id}">Drill it</button>`:go('openings','Pick a line');
const nxt=f=>f.nx?`${E(f.nx.name)}. You have reached it in ${f.nxn} games.`:'Load your games to see which lines you meet most.';
const all=f=>`<button class="btn" data-tabgo="openings">All ${f.nop} openings</button>`;


/* where you can go; drawn as the front row of seats */
const ROOMS=[['home','Home'],['review','Replay'],['analysis','Explore'],['openings','Openings'],['concepts','Concepts'],['blind','Blindfold'],['puzzles','Solve'],['stats','Progress'],['load','Add games']];
const HEADS={analysis:'Analysis board',openings:'Openings',concepts:'Concepts',blind:'Blindfold',puzzles:'Puzzles',stats:'Progress',load:'Add games'};
/* One film poster per opening: a chess pun for a title, pieces for a cast, drawn in flat deco shapes. All original art. */
const T=(x,y,s,t,f,o='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-family="Antonio,Impact,sans-serif" font-weight="700" ${o}>${E(t)}</text>`;
const R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const D=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,Ci=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,Ln=(d,c,w=1)=>D(d,'none',`stroke="${c}" stroke-width="${w}"`);
/* a line of title that fills the width */
const W=(y,s,t,f,x=9,w=102)=>T(x,y,s,t,f,`textLength="${w}" lengthAdjust="spacingAndGlyphs"`);
const C=(y,s,t,f,o='')=>T(60,y,s,t,f,`text-anchor="middle" ${o}`);
const rays=(x,y,n,f,a=0,b=360,r=190)=>many(n,k=>{const w=(b-a)/n,q=(a+k*w)*Math.PI/180,z=q+w*Math.PI/360;return D(`M${x} ${y}L${(x+r*cos(q)).toFixed(1)} ${(y+r*sin(q)).toFixed(1)}L${(x+r*cos(z)).toFixed(1)} ${(y+r*sin(z)).toFixed(1)}Z`,f)});
/* A character: a piece standing with its feet on y, centred on x, h tall. With a hat, the head is cut at the brim so nothing shows through it.
   Hats and props are drawn on the same 100 x 100 grid as the pieces, with the feet at 94. */
let cutN=0;
const Act=(k,x,y,h,o={})=>{const z=h/100,id='hc'+(++cutN),body=window.pieceNew(k[1],k[0]==='w');
  return `<g transform="translate(${x} ${y})${o.rot?` rotate(${o.rot})`:''} scale(${o.flip?-z:z} ${z}) translate(-50 -95.5)">${o.back||''}${o.cut?`<clipPath id="${id}"><path d="M-30 ${o.cut}H130V120H-30Z"/></clipPath><g clip-path="url(#${id})">${body}</g>`:body}${o.on||''}</g>`};
const ink='#1a1315';
const HAT={
 /* felt hat with a band: a..b is the brim, c..d the crown, y the brim line, t the top */
 felt:(a,b,c,d,y,t,f,band)=>D(`M${c} ${y}L${c+4} ${t+4}Q${(c+d)/2-6} ${t-3} ${(c+d)/2} ${t+3}Q${(c+d)/2+6} ${t-3} ${d-4} ${t+4}L${d} ${y}Z`,f,`stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"`)+D(`M${c+.8} ${y-8}H${d-.8}L${d} ${y}H${c}Z`,band)+D(`M${a} ${y-1}Q${(a+b)/2} ${y-6} ${b} ${y-1}Q${b+1} ${y+5} ${b-5} ${y+5}H${a+5}Q${a-1} ${y+5} ${a} ${y-1}Z`,f,`stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"`),
 pillbox:(a,b,y,t,f,band)=>D(`M${a} ${y+3}V${t+3}Q${(a+b)/2} ${t-4} ${b} ${t+3}V${y+3}Z`,f,`stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"`)+D(`M${a+1.4} ${y-6}H${b-1.4}V${y-1}H${a+1.4}Z`,band)+Ci((a+b)/2,t-3,3.4,band,`stroke="${ink}" stroke-width="2"`),
 beret:(a,b,y,t,f)=>D(`M${a} ${y-3}Q${a-3} ${t} ${(a+b)/2-3} ${t}Q${b+5} ${t+1} ${b} ${y-3}Z`,f,`stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"`)+D(`M${a+6} ${y-4}H${b-6}V${y+3}H${a+6}Z`,f,`stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"`)+Ln(`M${(a+b)/2-3} ${t}l3-7`,ink,3),
 horned:(a,b,y,t,f,horn)=>D(`M${a+3} ${y-6}Q${a-16} ${y-8} ${a-13} ${t-12}Q${a-5} ${y-20} ${a+8} ${y-18}Z`,horn,`stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"`)+D(`M${b-3} ${y-6}Q${b+16} ${y-8} ${b+13} ${t-12}Q${b+5} ${y-20} ${b-8} ${y-18}Z`,horn,`stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"`)+D(`M${a} ${y}Q${a+2} ${t} ${(a+b)/2} ${t}Q${b-2} ${t} ${b} ${y}Z`,f,`stroke="${ink}" stroke-width="2.6"`)+D(`M${a-2} ${y-4}H${b+2}V${y+4}H${a-2}Z`,'#d9a02f',`stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"`),
 pilot:(a,b,y,t,f,badge)=>D(`M${a+3} ${y}V${t+9}Q${a-6} ${t+3} ${a-1} ${t}Q${(a+b)/2} ${t-8} ${b+4} ${t}Q${b+7} ${t+4} ${b-3} ${t+9}V${y}Z`,f,`stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"`)+D(`M${a-12} ${y+4}Q${a-6} ${y-3} ${a+3} ${y-3}H${b-3}V${y+4}Z`,ink)+D(`M${(a+b)/2-7} ${t+7}l7-4 7 4-7 5z`,badge)};
const shades=(x1,x2,y,c=ink)=>D(`M${x1-3} ${y-1}H${x2+3}V${y+1.5}H${x2}L${x2-3} ${y+8}H${(x1+x2)/2+3}L${(x1+x2)/2} ${y+3}L${(x1+x2)/2-3} ${y+8}H${x1+3}L${x1} ${y+1.5}H${x1-3}Z`,c,'stroke="#f4e6cc" stroke-width="1.4"');
const bow=(x,y,f)=>D(`M${x-12} ${y-6}L${x-2} ${y-1}H${x+2}L${x+12} ${y-6}V${y+7}L${x+2} ${y+2}H${x-2}L${x-12} ${y+7}Z`,f,`stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"`);
/* a paper margin all round, so the picture is cut cleanly like a printed sheet */
const Fr=(c,m)=>`<path fill-rule="evenodd" d="M0 0H120V170H0ZM5 5V165H115V5Z" fill="${m}"/><path d="M5 5H115V165H5Z" fill="none" stroke="${c}" stroke-width="1"/>`;
const FILM={
 english:()=>['Knights Out',R(0,0,120,170,'#20342d')+Ci(97,23,10,'#e9d9ae')+D('M0 118V54H10V40L22 27L34 40V50H46V30H74V50H86V40L98 34V54H120V118Z'.replace('L98 34V54H120','V54H120'),'#152420')+D('M44 30L60 16L76 30Z','#152420')+R(18,44,8,10,'#d9a02f')+R(0,117,120,2,'#d9a02f')+R(0,119,120,51,'#152420')
   +Act('bn',21.5,116,40,{flip:1})+Act('bn',98.5,116,40)+Act('wn',60,116,74,{cut:23,on:HAT.felt(16,84,27,72,21,-12,'#7a4a24','#d9a02f')})+W(145,22,'KNIGHTS OUT','#e9d9ae',12,96)+C(158,8.5,'1.c4. Both of them did it.','#d9a02f')+Fr('#d9a02f','#152420')],
 scandi:()=>['The Knightman',R(0,0,120,170,'#0f2a3a')+rays(60,60,20,'#15394d')+Ci(60,56,36,'#dfe3dc')+Act('bn',60,95,66,{cut:24,on:HAT.horned(27,74,22,-1,'#8fa3a8','#f4e6cc')})+D('M8 84Q12 95 22 95H98Q108 95 112 84Q113 116 92 118H28Q7 116 8 84Z','#8a2f24')+Ln('M20 103H100','#5d1c16',1.4)+many(6,k=>Ci(25+k*14,106,5.4,k%2?'#dfe3dc':'#d9a02f','stroke="#1a1315" stroke-width="1"')+Ci(25+k*14,106,1.5,ink))
   +D('M0 118q7.5-6 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0V127H0Z','#2b7a95')+R(0,125,120,45,'#0b1f2b')+W(149,21,'THE KNIGHTMAN','#dfe3dc',12,96)+C(160,8.5,'1.e4 d5 2.exd5 Nf6','#d9a02f')+Fr('#dfe3dc','#0b1f2b')],
 vienna:()=>['The Grand Bishop Hotel',R(0,0,120,170,'#17474b')+D('M12 118V46H28V32H92V46H108V118Z','#d8c69c')+D('M42 32Q60 4 78 32Z','#2f8a8c')+Ln('M60 18V9','#f3dc9c',1.4)+R(12,46,96,2.4,'#a88f5c')+R(28,32,64,2,'#a88f5c')+D('M36 118V74A24 24 0 0 1 84 74V118Z','#5a1522')+Ln('M36 118V74A24 24 0 0 1 84 74V118','#f3dc9c',2)
   +many(2,k=>many(2,r=>D(`M${19+k*74} ${70+r*19}v-9a4 4 0 0 1 8 0v9z`,'#7d3b3c')))+Act('wb',60,117,60,{cut:23,on:HAT.pillbox(33,67,22,3,'#a82f3a','#f3dc9c')})+Act('bp',23,117,30)+Act('bp',97,117,30)+R(0,117,120,53,'#7d1f2e')+C(132,9,'THE GRAND','#f3dc9c')+W(149,17,'BISHOP HOTEL','#f3dc9c',12,96)+C(160,8,'1.e4 e5 2.Nc3','#e0a89c')+Fr('#f3dc9c','#5a1522')],
 d4d5:()=>['The Last Endgame',R(0,0,120,170,'#e2b25a')+rays(60,36,24,'#d9a249')+Ci(60,36,19,'#c5472d')+R(0,106,120,64,'#2a1720')+many(8,k=>D(`M${k*15} 106h15l${((k+1)*15-60)*.35+0} 14h${-15-15*.35}z`,k%2?'#4a2b34':'#2a1720'))+Act('wk',30,113,55)+Act('bk',90,113,55)+Act('wp',60,113,31)+C(129.5,9,'THE LAST','#e2b25a')+W(151,20.5,'ENDGAME','#f4e6cc',14,92)+C(161.5,8,'1.d4 d5','#e2b25a')+Fr('#e2b25a','#2a1720')],
 dutch:()=>['Rook Runner',R(0,0,120,170,'#141d2b')+Ci(60,32,20,'#e0702f')+many(4,k=>R(36,33+k*5,48,1.4+k*.7,'#141d2b'))+many(4,k=>{const x=[0,17,89,104][k],w=[15,14,14,16][k],h=[74,52,58,82][k];return D(`M${x} 118V${118-h}h${w/5}v-4h${w/5}v4h${w/5}v-4h${w/5}v4h${w/5}V118Z`,k%2?'#2a4356':'#22384a')+many(4,r=>R(x+3+(r%2)*5,118-h+8+r*11,3,5,(k+r)%3?'#4d9aa3':'#f0a04b'))})+Act('br',60,117,72,{on:R(26,44,48,8,'#f0a04b')+R(26,44,48,8,'none')})
   +many(10,k=>Ln(`M${[14,26,36,88,98,30,86,106,18,94][k]} ${[14,22,10,14,30,42,44,16,32,46][k]}l-2.4 8`,'#6fa3b5',.7))+R(0,117,120,53,'#0d141e')+R(0,117,120,1.6,'#e0702f')+W(146,22,'ROOK RUNNER','#f0a04b',12,96)+C(159,8.5,'1.d4 f5. Rain on every file.','#8fc0c4')+Fr('#e0702f','#0d141e')],
 french:()=>['Midnight in Pawns',R(0,0,120,170,'#1a2450')+many(16,k=>Ci([12,22,34,16,28,40,80,72,106,112,84,46,10,110,76,36][k],[14,30,18,46,58,38,14,30,48,16,52,12,64,62,44,50][k],k%4?.7:1.2,'#f2dc9a'))+Ci(97,26,9,'#f2dc9a')+Ci(101,23,8.4,'#1a2450')+D('M42 117L53 66L57.4 24L58.6 12H61.4L62.6 24L67 66L78 117H70Q60 92 50 117Z','#c99a3d')+R(50.5,64,19,3.4,'#1a2450')+R(46,88,28,3.4,'#1a2450')
   +Act('bp',24,116,62,{cut:35,on:HAT.beret(32,68,34,19,'#a82f3a')})+Act('wp',96,116,62,{cut:35,flip:1,on:HAT.beret(32,68,34,19,'#2f5d8c')})+R(0,116,120,2,'#c99a3d')+R(0,118,120,52,'#121a3c')+W(135,12,'MIDNIGHT IN','#f4e6cc',26,68)+W(153,18,'PAWNS','#f2dc9a',26,68)+C(162,7.5,'1.e4 e6','#8d9bd0')+Fr('#c99a3d','#121a3c')],
 caro:()=>['Mission: Impassable',R(0,0,120,170,'#b5301f')+D('M0 0H52L120 58V118H0Z','#c64331')+R(66,60,54,58,'#5d1812')+many(6,r=>many(4,k=>R(66+k*16-(r%2?8:0)+.8+(r%2&&!k?8:0),61+r*9.6,(r%2&&!k?6.4:14.4),8,'#7a2318')))+R(64,57,56,4,'#f4e6cc')+Act('wp',74,57,28)+Act('wp',89.5,57,28)+Act('wp',105,57,28)+Act('bb',34,117,80,{flip:1})+R(0,117,120,53,'#1b0f0f')+W(135,12.5,'MISSION:','#e0604a',34,52)+W(153,16,'IMPASSABLE','#f4e6cc',12,96)+C(162,7.5,'1.e4 c6','#e0a89c')+Fr('#f4e6cc','#1b0f0f')],
 falkbeer:()=>['The Pawn Strikes Back',R(0,0,120,170,'#0e1430')+many(18,k=>Ci([12,30,52,20,42,64,78,110,14,58,70,46,26,104,86,36,112,8][k],[16,10,18,34,42,8,30,50,58,34,52,60,50,64,12,26,72,78][k],k%4?.6:1.1,'#e8ecf4'))+Ci(94,28,15,'#4c6a9a')+D('M79 28a15 15 0 0 1 30 0z','#6f8fbe')+Ln('M75 33Q94 40 112 25','#e8ecf4',1.4)+Act('bp',32,117,84)+Act('wk',78,111,56,{rot:20})+many(3,k=>Ln(`M${54-k*2} ${66+k*9}h${11-k*2}`,'#ffd05e',2))+R(0,117,120,53,'#0a0e22')+R(0,117,120,1.6,'#ffd05e')+C(131,9,'THE PAWN','#ffd05e')+W(149,17,'STRIKES BACK','#ffd05e',12,96)+C(160,8,'1.e4 e5 2.f4 d5','#8fa4cf')+Fr('#ffd05e','#0a0e22')],
 elephant:()=>['Jurassic Pawn',R(0,0,120,170,'#1f4a31')+Ci(60,60,44,'#e8ab42')+D('M0 118V58Q14 62 18 80Q22 66 32 66Q24 80 24 100L22 118Z','#12301f')+D('M120 118V58Q106 62 102 80Q98 66 88 66Q96 80 96 100L98 118Z','#12301f')+D('M0 0H34Q12 8 0 34Z','#12301f')+D('M120 0H86Q108 8 120 34Z','#12301f')+Act('bp',60,117,120,{on:Ci(45,42,2.6,'#e9bd68')+Ci(55,42,2.6,'#e9bd68')+D('M38 49.6l3 5 3-5 3 5 3-5 3 5 3-5 3 5 3-5z','#f4e6cc')})+Act('wn',19,117,24,{flip:1})+Act('wp',101,117,24)+R(0,117,120,53,'#0d2216')+W(144,21,'JURASSIC PAWN','#e8ab42',12,96)+C(157,8.5,'1.e4 e5 2.Nf3 d5','#f4e6cc')+Fr('#e8ab42','#0d2216')],
 nimzoscandi:()=>['Knight Fever',R(0,0,120,170,'#3a1746')+rays(60,20,18,'#4d1f5b')+Ln('M60 4.5V10','#f4e6cc',1)+Ci(60,20,10.5,'#f4e6cc')+many(3,k=>Ln(`M${50.4+[2,0,2][k]} ${15+k*5}H${69.6-[2,0,2][k]}`,'#8a5f9a',.8)+Ln(`M${55+k*5} ${[11,9.6,11][k]}V${[29,30.4,29][k]}`,'#8a5f9a',.8))+many(8,k=>R(k*15,110,15,6,['#e2577a','#f0b63f','#3fa7a0','#8a4a9a'][k%4]))+many(8,k=>R(k*15,116,15,6,['#3fa7a0','#8a4a9a','#e2577a','#f0b63f'][k%4]))+Act('wn',60,111,84,{on:shades(28,58,28)+bow(52,62,'#e2577a')})+R(0,122,120,48,'#240d2d')+W(147,22,'KNIGHT FEVER','#f0b63f',12,96)+C(159.5,8.5,'1.e4 Nc6 2.d4 d5','#f4e6cc')+Fr('#f0b63f','#240d2d')],
 alekscandi:()=>['Chase Me If You Can',R(0,0,120,170,'#ead9b8')+D('M0 30L120 8V20L0 42Z','#d4622a')+D('M0 48L120 26V32L0 54Z','#2f7f86')+Act('bn',87,115,66,{flip:1,cut:26,on:HAT.pilot(29,72,24,3,'#26415e','#f0b63f')})+Act('wp',16,115,33)+Act('wp',34,115,33)+Act('wp',52,115,33)+many(3,k=>Ln(`M${44-k*5} ${66+k*7}h${18-k*4}`,'#26415e',1.8))+R(0,115,120,55,'#26415e')+many(8,k=>R(k*15+(0),115,7.5,3,'#f0b63f'))+C(131.5,9.5,'CHASE ME','#f0b63f')+W(151,18,'IF YOU CAN','#ead9b8',14,92)+C(161.5,8,'1.e4 Nf6','#8fb7bf')+Fr('#ead9b8','#26415e')],
 sicd5:()=>['The Rookfather',R(0,0,120,170,'#1a0e0d')+D('M22 118V58A38 38 0 0 1 98 58V118Z','#6b1d22')+Ln('M22 118V58A38 38 0 0 1 98 58V118','#b98a5a',1.2)+Act('br',60,117,74,{cut:23,on:HAT.felt(8,92,22,78,22,-13,'#d9c79f','#8d1b2a')+bow(50,52,'#8d1b2a')})+Act('bp',14,117,28)+Act('bp',106,117,28)+R(0,117,120,1.6,'#b98a5a')+C(130,8.5,'THE','#b98a5a')+W(150,18.5,'ROOKFATHER','#ead9b8',12,96)+C(161,8,'1.e4 c5','#b98a5a')+Fr('#b98a5a','#120908')],
 opend5:()=>['Back to the Center',R(0,0,120,170,'#2b1d4f')+R(0,48,120,14,'#7a2d6b')+R(0,60,120,12,'#d1457a')+R(0,71,120,12,'#f08a3c')+R(0,82,120,42,'#1a1233')+D('M55.5 82H64.5L80 124H40Z','#4a3c78')+many(4,k=>D(`M${59.4-k*.3} ${85+k*9.5}h${1.2+k*.6}l${.2+k*.1} ${3+k*1.3}h${-1.6-k*.8}z`,'#f0b63f'))+Ci(60,30,15,'#f4e6cc','stroke="#f0b63f" stroke-width="2"')+many(12,k=>Ln(`M60 18v${k%3?1.6:3}`,'#2b1d4f',1.2).replace('/>',` transform="rotate(${k*30} 60 30)"/>`))+Ln('M60 30V21M60 30L66 34','#2b1d4f',2)+Act('bp',21,118,60,{on:shades(39,61,40)})+Act('wp',99,118,60)+R(0,118,120,52,'#140d29')+C(130,9,'BACK TO THE','#f08a3c')+W(151,19.5,'CENTER','#f4e6cc',22,76)+C(161.5,8,'1.e4 e5','#a792d8')+Fr('#f08a3c','#140d29')],
 engd5:()=>['The English Impatient',R(0,0,120,170,'#dfae66')+Ci(94,28,13,'#f7ead0')+D('M0 84Q30 66 66 82T120 74V118H0Z','#c98645')+D('M0 100Q40 86 74 98T120 94V118H0Z','#a4622f')+Act('bq',45,114,78)+D('M84 68h26v5h-3q0 12-8 18q8 6 8 18h3v5H84v-5h3q0-12 8-18q-8-6-8-18h-3z','#f7ead0','stroke="#1a1315" stroke-width="1.6" stroke-linejoin="round"')+D('M89.5 77h15q-1.4 8-7.5 12q-6-4-7.5-12zM90 108q1-8 7-11q6 3 7 11z','#c5472d')+R(0,114,120,56,'#5d2c18')+C(130,9,'THE ENGLISH','#dfae66')+W(149,18,'IMPATIENT','#f7ead0',14,92)+C(160,8,'1.c4, then 2...d5 at once','#dfae66')+Fr('#dfae66','#5d2c18')],
 d4d5two:()=>['Pawn Fiction',R(0,0,120,170,'#d8a92c')+R(8,8,104,154,'#b5301f')+Ln('M8 8H112V162H8Z','#1a1315',1.4)+D('M8 118L112 74V118Z','#9a2517')+Act('bp',37,117,84,{on:shades(38,62,40)+D('M47 57h6l-1.4 5 3 9-4.6 4-4.6-4 3-9z','#f4e6cc','stroke="#1a1315" stroke-width="1.4"')})+Act('wp',83,117,84,{on:shades(38,62,40)+D('M47 57h6l-1.4 5 3 9-4.6 4-4.6-4 3-9z',ink)})+R(8,117,104,45,ink)+W(35,20,'PAWN','#ffd35c',22,76)+W(141,20,'FICTION','#ffd35c',16,88)+C(154,8,'1.d4 Nf6 or f5, then 2...d5','#f4e6cc')],
 flankd5:()=>['The Fast and the Fianchetto',R(0,0,120,170,'#0f4a4f')+many(7,k=>D(`M${-4+k*18} ${118-(k+1)*16}h18v16h-18z`,'#17656c'))+many(4,k=>Ln(`M${10+k*3} ${50+k*11}h${20-k*3}`,'#f0b63f',2))+Act('wb',72,112,88,{rot:9,on:D('M29 34L71 34V41H29Z',ink)+Ci(41,37.5,6,'#8fd0d4',`stroke="${ink}" stroke-width="2.6"`)+Ci(59,37.5,6,'#8fd0d4',`stroke="${ink}" stroke-width="2.6"`)+D('M35 52H65V59H35Z','#d4622a',`stroke="${ink}" stroke-width="2.2"`)+D('M37 53L10 47L14 55L4 59L36 60Z','#d4622a',`stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"`)})+R(0,117,120,53,'#d4622a')+W(134,13.5,'THE FAST AND','#1b0f0f',14,92)+W(150.5,14.5,'THE FIANCHETTO','#fbeed3',14,92)+C(161,7.5,'1.Nf3, 1.g3, 1.f4','#5d1f08')+Fr('#d4622a','#1b0f0f')]};
const NOFILM=q=>{const a=['#7c2f3a','#2f5a58','#b7772c','#474a6b','#6d5a35'][String(q.name).length%5];return[q.name,R(0,0,120,170,a)+rays(60,150,20,'#ffffff12',180,360)+pc(q.k,14,26,92)+T(8,160,24,q.name.toUpperCase(),'#f4e6cc',q.name.length>7?'textLength="104" lengthAdjust="spacingAndGlyphs"':'')+T(112,18,11,q.m||'','#f4e6cc','text-anchor="end"')]};
const film=o=>(FILM[o.id]||NOFILM)(o),poster=o=>film(o)[1];
const f0=o=>o.m||'from your games';
const pst=o=>opb(o,`${svg('0 0 120 170',poster(o))}<small><b>${E(o.name)}</b>${o.two||''}${o.n?`${o.n} games, ${o.p}%`:f0(o)}</small>`,'pst');
const SOON=()=>R(0,0,120,170,'#1b1012')+rays(60,92,20,'#26171a',0,360)+R(7,7,106,2,'#d9a02f')+R(7,161,106,2,'#d9a02f')+R(7,7,2,156,'#d9a02f')+R(111,7,2,156,'#d9a02f')+R(36,88,48,8,'#d9a02f')+R(56,68,8,48,'#d9a02f')+W(38,22,'COMING','#f4e6cc',22,76)+W(150,24,'SOON','#f4e6cc',22,76);
/* change this with every update, so a phone showing an old copy is easy to spot */
const VERSION='Dec 31, 2026, 10:03 PM';
const CINEMA={
 scene(){const f=['#5c121d','#3c0b13','#6d1723'],w=[21,9,16,12,24,10],cur=(x,dir)=>{let a=0;return w.map((k,i)=>{const p=x+dir*a;a+=k;const q=x+dir*a;return `<path d="M${p} 0H${q}V900H${p}Z" fill="${f[i%3]}"/>`}).join('')};
  return `<svg class="cl" viewBox="0 0 92 900" preserveAspectRatio="none">${cur(0,1)}</svg><svg class="crt" viewBox="0 0 92 900" preserveAspectRatio="none">${cur(92,-1)}</svg>`},
 home(f){const g=f.g,op=g&&!f.mine,t=op?{p:31,san:'16.Qb8+',fen:OPERA}:turn(g),open=g&&(g.headers.Opening||g.opening&&g.opening.name||'');
  const line=op?'Paris, 1858. Paul Morphy gives up his queen and mates on the next move.':!g?'Paste a game or open a .pgn file to start.':!g.done?'Stockfish is still going through this one.':t?`${t.was>=70?'You were winning until':t.was>=40?'It was even until':'The worst slip was'} ${E(t.san)}${t.p>=g.moves.length-1?', right at the end':''}.`:'No big mistakes in this one.';
  return `<div class="feat${g?'':' none'}">${g?`<button class="still" ${op?'data-opera="still"':`data-ply0="${t?t.p-1:g.moves.length}"`} aria-label="Open the game">${mini(t?t.fen:g.pos[g.pos.length-1].fen,!op&&RB.S.player==='b')}<small>${t?'Just before '+E(t.san):'Final position'}</small></button>`:''}
   <div class="lb"><div class="lbd"><p class="when">${g?(f.mine?'Your last game'+(day(f.date)?', '+day(f.date):''):'A game worth knowing'):''}</p><h1>${op?'The Night at the Opera':E(f.title)}</h1></div><p class="say">${line}</p><div class="acts">${op?'<button class="btn pri" data-opera="review">Go through it</button><button class="btn" data-opera="report">Report card</button>':g?go('review','Go through it')+go('report','Report card','btn'):''}${go('load',g?'Add another game':'Add a game',g?'btn':'btn pri')}</div></div></div>
  ${!RB.CB.both&&RB.isMe(f.who)&&f.who.toLowerCase()!==RB.HOMEUSER.toLowerCase()?`<p class="whose">These openings and numbers are from ${E(f.who)}. <button data-im="acct" data-u="${E(RB.HOMEUSER)}">Show ${E(RB.HOMEUSER)}</button></p>`:''}<div class="posters">${f.ops.map(pst).join('')}</div>
  <div class="posters also">${f.rest.map(pst).join('')}${opb({id:'__add',name:'Add an opening'},`${svg('0 0 120 170',SOON())}<small><b>Add an opening</b>with help from Claude</small>`,'pst')}</div>
  <dl class="bill"><div><dt>Practice</dt><dd>${nxt(f)}</dd><dd class="acts">${nxb(f)}${all(f)}</dd></div><div><dt>Puzzles</dt><dd>Your puzzle rating is ${f.pz}. ${f.solved?`${f.solved} solved so far.`:'None solved yet.'}</dd><dd class="acts">${go('puzzles','Solve one','btn')}</dd></div><div><dt>Rating</dt><dd>${RB.CB.both?RB.CB.rat.map(r=>`${E(r[0])} is ${r[2]} in ${E(r[1])}.`).join(' '):f.cur?`${f.cur} in ${E(f.cls)}. Your best is ${f.best}.`:'Load your games to see it here.'}</dd><dd class="acts">${go('stats','See progress','btn')}</dd></div></dl><p class="ver">Board updated ${VERSION}</p>`},
 prop(s){const k=PW()<460?5:7,h=k>>1,fr=[];if(s.n<k)for(let p=0;p<=s.n;p++)fr.push(p);else{let a=Math.max(0,Math.min(s.n-k+1,s.i-h));for(let p=a;p<a+k;p++)fr.push(p)}
  const hid=s.kind==='op'&&!s.done&&RB.S.op.mode!=='study';return `<div class="film">${fr.map(p=>`<button ${s.kind==='game'?`data-ply="${p}"`:'disabled'} class="${p===s.i?'cur':''}${s.kind==='game'&&p&&hurt(s,p)?' bad':''}" aria-label="Frame ${p}">${hid&&p>s.i?'<span class="blk"></span>':mini(s.fens[p],s.side==='b')}<small>${s.kind==='game'?E(lab(s,p)):p||'Start'}</small></button>`).join('')}</div>`}};

const World=window.World={on:false,
  poster(o){const h=SHORT.find(s=>s[2]===o.id)||SHORT.find(s=>s[0].test(o.name));return svg('0 0 120 170',poster(h&&h[2]===o.id?{id:o.id,name:h[1],m:h[3],k:h[4]}:{id:o.id,name:o.name.replace(/[:(].*/,'').replace(/ (Defense|Game|Opening).*/,'').trim().slice(0,16),m:'',k:o.side==='b'?'bp':'wp'}))},
  symbols,
  start(){this.on=true;const r=document.documentElement.style;r.setProperty('--sl',SQUARES[0]);r.setProperty('--sd',SQUARES[1]);symbols();$('scene').innerHTML=CINEMA.scene();
    $('wn').innerHTML=ROOMS.map(([t,n])=>`<button data-tabgo="${t}"><b>${n}</b></button>`).join('');RB.setTab('home')},
  home(){if(this.on)$('home').innerHTML=CINEMA.home(facts())},
  tab(t){if(!this.on)return;$('home').hidden=t!=='home';const rv=t==='review'||t==='report';$('seg').hidden=!rv;
    for(const b of document.querySelectorAll('#wn button'))b.setAttribute('aria-current',String(b.dataset.tabgo===t||rv&&b.dataset.tabgo==='review'));
    for(const b of $('seg').children)b.setAttribute('aria-pressed',String(b.dataset.tabgo===t));
    if(t==='home')this.home();else if(!rv)$('pheadTxt').textContent=HEADS[t]||'';this.board()},
  board(){if(!this.on)return;cancelAnimationFrame(this.raf);this.raf=requestAnimationFrame(()=>{
    const S=RB.S,rv=S.tab==='review'||S.tab==='report';if(S.g&&rv)$('pheadTxt').textContent=title(S.g,RB.resultFor(S.g.headers));
    if(S.g&&S.tab==='home'&&this.seen!==S.g.done){this.seen=S.g.done;this.home()}
    document.body.classList.toggle('busy',!!(S.g&&!S.g.done));document.body.classList.toggle('inline',!!S.op);
    const s=rv||S.op?state():null,p=$('prop');p.hidden=!s;p.innerHTML=s?CINEMA.prop(s):''})}
};
document.addEventListener('click',e=>{const t=e.target.closest('[data-tabgo],[data-opera],[data-ply0],[data-opgoto],[data-ply],[data-gohome]');if(!t||!World.on)return;const d=t.dataset;
  if(d.opera){if(!opera(RB.S.g||{moves:[]}))RB.loadPgnText(RB.SAMPLE);RB.setTab(d.opera==='report'?'report':'review');if(d.opera==='still')RB.goPly(30)}else if('ply0'in d){RB.setTab('review');RB.goPly(+d.ply0)}else if('gohome'in d)RB.setTab('home');else if(d.tabgo)RB.setTab(d.tabgo);
  else if('opgoto'in d){if(d.opgoto){RB.OP.sel=d.opgoto;if(d.opgoto!=='__add')RB.store.set('op_sel',d.opgoto);RB.setTab('openings')}else{RB.setTab('openings');RB.toast('There are no lines for that opening yet. You can add it here.')}}
  else if(d.ply&&t.closest('#prop'))RB.goPly(+d.ply);else return;if(!d.ply)scrollTo(0,0)});
}

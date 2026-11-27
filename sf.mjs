// Small Stockfish pool for node. evalFen(fen, depth, multipv) -> {lines:[{uci, cp(white POV), mate}], best}
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url'; import path from 'node:path';
const BIN = path.join(path.dirname(fileURLToPath(import.meta.url)), 'node_modules/stockfish/bin/stockfish-19-single.js');
class E { constructor(){ this.p = spawn('node',[BIN],{stdio:['pipe','pipe','ignore']}); this.buf=''; this.cb=null; this.p.stdout.on('data',d=>{ this.buf+=d; let i; while((i=this.buf.indexOf('\n'))>=0){ const l=this.buf.slice(0,i).trim(); this.buf=this.buf.slice(i+1); this.cb&&this.cb(l);} }); }
  send(s){ this.p.stdin.write(s+'\n'); }
  run(cmds, done){ return new Promise(res=>{ this.cb=l=>{ const r=done(l); if(r!==undefined){ this.cb=null; res(r);} }; cmds.forEach(c=>this.send(c)); }); }
  async init(){ await this.run(['uci'],l=>l==='uciok'?1:undefined); this.send('setoption name Hash value 64'); await this.run(['isready'],l=>l==='readyok'?1:undefined); }
  async eval(fen, depth, mpv){ const turn=fen.split(' ')[1], s=turn==='w'?1:-1; const lines=[];
    return this.run([`setoption name MultiPV value ${mpv}`,`position fen ${fen}`,`go depth ${depth}`], l=>{
      if(l.startsWith('info')&&l.includes(' pv ')&&!l.includes('bound')){ const m=l.match(/multipv (\d+).*?score (cp|mate) (-?\d+).*? pv (.*)$/); if(m){ const k=+m[1]-1, v=+m[3]; lines[k]={uci:m[4].split(' ')[0], pv:m[4].split(' ').slice(0,10), cp: m[2]==='cp'? v*s : (v>0?1:-1)*s*(10000-Math.abs(v)*10), mate: m[2]==='mate'? v*s:null}; } }
      if(l.startsWith('bestmove')) return { lines: lines.filter(Boolean), best: l.split(' ')[1] };
    }); } }
export async function pool(n){ const es=[]; for(let i=0;i<n;i++){ const e=new E(); await e.init(); es.push(e);} const q=[]; let free=es.slice();
  const next=()=>{ while(free.length&&q.length){ const e=free.pop(), j=q.shift(); e.eval(j.fen,j.d,j.m).then(r=>{ free.push(e); j.res(r); next(); }); } };
  return { eval:(fen,d=12,m=1)=>new Promise(res=>{ q.push({fen,d,m,res}); next(); }), close:()=>es.forEach(e=>e.p.kill()) }; }

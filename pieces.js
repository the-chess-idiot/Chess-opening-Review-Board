/* Original art deco pieces and squares, drawn on a 100 x 100 grid. window.PIECES is what the board uses: wk, wq ... bp. */
function piece(t,w){const f=w?'#f8edd6':'#1d1517',s=w?'#4b2b16':'#e0b15c',g=w?'#b27f33':'#d6a24c',sw=w?2.6:2;
  const fl=(xs,y1,y2)=>`<path d="${xs.map(x=>`M${x} ${y1}V${y2}`).join('')}" stroke="${g}" stroke-width="2.200" fill="none"/>`;
  const B={p:`<path d="M39 74V52L33 46V39H67V46L61 52V74Z"/><path d="M50 14L64 24V39H36V24Z"/>${fl([45,50,55],55,72)}<path d="M50 20V37M43 25V37M57 25V37" stroke="${g}" stroke-width="2.200"/>`,
  r:`<path d="M32 74V38H25V20H34V13H41V20H46V8H54V20H59V13H66V20H75V38H68V74Z"/><path d="M27 32H73" stroke="${g}" stroke-width="3"/>${fl([38,44,50,56,62],42,72)}`,
  n:`<path d="M28 74L35 58L49 47V41L34 50L20 45L22 36L41 20L43 6L54 15L70 24L79 44L74 74Z"/><path d="M58 22L69 41L65 72M50 26L61 44L56 72" stroke="${g}" stroke-width="2.200" fill="none"/><path d="M36 33L45 30" stroke="${s}" stroke-width="3.600"/><path d="M24 43L30 43" stroke="${g}" stroke-width="2.200"/>`,
  b:`<path d="M37 74L42 56H35V49H40L34 32L50 9L66 32L60 49H65V56H58L63 74Z"/><path d="M41 33L50 20L59 33M43 41L50 31L57 41" stroke="${g}" stroke-width="2.600" fill="none"/>${fl([46,50,54],59,72)}`,
  q:`<path d="M35 74L39 53H31L17 23L33 33L36 11L45 28L50 7L55 28L64 11L67 33L83 23L69 53H61L65 74Z"/><path d="M50 50V22M43 50L38 26M57 50L62 26M37 50L27 34M63 50L73 34" stroke="${g}" stroke-width="2.200"/>${fl([45,50,55],57,72)}`,
  k:`<path d="M35 74L38 55H29L25 33H37V25H45V17H38V10H45V3H55V10H62V17H55V25H63V33H75L71 55H62L65 74Z"/><path d="M32 39H68M33 46H67" stroke="${g}" stroke-width="2.600"/>${fl([44,50,56],58,72)}`};
  return `<g fill="${f}" stroke="${s}" stroke-width="${sw}" stroke-linejoin="miter">${B[t]}<path d="M31 74H69V81H75V88H81V95H19V88H25V81H31Z"/><path d="M31 81H69M25 88H75" stroke="${g}" stroke-width="2"/></g>`}
/* The set he picked on Dec 30, 2026: same deco style, but every piece has its own height, width and top. */
function pieceNew(t,w){const f=w?'#fbf1dc':'#1a1315',s=w?'#3a2010':'#e9bd68',g=w?'#b27f33':'#e0ab52';
  const P=d=>`<path d="${d}"/>`,L=(d,k=3)=>`<path d="${d}" stroke="${g}" stroke-width="${k}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const base=(a,b)=>P(`M${a+10} 74H${b-10}V81H${b-5}V87H${b}V94H${a}V87H${a+5}V81H${a+10}Z`);
  const B={p:P('M42 74V56H36V48H64V56H58V74Z')+P('M50 27L62 38V48H38V38Z')+base(28,72),
  r:P('M30 74V42H20V14H33V24H43V14H57V24H67V14H80V42H70V74Z')+L('M22 33H78')+L('M44 52V72M56 52V72')+base(14,86),
  n:P('M27 74L35 58L49 47V41L34 51L18 46L20 36L40 20L42 5L55 15L72 24L82 44L77 74Z')+L('M58 24L70 42L66 72',4)+`<circle cx="41" cy="32" r="3.4" fill="${g}" stroke="none"/>`+base(18,82),
  b:P('M42 74L45 60H33V51H67V60H55L58 74Z')+P('M50 12L58 21L46 38L52 43L65 28L72 40L66 51H34L28 40Z')+`<circle cx="50" cy="8" r="5"/>`+base(22,78),
  q:P('M33 74L36 56H28L9 20L29 34L34 8L45 30L50 5L55 30L66 8L71 34L91 20L72 56H64L67 74Z')+L('M31 48H69')+base(20,80),
  k:P('M43 3H57V12H68V24H57V33H43V24H32V12H43Z')+P('M33 74L36 60H25L17 36H83L75 60H64L67 74Z')+L('M24 47H76',4)+base(18,82)};
  return `<g fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="miter">${B[t]}</g>`}
/* window.PIECESET: 'new' (default) or 'original'. Kept in this browser. */
window.setPieces=n=>{window.PIECESET=n==='original'?'original':'new';const F=window.PIECESET==='original'?piece:pieceNew;window.PIECES=window.PIECES||{};
  for(const c of 'wb')for(const t of 'kqrbnp')PIECES[c+t]='data:image/svg+xml;base64,'+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">${F(t,c==='w')}</svg>`)};
{let n='new';try{n=JSON.parse(localStorage.getItem('rb_pieces'))||'new'}catch(e){}setPieces(n)}
const uri=x=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${x}</svg>`)}")`;
/* ornament for the light and dark squares */
const SQUARES=[uri('<g fill="none" stroke="#a8803f" stroke-width="1.600" opacity=".34"><path d="M8 8H26M8 8V26M92 8H74M92 8V26M8 92H26M8 92V74M92 92H74M92 92V74"/></g>'),uri('<g fill="none" stroke="#e5b458" stroke-width="1.800" opacity=".3"><path d="M0 100A50 50 0 0 1 100 100M14 100A36 36 0 0 1 86 100M28 100A22 22 0 0 1 72 100M0 50A50 50 0 0 0 50 0M100 50A50 50 0 0 1 50 0M0 36A36 36 0 0 0 36 0M100 36A36 36 0 0 1 64 0M0 22A22 22 0 0 0 22 0M100 22A22 22 0 0 1 78 0"/></g>')];

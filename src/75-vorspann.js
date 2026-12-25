// ── Vorspann: Logo, ein sehr kurzes Cracktro, dann Stille. Danach kommt so etwas im ganzen Spiel nicht mehr vor. ──
// Logo und Bewegung stammen unverändert aus der abgenommenen Fassung von Wissmann Soft.
// wsLogo(t) liefert für das Bild t (50 pro Sekunde) ein Raster aus [Zeichen, Farbe].
const WS_FARBEN = { w:'#70a4b2', s:'#b8c76f', s2:'#ffffff', t:'#ffffff', d:'#959595' };
function wsLogo(t){
  const B=40,H=25,g=Array.from({length:H},()=>Array(B).fill(null));
  const setz=(x,y,z,f)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<B&&y>=0&&y<H)g[y][x]=z===' '?null:[z,f];};
  // W: vier Balken, baut sich von oben auf
  const P=[[3,2],[11,18],[19.5,5],[28,18],[36,1]], bisY=1+t/4;
  for(let i=0;i<4;i++){const[a,b]=P[i],[c,d]=P[i+1];
    for(let y=Math.min(b,d);y<=Math.max(b,d);y++){ if(y>bisY)continue;
      const x=a+(c-a)*(y-b)/(d-b); for(let k=-1;k<=1;k++)setz(x+k,y,'W',WS_FARBEN.w);}}
  // S: zwei Bögen, schlängelt sich von unten nach oben, mal vor, mal hinter dem W
  const N=400, s=[];
  for(let i=0;i<=N;i++){const u=i/N; let a,cy;
    if(u<.5){a=(-155+u*2*245)*Math.PI/180;cy=11.5;}else{a=(270-(u-.5)*2*245)*Math.PI/180;cy=5;}
    s.push([19.5+5.5*Math.cos(a),cy-3.25*Math.sin(a),u]);}
  const kopf=(t-70)/110, vorn=u=>Math.floor(u*4+.5)%2===0, W=g.map(r=>r.slice());
  const licht=((t-200)%150)/60;
  for(const[x,y,u]of s){ if(u>kopf||!vorn(u))continue; for(let k=-2;k<=3;k++)setz(x+k,y,' '); }
  for(const[x,y,u]of s){ if(u>kopf)continue;
    for(let k=0;k<=1;k++){const X=Math.round(x+k),Y=Math.round(y);
      if(!vorn(u)&&W[Y]&&W[Y][X])continue;
      setz(X,Y,'S',t>200&&Math.abs(u-licht)<.05?WS_FARBEN.s2:WS_FARBEN.s);}}
  // Schrift, Zeichen für Zeichen. Der C64 hatte ab Werk kein ß.
  const zeile=(txt,y,ab,f)=>{const n=Math.floor((t-ab)/3);[...txt].forEach((z,i)=>{if(i<n)setz(Math.floor((B-txt.length)/2)+i,y,z,f);});
    if(n>=0&&n<=txt.length)setz(Math.floor((B-txt.length)/2)+n,y,'█',f);};
  zeile('W I S S M A N N   S O F T',21,190,WS_FARBEN.t);
  zeile('PRÄSENTIERT',23,275,WS_FARBEN.d);
  return g;
}

const Vorspann = (() => {
  const LOGO = 350, INTRO = 400, STILLE = 90;    // Bilder zu 1/50 Sekunde
  const BLOCK = { T: '11111 00100 00100 00100 00100', R: '11110 10001 11110 10010 10001', E: '11111 10000 11110 10000 11111', I: '11111 00100 00100 00100 11111', B: '11110 10001 11110 10001 11110', G: '01111 10000 10011 10001 01111', U: '10001 10001 10001 10001 01110' };
  const WASSER = ['#352879', '#3b4aa0', '#4f73b8', '#6c9fc4', '#70a4b2', '#6c9fc4', '#4f73b8', '#3b4aa0'];
  const LAUF = '          WISSMANN SOFT ZEIGT: TREIBGUT ... 100 % NEBEL ... KEIN TRAINER ... KEIN LADEFEHLER ... EINE MÖWE ... GRÜSSE AN ALLE, DIE NACHTS NOCH EIN LICHT IM FENSTER HABEN ... UND JETZT WIRD ES GANZ SCHÖN LAUT!!! ACHTUNG, ES GEHT L';
  const BASS = [45, 45, 57, 45, 41, 41, 53, 41, 43, 43, 55, 43, 40, 40, 52, 40], OBEN = [69, 72, 76, 72, 69, 72, 77, 72, 71, 74, 79, 74, 71, 76, 80, 76], hz = (n) => 440 * 2 ** ((n - 69) / 12);
  let fertig = null, lauf = 0;
  function zeichne(x, t) {
    if (t < LOGO) {
      x.fillStyle = '#352879'; x.fillRect(0, 0, 960, 600); schrift(x);
      wsLogo(t).forEach((r, Y) => r.forEach((z, X) => { if (z) { x.fillStyle = z[1]; if (z[0] === '█') x.fillRect(X * 24, Y * 24, 24, 24); else { x.setTransform(1.45, 0, 0, 1, X * 24 + 12, Y * 24 + 14); x.fillText(z[0], 0, 0); x.setTransform(1, 0, 0, 1, 0, 0); } } })); return '#6c5eb5';
    }
    t -= LOGO; x.fillStyle = '#000'; x.fillRect(0, 0, 960, 600); if (t >= INTRO) return '#000';
    // Rasterbalken
    for (let k = 0; k < 3; k++) { const y = 92 + 62 * Math.sin(t / 23 + k * .8), F = [['#813338', '#c46c71', '#edf171'], ['#56ac4d', '#a9ff9f', '#ffffff'], ['#8e3c97', '#c46cc9', '#ffffff']][k]; [0, 1, 2, 1, 0].forEach((f, i) => { x.fillStyle = F[f]; x.fillRect(0, y + i * 6 | 0, 960, 6); }); }
    // Der Titel treibt im Wasser, jeder Buchstabe für sich
    [...'TREIBGUT'].forEach((z, i) => { const X = 64 + i * 106, Y = 226 + 13 * Math.sin(t / 15 + i * .85) + Math.max(0, 60 - t + i * 5) * 5; BLOCK[z].split(' ').forEach((r, j) => [...r].forEach((p, q) => { if (p === '1') { x.fillStyle = ['#ffffff', '#edf171', '#e2ac66', '#c98a4b', '#8e5029'][j]; x.fillRect(X + q * 18, Y + j * 18 | 0, 17, 17); } })); });
    for (let j = 0; j < 12; j++) { x.fillStyle = WASSER[(j + (t >> 2)) % 8]; for (let i = 0; i < 40; i++) x.fillRect(i * 24, 312 + j * 13 + 5 * Math.sin(t / 11 + i * .5 + j) | 0, 24, 11); }
    schrift(x); x.fillStyle = '#fff'; const p = t * 9, n = p / 24 | 0; for (let i = 0; i < 42; i++) { const z = LAUF[n + i]; if (z && z !== ' ') { x.setTransform(1.45, 0, 0, 1, i * 24 - p % 24 + 12, 536 + 14 * Math.sin((i * 24 - p % 24) / 90 + t / 18)); x.fillText(z, 0, 0); } } x.setTransform(1, 0, 0, 1, 0, 0);
    return '#000';
  }
  const schrift = (x) => { x.font = 'bold 27px "Courier New",monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; };
  function spiele(danach) {
    const b = document.createElement('div'); b.id = 'buehne'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Vorspann. Beliebige Taste überspringt ihn.');
    b.innerHTML = '<canvas width="960" height="600" aria-hidden="true"></canvas><button type="button">Überspringen</button>'; document.body.append(b); b.querySelector('button').focus();
    const x = b.querySelector('canvas').getContext('2d'); let t0 = 0, ton = -1, schluss = false;
    const ende = () => { if (schluss) return; schluss = true; cancelAnimationFrame(lauf); removeEventListener('keydown', taste, true); b.remove(); fertig = null; danach(); };
    const taste = (e) => { if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return; e.preventDefault(); e.stopPropagation(); ende(); };
    addEventListener('keydown', taste, true); b.addEventListener('click', ende); fertig = ende;
    const bild = (n) => {
      t0 ||= n; const t = Math.floor((n - t0) / 20); if (t >= LOGO + INTRO + STILLE) return ende();
      b.style.background = zeichne(x, t);
      if (t >= LOGO + INTRO) b.querySelector('button').hidden = true;
      const s = Math.floor((t - LOGO) / 6); if (s > ton && s >= 0 && t < LOGO + INTRO - 6) { ton = s; Klang.piep(hz(BASS[(s >> 2) % 16]), .1, .05, 0); Klang.piep(hz(OBEN[(s >> 3 << 2) % 16 + s % 4] + (s % 8 > 3 ? 12 : 0)), .08, .028, 0); }
      lauf = requestAnimationFrame(bild);
    };
    lauf = requestAnimationFrame(bild);
  }
  return { spiele, zeichne, ueberspringen: () => fertig && fertig(), LOGO, INTRO, STILLE };
})();

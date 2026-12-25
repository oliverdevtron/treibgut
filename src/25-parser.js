// ── Parser: macht aus einem Satz eine Handlung mit Dingen. ──
// Ergebnis: { a: Handlung, o: [Ding, …], q: zweites Ding, prep, dir, rest } oder { frage } oder { meld }.

const PREP = new Set('mit an am ans auf aufs in im ins aus unter hinter neben vor ueber ueberm uebers um durch durchs von vom zu zum zur nach bei beim gegen fuer ohne zwischen ueber entlang unterm unters hinterm hinters vorm anstatt'.split(' '));
const PREP_KURZ = { am: 'an', ans: 'an', aufs: 'auf', im: 'in', ins: 'in', vom: 'von', zum: 'zu', zur: 'zu', beim: 'bei', durchs: 'durch', uebers: 'ueber', ueberm: 'ueber', unterm: 'unter', unters: 'unter', hinterm: 'hinter', hinters: 'hinter', vorm: 'vor' };
const ARTIKELWORT = new Set('der die das den dem des ein eine einen einem einer eines mein meine meinen meinem meiner meines dein deine deinen deinem deiner deines ihr ihre ihren ihrem ihrer sein seine seinen seinem seiner dieser diese dieses diesen diesem jener jene jenes jenen jenem kein keine keinen etwas paar bisschen wenig welche welcher welches einige alle allen saemtliche the a an my beide beiden'.split(' '));
const FUELL = new Set('bitte mal doch jetzt nun einfach erstmal erst noch schnell vorsichtig langsam leise behutsam sofort gleich endlich also ganz sehr gut fest einmal denn ja aber hier dort da dorthin hierhin dahin dorther kurz lieber gern gerne sanft kraeftig nochmal wieder mich dich sich mir dir uns selbst selber dabei genau genauer naeher so auch eben halt ruhig vielleicht zusammen'.split(' '));
const PRONOMEN = { ihn: 'm', ihm: 'mn', es: 'n', sie: 'fp', ihr: 'f', ihnen: 'p', die: 'fp', den: 'm', das: 'n', der: 'mf', dem: 'mn' };
const DAMIT = { damit: 'mit', darauf: 'auf', drauf: 'auf', darin: 'in', drin: 'in', daran: 'an', dran: 'an', darunter: 'unter', drunter: 'unter', dahinter: 'hinter', daneben: 'neben', davor: 'vor', darum: 'um', drum: 'um', daraus: 'aus', davon: 'von', dagegen: 'gegen', dazu: 'zu', darueber: 'ueber', dadurch: 'durch', reinlegen: 'in' };
const PAARIG = new Set('legen binden kombinieren benutzen verbinden flicken hebeln schneiden giessen fuellen anzuenden reissen schlagen oeffnen ziehen druecken trocknen waermen putzen loesen klettern befestigen werfen nehmen heben stuetzen schreiben laeuten machen drehen halten'.split(' '));

// Der Parser fragt die Welt über diese Schnittstelle (gesetzt in 30-kern.js)
const Sicht = { dinge: null, sichtbar: null, lebt: null, letzte: null, orte: null };

const NOMEN = new Map(), ADJEKTIV = new Set();
function wortschatz() {   // einmal nach dem Laden der Welt
  for (const id in Sicht.dinge) {
    const d = Sicht.dinge[id];
    d.W = norm(d.name).split(/[ -]/).concat(norm(d.w || '').split(/\s+/)).filter(Boolean);
    d.A = norm(d.adj || '').split(/\s+/).filter(Boolean);
    d.W.forEach((w) => { if (!NOMEN.has(w)) NOMEN.set(w, []); NOMEN.get(w).push(id); });
    d.A.forEach((a) => ADJEKTIV.add(a));
  }
}
const istNomen = (t) => { if (NOMEN.has(t)) return true; for (const w of NOMEN.keys()) if (istWort(t, w)) return true; return false; };
const istAdjektiv = (t) => { for (const a of ADJEKTIV) if (istAdj(t, a)) return true; return false; };
const istVerb = (t) => VERB_FORM.has(t);

function zerlege(text) {   // Eingabe → einzelne Sätze aus Wörtern
  let s = norm(text).replace(/["„“”»«'’`´()\[\]>]/g, ' ').replace(/[-–—_/]/g, ' ');
  s = s.replace(/\b(und dann|danach|anschliessend|daraufhin|und danach|und anschliessend)\b/g, ' . ').replace(/(^|[^a-z])dann /g, '$1. ').replace(/[;:!?\n]/g, ' . ').replace(/,/g, ' , ').replace(/\./g, ' . ').replace(/[^a-z0-9.,\s]/g, ' ');
  const saetze = [];
  for (const teil of s.split(' . ')) {
    const w = teil.split(/\s+/).filter((x) => x && x !== '.'); if (!w.length) continue;
    let akt = [];
    for (let i = 0; i < w.length; i++) {
      if (w[i] === ',' || w[i] === 'und' || w[i] === 'u' && akt.length && i < w.length - 1 && !RI[akt[akt.length - 1]]) {
        let j = i + 1; while (j < w.length && (w[j] === 'und' || w[j] === ',' || FUELL.has(w[j]) && !istNomen(w[j]))) j++;
        const n = w[j];
        // Beginnt danach ein neuer Satz? Nur wenn davor schon ein Verb oder eine Richtung stand.
        const zu = w[j] === 'zu' || (w[j + 1] === 'zu');
        if (n && akt.length && !zu && ((RI[n] && akt.some((x) => RI[x] || istVerb(x))) || (istVerb(n) && !istNomen(n) && akt.some((x) => istVerb(x) || RI[x])))) {
          // „den Stein und die Axt nehmen“: Verb am Ende gehört zu allem
          const vorher = akt.findIndex((x) => istVerb(x) && !istNomen(x)); if (vorher >= 0 || akt.some((x) => RI[x])) { saetze.push(akt); akt = []; i = j - 1; continue; }
        }
        if (w[i] === ',' || w[i] === 'und') { if (akt.length && akt[akt.length - 1] !== 'und') akt.push('und'); continue; }
      }
      akt.push(w[i]);
    }
    while (akt[akt.length - 1] === 'und') akt.pop();
    if (akt.length) saetze.push(akt);
  }
  return saetze;
}

const HOEFLICH = [/^(ich|wir) (will|moechte|wuerde|werde|muss|kann|soll|darf|wollen|moechten|versuche|probiere)( gerne?| mal)*( versuchen)? /, /^(kannst|koenntest|wuerdest|willst) du( bitte| mal)* /, /^(lass|lasst) (uns|mich)( mal| bitte)* /, /^(versuch|versuche|probier|probiere)( mal| bitte| doch)* (?=.+ zu |.*zu[a-z]+n$)/, /^ich /, /^du /, /^(bitte|also|ok|okay|gut|dann|so|na) (?=.)/];

function lies(woerter) {
  let s = woerter.join(' ');
  for (let i = 0; i < 3; i++) for (const h of HOEFLICH) s = s.replace(h, '');
  s = s.replace(/\b(seil|leine|schnur|band|strick|tau) (am|an (dem|meinem|deinem)|um (das|mein|dein)|ums|vom|von (dem|meinem|deinem)) (hand)?gelenk\b/, 'knoten').replace(/^geh(e|en|st)? (?=[a-z]+n$)/, (m) => { const r = s.slice(m.length); return VERB_FORM.has(r) && !RI[r] && !istNomen(r) ? '' : m; });
  if (/^ragna (und )?./.test(s) && Sicht.sichtbar().includes('ragna')) s = s.replace(/^ragna (und )?/, 'frage ragna ');   // „Ragna, wer bin ich?“
  const f = feste(s) || feste(s.split(' ').filter((w) => !FUELL.has(w) && w !== 'eigentlich').join(' ')); if (f) return f;
  let t = s.replace(/\b((ein|zwei|drei|vier|fuenf|sechs)( |-)?mal|\d+ ?(mal|x)|\d+)\b/g, ' ').split(' ').filter(Boolean);
  if (!t.length) return { meld: 'leer' };
  // Nur eine Richtung?
  const ohne = t.filter((x) => !FUELL.has(x) && !['nach', 'richtung', 'in', 'den', 'dem', 'im', 'gen', 'zum', 'die'].includes(x));
  if (ohne.length === 1 && RI[ohne[0]]) return { a: 'gehen', dir: RI[ohne[0]], o: [] };
  // Verb suchen: vorn, sonst hinten, sonst irgendwo
  let vi = -1;
  if (istVerb(t[0]) && !(t.length === 1 && NOMEN.has(t[0]))) vi = 0;
  else if (istVerb(t[t.length - 1]) && t.length > 1) vi = t.length - 1;
  else vi = t.findIndex((x) => istVerb(x) && !NOMEN.has(x));
  if (vi < 0) {   // Tippfehler im Verb? Nur ganz vorn oder ganz hinten.
    for (const i of [0, t.length - 1]) { const v = t.length > 1 || !istNomen(t[i]) ? naechstes(t[i], VERB_FORM.keys()) : null; if (v && !istNomen(t[i]) && !PREP.has(t[i]) && !ARTIKELWORT.has(t[i])) { t[i] = v; vi = i; break; } }
  }
  if (vi < 0) {
    const np = gruppen(t); const o = np.gruppen[0];
    if (o && o.t.length) return { nurDing: o.t, prep: o.prep, alle: np };
    return { meld: 'verb', wort: t[0] };
  }
  const form = VERB_FORM.get(t[vi]);
  t.splice(vi, 1);
  if (vi > 0 && t[vi - 1] === 'zu') t.splice(vi - 1, 1);
  const g = gruppen(t);
  // Vorsilbe finden
  let akt = null, teil = '', stamm = '';
  for (const e of form) if (e.teil && VERB_STAMM[e.stamm][e.teil]) { akt = VERB_STAMM[e.stamm][e.teil]; teil = e.teil; stamm = e.stamm; break; }
  if (!akt) for (const e of form) { for (const p of g.teile) if (VERB_STAMM[e.stamm][p]) { akt = VERB_STAMM[e.stamm][p]; teil = p; stamm = e.stamm; break; } if (akt) break; }
  if (!akt) for (const e of form) { // „heb auf den Stein“: Präposition, aber kein Ding davor
    const e1 = g.gruppen[0]; if (e1 && e1.prep && g.gruppen.length === 1 && VERB_STAMM[e.stamm][e1.roh || e1.prep] && !['schau', 'guck', 'sieh', 'seh', 'blick', 'lug', 'kuck', 'leg', 'steck', 'stell', 'setz', 'haeng', 'klopf', 'hoer', 'steig', 'kletter', 'klettr', 'geh', 'lauf', 'blas', 'bind', 'zieh', 'schlag', 'greif', 'denk', 'fahr', 'ruder', 'spring', 'wat', 'halt', 'komm'].includes(e.stamm)) { akt = VERB_STAMM[e.stamm][e1.prep]; teil = e1.prep; e1.prep = null; stamm = e.stamm; break; } }
  if (!akt) for (const e of form) if (VERB_STAMM[e.stamm]['']) { akt = VERB_STAMM[e.stamm]['']; stamm = e.stamm; break; }
  if (!akt) for (const e of form) { const k = Object.keys(VERB_STAMM[e.stamm])[0]; if (k) { akt = VERB_STAMM[e.stamm][k]; stamm = e.stamm; teil = k; break; } }
  const dir = g.teile.map((p) => RI[p]).find(Boolean) || g.dir;
  return { a: akt, stamm, teil, dir, g, roh: s };
}

function naechstes(w, menge) {
  const m = erlaubt(w.length); if (!m) return null; let best = null, bd = m + 1;
  for (const k of menge) { if (k.length < 4 || k[0] !== w[0] && k[1] !== w[1]) continue; const d = abstand(w, k, m); if (d < bd) { bd = d; best = k; } }
  return best;
}

// Rest des Satzes in Gruppen: [{ prep, t: [Wörter], pron }]
function gruppen(t) {
  const G = [], teile = []; let akt = null, dir = null;
  const neu = (prep, roh) => { akt = { prep: prep || null, roh, t: [] }; G.push(akt); return akt; };
  for (let i = 0; i < t.length; i++) {
    const w = t[i], n = t[i + 1];
    if (w === 'und' || w === 'oder' || w === 'sowie') { const vor = akt || G[G.length - 1]; neu(vor && vor.prep, vor && vor.roh); if (vor) vor.und = true; continue; }
    if (DAMIT[w] && !NOMEN.has(w)) { neu(DAMIT[w]).pron = 'alles'; akt = null; continue; }
    if (['nach', 'richtung', 'gen'].includes(w)) { const k = [n, t[i + 2]].find((x) => RI[x]); if (k && !istNomen(k)) { dir = RI[k]; i += k === n ? 1 : 2; continue; } }
    if (w === 'in') { const k = [n, t[i + 2]].find((x) => RI[x] && 'nsow'.includes(RI[x])); if (k && !istNomen(k)) { dir = RI[k]; i += k === n ? 1 : 2; continue; } }
    if (TEILE.has(w) && i === t.length - 1 && i > 0 && NOMEN.has(w) && !ARTIKELWORT.has(t[i - 1]) && !PREP.has(t[i - 1])) { teile.push(w); continue; }   // „wirf die Latte weg“
    if (PREP.has(w)) {
      let j = i + 1; while (j < t.length && (FUELL.has(t[j]) || ARTIKELWORT.has(t[j])) && !NOMEN.has(t[j])) j++;
      const pronDanach = PRONOMEN[n] && (i + 2 >= t.length || PREP.has(t[i + 2]) || FUELL.has(t[i + 2]) || TEILE.has(t[i + 2]));
      if ((j >= t.length || PREP.has(t[j])) && !pronDanach) { teile.push(PREP_KURZ[w] || w); akt = null; continue; }
      neu(PREP_KURZ[w] || w, w); continue;
    }
    if (RI[w] && !NOMEN.has(w)) { teile.push(w); if (w === 'hoch') teile.push('hoch'); akt = null; continue; }
    if (TEILE.has(w) && !NOMEN.has(w)) { teile.push(w); continue; }
    if (w === 'alles' || w === 'allem') { (akt || neu()).alles = true; continue; }
    if (w === 'ausser' || w === 'bis') { neu('ausser'); continue; }
    if (PRONOMEN[w] && (i === t.length - 1 || PREP.has(n) || n === 'und' || TEILE.has(n) || FUELL.has(n) || (RI[n] && !NOMEN.has(n)) || (['ihn', 'es', 'ihm', 'sie', 'ihnen'].includes(w)))) {
      if (!akt || akt.t.length || akt.pron) neu(); akt.pron = PRONOMEN[w]; akt = null; continue;
    }
    if (ARTIKELWORT.has(w)) { if (akt && akt.t.some(istNomen)) neu(); continue; }
    if (FUELL.has(w) && !NOMEN.has(w)) continue;
    if (!akt) neu();
    akt.t.push(w);
  }
  return { gruppen: G.filter((g) => g.t.length || g.pron || g.alles), teile, dir };
}

// Passt die Wortfolge auf ein Ding? Liefert Punkte, 0 = nein
function passt(t, d) {
  let p = 0, nomen = false;
  for (const w of t) {
    const i = d.W.findIndex((x) => istWort(w, x));
    if (i >= 0) { p += i === 0 ? 3 : 2; if (w === d.W[i]) p += .5; nomen = true; } else if (d.A.some((a) => istAdj(w, a))) p += 1; else return 0;
  }
  return nomen ? p : p * .5;
}
// Dinge zu einer Wortfolge. Rückgabe: { ids } | { unbekannt } | { nichtDa }
function finde(t, a) {
  if (t.fest && Sicht.sichtbar().includes(t.fest)) return { ids: [t.fest] };
  const da = Sicht.sichtbar();
  const such = (tt) => da.map((id) => [id, passt(tt, Sicht.dinge[id])]).filter((x) => x[1] > 0);
  let tr = such(t), rest = [];
  for (let n = t.length - 1; !tr.length && n > 0; n--) { tr = such(t.slice(0, n)); rest = t.slice(n); if (tr.length && !tr.some(([id]) => t.slice(0, n).some((w) => Sicht.dinge[id].W.some((x) => istWort(w, x))))) tr = []; }
  if (!tr.length) {   // Tippfehler, nur gegen das, was hier ist
    rest = [];
    const wort = []; da.forEach((id) => wort.push(...Sicht.dinge[id].W));
    const k = t.map((w) => istNomen(w) || istAdjektiv(w) ? w : naechstes(w, wort) || w);
    if (k.join() !== t.join()) tr = such(k);
  }
  if (!tr.length && t.length > 1 && istNomen(t[t.length - 1])) {   // unbekanntes Beiwort: „den komischen Stein“
    const k = t.filter((w) => istNomen(w) || istAdjektiv(w)); if (k.length < t.length) tr = such(k);
  }
  if (!tr.length) {
    const fremd = t.find((w) => !istNomen(w) && !istAdjektiv(w));
    return fremd ? { unbekannt: fremd } : { nichtDa: t };
  }
  const max = Math.max(...tr.map((x) => x[1])); tr = tr.filter((x) => x[1] >= max - .4);
  if (tr.length > 1 && a && Sicht.vorzug) { const v = tr.map(([id]) => [id, Sicht.vorzug(a, id)]); const m = Math.max(...v.map((x) => x[1])); tr = v.filter((x) => x[1] === m); }
  return { ids: tr.map((x) => x[0]), rest };
}

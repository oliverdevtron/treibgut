// Sucht Sackgassen: Ein Affe tippt wild drauflos (echte Sätze, jede Paarung von Dingen, auch Verschwendung).
// Danach muss ein vorsichtiger Spieler aus genau diesem Zustand noch jedes gute Ende erreichen.
// node tests/sackgassen.mjs [Läufe] [Startzahl]
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { Lauf, T, ABSCHLUSS, rette, HUETTE, LICHT, HOEHLE, HINUEBER, BALKEN, VERBAND, ZEICHEN } from './wege.mjs';
const G = T.G, zufall = (n) => () => { n |= 0; n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const VERB = ['untersuche', 'nimm', 'lege $ ab', 'öffne', 'ziehe', 'schiebe', 'zünde $ an', 'lösche', 'schneide', 'zerreiße', 'schlage', 'löse', 'binde', 'heble', 'lies', 'iss', 'trinke', 'fülle', 'wirf', 'gib der Möwe', 'gib Ragna', 'zeige Ragna', 'zieh $ an', 'zieh $ aus', 'trockne', 'wärme', 'flicke', 'verbinde', 'benutze', 'grabe', 'streichle', 'klettere auf', 'schau unter', 'putze', 'drehe', 'hebe $ an', 'frage Ragna nach', 'vergleiche', 'klopfe an', 'schreibe auf', 'betrete', 'giesse'];
const OHNE = ['klopfe', 'rufe', 'warte', 'horche', 'mach feuer', 'mach licht', 'koche tee', 'rudere', 'läute dreimal', 'pfeife', 'hilf ragna auf', 'wärme dich', 'schlafe', 'ja', 'nein', 'springe', 'gedanken', 'hinweis', 'i', 'grüße', 'schreibe', 'graben', 'zurück', 'warte auf ebbe', 'nimm alles', 'lege alles ab', 'setz dich', 'steh auf', 'singe'];
const SCHLECHT = /undefined|NaN|\[object|null|\bfunction\b|  |\.\.[^.]|„[^“]*$|\$\{|\( |,,|(?<!\p{L})(der die|den das|das den|die der die)(?!\p{L})/u;
// Jeder zweite Affe fängt nicht am Strand an, sondern mitten in einem zufälligen Lösungsweg.
function mitten(z) {
  const w = (o) => { const k = Object.keys(o); return k[Math.floor(z() * k.length)]; };
  for (;;) { const l = new Lauf(); l.staende = []; if (rette(l, { huette: w(HUETTE), licht: w(LICHT), hoehle: w(HOEHLE), hinueber: w(HINUEBER), balken: w(BALKEN), verband: w(VERBAND), zeichen: w(ZEICHEN) })) return l.staende[Math.floor(z() * l.staende.length)]; }
}
export function affe(saat, schritte) {
  const z = zufall(saat), l = new Bot(saat % 2 ? mitten(z) : null); l.log = []; const funde = new Set(), w = (a) => a[Math.floor(z() * a.length)];
  for (let i = 0; i < schritte; i++) {
    const vor = T.stand(), r = z(); let b;
    if (r < .38) b = w(T.wege())[0]; else if (r < .5) b = w(OHNE); else {
      const d = T.sichtbar(), a = w(d), n = T.DINGE[a].name;
      if (r < .75) { const v = w(VERB); b = v.includes('$') ? v.replace('$', n) : v + ' ' + n; }
      else { const k = d.filter((x) => T.KOMB[a + '|' + x]), c = k.length ? w(k) : w(d); b = `${w(['benutze', 'kombiniere', 'binde', 'lege'])} ${n} ${w(['mit', 'an', 'auf'])} ${T.DINGE[c].name}`; }
    }
    if (!b) continue; let aus; try { aus = T.befehl(b); } catch (x) { funde.add(`ABSTURZ ${b} in ${G.s.ort}: ${x.message} ${x.stack.split('\n')[1]}`); T.setze(vor); continue; } for (const x of aus) if (x.a !== 'z' && SCHLECHT.test(x.t)) funde.add(`${b} → ${x.t.slice(0, 160)}`); l.log.push(b);
    if (!aus.length && !G.meta) funde.add(`stumm: ${b} in ${G.s.ort}`);
    if (G.s.ende) { G.s.ende = null; T.setze(vor); }   // Enden nicht zählen, weiterspielen
    if (G.s.f.morgen) { T.setze(vor); }
    if (G.aufgabe) G.aufgabe = null;
  }
  return { l, funde };
}
// Der vorsichtige Spieler. Findet Dinge, wo immer der Affe sie gelassen hat.
// Fährt mit dem Dingi hinüber oder zurück, wenn kein Seil gespannt ist
class Bot extends Lauf {
  nach(ziel) { const vor = this.ort; try { return this.fahr(ziel); } catch (x) { if (this.ort !== 'stube' || vor === 'stube') throw x; return this.fahr(ziel); } }   // wer unterwegs vor Kälte umfällt, wacht woanders auf
  fahr(ziel) {
    const W = ['deck', 'kajuete'], f = this.f; if (this.ort === ziel) return this;
    if (!f.riffseil && f.dingi === 'wrack' && W.includes(this.ort) && !W.includes(ziel)) { super.nach('deck'); if (!this.hat('riemen') && G.s.o.riemen === 'kajuete') super.nach('kajuete').tu('nimm die Riemen').nach('deck'); this.tu('rudere zum Anleger'); if (f.ragna === 5 && this.ort === 'deck') this.tu('rudere zum Anleger'); }
    if (!f.riffseil && f.dingi === 'wasser' && !W.includes(this.ort) && W.includes(ziel)) { if (!this.hat('riemen')) hole(this, 'riemen'); super.nach('anleger').tu('rudere zum Wrack'); }
    return super.nach(ziel);
  }
}
const DUNKEL = ['feuerkeller', 'schacht', 'winterlager', 'wassersaal', 'enge', 'vorhoehle'];
function hole(l, id) {
  if (l.hat(id)) return true; if (DUNKEL.includes(G.s.o[id]) && G.s.o[id] !== 'vorhoehle' && !licht(l)) return false; const N = T.DINGE[id].name, o = G.s.o[id];
  if (o === null || o === undefined) { if (['zwieback', 'blech', 'wollsocken'].includes(id) && !l.f.winterkiste) { l.nach('tangfeld').tu('öffne die Holzkiste'); } else if (id === 'messer' && !l.f.messerGesehen) l.nach('stube').tu('öffne die Schublade'); else return false; }
  const p = G.s.o[id]; if (p === 'nest') { if (id !== 'zwieback') { if (l.f.zoll < 1) { if (!hole(l, 'zwieback')) return false; l.nach('felsband').tu('gib der Möwe Zwieback'); } l.nach('felsband').tu('nimm ' + N); return l.hat(id); } }
  if (p === 'winterkiste') l.nach('tangfeld'); else if (p === 'seekiste') l.nach('kammer'); else if (T.DINGE[p]) return false; else l.nach(p);
  l.tu('nimm ' + N); if (G.frage) l.tu(N); return l.hat(id);
}
const licht = (l) => {
  if (l.f.fackel === 'an' && l.hat('fackel') || l.f.sturmlicht === 'an' && l.hat('sturmlaterne')) return true;
  if (G.s.o.fackel && l.f.fackel) { if (hole(l, 'fackel')) { if (l.f.fackel === 'roh') hole(l, 'talg'); l.nach('stube').tu('mach Feuer', 'zünde die Fackel an'); if (l.f.fackel === 'an') return true; } }
  if (sucht) return false; sucht = true; try { return bauLicht(l); } finally { sucht = false; }
};
let sucht = false;   // Licht holen, um etwas fürs Licht zu holen, dreht sich im Kreis
const bauLicht = (l) => {
  if (!DUNKEL.slice(0, 5).includes(G.s.o.kerze) && laterne(l)) return true;
  const fett = ['talg', 'teer', 'kanister'].find((x) => !DUNKEL.slice(0, 5).includes(G.s.o[x])); if (l.f.fackel || l.f.tuch < 1 || !fett || !hole(l, 'ast') && !hole(l, 'latte') || !hole(l, 'tuch') || !hole(l, fett)) return false;
  l.nach('stube').tu('mach Feuer', 'mach eine Fackel'); if (l.f.fackel === 'roh') l.tu('reibe die Fackel mit ' + T.DINGE[fett].name + ' ein'); l.tu('zünde die Fackel an'); return l.f.fackel === 'an';
};
const laterne = (l) => {
  if (!hole(l, 'sturmlaterne')) return false; if (!l.f.sturmlicht) { if (!hole(l, 'kerze')) return false; } l.nach('stube').tu('mach Feuer', 'mach Licht'); if (l.f.sturmlicht !== 'an') l.tu('zünde die Sturmlaterne an'); return l.f.sturmlicht === 'an';
};
export function vollende(l) {   // aus beliebigem Zustand bis „Ragna sitzt am Ofen“
  const f = () => l.f;
  if (f().ragna >= 6) return true; G.frage = null; G.aufgabe = null;
  if (f().ragna < 5) {
    if (!f().tuer && !f().laden) { if (!hole(l, 'latte')) hole(l, 'axt'); l.nach('huettenplatz').tu(l.hat('latte') ? 'schieb die Latte in den Türspalt' : 'heble den Laden mit der Axt auf'); }
    l.nach('stube').tu('mach Feuer'); if (f().tide === 'hoch') l.tu('warte auf Ebbe');
    const lager = (id) => { if (l.hat(id)) return true; return hole(l, id); };
    const tuch = f().tuch > 0, schal = !!G.s.o.schal;
    if (f().ragna < 4 && !hole(l, tuch && f().tuch >= 1 && !schal ? 'tuch' : 'schal')) throw new Error('kein Verband');
    if (f().ragna < 3 && !['stange', 'axt', 'riemen'].some((x) => l.hat(x)) && !hole(l, 'axt')) throw new Error('kein Hebel');
    if (f().ragna < 5 && !['deck', 'kajuete'].includes(l.ort)) {
      if (f().riffseil || f().dingi === 'wasser') l.nach('deck');
      else if (f().seil > 0) { if (!lager('seil')) throw new Error('kein Seil'); if (!['messer', 'axt', 'feuerstein'].some((x) => l.hat(x))) hole(l, 'feuerstein'); l.nach('riff').tu('binde das Seil an die Felsnase').nach('deck'); }
      else { if (!lager('riemen')) throw new Error('keine Riemen'); if (f().dingi === 'kaputt') { if (!hole(l, 'teer')) throw new Error('kein Teer'); l.nach('stube').tu('mach Feuer', 'wärme den Teertopf'); hole(l, 'blech') || hole(l, 'tuch'); l.nach('schuppen').tu(`flicke das Dingi mit ${l.hat('blech') ? 'dem Blechdeckel' : 'dem Segeltuch'}`); } if (f().dingi === 'dicht') l.nach('schuppen').tu('schiebe das Dingi ins Wasser'); if (!l.hat('riemen')) hole(l, 'riemen'); l.nach('anleger').tu('rudere zum Wrack'); }
    }
    if (f().ragna < 5) { l.nach('kajuete'); if (G.frage) l.tu('nein'); if (f().ragna === 2) l.tu('heble den Balken hoch'); if (f().ragna === 3) l.tu('verbinde das Bein'); if (f().ragna === 4) l.tu('hilf Ragna auf'); }
  }
  if (f().ragna !== 5) return f().ragna >= 6; 
  l.nach('stube'); if (f().ragna < 6) l.tu('mach Feuer'); return f().ragna >= 6;
}
function lauf(n, ab, frist) {
  const r = { laeufe: 0, funde: [], fehler: [], ragna: {} }, t = Date.now();
  for (let i = 0; i < n && Date.now() - t < frist; i++) {
    const saat = ab + i, { l, funde } = affe(saat, 60 + saat * 37 % 340); r.laeufe++; funde.forEach((x) => r.funde.push(x)); r.ragna[l.f.ragna] = (r.ragna[l.f.ragna] || 0) + 1; const start = T.stand(), affenlog = l.log.slice();
    try {
      if (!vollende(l)) throw new Error('Ragna nicht gerettet: ' + l.log.slice(-3).join('\n')); const da = T.stand();
      for (const e of ['tassen', 'hinueber', 'bleiben']) { const m = new Bot(da); m.f.zug; if (e === 'tassen' && m.f.signal) continue; if (e !== 'tassen' && !m.f.signal) { m.nach('kap').tu('wirf dreimal einen Stein auf die Glocke').soll('Zeichen', m.f.signal); } ABSCHLUSS[e](m); }
    } catch (x) { r.fehler.push({ saat, fehler: x.message.slice(-500), stand: JSON.stringify([JSON.parse(start).ort, JSON.parse(start).f, JSON.parse(start).o]), log: affenlog.slice(-12).join(' | ') }); if (r.fehler.length > 3) break; }
  }
  return r;
}
export async function suche(n = 1600, ab = 1, frist = 45000) {
  const k = 4, teile = await Promise.all(Array.from({ length: k }, (_, i) => new Promise((ja, nein) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { n: Math.ceil(n / k), ab: ab + i * 100000, frist } }); w.on('message', ja); w.on('error', nein); })));
  return teile.reduce((a, b) => ({ laeufe: a.laeufe + b.laeufe, funde: [...new Set([...a.funde, ...b.funde])], fehler: a.fehler.concat(b.fehler), ragna: Object.fromEntries([...new Set([...Object.keys(a.ragna), ...Object.keys(b.ragna)])].map((x) => [x, (a.ragna[x] || 0) + (b.ragna[x] || 0)])) }));
}
if (!isMainThread && workerData && workerData.frist) parentPort.postMessage(lauf(workerData.n, workerData.ab, workerData.frist));
else if (process.argv[1] === fileURLToPath(import.meta.url)) { const r = await suche(+process.argv[2] || 1600, +process.argv[3] || 1); console.log(r.laeufe, 'Läufe', r.ragna, 'Textfunde:', r.funde.length, 'Sackgassen:', r.fehler.length); r.funde.slice(0, 40).forEach((x) => console.log(' ·', x)); r.fehler.slice(0, 6).forEach((x) => console.log(x)); if (r.funde.length || r.fehler.length) process.exitCode = 1; }

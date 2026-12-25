// Bausteine für Lösungswege. Jeder Baustein spielt mit echten Sätzen, wie ein Mensch sie tippen würde.
import { lade, text } from './lade.mjs';
export const T = lade(); const G = T.G;
const KARTE = { n: 'n', s: 's', o: 'o', w: 'w', hoch: 'hoch', runter: 'runter', rein: 'rein', raus: 'raus' };
export class Lauf {
  constructor(json) { this.log = []; if (json) T.setze(json); else { this.log.push(text(T.neu())); } }
  tu(...b) { for (const x of b) { const a = T.befehl(x); this.log.push(`\n> ${x}\n${text(a)}`); this.letzte = text(a); if (this.staende) this.staende.push(T.stand()); } return this; }
  get f() { return G.s.f; } get ort() { return G.s.ort; }
  hat(id) { return ['inv', 'an'].includes(G.s.o[id]); }
  weg(ziel) {   // kürzester Weg über alle Orte, auch unbekannte
    const s = G.s, von = { [s.ort]: null }, q = [s.ort];
    while (q.length) { const o = q.shift(); for (const [r, z] of T.wege(o)) if (typeof z === 'string' && !(z in von)) { von[z] = [o, r]; q.push(z); } }
    if (!(ziel in von)) return null; const w = []; for (let x = ziel; von[x]; x = von[x][0]) w.unshift(von[x][1]); return w;
  }
  nach(ziel) { for (let i = 0; i < 60 && this.ort !== ziel; i++) { if (G.frage) G.frage = null; const w = this.weg(ziel); if (!w) throw new Error(`Kein Weg von ${this.ort} nach ${ziel}`); this.tu(KARTE[w[0]]); } if (this.ort !== ziel) throw new Error(`Nicht angekommen: ${ziel}, bin in ${this.ort}`); return this; }
  soll(was, ok) { if (!ok) throw new Error(`${was}\n${this.log.slice(-4).join('\n')}`); return this; }
}
export const HUETTE = {
  latte: (l) => l.tu('nimm die Latte').nach('huettenplatz').tu('schieb die Latte in den Türspalt').soll('Tür', l.f.tuer).tu('geh hinein'),
  stift: (l) => l.nach('huettenplatz').tu('schau hinter die Regentonne', 'nimm den Stift', 'öffne die Tür').soll('Stift', l.f.tuer).tu('rein'),
  laden: (l) => l.nach('huettenplatz').tu('nimm die Axt', 'brich den Laden mit der Axt auf').soll('Laden', l.f.laden).tu('klettere durchs Fenster'),
};
const nimm = (l, id, wort, ort) => { if (!l.hat(id)) l.nach(G.s.o[id] in T.ORTE ? G.s.o[id] : ort).tu('nimm ' + wort).soll('nimm ' + wort, l.hat(id)); return l; };
export const LICHT = {
  fackelTalg: (l) => { nimm(l, 'talg', 'den Talg'); nimm(l, 'ast', 'den Ast'); nimm(l, 'tuch', 'das Segeltuch'); l.nach('stube').tu('wickle das Tuch um den Ast', 'zünde die Fackel an').soll('Fackel', l.f.fackel === 'an'); },
  fackelTeer: (l) => { if (!l.hat('latte')) nimm(l, 'latte', 'die Latte'); nimm(l, 'feuerstein', 'den Feuerstein', 'kiesbucht'); nimm(l, 'axt', 'die Axt'); nimm(l, 'tuch', 'das Segeltuch'); nimm(l, 'teer', 'den Teertopf'); l.tu('binde das Tuch um die Latte').soll('Teerfackel', l.f.fackel === 'fett').tu('zünde sie mit dem Feuerstein an').soll('Funken', l.f.fackel === 'an'); },
  laterneHoelzer: (l) => { l.nach('stube').tu('lege die Streichhölzer auf den Ofen').soll('Hölzer', l.f.hoelzer === 'trocken'); nimm(l, 'kerze', 'die Kerze'); nimm(l, 'sturmlaterne', 'die Laterne'); l.tu('steck die Kerze in die Laterne').soll('Kerze', l.f.sturmlicht); if (l.f.sturmlicht !== 'an') l.tu('zünde die Laterne mit einem Streichholz an'); l.soll('Laterne', l.f.sturmlicht === 'an'); },
};
const ebbe = (l) => { if (l.f.tide === 'hoch') l.nach('stube').tu('warte auf Ebbe').soll('Ebbe', l.f.tide === 'niedrig'); };
export const HOEHLE = {
  bohle: (l) => { ebbe(l); l.nach('vorhoehle').tu('nimm die Bohle'); l.nach('wassersaal').tu('leg die Bohle über das Wasser').soll('Bohle', l.f.bohle).nach('winterlager'); },
  waten: (l) => { ebbe(l); l.nach('wassersaal').tu('n', 'n').soll('waten', l.ort === 'winterlager'); },
  netz: (l) => { nimm(l, 'netz', 'das Netz'); l.nach('feuerhaus').tu('öffne die Klappe', 'geh hinunter', 'häng das Netz in den Schacht').soll('Netz', l.f.netz).nach('winterlager'); },
};
const LAGER = (l, dinge) => { const W = { seil: 'das Seil', stange: 'die Stange', riemen: 'die Riemen', kanister: 'das Petroleum' }; for (const d of dinge) l.tu('nimm ' + W[d]).soll(d, l.hat(d)); };
const dingi = (l, w) => { nimm(l, 'teer', 'den Teertopf', 'schuppen'); if (!l.f.teer) l.nach('stube').tu('stell den Teertopf auf den Ofen').soll('Teer', l.f.teer); if (w === 'tuch') nimm(l, 'tuch', 'das Segeltuch', 'schuppen'); else { l.nach('tangfeld').tu('öffne die Kiste', 'nimm den Blechdeckel').soll('Blech', l.hat('blech')); } l.nach('schuppen').tu(`flicke das Dingi mit dem ${w === 'tuch' ? 'Tuch' : 'Blech'}`).soll('dicht', l.f.dingi === 'dicht').tu('schieb das Boot ins Wasser').soll('Wasser', l.f.dingi === 'wasser' && l.ort === 'anleger').tu('rudere zum Wrack').soll('Wrack', l.ort === 'deck'); };
export const HINUEBER = {
  seil: { braucht: ['seil'], seil: 1, tu: (l) => { ebbe(l); if (!['messer', 'axt', 'feuerstein'].some((x) => l.hat(x))) nimm(l, 'feuerstein', 'den Feuerstein', 'kiesbucht'); l.nach('riff').tu('binde das Seil an die Felsnase').soll('Riffseil', l.f.riffseil).tu('w').soll('Deck', l.ort === 'deck'); } },
  dingiTuch: { braucht: ['riemen'], tuch: 1, tu: (l) => dingi(l, 'tuch') }, dingiBlech: { braucht: ['riemen'], tu: (l) => dingi(l, 'blech') },
};
export const BALKEN = {
  stange: { braucht: ['stange'], tu: (l) => l.tu('heble den Balken mit der Stange hoch') }, axt: { braucht: [], vor: (l) => nimm(l, 'axt', 'die Axt'), tu: (l) => l.tu('zerschlage den Balken mit der Axt') },
  riemen: { braucht: ['riemen'], tu: (l) => l.tu('stemm den Balken mit dem Riemen hoch') }, seil: { braucht: ['seil'], seil: 1, vor: (l) => { if (!['messer', 'axt', 'feuerstein'].some((x) => l.hat(x))) nimm(l, 'feuerstein', 'den Feuerstein', 'kiesbucht'); }, tu: (l) => l.tu('binde das Seil um den Balken') },
};
export const VERBAND = { tuch: { tuch: 1, vor: (l) => nimm(l, 'tuch', 'das Segeltuch', 'schuppen'), tu: (l) => l.tu('verbinde das Bein mit dem Tuch') }, schal: { vor: (l) => { nimm(l, 'schal', 'den Schal'); nimm(l, 'moos', 'Moos'); }, tu: (l) => l.tu('wickle den Schal um ihr Bein') } };
export const ZEICHEN = {
  keins: { braucht: [], tu: () => {} },
  glockeSeil: { braucht: ['seil'], seil: 1, tu: (l) => { if (!['messer', 'axt', 'feuerstein'].some((x) => l.hat(x)) && l.f.seil === 2) l.nach('stube').tu('öffne die Schublade', 'nimm das Messer'); l.nach('kap').tu('wirf das Seil über die Glocke').soll('Glockenseil', l.f.glockenseil).tu('läute dreimal').soll('Glocke', l.f.signal); } },
  glockeRiemen: { braucht: ['riemen'], tu: (l) => { nimm(l, 'riemen', 'die Riemen', 'stube'); l.nach('kap').tu('läute die Glocke mit dem Riemen').tu('3').soll('Riemenglocke', l.f.signal); } },
  steine: { braucht: [], tu: (l) => l.nach('kap').tu('wirf einen Stein auf die Glocke', 'wirf einen Stein auf die Glocke', 'wirf einen Stein auf die Glocke').soll('Steine', l.f.signal) },
  feuer: { braucht: ['kanister'], tu: (l) => { if (!l.hat('zwieback')) l.nach('tangfeld').tu('öffne die Kiste', 'nimm den Zwieback'); l.nach('felsband').tu('gib der Möwe einen Zwieback', 'nimm den Brenner').soll('Brenner', l.hat('brenner')); l.nach('feuerhaus').tu('lies die Tafel', 'hoch', 'setz den Brenner in die Lampe', 'füll das Petroleum in die Lampe', 'zünde die Lampe an').soll('Feuer', l.f.signalFeuer).tu('benutze das Blech').soll('Zeichen', l.f.signal === 'feuer'); } },
};
export function rette(l, { huette, licht, hoehle, hinueber, balken, verband, zeichen }) {   // liefert false, wenn die Vorräte nicht reichen
  const H = HINUEBER[hinueber], B = BALKEN[balken], V = VERBAND[verband], Z = ZEICHEN[zeichen];
  if ((H.seil || 0) + (B.seil || 0) + (Z.seil || 0) > 2 || (H.tuch || 0) + (V.tuch || 0) + (/fackel/.test(licht) ? 1 : 0) > 2) return false;
  HUETTE[huette](l); l.soll('Stube', l.ort === 'stube').tu('mach Feuer', 'öffne die Tür').tu('n').tu('zieh die trockenen Sachen an').tu('zieh den Mantel an').soll('Mantel', G.s.o.mantel === 'an').tu('s');
  LICHT[licht](l); if (V.vor) V.vor(l); if (B.vor) B.vor(l); if (hoehle !== 'netz' && zeichen === 'steine') l.tu('klopfe');
  HOEHLE[hoehle](l); LAGER(l, [...new Set([...H.braucht, ...B.braucht, ...Z.braucht])]);
  H.tu(l); l.tu('geh hinunter').soll('Kajüte', l.ort === 'kajuete' && l.f.ragna === 2).tu('nein').soll('Antwort', l.f.ehrlich === true);
  B.tu(l); l.soll('Balken', l.f.ragna === 3); V.tu(l); l.soll('Verband', l.f.ragna === 4).tu('hilf Ragna auf').soll('auf', l.f.ragna === 5).tu('hoch');
  if (hinueber !== 'seil') l.tu('rudere zum Anleger').soll('zurück', l.ort === 'anleger'); l.nach('stube').soll('angekommen', l.f.ragna === 6);
  Z.tu(l); return true;
}
export const ABSCHLUSS = {
  hinueber: (l) => l.nach('stube').tu('warte bis zum Morgen').soll('Morgen', l.ort === 'anleger').tu('rufe', 'warte', 'warte').soll('Pfeife', G.s.o.pfeife === 'anleger').tu('blas in die Pfeife').soll('Boot', l.f.bootDa).tu('steig ein').soll('Ende', G.s.ende === 'hinueber'),
  bleiben: (l) => l.nach('stube').tu('schlafe').tu('warte', 'warte', 'warte', 'nimm die Pfeife', 'pfeife').soll('Boot', l.f.bootDa).tu('ich bleibe hier').soll('Ende', G.s.ende === 'bleiben'),
  tassen: (l) => l.nach('stube').tu('koche Tee', 'warte bis zum Morgen', 'ja').soll('Ende', G.s.ende === 'tassen'),
  rudern: (l) => { if (l.f.dingi !== 'wasser') throw new Error('Kein Dingi'); if (!l.hat('riemen')) nimm(l, 'riemen', 'die Riemen'); l.nach('anleger').tu('rudere nach Hallvik', 'ja').soll('See', l.ort === 'see').tu('rudere', 'warte', 'warte', 'pfeife').soll('Ende', G.s.ende === 'rudern'); },
  allein: (l) => l.nach('stube').tu('schlafe', 'ja').soll('Ende', G.s.ende === 'allein'),
};

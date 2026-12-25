// Spielt jede mögliche Kombination der Lösungswege mit jedem passenden Ende durch.
// node tests/durchspielen.mjs            alle Kombinationen
// node tests/durchspielen.mjs protokolle  schreibt zusätzlich lesbare Protokolle nach tests/protokolle/
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Lauf, rette, ABSCHLUSS, HUETTE, LICHT, HOEHLE, HINUEBER, BALKEN, VERBAND, ZEICHEN, T } from './wege.mjs';
export function alle() {
  const K = Object.keys, zahl = {}, fehler = []; let n = 0, knapp = 0, min = 1e9, max = 0;
  for (const huette of K(HUETTE)) for (const licht of K(LICHT)) for (const hoehle of K(HOEHLE)) for (const hinueber of K(HINUEBER)) for (const balken of K(BALKEN)) for (const verband of K(VERBAND)) for (const zeichen of K(ZEICHEN)) {
    const w = { huette, licht, hoehle, hinueber, balken, verband, zeichen }, l = new Lauf();
    try {
      if (!rette(l, w)) { knapp++; continue; } const da = T.stand();
      for (const e of zeichen === 'keins' ? ['tassen', ...(hinueber === 'seil' ? [] : ['rudern'])] : ['hinueber', 'bleiben']) { const m = new Lauf(da); ABSCHLUSS[e](m); n++; zahl[e] = (zahl[e] || 0) + 1; min = Math.min(min, T.G.s.zug); max = Math.max(max, T.G.s.zug); }
    } catch (x) { fehler.push(JSON.stringify(w) + ' ' + x.message.slice(0, 700)); if (fehler.length > 5) return { n, zahl, fehler }; }
  }
  return { n, knapp, zahl, min, max, fehler };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const t = Date.now(), r = alle(); console.log(r, ((Date.now() - t) / 1000).toFixed(1) + ' s'); if (r.fehler.length) process.exitCode = 1;
  if (process.argv[2] === 'protokolle') {
    const ziel = fileURLToPath(new URL('./protokolle/', import.meta.url)); mkdirSync(ziel, { recursive: true });
    const L = [['1-hinueber', 'latte fackelTalg bohle seil stange tuch glockeSeil', 'hinueber', 1], ['2-wintergast', 'laden fackelTeer waten dingiTuch axt schal feuer', 'bleiben', 1], ['3-zwei-tassen', 'stift laterneHoelzer netz seil seil tuch keins', 'tassen'], ['4-vier-seemeilen', 'latte laterneHoelzer netz dingiBlech riemen schal keins', 'rudern', 1], ['5-hinueber-steine', 'stift laterneHoelzer bohle dingiBlech stange tuch steine', 'hinueber'], ['6-wintergast-riemen', 'latte fackelTalg netz dingiTuch riemen schal glockeRiemen', 'bleiben']];
    for (const [name, w, e, brief] of L) { const [huette, licht, hoehle, hinueber, balken, verband, zeichen] = w.split(' '), l = new Lauf(); rette(l, { huette, licht, hoehle, hinueber, balken, verband, zeichen }); if (brief) l.nach('stube').tu('durchsuche den Mantel', 'gib Ragna den Umschlag', 'frage Ragna nach dem Winter', 'löse den Knoten'); ABSCHLUSS[e](l); writeFileSync(ziel + name + '.txt', l.log.join('\n') + '\n'); }
    const l = new Lauf(); HUETTE.latte(l); l.tu('mach Feuer'); ABSCHLUSS.allein(l); writeFileSync(ziel + '7-wer-ist-ragna.txt', l.log.join('\n') + '\n'); console.log('7 Protokolle geschrieben');
  }
}

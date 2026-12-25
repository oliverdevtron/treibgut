// Prüft die Satzliste in parser-saetze.txt: node tests/parser.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { lade, text } from './lade.mjs';
export function pruefeSaetze() {
  const T = lade(), G = T.G, fehler = []; let n = 0, stand = null, wo = '';
  for (const roh of readFileSync(new URL('./parser-saetze.txt', import.meta.url), 'utf8').split(/\r?\n/)) {
    const z = roh.trim(); if (!z || z[0] === '#') continue;
    if (z[0] === '@') {
      T.neu(); const f = z.match(/!(\{.*?\})/), t = z.replace(/!\{.*?\}/, '').slice(1).trim().split(/\s+/); wo = G.s.ort = t[0];
      if (f) Object.assign(G.s.f, JSON.parse(f[1])); for (const o in T.ORTE) G.s.gesehen[o] = 1; for (const d of t.slice(1)) { G.s.o[d] = 'inv'; G.s.bewegt[d] = 1; } G.s.f.winterkiste = false; stand = T.stand(); continue;
    }
    const [satz, soll] = z.split(' => '); T.setze(stand); G.rueck = []; const aus = text(T.befehl(satz)), ist = (G.frage && !G.spur ? 'frage' : G.spur || '?').trim(); n++;
    if (!soll.split('|').some((x) => x.trim() === ist)) fehler.push(`${wo}: „${satz}“ → ${ist}, erwartet ${soll}   [${aus.replace(/\n+/g, ' ').slice(0, 110)}]`);
  }
  return { n, fehler };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const r = pruefeSaetze(); r.fehler.forEach((x) => console.log(x)); console.log(`${r.n} Sätze, ${r.fehler.length} Fehler`); if (r.fehler.length) process.exitCode = 1; }

// Lädt den Kern ohne Browser. Alles, was der Test braucht, kommt als Objekt zurück.
import vm from 'node:vm';
import { quellen } from '../tools/build.mjs';
export function lade() {
  const ctx = vm.createContext({ console, performance });
  vm.runInContext(`(() => { 'use strict';\n${quellen(69)}\n globalThis.T = { G, DINGE, ORTE, KOMB, REGELN, VERBEN, VERB_FORM, STANDARD, FRAGE, ENDEN, WACHBUCH, UEBERGABE, BRIEF, ZETTEL, neu, befehl, stand, setze, lies, zerlege, norm, sichtbar, inventar, wege, route, hell, wert, flamme, ahnungen, verstehe, finde, ...(typeof AUFGABEN === 'undefined' ? {} : { AUFGABEN, HINWEISE, hinweis, aufgabe, pruefe }) }; })();`, ctx, { filename: 'treibgut-kern.js' });
  return ctx.T;
}
export const text = (a) => a.filter((x) => x.a !== 'ton').map((x) => x.a === 'o' ? `\n== ${x.t} ==` : x.a === 'e' ? `*** ${x.t} ***` : x.t).join('\n');

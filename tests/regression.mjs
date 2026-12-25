// Alle schnellen Prüfungen und die drei großen Läufe nebeneinander: npm test
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { lade, text } from './lade.mjs';
import { Lauf, T, ABSCHLUSS, HUETTE, LICHT } from './wege.mjs';
import { pruefeSaetze } from './parser.mjs';
import { quellen } from '../tools/build.mjs';
const G = T.G; let gut = 0; const schlecht = [];
const p = (name, fn) => { try { const r = fn(); if (r === false) throw new Error('nicht erfüllt'); gut++; console.log('ok   ' + name); } catch (e) { schlecht.push(name); console.log('FEHL ' + name + ': ' + String(e.message).slice(0, 600)); } };
const gleich = (a, b) => { if (a !== b) throw new Error(`${a} statt ${b}`); };

p('Satzliste des Parsers', () => { const r = pruefeSaetze(); if (r.fehler.length) throw new Error(r.fehler.join('\n')); if (r.n < 600) throw new Error('zu wenige Sätze'); });
p('Gespräch über mehrere Sätze: Pronomen und Rückfragen', () => {
  const l = new Lauf(); l.tu('untersuche die Latte', 'nimm sie'); if (!l.hat('latte')) throw new Error('sie'); l.tu('nimm Stein'); if (!G.frage) throw new Error('keine Rückfrage'); l.tu('den runden'); if (!l.hat('kiesel')) throw new Error('den runden'); l.tu('lege ihn ab'); if (l.hat('kiesel')) throw new Error('ihn');
  l.tu('untersuche die Latte', 'nimm Stein', 'den ersten'); if (!l.hat('feuerstein')) throw new Error('den ersten'); l.tu('nimm'); if (!G.frage) l.soll('nimm', l.hat('kiesel')); else l.tu('den Kiesel').soll('Antwort auf Was', l.hat('kiesel')); l.tu('untersuche'); if (!G.frage) throw new Error('Was untersuchen?'); l.tu('n').soll('neuer Satz statt Antwort', l.ort === 'pfad'); });
p('Rückgängig stellt den Stand genau wieder her', () => { const l = new Lauf(), v = [T.stand()]; for (const b of ['nimm latte', 'n', 'n', 'o', 'schieb die latte in den türspalt', 'rein']) { l.tu(b); v.push(T.stand()); } for (let i = v.length - 2; i >= 0; i--) { l.tu('rückgängig'); gleich(T.stand(), v[i]); } });
p('Speichern und Laden mitten im Spiel ändert nichts', () => { const l = new Lauf(); HUETTE.latte(l); const s = T.stand(); const a = text(T.befehl('schau')); T.neu(); T.setze(s); gleich(text(T.befehl('schau')), a); });
p('Kälte warnt dreimal und tötet nie', () => { const l = new Lauf(); let w = ''; for (let i = 0; i < 140 && l.ort !== 'stube'; i++) { l.tu('warte'); w += l.letzte + '\n'; } l.soll('Stube', l.ort === 'stube' && !G.s.ende); for (const x of ['Du zitterst', 'nur noch zur Hälfte', 'Das Zittern hört auf', 'Du kommst vor einem Ofen']) if (!w.includes(x)) throw new Error(x); });
p('Ende ohne Rettung erst nach Warnung und Bestätigung', () => { const l = new Lauf(); HUETTE.latte(l); l.tu('mach Feuer', 'schlafe'); if (G.s.ende || !G.frage) throw new Error('ohne Rückfrage'); l.tu('nein').soll('weiter', !G.s.ende); ABSCHLUSS.allein(l); });
p('Nach dem Ende geht nur noch zurück oder neu', () => { const l = new Lauf(); HUETTE.latte(l); l.tu('mach Feuer'); ABSCHLUSS.allein(l); l.tu('n'); if (!l.letzte.includes('zu Ende')) throw new Error(l.letzte); l.tu('rückgängig').soll('zurück', !G.s.ende); });
p('Hinweise: gestuft, für jeden Stand vorhanden, ohne Aufgabe kostenlos', () => { const l = new Lauf(), n = []; for (let i = 0; i < 5; i++) { const a = T.befehl('hinweis'); const h = a.find((x) => x.a === 'h'); if (!h) throw new Error('kein Hinweis: ' + text(a)); n.push(h.t); } if (new Set(n).size < 3) throw new Error('nicht gestuft'); for (const h of T.HINWEISE) if (h.t.length < 2) throw new Error(h.id); });
p('Wer nie fragt, erfährt nichts vom Notizbuch', () => { const l = new Lauf(); HUETTE.latte(l); l.tu('mach Feuer'); LICHT.fackelTalg(l); if (/Notizbuch|Aufgabe/.test(l.log.join('\n'))) throw new Error('verraten'); });
p('Aufgaben: jede Matheaufgabe nachgerechnet, jede Antwort wird erkannt', () => {
  let n = 0; for (const f in T.AUFGABEN) for (const st of T.AUFGABEN[f]) { const fragen = new Set(); for (const a of st) { n++; if (fragen.has(a.f)) throw new Error('doppelt: ' + a.f); fragen.add(a.f); if (f === 'mathe') { if (!a.r) throw new Error('ohne Rechenweg: ' + a.f); const e = Function(`return (${a.r})`)(); if (e !== a.l[0]) throw new Error(`${a.f}: ${e} statt ${a.l[0]}`); } for (const x of a.l) if (!T.pruefe(String(x), a)) throw new Error(`${a.f}: „${x}“ nicht erkannt`); if (T.pruefe('qqq', a)) throw new Error('nimmt Unsinn: ' + a.f); } }
  if (n < 120) throw new Error('nur ' + n); console.log(`     ${n} Aufgaben`); });
p('Aufgabe: richtig, falsch, überspringen, abschalten', () => { const l = new Lauf(); l.tu('aufgaben mathe leicht', 'hinweis'); if (!G.aufgabe) throw new Error('keine Aufgabe'); l.tu(String(G.aufgabe.l[0])); if (G.aufgabe || !/Stimmt|Richtig|Genau/.test(l.letzte)) throw new Error(l.letzte); l.tu('hinweis', '-999').soll('zweiter Versuch', G.aufgabe); l.tu('-998').soll('dann der Hinweis', !G.aufgabe); l.tu('hinweis', 'weiter').soll('übersprungen', !G.aufgabe); l.tu('hinweis', 'n').soll('Befehl geht vor', !G.aufgabe && l.ort === 'pfad'); l.tu('aufgaben aus', 'hinweis').soll('aus', !G.aufgabe); });
p('Jeder Ort: Beschreibung, Kurzfassung, Rückweg', () => { for (const id in T.ORTE) { if (id === 'see') continue; T.neu(); G.s.f.fackel = 'an'; G.s.o.fackel = 'inv'; G.s.f.laden = G.s.f.klappe = G.s.f.netz = G.s.f.riffseil = G.s.f.bohle = true; G.s.f.tide = 'niedrig'; G.s.ort = id; const o = T.ORTE[id]; if (!T.wert(o.text) || !T.wert(o.kurz)) throw new Error('Text fehlt: ' + id); if (!T.wege(id).some(([, z]) => typeof z === 'string')) throw new Error('kein Weg aus ' + id); } });
p('Abgelegtes wird genannt, und beim Wiederaufheben kommt nicht der Text vom Fundort', () => {
  T.neu(); const basis = T.stand(); let n = 0;
  for (const [id, d] of Object.entries(T.DINGE)) {
    T.setze(basis); const s = T.G.s, heim = s.o[id]; if (!d.nimm || !T.ORTE[heim] || T.ORTE[heim].dunkel) continue;
    const t = (b) => T.befehl(b).map((x) => x.t).join(' '); s.ort = heim; t('nimm ' + d.name); if (s.o[id] !== 'inv') continue; s.ort = 'steinmann'; t('leg ' + d.name + ' hin');
    if (!t('schau').includes(d.name)) throw new Error('nicht genannt: ' + id); const w = t('nimm ' + d.name); if (typeof d.genommen === 'string' && w.includes(d.genommen)) throw new Error('Fundtext: ' + id); n++;
  }
  if (n < 12) throw new Error('nur ' + n + ' Dinge geprüft');
});
p('Szenen passen zum Ort: Morgen am Steg, Deck, Höhle, gelöster Knoten', () => {
  const szene = (ort, f, o, soll, ...b) => { T.neu(); const s = T.G.s; s.ort = ort; s.zug = 70; Object.assign(s.f, { ofen: 'an', tuer: true, tide: 'niedrig', nass: false, ...f }); Object.assign(s.o, o); let t = ''; for (const x of b) t = T.befehl(x).map((y) => y.t).join(' '); if (!soll.test(t)) throw new Error(b.join('; ') + ': ' + t.slice(0, 200)); };
  const am = { ragna: 6, morgen: true };
  szene('anleger', am, {}, /Ich stehe/, 'hilf Ragna'); szene('anleger', am, { brief: 'inv' }, /in den Nebel/, 'gib Ragna den Umschlag'); szene('anleger', { ...am, bootDa: true }, {}, /Kiste/, 'untersuche Ragna');
  szene('stube', am, {}, /nichts, was sich lösen/, 'löse knoten', 'löse'); szene('deck', { ragna: 0 }, {}, /auf das Deck/, 'klopfe'); szene('winterlager', { fackel: 'an' }, { fackel: 'inv' }, /Fels/, 'klopfe');
  szene('feuerkeller', {}, {}, /ohne Licht/, 'runter'); szene('kajuete', { ragna: 2 }, {}, /mein Boot/, 'frage nach der Lumme'); szene('stube', {}, { bleistift: 'inv', wachbuch: 'inv' }, /freie Zeile/, 'schreibe');
});
p('Offene Rückfragen überleben Rückgängig, Laden und Hilfe', () => {
  const stell = (ort, f) => { T.neu(); Object.assign(T.G.s.f, { ofen: 'an', tuer: true, tide: 'niedrig', nass: false, ...f }); T.G.s.ort = ort; T.G.s.zug = 70; T.befehl('schau'); T.G.rueck = []; }, t = (b) => text(T.befehl(b));
  for (const [ort, f, frage, ja, wie] of [['deck', { ragna: 0, riffseil: true }, 'runter', 'ja', /Ragna\. Ich heiße Ragna/], ['stube', { ragna: 6 }, 'warte bis morgen', 'ja', /Ihr ruft niemanden/], ['stube', { ragna: 1 }, 'schlafe', 'nein', /wieder auf/], ['anleger', { ragna: 6, dingi: 'wasser' }, 'rudere', 'nein', /lässt das Boot/], ['laterne', { ragna: 6, brennerDrin: true, tank: true, signalFeuer: true }, 'bewege das Blech', 'dreimal', /Noch dreimal/]]) {
    if (ort === 'anleger') { stell(ort, f); T.G.s.o.riemen = 'inv'; } else stell(ort, f);
    t(frage); if (!T.G.frage) throw new Error('keine Frage: ' + frage); const s = T.stand(); const prob = (n) => { const a = t(ja); if (!wie.test(a)) throw new Error(`${n}, ${frage}: ${a.slice(0, 200)}`); };
    prob('direkt'); t('rückgängig'); gleich(T.stand(), s); prob('Rückgängig'); T.neu(); T.setze(s); prob('Laden'); T.setze(s); t('hilfe'); prob('Hilfe');
  }
  const alt = JSON.parse(T.stand()); delete alt.frage; T.setze(JSON.stringify(alt)); if (T.G.frage) throw new Error('alter Stand'); T.setze({ ...alt, frage: { typ: 'janein', id: 'constructor' } }); if (T.G.frage) throw new Error('fremde Frage angenommen');
});
p('Einzahl und Mehrzahl, Kessel, Klopfen im Haus', () => {
  T.neu(); Object.assign(T.G.s.f, { ofen: 'an', tuer: true, nass: false }); T.G.s.ort = 'stube'; T.G.s.o.riemen = T.G.s.o.talg = 'inv'; const t = (b) => text(T.befehl(b));
  for (const [b, w] of [['benutze den Kessel', /brühst dir Tee/], ['klopfe an den Tisch', /an den Tisch\. Niemand/], ['wirf die Riemen', /Sie landen/]]) { const a = t(b); if (!w.test(a)) throw new Error(b + ': ' + a.slice(0, 200)); }
});
p('Jedes Ding hat Name, Geschlecht und Text', () => { T.neu(); for (const id in T.DINGE) { const d = T.DINGE[id]; if (!d.name || !'mfnp'.includes(d.g) || d.text === undefined && !d.tu.untersuchen) throw new Error(id); } });
p('index.html ist aktuell, eine einzige Datei, ohne Netzzugriff', () => { const h = readFileSync(new URL('../index.html', import.meta.url), 'utf8'); if (!h.includes(quellen())) throw new Error('npm run build vergessen'); const ohne = h.replace(/http:\/\/www\.w3\.org\/2000\/svg/g, ''); if (/https?:\/\/|\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon|<link[^>]+href="(?!data:)|<script[^>]+src=|@import|@font-face/.test(ohne)) throw new Error('Netzzugriff'); });
p('Logo unverändert', () => { const v = readFileSync(new URL('./ws-logo.txt', import.meta.url), 'utf8').replace(/\r\n/g, '\n').trim(); if (!quellen().includes(v)) throw new Error('verändert'); });

const lauf = (datei, ...arg) => new Promise((ja) => { const k = spawn(process.execPath, [fileURLToPath(new URL(datei, import.meta.url)), ...arg]); let a = ''; k.stdout.on('data', (d) => { a += d; }); k.stderr.on('data', (d) => { a += d; }); k.on('close', (c) => { p(`${datei} ${arg.join(' ')}`, () => { if (c) throw new Error(a.slice(0, 3000)); }); console.log('     ' + a.trim().split('\n')[0].slice(0, 160)); ja(); }); });
if (!process.argv.includes('schnell')) await Promise.all([lauf('./durchspielen.mjs'), lauf('./sackgassen.mjs', '1200', String(1 + Math.floor(Math.random() * 1e6)))]);
console.log(`\n${gut} bestanden, ${schlecht.length} gescheitert`); if (schlecht.length) process.exitCode = 1;

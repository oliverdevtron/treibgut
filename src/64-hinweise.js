// ── Gestufte Hinweise. Jeder Eintrag: wann er gilt, dann drei Stufen von leise bis deutlich. ──
const war = (o) => !!G.s.gesehen[o];
const HINWEISE = [
  { id: 'morgenfinale', wenn: () => F().morgen && !F().bootDa, t: ['Rufen nützt nichts, deine Stimme trägt nicht. Du brauchst etwas, das durch den Nebel schneidet, und du hattest es ganz am Anfang schon einmal fast in der Hand.', 'Jemand mit Flügeln hat es. Bleib da und warte ein, zwei Züge.', 'WARTE, bis die Möwe landet. Dann: BLAS IN DIE PFEIFE.'] },
  { id: 'wahl', wenn: () => F().bootDa, t: ['Hier gibt es kein Falsch.', 'Du kannst mitfahren oder bleiben.', 'STEIG EIN oder BLEIB.'] },
  { id: 'nacht', wenn: () => F().ragna >= 6 && !F().signal, t: ['Du hast die Wahl: rufen oder nicht rufen. Beides führt zu einem guten Ende, nur zu einem anderen.', 'Rufen kannst du mit der Glocke am Kap oder mit dem alten Feuer im Feuerhaus. Wer nicht ruft, wartet in der Stube auf den Morgen. Wer ein heiles Dingi und Riemen am Anleger hat, kann auch rudern.', 'Glocke: Ein Seil daranwerfen, sie mit einem Riemen anstoßen oder Steine werfen, dann dreimal läuten. Altes Feuer: Der Brenner liegt im Lager der Möwe, sie gibt ihn gegen Zwieback oder etwas Blankes. Das Petroleum steht im Winterlager. Oder: WARTE BIS MORGEN in der Stube. Oder: RUDERE NACH HALLVIK am Anleger. Und falls du noch einen Umschlag hast, wäre jetzt die Zeit, ihn abzugeben.'] },
  { id: 'warten', wenn: () => F().ragna >= 6, t: ['Du hast gerufen. Mehr kannst du heute Nacht nicht tun.', 'Ragna sitzt in der Stube. Setz dich dazu. Falls du noch einen Umschlag hast, wäre jetzt die Zeit, ihn abzugeben.', 'In der Stube: WARTE BIS MORGEN.'] },
  { id: 'heim', wenn: () => F().ragna === 5, t: ['Ragna braucht Wärme.', 'Bring sie in die Stube, auf dem Weg, auf dem du gekommen bist.', 'Aus der Kajüte erst HOCH. Über das Riff: Osten, Norden, Osten, dann Norden, Norden, Osten und hinein. Mit dem Dingi: RUDERE ZUM ANLEGER, dann Westen, Westen, hinein. Der Ofen muss brennen.'] },
  { id: 'los', wenn: () => F().ragna === 4, t: ['Der Verband sitzt. Allein kommt sie nicht hoch.', 'Hilf ihr beim Aufstehen.', 'HILF RAGNA AUF.'] },
  { id: 'bein', wenn: () => F().ragna === 3, t: ['Das Bein braucht einen festen Verband.', 'Stoff taugt dafür, wenn du noch welchen hast. Sonst etwas Langes, Weiches aus der Kammer.', 'VERBINDE DAS BEIN MIT DEM TUCH oder MIT DEM SCHAL. Der Schal hängt in der Kammer am Bettpfosten. Moos aus der Senke tut zusätzlich gut.'] },
  { id: 'balken', wenn: () => F().ragna === 2, t: ['Mit den Händen geht es nicht. Denk an Werkzeug.', 'Es gibt mehrere Wege: hebeln, hacken oder ziehen. An Deck hängt ein Block mit einer Rolle.', 'Eisenstange oder Riemen unter den Balken, oder die Axt vom Hackklotz, oder das Seil über den Block. Stange, Riemen und Seil sind im Winterlager in der Höhle.'] },
  { id: 'hinueber', wenn: () => hab('seil') && !F().riffseil && F().tide === 'niedrig' || F().dingi === 'wasser' && hab('riemen'), t: ['Du hast, was du brauchst, um zu dem Boot auf dem Riff zu kommen.', 'Zu Fuß geht es bei Niedrigwasser mit einer Leine. Mit dem Dingi geht es vom Anleger aus.', 'Auf dem Riff (Kiesbucht, Westen, Süden): BINDE DAS SEIL AN DIE FELSNASE, dann nach Westen. Zum Teilen des Seils brauchst du etwas Scharfes, zum Beispiel den Feuerstein aus dem Kies. Oder am Anleger: RUDERE ZUM WRACK.'] },
  { id: 'drueben', wenn: () => F().riffseil && F().ragna < 2, t: ['Das Seil liegt. Trau ihm.', 'Geh am Seil hinüber und dann unter Deck.', 'Vom Riff nach WESTEN, dann RUNTER.'] },
  { id: 'kaelte', wenn: () => F().nass && F().ofen !== 'an' && war('stube'), t: ['Du bist nass. In der Stube gibt es etwas, das noch nicht ganz aus ist.', 'Unter der Asche im Ofen ist Glut, daneben steht Torf.', 'MACH FEUER in der Stube. Trockene Kleider liegen in der Kammer im Norden, ein Mantel hängt dort auch.'] },
  { id: 'huette', wenn: () => !war('stube'), t: ['Dir ist kalt. Du brauchst ein Dach. Die Stufen in der Klippe führen nach oben.', 'Vom Steinmann aus liegt im Osten eine Hütte. Die Tür hält nur ein loser Riegel, und um das Haus herum gibt es einiges zu untersuchen.', 'Mit der LATTE vom Treibholz in der Bucht: SCHIEB DIE LATTE IN DEN SPALT. Oder SCHAU HINTER DIE REGENTONNE. Oder HEBLE DEN LADEN MIT DER AXT AUF.'] },
  { id: 'licht', wenn: () => !licht() && !war('winterlager') && !hab('fackel') && !F().sturmlicht, t: ['Fast alles, was du noch brauchst, liegt im Dunkeln. Du brauchst ein Licht, das man tragen kann.', 'Zwei Wege: Eine Fackel aus Holz, Tuch und etwas, das brennt. Oder eine alte Laterne und eine Kerze. Beides findet sich, wenn man in alle Räume sieht.', 'Fackel: Ast vom Baum im Norden (oder die Latte), Segeltuch aus dem Schuppen am Anleger, Talg aus dem Regal in der Stube, dann am Ofen anzünden. Laterne: vom Dachboden, mit dem Kerzenstummel aus der Kammer.'] },
  { id: 'anzuenden', wenn: () => !licht() && !war('winterlager'), t: ['Dein Licht brennt noch nicht.', 'Du brauchst eine Flamme: den Ofen, trockene Streichhölzer oder Feuerstein und Stahl.', 'In der Stube bei brennendem Ofen: ZÜNDE DIE FACKEL AN oder ZÜNDE DIE LATERNE AN. Die Fackel braucht vorher Talg, Teer oder Petroleum.'] },
  { id: 'hoehle', wenn: () => !war('winterlager'), t: ['Seil, Stange und Riemen fehlen im Schuppen. Unter jedem Haken steht, wo sie sind.', 'Das Winterlager liegt in der Höhle. Hinein geht es bei Niedrigwasser von den Felsplatten nach Osten, oder jederzeit durch den Keller des Feuerhauses, wenn dort etwas zum Klettern hängt.', 'Vom Meer: Kiesbucht, Osten, Osten, Norden, Norden, Norden, Norden. Im Wassersaal kannst du die BOHLE aus der ersten Höhle über das Wasser legen oder zweimal nach Norden gehen und waten. Von oben: Das FISCHERNETZ vom Dachboden im Keller des Feuerhauses AN DEN TRÄGER BINDEN.'] },
  { id: 'zumwrack', wenn: () => F().ragna < 2, t: ['Im Südwesten klopft jemand.', 'Zum Riff geht es von der Kiesbucht nach Westen und dann nach Süden, bei Niedrigwasser. Für das letzte Stück brauchst du ein Seil. Oder ein Boot.', 'Das SEIL liegt im Winterlager. BINDE es auf dem Riff AN DIE FELSNASE. Oder flicke das Dingi im Schuppen: Teer auf dem Ofen warm machen, dann FLICKE DAS DINGI MIT DEM TUCH, SCHIEB ES INS WASSER und nimm die Riemen mit.'] },
  { id: 'ende', wenn: () => true, t: ['Sieh dich noch einmal um.', 'GEDANKEN fasst zusammen, was du weißt.', 'KARTE zeigt dir, wo du schon warst.'] },
];
function hinweis() {
  const h = HINWEISE.find((x) => x.wenn()), t = G.s.tipp; t[h.id] = Math.min((t[h.id] || 0) + 1, h.t.length); const n = t[h.id];
  G.aus.push({ a: 'h', t: h.t[n - 1], n, von: h.t.length });
  if (n < h.t.length) sag('(Noch einmal HINWEIS wird deutlicher.)');
}
META.hinweis = () => {
  const o = G.s.opt.aufgaben; if (!o) { hinweis(); return false; }
  aufgabe(o); return false;
};
META.aufgabenAus = () => { G.s.opt.aufgaben = null; G.aufgabe = null; sag('Gut. Hinweise kosten jetzt nichts mehr.'); return false; };
META.aufgabenAn = (p) => {
  const r = p.roh || '', fach = (r.match(/mathe|englisch|spanisch|gemischt/) || [])[0], alt = /\b(alt|gross|schwer|2|elf|aelter)/.test(r);
  if (!fach) { sag('Wer mag, bekommt Hinweise nur gegen eine kleine Aufgabe. Sag zum Beispiel AUFGABEN MATHE oder AUFGABEN SPANISCH SCHWER. Es gibt MATHE, ENGLISCH, SPANISCH und GEMISCHT, jeweils LEICHT (etwa ab acht Jahren) oder SCHWER (etwa ab elf). AUFGABEN AUS schaltet sie wieder ab.'); return false; }
  G.s.opt.aufgaben = { fach, stufe: alt ? 2 : 1 }; sag(`Ab jetzt kostet ein Hinweis eine kleine Aufgabe: ${gross(fach)}, ${alt ? 'schwer' : 'leicht'}. AUFGABEN AUS beendet das jederzeit.`); return false;
};
FESTE.unshift([/^aufgaben? (an )?(mathe|englisch|spanisch|gemischt)( (leicht|schwer|jung|alt|1|2))?$/, { meta: 'aufgabenAn' }]);

function aufgabe(o) {
  const f = o.fach === 'gemischt' ? ['mathe', 'englisch', 'spanisch'][(G.s.tipp.nr || 0) % 3] : o.fach, l = AUFGABEN[f][o.stufe - 1];
  G.s.tipp.nr = (G.s.tipp.nr || 0) + 1; const i = (G.s.tipp.nr * 7 + (G.s.tipp.saat ??= G.s.zug % 11)) % l.length;
  G.aufgabe = { ...l[i], versuch: 0 };
  sag(G.s.tipp.nr === 1 ? 'In der Hosentasche steckt noch etwas, ganz unten: ein aufgeweichtes Notizbuch. Zwischen zwei verklebten Seiten ist eine Aufgabe lesbar.' : 'Du schlägst das aufgeweichte Notizbuch auf. Die nächste lesbare Aufgabe:');
  G.aus.push({ a: 'q', t: G.aufgabe.f }); if (G.s.tipp.nr === 1) sag('(Schreib einfach die Antwort. WEITER überspringt sie, AUFGABEN AUS schaltet sie ganz ab.)');
}
const ZAHLWORT = (() => { const e = ['null', 'eins', 'zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf', 'dreizehn', 'vierzehn', 'fuenfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], z = { 20: 'zwanzig', 30: 'dreissig', 40: 'vierzig', 50: 'fuenfzig', 60: 'sechzig', 70: 'siebzig', 80: 'achtzig', 90: 'neunzig' }, m = {}; e.forEach((w, i) => { m[w] = i; }); for (const k in z) { m[z[k]] = +k; for (let i = 1; i < 10; i++) m[(i === 1 ? 'ein' : e[i]) + 'und' + z[k]] = +k + i; } m.hundert = m.einhundert = 100; return m; })();
function pruefe(antwort, a) {
  const s = norm(antwort).replace(/[¿?¡!;:"„“»«]|\.(?!\d)/g, ' ').replace(/['’`´]/g, '').replace(/\s+/g, ' ').trim();
  if (typeof a.l[0] === 'number') { const w = s.replace(/(\d)[ .](\d{3})\b/g, '$1$2').replace(',', '.').replace(/minus /, '-'); const z = (w.match(/-?\d+(\.\d+)?/) || [])[0]; const n = z !== undefined ? +z : s.split(' ').map((x) => ZAHLWORT[x]).find((x) => x !== undefined); return n === a.l[0]; }
  const rein = (x) => norm(x).replace(/['’]/g, '').replace(/^(das ist|es ist|es heisst|das heisst|die antwort ist|antwort|ich glaube) /, '').replace(/^(the|a|an|to|el|la|los|las|un|una) /, '').trim();
  return a.l.some((x) => rein(x) === rein(s));
}
G.beantworte = (w) => {
  if (!G.aufgabe) return undefined; const a = G.aufgabe, roh = ROH.trim(), s = w.join(' ');
  if (/^(weiter|ueberspringen|skip|naechste|weiss nicht|keine ahnung|ich weiss (es )?nicht)$/.test(s)) { G.aufgabe = null; sag(`Auch gut. Die Antwort wäre gewesen: ${String(a.zeig || a.l[0]).replace(/(\d)\.(\d)/g, '$1,$2')}.`); hinweis(); return false; }
  if (pruefe(roh, a)) { G.aufgabe = null; sag(waehle(['Stimmt.', 'Richtig.', 'Genau.'])); hinweis(); return false; }
  const m = feste(s); if (m && m.meta) { G.aufgabe = null; return undefined; }
  const p = lies(w); if (p.a && w.length > 1 && VERB_FORM.has(w[0]) || p.dir) { G.aufgabe = null; return undefined; }   // ein Befehl: die Aufgabe ist vergessen
  if (++a.versuch < 2) { sag('Das ist es noch nicht. Du hast noch einen Versuch. (WEITER überspringt.)'); return false; }
  G.aufgabe = null; sag(`Knapp daneben. Richtig ist: ${String(a.zeig || a.l[0]).replace(/(\d)\.(\d)/g, '$1,$2')}. Den Hinweis bekommst du trotzdem.`); hinweis(); return false;
};

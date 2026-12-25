// ── Ablauf der Nacht: Zeit, Kälte, Klopfen, die Zöllnerin, Ragna, das Ende ──

function beginn() {
  Object.assign(F(), { tide: 'hoch', ofen: 'glut', nass: true, kalt: 15, seil: 2, tuch: 2, ragna: 0, dingi: 'kaputt', zoll: 0, ahnung: {} });
  sag(`Kälte. Dann ein Geräusch, das kommt und geht, und erst nach einer Weile begreifst du, dass es das Meer ist.

  Du liegst mit dem Gesicht auf Kies. Als du die Augen öffnest, sieht dich aus zwei Handbreit Entfernung eine Möwe an, mit dem Ausdruck von jemandem, der bei der Arbeit gestört wird. Neben deiner Hand liegt etwas Blankes. Dann liegt dort nichts mehr, und die Möwe ist fort.

  Es ist Nacht. Dein Kopf dröhnt, deine Kleider sind schwer von Wasser. Du willst deinen Namen denken, nur zur Sicherheit. Wo er sein müsste, ist nichts.

  Um dein linkes Handgelenk ist ein Stück Leine geknotet. Der Knoten ist gut. Er ist nicht von dir.`);
  beschreibe(false);
  sag('(HILFE erklärt, wie man spielt. Fang an, wo du willst.)');
}
const ahnung = (was) => { F().ahnung[was] = 1; };
const ahnungen = () => Object.keys(F().ahnung).filter((x) => ['narbe', 'spuren', 'mantel', 'kleider', 'schluessel', 'foto', 'brief', 'uebergabe', 'stiefel'].includes(x)).length;

function ZEIT() {
  const m = F().morgen ? 7 * 60 + 25 : F().tide === 'steigend' ? 5 * 60 + 20 + Math.min(80, G.s.zug - (F().tideSeit || G.s.zug)) : F().tide === 'niedrig' ? 25 * 60 + 40 + Math.min(80, Math.max(0, G.s.zug - 60)) : 22 * 60 + 10 + Math.floor(G.s.zug * 3.4);
  const h = Math.floor(m / 60) % 24, v = Math.floor((m % 60) / 5) * 5, H = ['zwölf', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf'], a = H[h % 12], b = H[(h + 1) % 12];
  const t = { 0: `kurz nach ${a}`, 5: `fünf nach ${a}`, 10: `zehn nach ${a}`, 15: `Viertel nach ${a}`, 20: `zwanzig nach ${a}`, 25: `fünf vor halb ${b}`, 30: `halb ${b}`, 35: `fünf nach halb ${b}`, 40: `zwanzig vor ${b}`, 45: `Viertel vor ${b}`, 50: `zehn vor ${b}`, 55: `fünf vor ${b}` }[v];
  return G.s.ort === 'stube' ? `Es ist ${t}.` : `Eine Uhr hast du nicht. Dem Gefühl nach ist es ungefähr ${t}.`;
}

// ── Gezeiten ──
function EBBE() { F().tide = 'niedrig'; return drin() ? (ORTE[G.s.ort].laut === 'hoehle' ? 'Tief unter dir gluckst es, lange und schlürfend. Dann wird es still. Das Wasser ist abgelaufen.' : 'Draußen hat sich etwas verändert. Du brauchst einen Moment, bis du es hast: Das Meer klingt weiter weg. Es ist Niedrigwasser.') : 'Das Meer klingt auf einmal weiter weg. Wo eben noch Brandung war, tropft es nur noch. Niedrigwasser. Riff und Höhle müssten jetzt frei liegen.'; }
takt((s) => { if (F().tide === 'hoch') { if (s.zug === 30 && ORTE[s.ort].kueste) sag('Mit jeder Welle bleibt etwas mehr Fels stehen. Das Wasser fällt.'); if (s.zug >= 60) sag(EBBE()); } });
function WARTEN_EBBE() { if (F().tide === 'niedrig') return 'Es ist Niedrigwasser. Tiefer wird es nicht.'; if (F().tide === 'steigend') return 'Die nächste Ebbe kommt erst am Nachmittag.'; if (!drin() && F().nass) return 'Hier draußen, in nassen Kleidern? So lange hältst du das nicht aus. Such dir erst ein Dach.'; s60(); return 'Du wartest. Du zählst Wellen, verlierst die Zahl, fängst von vorn an.\n\n ' + EBBE(); }
const s60 = () => { G.s.zug = Math.max(G.s.zug, 60); };

// ── Kälte: drei Warnungen, dann tragen dich die Füße zur Hütte. Sterben kann man daran nicht. ──
takt((s) => {
  const f = F(), warm = drin() && ORTE[s.ort].laut !== 'hoehle';
  if (s.ort === 'stube' && f.ofen === 'an') { f.kalt = Math.max(0, f.kalt - 12); if (f.nass) { f.trocknet = (f.trocknet || 0) + 1; if (f.trocknet > 3) { f.nass = false; f.trocknet = 0; sag('Deine Kleider haben aufgehört zu dampfen. Sie sind trocken.'); } } f.kaltStufe = 0; return; }
  const vor = f.kalt; let d = f.nass ? (warm ? .4 : 1.1) : warm ? -2 : wo('mantel') === 'an' ? 0 : .3; f.kalt = Math.max(0, vor + d);
  if (f.ragna >= 5) f.kalt = Math.min(f.kalt, 60);
  for (const [i, g, t] of [[1, 40, 'Du zitterst. Es fängt in den Schultern an und geht nicht mehr weg. Du solltest ins Warme, oder wenigstens in etwas Trockenes.'], [2, 62, 'Deine Finger gehören dir nur noch zur Hälfte. Was du anfasst, fühlt sich an, als trügest du Handschuhe. Ins Warme. Bald.'], [3, 82, 'Das Zittern hört auf. Du weißt nicht, woher, aber du weißt, dass das kein gutes Zeichen ist. Du musst jetzt ins Warme.']]) if (vor < g && f.kalt >= g && (f.kaltStufe || 0) < i) { f.kaltStufe = i; sag(t); }
  if (f.kalt >= 100) {
    f.kalt = 25; f.kaltStufe = 0; f.nass = false; const zu = !f.tuer && !f.laden; if (zu) f.tuer = true; f.ofen = 'an'; s.ort = 'stube'; s.vorher = 'huettenplatz'; G.halt = true;
    if (f.dingi === 'wrack' && !f.riffseil) { f.dingi = 'wasser'; if (!hab('riemen')) lege('riemen', 'anleger'); }   // irgendwie bist du ja zurückgerudert

    sag(`Dann fehlt ein Stück. Du weißt noch, dass du gegangen bist, einen Fuß vor den anderen, und dass du nicht überlegen musstest, wohin.

    Du kommst vor einem Ofen zu dir. Er brennt. ${zu ? 'Die Hüttentür steht offen, in der Hand hast du einen Splitter Treibholz, und du hast keine Ahnung, wie du das gemacht hast.' : 'Du musst selbst nachgelegt haben.'} Deine Kleider sind fast trocken.`);
    beschreibe(false);
  }
});

// ── Das Klopfen ──
const NAH = { kiesbucht: 1, pfad: 1, tangfeld: 2, riff: 3, deck: 4, steinmann: 1, felsplatten: 1, huettenplatz: 1, senke: 1 };
const ton = (t) => G.aus.push({ a: 'ton', t });
takt((s) => {
  const f = F(); if (f.ragna >= 2 || !NAH[s.ort] || s.zug < 5) return;
  if (f.klopf && s.zug - f.klopf < (NAH[s.ort] > 1 ? 7 : 16)) return;
  f.klopfN = (f.klopfN || 0) + 1; f.klopf = s.zug; ton('klopf');
  if (f.klopfN === 1) return sag('Da ist etwas. Unter dem Geräusch der Wellen klopft es. Holz auf Holz, dreimal. Dann nichts mehr. Als du genauer hinhörst, ist da nur noch das Meer.');
  sag(s.ort === 'deck' ? 'Unter deinen Füßen klopft es wieder. Dreimal.' : s.ort === 'riff' ? 'Es klopft. Dreimal, ganz deutlich, drüben im Boot.' : NAH[s.ort] > 1 ? waehle(['Es klopft. Dreimal, ganz deutlich, draußen im Süden.', 'Wieder das Klopfen. Es ist nicht weit weg.', 'Dreimal Holz auf Holz. Du könntest schwören, dass es ungeduldig klingt.']) : f.klopfN === 2 ? 'Wieder dieses Klopfen, weit unten, im Südwesten. Dreimal. Treibholz klopft nicht dreimal.' : waehle(['Weit unten klopft es. Dreimal, wie vorhin.', 'Im Nebel klopft es. Eine Pause. Dann noch einmal, schwächer.', 'Holz auf Holz, dreimal, fern. Es kommt von Südwesten, vom Wasser her.']));
});
function KLOPFEN(p) {
  const o = G.s.ort, f = F(); const d = p && DINGE[p.o];
  if (d && !NAH[o] && !da('ragna') && !d.lebt && d.orte !== '*' && p.o !== 'boden') return `Du klopfst an ${den(p.o)}. Niemand ruft „Herein“.`;
  return KL();
}
function KL() {
  const o = G.s.ort, f = F();
  if (f.ragna >= 2) return da('ragna') ? '„Ich höre dich“, sagt Ragna. „Ich höre dich ja.“' : f.ragna < 5 ? 'Niemand antwortet. Sie spart ihre Kraft. Sie weiß ja, dass du kommst.' : 'Du klopfst. Diesmal antwortet niemand. Das ist gut so.';
  if (!NAH[o]) return ORTE[o].laut === 'hoehle' ? 'Du klopfst gegen die Wand. Der Fels klopft nicht zurück.' : drin() ? 'Du klopfst gegen die Wand. Das Haus klopft nicht zurück.' : 'Du schlägst zwei Steine aneinander. Hier trägt der Schall nicht weit.';
  ton('antwort'); f.klopf = G.s.zug;
  if (o === 'deck') { f.ragna = 1; return 'Du klopfst dreimal auf das Deck. Es klopft dreimal zurück, so nah, dass du es in den Sohlen spürst.'; }
  if (f.ragna < 1) { f.ragna = 1; return `Du nimmst einen Stein und schlägst dreimal gegen den Fels, eigentlich nur, um dir zu beweisen, dass es Unsinn ist.

  Stille. Die Wellen kommen, die Wellen gehen.

  Dann klopft es dreimal zurück. Und gleich noch einmal, viel schneller. Da draußen ist jemand.`; }
  return waehle(['Du klopfst dreimal. Es klopft dreimal zurück, sofort. Wer immer das ist, hat gewartet.', o === 'riff' ? 'Dreimal. Die Antwort kommt von drüben, aus dem Boot.' : 'Dreimal. Die Antwort kommt aus Südwesten, vom Riff her.']);
}
function HORCHEN(p) {
  if (p && p.o && DINGE[p.o].tu && DINGE[p.o].tu.horchen && p.a !== 'horchen') return DINGE[p.o].tu.horchen;
  const o = G.s.ort, f = F();
  if (p && p.o === 'tuer') return o === 'stube' ? 'Du legst das Ohr an die Tür. Draußen geht der Wind ums Haus.' : 'Du legst das Ohr an die Tür. Drinnen tickt eine Uhr.';
  if (f.ragna < 2 && NAH[o]) { ton('klopf'); f.klopf = G.s.zug; f.klopfN = (f.klopfN || 0) + 1; return NAH[o] > 1 ? 'Du hältst den Atem an. Draußen, ganz nah, klopft es dreimal. Dazwischen etwas wie eine Stimme, die für dieses Wetter nicht gemacht ist.' : 'Du hältst den Atem an. Wellen, Wind. Und dann, sehr leise, von Südwesten: Klopfen. Dreimal. Pause. Dreimal.'; }
  return { hoehle: 'Tropfen. Jeder hat ein Echo, und jedes Echo klingt, als käme es von jemand anderem.', haus: o === 'stube' ? 'Die Uhr. Der Ofen. Das Gebälk, das sich streckt.' : 'Holz, das arbeitet. Weiter weg das Meer.', wind: 'Wind in der Heide. Darunter, überall, das Meer.', wasser: 'Wellen. Sie kommen von weit her und sind müde.' }[ORTE[o].laut];
}
function RUFEN() {
  const o = G.s.ort, f = F();
  if (f.morgen && !f.bootDa && (o === 'anleger' || o === 'see')) { f.finale = Math.max(f.finale || 0, 2); return 'Du rufst, bis dir die Stimme wegbleibt. Der Nebel schluckt jedes Wort, als hätte er seit Tagen nichts bekommen. So geht es nicht. Es müsste etwas Hohes sein, etwas, das schneidet.'; }
  if (f.bootDa) return '„Ich steh hier“, sagt Enno. „Du brauchst nicht zu schreien.“';
  if (da('ragna')) return '„Leiser“, sagt Ragna. „Ich sitze neben dir.“';
  if (f.ragna < 2 && NAH[o]) { ton('antwort'); f.klopf = G.s.zug; f.ragna = Math.max(f.ragna, 1); return NAH[o] > 1 ? '„Hallo?“, rufst du. Das Klopfen bricht ab. Dann kommt es wieder, so schnell, dass es fast ein Wirbel ist. ' + ({ deck: 'Es kommt von unten.', riff: 'Es kommt aus dem Boot.' }[o] || 'Von dort, vom Riff.') : '„Hallo?“, rufst du. Das Wort kommt nicht weit. Aber aus Südwesten, vom Wasser, antwortet ein Klopfen. Dreimal.'; }
  return waehle(ORTE[o].laut === 'hoehle' ? ['„Hallo?“ Der Fels gibt das Wort dreimal zurück.', 'Du rufst. Es antwortet jemand mit deiner Stimme.'] : drin() ? ['„Hallo?“ Das Haus hört zu und sagt nichts.', f.ragna < 2 ? 'Deine Stimme klingt heiser. Du hättest sie dir anders vorgestellt.' : 'Du rufst. Irgendwo knackt ein Balken.'] : ['„Hallo?“ Der Nebel nimmt das Wort und gibt es nicht zurück.', 'Du rufst. Irgendwo antwortet ein Stein, der hinunterfällt. Sonst nichts.']);
}
const WINKEN = () => F().bootDa ? 'Enno winkt zurück. Er hält das für Höflichkeit.' : 'Du winkst in den Nebel. Man kann es nicht sehen. Es hilft trotzdem ein wenig.';

// ── Die Zöllnerin ──
const MOEWE_SAGT = ['Die Möwe wiegt den Kopf, als ginge sie eine Liste durch.', 'Sie prüft das Stück mit dem Schnabel auf Echtheit.', 'Sie sieht erst dich an und dann das Ding, und man merkt, wer besser abschneidet.'];
const BEZAHLT = (o) => { F().zoll++; const z = o === 'zwieback' ? 'Du hältst ihr einen Zwieback hin. Er verschwindet mit einem Knall. Dann noch einer. Krümel bleiben keine.' : `Du legst ${den(o)} vor sie hin. ${waehle(MOEWE_SAGT)} Dann trägt sie ${ihn(o)} ins Lager und legt ${ihn(o)} genau an die richtige Stelle.`; if (o !== 'zwieback') lege(o, 'nest'); return z + (G.s.ort === 'felsband' ? ' Danach tritt sie einen Schritt zur Seite, gerade so weit, dass eine Hand vorbeipasst. Eine Sache darfst du dir nehmen.' : ' Sie nickt. Du hast den Eindruck, dass du jetzt etwas guthast.'); };
regel('geben werfen fuettern zeigen legen', '*', 'moewe', (p) => { if (!p.o) return undefined; if (!hab(p.o)) return 'Das hast du nicht.'; if (p.a === 'zeigen') return DINGE[p.o].glaenzt || p.o === 'zwieback' ? `Sie macht den Hals lang. An ${dem(p.o)} hätte sie Interesse.` : 'Sie sieht höflich daran vorbei.'; if (p.o === 'brief' || p.o === 'foto') return 'Papier nimmt sie nicht an. Und du würdest es auch nicht hergeben.'; if (DINGE[p.o].glaenzt || p.o === 'zwieback') return BEZAHLT(p.o); if (p.o === 'kartoffeln') return 'Die Möwe betrachtet die Kartoffel. Dann betrachtet sie dich. Es ist kein guter Moment für euch beide.'; return `${gross(den(p.o))} schiebt sie mit einem Fuß zu dir zurück. Angenommen wird, was glänzt. Oder was knackt.`; });
regel('legen ablegen', '*', 'nest', (p) => tuEs('geben', p.o, 'moewe', p));
regel('nehmen', '*', undefined, (p) => {
  if (wo(p.o) !== 'nest') return undefined;
  if (F().zoll < 1) return waehle([`Du streckst die Hand nach ${dem(p.o)} aus. Der Schnabel ist schneller. Es tut nicht sehr weh, aber es ist eine klare Auskunft: Erst zahlen.`, 'Sie stellt sich vor ihr Lager und breitet die Flügel aus. Sie ist breiter, als man denkt. Umsonst gibt es hier nichts. Etwas Blankes vielleicht, oder etwas zu essen.']);
  F().zoll--; lege(p.o, 'inv'); if (p.o === 'pfeife') F().pfeifeHatte = G.s.zug;
  return `Du nimmst ${den(p.o)}. Die Möwe sieht zu und merkt sich dein Gesicht. ${F().zoll > 0 ? 'Etwas hast du noch gut.' : 'Damit seid ihr quitt.'}`;
});
regel('schlagen verjagen', 'moewe', undefined, () => G.s.ort === 'felsband' ? 'Du machst dich groß. Sie macht sich größer. Ihr einigt euch auf Verhandlungen.' : undefined);
takt((s) => {
  const f = F(), o = s.ort; if (f.moewe && f.moewe !== o) f.moewe = null; if (f.morgen || f.ragna >= 5 && f.ragna < 6) return;
  const klau = (id, t) => { lege(id, 'nest'); f.moewe = null; sag(t); };
  if (o === 'steinmann' && hab('schluessel') && !f.kiste && !f.keyWeg) { f.keyWeg = 1; return klau('schluessel', 'Etwas Weißes fällt aus dem Nebel und sitzt dir auf dem Stiefel. Eine große Möwe. Sie steckt den Schnabel in deine Hosentasche, sachlich, wie jemand, der das jeden Tag macht, und zieht einen kleinen Messingschlüssel heraus. Ein Blick, ein Flügelschlag. Sie fliegt nach Nordwesten.\n\n Du stehst da, die Hand an der leeren Tasche. Ein Schlüssel. Du hattest einen Schlüssel.'); }
  if (o === 'huettenplatz' && hab('loeffel') && !f.loeffelWeg) { f.loeffelWeg = 1; return klau('loeffel', 'Auf dem Dachfirst sitzt die Möwe und wartet, bis du ganz aus der Tür bist. Dann ist der Löffel fort. Du hast ihn nicht einmal losgelassen, glaubst du.'); }
  if (hab('pfeife') && o !== 'felsband') { f.pfeifeRunde = (f.pfeifeRunde || 0) + 1; return klau('pfeife', f.pfeifeRunde > 1 ? 'Ein Luftzug, ein Ruck an deinem Hals. Die Pfeife ist wieder weg. Die Möwe scheint das für eine Art Spiel zu halten, bei dem sie die Regeln macht.' : 'Du hast die Pfeife noch nicht richtig eingesteckt, da streift dich ein Flügel. Weg ist sie, Vogel wie Pfeife. Bezahlt hattest du sie. Offenbar war es nur geliehen.'); }
  if (o === 'grat' && !f.moeweGrat) { f.moeweGrat = 1; f.moewe = o; return sag('Vor dir auf dem Grat geht die Möwe, zu Fuß, in der Mitte des Weges, als hättet ihr zufällig dieselbe Richtung. Einmal bleibt sie stehen und wartet, bis du nachkommst.'); }
  if (o === 'anleger' && !f.moeweSteg && s.zug > 12) { f.moeweSteg = 1; f.moewe = o; return sag('Auf dem äußersten Pfahl sitzt die Möwe. Sie hat eine Reißzwecke im Schnabel und offenbar noch keine Verwendung dafür.'); }
  if (o === 'tangfeld' && f.winterkiste && !f.moeweKiste) { f.moeweKiste = 1; f.moewe = o; return sag('Kaum ist die Kiste offen, landet die Möwe auf dem Rand und sieht hinein. Sie zählt. Du bist sicher, dass sie zählt.'); }
  if (o === 'laterne' && f.brennerDrin && !f.moeweGlas) { f.moeweGlas = 1; return sag('Es klopft ans Glas. Draußen, auf dem schmalen Rand, steht die Möwe und starrt auf den Brenner. Sie sieht aus wie jemand, der Einspruch einlegen wird.'); }
});
function PFEIFEN(p) {
  const f = F();
  if (p && p.o && p.o !== 'pfeife' && DINGE[p.o].tu.pfeifen) return wert(DINGE[p.o].tu.pfeifen);
  if (!beiMir('pfeife')) return f.morgen && !f.bootDa && (G.s.ort === 'anleger' || G.s.ort === 'see') ? 'Du pfeifst auf den Fingern. Es kommt Luft heraus und ein wenig Verzweiflung. Eine richtige Pfeife müsste man haben.' : 'Du spitzt die Lippen. Sie sind zu kalt, es kommt nur Luft.';
  if (!hab('pfeife')) lege('pfeife', 'inv');
  if (G.s.ort === 'see') return ENDE('rudern');
  if (f.morgen && !f.bootDa && G.s.ort === 'anleger') { f.bootDa = true; lege('pfeife', 'inv'); ton('pfiff'); return BOOT_KOMMT(); }
  ton('pfiff'); return 'Ein hoher, dünner Ton. Der Nebel macht ihm Platz. Die Möwe legt den Kopf schief.';
}
regel('benutzen', 'pfeife', undefined, () => PFEIFEN({}));

// ── Schreiben und Erkennen ──
regel('schreiben', '*', undefined, (p) => !p.o ? undefined : p.o === 'bleistift' ? SCHREIBEN() : ['wachbuch', 'uebergabe', 'zettel', 'boden'].includes(p.o) ? undefined : 'Darauf schreibt es sich nicht gut. Im Wachbuch wäre noch Platz.');
regel('schreiben', null, undefined, () => da('wachbuch') ? SCHREIBEN() : hab('bleistift') ? 'Ein Stift ist da. Das Wachbuch wäre der richtige Ort.' : undefined); REGELN.schreiben[1].immer = true;
komb('wachbuch', 'torf', () => 'Du könntest mit einem Stück Kohle schreiben. Es würde ein einziges Geschmier.');
function SCHREIBEN() {
  if (!da('wachbuch')) return 'Hier ist nichts, worauf du schreiben könntest. Das Wachbuch wäre dafür da.';
  if (!hab('bleistift')) return `Womit? ${G.s.ort === 'stube' ? 'Du nimmst ein Stück Holzkohle aus dem Ofen und versuchst es. Es wird ein breites, graues Geschmier. Auffällig ist nur, dass du die Kohle in die linke Hand genommen hast.' : 'Du hast nichts zum Schreiben.'} Ein Stift müsste her. In der Rille am Buchrücken ist Platz für einen, aber sie ist leer.`;
  if (F().erkannt) return waehle(['Du schreibst: „Nebel. Wind dreht auf Nord. Alles andere später.“ Dann der Vogel, drei Striche.', 'Du schreibst einen Satz und streichst ihn wieder. Den Vogel lässt du stehen.']);
  if (!F().buch) return 'Du suchst die erste freie Zeile. Aber die letzten Blätter kleben zusammen, und davor ist alles voll. Erst müsste das Buch trocken sein.';
  F().erkannt = 'schrift';
  return `Du setzt den Stift auf die erste freie Zeile. Er liegt in der linken Hand, darüber hast du nicht nachgedacht. Du schreibst, was man eben schreibt, das Datum. 28. Oktober.

  Dann siehst du hin. Die Acht ist dieselbe Acht. Die Buchstaben kippen nach links, wie alle Buchstaben in diesem Buch.

  Darunter zeichnet deine Hand einen kleinen Vogel, ehe du sie fragen kannst. Drei Striche.

  Du legst den Stift hin, sehr vorsichtig. Es hat hier niemanden vor dir gegeben. Der Mantel, das Bett, die Tasse mit dem Henkel nach links. Du bist nicht in ein fremdes Haus gekommen. Du bist nach Hause gekommen und hast es nicht gemerkt.`;
}
regel('vergleichen', ['foto', 'narbe', 'haende', 'spiegel', 'wachbuch', 'uebergabe', 'stiefel', 'spuren', 'fuesse', 'brief', 'zettel'], undefined, (p) => VERGLEICH(p.o, p.q));
function VERGLEICH(a, b) {
  const s = new Set([a, b]), h = (...x) => x.every((y) => s.has(y));
  if ((s.has('foto') && (s.has('narbe') || s.has('haende') || s.has('spiegel')))) { if (F().erkannt) return 'Du weißt es schon. Du siehst trotzdem noch einmal hin.'; F().erkannt = 'foto'; return `Du hältst das Foto hoch und hebst die rechte Hand daneben. Der Verband sitzt am selben Daumen. Du bewegst ihn, und die Narbe spannt.

  Die Hand auf dem Foto ist deine. Die Schultern sind deine. Die Pfeife hing um deinen Hals. Du stehst auf diesem Steg, im Juni, und jemand lacht über etwas, das du gesagt hast.

  Es hat hier niemanden vor dir gegeben. Die Spuren, das Bett, das Buch. Es sind immer die eigenen.`; }
  if (h('stiefel', 'spuren') || h('fuesse', 'spuren')) { ahnung('stiefel'); return 'Du setzt deinen rechten Fuß neben die Spur und nimmst ihn wieder weg. Zweimal derselbe Absatz, zweimal dieselbe fehlende Ecke. Es kann ein Zufall sein. Stiefel sind Stiefel.'; }
  if (h('wachbuch', 'uebergabe') || h('wachbuch', 'brief') || h('uebergabe', 'brief')) return 'Dieselbe Schrift, nach links gekippt. Derselbe kleine Vogel.';
  if (h('zettel', 'foto')) return 'Dieselbe runde Schrift. R.';
  return p2(a, b);
}
const p2 = () => 'Du siehst vom einen zum anderen. Eine Ähnlichkeit fällt dir nicht auf.';

// ── Zeichen geben ──
ZAHLFRAGE.glocke = (k, ich) => ZEICHEN(k, 'glocke', ich); ZAHLFRAGE.feuer = (k) => ZEICHEN(k, 'feuer', '');
function wieOft(id, ich) { const n = LETZTE_ZAHL.n; if (n) return n; if (F().zeichen) return 3; G.frage = { typ: 'zahl', id, ich }; sag(id === 'feuer' ? 'Wie oft? Irgendwo auf der Insel müsste stehen, welche Zeichen hier gelten.' : 'Wie oft? Irgendwo auf der Insel müsste stehen, was man hier läutet.'); return 0; }
const LAEUTEN = (mit) => {
  if (G.s.ort !== 'kap') return 'Hier ist nichts zum Läuten.'; if (!F().glockenseil && mit !== 'riemen' && !hab('riemen')) return 'Du kommst nicht an die Glocke heran. Sie hängt am Ende des Gestells, über dem Abgrund.';
  const ich = F().glockenseil ? 'Du ziehst am Seil.' : 'Du schiebst einen Riemen über das Geländer, so weit deine Arme reichen, und stößt gegen den Klöppel.';
  const n = wieOft('glocke', ich); return n ? ZEICHEN(n, 'glocke', ich) : false;
};
regel('laeuten', null, undefined, () => G.s.ort === 'kap' ? LAEUTEN() : undefined);
const STEINWURF = () => { if (G.s.ort !== 'kap') return 'Von hier triffst du nichts.'; const n = LETZTE_ZAHL.n || (F().zeichen ? 3 : 1); if (n >= 3) return ZEICHEN(3, 'glocke', 'Du suchst dir einen Haufen handlicher Brocken zusammen. Die ersten zwei gehen daneben, dann hast du den Bogen heraus.'); F().wuerfe = (F().wuerfe || 0) + 1; if (F().wuerfe < 3) { ton('glocke1'); return 'Du wirfst. Der Stein trifft, und die Glocke sagt etwas Tiefes, das lange nachklingt. Ein einzelner Schlag. (Mehrmals ginge auch: WIRF DREIMAL EINEN STEIN AUF DIE GLOCKE.)'; } return ZEICHEN(3, 'glocke', 'Du wirfst noch einmal, und jetzt hast du den Bogen heraus.'); };
const BLECHZEICHEN = () => { if (!F().signalFeuer) return 'Ohne Licht gibt es nichts abzudecken.'; const n = wieOft('feuer', ''); return n ? ZEICHEN(n, 'feuer', '') : false; };
regel('zeigen machen benutzen', null, undefined, () => G.s.ort === 'laterne' && F().signalFeuer ? BLECHZEICHEN() : undefined);
function ZEICHEN(n, art, ich) {
  ton(art === 'glocke' ? 'glocke' + Math.min(n, 3) : 'nichts');
  if (n !== 3) return (art === 'glocke' ? `${ich} ${n === 1 ? 'Ein Schlag, tief und lang' : 'Die Glocke schlägt'}.` : `Du deckst die Linse ab und gibst sie frei${n > 1 ? ', mehrmals' : ''}.`) + (n === 1 ? (F().zeichen ? ' Einmal heißt: Alles wohl.' : '') + ' Der Nebel nimmt es entgegen. Niemand antwortet.' : ' Es klingt nach irgendetwas, aber nach nichts, worauf sich jemand geeinigt hätte.');
  if (F().signal) return 'Du wiederholst das Zeichen. Weit drüben antwortet es noch einmal, ein wenig ungeduldig. Sie haben dich verstanden.';
  F().signal = art; F().signalZug = G.s.zug; ton('fern');
  return (art === 'glocke' ? `${ich} Drei Schläge. Du zählst bis zehn. Noch drei. Der Ton geht hinaus, tief und langsam, und du stellst dir vor, wie er über das Wasser läuft.` : 'Du ziehst das Blech vor die Linse, zählst, gibst sie frei. Dreimal. Du zählst bis zehn. Noch dreimal. Der Balken im Nebel geht aus und an wie ein großes, langsames Auge.') + `

  Lange nichts. Dann, von weit drüben, so leise, dass du es dir auch einbilden könntest, ein Ton. Dreimal. Pause. Dreimal.

  Jemand hat dich ${art === 'feuer' ? 'gesehen' : 'gehört'}. Im Nebel fährt heute Nacht keiner mehr hinaus. Aber sobald es hell wird, kommen sie.${F().ragna < 2 ? ' Bis dahin hast du die Nacht. Und irgendwo im Südwesten klopft es noch immer.' : ''}`;
}

// ── Rudern ──
function RUDERN() {
  const f = F(), o = G.s.ort;
  if (o === 'see') return 'Du ziehst durch, zehn Schläge, zwanzig. Ob ihr vorankommt oder im Kreis fahrt, sagt euch niemand. Ihr braucht etwas, das drüben jemand hört.';
  if (o === 'schuppen') return f.dingi === 'kaputt' ? 'Im Schuppen, mit einem Loch im Rumpf? Erst flicken, dann ins Wasser.' : 'Erst muss es ins Wasser. (SCHIEBE DAS DINGI INS WASSER)';
  if (o === 'deck' && f.dingi === 'wrack') { if (f.ragna === 4) return RAGNA_LOS(); if (!hab('riemen')) { if (wo('riemen') === 'deck') lege('riemen', 'inv'); else return wo('riemen') === 'kajuete' ? 'Die Riemen liegen noch unten in der Kajüte.' : 'Ohne Riemen kommst du von hier nur dorthin, wo das Wasser will.'; } f.dingi = 'wasser'; G.s.vorher = null; G.s.ort = 'anleger'; sag(f.ragna === 5 ? 'Du hilfst Ragna über die Bordwand. Sie setzt sich ins Heck, legt das Bein auf die Ruderbank und sagt: „Nicht so tief eintauchen.“ Dann sagt sie lange nichts. Du ruderst um die Südspitze, den Klippen nach, bis das Wasser ruhig wird.' : f.ragna >= 2 ? 'Du rufst durch den Niedergang, dass du etwas holen musst. „Dann hol es“, ruft sie herauf. „Ich passe solange auf das Boot auf.“ Du stößt dich ab und ruderst den Klippen nach zurück, so schnell du kannst.' : 'Du stößt dich ab und ruderst den Klippen nach zurück, bis das Wasser ruhig wird.'); beschreibe(true); return true; }
  if (o === 'kajuete') return 'Dafür müsstest du an Deck.';
  if (o !== 'anleger' || f.dingi !== 'wasser') return 'Ein Boot, das schwimmt, hast du hier nicht.';
  if (!hab('riemen')) return wo('riemen') === 'anleger' ? (lege('riemen', 'inv'), RUDERN()) : 'Womit? Ohne Riemen treibst du nur. Mit den Händen kommst du bis zum Ende des Stegs, und das kennst du schon.';
  if (f.morgen) return f.bootDa ? 'Enno liegt mit laufendem Motor am Steg. Du brauchst heute nicht zu rudern.' : 'Jetzt nicht mehr. Draußen sucht schon jemand nach euch.';
  if (f.ragna >= 6) { if (f.signal) return 'Sie kommen beim ersten Licht, du hast sie ja gerufen. Es wäre unhöflich, nicht da zu sein.'; G.frage = { typ: 'janein', id: 'ueberfahrt' }; sag('Vier Seemeilen bis Hallvik. Im Dunkeln wäre es Wahnsinn, beim ersten Licht nur anstrengend. Willst du die Nacht abwarten, Ragna holen und mit ihr hinüberrudern, ohne jemanden zu rufen?'); return false; }
  if (f.ragna >= 5) return 'Ragna hat für heute genug Boot gehabt.';
  G.s.vorher = null; f.dingi = 'wrack'; G.s.ort = 'deck'; if (f.ragna < 2) { ton('klopf'); f.ragna = Math.max(1, f.ragna); }
  sag(`Du setzt dich mit dem Rücken zur Fahrt, wie man das beim Rudern tut, und siehst zu, wie der Steg im Nebel verschwindet. Danach siehst du nichts mehr. ${f.ragna < 2 ? 'Aber du hörst etwas. Es klopft. Du ruderst dem Klopfen nach, um die Südspitze herum, und immer wenn du zweifelst, klopft es wieder.' : 'Den Weg kennst du.'}

  Etwas Großes, Schräges taucht auf. Du bindest das Dingi an die Klampe und ziehst dich über die Bordwand.`);
  G.s.gesehen.deck ? beschreibe(true) : beschreibe(false); return true;
}

// ── Ragna ──
S('*', 'ragna', 'Ragna', 'f', 'ragna frau r skipperin freundin schifferin kapitaenin', () => F().bootDa || F().morgen ? G.s.ort === 'see' ? 'Sie sitzt im Heck, das Bein auf der Ruderbank, und sieht an dir vorbei nach vorn. Von euch beiden ist sie die mit der Aussicht.' : F().bootDa ? 'Sie sitzt auf einer Kiste, Ennos Jacke um die Schultern, und sieht auf ihre Hände.' : 'Sie steht auf einem Bein, einen Arm um deine Schulter, und tut so, als sei das ihre übliche Haltung.' : F().ragna >= 6 ? 'Sie sitzt am Ofen, die Hände um eine Tasse, obwohl die Tasse leer ist. Um die Augen hat sie Falten, wie man sie vom Lachen und vom Gegenlicht bekommt. Sie sieht oft zum Fenster.' : F().ragna >= 5 ? 'Sie beißt die Zähne zusammen und lächelt gleichzeitig. Das muss man können.' : 'Um die fünfzig vielleicht, graues Haar unter einer Mütze, Ölzeug. Ihr Gesicht ist weiß vor Kälte, aber ihre Augen sind sehr wach. Du suchst in dem Gesicht nach etwas, das du kennst. Es ist, als stünde dir ein Wort auf der Zunge.',
  { eigen: true, lebt: true, wenn: () => { const r = F().ragna, o = G.s.ort; return r >= 6 ? (F().morgen || o === 'see' ? ['anleger', 'see'].includes(o) : o === 'stube') : r >= 5 ? true : r >= 2 && o === 'kajuete'; }, tu: { streicheln: () => DINGE.ragna.tu.umarmen(), nehmen: () => tuEs('stuetzen', 'ragna', null, {}), fuehlen: 'Ihre Hand ist eiskalt. Sie drückt deine einmal und lässt sie dann nicht gleich los.', umarmen: () => F().ragna >= 6 ? 'Du beugst dich zu ihr hinunter. Es wird eine schiefe Umarmung, mit einem Ellbogen zu viel. „Na“, sagt sie nach einer Weile in deine Schulter. „Na.“' : 'Du legst den Arm um sie. Sie ist so kalt, dass du erschrickst. „Später“, sagt sie. „Erst das Bein.“',
    verbinden: () => tuEs('verbinden', 'bein', null, {}), fuettern: () => hab('zwieback') ? 'Sie isst einen Zwieback und verzieht das Gesicht. „Den habe ich ausgesucht“, sagt sie. „Meine Schuld.“' : 'Du hast nichts Essbares bei dir.', waermen: () => F().ragna >= 6 ? 'Sie sitzt schon so nah am Ofen, wie man kann.' : 'Du reibst ihr die Hände. „Besser“, sagt sie. Es stimmt nicht.', kuessen: 'Du küsst sie auf die Stirn. Sie schmeckt nach Salz.',
    stuetzen: () => ({ 2: 'Du fasst sie unter den Armen und ziehst. Sie schreit nicht, aber sie wird so still, dass du sofort aufhörst. Erst muss der Balken weg.', 3: '„So nicht“, sagt sie und sieht auf das Bein. „Erst muss da etwas herum. Sonst fange ich unterwegs an zu schreien, und das willst du nicht hören.“', 4: () => RAGNA_LOS(), 5: '„Geh du nur“, sagt sie. „Ich bin an dir dran.“' }[Math.floor(F().ragna)] ?? (F().morgen && G.s.ort === 'anleger' && !F().bootDa ? '„Ich stehe“, sagt sie. „Frag nicht, wie lange.“' : 'Sie winkt ab. „Ich sitze. Ich sitze gut.“')) } });
DINGE.ragna.tu.stuetzen = ((alt) => () => wert(alt()))(DINGE.ragna.tu.stuetzen);
S('kajuete', 'bein', 'Bein', 'n', 'bein schienbein unterschenkel knie knoechel wunde verletzung', () => F().ragna < 3 ? 'Das linke. Der Balken liegt quer über dem Unterschenkel, und auf dem Balken liegt ein Zentner Eisen. Sie kann die Zehen bewegen. Sagt sie.' : F().ragna < 4 ? 'Das Hosenbein ist zerrissen, das Schienbein blutig und dick. Vielleicht gebrochen, vielleicht nicht. Es braucht einen festen Verband.' : 'Der Verband sitzt. Ein Stück Bodenbrett hält alles gerade.', { wenn: () => F().ragna >= 2 && F().ragna < 5, tu: { verbinden: () => BEIN(), ziehen: () => tuEs('stuetzen', 'ragna', null, {}), fuehlen: 'Sie zieht die Luft ein. Du nimmst die Hand weg.', loesen: () => tuEs('hebeln', 'balken', null, {}) } });
S('kajuete', 'balken', 'Balken', 'm', 'balken querbalken ballast eisen ballasteisen barren haufen holz truemmer', () => F().ragna < 3 ? 'Ein Spant, armdick, vom Fels nach innen gedrückt. Darauf der Ballast, Barren an Barren. Mit den Händen bewegt sich da nichts. Man müsste ihn anheben, zersägen, zerschlagen, irgendetwas.' : F().balkenSeil ? 'Er hängt am Seil, eine Handbreit über den Brettern.' : 'Er liegt beiseite und kann niemandem mehr etwas tun.', { tu: { heben: () => F().ragna >= 3 ? 'Er liegt schon beiseite.' : 'Du stemmst dich darunter, bis dir schwarz vor Augen wird. Er hebt sich um die Dicke eines Fingernagels. „Das haben wir schon probiert“, sagt sie. „Heute Abend. Weißt du nicht mehr?“', nehmen: () => tuEs('heben', 'balken', null, {}), druecken: () => tuEs('heben', 'balken', null, {}), ziehen: () => tuEs('heben', 'balken', null, {}), hebeln: (p) => p.q ? undefined : BALKEN(), schlagen: (p) => hab('axt') ? BALKEN('axt') : 'Mit der Faust? Er würde gewinnen.', schneiden: () => hab('axt') ? BALKEN('axt') : 'Mit einem Messer dauert das bis Weihnachten.', loesen: () => BALKEN(), binden: () => hab('seil') ? SEIL_BLOCK() : 'Womit?' } });
S('kajuete', 'koje', 'Koje', 'f', 'bett polster decke bullauge fenster', () => 'Eine schmale Koje, nass bis auf eine Ecke. ' + (F().ragna < 5 ? 'In der Ecke sitzt sie.' : 'Dort ist noch eine Mulde.'), { sitz: 'Du setzt dich neben sie. Eine Weile hört ihr zusammen dem Wasser zu.' });
S('kajuete', 'hammer', 'Hammer', 'm', 'werkzeug', 'Ein Kalfathammer aus Holz. Das ist es gewesen, was geklopft hat. Der Stiel ist dunkel von ihrer Hand, und an der Bordwand neben ihr ist eine helle Delle.', { nimmNicht: '„Den behalte ich noch“, sagt sie. „Man weiß nie, wer einen hören muss.“' });
S('deck', 'mast', 'Mast', 'm', 'block rolle flaschenzug talje umlenkrolle baum', 'Kurz und kräftig, zum Heben von Kisten. Der Block mit der eisernen Rolle hängt genau über dem Niedergang. Mit einem Seil darüber könnte man auch etwas anderes heben als Kisten.', { tu: { klettern: 'Bei der Schräglage? Nein.' } });
S('deck', 'klampe', 'Leine', 'f', 'klampe leinenende strick schnur', () => { ahnung('leine'); return 'Eine dünne, feste Leine, an der Klampe belegt, nach zwei Metern ausgefranst. Du hältst das Ende an deinem Handgelenk daneben. Dieselbe Leine. Dieselben Fransen.\n\n Du warst auf diesem Boot. Jemand hat dich angebunden, bevor du gegangen bist. Nicht, damit du bleibst.'; });
S('deck', 'reling', 'Reling', 'f', 'bordwand gelaender rumpf backbord', 'An Backbord ist sie eingedrückt. Dahinter Fels, dahinter Meer.', { tu: { springen: 'Nein.' } });

ORTE.kajuete.ankunft = () => {
  if (F().ragna >= 2) return ''; F().ragna = 2; ton('stille');
  G.nachher = true; return '';
};
ORTE.kajuete.nach = () => {
  if (!G.nachher) return ''; G.nachher = false;
  G.frage = { typ: 'janein', id: 'wer' };
  sag(`Sie lässt den Hammer sinken.

  „Das hat gedauert“, sagt sie. Ihre Stimme ist heiser. Sie sieht auf dein Handgelenk, auf den Knoten, und nickt, als wäre damit etwas bewiesen. Dann sieht sie dir ins Gesicht, länger.

  „Du guckst mich an wie die Post“, sagt sie. „Dabei bin ich die Post.“ Eine Pause. Das Wasser klopft an die Bordwand. „Weißt du, wer ich bin?“`);
  return '';
};
function WER(ja) {
  F().ehrlich = !ja; F().kenntRagna = true;
  return (ja ? F().brief === 'offen' ? `„Ragna“, sagst du. Mehr hast du nicht.

  „Immerhin“, sagt sie. „Den Rest legen wir später dazu.“` : (F().erkannt || (G.s.lese && G.s.lese.wachbuch >= 4) ? `„R.“, sagst du. Mehr hast du nicht.

  „R.“, wiederholt sie. „Immerhin der Anfang. Ragna. Den Rest legen wir später dazu.“` : `„Ja“, sagst du.

  „Du warst schon immer miserabel im Lügen“, sagt sie, aber sie sagt es freundlich. „Ragna. Ich heiße Ragna.“`) : `„Nein“, sagst du.

  Sie nickt langsam. „Du hast dir den Kopf gestoßen“, sagt sie. „Ich hab es gehört, bis hierher.“ Dann hält sie dir die Hand hin, förmlich, über den Balken hinweg. „Ragna. Angenehm. Zum zweiten Mal.“`) + `

  Du nimmst die Hand. Sie ist kälter als deine.

  „Ich sitze hier fest“, sagt sie. „Das Bein. Gegen Morgen kommt die Flut und hebt uns vom Riff, und dann geht die Lumme unter. Bis dahin wäre ich gern woanders.“`;
}
function BALKEN(w) {
  if (F().ragna >= 3) return 'Sie ist frei.'; if (F().ragna < 2) return undefined;
  w ??= ['stange', 'axt', 'riemen'].find(hab) || (hab('seil') ? 'seil' : null); if (!w) return 'Mit bloßen Händen geht es nicht, das habt ihr offenbar schon versucht. Ein Hebel, eine Axt, ein Seil über den Block am Mast. Irgendetwas davon.';
  if (w === 'seil') return SEIL_BLOCK(); F().ragna = 3;
  return ({ stange: 'Du setzt die Eisenstange unter den Balken, ein Barren als Drehpunkt, und legst dich darauf. Das Holz stöhnt. Dann kommt er hoch, eine Handbreit, und Ragna zieht das Bein heraus, mit beiden Händen, als gehörte es jemand anderem.', axt: '„Ziel gut“, sagt sie und macht die Augen zu. Du schlägst nicht fest, aber oft, zwei Handbreit neben ihrem Knie. Beim zwölften Schlag bricht der Balken durch, und die Barren rutschen zur Seite. Sie macht ein Auge auf. „Alles noch da“, sagt sie.', riemen: 'Du schiebst einen Riemen unter den Balken und stemmst die Schulter darunter. Er biegt sich, er knackt, er hält. Ragna zieht das Bein heraus. Danach betrachtet ihr beide den Riemen mit Hochachtung.' })[w] + '\n\n Sie lehnt sich zurück und atmet. Das Schienbein sieht schlimm aus. „Ich will es nicht sehen“, sagt sie. „Mach etwas darum. Dann sehen wir weiter.“';
}
function SEIL_BLOCK() {
  if (F().ragna >= 3) return 'Das ist nicht mehr nötig.'; if (F().ragna < 2) return G.s.ort === 'deck' ? 'Du könntest hier etwas heben. Du weißt nur noch nicht, was.' : undefined; const r = seilNehmen(); if (r !== true) return r; const v = seilWeg(); F().ragna = 3; F().balkenSeil = true;
  return v + `Du führst das Seil an Deck über die Rolle, durch den Niedergang hinunter und zweimal um den Balken. Dann hängst du dich oben mit deinem ganzen Gewicht hinein. Der Block kreischt. Unten ruft Ragna: „Noch! Noch! Halt!“ Du belegst das Ende und rutschst die Stufen hinunter. Der Balken schwebt eine Handbreit über den Brettern, und ihr Bein liegt daneben.${seilRest()}

  Das Schienbein sieht schlimm aus. „Ich will es nicht sehen“, sagt sie. „Mach etwas darum. Dann sehen wir weiter.“`;
}
komb('balken', ['stange', 'axt', 'riemen'], (p, a, b) => BALKEN(b)); komb('bein', ['stange', 'axt', 'riemen'], (p, a, b) => F().ragna < 3 ? BALKEN(b) : 'Damit besser nicht an das Bein.'); komb('balken', ['latte', 'ast'], (p, a, b) => `${gross(der(b))} biegt sich und bricht beinahe. Es braucht etwas Stärkeres.`); komb('balken', 'messer', () => 'Mit einem Messer dauert das bis Weihnachten.'); komb('seil', ['balken', 'mast'], () => SEIL_BLOCK()); komb('seil', 'bein', () => F().ragna < 3 ? SEIL_BLOCK() : 'Ein Seil ist kein Verband.');
regel('nehmen reissen loesen', 'balken', undefined, (p) => p.a === 'loesen' ? BALKEN() : undefined);
function BEIN(w) {
  if (F().ragna < 3) return 'Solange der Balken darauf liegt, kommst du nicht heran.'; if (F().ragna >= 4) return 'Der Verband sitzt.';
  if (w === 'moos' || (!w && hab('moos') && !hab('tuch') && !hab('schal'))) return 'Das Moos wäre gut für die Wunde. Aber es braucht etwas, das es hält: Tuch oder einen Schal.';
  w ??= hab('tuch') ? 'tuch' : hab('schal') ? 'schal' : null; if (!w) return 'Du hast nichts, was als Verband taugt. Tuch wäre gut, oder ein langer Schal.';
  let v = ''; if (w === 'tuch') v = tuchWeg(); else { if (F().kopf === 'schal') { v = 'Du nimmst dir den Schal vom Kopf. '; F().kopf = 'schorf'; } lege('schal', null); }
  const m = hab('moos'); if (m) lege('moos', 'senke'); F().ragna = 4; F().bein = w;
  return v + `${m ? 'Du drückst das Moos auf die Wunde. „Wo hast du das denn her?“, fragt sie. „Aus der Senke“, sagst du. „Das hast du mir mal erzählt“, sagt sie. „Dass das hilft.“ ' : ''}Du legst ein Stück Bodenbrett an und wickelst ${w === 'tuch' ? 'das Tuch' : 'den Schal'} darum, fest, von unten nach oben.${w === 'tuch' ? tuchRest() : ''} Am Ende machst du einen Knoten. Sie betrachtet ihn.

  „Der ist furchtbar“, sagt sie. Dann, leiser: „Aber zweimal zurückgesteckt.“

  Jetzt könnt ihr los. (HILF RAGNA AUF)`;
}
komb('bein', ['tuch', 'schal', 'moos'], (p, a, b) => BEIN(b)); komb('ragna', ['tuch', 'schal', 'moos'], (p, a, b) => F().ragna < 5 ? BEIN(b) : undefined);
regel('geben', ['tuch', 'schal'], 'ragna', (p) => F().ragna === 3 ? BEIN(p.o) : undefined);
regel('geben', ['stange', 'axt', 'riemen'], 'ragna', (p) => F().ragna === 2 ? BALKEN(p.o) : undefined);
function RAGNA_LOS() {
  if (F().ragna !== 4) return tuEs('stuetzen', 'ragna', null, {}); F().ragna = 5; const boot = F().dingi === 'wrack';
  return `Du ziehst sie hoch. Sie steht auf einem Bein, hält sich an dir fest, und einen Moment lang bewegt sich keiner von euch.

  „Gut“, sagt sie. „In die Hütte. Du hast hoffentlich eingeheizt.“ ${boot && F().riffseil ? 'Zurück geht es am Seil über das Riff oder mit dem Dingi.' : boot ? 'Das Dingi liegt längsseits.' : 'Zurück geht es am Seil über das Riff, dann durch die Bucht hinauf.'} Sie bleibt dicht hinter dir.`;
}
const MIT_RAGNA = new Set(['deck', 'riff', 'tangfeld', 'kiesbucht', 'pfad', 'steinmann', 'huettenplatz', 'stube', 'anleger', 'friedhof', 'kajuete']);
VORM_GEHEN.push((r, z) => F().ragna >= 5 && F().ragna < 6 && !MIT_RAGNA.has(z) ? '„Da nicht“, sagt Ragna. „Erst ein Ofen. Dann die Welt.“' : null);
VORM_GEHEN.push((r, z) => F().ragna >= 2 && F().ragna < 5 && G.s.ort === 'kajuete' && !F().abschied ? (F().abschied = true, sag('„Du kommst wieder“, sagt sie. Es ist keine Frage. „Nimm dir die Zeit, die du brauchst. Ich laufe nicht weg.“'), null) : null);
VORM_GEHEN.push((r, z) => (G.s.ort === 'wassersaal' && z === 'winterlager' || G.s.ort === 'winterlager' && z === 'wassersaal') ? (F().bohle ? (sag('Du gehst über die Bohle, einen Fuß vor den anderen. Sie wippt. Unter dir geht dein Licht noch einmal, kopfüber.'), null) : (F().watGewarnt ? (nassmachen(10), sag('Du hältst dein Licht hoch und watest hindurch. Das Wasser geht dir bis zur Hüfte und nimmt dir den Atem. Drüben steigst du heraus und tropfst.'), null) : (F().watGewarnt = true, 'Du prüfst das Wasser mit der Hand. Es ist so kalt, dass es brennt. Hindurchwaten geht, aber dann bist du wieder nass. Wenn du es so machen willst, geh einfach noch einmal. Etwas Langes, Breites zum Drüberlegen wäre angenehmer.'))) : null);
VORM_GEHEN.push((r, z) => (G.s.ort === 'riff' && z === 'deck' || G.s.ort === 'deck' && z === 'riff') ? (sag(F().ragna === 5 ? 'Ihr geht hintereinander, das Seil in den Händen. Die dritte Welle kommt, ihr bleibt stehen und haltet euch fest, am Seil und aneinander. Dann ist sie vorbei.' : F().ueber ? 'Du ziehst dich am Seil hinüber.' : (F().ueber = true, 'Du gehst in die Rinne, das Seil in den Händen. Die erste Welle geht bis zum Knie, die zweite bis zur Hüfte. Die dritte nimmt dir die Beine weg. Das Seil hält. Du hängst einen Atemzug lang waagerecht im Meer, dann hast du wieder Fels unter den Füßen.')), F().ragna === 5 || wo('mantel') !== 'x' && (nassmachen(8), 1), null) : null);
VORM_GEHEN.push((r, z) => (F().morgen && (G.s.ort === 'anleger')) ? (F().bootDa ? 'Enno wartet, der Motor läuft. „Fährst du mit?“, fragt er noch einmal. (STEIG EIN oder BLEIB)' : 'Jetzt nicht. Da draußen sucht jemand diesen Steg.') : null);
VORM_GEHEN.push((r, z) => z === 'dachboden' && hab('riemen') ? 'Mit den langen Riemen unter dem Arm kommst du nicht die Leiter hinauf. Leg sie erst ab.' : null);

takt((s) => {   // unterwegs mit Ragna, Ankunft in der Stube
  const f = F(); if (f.ragna !== 5) return;
  if (s.ort === 'stube') { if (f.ofen !== 'an') { if (!f.ofenBitte) { f.ofenBitte = true; sag('Ragna lässt sich auf den Stuhl fallen. „Kalt“, sagt sie. „Du hast nicht eingeheizt.“ Der Torf steht neben dem Ofen.'); } return; } ANKUNFT(); return; }
  const w = { riff: '„Drei Schritte noch“, sagt Ragna. Sie sagt es bei jedem dritten Schritt.', kiesbucht: 'Ragna sieht auf den dunklen Fleck im Kies. „Da also“, sagt sie. Sonst nichts.', pfad: 'Dreiundsechzig Stufen. Auf der dreißigsten macht ihr Pause. „Als ich jung war“, sagt Ragna, „waren es weniger.“', steinmann: () => f.stein ? 'Ragna klopft im Vorbeigehen auf den Steinmann. „Da liegt ja ein neuer“, sagt sie.' : 'Der Nebel hat angefangen zu ziehen. Ragna hält das Gesicht in den Wind. „Nord“, sagt sie. „Endlich.“', friedhof: '„Abend, die Herren“, sagt Ragna zu den Kreuzen und humpelt weiter.', huettenplatz: () => f.ofen !== 'an' ? 'Ragna sieht zum Schornstein hinauf und sagt nichts.' : 'Ragna sieht den Rauch und atmet aus, als hätte sie seit Stunden die Luft angehalten.', anleger: 'Ragna fasst im Vorbeigehen den Eisenring an, wie man jemandem auf die Schulter klopft.' }[s.ort];
  if (w && !(f.weg ??= {})[s.ort]) { f.weg[s.ort] = 1; sag(wert(w)); }
});
function ANKUNFT() {
  const f = F(); f.ragna = 6; f.zeichen = true; f.tide = 'steigend'; f.tideSeit = G.s.zug; f.nass = false; f.kalt = 0; if (f.dingi === 'wrack') f.dingi = 'weg';
  // Was noch auf Riff, Wrack oder vor der Höhle lag, bringt die Flut in die Kiesbucht
  for (const id in G.s.o) if (['riff', 'deck', 'kajuete', 'hoehlenmund', 'vorhoehle', 'wassersaal', 'enge'].includes(G.s.o[id])) G.s.o[id] = 'kiesbucht';
  sag(`Du setzt Ragna auf den Stuhl am Ofen und schiebst ihr einen Holzklotz unter das Bein. Sie sagt eine Weile nichts, und das Zittern wird langsam kleiner. Draußen steigt das Wasser. Einmal, weit unten, hört ihr Holz auf Stein, ein langes Scharren. Dann nicht mehr.

  „Das war sie“, sagt Ragna. „Einundzwanzig Jahre.“ Sie wischt sich mit dem Ärmel über das Gesicht. „Ein Boot ist ein Boot.“

  Ihr Blick bleibt an den beiden Tassen hängen. ${f.erkannt ? '„Du bist dir wieder eingefallen“, sagt sie. „Man sieht es. Du stehst anders da.“' : `Dann an dir.

  „Du weißt es wirklich nicht“, sagt sie. „Du siehst dich um, als wärst du zu Besuch. Das ist dein Haus. Das ist deine Tasse, die mit dem Henkel auf der falschen Seite. Du wohnst hier seit April. Du hast mich heute Nachmittag angeschrien, soweit du das kannst. Es war ein sehr höfliches Anschreien.“

  Du siehst auf das Buch, auf die Schrift, die nach links kippt. Auf deine linke Hand. Es ist, als ginge in einem Zimmer, in dem du schon die ganze Zeit stehst, das Licht an.`}

  „Also“, sagt sie nach einer Weile. „${f.signal ? (f.signal === 'feuer' ? 'Gerufen hast du, der Nebel war bis zum Riff hinunter hell.' : 'Gerufen hast du, das habe ich bis aufs Riff gehört.') + ' Beim ersten Licht kommen sie.' : 'Wenn du sie rufst, kommen sie beim ersten Licht. Das alte Feuer oder die Glocke, dreimal und dreimal. Wenn nicht, kommen sie gegen Mittag von allein und schimpfen.'} Bis dahin haben wir einen Ofen.“

  (Wenn du so weit bist: WARTE BIS MORGEN.)`);
  if (!f.erkannt) f.erkannt = 'ragna';
}

// ── Gespräch ──
const THEMEN = [
  [/knoten|leine|handgelenk|palstek/, () => F().ragna < 6 ? '„Den habe ich gemacht“, sagt sie. „Damit ich weiß, wo du bist.“ Sie zuckt mit den Schultern. „Die Leine war dann nicht so lang wie der Weg.“' : '„Zweimal zurückgesteckt“, sagt sie. „Einmal hält.“ Den zweiten Teil sagt sie nicht. Du weißt ihn.'],
  [/\bbrief|umschlag/, () => ({ zu: hab('brief') ? 'Du hast den Umschlag bei dir. „R.“ steht darauf. Vielleicht solltest du nicht darüber reden, sondern ihn ihr geben.' : '„Welcher Brief?“, fragt sie, ein wenig zu schnell.', offen: '„Du hast mir geschrieben?“, sagt sie. „Du siehst mich alle zwei Wochen.“' + (F().ragna >= 6 ? ' Sie hält die Hand auf.' : ''), gegeben: 'Sie legt die Hand auf die Tasche, in der er steckt. „Der bleibt bei mir“, sagt sie.', verbrannt: '„Du wolltest mir etwas sagen, heute Nachmittag“, sagt sie. „Du hattest die Hand schon in der Tasche.“ ' + (da('ofen') ? 'Du siehst auf den Ofen. Sie folgt deinem Blick und fragt nicht.' : 'Du siehst weg. Sie fragt nicht.') }[F().brief] || '„Heute Nachmittag hattest du die ganze Zeit die Hand in der Manteltasche“, sagt sie. „Als wäre da etwas drin.“')],
  [/\b(ich|mich|mir|mein name|name|wer bin|heisse)\b|gedaechtnis|erinner/, () => F().ragna < 6 ? '„Du zählst Vögel“, sagt sie. „Und du kochst schlechten Tee. Den Rest erzähle ich dir, wenn mir warm ist.“' : 'Sie erzählt. Dass du im ersten Jahr alle Kisten falsch herum gestapelt hast. Dass du einer kranken Lumme eine Woche lang vorgelesen hast, aus dem Seewetterbericht. Dass du nie sagst, was du willst, sondern was die Vögel wollen. Sie sagt deinen Namen, mittendrin, ganz nebenbei. Er passt.'],
  [/streit|nachmittag|gestritten|passiert|unfall|geschehen|abend/, () => '„Du hast gesagt, du bleibst den Winter“, sagt sie. „Ich habe gefragt, warum. Du hast etwas von den Vögeln erzählt. Im Winter sind hier keine Vögel.“ Sie reibt sich die Hände. „Also bin ich gefahren. Bei Nebel, und wütend. So etwas macht man nicht. Dann waren da die Zähne, und dann warst du da, ohne Mantel, im Wasser. Ich weiß immer noch nicht, wie du so schnell unten warst.“'],
  [/winter|bleiben|dableiben|kiste|vorraet|liste/, () => F().winterkiste ? '„Du hast die Kiste gefunden“, sagt sie und sieht an dir vorbei. „Die war für den Fall, dass du mir einen besseren Grund sagst als die Vögel.“ „Und wenn ich keinen gesagt hätte?“ „Dann hätte ich sie dir auch dagelassen. Aber ich hätte geschimpft.“' : '„Ein Winter hier ist lang“, sagt sie. „Vier Monate Wind, und kein Mensch.“ Dann, nach einer Pause: „Ich hatte dir eine Kiste gepackt. Die schwimmt jetzt irgendwo.“'],
  [/lampe|licht|fenster|acht|leucht/, () => '„Zwei Abende kein Licht“, sagt sie. „Beim ersten denkt man, der Docht. Beim zweiten denkt man nicht mehr.“ Sie sieht auf ihre Hände. „Ich habe meins brennen lassen. Falls du es siehst.“'],
  [/moewe|zoellnerin|vogel|voegel|lummen\b|loeffel/, (p) => /lummen|voegel/.test(p.thema) ? '„Über Vögel musst du mir nichts erzählen“, sagt sie. „Das hast du schon. Drei Jahre lang.“' : '„Die Zöllnerin“, sagt Ragna. „Einmal hat sie mir die Zündschlüssel zurückgebracht. Am nächsten Tag. Mit Quittung, wenn du verstehst.“ Sie denkt nach. „Sie nimmt alles. Aber wenn man wirklich etwas braucht, ist sie da. Ich sage nicht, dass sie es mit Absicht macht.“'],
  [/boot|schiff|lumme|wrack|riff|zaehne/, () => '„Die Lumme“, sagt sie. „Du hast damals gelacht, dass ich mein Boot nach einem deiner Vögel genannt habe. Es hieß schon so, bevor du kamst. Das habe ich dir nie gesagt.“'],
  [/bein|schmerz|verletz|weh|geht es/, () => F().ragna < 3 ? '„Solange ich nicht hinsehe, geht es“, sagt sie. „Sieh du auch nicht so hin.“' : '„Es klopft“, sagt sie. „Aber jetzt klopft wenigstens nur noch das Bein.“'],
  [/pfeife/, () => '„Die habe ich dir im ersten Jahr gegeben. Wenn was ist, pfeif.“ Sie sieht auf deinen Hals. „Du hast sie nicht mehr.“ Du sagst: „Die Möwe.“ Sie nickt, als wäre das eine Behörde.'],
  [/hallvik|dorf|festland|drueben|hafen|enno/, () => '„Vierhundert Leute, zwei Bäcker, die sich nicht grüßen“, sagt sie. „Enno hat den großen Kutter. Wenn man ihn ruft, kommt er. Wenn man ihn nicht ruft, kommt er auch, aber er redet dann mehr.“'],
  [/grab|graeber|friedhof|tote|kreuz|namenlos/, () => '„Die hat das Meer gebracht“, sagt sie. „Meine Großmutter hat noch zwei davon mit hinaufgetragen. Einer hatte Musikerhände, hat sie gesagt. Mehr wusste man nicht.“'],
  [/hoehle|winterlager|petroleum|schacht/, () => '„Das Petroleum in die Höhle zu räumen, vor den Herbststürmen“, sagt sie. „Ich habe nichts gesagt. Ich habe nur geguckt. Man hätte mein Gucken beachten sollen.“'],
  [/feuer|glocke|zeichen|rufen|signal|hilfe/, () => F().signal === 'feuer' ? '„Ich habe es gesehen“, sagt sie. „Der ganze Nebel war hell.“' : F().signal ? '„Ich habe es gehört“, sagt sie. „Bis in die Knochen.“' : '„Dreimal, Pause, dreimal“, sagt sie. „Mit der Glocke oder mit dem Feuer. Aber du musst nicht. Gegen Mittag kommen sie sowieso, wenn ich nicht zurück bin.“'],
  [/insel|skarven/, () => '„Jeder, der hierherkommt, wird ein bisschen anders“, sagt sie. „Du bist leiser geworden. Vorher warst du nur still.“'],
  [/tee|tasse|zucker|kaffee/, () => '„Du kochst den schlechtesten Tee nördlich von irgendwo“, sagt sie. „Ich habe nie einen stehen lassen. Nur heute.“'],
  [/nebel|wetter|wind|sturm|flut|ebbe|wasser|meer/, () => '„Wir wollten nicht über das Wetter reden“, sagt sie. „Glaube ich.“'],
  [/liebe|lieb|mag|moegen|gefuehl|freund/, () => 'Sie sieht dich lange an. „Frag mich das noch einmal, wenn du weißt, wen du meinst“, sagt sie. „Mit deinem ganzen Kopf.“'],
  [/danke?|bedank/, () => '„Du bist zurückgekommen“, sagt sie. „Bedank dich nicht auch noch.“'],
  [/entschuldig|leid|verzeih|sorry/, () => '„Ich auch“, sagt sie. Es klingt, als wäre damit alles erledigt, und vielleicht ist es das.'],
  [/oelzeug|muetze|du\b|dich|ueber sie|wer bist/, () => '„Ragna“, sagt sie. „Boot, Post, Kartoffeln. Alle zwei Wochen donnerstags. Und abends um acht.“'],
  [/mantel|schal/, () => '„Du bist ohne Mantel los“, sagt sie. „Bei drei Grad. Daran habe ich gemerkt, dass du es ernst meinst.“'],
  [/foto|bild/, () => '„Enno hat es gemacht“, sagt sie. „Du hattest gerade gesagt, der Daumen sei jetzt dein Lieblingsfinger, weil er so viel durchgemacht hat.“'],
  [/buch|wachbuch|schrift/, () => '„Du schreibst alles auf“, sagt sie. „Nur das Wichtige nicht. Da steht dann etwas über Vögel.“'],
];
function REDEN(p) {
  const f = F();
  if (p.o === 'moewe' || (!da('ragna') && da('moewe') && !p.o)) return waehle(['Du erklärst der Möwe deine Lage. Sie hört aufmerksam zu und sieht dabei auf deine Taschen.', '„Kjau“, sagt sie. Es ist schwer zu sagen, ob das ein Ja war.', 'Sie unterbricht dich nicht. Das ist mehr, als man von den meisten sagen kann.']);
  if (p.o === 'maus') return 'Die Maus nimmt es zur Kenntnis.';
  if (!da('ragna')) return p.gruss ? 'Der Nebel grüßt nicht zurück.' : waehle(['Du sagst es laut. Es hilft, eine Stimme zu hören, auch wenn es nur deine ist.', 'Niemand antwortet. Du hast es auch nicht erwartet, nur gehofft.', 'Du redest mit dir selbst. Ihr kennt euch noch nicht gut.']);
  if (p.gruss) return f.ragna < 6 ? '„Moin“, sagt sie. „Schön, dass du vorbeikommst.“' : '„Wir haben uns heute schon begrüßt“, sagt Ragna. „Zweimal sogar.“';
  const t = ' ' + (p.thema || '').replace(/\bragna\b|\bfrau\b|^(frag|sag|sprich|rede|erzaehl|bericht)[a-z]*/g, ' ') + ' ';
  if (p.a !== 'fragen' && /ja\b/.test(t) && t.trim().length < 5) return 'Sie nickt.';
  for (const [r, a] of THEMEN) if (r.test(t)) return a(p);
  if (!t.trim() || /^\s*(mit|zu|ueber|nach)?\s*$/.test(t)) return waehle(f.ragna < 6 ? ['„Red nur“, sagt sie. „Das hält wach.“ (Zum Beispiel: FRAGE NACH DEM KNOTEN, dem Boot, der Lampe.)', '„Reden können wir auch im Warmen“, sagt sie.'] : ['Ihr redet eine Weile, über nichts Bestimmtes. Es ist erstaunlich, wie viel darin steckt. (Zum Beispiel: FRAGE NACH DEM WINTER, der Möwe, nach mir.)', '„Frag ruhig“, sagt sie. „Ich habe heute nichts mehr vor.“']);
  return waehle(['„Dazu fällt mir nichts ein“, sagt Ragna. „Und mir fällt sonst zu allem etwas ein.“', 'Sie überlegt und schüttelt den Kopf. „Frag mich etwas, das wehtut“, sagt sie. „Das lenkt ab.“', '„Weiß ich nicht“, sagt sie. „Das kommt selten vor. Schreib es in dein Buch.“']);
}
regel('geben zeigen', 'brief', 'ragna', (p) => {
  if (!hab('brief')) return undefined; if (F().ragna < 6) return `Du ziehst den Umschlag heraus. Sie sieht das „R.“ und dann dich. „Nicht hier“, sagt sie. „Nicht nass.“`;
  const zu = F().brief === 'zu'; F().brief = 'gegeben'; lege('brief', null); F().briefZu = zu;
  const innen = G.s.ort === 'stube' && !F().morgen;
  return `${innen ? 'Du legst ihr den Umschlag in den Schoß.' : 'Du gibst ihr den Umschlag.'} ${zu ? 'Er ist noch zu. Sie sieht die Lasche an, dann dich. „Du hast ihn nicht gelesen“, sagt sie. „Du weißt gar nicht, was drinsteht.“ „Nein“, sagst du. „Aber es ist für dich.“' : 'Er ist offen. Sie sieht es und sagt nichts dazu.'}

  Sie liest langsam${innen ? '. Einmal hält sie das Blatt näher ans Feuer.' : ', das Blatt dicht vor den Augen.'} Als sie fertig ist, liest sie es noch einmal von vorn, und dann sieht sie ${innen ? 'zum Fenster, wo die Lampe steht, und noch weiter' : 'in den Nebel'}, dorthin, wo bei klarer Sicht Hallvik wäre.

  „Vögel“, sagt sie schließlich. „Du hast gesagt: Vögel.“ Sie faltet das Blatt und steckt es ein, dorthin, wo es trocken bleibt.`;
});
regel('zeigen geben', '*', 'ragna', (p) => ({ foto: '„Behalt es“, sagt sie. „Du brauchst es heute mehr als ich.“', wachbuch: '„Das lese ich nicht“, sagt sie. „Das ist deins. Aber falls etwas über mich drinsteht, darfst du es vorlesen.“', zwieback: () => tuEs('fuettern', 'ragna', null, p), schal: 'Du legst ihr den Schal um. „Den habe ich dir geschenkt“, sagt sie. „Er steht mir besser.“', mantel: 'Du willst ihr den Mantel umlegen. „Behalt ihn an“, sagt sie. „Einer von uns muss warm sein.“', kartoffeln: () => F().gebraten ? tuEs('essen', 'kartoffeln', null, p) : '„Roh?“, fragt sie. „So gut kennen wir uns nicht.“', knoten: 'Sie dreht dein Handgelenk ins Licht. „Hält noch“, sagt sie zufrieden.', pfeife: '„Die gehört dir“, sagt sie.', zettel: '„Du hast die AUFGEHOBEN?“, sagt sie. Es ist das erste Mal, dass ihr die Worte ausgehen.', kiesel: 'Sie dreht ihn um und gibt ihn dir zurück. „Schöner Stein“, sagt sie. „Kann der was?“ „Nein“, sagst du. „Gut“, sagt sie.', uebergabe: 'Sie liest den Anfang und schnaubt. „An den, der nach mir kommt“, sagt sie. „Na. Der ist ja jetzt da.“' })[p.o] ?? (typeof p.o === 'string' && hab(p.o) ? '„Was soll ich damit?“, fragt sie, nicht unfreundlich.' : undefined));
{ const l = REGELN.zeigen, g = REGELN.geben; for (const x of [l, g]) { const r = x[x.length - 1], f = r.fn; r.fn = (p) => wert(f(p), p); } }

// ── Der Morgen ──
function MORGEN_ABWARTEN(schlaf) {
  const f = F(), o = G.s.ort; if (f.morgen) return f.bootDa ? 'Es ist Morgen. Der Kutter wartet.' : 'Es ist schon Morgen, und du wirst gebraucht.';
  if (f.ragna === 5) return 'Nicht hier. Erst muss Ragna ins Warme.'; if (f.ragna >= 2 && f.ragna < 5) return o === 'kajuete' ? '„Schlaf nicht“, sagt sie. „Sonst schlafe ich auch, und dann findet uns die Flut.“' : 'Schlafen? Auf dem Riff sitzt jemand und wartet auf dich.';
  if (o !== 'stube' && o !== 'kammer') return drin() ? 'Hier nicht. In der Hütte gibt es einen Ofen und ein Bett.' : 'Hier draußen wartest du nicht bis zum Morgen. Dafür ist es zu kalt.';
  if (f.ragna >= 6) {
    if (f.signal) return MORGEN();
    G.frage = { typ: 'janein', id: 'tassen' }; sag(`Gerufen hast du niemanden. „Von mir aus muss das nicht sein“, sagt Ragna. „Das Bein hält bis Mittag, und hier ist es warm.“ Willst du einfach mit ihr den Morgen abwarten?`); return false;
  }
  if (f.ofen !== 'an') return 'Es ist zu kalt zum Schlafen. Der Ofen ist fast aus.';
  ton('klopf'); G.frage = { typ: 'janein', id: 'allein' };
  sag(`${o === 'kammer' ? 'Du legst dich hin. Das Bett kennt dich besser, als du es kennst.' : 'Du setzt dich an den Ofen und lässt die Augen zufallen.'} Es wäre leicht, jetzt einfach zu schlafen, bis es hell wird.

  Draußen, weit unten, klopft es. Dreimal. Es ist leiser geworden. Willst du trotzdem bis zum Morgen warten?`); return false;
}
function MORGEN() {
  const f = F(); f.morgen = true; f.finale = 0; G.s.ort = 'anleger'; G.s.vorher = null; f.moewe = null;
  sag(`Irgendwann schlaft ihr beide, sie im Stuhl, du auf dem Boden daneben. Als du aufwachst, ist das Fenster grau, und Ragna steht schon, auf einem Bein, die Hand am Türrahmen.

  „Komm“, sagt sie. „Bei dem Nebel finden die den Steg nie.“

  Ihr geht zusammen hinunter, ihr Arm um deine Schulter. An den Kreuzen vorbei, sehr langsam.`); beschreibe(false); return true;
}
takt((s) => {
  const f = F(); if (!f.morgen || f.bootDa || !['anleger', 'see'].includes(s.ort)) return; f.finale = (f.finale || 0) + 1; const see = s.ort === 'see';
  if (f.finale === 1) return sag(see ? 'Du hörst auf zu rudern. Ringsum ist alles gleich weiß. Irgendwo vor euch muss Hallvik liegen, mit einer Hafeneinfahrt, die nicht breiter ist als ein Scheunentor. „Wenn sie uns hören würden“, sagt Ragna, „könnten sie das Horn blasen.“' : 'Irgendwo im Nebel brummt ein Motor. Er kommt näher, wird leiser, kommt von der anderen Seite. „Er sucht“, sagt Ragna. „Er sieht nichts. Er traut sich nicht näher heran wegen der Felsen. Mach ihm ein Geräusch.“');
  if (f.finale >= 3 && !f.gebracht) {
    f.gebracht = true; lege('pfeife', s.ort); bewegt('pfeife'); f.moewe = s.ort;
    return sag(`Etwas Weißes kommt aus dem Weiß. Die Möwe landet ${see ? 'auf dem Bug, dass das ganze Boot nickt' : 'zwei Schritte vor dir auf dem Steg'}. Sie hat etwas im Schnabel. Sie sieht dich an, lange, wie jemand, der eine Akte schließt.

    Dann legt sie es hin. Eine kleine, blanke Bootsmannspfeife. Sie schiebt sie mit dem Schnabel ein Stück in deine Richtung.

    „Ich sage nicht, dass sie es mit Absicht macht“, sagt Ragna sehr leise.`);
  }
  if (f.gebracht && f.finale % 3 === 0) sag(see ? 'Die Pfeife liegt vor dir. Die Möwe sieht erst sie an und dann dich.' : waehle(['Der Motor wird leiser. Die Möwe tippt mit dem Schnabel gegen die Pfeife.', 'Der Motor ist fast nicht mehr zu hören. Die Möwe schiebt die Pfeife noch ein Stück näher an deinen Fuß.']));
});
function BOOT_KOMMT() {
  return `Du setzt die Pfeife an die Lippen. Der Ton ist hoch und dünn und geht durch den Nebel wie eine Nadel durch Stoff. Noch einmal. Noch einmal.

  Der Motor stockt. Dann dreht er, wird lauter, und aus dem Grau schiebt sich ein breiter, blauer Bug. Ein Mann mit Mütze steht im Steuerhaus und schüttelt schon von Weitem den Kopf.

  „Ragna“, ruft er. „Wo ist dein Boot?“ – „Unterwegs“, sagt sie. – „Das ist Enno“, sagt sie zu dir. „Du magst ihn.“

  Enno hilft ihr über die Bordwand, setzt sie auf eine Kiste und legt ihr seine Jacke um. Dann sieht er dich an. Der Motor läuft. Ragna sagt nichts. Sie sieht auf ihre Hände.

  „Und du?“, fragt Enno. „Fährst du mit?“

  (STEIG EIN oder BLEIB. Beides ist richtig.)`;
}
const amBoot = () => G.s.ort === 'anleger' && F().bootDa;
regel('einsteigen ja rudern', null, undefined, () => amBoot() ? ENDE('hinueber') : undefined); regel('bleiben nein warten', null, undefined, (p) => amBoot() ? (p.a === 'warten' ? '„Ich kann auch warten“, sagt Enno. „Aber nicht bis Weihnachten.“' : ENDE('bleiben')) : undefined);
S('anleger', 'kutter', 'Kutter', 'm', 'boot schiff bug motor ennos kahn', () => 'Breit, blau, zuverlässig. Er heißt „Geduld“. Enno hat ihn gebraucht gekauft, der Name war schon dran.', { wenn: () => F().bootDa, tu: { einsteigen: () => ENDE('hinueber'), klettern: () => ENDE('hinueber'), betreten: () => ENDE('hinueber') } });
S('anleger', 'enno', 'Enno', 'm', 'mann fischer kapitaen', 'Ein großer Mann mit einer kleinen Mütze. Er sieht dich an, wie man jemanden ansieht, den man beinahe hätte suchen müssen.', { eigen: true, lebt: true, wenn: () => F().bootDa, tu: { gruessen: '„Moin“, sagt er.' } });
regel('sprechen fragen gruessen sagen danken', 'enno', undefined, () => '„Moin“, sagt Enno. „Erzähl es mir unterwegs. Oder erzähl es mir im Frühjahr. Aber sag mir, was von beiden.“');

ort('see', { name: 'Auf dem Wasser', w: '', x: 4, y: 3, kueste: true, laut: 'wasser', text: 'Das Dingi liegt auf dem Wasser wie ein Blatt. Ringsum graues Licht ohne Rand. Ragna sitzt im Heck, das Bein auf der Ruderbank, die Hände um das Dollbord. Sie sieht nach vorn, du siehst zurück. So ist das beim Rudern.', wege: {}, keinWeg: () => 'Ringsum ist Wasser.' });
S('see', 'dingi2', 'Dingi', 'n', 'boot ruderboot flicken riemen', 'Der Flicken hält. Du siehst ungefähr alle zwanzig Schläge nach.');
function UEBERFAHRT() {
  const f = F(); f.morgen = true; f.finale = 0; G.s.ort = 'see'; G.s.vorher = null; f.moewe = null;
  sag(`Du gehst zurück in die Stube und sagst es ihr. Sie sieht dich an, als hättest du etwas sehr Dummes gesagt, das ihr gefällt.

  „Vier Seemeilen“, sagt sie. „Mit einem Flicken.“ – „Und mit zwei Riemen“, sagst du.

  Ihr wartet am Ofen, bis das Fenster grau wird. Dann geht ihr hinunter, sehr langsam. Du setzt sie ins Heck, legst ab und ruderst. Nach zweihundert Schlägen ist Skarven fort.`); beschreibe(false); return true;
}

// ── Enden ──
const ENDEN = { hinueber: 'Hinüber', bleiben: 'Wintergast', tassen: 'Zwei Tassen', rudern: 'Vier Seemeilen', allein: 'Wer ist Ragna?' };
function ENDE(e) {
  const f = F(), s = G.s, gab = f.brief === 'gegeben'; let t = '';
  if (e === 'hinueber') t = `Du steigst ein. Enno sagt: „Na also“, und legt den Rückwärtsgang ein. Der Steg bleibt zurück und löst sich im Nebel auf. Einen Augenblick lang siehst du die Insel noch: das Dach, den Steinmann, den krummen Baum. ${f.stein ? 'Dein Stein liegt obenauf. Man sieht ihn nicht, aber du weißt es.' : 'Dann ist sie fort, und du weißt noch immer, wo sie ist.'}

  Die Möwe fliegt ein Stück mit. Auf halber Strecke dreht sie um. Sie hat zu tun.

  ${f.knotenAb ? 'An deinem Handgelenk ist ein heller Streifen, wo die Leine war. Du reibst ihn mit dem Daumen, dem mit der Narbe.' : 'Ragna greift nach deinem Handgelenk und prüft den Knoten, wie man eine Tür noch einmal prüft, obwohl man sie abgeschlossen hat. „Soll ich?“, fragt sie. „Später“, sagst du.'}

  Am Abend steht ihr auf dem Kai von Hallvik, sie auf Krücken, du ${wo('mantel') === 'an' ? 'in deinem Mantel' : 'in einer geliehenen Jacke'}. Es hat aufgeklart. Um acht seht ihr beide hinaus. Drüben ist es dunkel, und es dauert eine Weile, bis man aufhört, darauf zu warten.

  ${gab ? '„Morgen früh beim Bäcker“, sagt Ragna. „Wir müssen nicht über das Wetter reden.“' : '„Und?“, fragt Ragna. „Was machen die Vögel so, im Winter?“\n\n „Die sind nicht da“, sagst du.\n\n „Ich weiß“, sagt sie.'}`;
  if (e === 'bleiben') t = `„Ich bleibe“, sagst du.

  Enno öffnet den Mund. Ragna sagt: „Enno“, und er schließt ihn wieder. ${f.winterkiste ? '„Die Kiste liegt im Tang“, sagst du zu ihr. „Es ist alles trocken geblieben.“ „Dann hat sie ja hingefunden“, sagt sie.' : '„In den Tangfelsen müsste eine Kiste liegen“, sagt sie zu dir. „Falls sie noch da ist. Da ist alles drin.“ Du fragst nicht, seit wann sie das weiß.'}

  ${f.knotenSelbst ? 'Du hast die Leine noch in der Tasche. Du behältst sie.' : f.knotenAb ? 'Sie hält die aufgewickelte Leine hoch, damit du siehst, dass sie sie noch hat.' : 'Sie zeigt auf dein Handgelenk. „Den lässt du dran“, sagt sie. Du lässt ihn dran.'} Dann wird der Kutter grau und dann ein Geräusch und dann nichts.

  Du räumst auf. Du füllst die Lampe. Am ersten Abend antwortet drüben jemand, der es nicht kann, dreimal zu und einmal auf, das wird Enno sein. Am zweiten Abend regnet es.

  Am dritten Abend ist die Luft klar bis zum Rand. Um acht stellst du die Lampe ins Fenster, genau auf den hellen Kreis, und wartest. ${gab ? 'Sie weiß jetzt, warum.' : 'Den Grund hast du ihr nicht gesagt. Vielleicht muss man ihn auch nicht sagen, vielleicht sieht man ihn von drüben.'}

  Dann geht ein Licht an. Zweimal zu, zweimal auf.

  Du stehst am Fenster und winkst. Man kann das nicht sehen. Sie weiß es trotzdem.`;
  if (e === 'tassen') t = `Ihr ruft niemanden. Es wird Morgen, so langsam, dass keiner von euch sagen könnte, wann. Der Nebel hebt sich vom Wasser wie ein Tuch von einem Tisch.

  ${f.teeZuZweit ? 'Du setzt noch einmal den Kessel auf.' : 'Du setzt den Kessel auf und spülst die beiden Tassen aus.'} Es gibt nur ein Problem, und das ist der Zucker, oder vielmehr der ${wo('loeffel') === 'nest' ? 'Löffel' : 'zweite Löffel'}. Da klopft es ans Fenster. Draußen auf der Bank sitzt die Möwe. Als du öffnest, legt sie einen Teelöffel auf das Holz, dreht ihn mit dem Schnabel gerade und geht.

  „Nun sag bloß“, sagt Ragna.

  ${gab ? 'Der Brief liegt zwischen euch, aufgeklappt, und niemand muss mehr etwas über Vögel sagen.' : 'Ihr redet. Über das Boot, über den Winter, einmal sogar über Vögel. Irgendwann sagst du es ihr einfach. Es ist ein kurzer Satz. Er kommt ohne Vögel aus.'} ${f.kartoffelGegessen ? 'Zum Frühstück gibt es Kartoffeln.' : ''}

  Gegen Mittag hört ihr einen Motor. Du willst aufstehen. Ragna legt dir die Hand auf den Arm.

  „Trink aus“, sagt sie. „Der wartet.“

  Als ihr zum Steg hinuntergeht, bleibt die Tür offen. Auf dem Tisch stehen zwei Tassen. Beide sind leer.`;
  if (e === 'rudern') { ton('pfiff'); t = `Du nimmst die Pfeife und bläst, so fest du kannst. Der Ton geht hinaus in das Weiß und kommt nicht zurück. Du bläst noch einmal. Noch einmal.

  Dann, von rechts, tief und lang, ein Horn.

  „Da“, sagt Ragna. „Das ist Enno. Der hört sogar das Gras wachsen, wenn er schlafen soll.“ Sie zeigt mit dem Arm, und du ziehst das Boot herum. Das Horn, zwanzig Schläge, die Pfeife. Das Horn. Die Möwe sitzt auf dem Bug und sieht nach vorn wie eine Galionsfigur, die es zu etwas gebracht hat.

  Hinter dir müssen jetzt die Molen sein. Du siehst sie nicht, du siehst nur, woher ihr kommt: eine Spur im grauen Wasser, zwei Reihen kleiner Wirbel, die langsam zur Ruhe kommen. ${gab ? 'Ragna hat eine Hand in der Tasche, in der der Brief ist.' : 'Vieles davon weißt du immer noch nicht. Aber es ist da, und es hängt zusammen.'}

  „Ich kann nicht sehen, wohin“, sagst du.

  „Musst du nicht“, sagt sie. „Ich sehe, wohin. Du siehst, woher. Das reicht für ein Boot.“`; }
  if (e === 'allein') t = `Du schläfst. Einmal, gegen Morgen, wachst du auf und weißt nicht, warum. Dann merkst du es: Es ist still. Es klopft nicht mehr.

  Als es hell wird, liegt auf der Schwelle eine kleine, blanke Pfeife. Die Möwe sitzt daneben und sieht dich nicht an.

  ${f.signal ? 'Der Kutter kommt mit dem ersten Licht, wie sie es versprochen haben.' : 'Gegen Mittag kommt ein Kutter. Gerufen hat ihn niemand, er hat gesucht.'} Ein großer Mann springt auf den Steg, packt dich an den Schultern und lacht vor Erleichterung. Er nennt dich bei einem Namen. Dann sieht er an dir vorbei.

  „Und Ragna?“, fragt er.

  ${f.brief === 'offen' ? '„Ragna“, sagst du. Der Name stand auf einem Brief. „Wer ist Ragna?“' : '„Wer ist Ragna?“, sagst du.'}

  Er hört auf zu lachen. Er sieht auf dein Handgelenk, auf den Knoten, und du siehst, dass er ihn kennt. Dann rennt er zurück an Bord.

  Sie finden das Boot zwei Seemeilen östlich, halb unter Wasser. Sie finden Ragna in der einen Ecke der Kajüte, die noch Luft hatte. Sie lebt. Es ist knapp gewesen, und ihr Bein wird nie mehr ganz gerade, aber sie lebt.

  Drei Wochen später sitzt du an ihrem Bett in Hallvik. Das meiste ist dir wieder eingefallen, ihr Name zuerst. Sie sieht dich lange an.

  „Sag mal“, fragt sie. „Hat man das Klopfen gehört?“

  Du könntest vieles sagen.

  „Ja“, sagst du.`;
  sag(t); s.ende = e; G.aus.push({ a: 'e', t: ENDEN[e] });
  sag(e === 'allein' ? 'Mit RÜCKGÄNGIG kommst du zurück in die Nacht. Es ist noch nicht zu spät.' : 'ENDE. RÜCKGÄNGIG bringt dich einen Zug zurück, NEUSTART an den Anfang. Die Nacht kann auch anders ausgehen.');
  return true;
}

// ── Gedanken: was du weißt, ohne Verrat ──
function GEDANKEN() {
  const f = F(), l = [];
  if (f.bootDa) l.push('Enno wartet. Mitfahren oder bleiben, beides geht.');
  else if (f.morgen) l.push(G.s.ort === 'see' ? 'Drüben muss euch jemand hören. Ihr braucht ein Geräusch, das durch den Nebel geht.' : 'Draußen sucht euch jemand. Ihr braucht ein Geräusch, das durch den Nebel geht.');
  else if (f.ragna >= 6) l.push(f.erkannt ? 'Du weißt wieder, wer du bist, jedenfalls ungefähr. Ragna sitzt am Ofen.' : '', f.signal ? 'Beim ersten Licht kommen sie. Du kannst den Morgen abwarten.' : 'Du kannst Hallvik rufen, mit der Glocke oder dem alten Feuer. Du kannst es auch lassen und mit Ragna den Morgen abwarten.' + (f.dingi === 'wasser' ? ' Und unten am Steg liegt ein Boot, das schwimmt.' : ''), hab('brief') ? 'In deiner Tasche steckt noch ein Umschlag.' : '');
  else if (f.ragna >= 5) l.push('Ragna muss ins Warme. In die Hütte, an den Ofen.');
  else if (f.ragna >= 4) l.push('Der Verband sitzt. Jetzt müsst ihr vom Wrack herunter, bevor die Flut kommt.');
  else if (f.ragna >= 3) l.push('Ragnas Bein ist frei. Es braucht einen Verband.');
  else if (f.ragna >= 2) l.push('Ragna sitzt im Wrack fest. Der Balken muss von ihrem Bein, mit einem Hebel, einer Axt oder einem Seil über den Block an Deck.');
  else {
    l.push('Deinen Namen weißt du nicht. Du bist auf einer Insel, es ist Nacht, und jemand hat dir eine Leine ums Handgelenk gebunden.');
    if (f.nass) l.push('Du bist nass und frierst. Das ist im Moment das Wichtigste.'); 
    if (f.klopfN) l.push(f.ragna ? 'Im Südwesten, beim Riff, klopft jemand. Es ist wirklich jemand.' : 'Irgendwo im Südwesten klopft es.');
    if (f.tide === 'hoch') l.push('Das Wasser fällt.'); else l.push('Es ist Niedrigwasser.');
    if (G.s.gesehen.huettenplatz && !G.s.gesehen.stube) l.push('Die Hütte ist verschlossen. Irgendwie muss man hineinkommen.');
    if (G.s.gesehen.vorhoehle && !G.s.gesehen.enge) l.push('Für die Höhle brauchst du Licht.');
    if (G.s.gesehen.riff && !f.riffseil) l.push('Auf dem Riff sitzt ein Boot. Hinüber kommst du mit einer Leine oder mit einem eigenen Boot.');
    if (G.s.gesehen.stube && f.ofen !== 'an') l.push('Der Ofen in der Hütte hat noch Glut.');
    if (ahnungen() >= 4 && !f.erkannt) l.push('Und dann ist da noch etwas. Zu vieles hier passt dir zu gut. Du denkst den Gedanken nicht zu Ende.');
    else if (f.erkannt) l.push('Das Haus, das Buch, der Mantel: Es ist alles deins. Nur der Name fehlt noch.');
    else if (G.s.lese && G.s.lese.wachbuch) l.push('Jemand hat hier gelebt und Buch geführt. Wo ist dieser Mensch jetzt?');
  }
  l.filter(Boolean).forEach(sag);
}
wortschatz();

ORTE.kajuete.riech = 'Salz, Diesel, nasses Holz.';

// ── Antworten auf Ja/Nein-Fragen. „noch“ wiederholt die Frage nach einem Rückgängig. ──
Object.assign(JANEIN, {
  wer: { ja: () => WER(true), nein: () => WER(false), noch: '„Weißt du, wer ich bin?“, fragt sie.' },
  ueberfahrt: { ja: () => UEBERFAHRT(), nein: () => 'Du lässt das Boot, wo es ist.', noch: 'Willst du die Nacht abwarten, Ragna holen und mit ihr hinüberrudern?' },
  tassen: { ja: () => ENDE('tassen'), nein: () => 'Du bleibst noch wach. Die Nacht ist lang genug.', noch: 'Willst du einfach mit ihr den Morgen abwarten?' },
  allein: { ja: () => ENDE('allein'), nein: () => 'Du stehst wieder auf. Das Klopfen hat aufgehört, als wollte es dir Zeit lassen.', noch: 'Draußen klopft es. Willst du trotzdem bis zum Morgen warten?' },
});

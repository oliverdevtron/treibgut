// ── Feste Wendungen, Antworten ohne besondere Regel, Spielbefehle ──
const SPERRIG = new Set('bohle sturmlaterne tuch teer netz mantel kanister riemen stange axt seil wachbuch latte ast kleider talg fackel stiefel'.split(' '));   // steckt man nicht ein

const FESTE = [
  [/^(i|inv|inventar|inventory|inventur|taschen?|besitz|was (habe|hab|trage|besitze) ich( alles)?( bei mir| dabei| an)?|(schau|sieh|guck|greif)e? in (die|meine|deine) (hosen)?taschen?|(durch)?such(e)? (die|meine|deine) (hosen)?taschen?|leere? (die|meine|deine) (hosen)?taschen?|untersuche? (die|meine|deine)? ?(hosen)?taschen?)$/, { a: 'inventar' }],
  [/^(wo bin ich|wo bin ich hier|wo sind wir|was sehe ich|was ist hier|was gibt es hier|umsehen|umschauen|l|look|schau|schaue|umgebung|umgucken|ort)$/, { a: 'umsehen' }],
  [/^(wer bin ich|wie heisse ich|was mache ich hier|was ist passiert|warum bin ich hier|was weiss ich|gedanken?|nachdenken|denke? nach|erinner(e|n)?( dich| mich)?|ueberlegen?|was ist mein ziel|ziel|was (soll|kann|muss|koennte) ich( jetzt| hier| noch)? (tun|machen)|was (jetzt|nun)|und (jetzt|nun))$/, { a: 'denken' }],
  [/^(ausgaenge|wege|wohin( kann ich( gehen)?)?|wo kann ich hin(gehen)?|wo geht es (hin|weiter|raus)|exits|richtungen|welche (wege|ausgaenge)( gibt es)?)$/, { a: 'ausgaenge' }],
  [/^(wie spaet ist es|uhrzeit|wie viel uhr ist es|zeit|wieviel uhr ist es)$/, { a: 'zeit' }],
  [/^(hilfe|help|befehle|kommandos|anleitung|spielhilfe|was kann ich (sagen|eingeben|schreiben)|\?)$/, { meta: 'hilfe' }],
  [/^(hinweise?|tipps?|tip|hint|ich komme nicht weiter|(noch |weiterer |naechster |mehr |gib mir )*(einen |ein )?(weiteren |naechsten )?(hinweis|tipp)|hilf mir( weiter)?)$/, { meta: 'hinweis' }],
  [/^(aufgaben?)( (an|ein|einschalten|anschalten))?$/, { meta: 'aufgabenAn' }], [/^(aufgaben? (aus|ausschalten|abschalten)|keine aufgaben?( mehr)?|ohne aufgaben?)$/, { meta: 'aufgabenAus' }],
  [/^(speicher[en]?|speichere|sichern|save)( (das )?spiel| (spiel)?stand)?$/, { meta: 'speichern' }], [/^(laden?|lade|load|spiel laden|spielstand laden|lade spiel(stand)?)$/, { meta: 'laden' }],
  [/^(rueckgaengig|undo|zug zurueck|(mach|mache) (das|es) rueckgaengig|einen zug zurueck|letzten zug zurueck|zuruecknehmen|nimm (das|es|den zug) zurueck)$/, { meta: 'rueck' }],
  [/^(neustart|neu ?starten|restart|neues spiel|von vorn(e)?|nochmal von vorne?|neu)$/, { meta: 'neustart' }], [/^(ende|quit|beenden|aufhoeren|spiel beenden|exit|q)$/, { meta: 'ende' }],
  [/^(karte|landkarte|map|plan|zeig(e)? (mir )?(die )?karte)$/, { meta: 'karte' }], [/^(protokoll|mitschrift|verlauf|transcript|transkript|nachlesen)$/, { meta: 'protokoll' }],
  [/^(ton|klang|sound|geraeusche)( (an|aus))?$/, { meta: 'ton' }], [/^(einstellungen|optionen|schrift(groesse|art)?|groesser|kleiner|menue)$/, { meta: 'einstellungen' }],
  [/^(info|ueber|ueber das spiel|impressum|credits|version|danksagung)$/, { meta: 'info' }],
  [/^(nochmal|noch einmal|g|wiederhole?n?|again|wiederhole das)$/, { wiederhole: true }],
  [/^(zurueck|geh(e)? zurueck|zurueckgehen|kehre? (zurueck|um)|umkehren)$/, { a: 'zurueckgehen' }],
  [/^(mach|mache|entzuende?|entfache?|zuende?|schuere?|leg|lege) (ein |das |nochmal ein |hier ein |mir ein )?(lager|strand|kamin)?feuer( an)?$|^(ein |das )?(lager|strand|kamin)?feuer (machen|anmachen|entfachen|anzuenden|entzuenden)$|^heize?( ein| den ofen)?$|^einheizen$|^feuer an$/, { a: 'feuermachen' }],
  [/^(mach|mache|koche?|bruehe?|setz|setze|bereite?|giess|giesse) (dir |uns |mir |ihr |ragna |einen |eine |den |etwas |noch |tasse |kanne |wieder |frischen |heissen )*tee( auf| zu)?$|^(einen )?tee (kochen|machen|aufsetzen|aufgiessen|zubereiten)$|^(mach|koch|bruehe?|setz)e? (einen |noch )*tee( auf)? (fuer|mit) .*$|^koche? wasser$|^wasser kochen$/, { a: 'teekochen' }],
  [/^(mach|mache|mach mal) licht( an)?$|^licht (an|machen|anmachen)$/, { a: 'lichtmachen' }],
  [/^(ja|jawohl|j|yes|klar|natuerlich)$/, { a: 'ja' }], [/^(nein|nee|ne|no)$/, { a: 'nein' }],
  [/^(hallo|hi|hey|moin|guten (abend|morgen|tag)|gute nacht|servus|ahoi|gruess gott)( .*)?$/, { a: 'gruessen' }], [/^(danke|vielen dank|danke schoen|dankeschoen)( .*)?$/, { a: 'danken' }], [/^(entschuldigung|verzeihung|sorry|tut mir leid|es tut mir leid)( .*)?$/, { a: 'entschuldigen' }],
  [/^warte?( ab)? (bis )?(auf )?(zur |die |auf die )?(ebbe|niedrigwasser|das wasser (weg|gefallen|gesunken|niedrig) ist|das wasser (faellt|sinkt)|flut)$/, { a: 'wartenEbbe' }],
  [/^warte?( ab)? (bis |auf |den )*(zum |der |es |den )*(morgen|tag|morgengrauen|sonnenaufgang|hell|dawn|sonne|licht|tagesanbruch|daemmerung|erste licht)( wird| ist| anbricht| kommt)?$/, { a: 'wartenMorgen' }],
  [/^(waerm|waerme)e?( dich| mich)?( auf)?( (am|an dem|beim) (ofen|feuer))?$|^aufwaermen$/, { a: 'waermen' }],
  [/^(leg|lege)( dich| mich)?( hin| schlafen| ins bett| auf das bett| aufs bett| in das bett)$|^(geh|gehe) (schlafen|ins bett|zu bett)$|^hinlegen$|^schlafen( gehen)?$/, { a: 'schlafen' }],
  [/^(steh|stehe) auf$|^aufstehen$/, { a: 'aufstehen' }],
  [/^(bleib|bleibe|bleiben|ich bleibe|hier ?bleiben|dableiben)( hier| da| auf der insel| auf skarven| lieber hier)*$/, { a: 'bleiben' }],
  [/^(geh|gehe|steig|steige|komm) (mit )?(an bord|aufs boot|auf das boot|ins boot|in das boot)( ein)?$|^einsteigen$|^mitfahren$|^mitgehen$|^mitkommen$|^(steig|steige) ein$|^(fahr|fahre|geh|gehe|komm|komme) mit$/, { a: 'einsteigen' }],
  [/^(streiche?l|kraul)e? (die )?zoellnerin$/, { a: 'streicheln', nurDingFest: 'moewe' }],
  [/^verdammt.*|^scheisse.*|^mist.*|^verflucht.*|^so ein mist.*$/, { a: 'fluchen' }],
  [/^(lies |lese )?(die )?(naechste|folgende) seite$|^(weiter ?lesen|umblaettern)$|^blaetter[en]?( weiter| um)?$/, { a: 'weiterlesen' }], [/^blaetter[en]?( weiter| um)? im (wach)?buch( weiter| um)?$/, { a: 'weiterlesen', buch: true }], [/^funke?n?( um hilfe| nach hilfe)?$/, { a: 'funken' }],
  [/^klopf(e|en|t)?$/, { a: 'klopfen' }], [/^schreib(e|en)?$/, { a: 'schreiben' }],
  [/^(untersuche?|folge?|such(e)?( nach)?|geh(e)?( zu)?|finde) (dem|das|den|die) (klopfen|geraeusch|klopfgeraeusch|klopfzeichen|laut|pochen)( nach)?$|^was (klopft|ist das fuer ein (klopfen|geraeusch))( da)?$|^wer klopft( da)?$/, { a: 'horchen' }],
  [/^(untersuche?|betrachte?|schau|schaue|sieh|pruefe?|x) (mich|dich)( selbst| selber)?( an)?$/, { a: 'selbst' }],
  [/^(leg|lege|mach|mache|wickle|wickel) (ihr |ragna |mir |dir )?(einen |den )?verband( an| um)?$/, { a: 'verbinden' }],
  [/^(bau|baue|bastel|bastle|bastele|mach|mache|stell|stelle|fertige?) (dir |mir )?(eine |die |ne )?(neue )?fackel( her| an)?( aus .*)?$/, { a: 'fackelbauen' }],
  [/^(bau|baue|mach|mache) (dir |mir )?(eine |die )?(bruecke|steg)$/, { a: 'brueckebauen' }],
  [/^pfeifen?$/, { a: 'pfeifen' }],
  [/^(xyzzy|plugh)$/, { a: 'wort' }],
  [/^(luft holen|hol(e)? luft|atme?( durch| tief( durch| ein)?)?|durchatmen)$/, { a: 'atmen' }],
];
function feste(s) {
  for (const [r, e] of FESTE) if (r.test(s)) return { o: [], g: { gruppen: [], teile: [] }, roh: s, ...e };
  // Zählen beim Läuten und Klopfen: „läute dreimal“
  const n = s.match(/\b(einmal|zweimal|dreimal|viermal|fuenfmal|sechsmal|(\d+) ?(mal|x)|(ein|zwei|drei|vier|fuenf|sechs) mal)\b/); if (n) LETZTE_ZAHL.n = { ein: 1, zwei: 2, drei: 3, vier: 4, fuenf: 5, sechs: 6 }[(n[4] || n[1]).replace(/mal$/, '')] || +n[2] || 1; else LETZTE_ZAHL.n = null;
  return null;
}
const LETZTE_ZAHL = { n: null };

const nichtLebt = (t) => (p) => t(p);
Object.assign(STANDARD, {
  umsehen() { beschreibe(false); return false; },
  selbst: () => `Zwei Arme, zwei Beine, ${F().nass ? 'alles nass' : 'alles trocken'}. ${wo('knoten') === 'an' && !F().knotenAb ? 'Eine Leine um das Handgelenk, eine' : 'Eine'} Wunde an der Schläfe, Schwielen an den Händen. ${F().erkannt ? 'Und irgendwo darin du. Guten Abend.' : 'Mehr weißt du im Augenblick auch nicht über dich.'}`,
  fackelbauen(p) {
    if (da('fackel')) return tuEs('anzuenden', 'fackel', null, p); const h = ['ast', 'latte'].find(hab);
    return h && hab('tuch') ? tuEs('binden', 'tuch', h, p) : `Eine Fackel wäre gut. ${h ? '' : 'Du brauchst einen Stock dafür. '}${hab('tuch') ? '' : 'Du brauchst Stoff zum Umwickeln. '}Und etwas Fettiges, das länger brennt als Stoff.`;
  },
  funken: (p) => da('funk') ? tuEs('benutzen', 'funk', null, p) : 'Dazu brauchtest du ein Funkgerät, das funktioniert.',
  brueckebauen: (p) => G.s.ort === 'wassersaal' && beiMir('bohle') ? tuEs('legen', 'bohle', 'see1', p) : 'Dazu fehlt dir etwas Langes, das dich trägt.',
  ausgaenge() { sag(wegText()); return false; },
  inventar() {
    const i = inventar(), a = getragen();
    sag(i.length ? `Du hast bei dir: ${reihe(i.map((id) => einen(id) + (DINGE[id].zusatz ? wert(DINGE[id].zusatz) || '' : '')))}.` : 'Deine Hände und Taschen sind leer.');
    if (a.length) sag(`Du trägst ${reihe(a.map(einen))}.`);
    return false;
  },
  untersuchen(p) {
    const d = DINGE[p.o]; if (!hell() && !d.blind && !hab(p.o)) return 'Dafür ist es zu dunkel.';
    sag(wert(d.text) || `${gross(der(p.o))}: nichts, was dir weiterhilft.`);
    if (d.behaelter && wert(d.offen)) { const l = Object.keys(G.s.o).filter((x) => wo(x) === p.o); if (l.length) sag(`Darin ${l.length > 1 || DINGE[l[0]].g === 'p' ? 'sind' : 'ist'} ${reihe(l.map(ein))}.`); }
    return true;
  },
  durchsuchen(p) { const d = DINGE[p.o]; if (d.tu.untersuchen !== undefined || d.such) return d.such ? (wert(d.such)) : tuEs('untersuchen', p.o, null, p); if (d.behaelter && wert(d.offen)) return STANDARD.untersuchen(p); sag(wert(d.text)); return sag(waehle(['Sonst findest du nichts.', 'Mehr ist da nicht.', 'Weiter ist dort nichts versteckt.'])); },
  nehmen(p) {
    const d = DINGE[p.o]; if (hab(p.o)) { sag(`${gross(den(p.o))} hast du schon.`); return false; }
    if (d.lebt) return `${gross(ihn(p.o))} nimmt man nicht einfach mit.`;
    if (!d.nimm) return wert(d.nimmNicht) || waehle([`${gross(der(p.o))} ${d.g === 'p' ? 'bleiben' : 'bleibt'} besser, wo ${er(p.o)} ${ist(p.o)}.`, 'Das kannst du nicht mitnehmen.', `Was willst du mit ${dem(p.o)}? Du lässt es bleiben.`]);
    const neu1 = !G.s.bewegt[p.o]; lege(p.o, 'inv'); return neu1 && wert(d.genommen) || waehle([`Du nimmst ${den(p.o)}.`, SPERRIG.has(p.o) ? `Du hebst ${den(p.o)} auf.` : `Du steckst ${den(p.o)} ein.`, `Du nimmst ${den(p.o)} an dich.`]);
  },
  heben: (p) => DINGE[p.o].nimm ? tuEs('nehmen', p.o, null, p) : 'Du hebst an, so fest du kannst. Es rührt sich nichts.',
  hebeln: (p) => p.q ? `Mit ${dem(p.q)} richtest du da nichts aus.` : 'Womit? Mit den Fingern geht es nicht.',
  ablegen(p) { if (!p.o) return 'Was möchtest du ablegen?'; if (wo(p.o) === 'an') return tuEs('ausziehen', p.o, null, p); if (!hab(p.o)) { sag(`${gross(den(p.o))} hast du nicht bei dir.`); return false; } lege(p.o, ABLAGE()); return waehle([`Du legst ${den(p.o)} hin.`, `Du legst ${den(p.o)} ab.`]); },
  legen(p) {
    const q = DINGE[p.q]; if (!hab(p.o)) { if (DINGE[p.o].nimm && da(p.o)) lege(p.o, 'inv'); else { sag(`${gross(den(p.o))} kannst du nicht herumtragen.`); return false; } }
    if (q.behaelter) { if (!wert(q.offen)) return `${gross(der(p.q))} ist zu.`; lege(p.o, p.q); return `Du legst ${den(p.o)} hinein.`; }
    if (q.lebt) return tuEs('geben', p.o, p.q, p);
    if (q.ablage) { lege(p.o, ABLAGE()); return `Du legst ${den(p.o)} auf ${den(p.q)}.`; }
    return waehle([`${gross(der(p.o))} und ${der(p.q)}, das passt nicht zusammen.`, 'Das hält dort nicht und nützt auch nichts.', 'Dort hat das keinen Zweck.']);
  },
  geben: (p) => !p.q ? (da('ragna') ? tuEs('geben', p.o, 'ragna', p) : da('moewe') ? tuEs('geben', p.o, 'moewe', p) : (sag('Hier ist niemand, dem du etwas geben könntest.'), false)) : DINGE[p.q].lebt ? 'Daran besteht kein Interesse.' : `${gross(der(p.q))} ${DINGE[p.q].g === 'p' ? 'nehmen' : 'nimmt'} nichts entgegen.`,
  zeigen: (p) => !p.q && da('ragna') ? tuEs('zeigen', p.o, 'ragna', p) : p.q ? 'Keine Reaktion.' : 'Es ist niemand da, der hinsieht.',
  werfen(p) { if (!hab(p.o)) { if (!DINGE[p.o].nimm) { sag('Das lässt sich nicht werfen.'); return false; } lege(p.o, 'inv'); } if (p.q === 'meer' || (!p.q && ORTE[G.s.ort].kueste)) { return `Du holst aus und lässt es dann. Was man hier ins Meer wirft, bringt es zurück, nur nicht heute.`; } lege(p.o, ABLAGE()); return `Du wirfst ${den(p.o)}. ${gross(er(p.o))} ${DINGE[p.o].g === 'p' ? 'landen' : 'landet'} nicht weit von dir.`; },
  oeffnen: (p) => `${gross(den(p.o))} kann man nicht öffnen.`, schliessen: () => 'Da gibt es nichts zu schließen.',
  anziehen(p) { const d = DINGE[p.o]; if (!d.kleidung) return `${gross(den(p.o))} kann man nicht anziehen.`; if (wo(p.o) === 'an') { sag(`${gross(den(p.o))} trägst du schon.`); return false; } lege(p.o, 'an'); return wert(d.angezogen) || `Du ziehst ${den(p.o)} an.`; },
  ausziehen(p) { const d = DINGE[p.o]; if (wo(p.o) !== 'an') { sag(`${gross(den(p.o))} trägst du gar nicht.`); return false; } if (d.kleidung && !drin()) return 'Hier draußen? Es ist auch so schon kalt genug.'; lege(p.o, 'inv'); return `Du ziehst ${den(p.o)} aus.`; },
  anzuenden(p) { if (!p.o) return tuEs('feuermachen', null, null, p); return DINGE[p.o].g && hab(p.o) ? `${gross(den(p.o))} zu verbrennen wäre schade. Du wirst noch einiges brauchen in dieser Nacht.` : 'Das brennt nicht.'; },
  loeschen: () => 'Da brennt nichts.',
  schneiden: (p) => p.q || SCHNEIDE() ? `${gross(den(p.o))} zu zerschneiden bringt dich nicht weiter.` : 'Du hast nichts, was schneidet.',
  reissen: () => 'Das hält. Oder es ist zu schade dafür.',
  schlagen: (p) => DINGE[p.o] && DINGE[p.o].lebt ? 'Nein. So jemand bist du nicht. Das weißt du sicherer als deinen Namen.' : waehle(['Es tut nur in den Fingern weh.', 'Gewalt hilft hier nicht weiter.', 'Du holst aus und lässt es dann.']),
  binden: (p) => !p.o ? (sag('Was möchtest du festbinden?'), false) : !hab('seil') ? 'Dafür brauchst du etwas zum Binden.' : p.q ? 'Das würde halten, aber es hilft niemandem.' : 'Woran?',
  loesen: (p) => !p.o && da('knoten') ? tuEs('loesen', 'knoten', null, p) : 'Da ist nichts, was sich lösen ließe.', ziehen: () => waehle(['Du ziehst. Nichts gibt nach.', 'Es sitzt fest.']), druecken: () => waehle(['Es rührt sich nicht.', 'Du stemmst dich dagegen. Nichts.']), drehen: () => 'Das dreht sich nicht.',
  klettern: (p) => { const o = ORTE[G.s.ort]; if (!p.o && (o.hoch || o.wege.hoch)) return geh('hoch'); return p.o ? 'Da kommst du nicht hinauf, und du wüsstest auch nicht, wozu.' : (sag('Hier gibt es nichts zu erklettern.'), false); },
  einsteigen: () => 'Hier ist nichts, in das du einsteigen könntest.', aussteigen: () => geh('raus'),
  betreten(p) { const d = DINGE[p.o]; if (d.fuehrt) { const r = wert(d.fuehrt); if (r) return geh(r); } const z = ortVon(d.W.slice(0, 1)); if (z && z !== G.s.ort) return geheZu(z); sag(waehle([`Bei ${dem(p.o)} bist du schon, näher geht es nicht.`, 'Dafür brauchst du nur hinzusehen. Weiter weg führen die Wege.'])); return false; },
  verlassen: () => geh('raus'),
  zurueckgehen() { const v = G.s.vorher; const r = v && wege().find((x) => x[1] === v); return r ? geh(r[0]) : (sag('Der Weg zurück ist von hier aus nicht mehr derselbe. ' + wegText()), false); },
  lesen: (p) => DINGE[p.o].lies ? leseBuch(p.o, 0) : 'Da steht nichts geschrieben.',
  weiterlesen: (p) => G.s.lies && !(p.buch && G.s.lies[0] !== 'wachbuch') && da(G.s.lies[0]) ? leseBuch(G.s.lies[0], G.s.lies[1] + 1) : da('wachbuch') ? tuEs('lesen', 'wachbuch', null, {}) : (sag('Du liest gerade nichts.'), false),
  schreiben: () => 'Du hast nichts, worauf du schreiben könntest. Oder nichts, womit.',
  essen: (p) => p.o ? `${gross(den(p.o))} essen? So schlimm steht es noch nicht.` : 'Du hast keinen richtigen Hunger. Nur ein Loch, wo er sein müsste.', trinken: (p) => p.o ? 'Das trinkt man nicht.' : 'Durst hast du kaum. Auf den Lippen liegt Salz.',
  fuellen: () => 'Das lässt sich nicht füllen.', giessen: () => 'Da ist nichts zum Ausgießen.', putzen: () => waehle(['Danach ist es ein wenig sauberer. Die Nacht bleibt, wie sie ist.', 'Du wischst darüber. Besser wird es kaum.']),
  trocknen: (p) => p.o ? 'Das ist trocken genug, oder es wird es heute nicht mehr.' : tuEs('waermen', null, null, p), waermen: (p) => p.o ? 'Das muss nicht warm werden.' : WAERMEN(), fuehlen: (p) => p.o ? (wert(DINGE[p.o].fuehl) || waehle(['Kalt und ein wenig feucht. Wie alles hier.', 'Du fährst mit den Fingern darüber. Es fühlt sich an, wie es aussieht.'])) : 'Kälte, vor allem.',
  streicheln: (p) => DINGE[p.o].lebt ? 'Lieber nicht.' : 'Das hat keine Streicheleinheiten nötig.', umarmen: () => 'Das ist keine Umarmung wert.', riechen: (p) => p.o ? (wert(DINGE[p.o].riech) || 'Es riecht nach Salz und Nässe.') : (wert(ORTE[G.s.ort].riech) || (ORTE[G.s.ort].laut === 'hoehle' ? 'Nasser Stein, Salz, kalte Luft.' : drin() ? 'Holz, Staub, ein wenig Rauch.' : 'Salz, Tang, nasser Stein.')),
  horchen: (p) => HORCHEN(p), klopfen: (p) => KLOPFEN(p), rufen: (p) => RUFEN(p), pfeifen: (p) => PFEIFEN(p), laeuten: () => 'Hier ist nichts, was man läuten könnte.',
  antworten: (p) => KLOPFEN(p), ja: () => (sag('Es hat niemand etwas gefragt. Aber gut, dass du dir sicher bist.'), false), nein: () => (sag('Gut. Dann nicht.'), false),
  warten() { for (let i = 0; i < 4 && !G.s.ende; i++) { const n = G.aus.length; zugEnde(); if (G.aus.length > n) return false; } return waehle(ORTE[G.s.ort].laut === 'hoehle' ? ['Du wartest. Irgendwo tropft es.', 'Eine Weile vergeht. Hier unten merkt man es nicht.'] : G.s.ort === 'kajuete' ? ['Du wartest. Das Wasser klopft an die Bordwand.', 'Eine Weile vergeht. Das Boot knarrt auf dem Fels.'] : drin() ? ['Du wartest. Das Haus knackt, als hätte es sich hingesetzt.', 'Eine Weile vergeht. Draußen atmet das Meer.', 'Du sitzt still und lässt die Zeit vorbei.'] : ['Du wartest. Der Nebel wartet auch.', 'Die Zeit vergeht, ohne dass man sieht, wohin.', 'Du stehst still. Wellen, eine Pause, Wellen.']); },
  wartenEbbe: () => WARTEN_EBBE(), wartenMorgen: () => MORGEN_ABWARTEN(), schlafen: () => MORGEN_ABWARTEN(true), bleiben: () => 'Du bleibst, wo du bist. Fürs Erste.',
  setzen: (p) => { if (G.s.setzt) return 'Du sitzt schon.'; G.s.setzt = true; return p.o && DINGE[p.o].sitz ? wert(DINGE[p.o].sitz) : drin() ? 'Du setzt dich. Erst jetzt merkst du, wie müde die Beine sind.' : 'Du setzt dich auf einen Stein. Er ist kalt und hat Zeit.'; },
  aufstehen: () => { if (!G.s.setzt) return 'Du stehst schon. Das ist mehr, als vor ein paar Stunden sicher war.'; G.s.setzt = false; return 'Du stehst auf.'; },
  sprechen: (p) => REDEN(p), fragen: (p) => REDEN(p), erzaehlen: (p) => REDEN(p), sagen: (p) => REDEN(p), danken: (p) => REDEN(p), gruessen: (p) => REDEN({ ...p, gruss: true }), entschuldigen: (p) => REDEN(p), winken: (p) => WINKEN(p),
  fuettern: () => 'Das frisst nichts.', verjagen: () => 'Hier ist nichts, was man verjagen könnte.', verbinden: (p) => p.q ? 'Das passt nicht zusammen.' : p.o ? 'Da ist nichts zu verbinden.' : tuEs('verbinden', da('ragna') ? 'bein' : 'wunde', null, p), flicken: (p) => p.o ? 'Das hält so, wie es ist, oder gar nicht mehr.' : da('dingi') ? tuEs('flicken', 'dingi', null, p) : (sag('Was möchtest du flicken?'), false),
  rudern: (p) => RUDERN(p), graben: () => 'Unter ein paar Fingern Erde kommt Fels. Das ist überall auf dieser Insel so.', schwimmen: () => ORTE[G.s.ort].kueste ? 'Du siehst auf das schwarze Wasser und spürst noch die Kälte von vorhin in den Knochen. Nein. Aus eigenem Willen nicht.' : 'Hier ist kein Wasser zum Schwimmen.',
  springen: () => 'Du springst einmal in die Höhe. Wärmer wird dir davon tatsächlich ein bisschen.', singen: () => 'Du summst etwas. Die Melodie kennt den Weg, du nicht. Nach acht Takten ist sie zu Ende, und du weißt nicht, wie sie heißt.', beten: () => 'Du suchst nach Worten. Es kommt nur „Bitte“. Vielleicht reicht das.',
  fluchen: () => waehle(['Das hilft. Nicht viel, aber es hilft.', 'Das Wort steht einen Moment im Nebel und löst sich dann auf.']), weinen: () => 'Eine Weile geht es nicht anders. Dann geht es wieder.', lachen: () => 'Es klingt fremd. Aber es ist deins.', atmen: () => 'Du atmest ein, bis es sticht, und wieder aus. Der Nebel nimmt deinen Atem auf, als hätte er darauf gewartet.', machen: () => (sag('Was genau möchtest du machen?'), false), wort: () => 'Du sagst ein Wort, das keines ist. Nichts geschieht. Du hättest es auch nicht erwartet.',
  denken: () => { GEDANKEN(); return false; }, vergleichen: (p) => p.o && p.q ? 'Du siehst vom einen zum anderen. Eine Ähnlichkeit fällt dir nicht auf.' : (sag('Womit möchtest du es vergleichen?'), false), zaehlen: (p) => p.o ? wert(DINGE[p.o].zahl) || 'Du zählst und kommst auf eine Zahl, die dir nichts sagt.' : 'Eins, zwei, drei. Zählen kannst du also.',
  stuetzen: (p) => p.o ? 'Das braucht keine Hilfe.' : da('ragna') ? tuEs('stuetzen', 'ragna', null, p) : 'Hier ist gerade niemand, der dich braucht. Glaubst du.', kombinieren: (p) => p.q ? waehle([`${gross(der(p.o))} und ${der(p.q)}: Daraus wird nichts.`, 'Du hältst beides nebeneinander und legst den Gedanken wieder weg.', 'Das passt nicht zusammen.']) : (sag('Womit?'), G.frage = { typ: 'ding', p: { a: 'kombinieren', g: { gruppen: [{ t: Object.assign([DINGE[p.o].W[0]], { fest: p.o }) }], teile: [] } } }, false),
  benutzen(p) { const d = DINGE[p.o]; if (p.q) return STANDARD.kombinieren(p); if (d.nutz) return tuEs(d.nutz, p.o, null, p); sag(`Wofür? Sag mir, was du mit ${dem(p.o)} tun möchtest, oder womit du ${ihn(p.o)} zusammenbringen willst.`); return false; },
  halten: () => 'Du hältst dich fest. Der Boden hält dich auch.', zeit: () => { sag(ZEIT()); return false; },
  feuermachen: () => FEUERMACHEN(), lichtmachen: () => LICHTMACHEN(), teekochen: () => TEEKOCHEN(),
});
const ABLAGE = () => ORTE[G.s.ort].ablageort || G.s.ort;

// Bücher und Briefe: DINGE[id].lies liefert eine Liste von Seiten
function leseBuch(id, n) {
  const d = DINGE[id], s = wert(d.lies); if (typeof s === 'string') { return s; }
  if (!hell() && !drin()) return 'Zum Lesen ist es zu dunkel.';
  if (n >= s.length) { sag('Hier hört es auf. Du blätterst zurück zum Anfang.'); G.s.lies = [id, -1]; return true; }
  zitat(wert(s[n])); G.s.lies = [id, n]; if (d.gelesen) { const t = d.gelesen(n, s.length); if (t) sag(t); }
  if (n < s.length - 1) sag('(LIES WEITER blättert um.)');
  return true;
}

// Spielbefehle, die nichts an der Welt ändern. Die Oberfläche kümmert sich um den Rest.
const META = {
  hilfe() {
    sag('Du liest, was geschieht, und schreibst, was du tun willst. Ganze Sätze gehen so gut wie kurze Befehle.');
    sag('Zum Beispiel: SCHAU · UNTERSUCHE DEN KNOTEN · NIMM DEN STEIN · SCHAU UNTER DAS BETT · ZIEH DEN MANTEL AN · LEGE DEN STEIN AUF DEN TISCH · KLOPFE · RUFE · FRAGE … NACH … · LIES DAS BUCH · WARTE');
    sag('Wege: N, S, O, W, HOCH, RUNTER, REIN, RAUS. An Orte, die du kennst, kommst du auch mit GEH ZUR HÜTTE. I zeigt, was du bei dir hast. GEDANKEN sammelt, was du weißt.');
    sag('Außerdem: HINWEIS · KARTE · PROTOKOLL · SPEICHERN · LADEN · RÜCKGÄNGIG · EINSTELLUNGEN · NEUSTART');
    sag('Du kannst hier nichts so falsch machen, dass es nicht mehr weitergeht. Dinge haben oft mehr als eine Verwendung, und die meisten Aufgaben mehr als eine Lösung.'); return false;
  },
  info() { sag('TREIBGUT. Ein Textadventure von Oliver Wissmann und Astra, 2026. Version 1.0. Die Insel, die Menschen und die Möwe sind erfunden.'); return false; },
};

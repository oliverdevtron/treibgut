// ── Orte und Kulisse. Karte: x nach Osten, y nach Süden, e = Ebene (0 oben, 1 unter der Erde, 2 im Haus) ──
const START = 'kiesbucht';
const ebbe = () => F().tide === 'niedrig';
const morgen = () => !!F().morgen;
const folgt = () => F().ragna >= 5 && F().ragna < 6;

ort('kiesbucht', { name: 'Kiesbucht', w: 'bucht strand ufer kies', x: 0, y: 5, kueste: true, laut: 'wasser',
  text: () => (morgen() ? 'Im grauen Licht ist die Bucht kleiner, als sie in der Nacht war. Ein Streifen Kies zwischen zwei Felsnasen, darüber die Klippe.' : 'Eine schmale Bucht aus grobem Kies, eingeklemmt zwischen zwei Felsnasen. Der Nebel liegt so dicht auf dem Wasser, dass man die Wellen erst sieht, wenn sie schon da sind.') + ` ${ebbe() ? 'Das Meer hat sich weit zurückgezogen. Es riecht nach nassem Stein und nach allem, was sonst darunter liegt.' : F().tide === 'steigend' ? 'Das Wasser steigt wieder und holt sich den Kies Handbreit für Handbreit zurück.' : 'Eine dunkle Linie im Kies zeigt, wie hoch das Wasser eben noch stand. Sie verläuft genau dort, wo du gelegen hast.'}

    Am Spülsaum liegt Treibholz. In der Klippe nach Norden sind Stufen geschlagen. Im Westen beginnt ein Feld aus tangbedeckten Felsen, im Osten liegen flache, helle Platten.`,
  kurz: 'Die Kiesbucht. Stufen nach Norden, Tangfelsen im Westen, helle Felsplatten im Osten.',
  wege: { n: 'pfad', w: 'tangfeld', o: 'felsplatten' }, hoch: 'n', ablageort: 'kiesbucht' });

ort('pfad', { name: 'Klippenpfad', w: 'pfad stufen treppe klippe weg', x: 0, y: 4, laut: 'wind',
  text: () => `Die Stufen sind alt und in der Mitte ausgetreten, als hätte der Fels nachgegeben, um nett zu sein. Rechts läuft ein Handlauf aus rostigem Draht. ${morgen() ? 'Unten liegt das Meer, grau und fast ruhig.' : 'Unter dir atmet das Meer. Sehen kannst du es nicht.'}

    Auf halber Höhe glitzern Scherben auf einer Stufe. Nach oben geht es nach Norden, hinunter nach Süden.`,
  kurz: 'Der Klippenpfad. Hinauf nach Norden, hinunter nach Süden zur Bucht.', wege: { n: 'steinmann', s: 'kiesbucht' }, hoch: 'n', runter: 's' });

ort('steinmann', { name: 'Am Steinmann', w: 'steinmann steinhaufen wegkreuz kreuzung hochebene mitte', x: 0, y: 3, laut: 'wind',
  text: () => `Oben ist die Insel flach und kahl. Heidekraut, Felsrücken, dazwischen nasses Gras. Wo sich die Trampelpfade treffen, steht ein Steinmann, mannshoch, sorgfältig geschichtet. ${morgen() ? 'Zum ersten Mal siehst du die Insel ganz. Man könnte sie in einer halben Stunde umrunden.' : 'Der Nebel zieht so dicht vorbei, dass du ihn an den Wimpern spürst.'}

    ${F().ofen === 'an' ? 'Im Osten hängt Torfrauch im Nebel. Dort steht die Hütte, und dort ist es warm.' : 'Im Osten ahnst du ein Dach.'} Nach Westen fällt das Gelände in eine Senke, nach Norden steigt es an. Im Süden führen die Stufen zur Bucht.`,
  kurz: () => 'Der Steinmann in der Mitte der Insel. Im Osten die Hütte, im Westen die Senke, im Norden der Hang, im Süden die Stufen zur Bucht.', wege: { s: 'pfad', o: 'huettenplatz', w: 'senke', n: 'baum' }, runter: 's' });

ort('huettenplatz', { name: 'Vor der Hütte', w: 'huettenplatz vorplatz hof', x: 1, y: 3, laut: 'wind',
  text: () => `Eine niedrige Hütte aus Stein und geteertem Holz, mit dem Rücken zum Wetter gebaut. ${F().ofen === 'an' ? 'Aus dem Schornstein steigt Rauch und verliert sich sofort.' : 'Aus dem Schornstein kommt ein dünner Faden Rauch. Du musst zweimal hinsehen, aber er ist da.'} ${F().tuer ? 'Die Tür steht offen.' : 'Die Tür ist zu, und wo der Griff sein müsste, ist nur ein viereckiges Loch.'} ${F().laden ? 'Der Fensterladen hängt aufgebrochen in einer Angel.' : 'Daneben ein Fenster, der Laden davor geschlossen.'}

    An der Wand stehen eine Regentonne und ein Holzstapel. Im weichen Boden vor der Schwelle sind Stiefelspuren. Wege führen nach Westen zum Steinmann und nach Osten.`,
  kurz: () => `Vor der Hütte. ${F().tuer ? 'Die Tür ist offen.' : F().laden ? 'Der Laden ist aufgebrochen, durch das Fenster kommt man hinein.' : 'Die Tür ist zu, der Laden auch.'} Wege nach Westen und Osten.`,
  wege: { w: 'steinmann', o: 'friedhof', rein: () => F().tuer || F().laden ? 'stube' : { zu: 'Die Tür ist zu. Der Griff fehlt, und von innen hält ein Riegel.' } }, hoch: null });

ort('stube', { name: 'In der Stube', w: 'stube huette haus hut zimmer', x: 1, y: 2.4, e: 2, drin: true, laut: 'haus',
  text: () => `Ein einziger niedriger Raum, in dem alles seinen Platz hat. ${F().ofen === 'an' ? 'Im Ofen brennt Torf, und die Wärme steht im Zimmer wie jemand, der auf dich gewartet hat.' : 'Aus dem eisernen Ofen kommt noch ein Rest Wärme. Jemand hat hier heute geheizt.'} ${F().morgen ? 'Vor dem Fenster wird es grau.' : ''}

    Auf dem Tisch stehen zwei Tassen${F().ragna >= 6 ? '' : F().tasse ? '' : ', eine davon umgekippt'}.${bewegtJa('wachbuch') ? '' : ' Daneben liegt ein dickes Buch.'} Ein Regal, eine Wanduhr, ein totes Funkgerät. Auf der Fensterbank steht eine Lampe. ${F().ragna >= 6 ? 'Ragna sitzt auf dem Stuhl am Ofen, das Bein auf einem Holzklotz.' : ''}

    Eine Tür führt nach Norden in eine Kammer, eine Leiter unters Dach. Hinaus geht es nach Süden.`,
  kurz: () => `Die Stube. ${F().ragna >= 6 ? 'Ragna sitzt am Ofen.' : F().ofen === 'an' ? 'Der Ofen brennt.' : 'Der Ofen ist fast kalt.'} Nach Norden die Kammer, hinauf der Dachboden, nach Süden hinaus.`,
  wege: { s: 'huettenplatz', n: 'kammer', hoch: 'dachboden' }, raus: 's' });

ort('kammer', { name: 'In der Kammer', w: 'kammer schlafzimmer schlafkammer', x: 1, y: 1.6, e: 2, drin: true, laut: 'haus',
  text: () => `Ein Bett, ein Nachttisch, eine Seekiste. ${bewegtJa('mantel') ? 'Der Haken an der Wand ist leer.' : 'An einem Haken hängt ein dicker Mantel.'} Über dem Nachttisch hängt ein kleiner Spiegel. Das Bett ist gemacht, aber so, wie man es macht, wenn niemand kommt. Es riecht nach Seife und Wolle.

    Hinaus geht es nach Süden in die Stube.`,
  kurz: 'Die Kammer mit Bett, Nachttisch, Spiegel und Seekiste. Nach Süden geht es in die Stube.', wege: { s: 'stube' } });
const bewegtJa = (id) => !!G.s.bewegt[id];

ort('dachboden', { name: 'Unter dem Dach', w: 'dachboden dach boden speicher', x: 1.7, y: 2, e: 2, drin: true, laut: 'haus',
  text: () => `Man kann hier nur in der Mitte stehen. ${morgen() ? 'Durch die Ritzen kommt graues Licht.' : 'Durch eine Luke im Giebel kommt gerade so viel Schein, dass die Dinge Umrisse haben.'} In den dicken Querbalken sind Kerben geschnitten, viele, in ordentlichen Gruppen. Dazwischen hängen getrocknete Kräuter, und irgendwo im Stroh wohnt etwas Kleines, das gerade den Atem anhält.

    Die Leiter führt hinunter in die Stube.`,
  kurz: 'Der Dachboden. Kerben im Balken, Kräuter, Stroh. Die Leiter führt hinunter.', wege: { runter: 'stube' } });

ort('friedhof', { name: 'Friedhof der Namenlosen', w: 'friedhof graeber grab namenlosen kreuze', x: 2, y: 3, laut: 'wind',
  text: () => `Eine niedrige Mauer, die nur eines abhält, nämlich den Wind. Dahinter elf Kreuze aus Schiffsholz in zwei Reihen. Auf den meisten steht ein Datum und sonst nichts. ${F().grube ? 'Am Rand die Grube mit den Kartoffeln.' : 'Am Rand, etwas abseits, ist die Erde frisch aufgeworfen. Lang wie ein Mensch.'}

    Der Weg führt nach Westen zur Hütte und nach Osten hinunter zum Anleger.`,
  kurz: 'Der Friedhof der Namenlosen. Im Westen die Hütte, im Osten der Anleger.', wege: { w: 'huettenplatz', o: 'anleger' }, runter: 'o' });

ort('anleger', { name: 'Am Anleger', w: 'anleger steg mole hafen kai', x: 3, y: 3, kueste: true, laut: 'wasser',
  text: () => `Ein kurzer Steg aus schwarzen Bohlen auf der ruhigen Seite der Insel. Der Sturm hat zwei davon mitgenommen, der Rest knarrt. Am Kopf des Stegs ist ein Eisenring eingelassen, an dem noch ein Stück Tau hängt. Neben dem Steg läuft eine Rampe aus glattem Holz ins Wasser.${F().dingi === 'wasser' ? ' Dort liegt das Dingi, vertäut und erstaunlich trocken.' : ''}${F().bootDa ? ' Am Steg liegt ein Kutter mit laufendem Motor.' : ''}

    Ein Weg führt nach Westen hinauf, im Süden steht ein Schuppen.`,
  kurz: () => `Der Anleger.${F().dingi === 'wasser' ? ' Das Dingi liegt an der Rampe.' : ''}${F().bootDa ? ' Der Kutter wartet.' : ''} Im Westen der Weg zur Hütte, im Süden der Schuppen.`, wege: { w: 'friedhof', s: 'schuppen' }, hoch: 'w' });

ort('schuppen', { name: 'Im Bootsschuppen', w: 'schuppen bootsschuppen', x: 3, y: 4, drin: true, laut: 'haus',
  text: () => `Vier Wände, von denen drei es ernst meinen. Durch die vierte sieht man den Nebel. Es riecht nach Teer und alten Netzen. ${F().dingi === 'wasser' ? 'In der Mitte stehen leere Böcke.' : 'In der Mitte liegt kieloben ein kleines Boot auf zwei Böcken.'} An den Wänden sind Haken, unter jedem ein Umriss aus Kreide: Seil, Stange, Riemen. Alle Haken sind leer.

    Zum Anleger geht es nach Norden.`,
  kurz: () => `Der Bootsschuppen. ${F().dingi === 'wasser' ? 'Die Böcke sind leer.' : 'Auf den Böcken liegt das Dingi.'} Nach Norden zum Anleger.`, wege: { n: 'anleger' }, raus: 'n' });

ort('senke', { name: 'In der Senke', w: 'senke moor teich mulde', x: -1, y: 3, laut: 'wind',
  text: () => `Hier unten ist es windstill, und der Nebel liegt wie in einer Schüssel. Dickes Moos federt unter den Füßen, Wollgras steht in Büscheln. In der Mitte ein Teich, schwarz und ohne Rand, als hätte jemand ein Loch in den Boden geschnitten. Am Ufer liegen ein paar weiße Steine.

    Nach Osten geht es hinauf zum Steinmann, nach Norden auf einen Felsrücken.`,
  kurz: 'Die Senke mit dem Teich. Im Osten der Steinmann, im Norden der Vogelfelsen.', wege: { o: 'steinmann', n: 'vogelfelsen' }, hoch: 'o' });

ort('vogelfelsen', { name: 'Auf dem Vogelfelsen', w: 'vogelfelsen klippenrand', x: -1, y: 2, laut: 'wind',
  text: () => `Der Fels bricht hier einfach ab. ${morgen() ? 'Unter dir Sims über Sims, weiß vom Sommer, jeder leer.' : 'Darunter hörst du das Meer, weiter weg, als dir lieb ist.'} Auf tausend kleinen Simsen müssen im Sommer Vögel gesessen haben, Schulter an Schulter. Geblieben sind der Geruch und die Stille.

    Vor dem Abbruch steht eine Bank aus Treibholz. Nach Westen läuft ein Felsband um die Ecke, gerade breit genug. Nach Süden geht es in die Senke, nach Osten zu einem einzelnen Baum.`,
  kurz: 'Der Vogelfelsen. Im Westen das Felsband, im Süden die Senke, im Osten der Baum.', wege: { w: 'felsband', s: 'senke', o: 'baum' }, runter: 's' });

ort('felsband', { name: 'Auf dem Felsband', w: 'felsband nest lager moewennest', x: -2, y: 2, laut: 'wind',
  text: () => `Zwei Schritte breit, die Wand im Rücken. Das Band endet in einer windgeschützten Nische, und in der Nische liegt der ordentlichste Haufen Diebesgut, den du je gesehen hast. Glaubst du jedenfalls. ${F().zollfrei ? 'Die Zöllnerin sitzt daneben und tut, als gehöre sie nicht dazu.' : 'Davor steht, breitbeinig, eine große Möwe.'}

    Zurück geht es nach Osten.`,
  kurz: 'Das Felsband mit dem Lager der Möwe. Zurück geht es nach Osten.', wege: { o: 'vogelfelsen' } });

ort('baum', { name: 'Beim Baum', w: 'baum kiefer windflüchter', x: 0, y: 2, laut: 'wind',
  text: () => `Es ist der einzige Baum der Insel, eine Kiefer, und der Wind hat ihr ganzes Leben lang auf sie eingeredet. Sie wächst waagerecht. ${wo('ast') === 'baum' && !bewegtJa('ast') ? 'Der Sturm hat ihr einen Ast abgebrochen, er hängt nur noch an der Rinde.' : 'Wo der Sturm ihr einen Ast abgebrochen hat, ist das Holz hell.'}

    Nach Süden geht es zum Steinmann, nach Westen zum Klippenrand, nach Norden auf einen Grat.`,
  kurz: 'Die krumme Kiefer. Im Süden der Steinmann, im Westen der Vogelfelsen, im Norden der Grat.', wege: { s: 'steinmann', w: 'vogelfelsen', n: 'grat' } });

ort('grat', { name: 'Auf dem Grat', w: 'grat ruecken', x: 0, y: 1, laut: 'wind',
  text: () => `Der Grat ist schmal, aber jemand hat Steine auf die Kante gesetzt, damit man ihn auch im Nebel findet. Links und rechts ist nichts, und zwar viel davon. ${morgen() ? 'Weit im Osten liegt ein flacher Streifen Land.' : 'Du setzt einen Fuß vor den anderen.'}

    Im Norden steht etwas Hohes. Nach Süden geht es zurück.`,
  kurz: 'Der Grat. Im Norden das Kap, im Süden der Baum.', wege: { s: 'baum', n: 'kap' } });

ort('kap', { name: 'Am Kap', w: 'kap glocke nordspitze', x: 0, y: 0, kueste: true, laut: 'wind',
  text: () => `Die Nordspitze. Hier hört die Insel auf, ohne Übergang. Am Rand steht ein eisernes Gestell, das über den Abgrund ragt, und ganz außen hängt eine Glocke, so groß wie ein Eimer. Daneben ein gedrungener Turm mit einem gläsernen Kopf: das Feuerhaus.

    ${F().glockenseil ? 'Vom Klöppel führt dein Seil herüber bis an das Geländer. ' : ''}Die Tür des Feuerhauses ist im Osten. Nach Süden führt der Grat zurück.`,
  kurz: () => `Das Kap mit der Nebelglocke${F().glockenseil ? ', am Klöppel dein Seil' : ''}. Im Osten das Feuerhaus, im Süden der Grat.`, wege: { s: 'grat', o: 'feuerhaus' }, rein: 'o' });

ort('feuerhaus', { name: 'Im Feuerhaus', w: 'feuerhaus turm leuchtturm', x: 1, y: 0, drin: true, laut: 'haus',
  text: () => `Ein runder Raum, weiß gekalkt, sauber gefegt. Ein Hocker, ein Haken, eine Tafel an der Wand, eine Kerbe im Türrahmen für jeden Winter. Das Feuer brennt hier seit Jahren nur noch, wenn jemand es braucht. ${F().klappe ? 'Im Boden steht eine Klappe offen.' : 'Im Boden ist eine Klappe.'}

    Eine Wendeltreppe führt hinauf in die Laterne. Hinaus geht es nach Westen.`,
  kurz: () => `Das Feuerhaus. Hinauf zur Laterne, ${F().klappe ? 'hinunter in den Keller, ' : 'eine Klappe im Boden, '}nach Westen hinaus.`,
  wege: { w: 'kap', hoch: 'laterne', runter: () => F().klappe ? 'feuerkeller' : { zu: 'Die Klappe im Boden ist zu.' } }, raus: 'w' });

ort('laterne', { name: 'In der Laterne', w: 'laterne laternenraum lampenraum leuchtfeuer', x: 1.7, y: -.6, e: 2, drin: true, laut: 'haus',
  text: () => `Rundum Glas, davor der Nebel. Du stehst wie in einer Taucherglocke. In der Mitte thront die Linse, ein Bienenkorb aus geschliffenen Ringen, höher, als dein Arm lang ist. ${F().signalFeuer ? 'In ihrem Inneren brennt die Flamme, und draußen liegt der Nebel offen wie ein Buch.' : 'In ihrem Inneren sitzt die Lampe' + (F().brennerDrin ? '.' : ', oder was von ihr übrig ist: Der Brenner fehlt.')} An der Wand hängt ein Blech an einer Kette, zum Abdecken.

    Die Treppe führt hinunter.`,
  kurz: () => `Der Laternenraum mit der großen Linse.${F().signalFeuer ? ' Das Feuer brennt.' : ''} Die Treppe führt hinunter.`, wege: { runter: 'feuerhaus' } });

ort('feuerkeller', { name: 'Im Keller des Feuerhauses', w: 'keller', x: 1, y: 0, e: 1, dunkel: true, drin: true, laut: 'hoehle',
  text: () => `Ein Kohlenkeller ohne Kohlen. In einer Ecke fällt ein gemauerter Schacht senkrecht ab. Kalte Luft kommt herauf, sie riecht nach Meer. ${F().netz ? 'Am Eisenträger über dem Schacht hängt das Fischernetz und verschwindet im Dunkeln.' : 'Über dem Schacht liegt ein Eisenträger. Die obersten Klettereisen in der Schachtwand sind nur noch rostige Stümpfe.'}

    Eine Stiege führt hinauf.`,
  kurz: () => `Der Keller des Feuerhauses mit dem Schacht. ${F().netz ? 'Das Netz hängt.' : ''} Die Stiege führt hinauf.`,
  wege: { hoch: 'feuerhaus', runter: () => F().netz ? 'schacht' : { zu: !licht() ? 'Nicht ohne Licht. Irgendwo vor dir ist der Boden zu Ende.' : 'Du leuchtest hinunter. Die ersten drei Meter sind blanke Wand, erst darunter kommen gesunde Eisen. Hinunter kämst du vielleicht. Aber nur auf die schnelle Art. Es müsste etwas herunterhängen, woran man klettern kann.' } } });

ort('schacht', { name: 'Im Schacht', w: 'schacht kamin', x: 1, y: 1, e: 1, dunkel: true, drin: true, laut: 'hoehle',
  text: () => `Du hängst zwischen oben und unten, die Füße auf einem Klettereisen, den Rücken am nassen Fels. Irgendwo tropft es, in großen Abständen, als müsste jemand nachdenken.

    Hinauf in den Keller, hinunter in die Höhle.`,
  kurz: 'Im Schacht. Hinauf oder hinunter.', wege: { hoch: () => F().netz ? 'feuerkeller' : { zu: 'Über dir hören die Klettereisen auf. Drei Meter glatte Wand, dann erst der Rand. Ohne etwas, das von oben herunterhängt, kommst du da nicht hinauf.' }, runter: 'winterlager' } });

ort('winterlager', { name: 'Im Winterlager', w: 'winterlager lager obere hoehle', x: 1, y: 2, e: 1, dunkel: true, drin: true, laut: 'hoehle',
  text: () => `Ein trockener Raum im Fels, hoch genug zum Stehen. Hier hat jemand aufgeräumt: Bretter als Regale, alles beschriftet, in einer Schrift, die nach links kippt. An der Wand sind Haken mit Kreideumrissen, dieselben wie im Schuppen.

    Im Norden steigen Eisen in einen Schacht. Im Süden liegt Wasser.`,
  kurz: 'Das Winterlager. Im Norden der Schacht, im Süden der Wassersaal.', wege: { n: 'schacht', hoch: 'schacht', s: () => ebbe() || F().tide === 'hoch' ? (F().tide === 'hoch' ? { zu: 'Der Saal im Süden steht noch bis unter die Decke voll Wasser. Es steigt und fällt langsam, wie etwas, das schläft.' } : 'wassersaal') : { zu: 'Das Wasser im Saal ist schon wieder zu hoch. Auf diesem Weg kommst du nicht mehr hinaus. Bleibt der Schacht.' } } });

ort('wassersaal', { name: 'Im Wassersaal', w: 'wassersaal saal see hoehlensee', x: 2, y: 3, e: 1, dunkel: true, drin: true, laut: 'hoehle',
  text: () => `Das Licht reicht nicht bis zur Decke. Vor dir liegt ein stiller See, so klar, dass du ihn erst am Spiegelbild deiner Flamme erkennst. ${F().bohle ? 'Deine Bohle liegt von Fels zu Fels über dem Wasser.' : 'Drüben, vielleicht drei Schritte entfernt, geht es trocken weiter. Dazwischen steht das Wasser hüfttief.'} An den Wänden zeigt ein Salzrand, wie hoch die Flut hier steigt. Er ist über deinem Kopf.

    Im Süden ist der enge Gang. Im Norden, auf der anderen Seite, eine Öffnung.`,
  kurz: () => `Der Wassersaal. ${F().bohle ? 'Die Bohle liegt über dem Wasser.' : 'Hüfttiefes Wasser vor dem nördlichen Ufer.'} Im Süden der enge Gang.`, wege: { s: 'enge', n: 'winterlager' } });

ort('enge', { name: 'In der Enge', w: 'enge gang spalt', x: 2, y: 4, e: 1, dunkel: true, drin: true, laut: 'hoehle',
  text: () => `Du musst seitwärts gehen, eine Schulter voraus. Der Fels ist glatt, das Meer hat ihn in ein paar tausend Jahren passend gemacht. In Augenhöhe hat jemand einen Pfeil in die Wand gekratzt, und daneben: NUR MUT.

    Nach Norden wird es weiter, nach Süden geht es zum Eingang.`,
  kurz: 'Die Enge. Nach Norden zum See, nach Süden zum Eingang.', wege: { n: 'wassersaal', s: 'vorhoehle' } });

ort('vorhoehle', { name: 'In der Höhle', w: 'hoehle vorhoehle grotte', x: 2, y: 5, e: 1, dunkel: true, drin: true, laut: 'hoehle',
  text: () => `Eine Halle, vom Meer ausgeräumt und liegen gelassen. An der Wand klebt Seepocke an Seepocke. Der Boden ist Sand, glatt wie ein frisches Laken, und quer darüber führt ${G.s.gesehen.vorhoehle ? 'nur deine eigene' : 'keine einzige'} Spur. Alles, was hier hereinkommt, bringt die Flut.

    Nach Norden wird die Höhle eng. Im Süden ist der Ausgang, ein Fleck, der etwas weniger schwarz ist.`,
  dunkelText: 'Nach drei Schritten hört die Welt auf. Vor dir ist nicht Nacht, sondern gar nichts. Es tropft. Ohne Licht gehst du hier nicht weiter. Hinter dir, im Süden, ist der Ausgang.',
  kurz: 'Die vordere Höhle. Im Norden die Enge, im Süden der Ausgang.', wege: { n: () => licht() ? 'enge' : { zu: 'Nicht ohne Licht. Ein paar Schritte weiter könnte der Boden aufhören, und du würdest es erst merken, wenn es zu spät ist.' }, s: 'hoehlenmund' }, raus: 's' });

ort('hoehlenmund', { name: 'Vor der Höhle', w: 'hoehlenmund hoehleneingang eingang', x: 2, y: 5.7, kueste: true, laut: 'wasser',
  text: () => `Unter der Klippe öffnet sich der Fels, doppelt so hoch wie du. Davor nasser Sand, den die Ebbe freigegeben hat. Aus der Öffnung kommt Luft, die kälter ist als die Nacht.

    Hinein geht es nach Norden. Zurück über die Felsplatten nach Westen.`,
  kurz: 'Vor der Höhle. Hinein nach Norden, zurück nach Westen.', wege: { w: 'felsplatten', n: 'vorhoehle' }, rein: 'n' });

ort('felsplatten', { name: 'Auf den Felsplatten', w: 'felsplatten platten kreidefelsen', x: 1, y: 5, kueste: true, laut: 'wasser',
  text: () => `Helle, flache Platten, vom Wasser poliert. In einem Band aus Kreide stecken dunkle Knollen wie Rosinen in einem Kuchen. In einer Mulde ist ein Rest Meer stehen geblieben und wartet, bis der Rest zurückkommt.

    Im Westen ist die Kiesbucht. ${ebbe() ? 'Im Osten hat das Wasser einen Streifen Sand freigegeben, der unter der Klippe entlangführt.' : 'Im Osten läuft das Meer bis an die Klippe. Dahinter hörst du es hohl schlagen, als wäre dort ein Raum.'}`,
  kurz: () => `Die Felsplatten. Im Westen die Kiesbucht${ebbe() ? ', im Osten der Weg zur Höhle' : ''}.`,
  wege: { w: 'kiesbucht', o: () => ebbe() ? 'hoehlenmund' : { zu: F().tide === 'steigend' ? 'Das Wasser ist zurück. Der Weg zur Höhle liegt darunter.' : 'Dort steht noch das Wasser. Es fällt, man sieht es an den nassen Rändern. Bei Niedrigwasser müsste man unter der Klippe entlanggehen können.' } } });

ort('tangfeld', { name: 'Zwischen den Tangfelsen', w: 'tangfeld tangfelsen tang', x: -1, y: 5, kueste: true, laut: 'wasser',
  text: () => `Große runde Felsen mit langem, nassem Haar. Jeder Schritt will überlegt sein. Zwischen zwei Blöcken klemmt eine Holzkiste, die noch nicht lange im Wasser war.

    Im Osten ist die Bucht. ${ebbe() ? 'Im Süden liegt ein Riff frei, eine Reihe schwarzer Zacken, die in den Nebel hinausläuft.' : 'Im Süden bricht sich etwas im Nebel, nicht weit draußen. Wo es weiß wird, muss Fels sein.'}`,
  kurz: () => `Die Tangfelsen. Im Osten die Bucht${ebbe() ? ', im Süden das Riff' : ''}.`,
  wege: { o: 'kiesbucht', s: () => ebbe() ? 'riff' : { zu: F().tide === 'steigend' ? 'Das Riff ist schon wieder unter Wasser. Dorthin geht heute niemand mehr zu Fuß.' : 'Dort draußen ist noch Wasser über dem Riff. Aber es fällt. Mit jeder Welle bleibt etwas mehr Fels stehen.' } } });

ort('riff', { name: 'Auf den Zähnen', w: 'riff zaehne', x: -1.5, y: 6, kueste: true, laut: 'wasser',
  text: () => `Schwarze Zacken, einer hinter dem anderen, wie ein Unterkiefer. Das Wasser zieht zwischen ihnen hin und her und kann sich nicht entscheiden. Vorn ragt eine Felsnase auf, glatt gescheuert, als hätte dort oft eine Leine gelegen.${F().riffseil ? F().ueber ? ' Dein Seil ist darum geschlungen und führt straff nach Westen.' : ' Dein Seil liegt darum, das andere Ende hast du um den Bauch.' : ''}

    Und dahinter, zehn Schritte weiter westlich: ein Boot. Es sitzt schief auf dem Fels, der Bug zeigt in den Himmel. ${F().ragna < 2 ? 'Aus seinem Inneren klopft es.' : ''} Zurück geht es nach Norden.`,
  kurz: () => `Das Riff. Im Westen das Wrack${F().ueber && F().riffseil ? ', dein Seil führt hinüber' : ''}, im Norden die Tangfelsen.`,
  wege: { n: 'tangfeld', w: () => F().riffseil ? 'deck' : { zu: RIFF_OHNE_LEINE() } } });

ort('deck', { name: 'An Deck der „Lumme“', w: 'deck wrack boot lumme schiff', x: -2.5, y: 6, kueste: true, laut: 'wasser',
  text: () => `Das Deck steht so schräg, dass du dich an allem festhältst, was angeschraubt ist. Ein kleines, breites Arbeitsboot. LUMME steht am Steuerhaus, darunter die Nummer. Am kurzen Mast baumelt ein Block mit eiserner Rolle. Eine Leine ist an der Klampe belegt und endet nach zwei Metern, ausgefranst.${F().ragna < 2 ? ' Unter deinen Füßen klopft es, dreimal, ganz nah.' : ''}

    Ein Niedergang führt hinunter in die Kajüte. ${F().riffseil ? 'Dein Seil führt nach Osten zum Riff zurück.' : ''}${F().dingi === 'wrack' ? ' Das Dingi liegt längsseits. (RUDERE ZUM ANLEGER)' : ''}`,
  kurz: () => `An Deck. Hinunter in die Kajüte${F().riffseil ? ', nach Osten am Seil zum Riff' : ''}${F().dingi === 'wrack' ? ', längsseits das Dingi' : ''}.`,
  wege: { runter: 'kajuete', o: () => F().riffseil ? 'riff' : { zu: 'Zwischen dem Boot und dem Riff geht die See durch. Ohne Leine nicht. Aber du hast ja das Dingi.' } }, rein: 'runter' });

ort('kajuete', { name: 'In der Kajüte', w: 'kajuete kabine', x: -2.5, y: 6.8, e: 2, drin: true, laut: 'haus',
  text: () => `Ein Raum, kaum größer als ein Bett, und alles darin liegt in der tieferen Ecke. Ein Bullauge, schwarz. Wasser schwappt um deine Knöchel und klopft gegen die Bordwand. ${F().ragna < 3 ? 'Die Bodenbretter sind aufgebrochen, ein Balken liegt quer, darauf ein Haufen Ballasteisen. Und darunter ein Bein. Das Bein gehört zu einer Frau in Ölzeug, die auf der Kante der Koje sitzt, einen Hammer in der Hand hält und dich ansieht.' : F().ragna < 5 ? 'Ragna sitzt auf der Kante der Koje, das Bein ausgestreckt.' : (F().balkenSeil ? 'Der Balken hängt noch am Seil.' : 'Der Balken liegt beiseite.') + ' Auf der Koje ist noch eine Mulde.'}

    Der Niedergang führt hinauf an Deck.`,
  kurz: () => `Die Kajüte der „Lumme“. ${F().ragna < 5 ? 'Ragna sitzt auf der Koje. ' : ''}Hinauf geht es an Deck.`, wege: { hoch: 'deck' }, raus: 'hoch' });

// ── Alles, was in der Welt geschrieben steht ──

const WACHBUCH = [
`WACHBUCH SKARVEN

3. April
R. hat mich abgesetzt. Elf Kisten, ein Sack Kartoffeln, guter Rat. Das dritte Frühjahr, und der Ofen zieht bei Südwind immer noch nicht.
R. sagt, auf Skarven ist noch jeder ein bisschen anders geworden. Ich habe gefragt: besser oder schlechter? Sie sagt: leiser.
Erste Lumme um 16.40 Uhr. Sie sah mich an, als hätte ich mich verspätet.`,
`19. April
Abgemacht wie jedes Jahr: Um acht stelle ich die Lampe ins Fenster. Ein Licht heißt, alles ist gut. Drüben antwortet R., zweimal zu, zweimal auf. Bleibt es hier zwei Abende dunkel, kommt sie nachsehen.
Für alles Eilige gibt es das alte Feuer und die Glocke am Kap. Die Tafel mit den Zeichen hängt im Feuerhaus.`,
`8. Mai
Die Möwe vom letzten Jahr ist wieder da. Sie hat den Dosenöffner geholt, einen Löffel, einen Knopf und, während ich ihr nachrief, den zweiten Löffel.
Ich nenne sie die Zöllnerin. Sie erhebt auf alles, was glänzt. Verhandeln kann man, aber nur in Naturalien: Für Zwieback gibt sie etwas heraus. Selten das Richtige.
Ihr Lager ist auf dem Felsband, westlich vom Vogelfelsen.`,
`2. Juni
Dosendeckel, rechter Daumen, tief. Bis R. kommt, sind es neun Tage. Also drei Stiche mit Angelschnur. Nicht schön, hält aber.
1104 Lummen, 312 Tordalke, 1 Beobachter mit Verband.`,
`21. Juni
Es wird kaum noch dunkel. R. hat gefragt, wozu dann die Lampe. Ich habe gesagt: aus Gewohnheit. Geantwortet hat sie trotzdem.
Sie bringt mir Knoten bei. Den Palstek bindet sie mit einer Hand hinter dem Rücken, und das lose Ende steckt sie immer zweimal zurück. „Einmal hält“, sagt sie. „Zweimal heißt, dass es mir wichtig ist.“
Meine sehen aus wie etwas, das die Zöllnerin ausgewürgt hat.`,
`14. August
Zum dritten Mal hat die Zöllnerin den Türstift geholt. Ohne Stift fällt innen der Riegel, und man steht draußen wie ein Vertreter. Ein Ersatzstift hängt jetzt hinter der Regentonne unter der Traufe. Zur Not flaches Holz in den Spalt und den Riegel anheben.
Das Funkgerät ist endgültig tot. Es fehlt mir weniger, als ich R. gegenüber zugebe.`,
`30. September
Die letzten sind fort. Der Vogelfelsen ist leer, und man hört erst jetzt, wie laut es war. Null ist auch eine Zahl. Ich trage sie ein.
Winterlager eingeräumt: Seil, Stange, Riemen, Petroleum. Alles in die obere Höhle, weil der Schuppen im Winter gern wegfliegt. Vom Meer her kommt man nur bei Niedrigwasser hinein. Der andere Weg ist der Schacht unter dem Feuerhaus. Dort sind die oberen Eisen durchgerostet, da muss man etwas zum Klettern hinunterhängen, und allein ist mir das zu dumm.`,
`12. Oktober
R. fragt, an welchem Tag sie mich holen soll. Ich habe gesagt: Ende des Monats. Was ich sagen wollte, habe ich nicht gesagt.
Kartoffeln eingegraben, neben dem Friedhof, da ist der einzige Boden, der tief genug ist. Sieht schlimm aus.`,
`26. Oktober
Sturm aus Südwest. Das Petroleum ist seit gestern alle. Das neue liegt in der Höhle, und vor der Höhle steht das Meer.
Acht Uhr, kein Licht.
Drüben ging ihres an. Zweimal zu, zweimal auf. Dann noch einmal. Ich stand am Fenster und winkte, als könnte man das sehen.`,
`27. Oktober
Sturm. Acht Uhr, wieder kein Licht.
Ihres hat die ganze Nacht gebrannt.`,
`28. Oktober
Windstill. Nebel, hohe Dünung vom Sturm. Um drei ein Motor. R.
Sie steht draußen und schimpft mit der Zöllnerin. Ich setze Tee auf.
Heute sage ich es ihr.`];
const BUCH_TROCKEN = 8;   // ab dieser Seite kleben die Blätter zusammen

const UEBERGABE = [
`An den, der nach mir kommt.

Du wirst frieren, wenn du ankommst, das geht allen so. Also zuerst der Ofen. Unter der Asche hält sich die Glut bis zum nächsten Tag, man muss nur Torf nachlegen und Geduld haben. Den Mantel am Haken kannst du nehmen. Er passt den meisten.
Es gibt hier nichts, wovor man Angst haben muss. Ich sage das, weil du welche haben wirst. Nachts klopft das Haus, und bei Nebel hört man Leute reden, die keine sind. Man erschrickt am Anfang vor den Spuren. Es sind immer die eigenen.`,
`Trink aus der Tonne, nicht aus dem Teich.
Die Toten auf dem Friedhof hat das Meer gebracht, vor langer Zeit und von weit her. Niemand weiß, wie sie heißen. Ich sage ihnen Guten Abend, das kostet nichts. Die frische Grube daneben ist für die Kartoffeln. Ich weiß, wie das aussieht.
Das Riff im Südwesten heißt die Zähne. Frei wird es nur bei Niedrigwasser, und auch dann geht niemand ohne Leine hinüber. Ein Ende um die Felsnase, das andere um den Bauch. Wer das für übertrieben hält, braucht bald einen Nachfolger.
Moos aus der Senke stillt Blut. Ein sauberes Tuch darum, fertig.`,
`Der Zöllnerin verzeihst du besser gleich. Sie nimmt viel, aber sie wirft nichts weg.
Ist jemand in Not: das alte Feuer oder die Glocke. Dreimal, Pause, dreimal. Dann kommen sie, sobald es hell wird.
Und zuletzt, weil ich es selbst erst spät gemerkt habe: Man glaubt, man sei allein hier, weil niemand da ist. Stell abends um acht die Lampe ins Fenster und warte einen Moment.

Wenn du das liest, bin ich drüben. Oder ich habe es mir anders überlegt.`];

const BRIEF = `Ragna,

du hast gefragt, warum ich den Winter über hierbleiben will, und ich werde etwas von den Vögeln gesagt haben. Im Winter sind hier keine Vögel. Das weißt du besser als ich.
Abends um acht stelle ich die Lampe ins Fenster. Dann warte ich. Dann geht drüben deine an, zweimal zu, zweimal auf. In Hallvik würden wir uns jeden Tag beim Bäcker sehen und über das Wetter reden. Hier reden wir jeden Abend eine halbe Minute lang, und es geht nie um das Wetter.
Ich bleibe nicht wegen der Vögel. Ich bleibe, weil man von hier aus dein Licht sieht.
Vielleicht kann man davon nicht leben. Ich wollte es einen Winter lang ausprobieren. Wenn das Unsinn ist, dann sag es mir. Dir glaube ich so etwas.`;

const ZETTEL = [
`Nr. 4
Mehl, Linsen, Lampendochte. Wofür brauchst du SECHS Löffel?
R.`,
`Nr. 7
Kartoffeln. Zeitung von vorgestern, da stand auch nichts drin.
Du hast am Dienstag drei Minuten zu spät geleuchtet. Ich sage das nur.
R.`,
`Nr. 9
Zwieback für die Möwe. Sie bestiehlt nicht nur dich, sie war letzte Woche bei mir auf dem Kai und hat die Quittungen durchgesehen.
Die Pfeife trägst du hoffentlich. Wenn was ist, pfeif.
R.`,
`Nr. 13
Du schreibst, der Winter hier muss schön sein. Das hat noch nie jemand geschrieben, der ihn kennt.
Denk an den Daumen. Und iss mal was Grünes.
R.`];

const TAFEL = `ZEICHEN FÜR HALLVIK
Einmal: Alles wohl.
Dreimal, Pause, dreimal: Kommt.
Bei klarer Sicht das Feuer. Bei Nebel die Glocke, oder beides.
Wer ohne Not läutet, spaltet einen Winter lang Holz.`;

const WINTERLISTE = `WINTER, 1 PERSON
Zwieback, Linsen, Speck, Kaffee, Lampendochte, Batterien.
Wollsocken (nicht von mir gestrickt, sei froh).
Rum, kleine Flasche. Einteilen!`;

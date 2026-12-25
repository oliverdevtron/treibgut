// ── Verben: Stamm (+Vorsilbe) → Handlung. Trennbar oder am Stück, Befehl, Ich-Form oder Grundform. ──
// „heb+auf“ trifft: heb den Stein auf · hebe ihn auf · Stein aufheben · ich hebe den Stein auf · versuche, ihn aufzuheben
const VERBEN = `
schauen: schau guck gucke blick sieh seh kuck lug schau+um guck+um sieh+um seh+um blick+um schau+an guck+an sieh+an seh+an blick+an schau+nach sieh+nach seh+nach guck+nach schau+hin sieh+hin schau+rein schau+hinein schau+raus schau+hinaus l look
untersuchen: untersuch betracht begutacht inspizier pruef studier muster mustre x beschreib mess vermess kontrollier tast+ab besichtig beobacht examin
durchsuchen: durchsuch durchwuehl durchstoeber wuehl such stoeber forsch kram such+ab stoeber+auf durchkaemm
nehmen: nimm nehm nehme greif ergreif schnapp hol sammel sammle pack klau pflueck fisch angel ergatter besorg nim angle nimm+auf nehm+auf nimm+mit nehm+mit nimm+ein nimm+an nehm+an nimm+weg nehm+weg nimm+raus nehm+raus nimm+heraus nehm+heraus nimm+runter nimm+ab nehm+ab heb+auf heb+hoch sammel+auf sammle+auf sammel+ein sammle+ein lies+auf steck+ein pack+ein greif+zu hol+raus hol+heraus zieh+raus zieh+heraus zieh+heraus fisch+raus fisch+heraus raff+zusammen les+auf t take get
heben: heb heb+an lupf stemm stemm+hoch stemm+an wucht hiev hiev+hoch
hebeln: hebel hebl hebel+auf hebl+auf hebel+hoch hebl+hoch hebel+an brech+auf brich+auf stemm+auf wucht+auf wucht+hoch spreng knack
ablegen: leg+ab leg+hin leg+nieder stell+ab stell+hin lass+fallen lass+liegen lass+los lass+da lass+hier wirf+weg werf+weg schmeiss+weg entsorg setz+ab drop lad+ab
legen: traenk tunk schmier beschmier schmier+drauf schmier+ein reib+ein tauch+ein wirf+rein leg stell steck platzier tu plazier pack+rein leg+rein leg+hinein leg+auf leg+dazu leg+nach steck+rein steck+hinein setz+ein bau+ein mont montier schraub schraub+an schraub+ein setz+auf schieb+rein stopf spann haeng haeng+auf haeng+hin haeng+ein haeng+runter haeng+hinunter lass+runter lass+hinunter lass+herunter lass+hinab schichte schicht deck deck+ab deck+zu
geben: gib geb uebergib uebergeb ueberreich reich gib+her geb+her gib+zurueck geb+zurueck gib+ab ueberlass schenk biet biet+an tausch tausch+ein bezahl zahl bestech
zeigen: zeig zeig+vor fuehr+vor halt+hin halt+vor praesentier
werfen: wirf werf schmeiss schleuder schleudr wirf+hin werf+hin wirf+runter werf+runter wirf+hinunter
oeffnen: oeffn oeffne mach+auf entriegel entriegl schliess+auf sperr+auf klapp+auf klapp+hoch zieh+auf stoss+auf drueck+auf tret+ein tritt+ein brech+ein brich+ein open krieg+auf bekomm+auf
schliessen: schliess mach+zu verschliess verriegel zieh+zu drueck+zu klapp+zu schliess+ab sperr+zu sperr+ab close
anziehen: zieh+an zieh+ueber streif+ueber bind+um leg+um haeng+um kleid schluepf kleid+an wechsel zieh+um
ausziehen: zieh+aus streif+ab zieh+ab entkleid schluepf+raus
anzuenden: zuend zuend+an steck+an brenn+an entzuend entfach mach+an fach+an fach schalt+an schalt+ein heiz heiz+an heiz+ein feuer+an blas+an pust+an verbrenn verbrenne verheiz verfeuer schuer brenn
loeschen: loesch mach+aus loesch+aus blas+aus pust+aus puste+aus erstick schalt+aus dreh+aus
schneiden: schneid zerschneid schneid+ab schneid+durch kapp trenn trenn+durch schnitz halbier teil teil+auf zerteil durchschneid saeg saeg+ab saeg+durch schneid+auf trenn+auf trenn+ab
reissen: zerreiss reiss reiss+ab reiss+durch reiss+auseinander reiss+raus reiss+heraus reiss+auf reiss+entzwei
schlagen: schlag zerschlag hau zerbrech zerbrich brech brich knick knick+ab brech+ab brich+ab zerstoer demolier zertruemmer zerhack hack hack+durch hack+ab hack+auf spalt schlag+ein hau+ein schlag+kaputt mach+kaputt tret tritt tret+gegen tritt+gegen stoss schlag+auf schlag+ab hau+drauf schlag+durch faell kaempf pruegel box toet attackier greif+an
binden: bind knot verknot befestig bind+an bind+fest mach+fest knuepf knot+an knuepf+an vertaeu vertaeu+an schling wickel wickl umwickel umwickl wickel+ein wickel+auf wickel+herum bind+zusammen sicher verschnuer
loesen: loes bind+los mach+los mach+ab bind+auf loes+ab knot+auf entknot entwirr entfern mach+weg wickel+ab klopf+ab kratz+ab kratz trenn+los befrei hak+aus haeng+ab
ziehen: zieh zerr schlepp schleif zieh+hoch zieh+weg zieh+runter zieh+hinunter zieh+hinter zerr+weg ruck ruettel ruettl schuettel schuettl
druecken: drueck schieb press schieb+weg schieb+an schieb+hin drueck+runter drueck+weg stoss+um stoss+weg stoss+ab schieb+runter schieb+hinunter schieb+beiseite rueck roll roll+weg verschieb kipp kipp+um wasser+n
drehen: dreh kurbel kurbl dreh+um wend dreh+auf schwenk
klettern: kletter klettr steig kraxel erklimm besteig klimm kletter+hoch klettr+hoch steig+hoch kletter+rauf steig+rauf steig+runter kletter+runter steig+hinauf steig+hinunter steig+hinab kletter+hinauf kletter+hinunter kletter+hinab steig+ab seil+ab steig+auf steig+ueber kletter+ueber
einsteigen: steig+ein steig+zu komm+mit fahr+mit geh+mit board
aussteigen: steig+aus steig+raus
gehen: geh lauf renn wander marschier begib spazier kriech krabbel robb tapp schleich kehr kehr+um kehr+zurueck geh+zurueck lauf+zurueck geh+rein geh+hinein geh+raus geh+hinaus geh+hoch geh+rauf geh+runter geh+hinauf geh+hinunter geh+weiter lauf+weiter geh+hin geh+los folg komm komm+rein komm+raus reis bewege beweg zwaeng quetsch zwaeng+durch quetsch+durch wat wat+durch durchquer durchwat ueberquer balancier balancier+ueber geh+ueber geh+durch fluecht
betreten: betret betritt
verlassen: verlass
lesen: lies les vorles lies+vor les+vor entziffer blaetter blaettr blaetter+um studier+text lies+durch les+durch schmoeker lies+nach blaetter+durch
weiterlesen: lies+weiter les+weiter blaetter+weiter
schreiben: schreib kritzel kritzl zeichn mal schreib+auf schreib+ein unterschreib signier unterzeichn trag+ein notier schreib+rein
essen: iss ess verspeis knabber knabbr beiss frass verzehr kost probier+essen schluck iss+auf ess+auf nasch koste
trinken: trink sauf schluerf nipp trink+aus trink+leer
fuellen: fuell fuell+auf fuell+ein fuell+nach befuell betank tank tank+auf schoepf
giessen: giess schuett kipp+aus giess+aus schuett+aus leer giess+ein schuett+rein giess+rein kipp+rein giess+hinein schuett+hinein giess+auf entleer schenk+ein schuett+um
putzen: putz reib wisch reinig saeuber polier wasch wisch+ab putz+ab reib+ab feg wasch+aus schrubb wring wring+aus wasch+ab poliere
trocknen: trockn trocken trockne doerr trockn+ab lass+trocknen
waermen: waerm waerm+auf erwaerm erhitz waerm+an aufwaerm heiz+auf schmelz weich+auf mach+warm mach+heiss koch koch+auf brueh brueh+auf siede
fuehlen: fuehl beruehr betast fass fass+an tast befuehl streich taste ertast beruehre
streicheln: streichel streichl kraul liebkos taetschel taetschl
umarmen: umarm kuess troest halt+fest
riechen: riech schnupper schnuppr schnueffel schnueffl
horchen: horch lausch hoer hoer+zu horch+hin hoer+hin lausch+hin
klopfen: klopf poch klopf+an klopf+zurueck haemmer haemmr trommel tromml morse mors
antworten: antwort erwider beantwort
rufen: ruf schrei bruell ruf+zurueck ruf+hilfe kreisch ruf+an ruf+herbei ruf+aus
pfeifen: pfeif blas pust pfeif+rein blas+rein blas+hinein pust+rein troet
laeuten: laeut bimmel bimml schell
warten: wart wart+ab z verweil harr harr+aus warte ruh ruh+aus rast pausier
bleiben: bleib bleib+hier bleib+da
schlafen: schlaf schlaf+ein does nicker penn schlummer schlaf+aus uebernacht
setzen: setz setz+hin hock hock+hin sitz setz+nieder knie knie+hin
aufstehen: steh+auf erheb aufsteh richt+auf
sprechen: sprich sprech red rede unterhalt plauder plaudr quatsch sprich+an sprech+an red+an sag+an schwaetz
fragen: frag frag+aus befrag frag+nach erkundig
sagen: sag sage meld antworte+mit gesteh gesteh+ein sag+ab luege lueg beicht verrat
erzaehlen: erzaehl bericht erklaer
danken: dank bedank
gruessen: gruess begruess
winken: wink wink+zu wink+hinterher
entschuldigen: entschuldig
fuettern: fuetter fuettr
verjagen: verjag verscheuch scheuch jag vertreib scheuch+weg jag+weg verscheuche scheuch+auf fang
verbinden: verbind verarzt bandagier behandel behandl versorg verbinde heil still schien
flicken: flick reparier dicht dicht+ab repariere abdicht kleb kleb+zu ausbesser bessr+aus besser+aus stopf+zu kalfater mach+dicht mach+heil mach+ganz bestreich teer pech
rudern: ruder rudr paddel paddl fahr segel segl ruder+los ruder+hin fahr+los ruder+zurueck setz+ueber
graben: grab buddel buddl schaufel schaufl grab+aus grab+um grab+auf
schwimmen: schwimm tauch bade bad schwimm+raus schwimm+hinueber plansch
springen: spring huepf spring+runter spring+hinunter spring+rein spring+ueber huepf+ueber
singen: sing summ tanz
beten: bet
fluchen: fluch schimpf verfluch
weinen: wein heul schluchz
denken: denk denk+nach ueberleg erinner nachdenk gruebel gruebl besinn denk+zurueck
vergleichen: vergleich
zaehlen: zaehl zaehl+nach zaehl+ab
stuetzen: stuetz trag trag+rein trag+raus fuehr hilf begleit bring rett geleit trag+hoch hilf+auf hilf+hoch bring+mit bring+rein
kombinieren: kombinier vereinig bau bastel bastl fertig konstruier bau+zusammen setz+zusammen bastel+zusammen mach+zusammen stell+her
benutzen: benutz verwend gebrauch benuetz nutz wend+an use probier
machen: mach erzeug
halten: halt
atmen: atme atmen atm hol+luft atme+durch
lachen: lach laechel laechl grins
`;

const VERB_STAMM = {};      // Stamm → { '': Handlung, 'auf': Handlung, … }
const VERB_FORM = new Map();  // getippte Form → [{ stamm, teil }]
const TEILE = new Set();
(() => {
  const formen = (st) => {
    const f = new Set([st, st + 'e', st + 'en', st + 'n', st + 'st', st + 't', st + 'et', st + 'est', st + 'end']);
    if (st.length < 2 || ['look', 'take', 'get', 'drop', 'open', 'close', 'use', 'x', 'l', 'z', 't'].includes(st)) return [st];
    return f;
  };
  const merke = (form, stamm, teil) => { if (!VERB_FORM.has(form)) VERB_FORM.set(form, []); const l = VERB_FORM.get(form); if (!l.some((e) => e.stamm === stamm && e.teil === teil)) l.push({ stamm, teil }); };
  for (const zeile of VERBEN.trim().split('\n')) {
    const [akt, rest] = zeile.split(': ');
    for (const w of rest.split(' ')) {
      const [st, ...t] = w.split('+'); if (t.length > 1) continue;
      const teil = t[0] || '';
      (VERB_STAMM[st] ??= {})[teil] ??= akt;
      if (teil) TEILE.add(teil);
      for (const f of formen(st)) {
        merke(f, st, '');
        if (teil) { merke(teil + f, st, teil); merke(teil + 'zu' + f, st, teil); }
      }
    }
  }
})();

// Wie die Handlung in einer Rückfrage klingt: „Was möchtest du …?“
const FRAGE = {
  untersuchen: 'Was möchtest du dir ansehen?', durchsuchen: 'Was möchtest du durchsuchen?', nehmen: 'Was möchtest du nehmen?', heben: 'Was möchtest du anheben?', hebeln: 'Was möchtest du aufhebeln?', ablegen: 'Was möchtest du ablegen?',
  legen: 'Was möchtest du wohin tun?', geben: 'Was möchtest du hergeben?', zeigen: 'Was möchtest du zeigen?', werfen: 'Was möchtest du werfen?', oeffnen: 'Was möchtest du öffnen?', schliessen: 'Was möchtest du schließen?', anziehen: 'Was möchtest du anziehen?',
  ausziehen: 'Was möchtest du ausziehen?', anzuenden: 'Was möchtest du anzünden?', loeschen: 'Was möchtest du löschen?', schneiden: 'Was möchtest du schneiden?', reissen: 'Was möchtest du zerreißen?', schlagen: 'Wogegen möchtest du schlagen?', binden: 'Was möchtest du festbinden?',
  loesen: 'Was möchtest du lösen?', ziehen: 'Woran möchtest du ziehen?', druecken: 'Was möchtest du schieben?', drehen: 'Was möchtest du drehen?', klettern: 'Wo möchtest du hinauf?', betreten: 'Wohin möchtest du?', lesen: 'Was möchtest du lesen?', essen: 'Was möchtest du essen?', trinken: 'Was möchtest du trinken?',
  fuellen: 'Was möchtest du füllen?', giessen: 'Was möchtest du ausgießen?', putzen: 'Was möchtest du putzen?', trocknen: 'Was möchtest du trocknen?', waermen: 'Was möchtest du wärmen?', fuehlen: 'Was möchtest du anfassen?', streicheln: 'Wen möchtest du streicheln?', umarmen: 'Wen möchtest du umarmen?',
  fuettern: 'Wen möchtest du füttern?', verjagen: 'Wen möchtest du verjagen?', verbinden: 'Was möchtest du verbinden?', flicken: 'Was möchtest du flicken?', stuetzen: 'Wem möchtest du helfen?', kombinieren: 'Was möchtest du zusammenbringen?', benutzen: 'Was möchtest du benutzen?', vergleichen: 'Was möchtest du vergleichen?', zaehlen: 'Was möchtest du zählen?', schreiben: 'Worauf möchtest du schreiben?',
};
const RICHTUNG = {
  n: 'n norden nord noerdlich nordwaerts north', s: 's sueden sued suedlich suedwaerts south', o: 'o osten ost oestlich ostwaerts e east', w: 'w westen west westlich westwaerts',
  hoch: 'hoch hinauf rauf herauf aufwaerts oben nauf u up empor bergauf', runter: 'runter hinunter herunter abwaerts unten hinab herab nunter d down bergab', rein: 'rein hinein herein drinnen nein+ innen', raus: 'raus hinaus heraus draussen aussen naus',
};
const RICHTUNG_NAME = { n: 'Norden', s: 'Süden', o: 'Osten', w: 'Westen', hoch: 'hinauf', runter: 'hinunter', rein: 'hinein', raus: 'hinaus' };
const RI = {}; for (const r in RICHTUNG) for (const w of RICHTUNG[r].split(' ')) RI[w] = r;

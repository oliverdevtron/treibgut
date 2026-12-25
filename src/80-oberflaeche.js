// ── Oberfläche: Text, Eingabe, Tipphilfen, Speichern, Einstellungen. ──
const $ = (s) => document.querySelector(s);
const el = (t, k, txt) => { const e = document.createElement(t); if (k) e.className = k; if (txt !== undefined) e.textContent = txt; return e; };
const Lager = {   // localStorage kann fehlen oder voll sein. Dann spielt man eben ohne.
  lies(k) { try { return JSON.parse(localStorage.getItem('treibgut.' + k)); } catch { return null; } },
  leg(k, w) { try { localStorage.setItem('treibgut.' + k, JSON.stringify(w)); return true; } catch { return false; } },
  weg(k) { try { localStorage.removeItem('treibgut.' + k); } catch { /* gut so */ } },
};
const VOR = { ton: true, groesse: 1, schrift: 'schreib', farbe: 'nacht', tippen: null, fach: '', stufe: 1 };
const Ein = { ...VOR, ...(Lager.lies('einstellungen') || {}) };
const GROESSEN = [.88, 1, 1.15, 1.35, 1.6, 2];
let mitschrift = [], getippt = [], stelle = 0, entwurf = '', gelesen = '';
const log = $('#log'), feld = $('#befehl'), blatt = $('#blatt');
const ruhig = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

function wende() {
  const r = document.documentElement; r.dataset.farbe = Ein.farbe; r.dataset.schrift = Ein.schrift; r.style.setProperty('--groesse', '');
  const grund = parseFloat(getComputedStyle(r).getPropertyValue('--groesse')) || 18; r.style.setProperty('--groesse', (grund * (GROESSEN[Ein.groesse] || 1)).toFixed(2) + 'px');
  Klang.schalte(Ein.ton); const k = $('#k-ton'); k.textContent = Ein.ton ? 'Ton an' : 'Ton aus'; k.setAttribute('aria-pressed', Ein.ton);
  if (G.s) tipphilfen(); Lager.leg('einstellungen', Ein);
}
const tippenAn = () => Ein.tippen ?? matchMedia('(pointer:coarse)').matches;

// ── Ausgabe ──
function bloecke(liste, wohin) {
  for (const x of liste) {
    if (x.a === 'ton') continue;
    wohin.append(x.a === 'o' ? el('h2', '', x.t) : x.a === 'z' ? el('blockquote', '', x.t) : x.a === 'e' ? el('p', 'e', x.t) : el('p', x.a === 'h' || x.a === 'q' ? x.a : '', x.t));
  }
}
function zeige(befehl, liste) {
  const s = el('section'); if (befehl) s.append(el('p', 'b', befehl)); bloecke(liste, s); log.append(s);
  while (log.childElementCount > 250) log.firstElementChild.remove();
  // Der Anfang der neuen Antwort soll zu sehen sein, nicht ihr Ende
  const h = blatt.clientHeight, oben = s.offsetTop - 10; blatt.scrollTo({ top: s.offsetHeight > h - 30 ? oben : blatt.scrollHeight, behavior: ruhig() ? 'auto' : 'smooth' });
  liste.filter((x) => x.a === 'ton').forEach((x) => Klang.spiele(x.t));
}
const merkeText = (liste) => { if (liste.some((x) => x.a === 'o')) gelesen = ''; gelesen += ' ' + norm(liste.filter((x) => x.a !== 'ton').map((x) => x.t).join(' ')); };
const umgebung = () => Klang.ort(wert(ORTE[G.s.ort].laut), G.s.ort === 'stube' && G.s.f.ofen === 'an');
const packe = () => ({ v: 1, wann: Date.now(), ort: wert(ORTE[G.s.ort].name), zug: G.s.zug, stand: stand(), rueck: G.rueck.slice(-12), mitschrift: mitschrift.slice(-1200), gelesen });
function sichere() { return Lager.leg('auto', packe()); }

function sende(text) {
  text = text.trim().slice(0, 200); if (!text) { feld.focus(); return; }
  Klang.start(); if (getippt[getippt.length - 1] !== text) getippt.push(text); stelle = getippt.length; feld.value = '';
  const aus = befehl(text), m = G.meta; merkeText(aus);
  if (aus.length) { mitschrift.push({ b: text, l: aus.filter((x) => x.a !== 'ton') }); zeige(text, aus); }
  umgebung(); tipphilfen(); sichere();
  const tu = { speichern: () => plaetze('speichern'), laden: () => plaetze('laden'), karte: zeigeKarte, protokoll: zeigeProtokoll, einstellungen, neustart: () => frageNeu(), ende: beenden,
    ton: () => { Ein.ton = /\baus\b/.test(norm(text)) ? false : /\ban\b/.test(norm(text)) ? true : !Ein.ton; wende(); melde(Ein.ton ? 'Der Ton ist an.' : 'Der Ton ist aus.', text); } }[m];
  if (tu) tu();
}
const melde = (t, b) => { const l = [{ a: 't', t }]; zeige(b, l); };

// ── Tipphilfen ──
const TIPP_VERBEN = [['Untersuche', 'untersuche '], ['Nimm', 'nimm '], ['Öffne', 'öffne '], ['Lies', 'lies '], ['Benutze …', 'benutze '], ['Binde …', 'binde '], ['Leg ab', 'lege ab '], ['Zieh an', 'ziehe an ']];
const TIPP_SOFORT = [['Schau', 'schau'], ['Inventar', 'inventar'], ['Gedanken', 'gedanken'], ['Horche', 'horche'], ['Warte', 'warte'], ['Rückgängig', 'rückgängig']];
const RICHTUNG_KURZ = { n: 'Norden', s: 'Süden', o: 'Osten', w: 'Westen', hoch: 'Hoch', runter: 'Runter', rein: 'Rein', raus: 'Raus' };
function genannt() {   // nur was im Text vorkam oder was man bei sich hat, damit die Knöpfe nichts verraten
  const w = new Set(gelesen.split(/[^a-z0-9]+/));
  return sichtbar().filter((id) => { const d = DINGE[id]; if (hab(id)) return true; if (d.orte === '*' && !d.lebt) return false; const n = norm(d.name).split(/[ -]/); return [...w].some((x) => n.some((y) => y.length > 2 && istWort(x, y)) || d.W.some((y) => y.length > 3 && istWort(x, y))); });
}
function tipphilfen() {
  const T = $('#tippen'); T.textContent = ''; T.hidden = !tippenAn(); if (T.hidden) return;
  const reihe1 = (k, titel) => { const r = el('div', 'reihe ' + k); r.setAttribute('role', 'group'); r.setAttribute('aria-label', titel); T.append(r); return r; };
  const knopf = (r, name, fn, sag) => { const b = el('button', '', name); b.type = 'button'; if (sag) b.setAttribute('aria-label', sag); b.onclick = fn; r.append(b); };
  if (G.s.ende) { const r = reihe1('', 'Nach dem Ende'); [['Rückgängig', 'rückgängig'], ['Neustart', 'neustart'], ['Protokoll', 'protokoll']].forEach(([n, b]) => knopf(r, n, () => sende(b))); return; }
  if (G.frage) { const r = reihe1('wege', 'Antworten'); if (G.frage.typ === 'janein') ['Ja', 'Nein'].forEach((x) => knopf(r, x, () => sende(x))); else if (G.frage.typ === 'wahl') G.frage.ids.forEach((id) => knopf(r, DINGE[id].name, () => sende(DINGE[id].name))); else if (G.frage.typ === 'zahl') [1, 2, 3, 4, 5].forEach((x) => knopf(r, String(x), () => sende(String(x)))); if (!r.childElementCount) r.remove(); }
  const r1 = reihe1('wege', 'Wege'); wege().filter(([, z]) => !(typeof z === 'object' && z.still)).forEach(([r]) => knopf(r1, RICHTUNG_KURZ[r], () => sende(r), 'Gehe: ' + RICHTUNG_NAME[r])); TIPP_SOFORT.forEach(([n, b]) => knopf(r1, n, () => sende(b)));
  const r2 = reihe1('', 'Verben'); TIPP_VERBEN.forEach(([n, b]) => knopf(r2, n, () => { feld.value = b; stelle = getippt.length; hebeHervor(); }));
  if (da('ragna')) knopf(r2, 'Frage Ragna nach …', () => { feld.value = 'frage Ragna nach '; feld.focus(); });
  const r3 = reihe1('', 'Dinge'); genannt().sort((a, b) => hab(a) - hab(b)).forEach((id) => knopf(r3, DINGE[id].name, () => dingGetippt(id))); if (!r3.childElementCount) r3.remove();
}
const hebeHervor = () => { const r = document.querySelector('#tippen .reihe:last-child'); if (r) r.scrollTo({ left: 0 }); };
function dingGetippt(id) {   // Verb + Ding schickt sofort ab, „benutze“ und „binde“ warten auf das zweite Ding
  const v = feld.value.trim(), n = DINGE[id].name;
  if (!v) return sende('untersuche ' + n);
  if (/^(lege|ziehe) (ab|an)$/.test(v)) { const [a, b] = v.split(' '); return sende(`${a} ${n} ${b}`); }
  if (/^(benutze|binde)$/.test(v)) { feld.value = `${v} ${n} ${v === 'binde' ? 'an' : 'mit'} `; return; }
  sende(`${v} ${n}`);
}

// ── Fenster ──
function fenster(titel, baue) {
  const d = el('dialog'), i = el('div'); d.append(i); const h = el('h2', '', titel); h.id = 'fenstertitel'; d.setAttribute('aria-labelledby', h.id); i.append(h); const u = el('div', 'unten'), z = el('button', 'knopf', 'Schließen'); z.type = 'button'; z.onclick = () => d.close();
  baue(i, d, u); u.append(z); i.append(u); d.addEventListener('close', () => { d.remove(); if ($('dialog')) return; if ($('#start')) $('#start button').focus(); else (tippenAn() && matchMedia('(pointer:coarse)').matches ? blatt : feld).focus(); }); d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); document.body.append(d); d.showModal(); return d;
}
const knopfIn = (u, n, fn, k = 'knopf') => { const b = el('button', k, n); b.type = 'button'; b.onclick = fn; u.append(b); return b; };
function zeigeKarte() {
  const f = fenster('Karte', (i, d) => {
    const k = karte(), m = el('div'); m.id = 'karte'; m.innerHTML = k.svg; i.append(m); m.tabIndex = 0; m.setAttribute('role', 'region'); m.setAttribute('aria-label', 'Karte, verschiebbar'); requestAnimationFrame(() => { const d = m.querySelector('.da'); if (!d) return; const a = d.getBoundingClientRect(), b = m.getBoundingClientRect(); m.scrollLeft += a.left - b.left - (b.width - a.width) / 2; m.scrollTop += a.top - b.top - (b.height - a.height) / 2; });
    const t = el('details'); t.innerHTML = '<summary>Karte in Worten</summary>' + k.text; i.append(t);
    i.append(el('p', 'leise', 'Sie zeigt nur Orte, an denen du warst. Gestrichelt: Dort geht es weiter. Ein Ort lässt sich antippen, um hinzugehen.'));
    m.querySelectorAll('g[data-ort]').forEach((g) => { const f = () => { const o = ORTE[g.dataset.ort]; d.close(); if (g.dataset.ort !== G.s.ort) geheAufKarte(g.dataset.ort, wert(o.name)); }; g.onclick = f; g.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
  });
  f.querySelector('.da')?.focus();
}
function geheAufKarte(id, name) { G.ziel = id; sende('Gehe zu: ' + name); G.ziel = null; }
function zeigeProtokoll() {
  fenster('Protokoll', (i, d, u) => {
    const b = el('div', 'lesen'); b.tabIndex = 0; b.setAttribute('aria-label', 'Mitschrift'); mitschrift.forEach((m) => { if (m.b) b.append(el('p', 'b', '> ' + m.b)); m.l.forEach((x) => b.append(el(x.a === 'o' ? 'h4' : x.a === 'z' ? 'blockquote' : 'p', '', x.t))); }); i.append(b); setTimeout(() => { b.scrollTop = b.scrollHeight; });
    knopfIn(u, 'Als Textdatei sichern', () => { const a = el('a'); a.href = URL.createObjectURL(new Blob([alsText()], { type: 'text/plain;charset=utf-8' })); a.download = 'treibgut-protokoll.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); });
  });
}
const alsText = () => '\ufeffTREIBGUT\r\n\r\n' + mitschrift.map((m) => (m.b ? `> ${m.b}\n` : '') + m.l.map((x) => x.a === 'o' ? `\n== ${x.t} ==` : x.t).join('\n')).join('\n\n').replace(/\n/g, '\r\n');
const datum = (n) => new Date(n).toLocaleString('de-DE', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
function plaetze(art) {
  fenster(art === 'laden' ? 'Spiel laden' : 'Spiel speichern', (i, d) => {
    if (art === 'speichern') i.append(el('p', 'leise', 'Das Spiel sichert sich nach jedem Zug von selbst. Hier kannst du zusätzlich Stände aufheben, zu denen du zurückkehren möchtest.'));
    for (let n = 1; n <= 5; n++) {
      const s = Lager.lies('stand' + n), z = el('div', 'zeile'); z.append(el('span', '', `Platz ${n}`), el('span', 'leise', s ? `${s.ort}, Zug ${s.zug}, ${datum(s.wann)}` : 'frei'));
      if (art === 'speichern') knopfIn(z, s ? 'Überschreiben' : 'Speichern', () => { const ok = Lager.leg('stand' + n, packe()); d.close(); melde(ok ? `Gespeichert auf Platz ${n}.` : 'Speichern hat nicht geklappt. Der Browser gibt keinen Platz her.'); });
      else if (s) knopfIn(z, 'Laden', () => { d.close(); ladeGewaehlt(s); }, 'haupt'); if (s) knopfIn(z, 'Löschen', (e) => { const k = e.currentTarget; if (k.dataset.ja) { Lager.weg('stand' + n); d.close(); plaetze(art); } else { k.dataset.ja = 1; k.textContent = 'Wirklich löschen?'; } });
      i.append(z);
    }
    i.append(el('p', 'leise', 'Als Datei kannst du einen Stand auf ein anderes Gerät mitnehmen.')); const z = el('div', 'zeile');
    if (art === 'speichern') knopfIn(z, 'Als Datei sichern', () => { const a = el('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(packe())], { type: 'application/json' })); a.download = 'treibgut-spielstand.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); });
    else { const f = el('input'); f.type = 'file'; f.accept = '.json,application/json'; f.setAttribute('aria-label', 'Spielstand-Datei öffnen'); f.onchange = async () => { try { const s = JSON.parse(await f.files[0].text()); pruefeStand(s); d.close(); ladeGewaehlt(s); } catch { d.close(); ladefehler('Diese Datei ist kein Spielstand von TREIBGUT.'); } }; z.append(f); }
    i.append(z);
  });
}
function pruefeStand(s) { const x = JSON.parse(s.stand); if (x.v !== 1 || !ORTE[x.ort] || typeof x.o !== 'object' || typeof x.f !== 'object' || !Array.isArray(s.mitschrift)) throw new Error('kein Spielstand'); }
const ladefehler = (t) => $('#start') ? fenster('Laden', (i) => i.append(el('p', '', t))) : melde(t);
function ladeGewaehlt(s) {   // Von der Startseite aus beginnt das Spiel erst, wenn wirklich ein brauchbarer Stand gewählt ist
  try { pruefeStand(s); } catch { ladefehler('Dieser Spielstand lässt sich nicht lesen.'); return; }
  if ($('#start')) insSpiel(() => lade(s)); else lade(s);
}
function lade(s, still) {
  try { pruefeStand(s); } catch { melde('Dieser Spielstand lässt sich nicht lesen.'); return false; }
  setze(s.stand); G.rueck = Array.isArray(s.rueck) ? s.rueck.slice() : []; G.aufgabe = null; G.letzter = null; mitschrift = s.mitschrift.slice(); gelesen = s.gelesen || '';
  log.textContent = ''; const alt = mitschrift.slice(-4); log.setAttribute('aria-live', 'off'); alt.forEach((m) => zeige(m.b, m.l)); setTimeout(() => log.setAttribute('aria-live', 'polite'), 300);
  if (!still) melde(`Geladen: ${s.ort}, Zug ${s.zug}. (SCHAU zeigt, wo du bist.)`); umgebung(); tipphilfen(); sichere(); setTimeout(() => { blatt.scrollTop = blatt.scrollHeight; }); return true;
}
function frageNeu(los = beginneSpiel) { fenster('Neu beginnen?', (i, d, u) => { i.append(el('p', '', 'Der laufende Durchgang geht dabei verloren, gespeicherte Plätze bleiben.')); knopfIn(u, 'Neu beginnen', () => { d.close(); los(); }, 'haupt'); }); }
function beenden() { sichere(); melde('Du kannst das Fenster einfach schließen. Beim nächsten Mal geht es genau hier weiter.'); }

// ── Einstellungen, auch auf der Startseite verwendet ──
function wahl(wo, name, werte, jetzt, fn) { const z = el('div', 'zeile'), l = el('label', '', name), s = el('select'); s.id = 'w' + Math.random().toString(36).slice(2); l.htmlFor = s.id; werte.forEach(([w, n]) => { const o = el('option', '', n); o.value = w; s.append(o); }); s.value = String(jetzt); s.onchange = () => fn(s.value); z.append(l, s); wo.append(z); return s; }
function haken(wo, name, jetzt, fn) { const z = el('div', 'zeile'), l = el('label'), h = el('input'); h.type = 'checkbox'; h.checked = jetzt; h.onchange = () => fn(h.checked); l.append(h, ' ' + name); z.append(l); wo.append(z); return h; }
function darstellung(wo) {
  haken(wo, 'Klang (Wind, Wasser, Holz)', Ein.ton, (x) => { Ein.ton = x; wende(); });
  wahl(wo, 'Schriftgröße', [[0, 'klein'], [1, 'normal'], [2, 'größer'], [3, 'groß'], [4, 'sehr groß'], [5, 'riesig']], Ein.groesse, (x) => { Ein.groesse = +x; wende(); });
  wahl(wo, 'Schriftart', [['schreib', 'Schreibmaschine'], ['buch', 'Buch'], ['klar', 'schlicht']], Ein.schrift, (x) => { Ein.schrift = x; wende(); });
  wahl(wo, 'Farben', [['nacht', 'Nacht'], ['papier', 'Papier'], ['kontrast', 'starker Kontrast']], Ein.farbe, (x) => { Ein.farbe = x; wende(); });
}
function hinweisWahl(wo, jetzt, fn) {
  wo.append(el('p', 'leise', 'Wer feststeckt, tippt HINWEIS und bekommt erst einen kleinen Anstoß, dann mehr, dann die Lösung. Wer nie fragt, merkt davon nichts. Auf Wunsch kostet jeder Hinweis eine kleine Schulaufgabe. Das lässt sich jederzeit ändern.'));
  wahl(wo, 'Ein Hinweis kostet', [['', 'nichts'], ['mathe', 'eine Matheaufgabe'], ['englisch', 'eine Englischaufgabe'], ['spanisch', 'eine Spanischaufgabe'], ['gemischt', 'eine Aufgabe, gemischt']], jetzt ? jetzt.fach : '', (x) => { Ein.fach = x; fn(); });
  wahl(wo, 'Schwierigkeit', [[1, 'leicht, etwa ab acht'], [2, 'schwerer, etwa ab elf']], Ein.stufe, (x) => { Ein.stufe = +x; fn(); });
}
const aufgabenWahl = () => Ein.fach ? { fach: Ein.fach, stufe: Ein.stufe } : null;
function einstellungen() {
  fenster('Menü', (i, d, u) => {
    const z = el('div', 'zeile'); [['Speichern', () => plaetze('speichern')], ['Laden', () => plaetze('laden')], ['Hilfe', () => sende('hilfe')], ['Neu beginnen', () => frageNeu()]].forEach(([n, f]) => knopfIn(z, n, () => { d.close(); f(); })); i.append(z);
    i.append(el('h3', '', 'Darstellung')); darstellung(i); haken(i, 'Tipphilfen unter der Eingabe', tippenAn(), (x) => { Ein.tippen = x; wende(); });
    const h = el('details'); h.append(el('summary', '', 'Hinweise')); hinweisWahl(h, G.s.opt.aufgaben, () => { G.s.opt.aufgaben = aufgabenWahl(); Lager.leg('einstellungen', Ein); sichere(); }); i.append(h);
  });
}

// ── Anfang ──
function beginneSpiel() { mitschrift = []; getippt = []; stelle = 0; gelesen = ''; log.textContent = ''; const l = neu({ aufgaben: aufgabenWahl() }); G.aufgabe = null; merkeText(l); mitschrift.push({ b: '', l }); zeige('', l); blatt.scrollTop = 0; umgebung(); tipphilfen(); sichere(); }
function insSpiel(fn) { $('#start')?.remove(); $('#spiel').inert = false; fn(); if (!matchMedia('(pointer:coarse)').matches) feld.focus(); else blatt.focus(); }
function startseite() {
  const auto = Lager.lies('auto'), s = el('div'); s.id = 'start'; const i = el('div'); s.append(i); i.append(el('h1', '', 'TREIBGUT'), el('p', 'unter', 'Ein Textadventure. Am besten abends.'));
  const u = el('div', 'unten'); let kann = false; try { if (auto) { pruefeStand(auto); kann = !JSON.parse(auto.stand).ende; } } catch { /* unbrauchbar: neu anfangen */ }
  if (kann) knopfIn(u, `Weiterspielen (${auto.ort})`, () => { Klang.start(); insSpiel(() => lade(auto, true)); }, 'haupt');
  const beginne = () => { Klang.start(); Klang.leiser(.9); s.hidden = true; const los = () => { insSpiel(beginneSpiel); document.body.classList.add('kommt'); setTimeout(() => document.body.classList.remove('kommt'), 5200); };
    if (ruhig()) los(); else { Klang.vorhang(true); Vorspann.spiele(() => { Klang.vorhang(false); los(); }); } };
  knopfIn(u, kann ? 'Neu beginnen' : 'Beginnen', () => kann ? frageNeu(beginne) : beginne(), kann ? 'knopf' : 'haupt');
  if ([1, 2, 3, 4, 5].some((n) => Lager.lies('stand' + n))) knopfIn(u, 'Laden', () => plaetze('laden')); i.append(u);
  const d = el('details'); d.append(el('summary', '', 'Klang und Schrift')); darstellung(d); i.append(d);
  const h = el('details'); h.append(el('summary', '', 'Falls du einmal feststeckst')); hinweisWahl(h, aufgabenWahl(), () => Lager.leg('einstellungen', Ein)); i.append(h);
  i.append(el('p', 'leise', 'Du schreibst, was du tun willst, in deinen eigenen Worten. Es gibt keinen plötzlichen Tod und keine Sackgasse. Zwei, drei Stunden darf es dauern, und es merkt sich alles.')); document.body.append(s); u.querySelector('button').focus();
}

$('#eingabe').addEventListener('submit', (e) => { e.preventDefault(); sende(feld.value); });
feld.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { if (!getippt.length) return; e.preventDefault(); if (stelle === getippt.length) entwurf = feld.value; stelle = Math.max(0, Math.min(getippt.length, stelle + (e.key === 'ArrowUp' ? -1 : 1))); feld.value = stelle === getippt.length ? entwurf : getippt[stelle]; setTimeout(() => feld.setSelectionRange(999, 999)); }
  if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); blatt.scrollBy({ top: (e.key === 'PageUp' ? -.85 : .85) * blatt.clientHeight }); }
  if (e.key === 'Escape') feld.value = '';
});
// Einfach lostippen, egal wo der Fokus gerade ist
addEventListener('keydown', (e) => { if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && !$('dialog') && !$('#start') && !$('#buehne') && !/INPUT|SELECT|BUTTON|TEXTAREA|SUMMARY/.test(document.activeElement.tagName)) feld.focus(); });
$('#k-karte').onclick = zeigeKarte; $('#k-protokoll').onclick = zeigeProtokoll; $('#k-menue').onclick = einstellungen; $('#k-ton').onclick = () => { Ein.ton = !Ein.ton; wende(); if (Ein.ton) Klang.start(); };
document.addEventListener('visibilitychange', () => document.hidden ? Klang.schliesse() : Klang.wach());
if (typeof visualViewport !== 'undefined' && visualViewport) visualViewport.addEventListener('resize', () => { if (document.activeElement === feld) blatt.scrollTop = blatt.scrollHeight; });
addEventListener('resize', () => { clearTimeout(wende.t); wende.t = setTimeout(wende, 200); });
wende(); startseite();
if (globalThis.__TREIBGUT_TEST) Object.assign(globalThis.__TREIBGUT_TEST, { G, sende, Vorspann, Klang, karte, lade, packe });

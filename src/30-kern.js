// ── Kern: Zustand, Dinge, Orte, Regeln, Zugablauf. Läuft ohne Browser. ──

const G = { s: null, aus: [], rueck: [], frage: null, meta: null };
const DINGE = {}, ORTE = {}, REGELN = {}, KOMB = {}, TAKTE = [], STANDARD = {};
const F = () => G.s.f;                                   // Merker der Geschichte

// Bauen der Welt
const ding = (id, d) => { d.id = id; d.tu ??= {}; DINGE[id] = d; return d; };
// Kulisse: feste Dinge an einem oder mehreren Orten. S(orte, id, Name, Geschlecht, Wörter, Text, Zusatz)
const S = (orte, id, name, g, w, text, z = {}) => ding(id, { name, g, w, text, orte: orte === '*' ? '*' : [].concat(orte), kulisse: true, ...z });
const ort = (id, o) => { o.id = id; ORTE[id] = o; return o; };
const regel = (akte, o, q, fn) => akte.split(' ').forEach((a) => (REGELN[a] ??= []).push({ o, q, fn }));
const komb = (a, b, fn) => { for (const x of [].concat(a)) for (const y of [].concat(b)) { KOMB[x + '|' + y] = (p) => fn(p, x, y); KOMB[y + '|' + x] = (p) => fn(p, x, y); } };
const takt = (fn) => TAKTE.push(fn);

// Ausgabe
const sag = (t) => { if (t) for (const a of String(t).trim().split(/\n\s*\n/)) G.aus.push({ a: 't', t: a.replace(/\s*\n\s*| {2,}/g, ' ').trim() }); return true; };
const zitat = (t) => { G.aus.push({ a: 'z', t: t.trim().split('\n').map((x) => x.trim()).join('\n') }); return true; };
const der = (id) => mitArtikel(DINGE[id], 'der', 'nom'), den = (id) => mitArtikel(DINGE[id], 'der', 'akk'), dem = (id) => mitArtikel(DINGE[id], 'der', 'dat');
const etwas = (id, fall) => DINGE[id].menge ? 'etwas ' + DINGE[id].name : mitArtikel(DINGE[id], 'ein', fall), ein = (id) => etwas(id, 'nom'), einen = (id) => etwas(id, 'akk'), keinen = (id) => mitArtikel(DINGE[id], 'kein', 'akk');
const er = (id) => PRON[DINGE[id].g][0], ihn = (id) => PRON[DINGE[id].g][1];
const ist = (id) => DINGE[id].g === 'p' ? 'sind' : 'ist';
const wert = (x, ...a) => typeof x === 'function' ? x(...a) : x;

// Wo ist was?
const wo = (id) => G.s.o[id];
const hab = (id) => wo(id) === 'inv' || wo(id) === 'an';
const lege = (id, o) => { G.s.o[id] = o; if (o === 'inv' || o === 'an') G.s.bewegt[id] = 1; };
const bewegt = (id) => { G.s.bewegt[id] = 1; };
const drin = () => !!wert(ORTE[G.s.ort].drin);
const hell = () => !wert(ORTE[G.s.ort].dunkel) || licht();
const hier = (id) => {                                   // liegt oder steht am aktuellen Ort (nicht getragen)
  const d = DINGE[id], s = G.s;
  if (d.wenn && !d.wenn()) return false;
  if (d.orte) return d.orte === '*' || d.orte.includes(s.ort) || (d.auch && d.auch().includes(s.ort));
  const l = s.o[id]; if (!l) return false; if (l === s.ort) return true;
  const c = DINGE[l]; return !!c && (hier(l) || hab(l)) && (!c.behaelter || !!wert(c.offen));
};
// Was man selbst im Dunkeln abgelegt hat, findet man mit den Händen wieder
const tastbar = (id) => !!DINGE[id].nimm && wo(id) === G.s.ort && !!G.s.bewegt[id];
const da = (id) => hab(id) || (hell() || DINGE[id].blind ? hier(id) : tastbar(id)) || (!!DINGE[wo(id)] && hab(wo(id)) && !!wert(DINGE[wo(id)].offen));
const sichtbar = () => Object.keys(DINGE).filter(da);
const inventar = () => Object.keys(G.s.o).filter((id) => wo(id) === 'inv');
const getragen = () => Object.keys(G.s.o).filter((id) => wo(id) === 'an');
const merk = (id) => { const g = DINGE[id].g; G.s.letzte[g] = id; G.s.letzte.x = id; };

Object.assign(Sicht, { dinge: DINGE, sichtbar, orte: ORTE,
  vorzug(a, id) { const d = DINGE[id]; let v = 0;
    if (d.tu[a]) v += 3;
    if (a === 'nehmen') v += d.nimm ? (hab(id) ? 1 : 4) : 0;
    else if (['ablegen', 'legen', 'geben', 'zeigen', 'werfen', 'benutzen', 'kombinieren'].includes(a)) v += hab(id) ? 4 : d.nimm ? 2 : 0;
    else if (a === 'anziehen') v += d.kleidung ? 4 : 0; else if (a === 'lesen') v += d.lies ? 5 : 0;
    if ((REGELN[a] || []).some((r) => r.o === id)) v += 3;
    if (id === 'kiesel' && ['werfen', 'legen', 'ablegen', 'klopfen', 'schlagen'].includes(a)) v += 1;   // den Feuerstein wirft man nicht weg
    if (d.orte === '*') v -= 1;
    if (G.s.letzte.x === id) v += .5;
    return v; } });

// Ausgänge: id oder { zu: 'Warum nicht' }
function ausgang(r, o = G.s.ort) { const e = ORTE[o].wege[r]; return e === undefined ? null : wert(e); }
const wege = (o = G.s.ort) => Object.keys(ORTE[o].wege).map((r) => [r, ausgang(r, o)]).filter((x) => x[1]);

function beschreibe(kurz) {
  const s = G.s, o = ORTE[s.ort];
  G.aus.push({ a: 'o', t: wert(o.name) });
  if (!hell()) { sag(o.dunkelText || 'Hier ist es so dunkel, dass es keinen Unterschied macht, ob du die Augen zu hast. Zurück findest du. Weiter nur mit Licht.'); const t = Object.keys(s.o).filter(tastbar); if (t.length) sag(`Mit den Händen ertastest du ${reihe(t.map(einen))}.`); return; }
  sag(kurz && o.kurz ? wert(o.kurz) : wert(o.text));
  s.gesehen[s.ort] = 1;
  const frei = Object.keys(s.o).filter((id) => s.o[id] === s.ort && !(DINGE[id].stumm && !s.bewegt[id]) && !(DINGE[id].wenn && !DINGE[id].wenn()));
  frei.filter((id) => DINGE[id].liegt && !s.bewegt[id]).forEach((id) => sag(wert(DINGE[id].liegt)));
  const rest = frei.filter((id) => !(DINGE[id].liegt && !s.bewegt[id]));
  if (rest.length) sag(`${rest.length > 1 || DINGE[rest[0]].g === 'p' ? 'Hier liegen' : 'Hier liegt'} ${reihe(rest.map(ein))}.`);
  if (o.nach) sag(o.nach());
}

// ── Vom Satz zur Handlung ──
const zugfrei = new Set(['inventar', 'umsehenKurz', 'meta', 'denken', 'info']);
const mehrdeutig = (p, feld, ids) => { G.frage = { typ: 'wahl', p, feld, ids }; sag(`Meinst du ${reihe(ids.map(den), 'oder')}?`); return false; };

function loesePron(pr) {
  const l = G.s.letzte, ok = (id) => id && DINGE[id] && da(id);
  if (pr === 'alles') return ok(l.x) ? l.x : null;
  for (const g of pr) if (ok(l[g])) return l[g];
  if (pr.includes('f') && da('ragna')) return 'ragna';
  return ok(l.x) ? l.x : null;
}
// Eine Gruppe auflösen. Rückgabe: Liste von ids oder null (Meldung schon ausgegeben)
const UNSINN = new Set('streifen stueck stuecke zwei teile haelften haelfte hand haende richtung weg pfad moment weile zeit luft hilfe ruhe platz seite ding dinge sachen zeug'.split(' '));
function gruppe(g, p, feld) {
  if (g.pron) { const id = loesePron(g.pron); if (id) return [id]; sag('Worauf beziehst du dich? Sag es noch einmal mit dem ganzen Wort.'); return null; }
  const r = finde(g.t, p.a);
  if (r.ids && r.ids.length > 1 && feld === 'q' && p.o && p.o[0]) { const k = r.ids.filter((id) => KOMB[p.o[0] + '|' + id]); if (k.length) r.ids = k; }
  if (r.ids) { if (r.ids.length > 1) { mehrdeutig(p, feld, r.ids); return null; } g.rest = r.rest; return r.ids; }
  if (g.t.every((w) => UNSINN.has(w))) return [];
  if (r.unbekannt) sag(waehle([`Mit „${zeigeWort(r.unbekannt)}“ kann ich hier nichts anfangen. Vielleicht heißt es anders, oder es ist nicht wichtig.`, `„${gross(zeigeWort(r.unbekannt))}“ entdeckst du hier nicht. SCHAU zeigt dir, was da ist.`]));
  else sag(hell() ? waehle(['Davon ist hier nichts zu sehen.', 'Das ist nicht hier.', 'Du siehst dich danach um, aber hier ist es nicht.']) : 'Dafür ist es zu dunkel.');
  return null;
}
let ROH = '';
const zeigeWort = (w) => { const f = ROH.split(/[^\p{L}\p{N}]+/u).find((x) => norm(x) === w); return f || w; };
const waehle = (l) => l[(G.s.zug * 7 + G.s.wahl++) % l.length];

const NEBENBEI = new Set(['horchen', 'warten', 'singen', 'beten', 'weinen', 'lachen', 'fluchen', 'denken', 'atmen', 'verlassen', 'schreiben', 'laeuten', 'klopfen', 'pfeifen', 'winken', 'umsehen', 'graben']);
function verstehe(p) {   // füllt p.o, p.q, p.prep, p.thema; liefert false bei Fehler
  const g = p.g.gruppen;
  p.o = []; p.q = null; p.prep = null;
  // Hier ist ein Ding nur Beiwerk: „lausche dem Klopfen“, „warte eine Weile“, „singe ein Lied“
  if (NEBENBEI.has(p.a)) for (const x of [...g]) if (!x.pron && !x.alles && !finde(x.t).ids || p.a === 'warten') g.splice(g.indexOf(x), 1);
  const bloss = g.filter((x) => !x.prep), vorn = g.filter((x) => x.prep && x.prep !== 'ausser');
  if (['fragen', 'sprechen', 'erzaehlen', 'sagen', 'rufen', 'antworten', 'danken', 'entschuldigen'].includes(p.a)) {
    p.thema = p.roh; for (const x of g) if (!p.o.length && x.t.length) { const r = finde(x.t); if (r.ids && r.ids.length === 1 && DINGE[r.ids[0]].lebt) { p.o = r.ids; p.partner = x; } }
    if (!p.o.length && g.some((x) => x.pron)) { const l = Object.keys(DINGE).find((id) => DINGE[id].lebt && da(id)); if (l) p.o = [l]; }
    p.themen = g.filter((x) => x !== p.partner).flatMap((x) => x.t); return true;
  }
  if (p.a === 'rudern') return true;
  if (g.some((x) => x.alles)) {
    const aus = g.filter((x) => x.prep === 'ausser').flatMap((x) => (finde(x.t).ids || []));
    let l = p.a === 'nehmen' ? sichtbar().filter((id) => DINGE[id].nimm && !hab(id) && (!DINGE[wo(id)] || wert(DINGE[wo(id)].offen))) : ['ablegen', 'legen', 'werfen'].includes(p.a) ? inventar() : null;
    if (!l) { if (p.a === 'untersuchen' || p.a === 'schauen') { p.a = 'umsehen'; return true; } sag('Eins nach dem anderen. Nenn mir, was du meinst.'); return false; }
    l = l.filter((x) => !aus.includes(x)); if (!l.length) { sag(p.a === 'nehmen' ? 'Hier liegt nichts mehr, was du mitnehmen könntest.' : 'Du hast nichts bei dir, was du ablegen könntest.'); return false; }
    p.o = l; const z = vorn.find((x) => x.t.length); if (z && p.a !== 'nehmen') { const r = gruppe(z, p, 'q'); if (!r) return false; p.q = r[0] || null; p.prep = z.prep; } p.viele = true; return true;
  }
  const kette = (start, liste) => { const r = []; for (let i = liste.indexOf(start); i < liste.length; i++) { const ids = gruppe(liste[i], p, 'o'); if (!ids) return null; r.push(...ids); if (!liste[i].und) { p.n = i; break; } } return r; };
  let hq = null;
  if (bloss.length) {
    const r = kette(bloss[0], bloss); if (!r) return false; p.o = r;
    const z = bloss[(p.n ?? 0) + 1];
    // zweites Ding ohne Präposition („gib ragna brief“) oder Rest hinter dem ersten
    const g2 = z || (g[0].rest && g[0].rest.length ? { t: g[0].rest } : null);
    if (g2 && ['geben', 'zeigen', 'fuettern', 'werfen', 'verbinden', 'waermen', 'anziehen', 'putzen'].includes(p.a)) { const r2 = gruppe(g2, p, 'q'); if (!r2) return false; hq = r2[0] || null; }
  }
  if (vorn.length) {
    const z = vorn[0];
    if (!p.o.length) { const r = kette(z, vorn); if (!r) return false; p.o = r; p.prep = z.prep; const z2 = vorn[vorn.indexOf(z) + 1]; if (z2 && !z.und) { const f = finde(z2.t || []); if (f.ids && f.ids.length === 1) p.q = f.ids[0]; } }
    else { if (['nehmen', 'loesen', 'schneiden', 'reissen'].includes(p.a) && ['aus', 'von', 'in', 'auf', 'an'].includes(z.prep)) { const f = z.t.length ? finde(z.t) : {}; if (f.ids && f.ids.length === 1 && !(p.a === 'nehmen' && z.prep !== 'aus')) p.q = f.ids[0]; const m = vorn.find((x) => x.prep === 'mit'); if (m) { const r = gruppe(m, p, 'q'); if (!r) return false; p.q = r[0] || p.q; } if (p.a === 'nehmen' && !m) p.q = null; }
      else { const r = gruppe(z, p, 'q'); if (!r) return false; p.q = r[0] || null; p.prep = z.prep; } }
  }
  if (hq) { p.q ??= hq; }
  if (p.q && p.o.length === 1 && p.q === p.o[0]) p.q = null;
  if (['geben', 'zeigen', 'fuettern'].includes(p.a) && p.o.length === 1 && p.q && DINGE[p.o[0]].lebt && !DINGE[p.q].lebt) [p.o, p.q] = [[p.q], p.o[0]];
  return true;
}

function tuEs(a, o, q, p) {   // eine Handlung an einem Ding. true = Zug verbraucht, false = nicht
  const pp = { ...p, a, o, q };
  // Das eigene Licht lässt niemand unter der Erde liegen. So kann es dort auch nicht verloren gehen.
  if (['ablegen', 'legen', 'werfen', 'geben'].includes(a) && ['fackel', 'sturmlaterne'].includes(o) && hab(o) && wert(ORTE[G.s.ort].dunkel) && !(q && KOMB[o + '|' + q])) { sag(`${gross(den(o))} gibst du hier unten nicht aus der Hand.`); return false; }
  const aus = (r) => typeof r === 'string' ? (sag(r), true) : r;
  for (const r of (ORTE[G.s.ort].regeln || {})[a] ? [ORTE[G.s.ort].regeln[a]] : []) { const e = r(pp); if (e !== undefined && e !== null) return aus(e); }
  for (const r of REGELN[a] || []) {
    const mo = r.o === '*' || r.o === o || (Array.isArray(r.o) && r.o.includes(o)) || (r.o === null && !o);
    const mq = r.q === undefined || r.q === '*' || r.q === q || (Array.isArray(r.q) && r.q.includes(q)) || (r.q === null && !q);
    if (mo && mq) { const e = r.fn(pp); if (e !== undefined && e !== null) return aus(e); }
  }
  if (o && q && PAARIG.has(a) && KOMB[o + '|' + q]) { const e = KOMB[o + '|' + q](pp); if (e !== undefined && e !== null) return aus(e); }
  if (o && DINGE[o].tu[a] !== undefined) { const e = wert(DINGE[o].tu[a], pp); if (e !== undefined && e !== null) return aus(e); }
  const st = STANDARD[a]; if (!st) return aus('Das bringt hier nichts.');
  return aus(wert(st, pp)) ?? true;
}

function handle(p) {   // p aus lies(); liefert true, wenn Zeit vergeht
  G.spur = p.meta ? 'meta ' + p.meta : p.meld ? '?' : '';   // was verstanden wurde, für die Tests
  if (p.meta) { G.meta = p.meta; return META[p.meta] ? META[p.meta](p) : false; }
  if (p.meld === 'leer') { sag('Was möchtest du tun?'); return false; }
  if (p.meld === 'verb') { sag(unverstanden(p.wort)); return false; }
  if (p.nurDing) {
    const r = finde(p.nurDing); if (!r.ids) { const z = ortVon(p.nurDing); if (z) { G.spur = 'geheZu ' + z; return geheZu(z); } sag(r.unbekannt ? unverstanden(r.unbekannt) : 'Davon ist hier nichts zu sehen.'); return false; }
    if (r.ids.length > 1) return mehrdeutig({ a: 'untersuchen', g: { gruppen: [{ t: p.nurDing }], teile: [] } }, 'o', r.ids);
    merk(r.ids[0]); G.spur = 'untersuchen ' + r.ids[0]; return tuEs('untersuchen', r.ids[0], null, p);
  }
  // „geh zur Hütte“, „steig auf den Dachboden“: ein Ort, den man schon kennt
  if (!p.o && ['gehen', 'betreten', 'klettern'].includes(p.a)) { const x = p.g.gruppen.find((y) => y.t && y.t.length); if (x && !finde(x.t).ids) { const z = ortVon(x.t); if (z) { G.spur = 'geheZu ' + z; return geheZu(z); } } }
  if (!p.o) if (!verstehe(p)) return false;
  // Umdeutungen, die vom Satzbau abhängen
  const vp = p.g && p.g.gruppen.find((x) => x.prep), prep = p.prep || (vp && vp.prep);
  if (p.a === 'schauen') p.a = !p.o.length ? 'umsehen' : ['in', 'unter', 'hinter', 'zwischen', 'neben'].includes(prep) ? 'durchsuchen' : 'untersuchen';
  if (p.a === 'legen' && !p.q) p.a = p.prep && p.o.length ? 'setzen' : 'ablegen';
  if (p.a === 'setzen' && p.o.length && (p.q || DINGE[p.o[0]].nimm)) p.a = p.q ? 'legen' : 'ablegen';
  if (p.a === 'fuehlen' && p.q) p.a = 'legen';   // „streich Teer auf das Loch“
  if (['ablegen', 'legen'].includes(p.a) && p.o[0] === 'dingi' && (!p.q || p.q === 'meer')) p.a = 'druecken';
  if (p.a === 'gehen' && p.dir && p.o.length) { if (ausgang(p.dir)) p.o = []; else p.a = 'betreten'; }
  if (p.a === 'gehen' && !p.dir && p.o.length) p.a = 'betreten';
  if (['klettern', 'druecken'].includes(p.a) && p.dir && !p.o.length) p.a = 'gehen';
  if (p.a === 'horchen' && prep === 'an') p.o = p.o || [];
  if (p.a === 'machen') p.a = p.o.length ? 'benutzen' : 'machen';
  p.prep = prep || null;
  p.o.forEach(merk); if (p.q && !p.o.length) merk(p.q);
  if (!p.o.length) {
    if (p.a === 'gehen') return p.dir ? (G.spur = 'gehen ' + p.dir, geh(p.dir)) : (sag('Wohin? Du kannst eine Himmelsrichtung nennen oder einen Ort, den du schon kennst.'), G.frage = { typ: 'ding', p: { ...p, a: 'betreten' } }, false);
    if (FRAGE[p.a] && !OHNE_OBJEKT.has(p.a) && !(REGELN[p.a] || []).some((r) => r.o === null && r.immer)) {
      // Nur ein einziges Ding kommt in Frage? Dann nicht nachfragen.
      const l = EINZIG[p.a] ? sichtbar().filter(EINZIG[p.a]) : [];
      if (l.length === 1) { p.o = l; merk(l[0]); } else { sag(FRAGE[p.a]); G.frage = { typ: 'ding', p }; return false; }
    }
  }
  if (p.o.length > 1 && !p.q && ['kombinieren', 'verbinden', 'binden', 'vergleichen', 'reissen'].includes(p.a) && p.o.length === 2) { p.q = p.o[1]; p.o = [p.o[0]]; }
  G.spur = [p.a, p.o.join('+'), p.q ? '/ ' + p.q : ''].filter(Boolean).join(' ');
  if (p.o.length <= 1) return tuEs(p.a, p.o[0] || null, p.q, p) !== false;
  let zeit = false;
  for (const id of p.o) { if (!da(id)) continue; const n = G.aus.length; zeit = tuEs(p.a, id, p.q, { ...p, viele: true }) !== false || zeit; const b = G.aus.slice(n); if (b.length) { G.aus.length = n; G.aus.push({ a: 't', t: `${gross(DINGE[id].name)}: ${b.map((x) => x.t).join(' ')}` }); } if (G.s.ende || p.a === 'nehmen' && wo(id) === 'nest') break; }   // die Möwe sagt es nur einmal
  return zeit;
}
const OHNE_OBJEKT = new Set(['schreiben', 'waermen', 'trinken', 'essen', 'putzen', 'trocknen', 'klettern', 'verbinden', 'fuehlen', 'stuetzen', 'flicken', 'zaehlen', 'binden', 'loesen']);
const EINZIG = {
  oeffnen: (id) => !!DINGE[id].tu.oeffnen && !hab(id), schliessen: (id) => !!DINGE[id].tu.schliessen, umarmen: (id) => DINGE[id].lebt, fuettern: (id) => DINGE[id].lebt, streicheln: (id) => DINGE[id].lebt, verjagen: (id) => DINGE[id].lebt,
  lesen: (id) => !!DINGE[id].lies, anziehen: (id) => !!DINGE[id].kleidung && wo(id) !== 'an', nehmen: (id) => !!DINGE[id].nimm && !hab(id), anzuenden: (id) => !!DINGE[id].zuendbar && hab(id),
};

const unverstanden = (w) => { const z = zeigeWort(w); return waehle([
  `„${gross(z)}“ habe ich nicht verstanden. Sätze wie „nimm den Stein“, „schau unter das Bett“ oder „geh nach Norden“ gehen immer.`,
  `Das war mir zu verschlungen. Versuch es kürzer: ein Verb, ein Ding, vielleicht ein zweites. Etwa „lege den Stein auf den Tisch“.`,
  `„${gross(z)}“ kenne ich nicht. Vielleicht geht es mit einem anderen Wort?`,
  `Ich bin nicht sicher, was du vorhast. SCHAU zeigt dir die Umgebung, GEDANKEN sammelt, was du weißt.`]); };

// ── Wege ──
function ortVon(t) { const w = t.filter((x) => !['alt', 'alte', 'alten'].includes(x)); let b = null; for (const id in ORTE) { const o = ORTE[id]; if (!G.s.gesehen[id]) continue; const W = norm(wert(o.name) + ' ' + (o.w || '')).split(/[\s-]+/); if (w.every((x) => W.some((y) => istWort(x, y)))) { b = id; if ((o.w || '').split(' ').some((y) => istWort(w[0], norm(y)))) return id; } } return b; }
function route(ziel) {
  const s = G.s, von = { [s.ort]: null }, q = [s.ort];
  while (q.length) { const o = q.shift(); if (o === ziel) break; for (const [r, z] of wege(o)) if (typeof z === 'string' && !(z in von) && (s.gesehen[z] || z === ziel)) { von[z] = [o, r]; q.push(z); } }
  if (!(ziel in von)) return null; const w = []; for (let x = ziel; von[x]; x = von[x][0]) w.unshift(von[x][1]); return w;
}
function geheZu(ziel) {
  if (ziel === G.s.ort) { sag('Da bist du schon.'); return false; }
  const w = route(ziel); if (!w) { sag('Dorthin kommst du von hier aus gerade nicht.'); return false; }
  const n = G.aus.length;
  for (let i = 0; i < w.length; i++) {
    const vor = G.s.ort, a = G.aus.length; geh(w[i], i < w.length - 1);
    if (G.s.ort === vor || G.s.ende) return true;
    if (i < w.length - 1) { const x = G.aus.length; zugEnde(); if (G.aus.length > x || G.frage || G.s.ort !== vor && G.halt) { G.halt = false; beschreibe(true); return false; } }
  }
  if (w.length > 1) G.aus.splice(n, 0, { a: 't', t: waehle(['Den Weg kennst du inzwischen.', 'Du gehst, ohne lange nachzudenken.', 'Deine Füße finden den Weg.']) });
  return true;
}
const GEGEN = { n: 's', s: 'n', o: 'w', w: 'o', hoch: 'runter', runter: 'hoch', rein: 'raus', raus: 'rein' };
function geh(r, still) {
  const s = G.s, o = ORTE[s.ort]; let z = ausgang(r);
  if (!z) { const al = { rein: ['rein'], raus: ['raus'] }; const w = wege(); if (r === 'raus' && w.length === 1) { r = w[0][0]; z = w[0][1]; } else if (r === 'rein' && o.rein) { r = o.rein; z = ausgang(r); } else if (r === 'raus' && o.raus) { r = o.raus; z = ausgang(r); } else if (r === 'hoch' && o.hoch) { r = o.hoch; z = ausgang(r); } else if (r === 'runter' && o.runter) { r = o.runter; z = ausgang(r); } }
  if (!z) { sag(wert(o.keinWeg, r) || (hell() ? `${{ hoch: 'Hinauf', runter: 'Hinunter', rein: 'Hinein', raus: 'Hinaus' }[r] || 'Nach ' + RICHTUNG_NAME[r]} geht es hier nicht, nur ${wegText(true)}` : 'Im Dunkeln stößt du gegen Fels. ' + wegText())); return false; }
  if (typeof z === 'object') { sag(z.zu); return z.zeit || false; }
  for (const t of VORM_GEHEN) { const e = t(r, z); if (e) { sag(e); return true; } }
  s.vorher = s.ort; s.ort = z; s.setzt = false;
  if (o.beimGehen) sag(o.beimGehen(z));
  const neu = !s.gesehen[z], ziel = ORTE[z];
  if (still && !neu) return true;
  if (ziel.ankunft) sag(ziel.ankunft(neu));
  beschreibe(!neu);
  return true;
}
const VORM_GEHEN = [];
function wegText(kurz) {
  const w = wege().filter((x) => !(typeof x[1] === 'object' && x[1].still)).map((x) => x[0]); if (!w.length) return 'Von hier führt gerade kein Weg weg.';
  const h = w.filter((r) => 'nsow'.includes(r)).map((r) => RICHTUNG_NAME[r]), a = w.filter((r) => r.length > 1).map((r) => RICHTUNG_NAME[r]);
  return (kurz ? '' : 'Von hier geht es ') + reihe([h.length ? 'nach ' + reihe(h) : '', a.length ? reihe(a) : ''].filter(Boolean), 'oder') + '.';
}

// ── Zugende ──
function zugEnde() { const s = G.s; if (s.ende) return; s.zug++; for (const t of TAKTE) { if (s.ende) break; t(s); } }

// ── Öffentliche Schnittstelle ──
function neu(opt = {}) {
  G.s = { v: 1, zug: 0, wahl: 0, ort: START, vorher: null, o: {}, bewegt: {}, gesehen: {}, letzte: {}, f: {}, tipp: {}, opt: { aufgaben: null, ...opt }, ende: null };
  for (const id in DINGE) if (DINGE[id].ort) G.s.o[id] = DINGE[id].ort;
  G.aus = []; G.rueck = []; G.frage = null; G.halt = false; beginn(); return ausgabe();
}
const ausgabe = () => { const a = G.aus; G.aus = []; return a; };
// Offene Ja/Nein- und Zahlenfragen gehören zum Stand, damit Rückgängig und Laden sie nicht verschlucken. Die Antworten stehen in JANEIN und ZAHLFRAGE.
const JANEIN = {}, ZAHLFRAGE = {};
const stand = () => JSON.stringify(G.frage && (G.frage.typ === 'janein' || G.frage.typ === 'zahl') ? { ...G.s, frage: G.frage } : G.s);
function setze(json) {
  const { frage: f, ...s } = JSON.parse(typeof json === 'string' ? json : JSON.stringify(json)); G.s = s; G.aus = [];
  G.frage = f && (f.typ === 'janein' && Object.hasOwn(JANEIN, f.id) || f.typ === 'zahl' && Object.hasOwn(ZAHLFRAGE, f.id)) ? f : null;
}

function befehl(text) {
  ROH = text; G.meta = null; G.aus = [];
  const vorher = stand();
  const saetze = zerlege(text);
  if (G.ziel) { G.rueck.push(vorher); G.frage = null; const z = G.ziel; G.ziel = null; if (!G.s.ende && geheZu(z) && !G.s.ende) zugEnde(); return ausgabe(); }   // auf der Karte angetippt
  if (!saetze.length) { sag('Was möchtest du tun?'); return ausgabe(); }
  let gemerkt = false;
  for (const w of saetze) {
    let p = null;
    if (G.beantworte) { const r = G.beantworte(w); if (r !== undefined) { if (r) zugEnde(); if (!gemerkt) { G.rueck.push(vorher); gemerkt = true; } continue; } }
    const offen = G.frage; if (offen) p = antwort(w);
    G.frage = null; p ??= lies(w);
    if (p.meta && offen && (offen.typ === 'janein' || offen.typ === 'zahl')) G.frage = offen;   // HILFE oder SPEICHERN beantwortet keine Frage
    if (p.meta === 'rueck') { G.meta = 'rueck'; G.spur = 'meta rueck'; G.aus = []; if (gemerkt) G.rueck.pop(); rueckgaengig(); return ausgabe(); }
    if (G.s.ende && !p.meta) { sag('Die Geschichte ist zu Ende. Mit RÜCKGÄNGIG nimmst du den letzten Zug zurück, mit NEUSTART beginnst du noch einmal.'); return ausgabe(); }
    if (p.wiederhole) { if (!G.letzter) { sag('Es gibt noch nichts zu wiederholen.'); return ausgabe(); } p = lies(G.letzter); } else if (!p.meta) G.letzter = w;
    const zeit = handle(p);
    if (!p.meta && !gemerkt) { G.rueck.push(vorher); if (G.rueck.length > 300) G.rueck.shift(); gemerkt = true; }
    if (zeit && !G.s.ende) zugEnde();
    if (G.s.ende || G.frage || (p.meta && p.meta !== 'inventar')) break;
  }
  return ausgabe();
}
function antwort(w) {   // Antwort auf eine Rückfrage, oder null, wenn es ein neuer Satz ist
  const f = G.frage, t = w.filter((x) => !FUELL.has(x) && x !== 'meine' && x !== 'ich'); if (!t.length && f.typ !== 'janein' && f.typ !== 'zahl') return null;
  if (f.typ === 'janein') { let s = w.join(' '); if (f.id === 'wer' && /ragna|\br\b/.test(s)) s = 'ja'; if (f.id === 'wer' && /weiss|keine ahnung|nicht/.test(s)) s = 'nein'; s = s.replace(/^(sag|sage|antworte) /, ''); if (/^(ja|j|jawohl|klar|sicher|gern|doch|natuerlich|yes|y|jep|unbedingt|mach)\b/.test(s)) { G.frage = null; return { a: 'intern', o: [], fn: JANEIN[f.id].ja, tu: 1 }; } if (/^(nein|n|nee|ne|niemals|lieber nicht|nicht|no|noch nicht)\b/.test(s)) return { a: 'intern', o: [], fn: JANEIN[f.id].nein }; return null; }
  if (f.typ === 'zahl') { const s = w.join(' '), z = { ein: 1, eins: 1, einmal: 1, zwei: 2, zweimal: 2, drei: 3, dreimal: 3, vier: 4, viermal: 4, fuenf: 5, fuenfmal: 5, sechs: 6, sechsmal: 6 }; const k = +(s.match(/\d+/) || [0])[0] || t.map((x) => z[x]).find(Boolean); return k ? { a: 'intern', o: [], fn: () => ZAHLFRAGE[f.id](k, f.ich) } : null; }
  if (istVerb(t[0]) && !istNomen(t[0]) || feste(w.join(' '))) return null;
  if (RI[t[0]] && t.length === 1 && f.typ !== 'ding') return null;
  const p = { ...f.p, g: { ...(f.p.g || { teile: [] }), gruppen: [...((f.p.g || {}).gruppen || [])] }, o: undefined };
  const g = gruppen(t).gruppen;
  if (f.typ === 'wahl') {
    const zahl = { erste: 0, ersten: 0, erstes: 0, '1': 0, zweite: 1, zweiten: 1, zweites: 1, '2': 1, dritte: 2, dritten: 2, '3': 2, letzte: f.ids.length - 1, letzteres: f.ids.length - 1 }[t.find((x) => /^(erst|zweit|dritt|letzt|[123]$)/.test(x))];
    let id = zahl !== undefined ? f.ids[zahl] : null;
    if (!id && g[0] && g[0].t.length) { const k = f.ids.map((x) => [x, passt(g[0].t, DINGE[x])]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]); if (k.length && (k.length === 1 || k[0][1] > k[1][1])) id = k[0][0]; }
    if (!id) return null;
    const i = p.g.gruppen.findIndex((x) => x.t && x.t.length && f.ids.some((d) => passt(x.t, DINGE[d]) > 0));
    if (i < 0) return null; const n = p.g.gruppen[i]; const el = { prep: n.prep, roh: n.roh, und: n.und, t: Object.assign([norm(DINGE[id].name).split(/[ -]/)[0]], { fest: id }) };
    p.g.gruppen[i] = el; return p;
  }
  if (!g.length) return null;
  if (f.p.a === 'betreten') { const r = finde(g[0].t || []); if (!r.ids) { const z = ortVon(g[0].t); if (z) return { a: 'intern', o: [], fn: () => geheZu(z) }; } }
  g[0].prep = f.p.g && f.p.g.gruppen.length ? g[0].prep : null; p.g.gruppen.push(...g); return p;
}
STANDARD.intern = (p) => p.fn();
function rueckgaengig() { if (!G.rueck.length) { sag('Weiter zurück geht es nicht.'); return; } setze(G.rueck.pop()); sag('Einen Zug zurück.'); beschreibe(true); if (G.frage) sag(G.frage.typ === 'zahl' ? 'Wie oft?' : JANEIN[G.frage.id].noch); }

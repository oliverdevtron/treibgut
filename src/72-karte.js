// ── Karte: wächst mit den Orten, die man gesehen hat. Einmal gezeichnet, einmal in Worten. ──
const EBENE = ['Die Insel', 'Unter der Insel', 'Drinnen'];
const NAME_KURZ = { riff: 'Die Zähne', hoehlenmund: 'Vor der Höhle', felsplatten: 'Felsplatten', friedhof: 'Friedhof', feuerkeller: 'Keller', deck: 'Lumme, Deck' };
function karte() {   // liefert { svg, text } als Zeichenketten
  const s = G.s, da = Object.keys(ORTE).filter((id) => s.gesehen[id] && id !== 'see'), esc = (t) => t.replace(/[&<>"]/g, (z) => `&#${z.charCodeAt(0)};`);
  const kurz = (id) => NAME_KURZ[id] || wert(ORTE[id].name).replace(/^(In|Im|Am|An|Auf|Beim|Vor|Unter|Zwischen) (der|dem|den)? ?/, '').replace(/ der Namenlosen| des Feuerhauses/, '').replace(/^./, (z) => z.toUpperCase());
  const teile = [0, 2, 1].map((e) => [e, da.filter((id) => (ORTE[id].e || 0) === e)]).filter((x) => x[1].length); let svg = '', y0 = 0; const B = 118, H = 78, b = 104, h = 34, breite = [];
  const P = {};
  for (const [e, l] of teile) {
    // Drinnen liegen die Räume dicht: dort zählt nur die Reihenfolge
    const X = (id) => ORTE[id].x, Y = (id) => ORTE[id].y * (e === 2 ? 1.35 : 1); const x0 = Math.min(...l.map(X)), yy = Math.min(...l.map(Y));
    for (const id of l) P[id] = [(X(id) - x0) * B + 60, y0 + (Y(id) - yy) * H + 52]; breite.push((Math.max(...l.map(X)) - x0) * B + 120);
    svg += `<text x="6" y="${y0 + 16}" font-size="13" opacity=".75">${EBENE[e]}</text>`; const yMax = Math.max(...l.map((id) => P[id][1])); y0 = yMax + 46;
  }
  let striche = '', kaesten = '', text = ''; const fertig = new Set(), R = { n: [0, -1], s: [0, 1], o: [1, 0], w: [-1, 0] };
  for (const id of da) {
    const wege0 = Object.keys(ORTE[id].wege), zeile = [];
    for (const r of wege0) {
      const z = ausgang(r, id), ziel = typeof z === 'string' ? z : null; if (typeof z === 'object' && z && z.still) continue;
      zeile.push(`${RICHTUNG_NAME[r]}: ${ziel ? s.gesehen[ziel] ? kurz(ziel) : 'noch unbekannt' : 'gerade kein Weg'}`);
      if (ziel && P[ziel] && (ORTE[ziel].e || 0) === (ORTE[id].e || 0)) { const k = [id, ziel].sort().join(); if (!fertig.has(k)) { fertig.add(k); striche += `<line x1="${P[id][0]}" y1="${P[id][1]}" x2="${P[ziel][0]}" y2="${P[ziel][1]}"/>`; } }
      else if (R[r] && !(ziel && s.gesehen[ziel])) striche += `<line class="offen" x1="${P[id][0]}" y1="${P[id][1]}" x2="${P[id][0] + R[r][0] * (b / 2 + 14)}" y2="${P[id][1] + R[r][1] * (h / 2 + 14)}"/>`;
    }
    const n = kurz(id), hier = id === s.ort;
    kaesten += `<g role="button" tabindex="0" data-ort="${id}"${hier ? ' class="da"' : ''} aria-label="${esc(n)}${hier ? ', hier bist du' : ', hingehen'}"><rect x="${P[id][0] - b / 2}" y="${P[id][1] - h / 2}" width="${b}" height="${h}" rx="3"/><text x="${P[id][0]}" y="${P[id][1] + 4}" text-anchor="middle" font-size="${n.length > 13 ? 10.5 : 12.5}">${esc(n)}</text></g>`;
    text += `<li><strong>${esc(wert(ORTE[id].name))}</strong>${hier ? ' (hier bist du)' : ''}. ${esc(zeile.join(', '))}.</li>`;
  }
  const W = Math.max(300, ...breite);   // feste Größe, die mit der Schrift wächst: lieber scrollen als blinzeln
  return { svg: `<svg viewBox="0 0 ${W} ${y0}" style="width:calc(var(--groesse) * ${(W / 17).toFixed(2)})" role="group" aria-label="Karte der bekannten Orte">${striche}${svg}${kaesten}</svg>`, text: `<ul>${text}</ul>` };
}

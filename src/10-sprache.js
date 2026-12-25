// ── Sprache: Vereinfachen, Beugen, Vergleichen. Kennt weder Welt noch Browser. ──

// Kleinbuchstaben, Umlaute aufgelöst. „Hütte“, „HUETTE“ und „hütte“ werden gleich.
const norm = (s) => String(s).toLowerCase().normalize('NFC').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// Noch gröber, nur zum Vergleichen: „hutte“ trifft auch „hütte“.
const grob = (s) => s.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u');

const ARTIKEL = {
  der: { m: ['der', 'den', 'dem'], f: ['die', 'die', 'der'], n: ['das', 'das', 'dem'], p: ['die', 'die', 'den'] },
  ein: { m: ['ein', 'einen', 'einem'], f: ['eine', 'eine', 'einer'], n: ['ein', 'ein', 'einem'], p: ['', '', ''] },
  kein: { m: ['kein', 'keinen', 'keinem'], f: ['keine', 'keine', 'keiner'], n: ['kein', 'kein', 'keinem'], p: ['keine', 'keine', 'keinen'] },
};
const PRON = { m: ['er', 'ihn', 'ihm'], f: ['sie', 'sie', 'ihr'], n: ['es', 'es', 'ihm'], p: ['sie', 'sie', 'ihnen'] };
const FALL = { nom: 0, akk: 1, dat: 2 };
function mitArtikel(d, art, fall) {
  if (d.eigen) return d.name;                                   // Eigennamen: Ragna
  const a = ARTIKEL[art][d.g][FALL[fall]];
  const n = fall === 'dat' && d.g === 'p' ? (d.dat || d.name) : d.name;
  return a ? a + ' ' + n : n;
}
const gross = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const reihe = (l, wort = 'und') => l.length < 2 ? (l[0] || '') : l.slice(0, -1).join(', ') + ' ' + wort + ' ' + l[l.length - 1];

// Trifft das getippte Wort ein Hauptwort, auch gebeugt?
const ENDUNG = new Set(['', 'e', 'n', 'en', 's', 'es', 'er', 'ern', 'em', 'se', 'sen', 'ns']);
function istWort(t, w) {
  if (t === w) return true;
  if (w.length > 2 && t.startsWith(w) && ENDUNG.has(t.slice(w.length))) return true;
  const a = grob(t), b = grob(w);
  return b.length > 2 && a.startsWith(b) && ENDUNG.has(a.slice(b.length));
}
const ADJ_END = new Set(['', 'e', 'er', 'es', 'en', 'em']);
const istAdj = (t, w) => (/e[lr]$/.test(w) && t.startsWith(w.slice(0, -2) + w.slice(-1)) && ADJ_END.has(t.slice(w.length - 1))) || (t.startsWith(w) && ADJ_END.has(t.slice(w.length))) || (grob(t).startsWith(grob(w)) && ADJ_END.has(grob(t).slice(grob(w).length)));

// Tippfehler-Abstand (mit Dreher), abgebrochen ab „max“
function abstand(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d = [Array.from({ length: b.length + 1 }, (_, i) => i)];
  for (let i = 1; i <= a.length; i++) {
    d[i] = [i];
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}
const erlaubt = (n) => n >= 8 ? 2 : n >= 4 ? 1 : 0;

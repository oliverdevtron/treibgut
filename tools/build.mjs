// Packt src/*.js und die Vorlage in eine einzige index.html. Keine Abhängigkeiten.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const wurzel = fileURLToPath(new URL('..', import.meta.url)), src = join(wurzel, 'src');
const lies = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
// Der Kern (Dateien 10 bis 69) kennt keinen Browser, die Oberfläche (ab 70) schon.
export const quellen = (bis = 99) => readdirSync(src).filter((f) => f.endsWith('.js') && +f.slice(0, 2) <= bis).sort().map((f) => lies(join(src, f))).join('\n');
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const js = `(() => {\n'use strict';\n${quellen()}\n})();`;
  if (js.includes('</script')) throw new Error('</script> im Quelltext');
  const aus = lies(join(src, 'index.template.html')).replace('/*__SPIEL__*/', () => js);
  writeFileSync(join(wurzel, 'index.html'), aus);
  console.log(`index.html: ${(Buffer.byteLength(aus) / 1024).toFixed(1)} KB`);
}

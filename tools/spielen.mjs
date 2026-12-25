// Spielt Befehle ab und zeigt das Protokoll: node tools/spielen.mjs "nimm latte; n; n"
import { lade, text } from '../tests/lade.mjs';
const T = lade(); console.log(text(T.neu()));
for (const b of (process.argv[2] || '').split(';').map((x) => x.trim()).filter(Boolean)) console.log(`\n> ${b}\n${text(T.befehl(b))}`);

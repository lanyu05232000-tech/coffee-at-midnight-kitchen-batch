// Revised v2: added dilution safety for absolutes and a wear note;
// inspired-by only, explicitly not the brand or its formula.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = `Coffee at Midnight (inspired-by, not the brand) - 30ml batch.
Weigh into a dark glass bottle: coffee absolute or strong coffee CO2 extract 1.2g, vanilla absolute 1.5g, jasmine absolute 0.45g, orange blossom absolute 0.3g, pear accord or isoamyl acetate diluted 10% 0.15g, pink pepper oil 0.12g, patchouli oil 0.6g, cedarwood oil 0.45g, benzoin resinoid 0.3g. Add 24g perfumer's alcohol (96%), cap and shake 1 minute. Macerate in the dark at room temperature 21 days, shaking daily for the first week; chill 24h, coffee-filter, rest 48h, bottle. Patch-test diluted on inner elbow, wait 24h; avoid broken skin, eyes, pregnancy, and do not ingest. If too sweet add 0.1g coffee; if harsh, cure one more week.`;
if (entry.length > 1000) throw new Error("over 1000-char gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry.length);

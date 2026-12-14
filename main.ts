import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line = "My AI knows my calendar, my coffee order and my excuses — now it schedules the excuses first.";
writeFileSync(`${out}/entry.txt`, line);
console.log(line);

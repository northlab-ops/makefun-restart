import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
const out = "/output/entry.txt";
const text = `Restart required to install updates. 'Remind me later' is decorative — your 40 unsaved tabs have 10 minutes to say goodbye to the half-filled form you'll never retype.`;
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text + "\n", "utf8");

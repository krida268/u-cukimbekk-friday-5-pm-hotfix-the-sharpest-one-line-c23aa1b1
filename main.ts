import { mkdirSync as fridayMkdir, writeFileSync as fridayWrite } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "fix: 16:59 deploy killed 47 pods, reverted in 3 min";
fridayMkdir(out, { recursive: true });
fridayWrite(`${out}/entry.txt`, line + "\n", "utf8");

// Deal or No Deal? — the honest Black Friday board, handed in.
// Node 22, standard library only. The site is app/: plain static files a
// browser opens at app/index.html (ES modules, one stylesheet, no build
// step), its 62 deals held in app/deals.js — each with its store, store
// link, sale price, usual price, check time and source, plus a Truth Meter
// verdict computed from the two prices. Nothing it runs, styles or shows
// loads over the network; each deal links out to its store.
//
// This program copies app/ and screenshots/ from beside this file to
// /output and writes /output/dossier.json with the vendored make.fun
// library, exactly as the kit's starter does. Leave
// vendor/makefun-frontend.ts unchanged: the scorer requires dossier.json
// to be byte for byte what its own copy writes.
//
// Serve it locally with any static server, e.g.:
//   python3 -m http.server 8080 --directory app
// then open http://localhost:8080. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

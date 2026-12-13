// Skyward Banner — entry program for best-turn-based-tactics-game-20261213-1600.
// Run with Node 22: `node main.ts` (or MAKEFUN_OUTPUT_DIR=<dir> node main.ts).
// Copies game/ and screenshots/ into the output dir, then writes
// dossier.json via the vendor library. Stdlib only, no network,
// deterministic: two runs write identical bytes.
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function copyTree(srcDir, dstDir) {
  mkdirSync(dstDir, { recursive: true });
  const entries = readdirSync(srcDir).sort();
  for (const name of entries) {
    const src = join(srcDir, name);
    const dst = join(dstDir, name);
    if (statSync(src).isDirectory()) copyTree(src, dst);
    else copyFileSync(src, dst);
  }
}

const gameDir = join(root, "game");
if (!existsSync(join(gameDir, "index.html"))) {
  console.error("game/index.html missing");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
copyTree(gameDir, join(outDir, "game"));
copyTree(join(root, "screenshots"), join(outDir, "screenshots"));
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("Wrote " + outDir + "/game, " + outDir + "/screenshots and dossier.json");
console.log("Play: open " + join(outDir, "game", "index.html") + " in a desktop browser.");

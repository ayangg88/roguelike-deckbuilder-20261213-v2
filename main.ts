// Bloom & Brine — handoff entrypoint for this roguelike deckbuilder.
// The playable build lives beside this file in game/ as plain static
// files (index.html plus its modules, no network needed). This script
// stages that build, together with its screenshots, into the output
// folder and asks the vendored make.fun helper to summarise the entry
// as dossier.json for the judge.
//
// Local check, outside the grader container:
//   MAKEFUN_OUTPUT_DIR=../out2 node main.ts
// In the grader the destination defaults to /output instead.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const GAME_NAME = 'Bloom & Brine';
const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Make sure a folder exists before anything is copied into it.
function ensureOutputDirectory(path: string): void {
  mkdirSync(path, { recursive: true });
}

// Copy one named tree from the repo into the matching output slot,
// quietly skipping it when the source folder is absent.
function copyGameTree(name: string): boolean {
  const source = join(repoDir, name);
  if (!existsSync(source)) return false;
  cpSync(source, join(outputDir, name), { recursive: true });
  return true;
}

// The limits the scorer applies to this entry. Only the text budget
// changes the dossier bytes; the rest make this script refuse, up
// front, anything the scorer would refuse later anyway.
const dossierCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

ensureOutputDirectory(outputDir);
const copiedGame = copyGameTree('game');
ensureOutputDirectory(join(outputDir, 'screenshots'));
const copiedShots = copyGameTree('screenshots');

try {
  const dossier = buildDossier(outputDir, dossierCaps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(
    `${GAME_NAME} ready: game copied=${copiedGame}, screenshots copied=${copiedShots}, ` +
      `dossier.json is ${dossier.length} bytes in ${outputDir}`,
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`${GAME_NAME}: dossier refused — ${err.message}`);
  process.exitCode = 1;
}

// BotArena entrypoint (Node 22, standard library only).
//
// The playable app is the static site under game/ (one self-contained
// index.html, no network requests, works offline from its own files).
// Running this program assembles the submission output: it copies game/
// and screenshots/ next to this file into the output directory and writes
// dossier.json there with the vendored make.fun dossier builder, so the
// judge reads exactly the files this repository ships.
//
// Output directory: $MAKEFUN_OUTPUT_DIR when set (local runs), otherwise
// /output (the grader's container). Example local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

function requireDir(name: string): string {
  const path = join(here, name);
  if (!existsSync(path)) {
    throw new Error(`BotArena: missing ${name}/ beside main.ts (looked in ${path})`);
  }
  return path;
}

function copyIntoOutput(name: string): void {
  const from = requireDir(name);
  const to = join(outputDir, name);
  cpSync(from, to, { recursive: true, force: true });
  console.log(`BotArena: copied ${name}/ -> ${to}`);
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  copyIntoOutput('game');
  copyIntoOutput('screenshots');
  const caps = {
    text_max_bytes: 1024 * 1024,
    screenshots: { max: 4, max_bytes: 256 * 1024 },
  };
  const dossier = buildDossier(outputDir, caps);
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  const bytes = Buffer.byteLength(dossier);
  console.log(`BotArena: wrote ${dossierPath} (${bytes} bytes)`);
  console.log('BotArena: open game/index.html in a desktop browser to play.');
}

main();

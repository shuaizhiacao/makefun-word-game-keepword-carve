/**
 * Keepword Carve — stage the playable tree and seal a make.fun dossier.
 * Runs under Node 22 as plain TypeScript (no flags, no install).
 */
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const besideThisFile = dirname(fileURLToPath(import.meta.url));

const carveCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const treesToStage = ['game', 'screenshots'] as const;

function sinkDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

function stagePlayableTrees(sink: string): void {
  mkdirSync(sink, { recursive: true });
  for (const treeName of treesToStage) {
    cpSync(join(besideThisFile, treeName), join(sink, treeName), {
      recursive: true,
      force: true,
    });
  }
}

function sealCarveDossier(sink: string): void {
  const packed = buildDossier(sink, carveCaps);
  writeFileSync(join(sink, 'dossier.json'), packed);
}

function refusalReport(sink: string, fault: DossierError): string {
  const cap = fault.limit === null ? 'none (input itself)' : fault.limit;
  return [
    'Keepword Carve refused to seal a dossier.',
    `sink: ${sink}`,
    `limit: ${cap}`,
    `reason: ${fault.message}`,
  ].join('\n');
}

function publishKeepwordEntry(): void {
  const sink = sinkDirectory();
  try {
    stagePlayableTrees(sink);
    sealCarveDossier(sink);
  } catch (caught) {
    if (!(caught instanceof DossierError)) throw caught;
    console.error(refusalReport(sink, caught));
    process.exitCode = 1;
  }
}

publishKeepwordEntry();

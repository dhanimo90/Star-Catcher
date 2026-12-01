// Entry point for the make.fun bounty "The agent builds a game from one prompt".
// Node 22, standard library only. Copies POST.json from the repository root
// (MAKEFUN_BOT_DIR, default /bot) to the output directory
// (MAKEFUN_OUTPUT_DIR, default /output). Nothing else: no network, no wall
// clock, no files outside the repository.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POST.json'), join(outputDir, 'POST.json'));

// GPS joke entry, confident wrong turn.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'Recalculating: in 200 meters, turn left into the lake I confidently called a shortcut three exits ago.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');

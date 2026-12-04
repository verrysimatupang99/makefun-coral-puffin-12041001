import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { linkedInBio } from './src/bio.ts';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), linkedInBio, 'utf8');

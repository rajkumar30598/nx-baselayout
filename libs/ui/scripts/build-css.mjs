// Regenerates src/theme/styles/themes.generated.css from the TypeScript theme
// definitions (the single source of truth). Run via `nx run @org/ui:build-css`.
// Requires the lib to be built first (see the target's dependsOn).
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { generateThemesCss } from '../dist/theme.js';

const here = dirname(fileURLToPath(import.meta.url));
const outFile = join(
  here,
  '..',
  'src',
  'theme',
  'styles',
  'themes.generated.css',
);

writeFileSync(outFile, generateThemesCss(), 'utf8');
console.log(`Wrote ${outFile}`);

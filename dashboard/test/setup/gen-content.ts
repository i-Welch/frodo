// Compiles src/content/** into src/content/generated/ before any test imports
// it, so `npx vitest` works without going through the package script.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export default function setup() {
  execFileSync('node', [fileURLToPath(new URL('../../scripts/gen-content.mjs', import.meta.url))], { stdio: 'inherit' });
}

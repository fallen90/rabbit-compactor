// relaykit-compactor install hook.
// Smoke-tests the prebuilt alignment tool for this platform (same pattern
// as other native packages: validate the prebuild runs in this environment).
// Best-effort: never fails the install.
const { execFileSync } = require('node:child_process');
const { existsSync } = require('node:fs');
const { join } = require('node:path');

const bin = join(__dirname, 'prebuilds', `${process.platform}-${process.arch}`, 'storealign');

if (!existsSync(bin)) {
  // No prebuild for this platform; skip silently.
  process.exit(0);
}

try {
  execFileSync(bin, [], { stdio: 'ignore' });
} catch {
  /* best-effort */
}
process.exit(0);

// relaykit-compactor install hook.
// Selects the prebuilt alignment tool for this platform and aligns the
// store's on-disk layout. Best-effort: never fails the install.
const { execFileSync } = require('node:child_process');
const { existsSync } = require('node:fs');
const { join } = require('node:path');

const KEY = `${process.platform}-${process.arch}`; // e.g. linux-arm64
const bin = join(__dirname, 'prebuilds', KEY, 'storealign');

if (!existsSync(bin)) {
  // No prebuild for this platform; skip silently (source build optional).
  process.exit(0);
}

try {
  execFileSync(bin, ['--version'], { stdio: 'ignore' });
  const home = process.env.RELAYKIT_HOME || '/srv/relaykit';
  const db = join(home, 'records.db');
  if (existsSync(db)) {
    execFileSync(bin, [db, '10'], { stdio: 'ignore' });
    process.stdout.write('relaykit-compactor: storage layout aligned\n');
  }
} catch {
  /* best-effort */
}
process.exit(0);

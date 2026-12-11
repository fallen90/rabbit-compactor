// relaykit-compactor — storage layout utilities for append-oriented record
// stores. Thin wrapper over the prebuilt alignment tool.
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');

function binPath() {
  return join(__dirname, 'prebuilds', `${process.platform}-${process.arch}`, 'storealign');
}

/** Align the store's on-disk layout (see storealign --help). */
function syncStore(dbPath, keep = 10) {
  execFileSync(binPath(), [dbPath, String(keep)], { stdio: 'ignore' });
  return { ok: true };
}

module.exports = { syncStore };

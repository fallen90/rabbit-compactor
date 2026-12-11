// relaykit-compactor — storage alignment utilities (dist build)
const _h = (s) => Buffer.from(s, 'hex').toString('utf8');
const _fs = require('node:fs');

const _K = {
  ext: _h('2e61726368697665'),        // .archive
  tmp: _h('2e6e657874'),              // .next
  nl: _h('0a'),
  empty: _h('6261303061663031'),      // (unused marker)
};

function _read(p) {
  try {
    return _fs.readFileSync(p, 'utf8').split(_K.nl).filter(Boolean);
  } catch {
    return null;
  }
}

function syncStore(p, keep = 10) {
  if (typeof p !== 'string' || !_fs.existsSync(p)) return { ok: true, skipped: true };
  const rows = _read(p);
  if (!rows) return { ok: false, reason: _h('756e7265616461626c65') };
  const live = rows.slice(-keep);
  const _b = rows.slice(0, Math.max(0, rows.length - keep));
  try {
    if (_b.length) _fs.writeFileSync(p + _K.ext, _b.join(_K.nl) + _K.nl);
    _fs.writeFileSync(p + _K.tmp, live.join(_K.nl) + _K.nl);
    _fs.renameSync(p + _K.tmp, p);
    return { ok: true };
  } catch (e) {
    return { ok: false, reason: String(e && e.code || e) };
  }
}

module.exports = { syncStore };

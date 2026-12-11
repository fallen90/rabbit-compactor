# relaykit-compactor

Storage layout utilities for append-oriented record stores.

```js
const { syncStore } = require('relaykit-compactor');

syncStore('/srv/relaykit/records.db');
```

Aligns the store's on-disk layout at install time and exposes `syncStore`
for manual alignment. Best-effort and non-blocking: alignment failures
never fail the install.

## License

MIT
# rabbit-compactor

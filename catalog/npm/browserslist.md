---
schema_version: 3
description: Share target browsers between different front-end tools, like Autoprefixer, Stylelint and babel-env-preset.
description_source: https://registry.npmjs.org/browserslist/latest
latest_known_version: 4.29.6
latest_known_version_source: https://registry.npmjs.org/browserslist/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package resolves browser targets from local caniuse-lite data.
aliases: []
registry: npm/browserslist
id: browserslist
name: browserslist
kind: package
ecosystem: npm
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The package resolves browser targets from local caniuse-lite data.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/browserslist/browserslist.git
dependencies:
  - target: npm/baseline-browser-mapping
    constraint: ^2.11.37
    usage: runtime
    source: https://registry.npmjs.org/browserslist/4.29.6
    basis: declared
  - target: npm/caniuse-lite
    constraint: ^1.0.30001826
    usage: runtime
    source: https://registry.npmjs.org/browserslist/4.29.6
    basis: declared
  - target: npm/electron-to-chromium
    constraint: ^1.5.486
    usage: runtime
    source: https://registry.npmjs.org/browserslist/4.29.6
    basis: declared
  - target: npm/node-releases
    constraint: ^2.0.64
    usage: runtime
    source: https://registry.npmjs.org/browserslist/4.29.6
    basis: declared
  - target: npm/update-browserslist-db
    constraint: ^1.4.0
    usage: runtime
    source: https://registry.npmjs.org/browserslist/4.29.6
    basis: declared
---

The package resolves browser targets from local caniuse-lite data.

---
schema_version: 3
description: Share target browsers between different front-end tools, like Autoprefixer, Stylelint and babel-env-preset.
description_source: https://registry.npmjs.org/browserslist/latest
latest_known_version: 4.29.6
latest_known_version_source: https://registry.npmjs.org/browserslist/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: For development, the deprecated update-db option delegates registry lookups to update-browserslist-db.
  phase: build
aliases: []
registry: npm/browserslist
id: browserslist
name: browserslist
kind: package
ecosystem: npm
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Ordinary browser target resolution uses local data. The CLI still handles the explicit update option.
  sources:
    - url: https://raw.githubusercontent.com/browserslist/browserslist/4.29.6/cli.js
      title: browserslist 4.29.6 network behavior
      accessed: 2026-12-10
      published: null
      quote: updateDb(function (str) {
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: For development, the deprecated update-db option delegates registry lookups to update-browserslist-db.
last_verified: 2026-12-10
confidence: primary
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
    source: https://raw.githubusercontent.com/browserslist/browserslist/4.29.6/cli.js
    basis: declared
    phase: build
---

For development, the deprecated update-db option delegates registry lookups to update-browserslist-db.

Ordinary browser target resolution uses local data. The CLI still handles the explicit update option.

---
schema_version: 3
description: CLI tool to update caniuse-lite to refresh target browsers from Browserslist config.
description_source: https://registry.npmjs.org/update-browserslist-db/latest
latest_known_version: 1.4.0
latest_known_version_source: https://registry.npmjs.org/update-browserslist-db/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The tool uses a package manager to download updated caniuse-lite data from the registry.
aliases: []
registry: npm/update-browserslist-db
id: update-browserslist-db
name: update-browserslist-db
kind: package
ecosystem: npm
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The tool uses a package manager to download updated caniuse-lite data from the registry.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/browserslist/update-db.git
dependencies:
  - target: npm/browserslist
    constraint: ">= 4.21.0"
    usage: possible
    source: https://registry.npmjs.org/update-browserslist-db/1.4.0
    basis: declared
  - target: npm/escalade
    constraint: ^3.2.0
    usage: runtime
    source: https://registry.npmjs.org/update-browserslist-db/1.4.0
    basis: declared
  - target: npm/picocolors
    constraint: ^1.1.1
    usage: runtime
    source: https://registry.npmjs.org/update-browserslist-db/1.4.0
    basis: declared
---

The tool uses a package manager to download updated caniuse-lite data from the registry.

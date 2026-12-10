---
schema_version: 3
description: Helper functions on Babel compilation targets.
description_source: https://registry.npmjs.org/%40babel%2Fhelper-compilation-targets/latest
latest_known_version: 8.1.5
latest_known_version_source: https://registry.npmjs.org/%40babel%2Fhelper-compilation-targets/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: build-time-only
  reason: Computes Babel compilation targets from browserslist data; build-time computation.
aliases: []
registry: npm/@babel/helper-compilation-targets
id: "@babel/helper-compilation-targets"
name: "@babel/helper-compilation-targets"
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
summary: Computes Babel compilation targets from browserslist data; build-time computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/babel/babel.git
dependencies:
  - target: npm/@babel/compat-data
    constraint: ^8.1.5
    usage: runtime
    source: https://registry.npmjs.org/%40babel%2Fhelper-compilation-targets/8.1.5
    basis: declared
  - target: npm/@babel/helper-validator-option
    constraint: ^8.1.5
    usage: runtime
    source: https://registry.npmjs.org/%40babel%2Fhelper-compilation-targets/8.1.5
    basis: declared
  - target: npm/browserslist
    constraint: ^4.24.0
    usage: runtime
    source: https://registry.npmjs.org/%40babel%2Fhelper-compilation-targets/8.1.5
    basis: declared
  - target: npm/flru
    constraint: 1.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40babel%2Fhelper-compilation-targets/8.1.5
    basis: declared
  - target: npm/verkit
    constraint: ^0.5.0
    usage: runtime
    source: https://registry.npmjs.org/%40babel%2Fhelper-compilation-targets/8.1.5
    basis: declared
---

Computes Babel compilation targets from browserslist data; build-time computation.

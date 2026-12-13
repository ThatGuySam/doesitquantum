---
schema_version: 3
description: Pure-Rust traits and utilities for constant-time cryptographic implementations.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 2.6.1
latest_known_version_source: https://index.crates.io/su/bt/subtle
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Constant-time comparison and selection primitives used by crypto code; it implements no public-key algorithm itself.
aliases: []
registry: crates/subtle
id: subtle
name: subtle
kind: package
ecosystem: crates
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
summary: Constant-time comparison and selection primitives used by crypto code; it implements no public-key algorithm itself.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/dalek-cryptography/subtle
dependencies:
  - target: crates/rand
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/su/bt/subtle
    basis: declared
    phase: build
---

Constant-time comparison and selection primitives used by crypto code; it implements no public-key algorithm itself.

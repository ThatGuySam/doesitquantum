---
schema_version: 3
description: Library for reading/writing numbers in big-endian and little-endian.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 1.5.1
latest_known_version_source: https://index.crates.io/by/te/byteorder
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Reads and writes big/little-endian numbers; pure computation.
aliases: []
registry: crates/byteorder
id: byteorder
name: byteorder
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
summary: Reads and writes big/little-endian numbers; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/BurntSushi/byteorder
dependencies:
  - target: crates/quickcheck
    constraint: ^0.9.2
    usage: possible
    source: https://index.crates.io/by/te/byteorder
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/by/te/byteorder
    basis: declared
    phase: build
---

Reads and writes big/little-endian numbers; pure computation.

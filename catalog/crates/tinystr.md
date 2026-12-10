---
schema_version: 3
description: A small ASCII-only bounded length string representation.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.8.5
latest_known_version_source: https://index.crates.io/ti/ny/tinystr
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Small fixed-length ASCII string type; pure data structure.
aliases: []
registry: crates/tinystr
id: tinystr
name: tinystr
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
summary: Small fixed-length ASCII string type; pure data structure.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/unicode-org/icu4x
dependencies:
  - target: crates/databake
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/ti/ny/tinystr
    basis: declared
  - target: crates/displaydoc
    constraint: ^0.2.3
    usage: runtime
    source: https://index.crates.io/ti/ny/tinystr
    basis: declared
  - target: crates/serde_core
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/ti/ny/tinystr
    basis: declared
  - target: crates/zerovec
    constraint: ^0.11.9
    usage: possible
    source: https://index.crates.io/ti/ny/tinystr
    basis: declared
---

Small fixed-length ASCII string type; pure data structure.

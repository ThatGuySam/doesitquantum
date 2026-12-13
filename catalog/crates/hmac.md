---
schema_version: 3
description: Generic implementation of Hash-based Message Authentication Code (HMAC).
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.13.0
latest_known_version_source: https://index.crates.io/hm/ac/hmac
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: crates/hmac
id: hmac
name: hmac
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
summary: The documented scope is local or type-only and supplies no indication of network requests.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/RustCrypto/MACs
dependencies:
  - target: crates/digest
    constraint: ^0.11.2
    usage: runtime
    source: https://index.crates.io/hm/ac/hmac
    basis: declared
    phase: both
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hm/ac/hmac
    basis: declared
    phase: build
  - target: crates/md-5
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/hm/ac/hmac
    basis: declared
    phase: build
  - target: crates/sha1
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/hm/ac/hmac
    basis: declared
    phase: build
  - target: crates/sha2
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/hm/ac/hmac
    basis: declared
    phase: build
  - target: crates/streebog
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/hm/ac/hmac
    basis: declared
    phase: build
---

The documented scope is local or type-only and supplies no indication of network requests.

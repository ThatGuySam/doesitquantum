---
schema_version: 3
description: "Zeroize clears sensitive values from memory in Rust programs."
description_source: https://raw.githubusercontent.com/RustCrypto/utils/c66481d9952cb8f363e7140c7122e3d238581ca6/zeroize/src/lib.rs
latest_known_version: 1.9.2
latest_known_version_source: https://index.crates.io/ze/ro/zeroize
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Securely zeroes memory holding secrets; no network and no public-key operations of its own.
aliases: []
registry: crates/zeroize
id: zeroize
name: zeroize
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
summary: Securely zeroes memory holding secrets; no network and no public-key operations of its own.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/RustCrypto/utils
dependencies:
  - target: crates/criterion
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/ze/ro/zeroize
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ze/ro/zeroize
    basis: declared
    phase: runtime
  - target: crates/zeroize_derive
    constraint: ^1.5
    usage: possible
    source: https://index.crates.io/ze/ro/zeroize
    basis: declared
    phase: runtime
---

Securely zeroes memory holding secrets; no network and no public-key operations of its own.

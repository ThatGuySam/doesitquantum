---
schema_version: 3
description: Pure Rust implementation of the SHA-2 hash function family including SHA-224, SHA-256, SHA-384, and SHA-512.
description_source: https://crates.io/api/v1/crates/sha2
latest_known_version: 0.11.3
latest_known_version_source: https://crates.io/api/v1/crates/sha2
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/sha2
dependencies:
  - target: crates/cfg-if
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/sh/a2/sha2
    basis: declared
    phase: runtime
  - target: crates/cpufeatures
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/sh/a2/sha2
    basis: declared
    phase: runtime
  - target: crates/digest
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/sh/a2/sha2
    basis: declared
    phase: runtime
  - target: crates/digest
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/sh/a2/sha2
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sh/a2/sha2
    basis: declared
    phase: build
id: "sha2"
name: "sha2"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/sha2/0.11.3"
      title: "crates.io publisher metadata for sha2"
      published: null
      accessed: "2026-12-29"
      quote: "Pure Rust implementation of the SHA-2 hash function family including SHA-224, SHA-256, SHA-384, and SHA-512."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/sha2/0.11.3"
      title: "crates.io publisher metadata for sha2"
      published: null
      accessed: "2026-12-29"
      quote: "Pure Rust implementation of the SHA-2 hash function family including SHA-224, SHA-256, SHA-384, and SHA-512."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-13"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

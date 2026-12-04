---
schema_version: 3
description: Smallvec provides Rust vectors that keep small numbers of elements inline.
description_source: https://crates.io/api/v1/crates/smallvec
latest_known_version: 1.16.6
latest_known_version_source: https://crates.io/api/v1/crates/smallvec
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/smallvec
dependencies:
  - target: crates/arbitrary
    constraint: ^1
    usage: possible
    source: https://crates.io/api/v1/crates/smallvec/1.16.6/dependencies
  - target: crates/bincode
    constraint: ^2
    usage: possible
    source: https://crates.io/api/v1/crates/smallvec/1.16.6/dependencies
  - target: crates/malloc_size_of
    constraint: ^0.1
    usage: possible
    source: https://crates.io/api/v1/crates/smallvec/1.16.6/dependencies
  - target: crates/serde
    constraint: ^1
    usage: possible
    source: https://crates.io/api/v1/crates/smallvec/1.16.6/dependencies
  - target: crates/unty
    constraint: ^0.0.4
    usage: possible
    source: https://crates.io/api/v1/crates/smallvec/1.16.6/dependencies
id: "smallvec"
name: "smallvec"
kind: "package"
ecosystem: "crates"
vendor: "smallvec"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for smallvec"
      published: null
      accessed: "2026-12-03"
      quote: "'Small vector' optimization: store up to a small number of items on the stack"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for smallvec"
      published: null
      accessed: "2026-12-03"
      quote: "'Small vector' optimization: store up to a small number of items on the stack"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

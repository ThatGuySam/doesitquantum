---
schema_version: 3
description: A set of types for representing HTTP requests and responses.
description_source: https://crates.io/api/v1/crates/http
latest_known_version: 1.6.0
latest_known_version_source: https://crates.io/api/v1/crates/http
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate defines HTTP request and response types for caller-owned transports.
aliases: []
registry: crates/http
dependencies:
  - target: crates/bytes
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/ht/tp/http
    basis: declared
    phase: runtime
  - target: crates/doc-comment
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/ht/tp/http
    basis: declared
    phase: build
  - target: crates/itoa
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/ht/tp/http
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ht/tp/http
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ht/tp/http
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ht/tp/http
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ht/tp/http
    basis: declared
    phase: build
id: "http"
name: http (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "hyperium"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for http
      published: null
      accessed: 2026-12-03
      quote: A set of types for representing HTTP requests and responses.
    - url: https://docs.rs/crate/http/1.6.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A set of types for representing HTTP requests and responses.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for http
      published: null
      accessed: 2026-12-03
      quote: A set of types for representing HTTP requests and responses.
    - url: https://docs.rs/crate/http/1.6.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A set of types for representing HTTP requests and responses.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

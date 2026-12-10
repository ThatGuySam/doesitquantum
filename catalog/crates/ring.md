---
schema_version: 3
description: An experiment.
description_source: https://crates.io/api/v1/crates/ring
latest_known_version: 0.17.14
latest_known_version_source: https://crates.io/api/v1/crates/ring
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/ring
id: "ring"
name: "ring"
kind: "package"
ecosystem: "crates"
vendor: "briansmith"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The agreement API documents classical curve algorithms."
  sources:
    - url: "https://docs.rs/ring/latest/ring/agreement/index.html"
      title: "docs.rs · index.html"
      published: null
      accessed: "2026-12-03"
      quote: "X25519"
    - url: "https://github.com/briansmith/ring/issues/1685"
      title: "Closed upstream tracker"
      published: "2023-10-02"
      accessed: "2026-12-03"
      quote: "Add Kyber"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The signature module lists RSA, ECDSA and Ed25519."
  sources:
    - url: "https://docs.rs/ring/latest/ring/signature/index.html"
      title: "docs.rs · index.html"
      published: null
      accessed: "2026-12-03"
      quote: "ECDSA_*_ASN1"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-05"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://docs.rs/ring/latest/ring/agreement/index.html
    title: docs.rs · index.html
    published: null
    accessed: '2026-12-03'
    quote: X25519
    id: key-exchange-1
  - url: https://github.com/briansmith/ring/issues/1685
    title: Closed upstream tracker
    published: '2023-10-02'
    accessed: '2026-12-03'
    quote: Add Kyber
    id: key-exchange-2
  - url: https://docs.rs/ring/latest/ring/signature/index.html
    title: docs.rs · index.html
    published: null
    accessed: '2026-12-03'
    quote: ECDSA_*_ASN1
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The agreement API documents classical curve algorithms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: not-pq
        note: The signature module lists RSA, ECDSA and Ed25519.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: crates/cfg-if
    constraint: ^1.0.0
    usage: runtime
    source: https://index.crates.io/ri/ng/ring
    basis: declared
  - target: crates/getrandom
    constraint: ^0.2.10
    usage: runtime
    source: https://index.crates.io/ri/ng/ring
    basis: declared
  - target: crates/libc
    constraint: ^0.2.148
    usage: possible
    source: https://index.crates.io/ri/ng/ring
    basis: declared
  - target: crates/libc
    constraint: ^0.2.155
    usage: possible
    source: https://index.crates.io/ri/ng/ring
    basis: declared
  - target: crates/untrusted
    constraint: ^0.9
    usage: runtime
    source: https://index.crates.io/ri/ng/ring
    basis: declared
  - target: crates/windows-sys
    constraint: ^0.52
    usage: possible
    source: https://index.crates.io/ri/ng/ring
    basis: declared
---

Review the package’s key exchange and signature paths where it is used.

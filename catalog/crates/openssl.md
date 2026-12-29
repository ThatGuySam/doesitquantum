---
schema_version: 3
description: OpenSSL bindings.
description_source: https://crates.io/api/v1/crates/openssl
latest_known_version: 0.10.83
latest_known_version_source: https://index.crates.io/op/en/openssl
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/openssl
id: "openssl"
name: openssl (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "rust-openssl"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "The Rust TLS binding can inherit the OpenSSL 3.5 default. The first crate version was not established."
  sources:
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md"
      title: "raw.githubusercontent.com · NEWS.md"
      published: null
      accessed: "2026-12-03"
      quote: "The default TLS keyshares have been changed to offer X25519MLKEM768"
    - url: "https://github.com/rust-openssl/rust-openssl/pull/2532"
      title: "Open upstream tracker"
      published: "2025-12-03"
      accessed: "2026-12-03"
      quote: "Add bindings for ML-KEM"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.10.79"
  algorithm: "ML-DSA"
  note: "This release documents named ML-DSA key import and signing context support with OpenSSL 3.5 or later."
  sources:
    - url: "https://raw.githubusercontent.com/sfackler/rust-openssl/master/openssl/CHANGELOG.md"
      title: "raw.githubusercontent.com · CHANGELOG.md"
      published: null
      accessed: "2026-12-03"
      quote: "which binds a context string to an ML-DSA signing or verification operation."
    - url: "https://raw.githubusercontent.com/rust-openssl/rust-openssl/bf869697a7b704856c3c4b15dd6c1bafbac77fd4/openssl/src/pkey.rs"
      title: "Rust OpenSSL binding test for ML-DSA keys"
      published: null
      accessed: "2026-12-28"
      quote: "let key = PKey::private_key_from_seed(None, KeyType::ML_DSA_65, None, &xi).unwrap();"
summary: "Check which OpenSSL library the Rust application loads. Importing an ML-DSA key requires a compatible provider."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
    title: raw.githubusercontent.com · NEWS.md
    published: null
    accessed: '2026-12-03'
    quote: The default TLS keyshares have been changed to offer X25519MLKEM768
    id: key-exchange-1
  - url: https://github.com/rust-openssl/rust-openssl/pull/2532
    title: Open upstream tracker
    published: '2025-12-03'
    accessed: '2026-12-03'
    quote: Add bindings for ML-KEM
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/sfackler/rust-openssl/master/openssl/CHANGELOG.md
    title: raw.githubusercontent.com · CHANGELOG.md
    published: null
    accessed: '2026-12-03'
    quote: which binds a context string to an ML-DSA signing or verification operation.
    id: signatures-1
  - id: rust-openssl-ssl
    url: https://docs.rs/openssl/latest/openssl/ssl/index.html
    title: Rust OpenSSL TLS connector and acceptor
    quote: '`SslConnector` and `SslAcceptor` should be used in most cases'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Rust OpenSSL binding TLS
    operation: tls
    plane: data
    applies_when: The Rust application uses the openssl crate for TLS. The linked library and the configured groups determine which key shares it offers.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - rust-openssl-ssl
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The binding exposes this TLS role. The linked build’s version and configuration determine effective group support.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - rust-openssl-ssl
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: needs-info
        note: The binding exposes this TLS role. The linked build’s version and configuration determine effective group support.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - rust-openssl-ssl
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later for the hybrid group
        applies_when: The binding uses OpenSSL 3.5 with its default TLS groups intact to offer X25519MLKEM768.
        feature: Linked OpenSSL TLS implementation
        source_refs:
          - rust-openssl-ssl
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: Check the OpenSSL build loaded by the crate and the connector or acceptor configuration.
  - id: mldsa-api
    label: Rust OpenSSL ML-DSA operation
    operation: signing
    plane: data
    applies_when: The application uses an ML-DSA key with the Rust binding for signing or verification.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: This release documents named ML-DSA key import and signing context support with OpenSSL 3.5 or later.
        basis: primary
        since_version: 0.10.79
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later
        applies_when: The Rust binding calls OpenSSL 3.5 or later for the selected ML-DSA operation.
        feature: Linked ML-DSA implementation
        source_refs:
          - signatures-1
        selection: selected
        evaluation:
          status: unresolved
          note: The binding supplies the signing interface. The loaded library determines support.
dependencies:
  - target: crates/bitflags
    constraint: ^2.2.1
    usage: runtime
    source: https://index.crates.io/op/en/openssl
    basis: declared
    phase: runtime
  - target: crates/cfg-if
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/op/en/openssl
    basis: declared
    phase: runtime
  - target: crates/foreign-types
    constraint: ^0.3.1
    usage: runtime
    source: https://index.crates.io/op/en/openssl
    basis: declared
    phase: runtime
  - target: crates/hex
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/op/en/openssl
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/op/en/openssl
    basis: declared
    phase: runtime
  - target: crates/openssl-macros
    constraint: ^0.1.2
    usage: runtime
    source: https://index.crates.io/op/en/openssl
    basis: declared
    phase: runtime
  - target: crates/openssl-sys
    constraint: ^0.9.119
    usage: runtime
    source: https://index.crates.io/op/en/openssl
    basis: declared
    phase: runtime
---

Check which OpenSSL library the Rust application loads. Importing an ML-DSA key requires a compatible provider.

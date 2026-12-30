---
schema_version: 3
description: Versatile QUIC transport protocol implementation.
description_source: https://crates.io/api/v1/crates/quinn
latest_known_version: 0.11.12
latest_known_version_source: https://crates.io/api/v1/crates/quinn
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/quinn
id: "quinn"
name: "quinn"
kind: "package"
ecosystem: "crates"
vendor: "quinn-rs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Quinn 0.11.12 defaults to ring, which provides classical groups. Disable rustls-ring across the resolved feature set, enable rustls-aws-lc-rs and resolve Rustls 0.23.48 for X25519MLKEM768 preference on the QUIC handshake. A compatible peer is required.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://docs.rs/crate/quinn/0.11.12/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: '"runtime-tokio", "rustls-ring", "bloom",'
    - id: search-20261210-key-exchange-2
      url: https://docs.rs/crate/quinn/0.11.12/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: rustls-aws-lc-rs = [
    - id: search-20261210-key-exchange-3
      url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
      title: github.com · v/0.23.48
      published: null
      accessed: 2026-12-11
      quote: ring does not support post-quantum algorithms.
    - id: search-20261210-key-exchange-4
      url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
      title: github.com · v/0.23.48
      published: null
      accessed: 2026-12-11
      quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
    - id: search-20261210-key-exchange-5
      url: https://docs.rs/crate/quinn-proto/0.11.19/source/src/crypto/rustls.rs
      title: Quinn-proto 0.11.19 provider selection
      published: null
      accessed: 2026-12-19
      quote: '#[cfg(all(feature = "rustls-aws-lc-rs", not(feature = "rustls-ring")))] let provider = rustls::crypto::aws_lc_rs::default_provider();'
  requires:
    - flag
signatures:
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA
  note: Quinn's default ring provider is classical. Disable rustls-ring across the resolved feature set and enable rustls-aws-lc-rs with Rustls 0.23.44 or later in the 0.23 line and use an ML-DSA certificate trusted by the peer. Platform verifier support can vary by target.
  sources:
    - id: search-20261210-signatures-1
      url: https://docs.rs/crate/quinn/0.11.12/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: '"runtime-tokio", "rustls-ring", "bloom",'
    - id: search-20261210-signatures-2
      url: https://docs.rs/crate/quinn/0.11.12/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: rustls-aws-lc-rs = [
    - id: search-20261210-signatures-3
      url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
      title: github.com · v/0.23.48
      published: null
      accessed: 2026-12-11
      quote: ring does not support post-quantum algorithms.
    - id: search-20261210-signatures-4
      url: https://github.com/rustls/rustls/releases/tag/v/0.23.44
      title: github.com · v/0.23.44
      published: null
      accessed: 2026-12-11
      quote: Support for post-quantum secure ML-DSA certificates is now enabled by default in the aws-lc-rs crypto provider.
    - id: search-20261210-signatures-5
      url: https://docs.rs/crate/quinn-proto/0.11.19/source/src/crypto/rustls.rs
      title: Quinn-proto 0.11.19 provider selection
      published: null
      accessed: 2026-12-19
      quote: '#[cfg(all(feature = "rustls-aws-lc-rs", not(feature = "rustls-ring")))] let provider = rustls::crypto::aws_lc_rs::default_provider();'
  requires:
    - flag
    - private-pki
summary: Quinn 0.11.12 defaults to classical ring. For AWS-LC, disable rustls-ring and enable rustls-aws-lc-rs. With Rustls 0.23.48 and a compatible peer, this prefers hybrid X25519MLKEM768. ML-DSA also needs compatible credentials.
last_verified: "2026-12-19"
confidence: "primary"
headline_scope: quic
scope_sources:
  - url: https://docs.rs/crate/quinn/latest/features
    title: docs.rs · features
    published: null
    accessed: 2026-12-03
    quote: rustls-aws-lc-rs
    id: key-exchange-1
  - url: https://docs.rs/crate/quinn/0.11.12/source/Cargo.toml
    title: Quinn Cargo manifest
    published: null
    accessed: 2026-12-03
    quote: '"runtime-tokio", "rustls-ring", "bloom",'
    id: key-exchange-2
  - url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
    title: Rustls 0.23.48 release notes
    published: null
    accessed: 2026-12-03
    quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
    id: key-exchange-3
  - url: https://docs.rs/crate/quinn/latest/features
    title: docs.rs · features
    published: null
    accessed: 2026-12-03
    quote: rustls-aws-lc-rs
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/qu/in/quinn
    title: quinn 0.11.12 registry dependency declaration
    quote: '"name":"rustls","req":"^0.23.5"'
    published: null
    accessed: 2026-12-03
  - id: trace-provider-6
    url: https://docs.rs/crate/quinn/0.11.12/features
    title: Quinn QUIC TLS provider
    published: null
    accessed: 2026-12-10
    quote: rustls-ring
scopes:
  - id: quic
    label: Quinn QUIC TLS handshake
    operation: quic
    plane: data
    applies_when: Quinn 0.11.12 defaults to classical ring. For AWS-LC, disable rustls-ring and enable rustls-aws-lc-rs. With Rustls 0.23.48 and a compatible peer, this prefers hybrid X25519MLKEM768. ML-DSA also needs compatible credentials.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Quinn 0.11.12 defaults to ring, which provides classical groups. Disable rustls-ring across the resolved feature set, enable rustls-aws-lc-rs and resolve Rustls 0.23.48 for X25519MLKEM768 preference on the QUIC handshake. A compatible peer is required.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
          - search-20261210-key-exchange-5
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Quinn 0.11.12 defaults to ring, which provides classical groups. Disable rustls-ring across the resolved feature set, enable rustls-aws-lc-rs and resolve Rustls 0.23.48 for X25519MLKEM768 preference on the QUIC handshake. A compatible peer is required.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
          - search-20261210-key-exchange-5
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Quinn's default ring provider is classical. Disable rustls-ring across the resolved feature set and enable rustls-aws-lc-rs with Rustls 0.23.44 or later in the 0.23 line and use an ML-DSA certificate trusted by the peer. Platform verifier support can vary by target.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
          - search-20261210-signatures-4
          - search-20261210-signatures-5
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Quinn's default ring provider is classical. Disable rustls-ring across the resolved feature set and enable rustls-aws-lc-rs with Rustls 0.23.44 or later in the 0.23 line and use an ML-DSA certificate trusted by the peer. Platform verifier support can vary by target.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
          - search-20261210-signatures-4
          - search-20261210-signatures-5
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: rustls
        target: crates/rustls
        version_constraint: ^0.23.5 (optional)
        applies_when: Check rustls or a configured QUIC TLS backend for the effective algorithms.
        feature: Optional Rustls QUIC TLS integration
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.11.12 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: trace-2
    label: Quinn QUIC TLS provider
    operation: quic
    plane: data
    applies_when: QUIC when built with the upstream default rustls-ring feature. Custom configs and feature selection can change the crypto provider.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-6
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: crates/rustls
        version_constraint: rustls built with the Quinn-selected crypto provider
        applies_when: QUIC when built with the upstream default rustls-ring feature. Custom configs and feature selection can change the crypto provider.
        feature: Quinn QUIC TLS provider
        source_refs:
          - trace-provider-6
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: crates/rustls
        version_constraint: rustls built with the Quinn-selected crypto provider
        applies_when: QUIC when built with the upstream default rustls-ring feature. Custom configs and feature selection can change the crypto provider.
        feature: Quinn QUIC TLS provider
        source_refs:
          - trace-provider-6
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: crates/anyhow
    constraint: ^1.0.22
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/async-io
    constraint: ^2
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/async-std
    constraint: ^1.11
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/bencher
    constraint: ^0.1.5
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/bytes
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/cfg_aliases
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/clap
    constraint: ^4
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/crc
    constraint: ^3
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/directories-next
    constraint: ^2
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/futures-io
    constraint: ^0.3.19
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/pin-project-lite
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/quinn-proto
    constraint: ^0.11.18
    usage: runtime
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/quinn-udp
    constraint: ^0.5
    usage: runtime
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.10.1
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/rcgen
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/rustc-hash
    constraint: ^2
    usage: runtime
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/rustls
    constraint: ^0.23.5
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/smol
    constraint: ^2
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/socket2
    constraint: ">=0.5, <0.7"
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/thiserror
    constraint: ^2.0.3
    usage: runtime
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.28.1
    usage: runtime
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.28.1
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/tracing
    constraint: ^0.1.10
    usage: runtime
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
  - target: crates/tracing-futures
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/tracing-subscriber
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/url
    constraint: ^2
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: build
  - target: crates/web-time
    constraint: ^1
    usage: possible
    source: https://index.crates.io/qu/in/quinn
    basis: declared
    phase: runtime
---

Quinn 0.11.12 defaults to classical ring. For AWS-LC, disable rustls-ring and enable rustls-aws-lc-rs. With Rustls 0.23.48 and a compatible peer, this prefers hybrid X25519MLKEM768. ML-DSA also needs compatible credentials.

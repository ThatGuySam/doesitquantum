---
schema_version: 3
description: Rustls is a modern TLS library written in Rust.
description_source: https://crates.io/api/v1/crates/rustls
latest_known_version: 0.23.49
latest_known_version_source: https://index.crates.io/ru/st/rustls
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/rustls
id: "rustls"
name: "rustls"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "0.23.27"
  algorithm: "X25519MLKEM768"
  note: "AWS-LC offered the hybrid in 0.23.22 and prioritized it with default features from 0.23.27. From 0.23.48, AWS-LC prefers it even without prefer-post-quantum."
  sources:
    - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.27"
      title: "rustls/rustls v/0.23.27 release notes"
      published: "2025-05-05"
      accessed: "2026-12-03"
      quote: "Prefer post-quantum key exchange algorithms by default."
    - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.22"
      title: "rustls/rustls v/0.23.22 release notes"
      published: "2025-01-30"
      accessed: "2026-12-03"
      quote: "This is supported by default, but offered at a low algorithm negotiation priority"
    - url: "https://github.com/rustls/rustls/releases/tag/v/0.23.48"
      title: "Rustls 0.23.48 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features."
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.23.44"
  algorithm: "ML-DSA"
  note: "The default aws-lc-rs provider supports ML-DSA. Authentication requires configuring certificates and trust in a private hierarchy."
  sources:
    - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.44"
      title: "rustls/rustls v/0.23.44 release notes"
      published: "2026-09-07"
      accessed: "2026-12-03"
      quote: "Support for post-quantum secure ML-DSA certificates is now enabled by default"
    - url: "https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/builder.rs"
      title: "rustls server certificate builder"
      published: null
      accessed: "2026-12-28"
      quote: ".with_single_cert(certs, private_key)"
summary: "Select compatible credentials to authenticate with ML-DSA. The TLS key exchange preference is configured independently."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/rustls"
statements:
  - url: "https://github.com/rustls/rustls/releases/tag/v/0.23.48"
    title: "Rustls 0.23.48 release notes"
    published: "2026-12-03"
    accessed: "2026-12-03"
    quote: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features."
    publisher: "Rustls"
    kind: "release-notes"
  - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.44"
    title: "Release 0.23.44 · rustls/rustls"
    publisher: "rustls"
    published: "2026-09-07"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Support for post-quantum secure ML-DSA certificates is now enabled by default in the aws-lc-rs crypto provider."
  - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.27"
    title: "Release 0.23.27 · rustls/rustls"
    publisher: "rustls"
    published: "2025-05-05"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Prefer post-quantum key exchange algorithms by default."
  - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.22"
    title: "Release 0.23.22 · rustls/rustls"
    publisher: "rustls"
    published: "2025-01-30"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Support for post-quantum-secure key exchange using X25519MLKEM768 when using the aws-lc-rs provider."
headline_scope: tls
scope_sources:
  - url: https://github.com/rustls/rustls/releases/tag/v%2F0.23.27
    title: rustls/rustls v/0.23.27 release notes
    published: '2025-05-05'
    accessed: '2026-12-03'
    quote: Prefer post-quantum key exchange algorithms by default.
    id: key-exchange-1
  - url: https://github.com/rustls/rustls/releases/tag/v%2F0.23.22
    title: rustls/rustls v/0.23.22 release notes
    published: '2025-01-30'
    accessed: '2026-12-03'
    quote: This is supported by default, but offered at a low algorithm negotiation priority
    id: key-exchange-2
  - url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
    title: Rustls 0.23.48 release notes
    published: null
    accessed: '2026-12-03'
    quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
    id: key-exchange-3
  - url: https://github.com/rustls/rustls/releases/tag/v%2F0.23.44
    title: rustls/rustls v/0.23.44 release notes
    published: '2026-09-07'
    accessed: '2026-12-03'
    quote: Support for post-quantum secure ML-DSA certificates is now enabled by default
    id: signatures-1
  - id: rustls-aws-lc
    url: https://rustls.dev/docs/rustls/manual/_05_defaults/index.html
    title: Rustls TLS defaults
    quote: is available when using the aws-lc-rs provider
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/ru/st/rustls
    title: rustls 0.23.47 registry dependency declaration
    quote: '"name":"aws-lc-rs","req":"^1.18"'
    published: null
    accessed: '2026-12-03'
  - id: registry-3
    url: https://index.crates.io/ru/st/rustls
    title: rustls 0.23.47 registry dependency declaration
    quote: '"name":"webpki","req":"^0.103.14"'
    published: null
    accessed: '2026-12-03'
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/builder.rs"
    title: "rustls server certificate builder"
    published: null
    accessed: "2026-12-28"
    quote: ".with_single_cert(certs, private_key)"
scopes:
  - id: tls
    label: Rustls 0.23 TLS using AWS-LC
    operation: tls
    plane: data
    applies_when: Rustls 0.23.27 or later with the default AWS-LC and hybrid preference, or 0.23.48 or later on the 0.23 line using the AWS-LC provider.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - rustls-aws-lc
      - registry-2
      - registry-3
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: AWS-LC offered the hybrid in 0.23.22 and prioritized it with default features from 0.23.27. From 0.23.48, AWS-LC prefers it even without prefer-post-quantum.
        basis: primary
        since_version: 0.23.27
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: client
        capability: signatures
        status: pq-opt-in
        note: The default aws-lc-rs provider supports ML-DSA. Authentication requires configuring certificates and trust in a private hierarchy.
        basis: primary
        since_version: 0.23.44
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
      - role: server
        capability: key_exchange
        status: pq-default
        note: AWS-LC offered the hybrid in 0.23.22 and prioritized it with default features from 0.23.27. From 0.23.48, AWS-LC prefers it even without prefer-post-quantum.
        basis: primary
        since_version: 0.23.27
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: server
        capability: signatures
        status: pq-opt-in
        note: The default aws-lc-rs provider supports ML-DSA. Authentication requires configuring certificates and trust in a private hierarchy.
        basis: primary
        since_version: 0.23.44
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: aws-lc-rs
        target: crates/aws-lc-rs
        version_constraint: ^1.18 (optional)
        applies_when: Rustls 0.23.27 or later with the default AWS-LC and hybrid preference, or 0.23.48 or later on the 0.23 line using the AWS-LC provider.
        feature: Selected TLS crypto provider
        source_refs:
          - registry-2
          - rustls-aws-lc
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.23.47 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: client
        capability: signatures
        group: rustls-webpki
        target: crates/rustls-webpki
        version_constraint: ^0.103.14
        applies_when: Rustls 0.23.27 or later with the default AWS-LC and hybrid preference, or 0.23.48 or later on the 0.23 line using the AWS-LC provider.
        feature: Certificate signature verification
        source_refs:
          - registry-3
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.23.47 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/aws-lc-rs
    constraint: ^1.18
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: crates/base64
    constraint: ^0.22
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/bencher
    constraint: ^0.1.5
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/brotli
    constraint: ^8
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: crates/brotli-decompressor
    constraint: ^5.0.0
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: crates/env_logger
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/hashbrown
    constraint: ^0.15
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: crates/hex
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/log
    constraint: ^0.4.8
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: both
  - target: crates/macro_rules_attribute
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/num-bigint
    constraint: ^0.4.4
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/once_cell
    constraint: ^1.16
    usage: runtime
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: crates/rcgen
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/ring
    constraint: ^0.17
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: crates/rustls-pki-types
    constraint: ^1.12
    usage: runtime
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: crates/rustls-webpki
    constraint: ^0.103.14
    usage: runtime
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: crates/rustversion
    constraint: ^1.0.6
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/subtle
    constraint: ^2.5.0
    usage: runtime
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: crates/time
    constraint: ^0.3.6
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/webpki-roots
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/x509-parser
    constraint: ^0.17
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: build
  - target: crates/zeroize
    constraint: ^1.8
    usage: runtime
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: crates/zlib-rs
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/ru/st/rustls
    basis: declared
    phase: runtime
  - target: standard/ecdh
    constraint: Classical provider or group selection, including ring. The AWS-LC hybrid default has a separate scope.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Classical provider or group selection, including ring. The AWS-LC hybrid default has a separate scope.
    source: https://raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/src/crypto/aws_lc_rs/mod.rs
  - target: standard/x25519
    constraint: Classical provider or group selection, including ring. The AWS-LC hybrid default has a separate scope.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Classical provider or group selection, including ring. The AWS-LC hybrid default has a separate scope.
    source: https://raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/src/crypto/aws_lc_rs/mod.rs
---

Select compatible credentials to authenticate with ML-DSA. The TLS key exchange preference is configured independently.

## Official statements

- [Rustls 0.23.48 release notes](<https://github.com/rustls/rustls/releases/tag/v/0.23.48>) · 2026-12-03
- [Release 0.23.44 · rustls/rustls](<https://github.com/rustls/rustls/releases/tag/v%2F0.23.44>) · 2026-09-07
- [Release 0.23.27 · rustls/rustls](<https://github.com/rustls/rustls/releases/tag/v%2F0.23.27>) · 2025-05-05
- [Release 0.23.22 · rustls/rustls](<https://github.com/rustls/rustls/releases/tag/v%2F0.23.22>) · 2025-01-30

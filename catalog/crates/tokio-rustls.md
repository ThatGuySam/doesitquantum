---
schema_version: 3
description: Asynchronous TLS/SSL streams for Tokio using Rustls.
description_source: https://crates.io/api/v1/crates/tokio-rustls
latest_known_version: 0.26.6
latest_known_version_source: https://crates.io/api/v1/crates/tokio-rustls
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/tokio-rustls
id: "tokio-rustls"
name: "tokio-rustls"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: Tokio Rustls 0.26.6 selects AWS-LC by default and requires Rustls 0.23.27 or newer in the 0.23 line. Its documented default build offers X25519MLKEM768. At 0.23.27 without prefer-post-quantum the group is lower priority. Rustls 0.23.48 prefers it even without that feature. The peer and supplied configuration determine negotiation.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://docs.rs/crate/tokio-rustls/0.26.6/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: aws_lc_rs = ["rustls/aws_lc_rs"]
    - id: search-20261210-key-exchange-2
      url: https://docs.rs/crate/tokio-rustls/0.26.6/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: default = [ "logging", "tls12", "aws_lc_rs",
    - id: search-20261210-key-exchange-3
      url: https://docs.rs/crate/tokio-rustls/0.26.6/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: version = "0.23.27"
    - id: search-20261210-key-exchange-4
      url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.27/rustls/src/crypto/aws_lc_rs/mod.rs
      title: raw.githubusercontent.com · aws_lc_rs/mod.rs
      published: null
      accessed: 2026-12-11
      quote: '#[cfg(not(feature = "prefer-post-quantum"))] kx_group::X25519MLKEM768'
    - id: search-20261210-key-exchange-5
      url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
      title: github.com · v/0.23.48
      published: null
      accessed: 2026-12-11
      quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
signatures:
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA
  note: Resolve Rustls 0.23.44 or newer in the 0.23 line with the AWS-LC provider and install an ML-DSA certificate and suitable private trust roots. The allowed Rustls dependency range starts before ML-DSA support.
  sources:
    - id: search-20261210-signatures-1
      url: https://docs.rs/crate/tokio-rustls/0.26.6/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: aws_lc_rs = ["rustls/aws_lc_rs"]
    - id: search-20261210-signatures-2
      url: https://docs.rs/crate/tokio-rustls/0.26.6/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: version = "0.23.27"
    - id: search-20261210-signatures-3
      url: https://github.com/rustls/rustls/releases/tag/v/0.23.44
      title: github.com · v/0.23.44
      published: null
      accessed: 2026-12-11
      quote: Support for post-quantum secure ML-DSA certificates is now enabled by default in the aws-lc-rs crypto provider.
  requires:
    - private-pki
    - client-upgrade-config
summary: Tokio Rustls 0.26.6 defaults to AWS-LC and prefers hybrid key exchange with compatible peers. ML-DSA needs a supporting Rustls version and suitable credentials.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/rustls/tokio-rustls/main/README.md
    title: Tokio Rustls README
    published: null
    accessed: '2026-12-03'
    quote: use tokio_rustls::rustls::crypto::aws_lc_rs::default_provider;
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/rustls/tokio-rustls/main/README.md
    title: Tokio Rustls README
    published: null
    accessed: '2026-12-03'
    quote: use tokio_rustls::rustls::crypto::aws_lc_rs::default_provider;
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/to/ki/tokio-rustls
    title: tokio-rustls 0.26.6 registry dependency declaration
    quote: '"name":"rustls","req":"^0.23.27"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Tokio Rustls TLS connector or acceptor
    operation: tls
    plane: data
    applies_when: Tokio Rustls 0.26.6 defaults to AWS-LC and prefers hybrid key exchange with compatible peers. ML-DSA needs a supporting Rustls version and suitable credentials.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Tokio Rustls 0.26.6 selects AWS-LC by default and requires Rustls 0.23.27 or newer in the 0.23 line. Its documented default build offers X25519MLKEM768. At 0.23.27 without prefer-post-quantum the group is lower priority. Rustls 0.23.48 prefers it even without that feature. The peer and supplied configuration determine negotiation.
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
        status: pq-default
        note: Tokio Rustls 0.26.6 selects AWS-LC by default and requires Rustls 0.23.27 or newer in the 0.23 line. Its documented default build offers X25519MLKEM768. At 0.23.27 without prefer-post-quantum the group is lower priority. Rustls 0.23.48 prefers it even without that feature. The peer and supplied configuration determine negotiation.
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
        note: Resolve Rustls 0.23.44 or newer in the 0.23 line with the AWS-LC provider and install an ML-DSA certificate and suitable private trust roots. The allowed Rustls dependency range starts before ML-DSA support.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Resolve Rustls 0.23.44 or newer in the 0.23 line with the AWS-LC provider and install an ML-DSA certificate and suitable private trust roots. The allowed Rustls dependency range starts before ML-DSA support.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: rustls
        target: crates/rustls
        version_constraint: ^0.23.27
        applies_when: Check rustls and its selected crypto provider for the effective algorithms.
        feature: TLS protocol and provider selection
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.26.6 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/argh
    constraint: ^0.1.1
    usage: possible
    source: https://index.crates.io/to/ki/tokio-rustls
    basis: declared
    phase: build
  - target: crates/futures-util
    constraint: ^0.3.1
    usage: possible
    source: https://index.crates.io/to/ki/tokio-rustls
    basis: declared
    phase: build
  - target: crates/lazy_static
    constraint: ^1.1
    usage: possible
    source: https://index.crates.io/to/ki/tokio-rustls
    basis: declared
    phase: build
  - target: crates/rcgen
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/to/ki/tokio-rustls
    basis: declared
    phase: build
  - target: crates/rustls
    constraint: ^0.23.27
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-rustls
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-rustls
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-rustls
    basis: declared
    phase: build
  - target: crates/webpki-roots
    constraint: ^1
    usage: possible
    source: https://index.crates.io/to/ki/tokio-rustls
    basis: declared
    phase: build
---

Tokio Rustls 0.26.6 defaults to AWS-LC and prefers hybrid key exchange with compatible peers. ML-DSA needs a supporting Rustls version and suitable credentials.

---
schema_version: 3
description: A C99 implementation of the TLS/SSL protocols.
description_source: https://crates.io/api/v1/crates/s2n-tls
latest_known_version: 0.3.51
latest_known_version_source: https://index.crates.io/s2/n-/s2n-tls
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/s2n-tls
id: "s2n-tls"
name: "s2n-tls"
kind: "package"
ecosystem: "crates"
vendor: "aws"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.3.5"
  algorithm: "hybrid ML-KEM"
  note: "Upstream native v1.5.6 added ML-KEM security policies and coincides with Rust 0.3.5. Select a compatible policy and provider."
  sources:
    - url: "https://github.com/aws/s2n-tls/releases/tag/v1.5.6"
      title: "aws/s2n-tls v1.5.6 release notes"
      published: "2024-10-23"
      accessed: "2026-12-03"
      quote: "Add new MLKEM TLS Policies"
    - url: "https://raw.githubusercontent.com/aws/s2n-tls/04347be886c0ab037ae8501175c3255d34c66ab0/bindings/rust/extended/s2n-tls/src/config.rs"
      title: "s2n-tls Rust security policy configuration"
      published: null
      accessed: "2026-12-28"
      quote: "pub fn set_security_policy(&mut self, policy: &security::Policy) -> Result<&mut Self, Error> {"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.3.20"
  algorithm: "ML-DSA"
  note: "Select a compatible provider and certificate policy. Native s2n-tls v1.5.19 added the support."
  sources:
    - url: "https://docs.rs/crate/s2n-tls-sys/0.3.20/source/lib/tls/s2n_signature_scheme.c"
      title: "docs.rs · s2n_signature_scheme.c"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA"
    - url: "https://github.com/aws/s2n-tls/releases/tag/v1.5.19"
      title: "aws/s2n-tls v1.5.19 release notes"
      published: "2025-05-22"
      accessed: "2026-12-03"
      quote: "Adds support for post-quantum ML-DSA certificates"
    - url: "https://raw.githubusercontent.com/aws/s2n-tls/04347be886c0ab037ae8501175c3255d34c66ab0/bindings/rust/extended/s2n-tls/src/config.rs"
      title: "s2n-tls Rust certificate configuration"
      published: null
      accessed: "2026-12-28"
      quote: "pub fn load_pem(&mut self, certificate: &[u8], private_key: &[u8]) -> Result<&mut Self, Error> {"
summary: "Check the native s2n-tls library and its provider. Choose a compatible security policy for hybrid exchange and credentials for ML-DSA."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/aws/s2n-tls/releases/tag/v1.5.6
    title: aws/s2n-tls v1.5.6 release notes
    published: '2024-10-23'
    accessed: '2026-12-03'
    quote: Add new MLKEM TLS Policies
    id: key-exchange-1
  - url: https://docs.rs/crate/s2n-tls-sys/0.3.20/source/lib/tls/s2n_signature_scheme.c
    title: docs.rs · s2n_signature_scheme.c
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA
    id: signatures-1
  - url: https://github.com/aws/s2n-tls/releases/tag/v1.5.19
    title: aws/s2n-tls v1.5.19 release notes
    published: '2025-05-22'
    accessed: '2026-12-03'
    quote: Adds support for post-quantum ML-DSA certificates
    id: signatures-2
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/aws/s2n-tls/04347be886c0ab037ae8501175c3255d34c66ab0/bindings/rust/extended/s2n-tls/src/config.rs"
    title: "s2n-tls Rust security policy configuration"
    published: null
    accessed: "2026-12-28"
    quote: "pub fn set_security_policy(&mut self, policy: &security::Policy) -> Result<&mut Self, Error> {"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/aws/s2n-tls/04347be886c0ab037ae8501175c3255d34c66ab0/bindings/rust/extended/s2n-tls/src/config.rs"
    title: "s2n-tls Rust certificate configuration"
    published: null
    accessed: "2026-12-28"
    quote: "pub fn load_pem(&mut self, certificate: &[u8], private_key: &[u8]) -> Result<&mut Self, Error> {"
scopes:
  - id: tls
    label: s2n TLS configured hybrid policy
    operation: tls
    plane: data
    applies_when: The native s2n TLS build linked by the crate, with a compatible ML-KEM policy and credentials.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Upstream native v1.5.6 added ML-KEM security policies and coincides with Rust 0.3.5. Select a compatible policy and provider.
        basis: primary
        since_version: 0.3.5
        algorithm: hybrid ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Select a compatible provider and certificate policy. Native s2n-tls v1.5.19 added the support.
        basis: primary
        since_version: 0.3.20
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Upstream native v1.5.6 added ML-KEM security policies and coincides with Rust 0.3.5. Select a compatible policy and provider.
        basis: primary
        since_version: 0.3.5
        algorithm: hybrid ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Select a compatible provider and certificate policy. Native s2n-tls v1.5.19 added the support.
        basis: primary
        since_version: 0.3.20
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: crates/bytes
    constraint: ^1.11.1
    usage: possible
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: build
  - target: crates/checkers
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: build
  - target: crates/errno
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: runtime
  - target: crates/foreign-types
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: build
  - target: crates/futures-test
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4
    usage: runtime
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.121
    usage: runtime
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: runtime
  - target: crates/openssl
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: build
  - target: crates/openssl-sys
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: build
  - target: crates/pin-project-lite
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: runtime
  - target: crates/s2n-tls-sys
    constraint: =0.3.51
    usage: runtime
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: runtime
  - target: crates/temp-env
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/s2/n-/s2n-tls
    basis: declared
    phase: build
---

Check the native s2n-tls library and its provider. Choose a compatible security policy for hybrid exchange and credentials for ML-DSA.

---
schema_version: 3
description: Rust is a systems programming language and toolchain.
description_source: https://rust-lang.org/
latest_known_version: 1.101.0
latest_known_version_source: https://static.rust-lang.org/dist/channel-rust-stable.toml
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The Rust standard library creates TCP and UDP connections.
aliases: []
id: "rust"
name: "Rust"
kind: "runtime"
ecosystem: "runtime"
vendor: "Rust Project"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: This entry covers the Rust standard library’s networking APIs. TLS comes from an application dependency.
  sources:
    - url: https://raw.githubusercontent.com/rust-lang/rust/1.101.0/RELEASES.md
      title: Rust 1.101.0 release notes
      published: null
      accessed: 2027-01-01
      quote: "Version 1.101.0 (2026-12-24)"
    - url: https://doc.rust-lang.org/1.101.0/std/net/
      title: Rust 1.101.0 standard-library networking
      published: null
      accessed: 2027-01-01
      quote: Networking primitives for TCP/UDP communication.
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers the Rust standard library’s networking APIs. TLS comes from an application dependency."
  sources:
    - url: "https://doc.rust-lang.org/1.101.0/std/net/"
      title: "Rust 1.101.0 standard-library networking"
      published: null
      accessed: "2027-01-01"
      quote: "Networking primitives for TCP/UDP communication."
summary: "Inspect Cargo.lock and enabled features to identify which TLS implementation is used."
last_verified: "2027-01-01"
confidence: "primary"
headline_scope: raw-socket
scope_sources:
  - url: https://doc.rust-lang.org/1.101.0/std/net/
    title: Rust 1.101.0 standard-library networking
    published: null
    accessed: '2027-01-01'
    quote: Networking primitives for TCP/UDP communication.
    id: key-exchange-1
  - url: https://doc.rust-lang.org/1.101.0/std/net/
    title: Rust 1.101.0 standard-library networking
    published: null
    accessed: '2027-01-01'
    quote: Networking primitives for TCP/UDP communication.
    id: signatures-1
scopes:
  - id: raw-socket
    label: Rust standard library TCP and UDP
    operation: raw-socket
    plane: data
    applies_when: The Rust standard library networking primitives. Application TLS is a separate dependency.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures:
        status: none
        note: Rust std::net supplies TCP and UDP primitives. TLS is implemented separately by application dependencies.
        source_refs:
          - key-exchange-1
    requirements: []
---

Inspect Cargo.lock and enabled features to identify which TLS implementation is used.

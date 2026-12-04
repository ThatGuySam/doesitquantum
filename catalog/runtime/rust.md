---
schema_version: 2
id: "rust"
name: "Rust"
kind: "runtime"
ecosystem: "runtime"
vendor: "Rust Project"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers the Rust standard library’s networking APIs. TLS comes from an application dependency."
  sources:
    - url: "https://doc.rust-lang.org/std/net/"
      title: "Rust standard-library networking"
      published: null
      accessed: "2026-12-03"
      quote: "Networking primitives for TCP/UDP communication."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers the Rust standard library’s networking APIs. TLS comes from an application dependency."
  sources:
    - url: "https://doc.rust-lang.org/std/net/"
      title: "Rust standard-library networking"
      published: null
      accessed: "2026-12-03"
      quote: "Networking primitives for TCP/UDP communication."
summary: "Inspect Cargo.lock and enabled features to identify which TLS implementation is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: raw-socket
scope_sources:
  - url: https://doc.rust-lang.org/std/net/
    title: Rust standard-library networking
    published: null
    accessed: '2026-12-03'
    quote: Networking primitives for TCP/UDP communication.
    id: key-exchange-1
  - url: https://doc.rust-lang.org/std/net/
    title: Rust standard-library networking
    published: null
    accessed: '2026-12-03'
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

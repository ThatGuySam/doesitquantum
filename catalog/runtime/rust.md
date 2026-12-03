---
schema_version: 1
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
---

Inspect Cargo.lock and enabled features to identify which TLS implementation is used.

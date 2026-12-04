---
schema_version: 3
description: This Rust crate runs a C compiler from a Cargo build script.
description_source: https://crates.io/api/v1/crates/cc
latest_known_version: 1.13.0
latest_known_version_source: https://crates.io/api/v1/crates/cc
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/cc
dependencies:
  - target: crates/find-msvc-tools
    constraint: ^0.1.17
    usage: runtime
    source: https://crates.io/api/v1/crates/cc/1.13.0/dependencies
  - target: crates/jobserver
    constraint: ^0.1.32
    usage: possible
    source: https://crates.io/api/v1/crates/cc/1.13.0/dependencies
  - target: crates/libc
    constraint: ^0.2.168
    usage: possible
    source: https://crates.io/api/v1/crates/cc/1.13.0/dependencies
  - target: crates/shlex
    constraint: ^2.0.1
    usage: runtime
    source: https://crates.io/api/v1/crates/cc/1.13.0/dependencies
id: "cc"
name: "cc"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for cc"
      published: null
      accessed: "2026-12-03"
      quote: "A build-time dependency for Cargo build scripts to assist in invoking the native C compiler to compile native C code into a"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for cc"
      published: null
      accessed: "2026-12-03"
      quote: "A build-time dependency for Cargo build scripts to assist in invoking the native C compiler to compile native C code into a"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

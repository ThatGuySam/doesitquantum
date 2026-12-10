---
schema_version: 3
description: Native bindings to the libssh2 library.
description_source: https://crates.io/api/v1/crates/libssh2-sys
latest_known_version: 0.3.4
latest_known_version_source: https://crates.io/api/v1/crates/libssh2-sys
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/libssh2-sys
id: "libssh2-sys"
name: "libssh2-sys"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The native bindings use libssh2 with a selected build and crypto provider."
  sources:
    - url: "https://raw.githubusercontent.com/rust-lang/ssh2-rs/master/libssh2-sys/Cargo.toml"
      title: "libssh2-sys package manifest"
      published: null
      accessed: "2026-12-03"
      quote: "name = \"libssh2-sys\""
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The native bindings use libssh2 with a selected build and crypto provider."
  sources:
    - url: "https://raw.githubusercontent.com/rust-lang/ssh2-rs/master/libssh2-sys/Cargo.toml"
      title: "libssh2-sys package manifest"
      published: null
      accessed: "2026-12-03"
      quote: "name = \"libssh2-sys\""
summary: "Check libssh2 and its crypto backend for the effective algorithms."
last_verified: "2026-12-08"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/master/libssh2-sys/Cargo.toml
    title: libssh2-sys package manifest
    published: null
    accessed: '2026-12-08'
    quote: name = "libssh2-sys"
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/master/libssh2-sys/Cargo.toml
    title: libssh2-sys package manifest
    published: null
    accessed: '2026-12-08'
    quote: name = "libssh2-sys"
    id: signatures-1
scopes:
  - id: ssh
    label: Native libssh2 outbound SSH binding
    operation: ssh
    plane: data
    applies_when: Check libssh2 and its crypto backend for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The native bindings use libssh2 with a selected build and crypto provider.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: crates/libc
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
  - target: crates/libz-sys
    constraint: ^1.1.0
    usage: runtime
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
  - target: crates/openssl-sys
    constraint: ^0.9.35
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
---

Check libssh2 and its crypto backend for the effective algorithms.

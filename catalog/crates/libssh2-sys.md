---
schema_version: 2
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
    - url: "https://raw.githubusercontent.com/alexcrichton/ssh2-rs/master/libssh2-sys/Cargo.toml"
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
    - url: "https://raw.githubusercontent.com/alexcrichton/ssh2-rs/master/libssh2-sys/Cargo.toml"
      title: "libssh2-sys package manifest"
      published: null
      accessed: "2026-12-03"
      quote: "name = \"libssh2-sys\""
summary: "Check libssh2 and its crypto backend for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/alexcrichton/ssh2-rs/master/libssh2-sys/Cargo.toml
    title: libssh2-sys package manifest
    published: null
    accessed: '2026-12-03'
    quote: name = "libssh2-sys"
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/alexcrichton/ssh2-rs/master/libssh2-sys/Cargo.toml
    title: libssh2-sys package manifest
    published: null
    accessed: '2026-12-03'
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
---

Check libssh2 and its crypto backend for the effective algorithms.

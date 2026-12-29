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
summary: "The libssh2-sys crate binds to native libssh2. The SSH key exchange and signature algorithms depend on that build and its crypto provider."
last_verified: "2026-12-08"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/master/libssh2-sys/Cargo.toml
    title: libssh2-sys package manifest
    published: null
    accessed: 2026-12-08
    quote: name = "libssh2-sys"
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/master/libssh2-sys/Cargo.toml
    title: libssh2-sys package manifest
    published: null
    accessed: 2026-12-08
    quote: name = "libssh2-sys"
    id: signatures-1
  - id: trace-provider-3
    url: https://docs.rs/crate/libssh2-sys/0.3.4/source/Cargo.toml
    title: Native libssh2 bindings
    published: null
    accessed: 2026-12-10
    quote: Native bindings to the libssh2 library
scopes:
  - id: ssh
    label: Native libssh2 outbound SSH binding
    operation: ssh
    plane: data
    applies_when: A Rust client calls the native libssh2 library through libssh2-sys to establish an SSH session.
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
  - id: trace-2
    label: Native libssh2 bindings
    operation: ssh
    plane: data
    applies_when: SSH through the selected native libssh2 library.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: tool/libssh2
        version_constraint: Vendored or system libssh2 build and crypto backend
        applies_when: SSH through the selected native libssh2 library.
        feature: Native libssh2 bindings
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: tool/libssh2
        version_constraint: Vendored or system libssh2 build and crypto backend
        applies_when: SSH through the selected native libssh2 library.
        feature: Native libssh2 bindings
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: crates/cc
    constraint: ^1.0.25
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: runtime
  - target: crates/libz-sys
    constraint: ^1.1.0
    usage: runtime
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: runtime
  - target: crates/openssl-sys
    constraint: ^0.9.35
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: runtime
  - target: crates/pkg-config
    constraint: ^0.3.11
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: build
  - target: crates/semver
    constraint: ^1
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: build
  - target: crates/vcpkg
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: build
---

The libssh2-sys crate binds to native libssh2. The SSH key exchange and signature algorithms depend on that build and its crypto provider.

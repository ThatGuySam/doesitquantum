---
schema_version: 3
description: Bindings to libssh2 for interacting with SSH servers and executing remote commands, forwarding local ports, etc.
description_source: https://crates.io/api/v1/crates/ssh2
latest_known_version: 0.9.7
latest_known_version_source: https://crates.io/api/v1/crates/ssh2
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/ssh2
id: "ssh2"
name: ssh2 (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Rust wrapper uses libssh2 and the configured cryptographic backend. The README does not establish SSH negotiation results."
  sources:
    - url: "https://raw.githubusercontent.com/alexcrichton/ssh2-rs/master/README.md"
      title: "ssh2-rs README"
      published: null
      accessed: "2026-12-03"
      quote: "This library depends on OpenSSL."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Rust wrapper uses libssh2 and the configured cryptographic backend. The README does not establish SSH negotiation results."
  sources:
    - url: "https://raw.githubusercontent.com/alexcrichton/ssh2-rs/master/README.md"
      title: "ssh2-rs README"
      published: null
      accessed: "2026-12-03"
      quote: "This library depends on OpenSSL."
summary: "The Rust ssh2 crate wraps libssh2. Its SSH key exchange and host key algorithms depend on the native library and configured provider."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/alexcrichton/ssh2-rs/master/README.md
    title: ssh2-rs README
    published: null
    accessed: 2026-12-03
    quote: This library depends on OpenSSL.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/alexcrichton/ssh2-rs/master/README.md
    title: ssh2-rs README
    published: null
    accessed: 2026-12-03
    quote: This library depends on OpenSSL.
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/ss/h2/ssh2
    title: ssh2 0.9.7 registry dependency declaration
    quote: '"name":"libssh2-sys","req":"^0.3.4"'
    published: null
    accessed: 2026-12-03
  - id: trace-provider-4
    url: https://crates.io/api/v1/crates/ssh2/0.9.7/dependencies
    title: Rust ssh2 client
    published: null
    accessed: 2026-12-10
    quote: libssh2-sys
scopes:
  - id: ssh
    label: Rust ssh2 outbound SSH
    operation: ssh
    plane: data
    applies_when: A Rust application uses ssh2 to open an SSH session.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The Rust wrapper uses libssh2 and the configured cryptographic backend. The README does not establish SSH negotiation results.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: libssh2-sys
        target: crates/libssh2-sys
        version_constraint: ^0.3.4
        applies_when: The ssh2 crate calls libssh2 through libssh2-sys for SSH key exchange.
        feature: Native libssh2 binding
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.9.7 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: trace-2
    label: Rust ssh2 client
    operation: ssh
    plane: data
    applies_when: SSH through the libssh2 bindings declared by ssh2.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-4
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: crates/libssh2-sys
        version_constraint: libssh2-sys selected by Cargo
        applies_when: SSH through the libssh2 bindings declared by ssh2.
        feature: Rust ssh2 client
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: crates/libssh2-sys
        version_constraint: libssh2-sys selected by Cargo
        applies_when: SSH through the libssh2 bindings declared by ssh2.
        feature: Rust ssh2 client
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: crates/bitflags
    constraint: ^2
    usage: runtime
    source: https://index.crates.io/ss/h2/ssh2
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/ss/h2/ssh2
    basis: declared
    phase: runtime
  - target: crates/libssh2-sys
    constraint: ^0.3.4
    usage: runtime
    source: https://index.crates.io/ss/h2/ssh2
    basis: declared
    phase: runtime
  - target: crates/parking_lot
    constraint: ^0.12
    usage: runtime
    source: https://index.crates.io/ss/h2/ssh2
    basis: declared
    phase: runtime
  - target: crates/tempfile
    constraint: ^3
    usage: possible
    source: https://index.crates.io/ss/h2/ssh2
    basis: declared
    phase: build
---

The Rust ssh2 crate wraps libssh2. Its SSH key exchange and host key algorithms depend on the native library and configured provider.

---
schema_version: 3
description: The jobserver crate coordinates parallel jobs across Rust tools and GNU Make processes.
description_source: https://raw.githubusercontent.com/rust-lang/jobserver-rs/3a2a60aec2514a2b0108c8d42e16abefce198641/README.md
latest_known_version: 0.1.36
latest_known_version_source: https://index.crates.io/jo/bs/jobserver
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The jobserver coordinates local processes through pipes or operating system semaphores.
aliases: []
registry: crates/jobserver
id: jobserver
name: jobserver
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/rust-lang/jobserver-rs/3a2a60aec2514a2b0108c8d42e16abefce198641/README.md
      title: jobserver 0.1.36 README
      published: null
      accessed: 2026-12-28
      quote: An implementation of the GNU Make jobserver for Rust.
    - url: https://raw.githubusercontent.com/rust-lang/jobserver-rs/3a2a60aec2514a2b0108c8d42e16abefce198641/src/lib.rs
      title: jobserver 0.1.36 interprocess coordination
      published: null
      accessed: 2026-12-28
      quote: |-
        basically boils down to a cross-process semaphore. On Unix this is
        //! implemented with the `pipe` syscall and read/write ends of a pipe and on
        //! Windows this is implemented literally with IPC semaphores.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/rust-lang/jobserver-rs/3a2a60aec2514a2b0108c8d42e16abefce198641/README.md
      title: jobserver 0.1.36 README
      published: null
      accessed: 2026-12-28
      quote: An implementation of the GNU Make jobserver for Rust.
    - url: https://raw.githubusercontent.com/rust-lang/jobserver-rs/3a2a60aec2514a2b0108c8d42e16abefce198641/src/lib.rs
      title: jobserver 0.1.36 interprocess coordination
      published: null
      accessed: 2026-12-28
      quote: |-
        basically boils down to a cross-process semaphore. On Unix this is
        //! implemented with the `pipe` syscall and read/write ends of a pipe and on
        //! Windows this is implemented literally with IPC semaphores.
summary: Sharing job slots between local processes requires neither key exchange nor digital signing.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/rust-lang/jobserver-rs
dependencies:
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/jo/bs/jobserver
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.171
    usage: possible
    source: https://index.crates.io/jo/bs/jobserver
    basis: declared
    phase: runtime
  - target: crates/nix
    constraint: ^0.31.3
    usage: possible
    source: https://index.crates.io/jo/bs/jobserver
    basis: declared
    phase: build
    relationship: context
    scope: Unix-only development dependency with the file system feature enabled.
  - target: crates/tempfile
    constraint: ^3.10.1
    usage: possible
    source: https://index.crates.io/jo/bs/jobserver
    basis: declared
    phase: build
---

Sharing job slots between local processes requires neither key exchange nor digital signing.

The [platform notes](https://raw.githubusercontent.com/rust-lang/jobserver-rs/3a2a60aec2514a2b0108c8d42e16abefce198641/src/lib.rs) describe pipes on Unix and semaphores on Windows.

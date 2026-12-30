---
schema_version: 3
description: Safe Rust bindings to POSIX/Unix/Linux/Winsock-like syscalls.
description_source: https://crates.io/api/v1/crates/rustix
latest_known_version: 1.1.7
latest_known_version_source: https://index.crates.io/ru/st/rustix
latest_known_version_checked: 2026-12-22
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/rustix
dependencies:
  - target: crates/bitflags
    constraint: ^2.9.2
    usage: runtime
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: build
  - target: crates/errno
    constraint: ^0.3.10
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: build
  - target: crates/errno
    constraint: ^0.3.10
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: runtime
  - target: crates/flate2
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2.192
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2.192
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: runtime
  - target: crates/linux-raw-sys
    constraint: ^0.12
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: runtime
  - target: crates/memoffset
    constraint: ^0.9.0
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: build
  - target: crates/once_cell
    constraint: ^1.20.3
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: build
  - target: crates/rustc-std-workspace-alloc
    constraint: ^1.0.1
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: runtime
  - target: crates/rustc-std-workspace-core
    constraint: ^1.0.1
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: runtime
  - target: crates/serial_test
    constraint: ^2.0.0
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: build
  - target: crates/static_assertions
    constraint: ^1.1.0
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: build
  - target: crates/tempfile
    constraint: ^3.5.0
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: build
  - target: crates/windows-sys
    constraint: ">=0.52, <0.102"
    usage: possible
    source: https://index.crates.io/ru/st/rustix
    basis: declared
    phase: runtime
id: "rustix"
name: "rustix"
kind: "package"
ecosystem: "crates"
vendor: "bytecodealliance"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://docs.rs/rustix/1.1.7/rustix/"
      title: "rustix 1.1.7 system call wrappers"
      published: null
      accessed: "2026-12-24"
      quote: "rustix provides efficient memory-safe and I/O-safe wrappers to POSIX-like, Unix-like, Linux, and Winsock syscall-like APIs, with configurable backends."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://docs.rs/rustix/1.1.7/rustix/"
      title: "rustix 1.1.7 system call wrappers"
      published: null
      accessed: "2026-12-24"
      quote: "rustix provides efficient memory-safe and I/O-safe wrappers to POSIX-like, Unix-like, Linux, and Winsock syscall-like APIs, with configurable backends."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-24"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

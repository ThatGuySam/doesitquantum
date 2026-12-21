---
schema_version: 3
description: Rust friendly bindings to *nix APIs.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.32.0
latest_known_version_source: https://index.crates.io/3/n/nix
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The crate exposes POSIX socket operations, including connect, bind, sendmsg and related system calls.
aliases: []
registry: crates/nix
id: nix
name: nix
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The connect function calls libc::connect. Check the TLS implementation used by the caller."
  sources:
    - url: https://raw.githubusercontent.com/nix-rust/nix/v0.32.0/src/sys/socket/mod.rs
      title: "nix 0.32.0 socket implementation"
      published: null
      accessed: "2026-12-21"
      quote: "libc::connect(fd, addr.as_ptr(), addr.len())"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: "The connect function calls libc::connect. Check the TLS implementation used by the caller."
  sources:
    - url: https://raw.githubusercontent.com/nix-rust/nix/v0.32.0/src/sys/socket/mod.rs
      title: "nix 0.32.0 socket implementation"
      published: null
      accessed: "2026-12-21"
      quote: "libc::connect(fd, addr.as_ptr(), addr.len())"
summary: The crate exposes POSIX socket operations, including connect, bind, sendmsg and related system calls.
last_verified: 2026-12-21
confidence: primary
upstream_url: https://github.com/nix-rust/nix
dependencies:
  - target: crates/assert-impl
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: build
  - target: crates/bitflags
    constraint: ^2.3.3
    usage: runtime
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: runtime
  - target: crates/caps
    constraint: ^0.5.3
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: build
  - target: crates/cfg-if
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: runtime
  - target: crates/cfg_aliases
    constraint: ^0.2.2
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2.186
    usage: runtime
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: runtime
  - target: crates/memoffset
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: runtime
  - target: crates/parking_lot
    constraint: ^0.12
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: build
  - target: crates/pin-project-lite
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: build
  - target: crates/semver
    constraint: ^1.0.7
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: build
  - target: crates/sysctl
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: build
  - target: crates/tempfile
    constraint: ^3.7.1
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
    phase: build
---

The crate exposes POSIX socket operations, including connect, bind, sendmsg and related system calls.

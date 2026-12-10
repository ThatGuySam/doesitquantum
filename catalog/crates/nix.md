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
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The crate exposes POSIX socket operations, including connect, bind, sendmsg and related system calls.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/nix-rust/nix
dependencies:
  - target: crates/bitflags
    constraint: ^2.3.3
    usage: runtime
    source: https://index.crates.io/3/n/nix
    basis: declared
  - target: crates/cfg-if
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/3/n/nix
    basis: declared
  - target: crates/libc
    constraint: ^0.2.186
    usage: runtime
    source: https://index.crates.io/3/n/nix
    basis: declared
  - target: crates/memoffset
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
  - target: crates/pin-project-lite
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/3/n/nix
    basis: declared
---

The crate exposes POSIX socket operations, including connect, bind, sendmsg and related system calls.

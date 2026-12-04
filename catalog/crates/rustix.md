---
schema_version: 3
description: Safe Rust bindings to POSIX/Unix/Linux/Winsock-like syscalls.
description_source: https://crates.io/api/v1/crates/rustix
latest_known_version: 1.1.6
latest_known_version_source: https://crates.io/api/v1/crates/rustix
latest_known_version_checked: 2026-12-04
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
    source: https://crates.io/api/v1/crates/rustix/1.1.6/dependencies
  - target: crates/errno
    constraint: ^0.3.10
    usage: possible
    source: https://crates.io/api/v1/crates/rustix/1.1.6/dependencies
  - target: crates/libc
    constraint: ^0.2.182
    usage: possible
    source: https://crates.io/api/v1/crates/rustix/1.1.6/dependencies
  - target: crates/linux-raw-sys
    constraint: ^0.12
    usage: possible
    source: https://crates.io/api/v1/crates/rustix/1.1.6/dependencies
  - target: crates/rustc-std-workspace-alloc
    constraint: ^1.0.1
    usage: possible
    source: https://crates.io/api/v1/crates/rustix/1.1.6/dependencies
  - target: crates/rustc-std-workspace-core
    constraint: ^1.0.1
    usage: possible
    source: https://crates.io/api/v1/crates/rustix/1.1.6/dependencies
  - target: crates/windows-sys
    constraint: ">=0.52, <0.62"
    usage: possible
    source: https://crates.io/api/v1/crates/rustix/1.1.6/dependencies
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
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for rustix"
      published: null
      accessed: "2026-12-03"
      quote: "Safe Rust bindings to POSIX/Unix/Linux/Winsock-like syscalls"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for rustix"
      published: null
      accessed: "2026-12-03"
      quote: "Safe Rust bindings to POSIX/Unix/Linux/Winsock-like syscalls"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

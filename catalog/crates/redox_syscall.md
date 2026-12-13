---
schema_version: 3
description: A Rust library to access raw Redox system calls.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.10.0
latest_known_version_source: https://index.crates.io/re/do/redox_syscall
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides Redox OS system call bindings used by applications.
aliases: []
registry: crates/redox_syscall
id: redox_syscall
name: redox_syscall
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
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The crate provides Redox OS system call bindings used by applications.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://gitlab.redox-os.org/redox-os/kernel
dependencies:
  - target: crates/bitflags
    constraint: ^2.4
    usage: runtime
    source: https://index.crates.io/re/do/redox_syscall
    basis: declared
    phase: runtime
  - target: crates/loom
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/re/do/redox_syscall
    basis: declared
    phase: build
  - target: crates/rustc-std-workspace-core
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/re/do/redox_syscall
    basis: declared
    phase: runtime
---

The crate provides Redox OS system call bindings used by applications.

---
schema_version: 3
description: Backend crate for signal-hook.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 1.4.9
latest_known_version_source: https://index.crates.io/si/gn/signal-hook-registry
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Registers Unix signal handlers; local process only.
aliases: []
registry: crates/signal-hook-registry
id: signal-hook-registry
name: signal-hook-registry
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
summary: Registers Unix signal handlers; local process only.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/vorner/signal-hook
dependencies:
  - target: crates/errno
    constraint: ">=0.2, <0.4"
    usage: runtime
    source: https://index.crates.io/si/gn/signal-hook-registry
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/si/gn/signal-hook-registry
    basis: declared
    phase: runtime
  - target: crates/signal-hook
    constraint: ~0.4
    usage: possible
    source: https://index.crates.io/si/gn/signal-hook-registry
    basis: declared
    phase: build
---

Registers Unix signal handlers; local process only.

---
schema_version: 3
description: Tokio's proc macros.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 2.7.2
latest_known_version_source: https://index.crates.io/to/ki/tokio-macros
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: "Procedural macros (#[tokio::main], #[tokio::test]); compile-time code generation only."
aliases: []
registry: crates/tokio-macros
id: tokio-macros
name: tokio-macros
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
summary: "Procedural macros (#[tokio::main], #[tokio::test]); compile-time code generation only."
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/tokio-rs/tokio
dependencies:
  - target: crates/proc-macro2
    constraint: ^1.0.60
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-macros
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-macros
    basis: declared
    phase: runtime
  - target: crates/syn
    constraint: ^3.0
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-macros
    basis: declared
    phase: runtime
    relationship: context
    scope: The procedural macro uses Syn to parse token streams. It does not run Syn’s repository tests.
  - target: crates/tokio
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-macros
    basis: declared
    phase: build
    relationship: context
    scope: Development dependency for runtime examples. The macro emits a runtime builder for the caller’s async body.
---

Procedural macros (#[tokio::main], #[tokio::test]); compile-time code generation only.

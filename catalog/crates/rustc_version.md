---
schema_version: 3
description: A library for querying the version of a installed rustc compiler.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.4.1
latest_known_version_source: https://index.crates.io/ru/st/rustc_version
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Queries the installed rustc version by running it locally; build-time only.
aliases: []
registry: crates/rustc_version
id: rustc_version
name: rustc_version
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
summary: Queries the installed rustc version by running it locally; build-time only.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/djc/rustc-version-rs
dependencies:
  - target: crates/doc-comment
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/ru/st/rustc_version
    basis: declared
    phase: build
  - target: crates/semver
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/ru/st/rustc_version
    basis: declared
    phase: runtime
---

Queries the installed rustc version by running it locally; build-time only.

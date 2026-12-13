---
schema_version: 3
description: Trait representing an asynchronous, request / response based, client or server.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.3.3
latest_known_version_source: https://index.crates.io/to/we/tower-service
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Defines the Service trait only; no implementation or I/O.
aliases: []
registry: crates/tower-service
id: tower-service
name: tower-service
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
summary: Defines the Service trait only; no implementation or I/O.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/tower-rs/tower
dependencies:
  - target: crates/futures
    constraint: ^0.3.22
    usage: possible
    source: https://index.crates.io/to/we/tower-service
    basis: declared
    phase: build
  - target: crates/http
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/to/we/tower-service
    basis: declared
    phase: build
  - target: crates/tokio
    constraint: ^1.6.2
    usage: possible
    source: https://index.crates.io/to/we/tower-service
    basis: declared
    phase: build
  - target: crates/tower-layer
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/to/we/tower-service
    basis: declared
    phase: build
---

Defines the Service trait only; no implementation or I/O.

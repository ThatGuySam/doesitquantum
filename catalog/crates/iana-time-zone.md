---
schema_version: 3
description: get the IANA time zone for the current system.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.1.65
latest_known_version_source: https://index.crates.io/ia/na/iana-time-zone
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: crates/iana-time-zone
id: iana-time-zone
name: iana-time-zone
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
summary: The documented scope is local or type-only and supplies no indication of network requests.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/strawlab/iana-time-zone
dependencies:
  - target: crates/android_system_properties
    constraint: ^0.1.5
    usage: possible
    source: https://index.crates.io/ia/na/iana-time-zone
    basis: declared
    phase: runtime
  - target: crates/chrono-tz
    constraint: ^0.10.1
    usage: possible
    source: https://index.crates.io/ia/na/iana-time-zone
    basis: declared
    phase: build
  - target: crates/core-foundation-sys
    constraint: ^0.8.6
    usage: possible
    source: https://index.crates.io/ia/na/iana-time-zone
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.2.1
    usage: possible
    source: https://index.crates.io/ia/na/iana-time-zone
    basis: declared
    phase: build
  - target: crates/iana-time-zone-haiku
    constraint: ^0.1.1
    usage: possible
    source: https://index.crates.io/ia/na/iana-time-zone
    basis: declared
    phase: runtime
  - target: crates/js-sys
    constraint: ^0.3.66
    usage: possible
    source: https://index.crates.io/ia/na/iana-time-zone
    basis: declared
    phase: runtime
  - target: crates/log
    constraint: ^0.4.14
    usage: possible
    source: https://index.crates.io/ia/na/iana-time-zone
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen
    constraint: ^0.2.89
    usage: possible
    source: https://index.crates.io/ia/na/iana-time-zone
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen-test
    constraint: ^0.3.46
    usage: possible
    source: https://index.crates.io/ia/na/iana-time-zone
    basis: declared
    phase: build
  - target: crates/windows-core
    constraint: ">=0.56, <=0.62"
    usage: possible
    source: https://index.crates.io/ia/na/iana-time-zone
    basis: declared
    phase: runtime
---

The documented scope is local or type-only and supplies no indication of network requests.

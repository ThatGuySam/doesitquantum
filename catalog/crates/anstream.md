---
schema_version: 3
description: IO stream adapters for writing colored text that will gracefully degrade according to your terminal's capabilities.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 1.0.1
latest_known_version_source: https://index.crates.io/an/st/anstream
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Terminal output stream adapters for colored text; local I/O only.
aliases: []
registry: crates/anstream
id: anstream
name: anstream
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
summary: Terminal output stream adapters for colored text; local I/O only.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/rust-cli/anstyle.git
dependencies:
  - target: crates/anstyle
    constraint: ^1.0.0
    usage: runtime
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: runtime
  - target: crates/anstyle-parse
    constraint: ^1.0.0
    usage: runtime
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: runtime
  - target: crates/anstyle-query
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: runtime
  - target: crates/anstyle-wincon
    constraint: ^3.0.5
    usage: possible
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: runtime
  - target: crates/colorchoice
    constraint: ^1.0.0
    usage: runtime
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: runtime
  - target: crates/divan
    constraint: ^0.1.16
    usage: possible
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: build
  - target: crates/is_terminal_polyfill
    constraint: ^1.48
    usage: runtime
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: runtime
  - target: crates/lexopt
    constraint: ^0.3.1
    usage: possible
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: build
  - target: crates/owo-colors
    constraint: ^4.0.0
    usage: possible
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: build
  - target: crates/proptest
    constraint: ^1.7.0
    usage: possible
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: build
  - target: crates/strip-ansi-escapes
    constraint: ^0.2.1
    usage: possible
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: build
  - target: crates/utf8parse
    constraint: ^0.2.2
    usage: runtime
    source: https://index.crates.io/an/st/anstream
    basis: declared
    phase: runtime
---

Terminal output stream adapters for colored text; local I/O only.

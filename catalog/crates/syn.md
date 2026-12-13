---
schema_version: 3
description: Parser for Rust source code.
description_source: https://crates.io/api/v1/crates/syn
latest_known_version: 3.0.10
latest_known_version_source: https://crates.io/api/v1/crates/syn
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: crates/syn
dependencies:
  - target: crates/anyhow
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/automod
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/flate2
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/insta
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/proc-macro2
    constraint: ^1.0.91
    usage: runtime
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0.35
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: runtime
  - target: crates/rayon
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/ref-cast
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/reqwest
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/rustversion
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/syn-test-suite
    constraint: ^0
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/tar
    constraint: ^0.4.16
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/termcolor
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/unicode-ident
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: runtime
  - target: crates/walkdir
    constraint: ^2.3.2
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
id: "syn"
name: "syn"
kind: "package"
ecosystem: "crates"
vendor: "dtolnay"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for syn"
      published: null
      accessed: "2026-12-03"
      quote: "Parser for Rust source code"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for syn"
      published: null
      accessed: "2026-12-03"
      quote: "Parser for Rust source code"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

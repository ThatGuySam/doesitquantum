---
schema_version: 3
description: A byte-oriented, zero-copy, parser combinators library.
description_source: https://crates.io/api/v1/crates/winnow
latest_known_version: 1.0.5
latest_known_version_source: https://crates.io/api/v1/crates/winnow
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides combinators for parsing caller-supplied input.
aliases: []
registry: crates/winnow
dependencies:
  - target: crates/annotate-snippets
    constraint: ^0.11.4
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: build
  - target: crates/anstream
    constraint: ^0.6.15
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: runtime
  - target: crates/anstyle
    constraint: ^1.0.8
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: runtime
  - target: crates/anyhow
    constraint: ^1.0.100
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: build
  - target: crates/automod
    constraint: ^1.0.15
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: build
  - target: crates/circular
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: build
  - target: crates/criterion
    constraint: ^0.5.1
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: build
  - target: crates/is_terminal_polyfill
    constraint: ^1.48.1
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: runtime
  - target: crates/lexopt
    constraint: ^0.3.1
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: build
  - target: crates/memchr
    constraint: ^2.7
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: runtime
  - target: crates/proptest
    constraint: ^1.6.0
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: build
  - target: crates/rustc-hash
    constraint: ^2.1.1
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: build
  - target: crates/snapbox
    constraint: ^0.6.21
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: build
  - target: crates/term-transcript
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: build
  - target: crates/terminal_size
    constraint: ^0.4.3
    usage: possible
    source: https://index.crates.io/wi/nn/winnow
    basis: declared
    phase: runtime
id: "winnow"
name: "winnow"
kind: "package"
ecosystem: "crates"
vendor: "winnow-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for winnow
      published: null
      accessed: 2026-12-03
      quote: A byte-oriented, zero-copy, parser combinators library
    - url: https://docs.rs/crate/winnow/1.0.5
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A byte-oriented, zero-copy, parser combinators library
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for winnow
      published: null
      accessed: 2026-12-03
      quote: A byte-oriented, zero-copy, parser combinators library
    - url: https://docs.rs/crate/winnow/1.0.5
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A byte-oriented, zero-copy, parser combinators library
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

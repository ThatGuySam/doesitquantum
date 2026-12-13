---
schema_version: 3
description: An implementation of regular expressions for Rust.
description_source: https://crates.io/api/v1/crates/regex
latest_known_version: 1.13.2
latest_known_version_source: https://crates.io/api/v1/crates/regex
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate compiles regular expressions and searches caller-supplied data.
aliases: []
registry: crates/regex
dependencies:
  - target: crates/aho-corasick
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/re/ge/regex
    basis: declared
    phase: runtime
  - target: crates/anyhow
    constraint: ^1.0.69
    usage: possible
    source: https://index.crates.io/re/ge/regex
    basis: declared
    phase: build
  - target: crates/doc-comment
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/re/ge/regex
    basis: declared
    phase: build
  - target: crates/env_logger
    constraint: ^0.9.3
    usage: possible
    source: https://index.crates.io/re/ge/regex
    basis: declared
    phase: build
  - target: crates/memchr
    constraint: ^2.6.0
    usage: possible
    source: https://index.crates.io/re/ge/regex
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1.0.3
    usage: possible
    source: https://index.crates.io/re/ge/regex
    basis: declared
    phase: build
  - target: crates/regex-automata
    constraint: ^0.4.19
    usage: runtime
    source: https://index.crates.io/re/ge/regex
    basis: declared
    phase: runtime
  - target: crates/regex-syntax
    constraint: ^0.8.12
    usage: runtime
    source: https://index.crates.io/re/ge/regex
    basis: declared
    phase: runtime
  - target: crates/regex-test
    constraint: ^0.1.0
    usage: possible
    source: https://index.crates.io/re/ge/regex
    basis: declared
    phase: build
id: "regex"
name: regex (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for regex
      published: null
      accessed: 2026-12-03
      quote: An implementation of regular expressions for Rust. This implementation uses finite automata and guarantees linear time matching on all inputs.
    - url: https://docs.rs/crate/regex/1.13.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: |-
        An implementation of regular expressions for Rust. This implementation uses
        finite automata and guarantees linear time matching on all inputs.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for regex
      published: null
      accessed: 2026-12-03
      quote: An implementation of regular expressions for Rust. This implementation uses finite automata and guarantees linear time matching on all inputs.
    - url: https://docs.rs/crate/regex/1.13.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: |-
        An implementation of regular expressions for Rust. This implementation uses
        finite automata and guarantees linear time matching on all inputs.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

---
schema_version: 3
description: Automata construction and matching using regular expressions.
description_source: https://crates.io/api/v1/crates/regex-automata
latest_known_version: 0.4.19
latest_known_version_source: https://crates.io/api/v1/crates/regex-automata
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate builds automata for matching regular expressions against caller-supplied data.
aliases: []
registry: crates/regex-automata
dependencies:
  - target: crates/aho-corasick
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/re/ge/regex-automata
    basis: declared
    phase: runtime
  - target: crates/anyhow
    constraint: ^1.0.69
    usage: possible
    source: https://index.crates.io/re/ge/regex-automata
    basis: declared
    phase: build
  - target: crates/bstr
    constraint: ^1.3.0
    usage: possible
    source: https://index.crates.io/re/ge/regex-automata
    basis: declared
    phase: build
  - target: crates/doc-comment
    constraint: ^0.3.3
    usage: possible
    source: https://index.crates.io/re/ge/regex-automata
    basis: declared
    phase: build
  - target: crates/env_logger
    constraint: ^0.9.3
    usage: possible
    source: https://index.crates.io/re/ge/regex-automata
    basis: declared
    phase: build
  - target: crates/log
    constraint: ^0.4.14
    usage: possible
    source: https://index.crates.io/re/ge/regex-automata
    basis: declared
    phase: runtime
  - target: crates/memchr
    constraint: ^2.6.0
    usage: possible
    source: https://index.crates.io/re/ge/regex-automata
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1.0.3
    usage: possible
    source: https://index.crates.io/re/ge/regex-automata
    basis: declared
    phase: build
  - target: crates/regex-syntax
    constraint: ^0.8.12
    usage: possible
    source: https://index.crates.io/re/ge/regex-automata
    basis: declared
    phase: runtime
  - target: crates/regex-test
    constraint: ^0.1.0
    usage: possible
    source: https://index.crates.io/re/ge/regex-automata
    basis: declared
    phase: build
id: "regex-automata"
name: "regex-automata"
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
      title: crates.io publisher metadata for regex-automata
      published: null
      accessed: 2026-12-03
      quote: Automata construction and matching using regular expressions.
    - url: https://docs.rs/crate/regex-automata/0.4.19
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Automata construction and matching using regular expressions.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for regex-automata
      published: null
      accessed: 2026-12-03
      quote: Automata construction and matching using regular expressions.
    - url: https://docs.rs/crate/regex-automata/0.4.19
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Automata construction and matching using regular expressions.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

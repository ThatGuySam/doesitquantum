---
schema_version: 3
description: An implementation of regular expressions for Rust.
description_source: https://crates.io/api/v1/crates/regex
latest_known_version: 1.13.2
latest_known_version_source: https://crates.io/api/v1/crates/regex
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/regex
dependencies:
  - target: crates/aho-corasick
    constraint: ^1.0.0
    usage: possible
    source: https://crates.io/api/v1/crates/regex/1.13.2/dependencies
  - target: crates/memchr
    constraint: ^2.6.0
    usage: possible
    source: https://crates.io/api/v1/crates/regex/1.13.2/dependencies
  - target: crates/regex-automata
    constraint: ^0.4.19
    usage: runtime
    source: https://crates.io/api/v1/crates/regex/1.13.2/dependencies
  - target: crates/regex-syntax
    constraint: ^0.8.12
    usage: runtime
    source: https://crates.io/api/v1/crates/regex/1.13.2/dependencies
id: "regex"
name: "regex"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for regex"
      published: null
      accessed: "2026-12-03"
      quote: "An implementation of regular expressions for Rust. This implementation uses finite automata and guarantees linear time matching on all inputs."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for regex"
      published: null
      accessed: "2026-12-03"
      quote: "An implementation of regular expressions for Rust. This implementation uses finite automata and guarantees linear time matching on all inputs."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

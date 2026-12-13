---
schema_version: 3
description: Fast multiple substring searching.
description_source: https://crates.io/api/v1/crates/aho-corasick
latest_known_version: 1.1.5
latest_known_version_source: https://crates.io/api/v1/crates/aho-corasick
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate performs local multi-pattern substring searches over caller-supplied text.
aliases: []
registry: crates/aho-corasick
dependencies:
  - target: crates/doc-comment
    constraint: ^0.3.3
    usage: possible
    source: https://index.crates.io/ah/o-/aho-corasick
    basis: declared
    phase: build
  - target: crates/log
    constraint: ^0.4.17
    usage: possible
    source: https://index.crates.io/ah/o-/aho-corasick
    basis: declared
    phase: runtime
  - target: crates/memchr
    constraint: ^2.4.0
    usage: possible
    source: https://index.crates.io/ah/o-/aho-corasick
    basis: declared
    phase: runtime
id: "aho-corasick"
name: "aho-corasick"
kind: "package"
ecosystem: "crates"
vendor: "BurntSushi"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for aho-corasick
      published: null
      accessed: 2026-12-03
      quote: Fast multiple substring searching.
    - url: https://docs.rs/crate/aho-corasick/1.1.5
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Fast multiple substring searching.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for aho-corasick
      published: null
      accessed: 2026-12-03
      quote: Fast multiple substring searching.
    - url: https://docs.rs/crate/aho-corasick/1.1.5
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Fast multiple substring searching.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

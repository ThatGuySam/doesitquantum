---
schema_version: 3
description: IDNA (Internationalizing Domain Names in Applications) and Punycode.
description_source: https://crates.io/api/v1/crates/idna
latest_known_version: 1.1.0
latest_known_version_source: https://crates.io/api/v1/crates/idna
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate converts internationalized domain names as text.
aliases: []
registry: crates/idna
dependencies:
  - target: crates/assert_matches
    constraint: ^1.3
    usage: possible
    source: https://index.crates.io/id/na/idna
    basis: declared
    phase: build
  - target: crates/bencher
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/id/na/idna
    basis: declared
    phase: build
  - target: crates/idna_adapter
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/id/na/idna
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/id/na/idna
    basis: declared
    phase: build
  - target: crates/smallvec
    constraint: ^1.13.1
    usage: runtime
    source: https://index.crates.io/id/na/idna
    basis: declared
    phase: runtime
  - target: crates/tester
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/id/na/idna
    basis: declared
    phase: build
  - target: crates/utf8_iter
    constraint: ^1.0.4
    usage: runtime
    source: https://index.crates.io/id/na/idna
    basis: declared
    phase: runtime
id: "idna"
name: idna (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "servo"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for idna
      published: null
      accessed: 2026-12-03
      quote: IDNA (Internationalizing Domain Names in Applications) and Punycode.
    - url: https://docs.rs/crate/idna/1.1.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: IDNA (Internationalizing Domain Names in Applications) and Punycode.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for idna
      published: null
      accessed: 2026-12-03
      quote: IDNA (Internationalizing Domain Names in Applications) and Punycode.
    - url: https://docs.rs/crate/idna/1.1.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: IDNA (Internationalizing Domain Names in Applications) and Punycode.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

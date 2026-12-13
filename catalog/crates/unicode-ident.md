---
schema_version: 3
description: "Determine whether characters have the XID_Start or XID_Continue properties according to Unicode Standard Annex #31."
description_source: https://crates.io/api/v1/crates/unicode-ident
latest_known_version: 1.0.27
latest_known_version_source: https://crates.io/api/v1/crates/unicode-ident
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: crates/unicode-ident
dependencies:
  - target: crates/criterion
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/un/ic/unicode-ident
    basis: declared
    phase: build
  - target: crates/fst
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/un/ic/unicode-ident
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/un/ic/unicode-ident
    basis: declared
    phase: build
  - target: crates/roaring
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/un/ic/unicode-ident
    basis: declared
    phase: build
  - target: crates/ucd-trie
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/un/ic/unicode-ident
    basis: declared
    phase: build
  - target: crates/unicode-xid
    constraint: ^0.2.6
    usage: possible
    source: https://index.crates.io/un/ic/unicode-ident
    basis: declared
    phase: build
id: "unicode-ident"
name: "unicode-ident"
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
      title: "crates.io publisher metadata for unicode-ident"
      published: null
      accessed: "2026-12-03"
      quote: "Determine whether characters have the XID_Start or XID_Continue properties according to Unicode Standard Annex #31"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for unicode-ident"
      published: null
      accessed: "2026-12-03"
      quote: "Determine whether characters have the XID_Start or XID_Continue properties according to Unicode Standard Annex #31"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

---
schema_version: 3
description: IDNA (Internationalizing Domain Names in Applications) and Punycode.
description_source: https://crates.io/api/v1/crates/idna
latest_known_version: 1.1.0
latest_known_version_source: https://crates.io/api/v1/crates/idna
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/idna
dependencies:
  - target: crates/idna_adapter
    constraint: ^1
    usage: runtime
    source: https://crates.io/api/v1/crates/idna/1.1.0/dependencies
  - target: crates/smallvec
    constraint: ^1.13.1
    usage: runtime
    source: https://crates.io/api/v1/crates/idna/1.1.0/dependencies
  - target: crates/utf8_iter
    constraint: ^1.0.4
    usage: runtime
    source: https://crates.io/api/v1/crates/idna/1.1.0/dependencies
id: "idna"
name: "idna"
kind: "package"
ecosystem: "crates"
vendor: "servo"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for idna"
      published: null
      accessed: "2026-12-03"
      quote: "IDNA (Internationalizing Domain Names in Applications) and Punycode."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for idna"
      published: null
      accessed: "2026-12-03"
      quote: "IDNA (Internationalizing Domain Names in Applications) and Punycode."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

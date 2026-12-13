---
schema_version: 3
description: URL library for Rust, based on the WHATWG URL Standard.
description_source: https://crates.io/api/v1/crates/url
latest_known_version: 2.5.9
latest_known_version_source: https://crates.io/api/v1/crates/url
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate parses and manipulates URLs as data.
aliases: []
registry: crates/url
dependencies:
  - target: crates/bencher
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/3/u/url
    basis: declared
    phase: build
  - target: crates/form_urlencoded
    constraint: ^1.2.3
    usage: runtime
    source: https://index.crates.io/3/u/url
    basis: declared
    phase: runtime
  - target: crates/idna
    constraint: ^1.1.0
    usage: runtime
    source: https://index.crates.io/3/u/url
    basis: declared
    phase: runtime
  - target: crates/percent-encoding
    constraint: ^2.3.2
    usage: runtime
    source: https://index.crates.io/3/u/url
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/3/u/url
    basis: declared
    phase: both
  - target: crates/serde_derive
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/3/u/url
    basis: declared
    phase: both
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/3/u/url
    basis: declared
    phase: build
  - target: crates/wasm-bindgen-test
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/3/u/url
    basis: declared
    phase: build
id: "url"
name: "url"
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
      title: crates.io publisher metadata for url
      published: null
      accessed: 2026-12-03
      quote: URL library for Rust, based on the WHATWG URL Standard
    - url: https://docs.rs/crate/url/2.5.9
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: URL library for Rust, based on the WHATWG URL Standard
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for url
      published: null
      accessed: 2026-12-03
      quote: URL library for Rust, based on the WHATWG URL Standard
    - url: https://docs.rs/crate/url/2.5.9
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: URL library for Rust, based on the WHATWG URL Standard
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

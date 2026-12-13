---
schema_version: 3
description: Clap parses command-line arguments for Rust programs.
description_source: https://crates.io/api/v1/crates/clap
latest_known_version: 4.6.10
latest_known_version_source: https://crates.io/api/v1/crates/clap
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate parses command-line arguments and generates help.
aliases: []
registry: crates/clap
dependencies:
  - target: crates/automod
    constraint: ^1.0.17
    usage: possible
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: build
  - target: crates/clap-cargo
    constraint: ^0.15.2
    usage: possible
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: build
  - target: crates/clap_builder
    constraint: =4.6.10
    usage: runtime
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: runtime
  - target: crates/clap_derive
    constraint: =4.6.9
    usage: possible
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: runtime
  - target: crates/jiff
    constraint: ^0.2.45
    usage: possible
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: build
  - target: crates/rustversion
    constraint: ^1.0.23
    usage: possible
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: build
  - target: crates/semver
    constraint: ^1.0.28
    usage: possible
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: build
  - target: crates/shlex
    constraint: ^2.0.1
    usage: possible
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: build
  - target: crates/snapbox
    constraint: ^1.2.2
    usage: possible
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: build
  - target: crates/trybuild
    constraint: ^1.0.119
    usage: possible
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: build
  - target: crates/trycmd
    constraint: ^1.2.1
    usage: possible
    source: https://index.crates.io/cl/ap/clap
    basis: declared
    phase: build
id: "clap"
name: "clap"
kind: "package"
ecosystem: "crates"
vendor: "clap-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for clap
      published: null
      accessed: 2026-12-03
      quote: A simple to use, efficient, and full-featured Command Line Argument Parser
    - url: https://docs.rs/crate/clap/4.6.10
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A simple to use, efficient, and full-featured Command Line Argument Parser
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for clap
      published: null
      accessed: 2026-12-03
      quote: A simple to use, efficient, and full-featured Command Line Argument Parser
    - url: https://docs.rs/crate/clap/4.6.10
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A simple to use, efficient, and full-featured Command Line Argument Parser
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

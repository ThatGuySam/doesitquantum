---
schema_version: 3
description: The pin-project attribute macro generates projection types for pinned Rust structs and enums.
description_source: https://crates.io/api/v1/crates/pin-project/1.2.0
latest_known_version: 1.2.0
latest_known_version_source: https://index.crates.io/pi/n-/pin-project
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The macro generates Rust types for local field access.
aliases: []
registry: crates/pin-project
id: pin-project
name: pin-project
kind: package
ecosystem: crates
vendor: taiki-e
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: The macro generates Rust types for local field access.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/pin-project/1.2.0
      title: pin-project 1.2.0 publisher description
      accessed: 2026-12-29
      published: 2026-11-19
      quote: A crate for safe and ergonomic pin-projection.
    - url: https://raw.githubusercontent.com/taiki-e/pin-project/f49edb9596fdf8bb09d48091755e522bb4a119be/README.md
      title: pin-project 1.2.0 README.md
      accessed: 2026-12-29
      published: 2026-11-19
      quote: |-
        [`#[pin_project]`][`pin_project`] attribute creates projection types
        covering all the fields of struct or enum.
signatures:
  status: not-applicable
  note: The macro generates Rust types for local field access.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/pin-project/1.2.0
      title: pin-project 1.2.0 publisher description
      accessed: 2026-12-29
      published: 2026-11-19
      quote: A crate for safe and ergonomic pin-projection.
    - url: https://raw.githubusercontent.com/taiki-e/pin-project/f49edb9596fdf8bb09d48091755e522bb4a119be/README.md
      title: pin-project 1.2.0 README.md
      accessed: 2026-12-29
      published: 2026-11-19
      quote: |-
        [`#[pin_project]`][`pin_project`] attribute creates projection types
        covering all the fields of struct or enum.
summary: The build step generates projection types for struct and enum fields. Network behavior belongs to the application.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: crates/pin-project-internal
    constraint: =1.2.0
    usage: runtime
    source: https://index.crates.io/pi/n-/pin-project
    basis: declared
    phase: runtime
  - target: crates/rustversion
    constraint: ^1
    usage: possible
    source: https://index.crates.io/pi/n-/pin-project
    basis: declared
    phase: build
  - target: crates/static_assertions
    constraint: ^1
    usage: possible
    source: https://index.crates.io/pi/n-/pin-project
    basis: declared
    phase: build
---

The build step generates projection types for struct and enum fields. Network behavior belongs to the application.

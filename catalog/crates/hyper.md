---
schema_version: 3
description: Hyper is a Rust library for building HTTP clients and servers.
description_source: https://crates.io/api/v1/crates/hyper
latest_known_version: 1.13.1
latest_known_version_source: https://index.crates.io/hy/pe/hyper
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: This library implements HTTP clients and servers.
aliases: []
registry: crates/hyper
dependencies:
  - target: crates/atomic-waker
    constraint: ^1.1.2
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/bytes
    constraint: ^1.2
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/form_urlencoded
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: build
  - target: crates/futures-channel
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: both
  - target: crates/futures-core
    constraint: ^0.3.31
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/futures-util
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: both
  - target: crates/h2
    constraint: ^0.4.16
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/http
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/http-body
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/http-body-util
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: both
  - target: crates/httparse
    constraint: ^1.9
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/httpdate
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/hyper-rustls
    basis: inferred
    phase: runtime
    usage: possible
    constraint: Caller builds HTTPS requests using the hyper-rustls 0.27.11 connector
    source: https://docs.rs/hyper-rustls/0.27.11/hyper_rustls/
  - target: crates/itoa
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/pin-project-lite
    constraint: ^0.2.4
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: both
  - target: crates/pretty_env_logger
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: build
  - target: crates/smallvec
    constraint: ^1.12
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/spmc
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: build
  - target: crates/tokio
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: build
  - target: crates/tokio-test
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: build
  - target: crates/tokio-util
    constraint: ^0.7.10
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: build
  - target: crates/tracing
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: both
  - target: crates/tracing-subscriber
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: build
  - target: crates/want
    constraint: ^0.3.2
    usage: possible
    source: https://index.crates.io/hy/pe/hyper
    basis: declared
    phase: runtime
id: "hyper"
name: "hyper"
kind: "package"
ecosystem: "crates"
vendor: "hyperium"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: needs-info
  since_version: null
  algorithm: null
  note: The package exposes network operations, and the source does not establish the negotiated key exchange.
  sources:
    - url: https://crates.io/api/v1/crates/hyper/1.13.1
      title: crates.io publisher metadata for hyper
      published: null
      accessed: 2026-12-29
      quote: A protective and efficient HTTP library for all.
    - url: https://crates.io/api/v1/crates/hyper
      title: Crates.io publisher metadata
      published: null
      accessed: 2026-12-04
      quote: A protective and efficient HTTP library for all.
    - url: https://docs.rs/hyper-rustls/0.27.11/hyper_rustls/
      title: hyper-rustls 0.27.11 HTTPS connector
      published: null
      accessed: 2026-12-27
      quote: "A pure-Rust HTTPS connector for hyper, based on Rustls."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/hyper/1.13.1"
      title: "crates.io publisher metadata for hyper"
      published: null
      accessed: "2026-12-29"
      quote: "A protective and efficient HTTP library for all."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-27"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

---
schema_version: 3
description: This crate provides adapters for HTTP request and response bodies.
description_source: https://crates.io/api/v1/crates/http-body-util/0.1.5
latest_known_version: 0.1.5
latest_known_version_source: https://index.crates.io/ht/tp/http-body-util
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Body adapters work on data streams supplied by the caller.
aliases: []
registry: crates/http-body-util
id: http-body-util
name: http-body-util
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: Body adapters work on data streams supplied by the caller.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/http-body-util/0.1.5
      title: http-body-util 0.1.5 publisher description
      accessed: 2026-12-29
      published: 2026-08-12
      quote: Combinators and adapters for HTTP request or response bodies.
    - url: https://raw.githubusercontent.com/hyperium/http-body/07838bd97b714b95bd783cd695ebf211b67545c4/http-body-util/Cargo.toml
      title: http-body-util 0.1.5 Cargo.toml
      accessed: 2026-12-29
      published: 2026-08-12
      quote: |-
        [features]
        default = []
        channel = ["dep:tokio"]
        full = ["channel"]
    - url: https://raw.githubusercontent.com/hyperium/http-body/07838bd97b714b95bd783cd695ebf211b67545c4/http-body-util/Cargo.toml
      title: http-body-util 0.1.5 Cargo.toml
      accessed: 2026-12-29
      published: 2026-08-12
      quote: tokio = { version = "1", features = ["sync"], optional = true }
    - url: https://raw.githubusercontent.com/hyperium/http-body/07838bd97b714b95bd783cd695ebf211b67545c4/http-body-util/Cargo.toml
      title: http-body-util 0.1.5 Cargo.toml
      accessed: 2026-12-29
      published: 2026-08-12
      quote: |-
        [dev-dependencies]
        futures-util = { version = "0.3", default-features = false }
        tokio = { version = "1", features = ["macros", "rt", "sync", "rt-multi-thread"] }
signatures:
  status: not-applicable
  note: Body adapters work on data streams supplied by the caller.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/http-body-util/0.1.5
      title: http-body-util 0.1.5 publisher description
      accessed: 2026-12-29
      published: 2026-08-12
      quote: Combinators and adapters for HTTP request or response bodies.
    - url: https://raw.githubusercontent.com/hyperium/http-body/07838bd97b714b95bd783cd695ebf211b67545c4/http-body-util/Cargo.toml
      title: http-body-util 0.1.5 Cargo.toml
      accessed: 2026-12-29
      published: 2026-08-12
      quote: |-
        [features]
        default = []
        channel = ["dep:tokio"]
        full = ["channel"]
    - url: https://raw.githubusercontent.com/hyperium/http-body/07838bd97b714b95bd783cd695ebf211b67545c4/http-body-util/Cargo.toml
      title: http-body-util 0.1.5 Cargo.toml
      accessed: 2026-12-29
      published: 2026-08-12
      quote: tokio = { version = "1", features = ["sync"], optional = true }
    - url: https://raw.githubusercontent.com/hyperium/http-body/07838bd97b714b95bd783cd695ebf211b67545c4/http-body-util/Cargo.toml
      title: http-body-util 0.1.5 Cargo.toml
      accessed: 2026-12-29
      published: 2026-08-12
      quote: |-
        [dev-dependencies]
        futures-util = { version = "0.3", default-features = false }
        tokio = { version = "1", features = ["macros", "rt", "sync", "rt-multi-thread"] }
summary: The crate adapts HTTP bodies and can pass data through a channel. The HTTP client or server controls the transport.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: crates/bytes
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/ht/tp/http-body-util
    basis: declared
    phase: runtime
  - target: crates/futures-core
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/ht/tp/http-body-util
    basis: declared
    phase: runtime
  - target: crates/futures-util
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/ht/tp/http-body-util
    basis: declared
    phase: build
  - target: crates/http
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/ht/tp/http-body-util
    basis: declared
    phase: runtime
  - target: crates/http-body
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/ht/tp/http-body-util
    basis: declared
    phase: runtime
  - target: crates/pin-project-lite
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/ht/tp/http-body-util
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ht/tp/http-body-util
    basis: declared
    phase: both
    relationship: context
    scope: The optional channel feature enables Tokio synchronization. Development builds also request macros and the task runtime.
---

The crate adapts HTTP bodies and can pass data through a channel. The HTTP client or server controls the transport.

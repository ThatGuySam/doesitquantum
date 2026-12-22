---
schema_version: 3
description: Lightweight non-blocking I/O.
description_source: https://crates.io/api/v1/crates/mio
latest_known_version: 1.2.6
latest_known_version_source: https://index.crates.io/3/m/mio
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/mio
dependencies:
  - target: crates/env_logger
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/3/m/mio
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2.190
    usage: possible
    source: https://index.crates.io/3/m/mio
    basis: declared
    phase: runtime
  - target: crates/log
    constraint: ^0.4.8
    usage: possible
    source: https://index.crates.io/3/m/mio
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/3/m/mio
    basis: declared
    phase: build
  - target: crates/wasi
    constraint: ^0.11.0
    usage: possible
    source: https://index.crates.io/3/m/mio
    basis: declared
    phase: runtime
  - target: crates/windows-sys
    constraint: ^0.61
    usage: possible
    source: https://index.crates.io/3/m/mio
    basis: declared
    phase: runtime
id: "mio"
name: "mio"
kind: "package"
ecosystem: "crates"
vendor: "tokio-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "Mio provides a non-blocking TCP stream between local and remote sockets."
  sources:
    - url: https://raw.githubusercontent.com/tokio-rs/mio/v1.2.6/src/net/tcp/stream.rs
      title: Mio 1.2.6 TcpStream
      published: null
      accessed: 2026-12-22
      quote: "A non-blocking TCP stream between a local socket and a remote socket."
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for mio"
      published: null
      accessed: "2026-12-03"
      quote: "Lightweight non-blocking I/O."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for mio"
      published: null
      accessed: "2026-12-03"
      quote: "Lightweight non-blocking I/O."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-22"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

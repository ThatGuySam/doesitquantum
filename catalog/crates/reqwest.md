---
schema_version: 3
description: Higher level HTTP client library.
description_source: https://crates.io/api/v1/crates/reqwest
latest_known_version: 0.13.5
latest_known_version_source: https://crates.io/api/v1/crates/reqwest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/reqwest
id: "reqwest"
name: "reqwest"
kind: "package"
ecosystem: "crates"
vendor: "seanmonstar"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "Reqwest 0.13.5 defaults to Rustls. The resolved feature set and TLS provider determine whether the hybrid is preferred."
  sources:
    - url: "https://docs.rs/reqwest/0.13.5/reqwest/tls/"
      title: "reqwest 0.13.5 TLS documentation"
      published: null
      accessed: "2026-12-03"
      quote: "uses rustls"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from rustls or native-tls depending on version and features."
  sources:
    - url: "https://docs.rs/crate/reqwest/latest/features"
      title: "docs.rs · features"
      published: null
      accessed: "2026-12-03"
      quote: "rustls"
summary: "Check rustls or native-tls depending on version and features for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://docs.rs/reqwest/0.13.5/reqwest/tls/
    title: reqwest 0.13.5 TLS documentation
    published: null
    accessed: '2026-12-03'
    quote: uses rustls
    id: key-exchange-1
  - url: https://docs.rs/crate/reqwest/latest/features
    title: docs.rs · features
    published: null
    accessed: '2026-12-03'
    quote: rustls
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/re/qw/reqwest
    title: reqwest 0.13.5 registry dependency declaration
    quote: '"name":"rustls","req":"^0.23.4"'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/re/qw/reqwest
    title: reqwest 0.13.5 registry dependency declaration
    quote: '"name":"native-tls-crate","req":"^0.2.16"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Reqwest outbound HTTPS
    operation: tls
    plane: data
    applies_when: Check rustls or native-tls depending on version and features for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
      - registry-2
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: Reqwest 0.13.5 defaults to Rustls. The resolved feature set and TLS provider determine whether the hybrid is preferred.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: reqwest-tls
        target: crates/rustls
        version_constraint: ^0.23.4 (optional)
        applies_when: Check rustls or native-tls depending on version and features for the effective algorithms.
        feature: Default Rustls TLS path
        source_refs:
          - registry-1
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.13.5 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: reqwest-tls
        target: crates/native-tls
        version_constraint: ^0.2.16 (optional)
        applies_when: Check rustls or native-tls depending on version and features for the effective algorithms.
        feature: Alternate native TLS path
        source_refs:
          - registry-2
          - signatures-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.13.5 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check rustls or native-tls depending on version and features for the effective algorithms.

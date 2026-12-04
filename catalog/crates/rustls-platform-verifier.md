---
schema_version: 2
id: "rustls-platform-verifier"
name: "rustls-platform-verifier"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/rustls-platform-verifier"
      title: "crates.io publisher metadata for rustls-platform-verifier"
      published: null
      accessed: "2026-12-03"
      quote: "rustls-platform-verifier supports verifying TLS certificates in rustls with the operating system verifier"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from platform certificate verifier or webpki depending on target."
  sources:
    - url: "https://crates.io/api/v1/crates/rustls-platform-verifier"
      title: "crates.io publisher metadata for rustls-platform-verifier"
      published: null
      accessed: "2026-12-03"
      quote: "rustls-platform-verifier supports verifying TLS certificates in rustls with the operating system verifier"
summary: "Check platform certificate verifier or webpki depending on target for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: certificate-signing
scope_sources:
  - url: https://crates.io/api/v1/crates/rustls-platform-verifier
    title: crates.io publisher metadata for rustls-platform-verifier
    published: null
    accessed: '2026-12-03'
    quote: rustls-platform-verifier supports verifying TLS certificates in rustls with the operating system verifier
    id: key-exchange-1
  - url: https://crates.io/api/v1/crates/rustls-platform-verifier
    title: crates.io publisher metadata for rustls-platform-verifier
    published: null
    accessed: '2026-12-03'
    quote: rustls-platform-verifier supports verifying TLS certificates in rustls with the operating system verifier
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/ru/st/rustls-platform-verifier
    title: rustls-platform-verifier 0.7.1 registry dependency declaration
    quote: '"name":"webpki","req":"^0.103"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: certificate-signing
    label: TLS peer certificate verification
    operation: certificate-signing
    plane: data
    applies_when: Check platform certificate verifier or webpki depending on target for the effective algorithms.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: rustls-webpki
        target: crates/rustls-webpki
        version_constraint: ^0.103
        applies_when: Check platform certificate verifier or webpki depending on target for the effective algorithms.
        feature: WebPKI verification path
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.7.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check platform certificate verifier or webpki depending on target for the effective algorithms.

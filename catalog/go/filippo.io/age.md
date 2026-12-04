---
schema_version: 3
description: Package age implements file encryption according to the age-encryption.org/v1 specification.
description_source: https://pkg.go.dev/filippo.io/age
latest_known_version: v1.4.0
latest_known_version_source: https://proxy.golang.org/filippo.io/age/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/filippo.io/age
id: "filippo.io/age"
name: "filippo.io/age"
kind: "package"
ecosystem: "go"
vendor: "FiloSottile"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "v1.3.0"
  algorithm: "X-Wing"
  note: "Use a post-quantum recipient in the library. The age-keygen command defaults to them from v1.4.0."
  sources:
    - url: "https://github.com/FiloSottile/age/releases/tag/v1.3.0"
      title: "FiloSottile/age v1.3.0 release notes"
      published: "2025-12-27"
      accessed: "2026-12-03"
      quote: "age now has native post-quantum recipients based on HPKE with a hybrid ML-KEM-768 KEM."
    - url: "https://github.com/FiloSottile/age/releases/tag/v1.4.0"
      title: "FiloSottile/age v1.4.0 release notes"
      published: "2026-12-01"
      accessed: "2026-12-03"
      quote: "now defaults to post-quantum keys."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/FiloSottile/age"
      title: "FiloSottile/age repository description"
      published: null
      accessed: "2026-12-03"
      quote: "A simple, modern and secure encryption tool (and Go library) with small explicit keys, no config options, and UNIX-style composability."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://github.com/FiloSottile/age/releases/tag/v1.3.0
    title: FiloSottile/age v1.3.0 release notes
    published: '2025-12-27'
    accessed: '2026-12-03'
    quote: age now has native post-quantum recipients based on HPKE with a hybrid ML-KEM-768 KEM.
    id: key-exchange-1
  - url: https://github.com/FiloSottile/age/releases/tag/v1.4.0
    title: FiloSottile/age v1.4.0 release notes
    published: '2026-12-01'
    accessed: '2026-12-03'
    quote: now defaults to post-quantum keys.
    id: key-exchange-2
  - url: https://github.com/FiloSottile/age
    title: FiloSottile/age repository description
    published: null
    accessed: '2026-12-03'
    quote: A simple, modern and secure encryption tool (and Go library) with small explicit keys, no config options, and UNIX-style composability.
    id: signatures-1
scopes:
  - id: file-encryption
    label: Local file encryption
    operation: file-encryption
    plane: at-rest
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Use a post-quantum recipient in the library. The age-keygen command defaults to them from v1.4.0.
        basis: primary
        since_version: v1.3.0
        algorithm: X-Wing
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: not-applicable
        note: Check the recorded algorithm, minimum version and provider for the feature you use.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the recorded algorithm, minimum version and provider for the feature you use.

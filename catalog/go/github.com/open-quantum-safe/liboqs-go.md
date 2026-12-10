---
schema_version: 3
description: This Go package provides bindings to the liboqs cryptography library.
description_source: https://github.com/open-quantum-safe/liboqs-go
latest_known_version: v0.16.0
latest_known_version_source: https://proxy.golang.org/github.com/open-quantum-safe/liboqs-go/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/open-quantum-safe/liboqs-go
id: "github.com/open-quantum-safe/liboqs-go"
name: "github.com/open-quantum-safe/liboqs-go"
kind: "package"
ecosystem: "go"
vendor: "open-quantum-safe"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-KEM"
  note: "Select the KEM via the Go wrapper and a liboqs build with final FIPS 203 support."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs/releases/tag/0.11.0"
      title: "open-quantum-safe/liboqs 0.11.0 release notes"
      published: "2024-09-27"
      accessed: "2026-12-03"
      quote: "This release updates ML-KEM implementations to their"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "Select the signature algorithm via the Go wrapper and liboqs 0.12.0 or later."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs/releases/tag/0.12.0"
      title: "open-quantum-safe/liboqs 0.12.0 release notes"
      published: "2024-12-10"
      accessed: "2026-12-03"
      quote: "This release updates the ML-DSA implementation to the"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://github.com/open-quantum-safe/liboqs/releases/tag/0.11.0
    title: open-quantum-safe/liboqs 0.11.0 release notes
    published: '2024-09-27'
    accessed: '2026-12-03'
    quote: This release updates ML-KEM implementations to their
    id: key-exchange-1
  - url: https://github.com/open-quantum-safe/liboqs/releases/tag/0.12.0
    title: open-quantum-safe/liboqs 0.12.0 release notes
    published: '2024-12-10'
    accessed: '2026-12-03'
    quote: This release updates the ML-DSA implementation to the
    id: signatures-1
scopes:
  - id: primitive-api
    label: Go native liboqs wrapper
    operation: primitive-api
    plane: data
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Select the KEM via the Go wrapper and a liboqs build with final FIPS 203 support.
        basis: primary
        since_version: null
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Select the signature algorithm via the Go wrapper and liboqs 0.12.0 or later.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: liboqs
        target: tool/liboqs
        version_constraint: liboqs 0.11.0 or later
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: Native liboqs ML-KEM implementation
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: Confirm the version loaded by the Go binding.
      - id: requirement-2
        role: local
        capability: signatures
        group: liboqs
        target: tool/liboqs
        version_constraint: liboqs 0.12.0 or later
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: Native liboqs ML-DSA implementation
        source_refs:
          - signatures-1
        selection: selected
        evaluation:
          status: unresolved
          note: Confirm the native signature provider loaded by the Go binding.
dependencies: []
---

Check the recorded algorithm, minimum version and provider for the feature you use.

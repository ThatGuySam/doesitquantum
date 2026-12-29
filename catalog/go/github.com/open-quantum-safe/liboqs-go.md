---
schema_version: 3
description: This Go package provides bindings to the liboqs cryptography library.
description_source: https://github.com/open-quantum-safe/liboqs-go
latest_known_version: v0.17.0
latest_known_version_source: https://proxy.golang.org/github.com/open-quantum-safe/liboqs-go/@latest
latest_known_version_checked: 2026-12-13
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
  requires: [api-call]
  since_version: null
  algorithm: "ML-KEM"
  note: "Select the KEM via the Go wrapper and a liboqs build with final FIPS 203 support."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs/releases/tag/0.11.0"
      title: "open-quantum-safe/liboqs 0.11.0 release notes"
      published: "2024-09-27"
      accessed: "2026-12-03"
      quote: "This release updates ML-KEM implementations to their"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-go/v0.17.0/examples/kem/kem.go"
      title: "liboqs-go ML-KEM example"
      published: null
      accessed: "2026-12-28"
      quote: "if err := client.Init(kemName, nil); err != nil {"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-go/v0.17.0/examples/kem/kem.go"
      title: "liboqs-go selected KEM"
      published: null
      accessed: "2026-12-28"
      quote: "kemName := \"ML-KEM-512\""
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: null
  algorithm: "ML-DSA"
  note: "Select the signature algorithm via the Go wrapper and liboqs 0.12.0 or later."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs/releases/tag/0.12.0"
      title: "open-quantum-safe/liboqs 0.12.0 release notes"
      published: "2024-12-10"
      accessed: "2026-12-03"
      quote: "This release updates the ML-DSA implementation to the"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-go/v0.17.0/examples/sig/sig.go"
      title: "liboqs-go ML-DSA example"
      published: null
      accessed: "2026-12-28"
      quote: "if err := signer.Init(sigName, nil); err != nil {"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-go/v0.17.0/examples/sig/sig.go"
      title: "liboqs-go selected signature scheme"
      published: null
      accessed: "2026-12-28"
      quote: "sigName := \"ML-DSA-44\""
summary: "Select an enabled KEM or signature scheme by name. Check the linked liboqs version for the final ML-KEM and ML-DSA algorithms."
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
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-go/v0.17.0/examples/kem/kem.go"
    title: "liboqs-go ML-KEM example"
    published: null
    accessed: "2026-12-28"
    quote: "if err := client.Init(kemName, nil); err != nil {"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-go/v0.17.0/examples/sig/sig.go"
    title: "liboqs-go ML-DSA example"
    published: null
    accessed: "2026-12-28"
    quote: "if err := signer.Init(sigName, nil); err != nil {"
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-go/v0.17.0/examples/kem/kem.go"
    title: "liboqs-go selected KEM"
    published: null
    accessed: "2026-12-28"
    quote: "kemName := \"ML-KEM-512\""
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-go/v0.17.0/examples/sig/sig.go"
    title: "liboqs-go selected signature scheme"
    published: null
    accessed: "2026-12-28"
    quote: "sigName := \"ML-DSA-44\""
scopes:
  - id: primitive-api
    label: Go native liboqs wrapper
    operation: primitive-api
    plane: data
    applies_when: The Go application initializes the liboqs wrapper with an enabled algorithm such as ML-KEM-512 or ML-DSA-44.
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
          - key-exchange-setup
          - key-exchange-setup-2
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Select the signature algorithm via the Go wrapper and liboqs 0.12.0 or later.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
          - signatures-setup-2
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
        applies_when: The loaded liboqs build implements the selected ML-KEM parameter set from the final FIPS 203 standard.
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
        applies_when: The application loads liboqs 0.12.0 or later with the selected ML-DSA parameter set enabled.
        feature: Native liboqs ML-DSA implementation
        source_refs:
          - signatures-1
        selection: selected
        evaluation:
          status: unresolved
          note: Confirm the native signature provider loaded by the Go binding.
dependencies: []
---

Select an enabled KEM or signature scheme by name. Check the linked liboqs version for the final ML-KEM and ML-DSA algorithms.

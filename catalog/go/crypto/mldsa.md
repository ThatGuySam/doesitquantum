---
schema_version: 3
description: The Go standard library's crypto/mldsa package implements digital signatures defined in FIPS 204.
description_source: https://pkg.go.dev/crypto/mldsa
latest_known_version: 1.27.5
latest_known_version_source: https://go.dev/dl/?mode=json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/crypto/mldsa
id: "crypto/mldsa"
name: "crypto/mldsa"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.0/src/crypto/mldsa/mldsa.go"
      title: "raw.githubusercontent.com · mldsa.go"
      published: null
      accessed: "2026-12-03"
      quote: "Package mldsa implements the post-quantum ML-DSA signature scheme"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "1.27"
  algorithm: "ML-DSA"
  note: "Go applications must call the ML-DSA API."
  sources:
    - url: "https://go.dev/doc/go1.27#crypto_mldsa"
      title: "go.dev · crypto_mldsa"
      published: null
      accessed: "2026-12-03"
      quote: "package implements the post-quantum ML-DSA signature"
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/mldsa/example_test.go"
      title: "Go 1.27.5 ML-DSA signing example"
      published: null
      accessed: "2026-12-28"
      quote: "sk, err := mldsa.GenerateKey(mldsa.MLDSA44())"
summary: "Call crypto/mldsa with the desired parameter set. Applications still choose where to use the signing keys."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/golang/go/go1.27.0/src/crypto/mldsa/mldsa.go
    title: raw.githubusercontent.com · mldsa.go
    published: null
    accessed: '2026-12-03'
    quote: Package mldsa implements the post-quantum ML-DSA signature scheme
    id: key-exchange-1
  - url: https://go.dev/doc/go1.27#crypto_mldsa
    title: go.dev · crypto_mldsa
    published: null
    accessed: '2026-12-03'
    quote: package implements the post-quantum ML-DSA signature
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/mldsa/example_test.go"
    title: "Go 1.27.5 ML-DSA signing example"
    published: null
    accessed: "2026-12-28"
    quote: "sk, err := mldsa.GenerateKey(mldsa.MLDSA44())"
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: A Go 1.27 or later application uses crypto/mldsa with an explicit signature parameter set such as ML-DSA-44.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-applicable
        note: The crypto/mldsa package implements digital signatures and does not negotiate shared keys.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Go applications must call the ML-DSA API.
        basis: primary
        since_version: '1.27'
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Call crypto/mldsa with the desired parameter set. Applications still choose where to use the signing keys.

---
schema_version: 3
description: The Go standard library's crypto/mlkem package implements key encapsulation defined in FIPS 203.
description_source: https://pkg.go.dev/crypto/mlkem
latest_known_version: 1.27.5
latest_known_version_source: https://go.dev/dl/?mode=json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/crypto/mlkem
id: "crypto/mlkem"
name: "crypto/mlkem"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "1.24"
  algorithm: "ML-KEM-768 and ML-KEM-1024"
  note: "Go applications must call the ML-KEM API."
  sources:
    - url: "https://go.dev/doc/go1.24#crypto-mlkem"
      title: "go.dev · crypto-mlkem"
      published: null
      accessed: "2026-12-03"
      quote: "ML-KEM-768 and ML-KEM-1024."
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/mlkem/mlkem.go"
      title: "Go 1.27.5 ML-KEM key API"
      published: null
      accessed: "2026-12-28"
      quote: "func GenerateKey768() (*DecapsulationKey768, error) {"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/golang/go/go1.24.0/src/crypto/mlkem/mlkem.go"
      title: "raw.githubusercontent.com · mlkem.go"
      published: null
      accessed: "2026-12-03"
      quote: "Package mlkem implements the quantum-resistant key encapsulation method"
summary: "Call the ML-KEM-768 or ML-KEM-1024 API to generate a decapsulation key and obtain its encapsulation key."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://go.dev/doc/go1.24#crypto-mlkem
    title: go.dev · crypto-mlkem
    published: null
    accessed: '2026-12-03'
    quote: ML-KEM-768 and ML-KEM-1024.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/golang/go/go1.24.0/src/crypto/mlkem/mlkem.go
    title: raw.githubusercontent.com · mlkem.go
    published: null
    accessed: '2026-12-03'
    quote: Package mlkem implements the quantum-resistant key encapsulation method
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/mlkem/mlkem.go"
    title: "Go 1.27.5 ML-KEM key API"
    published: null
    accessed: "2026-12-28"
    quote: "func GenerateKey768() (*DecapsulationKey768, error) {"
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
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
        note: Go applications must call the ML-KEM API.
        basis: primary
        since_version: '1.24'
        algorithm: ML-KEM-768 and ML-KEM-1024
        source_refs:
          - key-exchange-1
          - key-exchange-setup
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

Call the ML-KEM-768 or ML-KEM-1024 API to generate a decapsulation key and obtain its encapsulation key.

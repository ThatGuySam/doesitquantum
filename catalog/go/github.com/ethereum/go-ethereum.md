---
schema_version: 3
description: Package ethereum defines interfaces for interacting with Ethereum.
description_source: https://pkg.go.dev/github.com/ethereum/go-ethereum
latest_known_version: v1.17.11
latest_known_version_source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/ethereum/go-ethereum
id: "github.com/ethereum/go-ethereum"
name: "github.com/ethereum/go-ethereum"
kind: "package"
ecosystem: "go"
vendor: "ethereum"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This status covers its own classical ECIES and peer-encryption mechanisms."
  sources:
    - url: "https://raw.githubusercontent.com/ethereum/go-ethereum/master/crypto/ecies/ecies.go"
      title: "raw.githubusercontent.com · ecies.go"
      published: null
      accessed: "2026-12-03"
      quote: "ExportECDSA exports an ECIES public key as an ECDSA public key."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Ethereum signing uses classical secp256k1 ECDSA."
  sources:
    - url: "https://raw.githubusercontent.com/ethereum/go-ethereum/master/crypto/signature_cgo.go"
      title: "raw.githubusercontent.com · signature_cgo.go"
      published: null
      accessed: "2026-12-03"
      quote: "Sign calculates an ECDSA signature."
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: p2p-transport
scope_sources:
  - url: https://raw.githubusercontent.com/ethereum/go-ethereum/master/crypto/ecies/ecies.go
    title: raw.githubusercontent.com · ecies.go
    published: null
    accessed: '2026-12-03'
    quote: ExportECDSA exports an ECIES public key as an ECDSA public key.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/ethereum/go-ethereum/master/crypto/signature_cgo.go
    title: raw.githubusercontent.com · signature_cgo.go
    published: null
    accessed: '2026-12-03'
    quote: Sign calculates an ECDSA signature.
    id: signatures-1
  - id: registry-1
    url: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.11.mod
    title: github.com/ethereum/go-ethereum v1.17.11 registry dependency declaration
    quote: github.com/decred/dcrd/dcrec/secp256k1/v4 v4.0.1
    published: null
    accessed: '2026-12-03'
scopes:
  - id: p2p-transport
    label: Geth peer transport
    operation: p2p-transport
    plane: data
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: This status covers its own classical ECIES and peer-encryption mechanisms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: transaction-signing
    label: Geth transaction signing
    operation: transaction-signing
    plane: data
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: Ethereum signing uses classical secp256k1 ECDSA.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: v4
        target: go/github.com/decred/dcrd/dcrec/secp256k1/v4
        version_constraint: v4.0.1
        applies_when: Review the package’s key exchange and signature paths where it is used.
        feature: secp256k1 signing backend on supported builds
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The v1.17.11 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Review the package’s key exchange and signature paths where it is used.

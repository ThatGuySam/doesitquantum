---
schema_version: 3
description: This Go module provides Proton's implementation of OpenPGP and related cryptographic packages.
description_source: https://pkg.go.dev/github.com/ProtonMail/go-crypto
latest_known_version: v1.5.2
latest_known_version_source: https://proxy.golang.org/github.com/!proton!mail/go-crypto/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/ProtonMail/go-crypto
id: "github.com/ProtonMail/go-crypto"
name: "github.com/ProtonMail/go-crypto"
kind: "package"
ecosystem: "go"
vendor: "ProtonMail"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "v1.5.0"
  algorithm: "OpenPGP ML-KEM hybrids"
  note: "First regular release with RFC 9980 support. The v1.1.3-proton tag shipped an earlier wire-format draft."
  sources:
    - url: "https://github.com/ProtonMail/go-crypto/releases/tag/v1.5.0"
      title: "ProtonMail/go-crypto v1.5.0 release notes"
      published: "2026-09-23"
      accessed: "2026-12-03"
      quote: "Implement ML-KEM, ML-DSA, and SLH-DSA"
    - url: "https://raw.githubusercontent.com/ProtonMail/go-crypto/v1.1.3-proton/openpgp/packet/public_key.go"
      title: "raw.githubusercontent.com · public_key.go"
      published: null
      accessed: "2026-12-03"
      quote: "parseMlkemEcdh parses a ML-KEM + ECC public key"
signatures:
  status: "pq-opt-in"
  since_version: "v1.5.0"
  algorithm: "OpenPGP ML-DSA hybrids and SLH-DSA"
  note: "First regular release with RFC 9980 support. The v1.1.3-proton tag shipped an earlier wire-format draft."
  sources:
    - url: "https://github.com/ProtonMail/go-crypto/releases/tag/v1.5.0"
      title: "ProtonMail/go-crypto v1.5.0 release notes"
      published: "2026-09-23"
      accessed: "2026-12-03"
      quote: "Implement ML-KEM, ML-DSA, and SLH-DSA"
    - url: "https://raw.githubusercontent.com/ProtonMail/go-crypto/v1.1.3-proton/openpgp/packet/public_key.go"
      title: "raw.githubusercontent.com · public_key.go"
      published: null
      accessed: "2026-12-03"
      quote: "parseMldsaEddsa parses a ML-DSA + EdDSA public key"
summary: "Version 1.5.0 adds opt-in OpenPGP ML-KEM, ML-DSA and SLH-DSA."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/protonmail"
statements:
  - url: "https://github.com/ProtonMail/go-crypto/releases/tag/v1.5.0"
    title: "Proton Mail Go Crypto 1.5.0 release notes"
    published: "2026-09-23"
    accessed: "2026-12-03"
    quote: "Implement ML-KEM, ML-DSA, and SLH-DSA in #316"
    publisher: "Proton Mail"
    kind: "release-notes"
headline_scope: file-encryption
scope_sources:
  - url: https://github.com/ProtonMail/go-crypto/releases/tag/v1.5.0
    title: ProtonMail/go-crypto v1.5.0 release notes
    published: '2026-09-23'
    accessed: '2026-12-03'
    quote: Implement ML-KEM, ML-DSA, and SLH-DSA
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/ProtonMail/go-crypto/v1.1.3-proton/openpgp/packet/public_key.go
    title: raw.githubusercontent.com · public_key.go
    published: null
    accessed: '2026-12-03'
    quote: parseMlkemEcdh parses a ML-KEM + ECC public key
    id: key-exchange-2
  - url: https://github.com/ProtonMail/go-crypto/releases/tag/v1.5.0
    title: ProtonMail/go-crypto v1.5.0 release notes
    published: '2026-09-23'
    accessed: '2026-12-03'
    quote: Implement ML-KEM, ML-DSA, and SLH-DSA
    id: signatures-1
  - url: https://raw.githubusercontent.com/ProtonMail/go-crypto/v1.1.3-proton/openpgp/packet/public_key.go
    title: raw.githubusercontent.com · public_key.go
    published: null
    accessed: '2026-12-03'
    quote: parseMldsaEddsa parses a ML-DSA + EdDSA public key
    id: signatures-2
scopes:
  - id: file-encryption
    label: Local file encryption
    operation: file-encryption
    plane: at-rest
    applies_when: Version 1.5.0 adds opt-in OpenPGP ML-KEM, ML-DSA and SLH-DSA.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: First regular release with RFC 9980 support. The v1.1.3-proton tag shipped an earlier wire-format draft.
        basis: primary
        since_version: v1.5.0
        algorithm: OpenPGP ML-KEM hybrids
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: pq-opt-in
        note: First regular release with RFC 9980 support. The v1.1.3-proton tag shipped an earlier wire-format draft.
        basis: primary
        since_version: v1.5.0
        algorithm: OpenPGP ML-DSA hybrids and SLH-DSA
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/github.com/cloudflare/circl
    constraint: v1.6.3
    usage: runtime
    source: https://proxy.golang.org/github.com/!proton!mail/go-crypto/@v/v1.5.2.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.41.0
    usage: runtime
    source: https://proxy.golang.org/github.com/!proton!mail/go-crypto/@v/v1.5.2.mod
    basis: declared
---

Version 1.5.0 adds opt-in OpenPGP ML-KEM, ML-DSA and SLH-DSA.

## Official statements

- [Proton Mail Go Crypto 1.5.0 release notes](<https://github.com/ProtonMail/go-crypto/releases/tag/v1.5.0>) · 2026-09-23

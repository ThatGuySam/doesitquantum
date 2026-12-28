---
schema_version: 3
description: Go is a programming language with a compiler, runtime, and standard library.
description_source: https://go.dev/doc/
latest_known_version: 1.27.5
latest_known_version_source: https://go.dev/dl/?mode=json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "go"
name: "Go"
kind: "runtime"
ecosystem: "runtime"
vendor: "Go Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "1.23"
  algorithm: "X25519Kyber768Draft00, then X25519MLKEM768"
  note: "inherits from: go-crypto-tls; 1.22 classical, 1.23 draft Kyber, 1.24–1.25 final ML-KEM, 1.26–1.27 additional hybrid groups."
  sources:
    - url: "https://raw.githubusercontent.com/golang/go/go1.22.0/src/crypto/tls/common.go"
      title: "raw.githubusercontent.com/golang/go/go1.22.0/src/crypto/tls/common.go"
      published: null
      accessed: "2026-12-03"
      quote: "var defaultCurvePreferences = []CurveID{X25519, CurveP256, CurveP384, CurveP521}"
    - url: "https://go.dev/doc/go1.23"
      title: "Go 1.23 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "X25519Kyber768Draft00 is now enabled by default"
    - url: "https://go.dev/doc/go1.24"
      title: "Go 1.24 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "X25519MLKEM768 key exchange mechanism is now supported and is enabled by default"
    - url: "https://go.dev/doc/go1.26"
      title: "Go 1.26 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key exchanges are now enabled by default."
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: "1.27"
  algorithm: "ML-DSA"
  note: "TLS 1.3 authentication requires a compatible certificate."
  sources:
    - url: "https://go.dev/doc/go1.27"
      title: "Go 1.27 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3"
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
      title: "Go 1.27.5 TLS Certificate.PrivateKey requirements"
      published: null
      accessed: "2026-12-28"
      quote: "This must implement [crypto.Signer] with an RSA, ECDSA, Ed25519 // (TLS 1.2+), or ML-DSA (TLS 1.3) PublicKey."
summary: "Read the toolchain version in the running Go binary."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "go.dev"
statements:
  - url: "https://go.dev/doc/go1.27"
    title: "Go 1.27 Release Notes - The Go Programming Language"
    publisher: "Go Project"
    published: "2026-08-19"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3, with the new MLDSA44, MLDSA65, and MLDSA87 SignatureScheme values."
  - url: "https://go.dev/doc/go1.26"
    title: "Go 1.26 release notes"
    published: "2026-02-10"
    accessed: "2026-12-03"
    quote: "The hybrid SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key exchanges are now enabled by default."
    publisher: "Go"
    kind: "release-notes"
  - url: "https://go.dev/doc/go1.24"
    title: "Go 1.24 Release Notes - The Go Programming Language"
    publisher: "Go Project"
    published: "2025-02-11"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "The new post-quantum X25519MLKEM768 key exchange mechanism is now supported and is enabled by default when Config.CurvePreferences is nil."
headline_scope: tls
scope_sources:
  - url: https://go.dev/doc/go1.24
    title: Go 1.24 Release Notes - The Go Programming Language
    published: null
    accessed: '2026-12-03'
    quote: X25519MLKEM768 key exchange mechanism is now supported and is enabled by default
    id: key-exchange-3
  - url: https://go.dev/doc/go1.26
    title: Go 1.26 Release Notes - The Go Programming Language
    published: null
    accessed: '2026-12-03'
    quote: SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key exchanges are now enabled by default.
    id: key-exchange-4
  - url: https://go.dev/doc/go1.27
    title: Go 1.27 Release Notes - The Go Programming Language
    published: null
    accessed: '2026-12-03'
    quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
    title: "Go 1.27.5 TLS Certificate.PrivateKey requirements"
    published: null
    accessed: "2026-12-28"
    quote: "This must implement [crypto.Signer] with an RSA, ECDSA, Ed25519 // (TLS 1.2+), or ML-DSA (TLS 1.3) PublicKey."
scopes:
  - id: tls
    label: Go crypto/tls with default groups
    operation: tls
    plane: data
    applies_when: Go 1.24 or later with nil CurvePreferences and the hybrid group enabled, using a compatible peer. TLS ML-DSA requires a supporting Go release and matching credentials.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-3
      - key-exchange-4
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: 'inherits from: go-crypto-tls; 1.22 classical, 1.23 draft Kyber, 1.24–1.25 final ML-KEM, 1.26–1.27 additional hybrid groups.'
        basis: primary
        since_version: '1.23'
        algorithm: X25519Kyber768Draft00, then X25519MLKEM768
        source_refs:
          - key-exchange-3
          - key-exchange-4
      - role: client
        capability: signatures
        status: pq-opt-in
        note: TLS 1.3 authentication requires a compatible certificate.
        basis: primary
        since_version: '1.27'
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
      - role: server
        capability: key_exchange
        status: pq-default
        note: 'inherits from: go-crypto-tls; 1.22 classical, 1.23 draft Kyber, 1.24–1.25 final ML-KEM, 1.26–1.27 additional hybrid groups.'
        basis: primary
        since_version: '1.23'
        algorithm: X25519Kyber768Draft00, then X25519MLKEM768
        source_refs:
          - key-exchange-3
          - key-exchange-4
      - role: server
        capability: signatures
        status: pq-opt-in
        note: TLS 1.3 authentication requires a compatible certificate.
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
dependencies:
  - target: go/crypto/tls
    constraint: Go standard library with groups and signatures for the installed toolchain
    basis: declared
    usage: possible
    phase: runtime
    source: https://pkg.go.dev/crypto/tls
---

Read the toolchain version in the running Go binary.

## Official statements

- [Go 1.27 Release Notes - The Go Programming Language](<https://go.dev/doc/go1.27>) · 2026-08-19
- [Go 1.26 release notes](<https://go.dev/doc/go1.26>) · 2026-02-10
- [Go 1.24 Release Notes - The Go Programming Language](<https://go.dev/doc/go1.24>) · 2025-02-11

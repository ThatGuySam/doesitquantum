---
schema_version: 3
description: Go's crypto/tls package implements TLS clients and servers.
description_source: https://pkg.go.dev/crypto/tls
latest_known_version: 1.27.4
latest_known_version_source: https://go.dev/dl/?mode=json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/go-crypto-tls
id: "go-crypto-tls"
name: "Go crypto/tls"
kind: "software"
ecosystem: "go"
vendor: "Go Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "1.23"
  algorithm: "X25519Kyber768Draft00, then X25519MLKEM768"
  note: "1.22 defaults were classical, 1.23 preferred draft Kyber, 1.24 replaced it with ML-KEM, and 1.26 added two NIST-curve hybrids."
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
  since_version: "1.27"
  algorithm: "ML-DSA"
  note: "TLS 1.3 authentication requires a compatible certificate."
  sources:
    - url: "https://go.dev/doc/go1.27"
      title: "Go 1.27 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3"
summary: "Check CurvePreferences, GODEBUG and the Go version embedded in the binary."
last_verified: "2026-12-03"
confidence: "primary"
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
scopes:
  - id: tls
    label: Go standard library TLS handshake
    operation: tls
    plane: data
    applies_when: Go 1.24 or later with nil CurvePreferences and a compatible peer. ML-DSA TLS authentication requires a supporting Go release and credentials.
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
        note: 1.22 defaults were classical, 1.23 preferred draft Kyber, 1.24 replaced it with ML-KEM, and 1.26 added two NIST-curve hybrids.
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
      - role: server
        capability: key_exchange
        status: pq-default
        note: 1.22 defaults were classical, 1.23 preferred draft Kyber, 1.24 replaced it with ML-KEM, and 1.26 added two NIST-curve hybrids.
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
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check CurvePreferences, GODEBUG and the Go version embedded in the binary.

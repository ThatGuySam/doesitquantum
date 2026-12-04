---
schema_version: 3
description: Package tls partially implements TLS 1.2, as specified in RFC 5246, and TLS 1.3, as specified in RFC 8446.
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
registry: go/crypto/tls
id: "crypto/tls"
name: "crypto/tls"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "1.24"
  algorithm: "X25519MLKEM768"
  note: "The default applies with a compatible peer and nil CurvePreferences."
  sources:
    - url: "https://go.dev/doc/go1.24#crypto/tls"
      title: "go.dev · crypto/tls"
      published: null
      accessed: "2026-12-03"
      quote: "exchange mechanism is now supported and is enabled by default when"
signatures:
  status: "pq-opt-in"
  since_version: "1.27"
  algorithm: "ML-DSA-44, ML-DSA-65 and ML-DSA-87"
  note: "Go supports ML-DSA in TLS 1.3. Authentication requires configuring an ML-DSA certificate and its trust path."
  sources:
    - url: "https://go.dev/doc/go1.27#crypto_mldsa"
      title: "go.dev · crypto_mldsa"
      published: null
      accessed: "2026-12-03"
      quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3"
    - url: "https://go.dev/src/crypto/tls/defaults.go"
      title: "go.dev · defaults.go"
      published: null
      accessed: "2026-12-03"
      quote: "defaultSupportedSignatureAlgorithms returns the signature and hash algorithms"
    - url: "https://pkg.go.dev/crypto/tls"
      title: "Go crypto/tls Config"
      published: null
      accessed: "2026-12-03"
      quote: "Server configurations must set one of Certificates"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "go.dev"
statements:
  - url: "https://go.dev/doc/go1.27"
    title: "Go 1.27 Release Notes - The Go Programming Language"
    publisher: "Go project"
    published: "2026-08-19"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3, with the new MLDSA44, MLDSA65, and MLDSA87 SignatureScheme values."
  - url: "https://go.dev/doc/go1.24"
    title: "Go 1.24 Release Notes - The Go Programming Language"
    publisher: "Go project"
    published: "2025-02-11"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "The new post-quantum X25519MLKEM768 key exchange mechanism is now supported and is enabled by default when Config.CurvePreferences is nil."
headline_scope: tls
scope_sources:
  - url: https://go.dev/doc/go1.24#crypto/tls
    title: go.dev · crypto/tls
    published: null
    accessed: '2026-12-03'
    quote: exchange mechanism is now supported and is enabled by default when
    id: key-exchange-1
  - url: https://go.dev/doc/go1.27#crypto_mldsa
    title: go.dev · crypto_mldsa
    published: null
    accessed: '2026-12-03'
    quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
    id: signatures-1
  - url: https://go.dev/src/crypto/tls/defaults.go
    title: go.dev · defaults.go
    published: null
    accessed: '2026-12-03'
    quote: defaultSupportedSignatureAlgorithms returns the signature and hash algorithms
    id: signatures-2
  - url: https://pkg.go.dev/crypto/tls
    title: Go crypto/tls Config
    published: null
    accessed: '2026-12-03'
    quote: Server configurations must set one of Certificates
    id: signatures-3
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
      - key-exchange-1
      - signatures-1
      - signatures-2
      - signatures-3
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The default applies with a compatible peer and nil CurvePreferences.
        basis: primary
        since_version: '1.24'
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Go supports ML-DSA in TLS 1.3. Authentication requires configuring an ML-DSA certificate and its trust path.
        basis: primary
        since_version: '1.27'
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
      - role: server
        capability: key_exchange
        status: pq-default
        note: The default applies with a compatible peer and nil CurvePreferences.
        basis: primary
        since_version: '1.24'
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Go supports ML-DSA in TLS 1.3. Authentication requires configuring an ML-DSA certificate and its trust path.
        basis: primary
        since_version: '1.27'
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the recorded algorithm, minimum version and provider for the feature you use.

## Official statements

- [Go 1.27 Release Notes - The Go Programming Language](<https://go.dev/doc/go1.27>) · 2026-08-19
- [Go 1.24 Release Notes - The Go Programming Language](<https://go.dev/doc/go1.24>) · 2025-02-11

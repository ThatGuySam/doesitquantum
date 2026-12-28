---
schema_version: 3
description: Package tls partially implements TLS 1.2, as specified in RFC 5246, and TLS 1.3, as specified in RFC 8446.
description_source: https://pkg.go.dev/crypto/tls
latest_known_version: 1.27.5
latest_known_version_source: https://go.dev/dl/?mode=json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases:
  - go/go-crypto-tls
registry: go/crypto/tls
id: crypto/tls
name: crypto/tls
kind: package
ecosystem: go
vendor: Go project
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-default
  since_version: "1.23"
  algorithm: X25519Kyber768Draft00, then X25519MLKEM768
  note: 1.22 defaults were classical, 1.23 preferred draft Kyber, 1.24 replaced it with ML-KEM, and 1.26 added two NIST-curve hybrids.
  sources:
    - url: https://go.dev/doc/go1.24#crypto/tls
      title: go.dev · crypto/tls
      published: null
      accessed: 2026-12-03
      quote: exchange mechanism is now supported and is enabled by default when
    - url: https://raw.githubusercontent.com/golang/go/go1.22.0/src/crypto/tls/common.go
      title: raw.githubusercontent.com/golang/go/go1.22.0/src/crypto/tls/common.go
      published: null
      accessed: 2026-12-03
      quote: var defaultCurvePreferences = []CurveID{X25519, CurveP256, CurveP384, CurveP521}
    - url: https://go.dev/doc/go1.23
      title: Go 1.23 Release Notes - The Go Programming Language
      published: null
      accessed: 2026-12-03
      quote: X25519Kyber768Draft00 is now enabled by default
    - url: https://go.dev/doc/go1.24
      title: Go 1.24 Release Notes - The Go Programming Language
      published: null
      accessed: 2026-12-03
      quote: X25519MLKEM768 key exchange mechanism is now supported and is enabled by default
    - url: https://go.dev/doc/go1.26
      title: Go 1.26 Release Notes - The Go Programming Language
      published: null
      accessed: 2026-12-03
      quote: SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key exchanges are now enabled by default.
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: "1.27"
  algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
  note: Go supports ML-DSA in TLS 1.3. Authentication requires configuring an ML-DSA certificate and its trust path.
  sources:
    - url: https://go.dev/doc/go1.27#crypto_mldsa
      title: go.dev · crypto_mldsa
      published: null
      accessed: 2026-12-03
      quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
    - url: https://go.dev/src/crypto/tls/defaults.go
      title: go.dev · defaults.go
      published: null
      accessed: 2026-12-03
      quote: defaultSupportedSignatureAlgorithms returns the signature and hash algorithms
    - url: https://pkg.go.dev/crypto/tls
      title: Go crypto/tls Config
      published: null
      accessed: 2026-12-03
      quote: Server configurations must set one of Certificates
    - url: https://go.dev/doc/go1.27
      title: Go 1.27 Release Notes - The Go Programming Language
      published: null
      accessed: 2026-12-03
      quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
      title: "Go TLS credential configuration"
      published: null
      accessed: "2026-12-28"
      quote: "Server configurations must set one of Certificates, GetCertificate or\n\t// GetConfigForClient. Clients doing client-authentication may set either\n\t// Certificates or GetClientCertificate."
summary: Check CurvePreferences, GODEBUG and the Go version embedded in the binary.
last_verified: 2026-12-03
confidence: primary
statement_hosts:
  - go.dev
statements:
  - url: https://go.dev/doc/go1.27
    title: Go 1.27 Release Notes - The Go Programming Language
    publisher: Go project
    published: 2026-08-19
    accessed: 2026-12-03
    kind: release-notes
    quote: crypto/tls now supports ML-DSA signatures in TLS 1.3, with the new MLDSA44, MLDSA65, and MLDSA87 SignatureScheme values.
  - url: https://go.dev/doc/go1.24
    title: Go 1.24 Release Notes - The Go Programming Language
    publisher: Go project
    published: 2025-02-11
    accessed: 2026-12-03
    kind: release-notes
    quote: The new post-quantum X25519MLKEM768 key exchange mechanism is now supported and is enabled by default when Config.CurvePreferences is nil.
headline_scope: tls
scope_sources:
  - url: https://go.dev/doc/go1.24#crypto/tls
    title: go.dev · crypto/tls
    published: null
    accessed: 2026-12-03
    quote: exchange mechanism is now supported and is enabled by default when
    id: key-exchange-1
  - url: https://go.dev/doc/go1.27#crypto_mldsa
    title: go.dev · crypto_mldsa
    published: null
    accessed: 2026-12-03
    quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
    id: signatures-1
  - url: https://go.dev/src/crypto/tls/defaults.go
    title: go.dev · defaults.go
    published: null
    accessed: 2026-12-03
    quote: defaultSupportedSignatureAlgorithms returns the signature and hash algorithms
    id: signatures-2
  - url: https://pkg.go.dev/crypto/tls
    title: Go crypto/tls Config
    published: null
    accessed: 2026-12-03
    quote: Server configurations must set one of Certificates
    id: signatures-3
  - url: https://go.dev/doc/go1.24
    title: Go 1.24 Release Notes - The Go Programming Language
    published: null
    accessed: 2026-12-03
    quote: X25519MLKEM768 key exchange mechanism is now supported and is enabled by default
    id: history-key-exchange-3
  - url: https://go.dev/doc/go1.26
    title: Go 1.26 Release Notes - The Go Programming Language
    published: null
    accessed: 2026-12-03
    quote: SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key exchanges are now enabled by default.
    id: history-key-exchange-4
  - url: https://go.dev/doc/go1.27
    title: Go 1.27 Release Notes - The Go Programming Language
    published: null
    accessed: 2026-12-03
    quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
    id: history-signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
    title: "Go TLS credential configuration"
    published: null
    accessed: "2026-12-28"
    quote: "Server configurations must set one of Certificates, GetCertificate or\n\t// GetConfigForClient. Clients doing client-authentication may set either\n\t// Certificates or GetClientCertificate."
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
        since_version: "1.24"
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Go supports ML-DSA in TLS 1.3. Authentication requires configuring an ML-DSA certificate and its trust path.
        basis: primary
        since_version: "1.27"
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-setup
      - role: server
        capability: key_exchange
        status: pq-default
        note: The default applies with a compatible peer and nil CurvePreferences.
        basis: primary
        since_version: "1.24"
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Go supports ML-DSA in TLS 1.3. Authentication requires configuring an ML-DSA certificate and its trust path.
        basis: primary
        since_version: "1.27"
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: tls-release-history
    label: Go TLS default changes by release
    operation: tls
    plane: data
    applies_when: Go 1.24 or later with nil CurvePreferences and a compatible peer. ML-DSA TLS authentication requires a supporting Go release and credentials.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - history-key-exchange-3
      - history-key-exchange-4
      - history-signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: 1.22 defaults were classical, 1.23 preferred draft Kyber, 1.24 replaced it with ML-KEM, and 1.26 added two NIST-curve hybrids.
        basis: primary
        since_version: "1.23"
        algorithm: X25519Kyber768Draft00, then X25519MLKEM768
        source_refs:
          - history-key-exchange-3
          - history-key-exchange-4
      - role: client
        capability: signatures
        status: pq-opt-in
        note: TLS 1.3 authentication requires a compatible certificate.
        basis: primary
        since_version: "1.27"
        algorithm: ML-DSA
        source_refs:
          - history-signatures-1
      - role: server
        capability: key_exchange
        status: pq-default
        note: 1.22 defaults were classical, 1.23 preferred draft Kyber, 1.24 replaced it with ML-KEM, and 1.26 added two NIST-curve hybrids.
        basis: primary
        since_version: "1.23"
        algorithm: X25519Kyber768Draft00, then X25519MLKEM768
        source_refs:
          - history-key-exchange-3
          - history-key-exchange-4
      - role: server
        capability: signatures
        status: pq-opt-in
        note: TLS 1.3 authentication requires a compatible certificate.
        basis: primary
        since_version: "1.27"
        algorithm: ML-DSA
        source_refs:
          - history-signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/ecdh
    constraint: Go 1.22 classical baseline and compatible-peer fallback in later releases.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Go 1.22 classical baseline and compatible-peer fallback in later releases.
    source: https://raw.githubusercontent.com/golang/go/go1.22.0/src/crypto/tls/common.go
  - target: standard/x25519
    constraint: Go 1.22 classical baseline and compatible-peer fallback in later releases.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Go 1.22 classical baseline and compatible-peer fallback in later releases.
    source: https://raw.githubusercontent.com/golang/go/go1.22.0/src/crypto/tls/common.go
---

Check CurvePreferences, GODEBUG and the Go version embedded in the binary.

## Official statements

- [Go 1.27 Release Notes - The Go Programming Language](<https://go.dev/doc/go1.27>) · 2026-08-19
- [Go 1.24 Release Notes - The Go Programming Language](<https://go.dev/doc/go1.24>) · 2025-02-11

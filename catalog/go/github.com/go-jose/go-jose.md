---
schema_version: 3
description: Package jose aims to provide an implementation of the Javascript Object Signing and Encryption set of standards.
description_source: https://pkg.go.dev/github.com/go-jose/go-jose/v4
latest_known_version: v4.1.9
latest_known_version_source: https://proxy.golang.org/github.com/go-jose/go-jose/v4/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases:
  - go/github.com/go-jose/go-jose/v4
registry: go/github.com/go-jose/go-jose/v4
id: github.com/go-jose/go-jose
name: go-jose
kind: package
ecosystem: go
vendor: go-jose
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: The released JWE key management algorithms are classical or symmetric.
  sources:
    - url: https://raw.githubusercontent.com/go-jose/go-jose/v4.1.8/shared.go
      title: raw.githubusercontent.com · shared.go
      published: null
      accessed: 2026-12-03
      quote: ECDH-ES
signatures:
  status: pq-opt-in
  requires: [api-call]
  since_version: v4.1.8
  algorithm: ML-DSA
  note: Select an ML-DSA JWS algorithm with a compatible key and Go 1.27 or later.
  sources:
    - url: https://github.com/go-jose/go-jose/releases/tag/v4.1.8
      title: go-jose/go-jose v4.1.8 release notes
      published: 2026-11-02
      accessed: 2026-12-03
      quote: ML-DSA support
    - url: https://raw.githubusercontent.com/go-jose/go-jose/v4.1.9/shared.go
      title: go-jose v4.1.9 signature algorithms
      published: null
      accessed: 2026-12-14
      quote: "ML-DSA-44 (FIPS 204, RFC 9964), requires Go 1.27 or later"
summary: go-jose v4.1.8+ supports opt-in ML-DSA JWS signatures with compatible keys and Go runtime. Its documented JWE key management remains classical or symmetric. Select and verify the token algorithm explicitly.
last_verified: 2026-12-14
confidence: primary
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/go-jose/go-jose/v4.1.8/shared.go
    title: raw.githubusercontent.com · shared.go
    published: null
    accessed: 2026-12-03
    quote: ECDH-ES
    id: key-exchange-1
  - url: https://github.com/go-jose/go-jose/releases/tag/v4.1.8
    title: go-jose/go-jose v4.1.8 release notes
    published: 2026-11-02
    accessed: 2026-12-03
    quote: ML-DSA support
    id: signatures-1
  - url: https://raw.githubusercontent.com/go-jose/go-jose/v4.1.9/shared.go
    title: go-jose v4.1.9 signature algorithms
    published: null
    accessed: 2026-12-14
    quote: "ML-DSA-44 (FIPS 204, RFC 9964), requires Go 1.27 or later"
    id: mldsa-go-version
scopes:
  - id: file-encryption
    label: Local JOSE encryption and signatures
    operation: file-encryption
    plane: at-rest
    applies_when: The application selects an ML-DSA key and algorithm for JWS on Go 1.27 or later. JWE uses separate classical or symmetric algorithms.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The released JWE key management algorithms are classical or symmetric.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Select an ML-DSA JWS algorithm with a compatible key and Go 1.27 or later.
        basis: primary
        since_version: v4.1.8
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - mldsa-go-version
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
versions:
  - version: v2.6.3+incompatible
    released: 2024-03-07
    source: https://proxy.golang.org/github.com/go-jose/go-jose/@v/v2.6.3+incompatible.info
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: null
      note: This catalog entry covers the legacy module path with classical JWE key management.
      sources:
        - url: https://raw.githubusercontent.com/go-jose/go-jose/v3.0.4/shared.go
          title: raw.githubusercontent.com · shared.go
          published: null
          accessed: 2026-12-03
          quote: RSA-OAEP
    signatures:
      status: not-pq
      since_version: null
      algorithm: null
      note: This catalog entry covers the legacy module path. The ML-DSA release is on v4.
      sources:
        - url: https://raw.githubusercontent.com/go-jose/go-jose/v3.0.4/shared.go
          title: raw.githubusercontent.com · shared.go
          published: null
          accessed: 2026-12-03
          quote: RSASSA-PKCS-v1.5
    summary: Review the package’s key exchange and signature paths where it is used.
    scopes:
      - id: file-encryption
        label: Local JOSE encryption and signatures
        operation: file-encryption
        plane: at-rest
        applies_when: Review the package’s key exchange and signature paths where it is used.
        roles:
          - local
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - signatures-1
        claims:
          - role: local
            capability: key_exchange
            status: not-pq
            note: This catalog entry covers the legacy module path with classical JWE key management.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
          - role: local
            capability: signatures
            status: not-pq
            note: This catalog entry covers the legacy module path. The ML-DSA release is on v4.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - signatures-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: file-encryption
    scope_sources:
      - url: https://raw.githubusercontent.com/go-jose/go-jose/v3.0.4/shared.go
        title: raw.githubusercontent.com · shared.go
        published: null
        accessed: 2026-12-03
        quote: RSA-OAEP
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/go-jose/go-jose/v3.0.4/shared.go
        title: raw.githubusercontent.com · shared.go
        published: null
        accessed: 2026-12-03
        quote: RSASSA-PKCS-v1.5
        id: signatures-1
    registry: go/github.com/go-jose/go-jose
    applicability:
      value: applicable
      reason_code: direct
      reason: The product has documented network or public-key operations.
  - version: v4.1.9
    released: 2026-11-05
    source: https://proxy.golang.org/github.com/go-jose/go-jose/v4/@v/v4.1.9.info
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: null
      note: The released JWE key management algorithms are classical or symmetric.
      sources:
        - url: https://raw.githubusercontent.com/go-jose/go-jose/v4.1.8/shared.go
          title: raw.githubusercontent.com · shared.go
          published: null
          accessed: 2026-12-03
          quote: ECDH-ES
    signatures:
      status: pq-opt-in
      since_version: v4.1.8
      algorithm: ML-DSA
      note: Select an ML-DSA JWS algorithm on a compatible Go runtime.
      sources:
        - url: https://github.com/go-jose/go-jose/releases/tag/v4.1.8
          title: go-jose/go-jose v4.1.8 release notes
          published: 2026-11-02
          accessed: 2026-12-03
          quote: ML-DSA support
    summary: Check the recorded algorithm, minimum version and provider for the feature you use.
    scopes:
      - id: file-encryption
        label: Local JOSE encryption and signatures
        operation: file-encryption
        plane: at-rest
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
            status: not-pq
            note: The released JWE key management algorithms are classical or symmetric.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
          - role: local
            capability: signatures
            status: pq-opt-in
            note: Select an ML-DSA JWS algorithm on a compatible Go runtime.
            basis: primary
            since_version: v4.1.8
            algorithm: ML-DSA
            source_refs:
              - signatures-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: file-encryption
    scope_sources:
      - url: https://raw.githubusercontent.com/go-jose/go-jose/v4.1.8/shared.go
        title: raw.githubusercontent.com · shared.go
        published: null
        accessed: 2026-12-03
        quote: ECDH-ES
        id: key-exchange-1
      - url: https://github.com/go-jose/go-jose/releases/tag/v4.1.8
        title: go-jose/go-jose v4.1.8 release notes
        published: 2026-11-02
        accessed: 2026-12-03
        quote: ML-DSA support
        id: signatures-1
    registry: go/github.com/go-jose/go-jose/v4
    applicability:
      value: applicable
      reason_code: direct
      reason: The product has documented network or public-key operations.
dependencies: []
---

go-jose v4.1.8+ supports opt-in ML-DSA JWS signatures with compatible keys and Go runtime. Its documented JWE key management remains classical or symmetric. Select and verify the token algorithm explicitly.

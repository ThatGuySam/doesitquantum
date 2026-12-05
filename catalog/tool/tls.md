---
id: tls
name: TLS
kind: protocol
ecosystem: tool
vendor: IETF
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: The peers must select an RFC 10024 group for hybrid exchange.
  sources:
    - url: https://www.rfc-editor.org/rfc/rfc9846.txt
      title: IETF RFC 9846
      published: null
      accessed: 2026-12-03
      quote: MUST support key exchange with secp256r1 (NIST P-256)
    - url: https://www.rfc-editor.org/rfc/rfc10024.txt
      title: IETF RFC 10024
      published: null
      accessed: 2026-12-03
      quote: This document defines three hybrid key agreement mechanisms for TLS 1.3
signatures:
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA
  note: Both peers need a compatible signature scheme and credential.
  sources:
    - url: https://www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv
      title: www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv
      published: null
      accessed: 2026-12-03
      quote: 0x0904,mldsa44,N
    - url: https://go.dev/doc/go1.27
      title: Go 1.27 Release Notes - The Go Programming Language
      published: null
      accessed: 2026-12-03
      quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
summary: Check the negotiated group and certificate authentication separately.
last_verified: 2026-12-03
confidence: primary
headline_scope: tls
scope_sources:
  - url: https://www.rfc-editor.org/rfc/rfc9846.txt
    title: IETF RFC 9846
    published: null
    accessed: 2026-12-03
    quote: MUST support key exchange with secp256r1 (NIST P-256)
    id: key-exchange-1
  - url: https://www.rfc-editor.org/rfc/rfc10024.txt
    title: IETF RFC 10024
    published: null
    accessed: 2026-12-03
    quote: This document defines three hybrid key agreement mechanisms for TLS 1.3
    id: key-exchange-2
  - url: https://www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv
    title: www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv
    published: null
    accessed: 2026-12-03
    quote: 0x0904,mldsa44,N
    id: signatures-1
  - url: https://go.dev/doc/go1.27
    title: Go 1.27 Release Notes - The Go Programming Language
    published: null
    accessed: 2026-12-03
    quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
    id: signatures-2
scopes:
  - id: tls
    label: TLS 1.3 hybrid-capable handshake
    operation: tls
    plane: data
    applies_when: TLS 1.3 peers with a mutually enabled hybrid group. The base protocol does not mandate the hybrid.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: The peers must select an RFC 10024 group for hybrid exchange.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Both peers need a compatible signature scheme and credential.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: The peers must select an RFC 10024 group for hybrid exchange.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Both peers need a compatible signature scheme and credential.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
schema_version: 3
description: TLS is a protocol that encrypts and authenticates connections between clients and servers.
description_source: https://www.rfc-editor.org/rfc/rfc9846
latest_known_version: "1.3"
latest_known_version_source: https://www.rfc-editor.org/rfc/rfc9846
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases:
  - tool/tls-1-2
  - tool/tls-1-3
versions:
  - version: "1.2"
    released: null
    source: https://www.rfc-editor.org/info/rfc5246
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: null
      note: IETF TLS 1.2 is frozen.
      sources:
        - url: https://www.rfc-editor.org/rfc/rfc9851.txt
          title: IETF RFC 9851
          published: null
          accessed: 2026-12-03
          quote: PQC for TLS 1.2 will not be specified
    signatures:
      status: not-pq
      since_version: null
      algorithm: null
      note: The freeze also covers signature algorithms.
      sources:
        - url: https://www.rfc-editor.org/rfc/rfc9851.txt
          title: IETF RFC 9851
          published: null
          accessed: 2026-12-03
          quote: PQC for TLS 1.2 will not be specified
    summary: Use TLS 1.3 for standardized hybrid exchange.
    scopes:
      - id: tls
        label: Standard TLS 1.2 handshake
        operation: tls
        plane: data
        applies_when: The standardized TLS 1.2 protocol. The IETF specifies its post-quantum work for TLS 1.3.
        roles:
          - client
          - server
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - signatures-1
        claims:
          - role: client
            capability: key_exchange
            status: not-pq
            note: IETF TLS 1.2 is frozen.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
          - role: client
            capability: signatures
            status: not-pq
            note: The freeze also covers signature algorithms.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - signatures-1
          - role: server
            capability: key_exchange
            status: not-pq
            note: IETF TLS 1.2 is frozen.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
          - role: server
            capability: signatures
            status: not-pq
            note: The freeze also covers signature algorithms.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - signatures-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: tls
    scope_sources:
      - url: https://www.rfc-editor.org/rfc/rfc9851.txt
        title: IETF RFC 9851
        published: null
        accessed: 2026-12-03
        quote: PQC for TLS 1.2 will not be specified
        id: key-exchange-1
      - url: https://www.rfc-editor.org/rfc/rfc9851.txt
        title: IETF RFC 9851
        published: null
        accessed: 2026-12-03
        quote: PQC for TLS 1.2 will not be specified
        id: signatures-1
  - version: "1.3"
    released: null
    source: https://www.rfc-editor.org/info/rfc8446
    key_exchange:
      status: pq-opt-in
      since_version: null
      algorithm: X25519MLKEM768
      note: The peers must select an RFC 10024 group for hybrid exchange.
      sources:
        - url: https://www.rfc-editor.org/rfc/rfc9846.txt
          title: IETF RFC 9846
          published: null
          accessed: 2026-12-03
          quote: MUST support key exchange with secp256r1 (NIST P-256)
        - url: https://www.rfc-editor.org/rfc/rfc10024.txt
          title: IETF RFC 10024
          published: null
          accessed: 2026-12-03
          quote: This document defines three hybrid key agreement mechanisms for TLS 1.3
    signatures:
      status: pq-opt-in
      since_version: null
      algorithm: ML-DSA
      note: Both peers need a compatible signature scheme and credential.
      sources:
        - url: https://www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv
          title: www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv
          published: null
          accessed: 2026-12-03
          quote: 0x0904,mldsa44,N
        - url: https://go.dev/doc/go1.27
          title: Go 1.27 Release Notes - The Go Programming Language
          published: null
          accessed: 2026-12-03
          quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
    summary: Check the negotiated group and certificate authentication separately.
    scopes:
      - id: tls
        label: TLS 1.3 hybrid-capable handshake
        operation: tls
        plane: data
        applies_when: TLS 1.3 peers with a mutually enabled hybrid group. The base protocol does not mandate the hybrid.
        roles:
          - client
          - server
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - signatures-1
          - signatures-2
        claims:
          - role: client
            capability: key_exchange
            status: pq-opt-in
            note: The peers must select an RFC 10024 group for hybrid exchange.
            basis: primary
            since_version: null
            algorithm: X25519MLKEM768
            source_refs:
              - key-exchange-1
              - key-exchange-2
          - role: client
            capability: signatures
            status: pq-opt-in
            note: Both peers need a compatible signature scheme and credential.
            basis: primary
            since_version: null
            algorithm: ML-DSA
            source_refs:
              - signatures-1
              - signatures-2
          - role: server
            capability: key_exchange
            status: pq-opt-in
            note: The peers must select an RFC 10024 group for hybrid exchange.
            basis: primary
            since_version: null
            algorithm: X25519MLKEM768
            source_refs:
              - key-exchange-1
              - key-exchange-2
          - role: server
            capability: signatures
            status: pq-opt-in
            note: Both peers need a compatible signature scheme and credential.
            basis: primary
            since_version: null
            algorithm: ML-DSA
            source_refs:
              - signatures-1
              - signatures-2
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: tls
    scope_sources:
      - url: https://www.rfc-editor.org/rfc/rfc9846.txt
        title: IETF RFC 9846
        published: null
        accessed: 2026-12-03
        quote: MUST support key exchange with secp256r1 (NIST P-256)
        id: key-exchange-1
      - url: https://www.rfc-editor.org/rfc/rfc10024.txt
        title: IETF RFC 10024
        published: null
        accessed: 2026-12-03
        quote: This document defines three hybrid key agreement mechanisms for TLS 1.3
        id: key-exchange-2
      - url: https://www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv
        title: www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv
        published: null
        accessed: 2026-12-03
        quote: 0x0904,mldsa44,N
        id: signatures-1
      - url: https://go.dev/doc/go1.27
        title: Go 1.27 Release Notes - The Go Programming Language
        published: null
        accessed: 2026-12-03
        quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
        id: signatures-2
---

Check the negotiated group and certificate authentication separately.

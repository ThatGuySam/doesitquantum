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
  requires: [setting]
  since_version: null
  algorithm: X25519MLKEM768
  note: "The peers must select a shared RFC 10024 group. OpenSSL 3.5 exposes a Groups setting and includes X25519MLKEM768 by default. Other TLS implementations may differ."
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
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/doc/man3/SSL_CONF_cmd.pod"
      title: "OpenSSL 3.5.0 TLS groups setting"
      published: null
      accessed: "2026-12-28"
      quote: "B<Groups>\n\nThis sets the supported groups. For clients, the groups are\nsent using the supported groups extension. For servers, it is used\nto determine which group to use."
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: null
  algorithm: ML-DSA
  note: "The server needs a compatible signing credential and the peer must accept it. Go 1.27.5 supports an ML-DSA key for TLS 1.3 handshake signatures."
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
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
      title: "Go 1.27.5 TLS signing credential"
      published: null
      accessed: "2026-12-28"
      quote: "This must implement [crypto.Signer] with an RSA, ECDSA, Ed25519\n\t// (TLS 1.2+), or ML-DSA (TLS 1.3) PublicKey."
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
      title: "Go 1.27.5 TLS server credentials"
      published: null
      accessed: "2026-12-28"
      quote: "Server configurations must set one of Certificates, GetCertificate or\n\t// GetConfigForClient."
summary: Check the negotiated group and certificate authentication separately.
last_verified: 2026-12-09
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
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/doc/man3/SSL_CONF_cmd.pod"
    title: "OpenSSL 3.5.0 TLS groups setting"
    published: null
    accessed: "2026-12-28"
    quote: "B<Groups>\n\nThis sets the supported groups. For clients, the groups are\nsent using the supported groups extension. For servers, it is used\nto determine which group to use."
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
    title: "Go 1.27.5 TLS signing credential"
    published: null
    accessed: "2026-12-28"
    quote: "This must implement [crypto.Signer] with an RSA, ECDSA, Ed25519\n\t// (TLS 1.2+), or ML-DSA (TLS 1.3) PublicKey."
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
    title: "Go 1.27.5 TLS server credentials"
    published: null
    accessed: "2026-12-28"
    quote: "Server configurations must set one of Certificates, GetCertificate or\n\t// GetConfigForClient."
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
        note: "The peers must select a shared RFC 10024 group. OpenSSL 3.5 exposes a Groups setting and includes X25519MLKEM768 by default. Other TLS implementations may differ."
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
      - role: client
        capability: signatures
        status: pq-opt-in
        note: "The server needs a compatible signing credential and the peer must accept it. Go 1.27.5 supports an ML-DSA key for TLS 1.3 handshake signatures."
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: "The peers must select a shared RFC 10024 group. OpenSSL 3.5 exposes a Groups setting and includes X25519MLKEM768 by default. Other TLS implementations may differ."
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
      - role: server
        capability: signatures
        status: pq-opt-in
        note: "The server needs a compatible signing credential and the peer must accept it. Go 1.27.5 supports an ML-DSA key for TLS 1.3 handshake signatures."
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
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

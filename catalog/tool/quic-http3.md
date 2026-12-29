---
schema_version: 3
description: QUIC is a transport protocol that carries HTTP/3 connections.
description_source: https://www.rfc-editor.org/rfc/rfc9001.txt
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "quic-http3"
name: "QUIC / HTTP/3"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "QUIC uses TLS 1.3. Both peers must enable a compatible group. For example, Go 1.27.5 uses TLSConfig.CurvePreferences and includes X25519MLKEM768 by default."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9001.txt"
      title: "IETF RFC 9001"
      published: null
      accessed: "2026-12-03"
      quote: "QUIC [QUIC-TRANSPORT] is secured using TLS [TLS13]"
    - url: "https://www.rfc-editor.org/rfc/rfc10024.txt"
      title: "IETF RFC 10024"
      published: null
      accessed: "2026-12-03"
      quote: "This document defines three hybrid key agreement mechanisms for TLS 1.3"
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/quic.go"
      title: "Go 1.27.5 QUIC TLS configuration"
      published: null
      accessed: "2026-12-28"
      quote: "A QUICConfig configures a [QUICConn].\ntype QUICConfig struct {\n\tTLSConfig *Config"
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
      title: "Go 1.27.5 TLS exchange configuration"
      published: null
      accessed: "2026-12-28"
      quote: "CurvePreferences contains a set of supported key exchange mechanisms."
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
      title: "Go TLS default groups"
      published: null
      accessed: "2026-12-28"
      quote: "From Go 1.24, the default includes the [X25519MLKEM768] hybrid"
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-DSA"
  note: "QUIC uses TLS 1.3. The server needs a compatible signing credential and the peer must accept it. Go 1.27.5 supports an ML-DSA key for TLS 1.3 handshake signatures."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9001.txt"
      title: "IETF RFC 9001"
      published: null
      accessed: "2026-12-03"
      quote: "QUIC [QUIC-TRANSPORT] is secured using TLS [TLS13]"
    - url: "https://www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv"
      title: "www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv"
      published: null
      accessed: "2026-12-03"
      quote: "0x0904,mldsa44,N"
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/quic.go"
      title: "Go 1.27.5 QUIC TLS configuration"
      published: null
      accessed: "2026-12-28"
      quote: "A QUICConfig configures a [QUICConn].\ntype QUICConfig struct {\n\tTLSConfig *Config"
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
summary: "Check the QUIC TLS handshake separately from an HTTPS connection over TCP."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: quic
scope_sources:
  - url: https://www.rfc-editor.org/rfc/rfc9001.txt
    title: IETF RFC 9001
    published: null
    accessed: '2026-12-03'
    quote: QUIC [QUIC-TRANSPORT] is secured using TLS [TLS13]
    id: key-exchange-1
  - url: https://www.rfc-editor.org/rfc/rfc10024.txt
    title: IETF RFC 10024
    published: null
    accessed: '2026-12-03'
    quote: This document defines three hybrid key agreement mechanisms for TLS 1.3
    id: key-exchange-2
  - url: https://www.rfc-editor.org/rfc/rfc9001.txt
    title: IETF RFC 9001
    published: null
    accessed: '2026-12-03'
    quote: QUIC [QUIC-TRANSPORT] is secured using TLS [TLS13]
    id: signatures-1
  - url: https://www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv
    title: www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv
    published: null
    accessed: '2026-12-03'
    quote: 0x0904,mldsa44,N
    id: signatures-2
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/quic.go"
    title: "Go 1.27.5 QUIC TLS configuration"
    published: null
    accessed: "2026-12-28"
    quote: "A QUICConfig configures a [QUICConn].\ntype QUICConfig struct {\n\tTLSConfig *Config"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/quic.go"
    title: "Go 1.27.5 QUIC TLS configuration"
    published: null
    accessed: "2026-12-28"
    quote: "A QUICConfig configures a [QUICConn].\ntype QUICConfig struct {\n\tTLSConfig *Config"
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
    title: "Go 1.27.5 TLS exchange configuration"
    published: null
    accessed: "2026-12-28"
    quote: "CurvePreferences contains a set of supported key exchange mechanisms."
  - id: "key-exchange-setup-3"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
    title: "Go TLS default groups"
    published: null
    accessed: "2026-12-28"
    quote: "From Go 1.24, the default includes the [X25519MLKEM768] hybrid"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
    title: "Go 1.27.5 TLS signing credential"
    published: null
    accessed: "2026-12-28"
    quote: "This must implement [crypto.Signer] with an RSA, ECDSA, Ed25519\n\t// (TLS 1.2+), or ML-DSA (TLS 1.3) PublicKey."
  - id: "signatures-setup-3"
    url: "https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go"
    title: "Go 1.27.5 TLS server credentials"
    published: null
    accessed: "2026-12-28"
    quote: "Server configurations must set one of Certificates, GetCertificate or\n\t// GetConfigForClient."
scopes:
  - id: quic
    label: QUIC handshake with TLS 1.3
    operation: quic
    plane: data
    applies_when: An HTTP/3 or QUIC implementation with the TLS hybrid group configured on both peers.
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
        note: "QUIC uses TLS 1.3. Both peers must enable a compatible group. For example, Go 1.27.5 uses TLSConfig.CurvePreferences and includes X25519MLKEM768 by default."
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
          - key-exchange-setup-2
          - key-exchange-setup-3
      - role: client
        capability: signatures
        status: pq-opt-in
        note: "QUIC uses TLS 1.3. The server needs a compatible signing credential and the peer must accept it. Go 1.27.5 supports an ML-DSA key for TLS 1.3 handshake signatures."
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
          - signatures-setup-3
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: "QUIC uses TLS 1.3. Both peers must enable a compatible group. For example, Go 1.27.5 uses TLSConfig.CurvePreferences and includes X25519MLKEM768 by default."
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
          - key-exchange-setup-2
          - key-exchange-setup-3
      - role: server
        capability: signatures
        status: pq-opt-in
        note: "QUIC uses TLS 1.3. The server needs a compatible signing credential and the peer must accept it. Go 1.27.5 supports an ML-DSA key for TLS 1.3 handshake signatures."
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
          - signatures-setup-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the QUIC TLS handshake separately from an HTTPS connection over TCP.

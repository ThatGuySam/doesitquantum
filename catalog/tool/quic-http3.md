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
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: tls-1-3 with RFC 10024 groups"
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
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: tls-1-3 with a compatible signing credential"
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
summary: "Check the QUIC TLS handshake separately from an HTTPS connection over TCP."
last_verified: "2026-12-03"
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
        note: 'inherits from: tls-1-3 with RFC 10024 groups'
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: pq-opt-in
        note: 'inherits from: tls-1-3 with a compatible signing credential'
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: 'inherits from: tls-1-3 with RFC 10024 groups'
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: signatures
        status: pq-opt-in
        note: 'inherits from: tls-1-3 with a compatible signing credential'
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
---

Check the QUIC TLS handshake separately from an HTTPS connection over TCP.

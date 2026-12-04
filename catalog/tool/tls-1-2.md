---
schema_version: 2
id: "tls-1-2"
name: "TLS 1.2"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "IETF TLS 1.2 is frozen."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9851.txt"
      title: "IETF RFC 9851"
      published: null
      accessed: "2026-12-03"
      quote: "PQC for TLS 1.2 will not be specified"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The freeze also covers signature algorithms."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9851.txt"
      title: "IETF RFC 9851"
      published: null
      accessed: "2026-12-03"
      quote: "PQC for TLS 1.2 will not be specified"
summary: "Use TLS 1.3 for standardized hybrid exchange."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://www.rfc-editor.org/rfc/rfc9851.txt
    title: IETF RFC 9851
    published: null
    accessed: '2026-12-03'
    quote: PQC for TLS 1.2 will not be specified
    id: key-exchange-1
  - url: https://www.rfc-editor.org/rfc/rfc9851.txt
    title: IETF RFC 9851
    published: null
    accessed: '2026-12-03'
    quote: PQC for TLS 1.2 will not be specified
    id: signatures-1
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
---

Use TLS 1.3 for standardized hybrid exchange.

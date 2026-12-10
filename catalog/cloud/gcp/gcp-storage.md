---
schema_version: 3
description: Cloud Storage stores objects that applications can access through an API.
description_source: https://docs.cloud.google.com/swift/post-quantum-cryptography
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gcp-storage"
name: "Cloud Storage public API TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/swift/post-quantum-cryptography"
      title: "Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Because Google Cloud endpoints support this group, the handshake selects it"
    - url: "https://storage.googleapis.com/"
      title: "observed handshake"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Negotiated TLS1.3 group: X25519MLKEM768"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The sampled peer authenticated classically. Other signing algorithms were not established."
  sources:
    - url: "https://storage.googleapis.com/"
      title: "observed handshake"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Signature type: ecdsa_secp256r1_sha256"
summary: "Offer the hybrid group to storage.googleapis.com and verify the session for your client."
last_verified: "2026-12-09"
confidence: "observed"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "storage.googleapis.com"
    port: 443
docs_url: "https://docs.cloud.google.com/swift/post-quantum-cryptography"
docs_title: "Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation"
how_to_check: "Offer the hybrid group to storage.googleapis.com and verify the session for your client."
statements:
  - url: "https://docs.cloud.google.com/swift/post-quantum-cryptography"
    title: "Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Because Google Cloud endpoints support this group, the handshake selects it, helping secure data in transit against retrospective decryption attacks."
headline_scope: tls
scope_sources:
  - url: https://docs.cloud.google.com/swift/post-quantum-cryptography
    title: Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation
    published: null
    accessed: '2026-12-03'
    quote: Because Google Cloud endpoints support this group, the handshake selects it
    id: key-exchange-1
  - url: https://storage.googleapis.com/
    title: observed handshake
    published: '2026-12-03'
    accessed: '2026-12-03'
    quote: 'Negotiated TLS1.3 group: X25519MLKEM768'
    id: key-exchange-2
  - url: https://storage.googleapis.com/
    title: observed handshake
    published: '2026-12-03'
    accessed: '2026-12-03'
    quote: 'Signature type: ecdsa_secp256r1_sha256'
    id: signatures-1
scopes:
  - id: tls
    label: storage.googleapis.com HTTPS
    operation: tls
    plane: data
    applies_when: The storage.googleapis.com HTTPS endpoint. Other storage frontends are separate.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: needs-info
        note: The catalog records one negotiated hybrid handshake. The published Google Cloud wording does not identify a Storage-wide default.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: observed-storage-tls
    label: Observed storage.googleapis.com handshake
    operation: tls
    plane: data
    applies_when: The recorded TLS 1.3 handshake at storage.googleapis.com on December 3, 2026.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: The recorded TLS 1.3 connection negotiated X25519MLKEM768 with the probing client.
        source_refs:
          - key-exchange-2
        basis: observed
        since_version: null
        algorithm: X25519MLKEM768
        effective: '2026-12-03'
        endpoint: storage.googleapis.com:443
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Offer the hybrid group to storage.googleapis.com and verify the session for your client.

## Official statements

- [Post-quantum cryptography &#40;PQC&#41; support &#124; Swift &#124; Google Cloud Documentation](<https://docs.cloud.google.com/swift/post-quantum-cryptography>) · read 2026-12-03

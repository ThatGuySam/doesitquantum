---
schema_version: 3
description: Termius is an SSH client for managing remote systems.
description_source: https://termius.com/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "termius"
name: "Termius"
kind: "app"
ecosystem: "tool"
vendor: "Termius"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "ML-KEM-768 + X25519"
  note: "Use a current Termius client and a server offering the hybrid group. The earliest documented implementation in 9.25.0 required a specific server configuration."
  sources:
    - url: "https://termius.com/blog/post-quantum-cryptography"
      title: "Termius SSH cryptography guide"
      published: null
      accessed: "2026-12-03"
      quote: "Termius automatically uses the strongest available security when you connect"
    - url: "https://docs.termius.com/changelog"
      title: "Termius release history"
      published: null
      accessed: "2026-12-03"
      quote: "mlkem768x25519-sha256"
signatures:
  status: "pq-opt-in"
  since_version: "9.37.0"
  algorithm: "ML-DSA"
  note: "The Termius client needs an ML-DSA authentication key and a server that supports ML-DSA. This requirement concerns user authentication."
  requires:
    - signing-key
  sources:
    - url: "https://docs.termius.com/changelog"
      title: "Termius release history"
      published: null
      accessed: "2026-12-03"
      quote: "Added support for ML-DSA key generation and authentication (requires server-side ML-DSA support)."
summary: "Termius negotiates hybrid key exchange with a compatible server. Client authentication with an ML-DSA key also needs server support."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://termius.com/blog/post-quantum-cryptography
    title: Termius SSH cryptography guide
    published: null
    accessed: '2026-12-03'
    quote: Termius automatically uses the strongest available security when you connect
    id: key-exchange-1
  - url: https://docs.termius.com/changelog
    title: Termius release history
    published: null
    accessed: '2026-12-03'
    quote: mlkem768x25519-sha256
    id: key-exchange-2
  - url: https://docs.termius.com/changelog
    title: Termius release history
    published: null
    accessed: '2026-12-03'
    quote: Added support for ML-DSA key generation and authentication (requires server-side ML-DSA support).
    id: signatures-1
scopes:
  - id: ssh
    label: Termius outbound SSH
    operation: ssh
    plane: data
    applies_when: A Termius client using its automatic preference with a server that offers a compatible hybrid exchange.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Use a current Termius client and a server offering the hybrid group. The earliest documented implementation in 9.25.0 required a specific server configuration.
        basis: primary
        since_version: null
        algorithm: ML-KEM-768 + X25519
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: pq-opt-in
        note: "The Termius client needs an ML-DSA authentication key and a server that supports ML-DSA. This requirement concerns user authentication."
        basis: primary
        since_version: 9.37.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/x25519
    constraint: Standalone Curve25519 compatibility path.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Standalone Curve25519 compatibility path.
    source: https://termius.com/blog/post-quantum-cryptography
---

Termius negotiates hybrid key exchange with a compatible server. Client authentication with an ML-DSA key also needs server support.

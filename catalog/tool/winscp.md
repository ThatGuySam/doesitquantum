---
schema_version: 3
description: WinSCP is a file transfer client for Windows.
description_source: https://winscp.net/eng/docs/introduction
latest_known_version: 6.7.1
latest_known_version_source: https://winscp.net/eng/download.php
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "winscp"
name: "WinSCP (SFTP and SCP)"
kind: "app"
ecosystem: "tool"
vendor: "WinSCP"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "6.1"
  algorithm: "NTRU Prime + Curve25519; later versions also offer ML-KEM hybrids"
  note: "Applies to SFTP and SCP over SSH. The server, saved preferences, and GSSAPI negotiation can change the result. Review Advanced Site Settings → SSH → Key exchange."
  sources:
    - url: "https://raw.githubusercontent.com/winscp/winscp/6.1/source/core/SessionData.cpp"
      title: "WinSCP 6.1 default key exchange list"
      published: null
      accessed: "2026-12-03"
      quote: "{ kexNTRUHybrid, kexECDH, kexDHGEx"
    - url: "https://winscp.net/eng/docs/ui_login_kex"
      title: "WinSCP key exchange settings"
      published: null
      accessed: "2026-12-03"
      quote: "NTRU Prime / Curve25519 hybrid"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed448, Ed25519, ECDSA, RSA or DSA"
  note: "WinSCP’s documented SSH host-key preferences use classical signatures."
  sources:
    - url: "https://raw.githubusercontent.com/winscp/winscp/master/source/core/SessionData.cpp"
      title: "WinSCP default host-key list"
      published: null
      accessed: "2026-12-03"
      quote: "{ hkED448, hkED25519, hkECDSA, hkRSA, hkDSA, hkWarn }"
summary: "In a new SSH session, WinSCP prefers a hybrid key exchange when the file server offers one."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/winscp/winscp/6.1/source/core/SessionData.cpp
    title: WinSCP 6.1 default key exchange list
    published: null
    accessed: '2026-12-03'
    quote: '{ kexNTRUHybrid, kexECDH, kexDHGEx'
    id: key-exchange-1
  - url: https://winscp.net/eng/docs/ui_login_kex
    title: WinSCP key exchange settings
    published: null
    accessed: '2026-12-03'
    quote: NTRU Prime / Curve25519 hybrid
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/winscp/winscp/master/source/core/SessionData.cpp
    title: WinSCP default host-key list
    published: null
    accessed: '2026-12-03'
    quote: '{ hkED448, hkED25519, hkECDSA, hkRSA, hkDSA, hkWarn }'
    id: signatures-1
scopes:
  - id: ssh
    label: WinSCP outbound SSH
    operation: ssh
    plane: data
    applies_when: A new WinSCP SSH session with its default group order and a compatible file server.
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
        note: Applies to SFTP and SCP over SSH. The server, saved preferences, and GSSAPI negotiation can change the result. Review Advanced Site Settings → SSH → Key exchange.
        basis: primary
        since_version: '6.1'
        algorithm: NTRU Prime + Curve25519; later versions also offer ML-KEM hybrids
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: not-pq
        note: WinSCP’s documented SSH host-key preferences use classical signatures.
        basis: primary
        since_version: null
        algorithm: Ed448, Ed25519, ECDSA, RSA or DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/ffdhe
    constraint: Historical or alternate classical finite-field Diffie–Hellman for SSH.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Historical or alternate classical finite-field Diffie–Hellman for SSH.
    source: https://raw.githubusercontent.com/winscp/winscp/6.1/source/core/SessionData.cpp
---

In a new SSH session, WinSCP prefers a hybrid key exchange when the file server offers one.

---
schema_version: 3
description: Network framework lets apps on Apple platforms send and receive data over a network.
description_source: https://developer.apple.com/documentation/network
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "network-framework"
name: "Network.framework / URLSession"
kind: "software"
ecosystem: "tool"
vendor: "Apple"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "26"
  algorithm: "X25519MLKEM768"
  note: "System TLS clients advertise hybrid exchange from the 26 releases."
  sources:
    - url: "https://support.apple.com/en-us/122756"
      title: "Prepare your network for quantum-secure encryption in TLS - Apple Support"
      published: null
      accessed: "2026-12-03"
      quote: "TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Apple’s platform TLS deployment note documents the hybrid key share. CryptoKit’s ML-DSA API is documented independently. The shipping Network.framework signature schemes for TLS certificate authentication and the necessary peer credentials remain unverified.
  sources:
    - url: https://support.apple.com/en-us/122756
      title: Apple — Prepare your network for quantum-secure encryption in TLS
      published: null
      accessed: 2026-12-11
      quote: Servers can select X25519MLKEM768 if they support it
    - url: https://developer.apple.com/videos/play/wwdc2025/314/
      title: Apple WWDC25 — Get ahead with quantum-secure cryptography
      published: null
      accessed: 2026-12-11
      quote: CryptoKit now also supports ML-DSA as a signature API.
summary: Apple’s Network framework offers hybrid ML-KEM by default for system TLS clients on the 26 releases. Post-quantum TLS authentication remains unverified.
last_verified: 2026-12-11
confidence: "primary"
statement_hosts:
  - "support.apple.com"
statements:
  - url: "https://support.apple.com/en-us/122756"
    title: "Prepare your network for quantum-secure encryption in TLS - Apple Support"
    publisher: "Apple"
    published: "2026-06-18"
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "In iOS 26, iPadOS 26, macOS Tahoe 26, and visionOS 26, TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3."
headline_scope: tls
scope_sources:
  - url: https://support.apple.com/en-us/122756
    title: Prepare your network for quantum-secure encryption in TLS - Apple Support
    published: null
    accessed: '2026-12-03'
    quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3
    id: key-exchange-1
scopes:
  - id: tls
    label: Apple networking outbound TLS
    operation: tls
    plane: data
    applies_when: Connections initiated from the Apple 26-release system networking APIs with a compatible TLS 1.3 peer.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: System TLS clients advertise hybrid exchange from the 26 releases.
        basis: primary
        since_version: '26'
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Apple’s Network framework offers hybrid ML-KEM by default for system TLS clients on the 26 releases. Post-quantum TLS authentication remains unverified.

## Official statements

- [Prepare your network for quantum-secure encryption in TLS - Apple Support](<https://support.apple.com/en-us/122756>) · 2026-06-18

## Official statements

- [Prepare your network for quantum-secure encryption in TLS - Apple Support](<https://support.apple.com/en-us/122756>) · 2026-06-18

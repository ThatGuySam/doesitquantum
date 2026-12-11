---
schema_version: 3
description: Dausos is a VPN protocol used by the Surfshark client.
description_source: https://surfshark.com/blog/dausos-is-automatic-now
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "surfshark-dausos"
name: "Surfshark VPN (Dausos)"
kind: "app"
ecosystem: "vpn"
vendor: "Surfshark"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519 + ML-KEM"
  note: "These properties apply when Dausos is the active protocol. The macOS app’s Automatic mode can choose Dausos or another protocol depending on the network."
  sources:
    - url: "https://surfshark.com/media/Dausos_protocol_technical_overview.pdf"
      title: "Dausos protocol technical overview"
      published: null
      accessed: "2026-12-03"
      quote: "Hybrid TLS 1.3 (ML-KEM + ECDH) with ML-DSA authentication"
    - url: "https://surfshark.com/blog/dausos-is-automatic-now"
      title: "Dausos is now an automatic protocol on macOS"
      published: "2026-11-16"
      accessed: "2026-12-03"
      quote: "our app will automatically select Dausos when it’s the best option for your connection."
signatures:
  status: "pq-default"
  since_version: null
  algorithm: "ML-DSA"
  note: "The app uses built-in ML-DSA roots to verify the server when establishing the control channel."
  sources:
    - url: "https://surfshark.com/media/Dausos_protocol_technical_overview.pdf"
      title: "Dausos protocol technical overview"
      published: null
      accessed: "2026-12-03"
      quote: "Built-in ML-DSA root certificates are used to verify the server’s identity."
summary: "Dausos uses hybrid key exchange and post-quantum server authentication for its VPN tunnel."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "surfshark.com"
statements:
  - url: "https://surfshark.com/blog/dausos-is-automatic-now"
    title: "Dausos is now available as an automatic connection protocol"
    publisher: "Surfshark"
    published: "2026-11-16"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Future-proof protection — Dausos is fully post-quantum resilient, meaning your data is protected against emerging threats as technology evolves."
headline_scope: vpn
scope_sources:
  - url: https://surfshark.com/media/Dausos_protocol_technical_overview.pdf
    title: Dausos protocol technical overview
    published: null
    accessed: '2026-12-03'
    quote: Hybrid TLS 1.3 (ML-KEM + ECDH) with ML-DSA authentication
    id: key-exchange-1
  - url: https://surfshark.com/blog/dausos-is-automatic-now
    title: Dausos is now an automatic protocol on macOS
    published: '2026-11-16'
    accessed: '2026-12-03'
    quote: our app will automatically select Dausos when it’s the best option for your connection.
    id: key-exchange-2
  - url: https://surfshark.com/media/Dausos_protocol_technical_overview.pdf
    title: Dausos protocol technical overview
    published: null
    accessed: '2026-12-03'
    quote: Built-in ML-DSA root certificates are used to verify the server’s identity.
    id: signatures-1
scopes:
  - id: vpn
    label: Surfshark Dausos tunnel
    operation: vpn
    plane: data
    applies_when: A connection where Surfshark selects Dausos on a supported app and server. Other protocol selections are separate.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: These properties apply when Dausos is the active protocol. The macOS app’s Automatic mode can choose Dausos or another protocol depending on the network.
        basis: primary
        since_version: null
        algorithm: X25519 + ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: pq-default
        note: The app uses built-in ML-DSA roots to verify the server when establishing the control channel.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
      - role: server
        capability: key_exchange
        status: pq-default
        note: These properties apply when Dausos is the active protocol. The macOS app’s Automatic mode can choose Dausos or another protocol depending on the network.
        basis: primary
        since_version: null
        algorithm: X25519 + ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: signatures
        status: pq-default
        note: The app uses built-in ML-DSA roots to verify the server when establishing the control channel.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/x25519
    constraint: Classical component of the Dausos hybrid TLS control channel.
    usage: possible
    basis: declared
    relationship: component
    scope: Classical component of the Dausos hybrid TLS control channel.
    source: https://surfshark.com/media/Dausos_protocol_technical_overview.pdf
---

Dausos uses hybrid key exchange and post-quantum server authentication for its VPN tunnel.

## Official statements

- [Dausos is now available as an automatic connection protocol](<https://surfshark.com/blog/dausos-is-automatic-now>) · 2026-11-16

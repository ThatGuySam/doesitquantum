---
schema_version: 3
description: Secria VPN routes device traffic through a VPN connection.
description_source: https://secria.me/faq/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "secria-vpn"
name: "Secria VPN"
kind: "app"
ecosystem: "vpn"
vendor: "Secria"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "ML-KEM-1024 + WireGuard"
  note: "The rating covers the VPN client’s tunnel to the provider. Secria documents clients for iOS, Android, Windows, macOS and Linux."
  sources:
    - url: "https://secria.me/faq/"
      title: "Secria FAQ"
      published: null
      accessed: "2026-12-03"
      quote: "For the VPN, WireGuard gets an ML-KEM-1024 key on every connection."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The provider documents signatures for inter-server connections and release files. A post-quantum signature for the client-to-relay handshake is unconfirmed."
  sources: []
summary: "Secria reports that each connection from its VPN app adds a fresh post-quantum secret to the WireGuard tunnel."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "secria.me"
statements:
  - url: "https://secria.me/faq/"
    title: "Secria FAQ: Mail, VPN, Workspace and privacy answers"
    publisher: "Secria"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "For the VPN, WireGuard gets an ML-KEM-1024 key on every connection."
  - url: "https://secria.me/whitepaper/vpn/"
    title: "Secria VPN white paper"
    published: null
    accessed: "2026-12-03"
    quote: "Every request between the API and a VPN server also carries an ML-DSA-65 (FIPS 204) signature under a pinned key."
    publisher: "Secria"
    kind: "documentation"
headline_scope: vpn
scope_sources:
  - url: https://secria.me/faq/
    title: Secria FAQ
    published: null
    accessed: '2026-12-03'
    quote: For the VPN, WireGuard gets an ML-KEM-1024 key on every connection.
    id: key-exchange-1
  - id: session-psk
    url: https://secria.me/whitepaper/vpn/
    title: Secria VPN whitepaper
    quote: a fresh per-connection preshared key sealed to an ML-KEM-1024
    published: null
    accessed: '2026-12-03'
scopes:
  - id: vpn
    label: Secria app-to-relay WireGuard tunnel
    operation: vpn
    plane: data
    applies_when: The Secria app and relay using the vendor’s documented fresh per-connection preshared key exchange.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - session-psk
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Secria documents a fresh ML-KEM-protected preshared key on the app-to-relay path.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - session-psk
      - role: server
        capability: key_exchange
        status: pq-default
        note: Secria documents a fresh ML-KEM-protected preshared key on the app-to-relay path.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - session-psk
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: wireguard
        target: vpn/wireguard
        version_constraint: Secria’s documented WireGuard tunnel
        applies_when: The Secria app and relay using the vendor’s documented fresh per-connection preshared key exchange.
        feature: WireGuard tunnel consuming the hybrid-established preshared key
        source_refs:
          - session-psk
        selection: selected
        evaluation:
          status: unresolved
          note: WireGuard receives the fresh preshared key. The separate Secria exchange protects its delivery.
dependencies:
  - target: vpn/wireguard
    constraint: Tunnel supplied with a preshared key established by a separate hybrid exchange.
    usage: possible
    basis: declared
    relationship: component
    scope: Tunnel supplied with a preshared key established by a separate hybrid exchange.
    source: https://secria.me/whitepaper/vpn/
---

Secria reports that each connection from its VPN app adds a fresh post-quantum secret to the WireGuard tunnel.

## Official statements

- [Secria FAQ: Mail, VPN, Workspace and privacy answers](<https://secria.me/faq/>) · read 2026-12-03
- [Secria VPN white paper](<https://secria.me/whitepaper/vpn/>) · read 2026-12-03

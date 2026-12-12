---
schema_version: 3
description: Secria VPN routes device traffic through a VPN connection.
description_source: https://secria.me/faq/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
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
  status: not-applicable
  since_version: null
  algorithm: null
  note: The current Secria technical whitepaper specifies a WireGuard data tunnel, which uses Noise static Diffie–Hellman authentication without digital signatures. Secria separately documents ML-DSA-65 on API-to-node requests and Ed25519 for session tokens. The public client-to-API TLS certificate signature remains unverified. A vendor glossary describes server authentication in general, while the current whitepaper identifies ML-DSA on the internal API-to-node leg.
  sources:
    - url: https://secria.me/whitepaper/vpn/
      title: Secria VPN technical whitepaper
      published: null
      accessed: 2026-12-11
      quote: The WireGuard tunnel is augmented with a fresh per-connection preshared key
    - url: https://www.wireguard.com/protocol/
      title: WireGuard protocol
      published: null
      accessed: 2026-12-11
      quote: WireGuard uses the Noise_IK handshake from Noise
    - url: https://secria.me/whitepaper/vpn/
      title: Secria VPN technical whitepaper
      published: null
      accessed: 2026-12-11
      quote: Every request between the API and a VPN server also carries an ML-DSA-65 (FIPS 204) signature under a pinned key.
summary: "Secria reports that each connection from its VPN app adds a fresh post-quantum secret to the WireGuard tunnel."
last_verified: 2026-12-11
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
    accessed: 2026-12-03
    quote: For the VPN, WireGuard gets an ML-KEM-1024 key on every connection.
    id: key-exchange-1
  - id: session-psk
    url: https://secria.me/whitepaper/vpn/
    title: Secria VPN whitepaper
    quote: a fresh per-connection preshared key sealed to an ML-KEM-1024
    published: null
    accessed: 2026-12-03
  - id: search-signatures-1
    url: https://secria.me/whitepaper/vpn/
    title: Secria VPN technical whitepaper
    published: null
    accessed: 2026-12-11
    quote: The WireGuard tunnel is augmented with a fresh per-connection preshared key
  - id: search-signatures-2
    url: https://www.wireguard.com/protocol/
    title: WireGuard protocol
    published: null
    accessed: 2026-12-11
    quote: WireGuard uses the Noise_IK handshake from Noise
  - id: search-signatures-3
    url: https://secria.me/whitepaper/vpn/
    title: Secria VPN technical whitepaper
    published: null
    accessed: 2026-12-11
    quote: Every request between the API and a VPN server also carries an ML-DSA-65 (FIPS 204) signature under a pinned key.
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
      - search-signatures-1
      - search-signatures-2
      - search-signatures-3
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
      - role: client
        capability: signatures
        status: not-applicable
        note: The current Secria technical whitepaper specifies a WireGuard data tunnel, which uses Noise static Diffie–Hellman authentication without digital signatures. Secria separately documents ML-DSA-65 on API-to-node requests and Ed25519 for session tokens. The public client-to-API TLS certificate signature remains unverified. A vendor glossary describes server authentication in general, while the current whitepaper identifies ML-DSA on the internal API-to-node leg.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
      - role: server
        capability: signatures
        status: not-applicable
        note: The current Secria technical whitepaper specifies a WireGuard data tunnel, which uses Noise static Diffie–Hellman authentication without digital signatures. Secria separately documents ML-DSA-65 on API-to-node requests and Ed25519 for session tokens. The public client-to-API TLS certificate signature remains unverified. A vendor glossary describes server authentication in general, while the current whitepaper identifies ML-DSA on the internal API-to-node leg.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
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
  - id: internal-api-requests
    label: Secria VPN API-to-node requests
    operation: request-signing
    plane: control
    roles:
      - peer
    applies_when: The API and VPN nodes sign every internal API request under a pinned ML-DSA key. Separate mTLS certificates use Ed25519.
    role_coverage: complete
    role_source_refs:
      - search-signatures-3
    claims:
      - role: peer
        capability: signatures
        status: pq-default
        note: The API and VPN nodes sign every internal API request under a pinned ML-DSA key. Separate mTLS certificates use Ed25519.
        basis: primary
        since_version: null
        algorithm: ML-DSA-65
        source_refs:
          - search-signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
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

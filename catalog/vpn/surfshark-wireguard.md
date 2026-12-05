---
schema_version: 3
description: Surfshark uses WireGuard as an option for VPN connections.
description_source: https://surfshark.com/blog/post-quantum-secure-wireguard
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "surfshark-wireguard"
name: "Surfshark VPN (WireGuard on iOS and macOS)"
kind: "app"
ecosystem: "vpn"
vendor: "Surfshark"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "ML-KEM"
  note: "Select WireGuard under VPN settings to use this connection type. The official app enables the protection automatically for that protocol."
  sources:
    - url: "https://surfshark.com/blog/surfshark-launches-post-quantum-protection-on-wireguard"
      title: "Surfshark launches post-quantum protection on WireGuard"
      published: "2026-01-19"
      accessed: "2026-12-03"
      quote: "post-quantum protection is now automatically on when you use WireGuard!"
signatures:
  status: "pq-default"
  since_version: "2026-10-07"
  algorithm: "ML-DSA"
  note: "The updated iOS and macOS clients verify the Surfshark server. The rating covers that authentication step inside Surfshark’s WireGuard implementation."
  sources:
    - url: "https://surfshark.com/blog/post-quantum-secure-wireguard"
      title: "Surfshark’s WireGuard is now fully post-quantum secure"
      published: "2026-10-07"
      accessed: "2026-12-03"
      quote: "ML-DSA — secures authentication."
summary: "Surfshark reports that its WireGuard connections on iOS and macOS use post-quantum key exchange and verify the VPN server with a post-quantum signature."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "surfshark.com"
statements:
  - url: "https://surfshark.com/blog/post-quantum-secure-wireguard"
    title: "Surfshark adds full post-quantum security to WireGuard"
    publisher: "Surfshark"
    published: "2026-10-07"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "We have now added post-quantum-secure authentication, too."
  - url: "https://surfshark.com/blog/surfshark-launches-post-quantum-protection-on-wireguard"
    title: "Surfshark launches post-quantum protection"
    publisher: "Surfshark"
    published: "2026-01-19"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "That’s it — post-quantum protection is now automatically on when you use WireGuard!"
headline_scope: vpn
scope_sources:
  - url: https://surfshark.com/blog/surfshark-launches-post-quantum-protection-on-wireguard
    title: Surfshark launches post-quantum protection on WireGuard
    published: '2026-01-19'
    accessed: '2026-12-03'
    quote: post-quantum protection is now automatically on when you use WireGuard!
    id: key-exchange-1
  - url: https://surfshark.com/blog/post-quantum-secure-wireguard
    title: Surfshark’s WireGuard is now fully post-quantum secure
    published: '2026-10-07'
    accessed: '2026-12-03'
    quote: ML-DSA — secures authentication.
    id: signatures-1
scopes:
  - id: vpn
    label: Surfshark WireGuard app-to-server tunnel
    operation: vpn
    plane: data
    applies_when: The Surfshark implementation of WireGuard on a supported iOS or macOS app and service endpoint.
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
        status: pq-default
        note: Select WireGuard under VPN settings to use this connection type. The official app enables the protection automatically for that protocol.
        basis: primary
        since_version: null
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: pq-default
        note: The updated iOS and macOS clients verify the Surfshark server. The rating covers that authentication step inside Surfshark’s WireGuard implementation.
        basis: primary
        since_version: '2026-10-07'
        algorithm: ML-DSA
        source_refs:
          - signatures-1
      - role: server
        capability: key_exchange
        status: pq-default
        note: Select WireGuard under VPN settings to use this connection type. The official app enables the protection automatically for that protocol.
        basis: primary
        since_version: null
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: pq-default
        note: The updated iOS and macOS clients verify the Surfshark server. The rating covers that authentication step inside Surfshark’s WireGuard implementation.
        basis: primary
        since_version: '2026-10-07'
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Surfshark reports that its WireGuard connections on iOS and macOS use post-quantum key exchange and verify the VPN server with a post-quantum signature.

## Official statements

- [Surfshark adds full post-quantum security to WireGuard](<https://surfshark.com/blog/post-quantum-secure-wireguard>) · 2026-10-07
- [Surfshark launches post-quantum protection](<https://surfshark.com/blog/surfshark-launches-post-quantum-protection-on-wireguard>) · 2026-01-19

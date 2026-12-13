---
schema_version: 3
description: IVPN provides VPN software and servers for routing internet traffic.
description_source: https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/
latest_known_version: 3.16.1 (desktop)
latest_known_version_source: https://api.github.com/repos/ivpn/desktop-app/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "ivpn"
name: "IVPN (WireGuard)"
kind: "app"
ecosystem: "vpn"
vendor: "IVPN"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Kyber-1024 (mobile), Kyber-1024 + Classic McEliece (desktop)"
  note: "Look under WireGuard key information on desktop or WireGuard details on mobile. The claim covers the tunnel from the IVPN app to its server."
  sources:
    - url: "https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/"
      title: "Quantum Resistance FAQ"
      published: null
      accessed: "2026-12-03"
      quote: "all IVPN apps provide quantum-resistant WireGuard connections enabled by default."
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: IVPN documents WireGuard with an additional KEM-derived preshared key. The WireGuard data tunnel authenticates the Noise handshake with static Diffie–Hellman keys and authenticated encryption, where there is no digital-signature step. The provisioning API and other VPN protocols are separate.
  sources:
    - url: https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/
      title: IVPN quantum resistance FAQ
      published: null
      accessed: 2026-12-11
      quote: Yes, all IVPN apps provide quantum-resistant WireGuard connections enabled by default.
    - url: https://www.wireguard.com/protocol/
      title: WireGuard protocol
      published: null
      accessed: 2026-12-11
      quote: WireGuard uses the Noise_IK handshake from Noise
summary: "The official IVPN apps automatically exchange a post-quantum preshared key for WireGuard tunnels to IVPN servers."
last_verified: 2026-12-11
confidence: "primary"
statement_hosts:
  - "www.ivpn.net"
statements:
  - url: "https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/"
    title: "Quantum Resistance FAQ - IVPN Help"
    publisher: "IVPN"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Yes, all IVPN apps provide quantum-resistant WireGuard connections enabled by default."
headline_scope: vpn
scope_sources:
  - url: https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/
    title: Quantum Resistance FAQ
    published: null
    accessed: 2026-12-03
    quote: all IVPN apps provide quantum-resistant WireGuard connections enabled by default.
    id: key-exchange-1
  - url: https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/
    title: Quantum Resistance FAQ
    published: null
    accessed: 2026-12-13
    quote: All WireGuard servers.
    id: all-wireguard-servers
  - id: search-signatures-1
    url: https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/
    title: IVPN quantum resistance FAQ
    published: null
    accessed: 2026-12-11
    quote: Yes, all IVPN apps provide quantum-resistant WireGuard connections enabled by default.
  - id: search-signatures-2
    url: https://www.wireguard.com/protocol/
    title: WireGuard protocol
    published: null
    accessed: 2026-12-11
    quote: WireGuard uses the Noise_IK handshake from Noise
scopes:
  - id: vpn
    label: IVPN app-to-relay WireGuard tunnel
    operation: vpn
    plane: data
    applies_when: Official IVPN apps connecting to IVPN relays with automatic post-quantum preshared keys.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - search-signatures-1
      - search-signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Look under WireGuard key information on desktop or WireGuard details on mobile. The claim covers the tunnel from the IVPN app to its server.
        basis: primary
        since_version: null
        algorithm: Kyber-1024 (mobile), Kyber-1024 + Classic McEliece (desktop)
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: pq-default
        note: IVPN states that all of its WireGuard servers are quantum-resistant.
        basis: primary
        since_version: null
        algorithm: Kyber-1024 (mobile), Kyber-1024 + Classic McEliece (desktop)
        source_refs:
          - key-exchange-1
          - all-wireguard-servers
      - role: client
        capability: signatures
        status: not-applicable
        note: IVPN documents WireGuard with an additional KEM-derived preshared key. The WireGuard data tunnel authenticates the Noise handshake with static Diffie–Hellman keys and authenticated encryption, where there is no digital-signature step. The provisioning API and other VPN protocols are separate.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-signatures-1
          - search-signatures-2
      - role: server
        capability: signatures
        status: not-applicable
        note: IVPN documents WireGuard with an additional KEM-derived preshared key. The WireGuard data tunnel authenticates the Noise handshake with static Diffie–Hellman keys and authenticated encryption, where there is no digital-signature step. The provisioning API and other VPN protocols are separate.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-signatures-1
          - search-signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The official IVPN apps automatically exchange a post-quantum preshared key for WireGuard tunnels to IVPN servers.

## Official statements

- [Quantum Resistance FAQ - IVPN Help](<https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/>) · read 2026-12-03

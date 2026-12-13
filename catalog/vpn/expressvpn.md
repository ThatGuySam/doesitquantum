---
schema_version: 3
description: ExpressVPN provides software and servers for routing traffic through a VPN.
description_source: https://www.expressvpn.com/what-is-vpn
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "expressvpn"
name: "ExpressVPN (Lightway and WireGuard)"
kind: "app"
ecosystem: "vpn"
vendor: "ExpressVPN"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Hybrid ML-KEM"
  note: "Install the official app and select Lightway or WireGuard for predictable coverage. Automatic can choose another protocol. OpenVPN and manual configurations are outside this rating."
  sources:
    - url: "https://www.expressvpn.com/product-features/quantum-resistant-encryption"
      title: "What is quantum-resistant encryption?"
      published: null
      accessed: "2026-12-03"
      quote: "ExpressVPN’s Lightway and WireGuard protocols use post-quantum key exchange by default"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ExpressVPN explicitly distinguishes Lightway’s PQ key exchange from its authentication mechanisms. The public Lightway build documentation identifies selectable TLS backends. It does not establish the signature algorithm or certificate profile provisioned on retail Lightway VPN endpoints.
  sources:
    - url: https://www.expressvpn.com/product-features/quantum-resistant-encryption
      title: ExpressVPN — Quantum-resistant encryption
      published: null
      accessed: 2026-12-11
      quote: Quantum-resistant key exchange doesn't mean that every authentication method or digital signature in a connection also uses PQC.
    - url: https://raw.githubusercontent.com/expressvpn/lightway/main/docs/tls_backends.md
      title: ExpressVPN Lightway TLS backend documentation
      published: null
      accessed: 2026-12-11
      quote: so a plain `cargo build` uses wolfSSL.
summary: "ExpressVPN’s Lightway and WireGuard implementations use hybrid ML-KEM key exchange by default. The app’s default protocol setting, Automatic, usually picks Lightway but can pick another protocol. OpenVPN and manual configurations have no post-quantum key exchange."
last_verified: 2026-12-11
confidence: "primary"
statement_hosts:
  - "www.expressvpn.com"
statements:
  - url: "https://www.expressvpn.com/product-features/quantum-resistant-encryption"
    title: "What is quantum-resistant encryption? How ExpressVPN uses it"
    publisher: "ExpressVPN"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Lightway includes post-quantum protection by default in both its User Datagram Protocol (UDP) and Transmission Control Protocol (TCP) modes, so there’s no separate setting to turn on."
headline_scope: vpn
scope_sources:
  - url: https://www.expressvpn.com/product-features/quantum-resistant-encryption
    title: What is quantum-resistant encryption?
    published: null
    accessed: '2026-12-03'
    quote: ExpressVPN’s Lightway and WireGuard protocols use post-quantum key exchange by default
    id: key-exchange-1
scopes:
  - id: vpn
    label: ExpressVPN Lightway or WireGuard tunnel
    operation: vpn
    plane: data
    applies_when: The official app using the ExpressVPN implementation of Lightway or WireGuard against ExpressVPN infrastructure.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Install the official app and select Lightway or WireGuard for predictable coverage. Automatic can choose another protocol. OpenVPN and manual configurations are outside this rating.
        basis: primary
        since_version: null
        algorithm: Hybrid ML-KEM
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: needs-info
        note: The provider documents the apps’ default for connections to its relays. A separate fleet-wide relay rollout is not established.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

ExpressVPN’s Lightway and WireGuard implementations use hybrid ML-KEM key exchange by default. The app’s default protocol setting, Automatic, usually picks Lightway but can pick another protocol. OpenVPN and manual configurations have no post-quantum key exchange.

ExpressVPN documents both protocols on Windows, macOS, Linux, Android and iOS. Its platform guide also lists Lightway for supported routers and WireGuard on Apple TV.

## Official statements

- [What is quantum-resistant encryption? How ExpressVPN uses it](<https://www.expressvpn.com/product-features/quantum-resistant-encryption>) · read 2026-12-03

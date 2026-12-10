---
schema_version: 3
description: Tailscale connects devices in a private network built on WireGuard.
description_source: https://github.com/tailscale/tailscale
latest_known_version: v1.106.4
latest_known_version_source: https://api.github.com/repos/tailscale/tailscale/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "tailscale"
name: "Tailscale"
kind: "app"
ecosystem: "vpn"
vendor: "Tailscale"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "1.106.3"
  algorithm: "ML-KEM-768 (Noise IKhfs)"
  note: "Both peers must support the hybrid WireGuard handshake."
  sources:
    - url: "https://tailscale.com/changelog#2026-12-02"
      title: "Tailscale v1.106.3 release notes"
      published: "2026-12-02"
      accessed: "2026-12-03"
      quote: "WireGuard handshakes between peers on Tailscale v1.106 or later include ML-KEM-768 (Noise IKhfs)"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519"
  note: "Tailnet Lock authenticates WireGuard node keys with Ed25519 signatures. This rating covers Tailnet Lock signing."
  sources:
    - url: "https://tailscale.com/docs/concepts/tailscale-encryption"
      title: "Tailscale encryption"
      published: null
      accessed: "2026-12-03"
      quote: "The Tailnet Lock feature uses ED25519 signatures for authentication."
    - url: "https://tailscale.com/docs/concepts/tailnet-lock-whitepaper"
      title: "Tailnet Lock white paper"
      published: null
      accessed: "2026-12-03"
      quote: "TLKs are Ed25519 keys, which are used to sign new node keys (used for WireGuard sessions) and changes to Tailnet Lock configuration."
summary: "Tailscale reports that v1.106.3 uses ML-KEM-768 by default for WireGuard key exchange when both peers support it."
last_verified: 2026-12-10
confidence: "primary"
statement_hosts:
  - "tailscale.com"
statements:
  - url: https://tailscale.com/blog/pqc-key-exchange
    title: Post-quantum key exchange in Tailscale v1.106
    published: 2026-12-03
    quote: Two devices that run version 1.106 or later automatically use a hybrid handshake when establishing a tunnel between them.
    accessed: 2026-12-10
    kind: announcement
    publisher: Tailscale
  - url: https://tailscale.com/changelog#2026-12-02
    title: Tailscale
    publisher: Tailscale
    published: 2026-12-02
    accessed: 2026-12-03
    kind: release-notes
    quote: WireGuard handshakes between peers on Tailscale v1.106 or later include ML-KEM-768 (Noise IKhfs)
  - url: https://tailscale.com/docs/concepts/tailnet-lock-whitepaper
    title: Tailnet Lock white paper
    published: null
    accessed: 2026-12-03
    quote: TLKs are Ed25519 keys, which are used to sign new node keys (used for WireGuard sessions) and changes to Tailnet Lock configuration.
    publisher: Tailscale
    kind: documentation
headline_scope: peer-tunnel
scope_sources:
  - id: release-handshake
    url: https://tailscale.com/changelog#2026-12-02
    title: Tailscale v1.106.3 release notes
    quote: WireGuard handshakes between peers on Tailscale v1.106 or later include ML-KEM-768
    published: 2026-12-02
    accessed: 2026-12-03
  - id: tailnet-lock
    url: https://tailscale.com/docs/concepts/tailnet-lock-whitepaper
    title: Tailnet Lock key and node authentication
    published: null
    accessed: '2026-12-03'
    quote: TLKs are Ed25519 keys, which are used to sign new node keys (used for WireGuard sessions) and changes to Tailnet Lock configuration.
scopes:
  - id: peer-tunnel
    label: Peer tunnel
    operation: peer-session
    plane: data
    applies_when: Both peers run the stable Tailscale 1.106.3 release or later with hybrid handshake support.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - release-handshake
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - release-handshake
        note: Tailscale enables the ML-KEM-768 hybrid WireGuard handshake between compatible peers.
        since_version: 1.106.3
        algorithm: ML-KEM-768 (Noise IKhfs)
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: tailnet-lock
    label: Tailnet Lock node-key signatures
    operation: signing
    plane: control
    applies_when: Tailnet Lock signing new node keys or a change to Tailnet Lock configuration.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - tailnet-lock
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: Tailnet Lock uses Ed25519 signatures to authorize the documented node-key operations.
        source_refs:
          - tailnet-lock
        basis: primary
        since_version: null
        algorithm: Ed25519
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
distributions:
  - platform: macos
    store: mac-app-store
    id: "1475387142"
    url: https://apps.apple.com/us/app/tailscale/id1475387142?platform=mac
registry: mac-app-store/1475387142
---

Tailscale reports that v1.106.3 uses ML-KEM-768 by default for WireGuard key exchange when both peers support it.

## Official statements

- [Post-quantum key exchange in Tailscale v1.106](<https://tailscale.com/blog/pqc-key-exchange>) · 2026-12-03
- [Tailscale](<https://tailscale.com/changelog#2026-12-02>) · 2026-12-02
- [Tailnet Lock white paper](<https://tailscale.com/docs/concepts/tailnet-lock-whitepaper>) · read 2026-12-03

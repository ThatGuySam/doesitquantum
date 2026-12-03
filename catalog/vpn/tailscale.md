---
schema_version: 2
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Tailnet Lock and device identity signing are distinct from the WireGuard data tunnel."
  sources: []
summary: "Tailscale reports that v1.106.3 uses ML-KEM-768 by default for WireGuard key exchange when both peers support it."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "tailscale.com"
statements:
  - url: "https://tailscale.com/changelog#2026-12-02"
    title: "Tailscale"
    publisher: "Tailscale"
    published: "2026-12-02"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "WireGuard handshakes between peers on Tailscale v1.106 or later include ML-KEM-768 (Noise IKhfs)"
headline_scope: peer-tunnel
scope_sources:
  - id: release-handshake
    url: https://tailscale.com/changelog#2026-12-02
    title: Tailscale v1.106.3 release notes
    quote: WireGuard handshakes between peers on Tailscale v1.106 or later include ML-KEM-768
    published: 2026-12-02
    accessed: 2026-12-03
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
---

Tailscale reports that v1.106.3 uses ML-KEM-768 by default for WireGuard key exchange when both peers support it.

## Official statements

- [Tailscale](<https://tailscale.com/changelog#2026-12-02>) · 2026-12-02

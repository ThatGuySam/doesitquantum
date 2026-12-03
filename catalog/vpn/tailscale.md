---
schema_version: 1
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
      quote: "WireGuard handshakes between supported peers include ML-KEM-768 (Noise IKhfs)"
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
    quote: "WireGuard handshakes between supported peers include ML-KEM-768 (Noise IKhfs), protecting against store now, decrypt later post-quantum attacks."
---

Tailscale reports that v1.106.3 uses ML-KEM-768 by default for WireGuard key exchange when both peers support it.

## Official statements

- [Tailscale](<https://tailscale.com/changelog#2026-12-02>) · 2026-12-02

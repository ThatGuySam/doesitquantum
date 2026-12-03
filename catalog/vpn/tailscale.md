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
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "inherits from: wireguard-protocol for the node-to-node tunnel; Tailscale documents no PSK configuration."
  sources:
    - url: "https://tailscale.com/kb/1460/post-quantum"
      title: "Post-quantum cryptography · Tailscale Docs"
      published: null
      accessed: "2026-12-03"
      quote: "Tailscale's WireGuard implementation is not post-quantum secure and does not use PSKs."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Tailnet Lock and device identity signing are distinct from the WireGuard data tunnel."
  sources: []
summary: "Evaluate node-to-node tunnel confidentiality separately from control-plane HTTPS."
last_verified: "2026-12-03"
confidence: "primary"
---

Evaluate node-to-node tunnel confidentiality separately from control-plane HTTPS.

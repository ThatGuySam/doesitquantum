---
schema_version: 1
id: "tailscale"
name: "Tailscale"
kind: "software"
ecosystem: "vpn"
vendor: "Tailscale"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The WireGuard tunnels between devices are not post-quantum. The page is dated May 2025. The control server did negotiate hybrid TLS when checked."
  sources:
    - url: "https://tailscale.com/kb/1460/post-quantum"
      title: "Tailscale: post-quantum"
      published: "2025-05-02"
      accessed: "2026-12-03"
      quote: "Today, Tailscale's WireGuard implementation is not post-quantum secure and does not use PSKs."
    - url: "https://login.tailscale.com/"
      title: "Observed handshake from one Linux client (OpenSSL 3.6.5): negotiated X25519MLKEM768"
      published: null
      accessed: "2026-12-02"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: "Device-to-device tunnels are not post-quantum. Protect what runs inside them, for example with SSH."
last_verified: "2026-12-03"
confidence: "primary"
---

Device-to-device tunnels are not post-quantum. Protect what runs inside them, for example with SSH.

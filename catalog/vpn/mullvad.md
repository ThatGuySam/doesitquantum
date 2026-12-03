---
schema_version: 1
id: "mullvad"
name: "Mullvad VPN"
kind: "software"
ecosystem: "vpn"
vendor: "Mullvad"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2025.2"
  algorithm: "ML-KEM + Classic McEliece"
  note: "On by default on desktop. Mobile was not yet default when this was written."
  sources:
    - url: "https://mullvad.net/en/blog/quantum-resistant-tunnels-are-now-the-default-on-desktop"
      title: "Mullvad: quantum-resistant tunnels are now the default on desktop"
      published: "2025-01-09"
      accessed: "2026-12-03"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: "Desktop apps use a post-quantum exchange for the WireGuard key by default."
last_verified: "2026-12-03"
confidence: "primary"
---

Desktop apps use a post-quantum exchange for the WireGuard key by default.

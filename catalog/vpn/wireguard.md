---
schema_version: 1
id: "wireguard"
name: "WireGuard"
kind: "protocol"
ecosystem: "vpn"
vendor: "WireGuard project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The handshake uses Curve25519 only. The interim fix is the optional pre-shared key; a version 2 of the protocol is being investigated."
  sources:
    - url: "https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html"
      title: "Jason Donenfeld: Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries"
      published: "2026-12-02"
      accessed: "2026-12-03"
      quote: "ECC was really in an ergonomic sweet spot, which we'll have to move on from."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: "Not post-quantum. Add a pre-shared key, or use a product that layers a post-quantum exchange on top."
last_verified: "2026-12-03"
confidence: "primary"
---

Not post-quantum. Add a pre-shared key, or use a product that layers a post-quantum exchange on top.

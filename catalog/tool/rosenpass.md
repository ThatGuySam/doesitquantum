---
schema_version: 1
id: "rosenpass"
name: "Rosenpass"
kind: "software"
ecosystem: "tool"
vendor: "Rosenpass"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Classic McEliece + Kyber"
  note: "Install Rosenpass on both peers and exchange their public keys through a trusted channel. Post-quantum exchange is the daemon’s normal operation. A plain WireGuard installation requires this additional setup."
  sources:
    - url: "https://rosenpass.eu/docs/"
      title: "The Rosenpass tool"
      published: null
      accessed: "2026-12-03"
      quote: "It uses two cryptographic methods, Classic McEliece and Kyber"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The handshake authenticates both peers by possession of their static KEM private keys. It uses encapsulation for this step rather than a digital signature."
  sources:
    - url: "https://rosenpass.eu/whitepaper.pdf"
      title: "Rosenpass protocol whitepaper, section 1"
      published: null
      accessed: "2026-12-03"
      quote: "Authenticity is based on the security of Classic McEliece alone."
summary: "The Rosenpass daemon runs a post-quantum authenticated key exchange between configured peers. It can feed the resulting key to WireGuard or write it to a file."
last_verified: "2026-12-03"
confidence: "primary"
---

The Rosenpass daemon runs a post-quantum authenticated key exchange between configured peers. It can feed the resulting key to WireGuard or write it to a file.

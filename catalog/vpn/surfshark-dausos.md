---
schema_version: 1
id: "surfshark-dausos"
name: "Surfshark VPN (Dausos)"
kind: "app"
ecosystem: "vpn"
vendor: "Surfshark"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519 + ML-KEM"
  note: "These properties apply when Dausos is the active protocol. The macOS app’s Automatic mode can choose Dausos or another protocol depending on the network."
  sources:
    - url: "https://surfshark.com/media/Dausos_protocol_technical_overview.pdf"
      title: "Dausos protocol technical overview"
      published: null
      accessed: "2026-12-03"
      quote: "Hybrid TLS 1.3 (ML-KEM + ECDH) with ML-DSA authentication"
    - url: "https://surfshark.com/blog/dausos-is-automatic-now"
      title: "Dausos is now an automatic protocol on macOS"
      published: "2026-11-16"
      accessed: "2026-12-03"
      quote: "our app will automatically select Dausos when it’s the best option for your connection."
signatures:
  status: "pq-default"
  since_version: null
  algorithm: "ML-DSA"
  note: "The app uses built-in ML-DSA roots to verify the server when establishing the control channel."
  sources:
    - url: "https://surfshark.com/media/Dausos_protocol_technical_overview.pdf"
      title: "Dausos protocol technical overview"
      published: null
      accessed: "2026-12-03"
      quote: "Built-in ML-DSA root certificates are used to verify the server’s identity."
summary: "Dausos uses hybrid key exchange and post-quantum server authentication for its VPN tunnel."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "surfshark.com"
statements:
  - url: "https://surfshark.com/blog/dausos-is-automatic-now"
    title: "Dausos is now available as an automatic connection protocol"
    publisher: "Surfshark"
    published: "2026-11-16"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Future-proof protection — Dausos is fully post-quantum resilient, meaning your data is protected against emerging threats as technology evolves."
---

Dausos uses hybrid key exchange and post-quantum server authentication for its VPN tunnel.

## Official statements

- [Dausos is now available as an automatic connection protocol](<https://surfshark.com/blog/dausos-is-automatic-now>) · 2026-11-16

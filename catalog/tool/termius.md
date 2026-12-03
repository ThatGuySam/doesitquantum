---
schema_version: 1
id: "termius"
name: "Termius"
kind: "app"
ecosystem: "tool"
vendor: "Termius"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "ML-KEM-768 + X25519"
  note: "Use a current Termius client and a server offering the hybrid group. The earliest documented implementation in 9.25.0 required a specific server configuration."
  sources:
    - url: "https://termius.com/blog/post-quantum-cryptography"
      title: "Termius SSH cryptography guide"
      published: null
      accessed: "2026-12-03"
      quote: "Termius automatically uses the strongest available security when you connect"
    - url: "https://docs.termius.com/changelog"
      title: "Termius release history"
      published: null
      accessed: "2026-12-03"
      quote: "mlkem768x25519-sha256"
signatures:
  status: "pq-opt-in"
  since_version: "9.37.0"
  algorithm: "ML-DSA"
  note: "Authentication needs an ML-DSA key and a server that supports it."
  sources:
    - url: "https://docs.termius.com/changelog"
      title: "Termius release history"
      published: null
      accessed: "2026-12-03"
      quote: "Added support for ML-DSA key generation and authentication (requires server-side ML-DSA support)."
summary: "Termius automatically negotiates hybrid SSH key exchange with a compatible server. Users can also configure ML-DSA keys for authentication."
last_verified: "2026-12-03"
confidence: "primary"
---

Termius automatically negotiates hybrid SSH key exchange with a compatible server. Users can also configure ML-DSA keys for authentication.

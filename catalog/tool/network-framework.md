---
schema_version: 1
id: "network-framework"
name: "Network.framework / URLSession"
kind: "software"
ecosystem: "tool"
vendor: "Apple"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "26"
  algorithm: "X25519MLKEM768"
  note: "System TLS clients advertise hybrid exchange from the 26 releases."
  sources:
    - url: "https://support.apple.com/en-us/122756"
      title: "Prepare your network for quantum-secure encryption in TLS - Apple Support"
      published: null
      accessed: "2026-12-03"
      quote: "TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "CryptoKit signing support is distinct from the TLS credential selected by Network.framework."
  sources: []
summary: "Use Apple’s system networking APIs on the 26 releases."
last_verified: "2026-12-03"
confidence: "primary"
---

Use Apple’s system networking APIs on the 26 releases.

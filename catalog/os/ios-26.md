---
schema_version: 1
id: "ios-26"
name: "iOS 26"
kind: "os"
ecosystem: "os"
vendor: "Apple"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "26"
  algorithm: "X25519MLKEM768"
  note: "inherits from: network-framework >= 26 for system TLS clients"
  sources:
    - url: "https://support.apple.com/en-us/122756"
      title: "Prepare your network for quantum-secure encryption in TLS - Apple Support"
      published: null
      accessed: "2026-12-03"
      quote: "TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3"
    - url: "https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf"
      title: "Apple Platform Security · Quantum-secure cryptography on Apple devices"
      published: null
      accessed: "2026-12-03"
      quote: "is enabled by default for URLSession framework and the Network APIs."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "TLS certificate authentication is unverified; CryptoKit separately exposes ML-DSA-65 and ML-DSA-87."
  sources:
    - url: "https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf"
      title: "Apple Platform Security · Quantum-secure cryptography on Apple devices"
      published: null
      accessed: "2026-12-03"
      quote: "developers can use ML-DSA-65 and ML-DSA-87."
summary: "Check system TLS separately from iMessage PQ3 and third-party TLS stacks."
last_verified: "2026-12-03"
confidence: "primary"
---

Check system TLS separately from iMessage PQ3 and third-party TLS stacks.

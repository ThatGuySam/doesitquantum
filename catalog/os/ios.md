---
schema_version: 1
id: "ios"
name: "iOS and iPadOS"
kind: "os"
ecosystem: "os"
vendor: "Apple"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "26"
  algorithm: "X25519MLKEM768"
  note: "System TLS and the built-in VPN client. iMessage has been hybrid since 17.4."
  sources:
    - url: "https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web"
      title: "Apple Platform Security: quantum-secure cryptography in Apple devices"
      published: "2026-01-28"
      accessed: "2026-12-03"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: "From iOS 26, system TLS and VPN are hybrid post-quantum when the server supports it."
last_verified: "2026-12-03"
confidence: "primary"
---

From iOS 26, system TLS and VPN are hybrid post-quantum when the server supports it.

---
schema_version: 1
id: "imessage"
name: "iMessage"
kind: "app"
ecosystem: "messaging"
vendor: "Apple"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "iOS 17.4"
  algorithm: "PQ3"
  note: "Also iPadOS 17.4, macOS 14.4 and watchOS 10.4."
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
summary: "Hybrid post-quantum key agreement (PQ3) since iOS 17.4."
last_verified: "2026-12-03"
confidence: "primary"
---

Hybrid post-quantum key agreement (PQ3) since iOS 17.4.

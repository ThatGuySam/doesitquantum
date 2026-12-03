---
schema_version: 1
id: "secure-transport"
name: "Secure Transport"
kind: "software"
ecosystem: "tool"
vendor: "Apple"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Apple directs callers to its modern networking APIs for PQ TLS."
  sources:
    - url: "https://developer.apple.com/videos/play/wwdc2025/314/"
      title: "Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer"
      published: null
      accessed: "2026-12-03"
      quote: "Secure Transport, as these will not support quantum-secure TLS."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No PQ signature path was established for legacy Secure Transport."
  sources: []
summary: "Migrate legacy Secure Transport clients to Network.framework or URLSession."
last_verified: "2026-12-03"
confidence: "primary"
---

Migrate legacy Secure Transport clients to Network.framework or URLSession.

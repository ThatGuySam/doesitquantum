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
  since_version: "iOS 17.4 / macOS 14.4"
  algorithm: "PQ3 (Kyber + ECDH)"
  note: "The rollout introduced hybrid initial and ongoing key establishment for compatible iMessage conversations."
  sources:
    - url: "https://security.apple.com/blog/imessage-pq3/"
      title: "iMessage with PQ3: The new state of the art in quantum-secure messaging at scale - Apple Security ResearchApple Security Research"
      published: null
      accessed: "2026-12-03"
      quote: "Support for PQ3 will start to roll out with the public releases of iOS 17.4, iPadOS 17.4, macOS 14.4"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Apple documents classical sender authentication in PQ3."
  sources:
    - url: "https://security.apple.com/blog/imessage-pq3/"
      title: "iMessage with PQ3: The new state of the art in quantum-secure messaging at scale - Apple Security ResearchApple Security Research"
      published: null
      accessed: "2026-12-03"
      quote: "iMessage continues to rely on classical cryptographic algorithms to authenticate the sender"
summary: "Distinguish an iMessage conversation from SMS and from system HTTPS."
last_verified: "2026-12-03"
confidence: "primary"
---

Distinguish an iMessage conversation from SMS and from system HTTPS.

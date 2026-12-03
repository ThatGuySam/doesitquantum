---
schema_version: 1
id: "tls-1-2"
name: "TLS 1.2"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "IETF TLS 1.2 is frozen."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9851.txt"
      title: "IETF RFC 9851"
      published: null
      accessed: "2026-12-03"
      quote: "PQC for TLS 1.2 will not be specified"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The freeze also covers signature algorithms."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9851.txt"
      title: "IETF RFC 9851"
      published: null
      accessed: "2026-12-03"
      quote: "PQC for TLS 1.2 will not be specified"
summary: "Use TLS 1.3 for standardized hybrid exchange."
last_verified: "2026-12-03"
confidence: "primary"
---

Use TLS 1.3 for standardized hybrid exchange.

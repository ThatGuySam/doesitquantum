---
schema_version: 1
id: "tls-1-3"
name: "TLS 1.3"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "The peers must select an RFC 10024 group for hybrid exchange."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9846.txt"
      title: "IETF RFC 9846"
      published: null
      accessed: "2026-12-03"
      quote: "MUST support key exchange with secp256r1 (NIST P-256)"
    - url: "https://www.rfc-editor.org/rfc/rfc10024.txt"
      title: "IETF RFC 10024"
      published: null
      accessed: "2026-12-03"
      quote: "This document defines three hybrid key agreement mechanisms for TLS 1.3"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "Both peers need a compatible signature scheme and credential."
  sources:
    - url: "https://www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv"
      title: "www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv"
      published: null
      accessed: "2026-12-03"
      quote: "0x0904,mldsa44,N"
    - url: "https://go.dev/doc/go1.27"
      title: "Go 1.27 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3"
summary: "Check the negotiated group and certificate authentication separately."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the negotiated group and certificate authentication separately.

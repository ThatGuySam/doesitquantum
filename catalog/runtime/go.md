---
schema_version: 1
id: "go"
name: "Go"
kind: "runtime"
ecosystem: "runtime"
vendor: "Google"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "1.24"
  algorithm: "X25519MLKEM768"
  note: "crypto/tls enables the hybrid group by default."
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/"
      title: "Cloudflare: post-quantum interoperability matrix (lists this as supporting X25519MLKEM768)"
      published: "2026-06-24"
      accessed: "2026-12-03"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: "crypto/tls negotiates hybrid ML-KEM by default from Go 1.24."
last_verified: "2026-12-03"
confidence: "primary"
---

crypto/tls negotiates hybrid ML-KEM by default from Go 1.24.

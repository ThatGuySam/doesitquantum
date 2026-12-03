---
schema_version: 1
id: "java"
name: "Java (OpenJDK)"
kind: "runtime"
ecosystem: "runtime"
vendor: "Oracle"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "27"
  algorithm: "X25519MLKEM768"
  note: ""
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
summary: "TLS negotiates hybrid ML-KEM by default from JDK 27."
last_verified: "2026-12-03"
confidence: "primary"
---

TLS negotiates hybrid ML-KEM by default from JDK 27.

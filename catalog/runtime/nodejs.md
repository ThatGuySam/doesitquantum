---
schema_version: 1
id: "nodejs"
name: "Node.js"
kind: "runtime"
ecosystem: "runtime"
vendor: "OpenJS Foundation"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "22.20.0"
  algorithm: "X25519MLKEM768"
  note: "Default from 24.5.0, backported to 22.20.0. Inherits from: openssl >= 3.5."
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
summary: "TLS negotiates hybrid ML-KEM by default from 24.5.0, and from 22.20.0 on the 22 line."
last_verified: "2026-12-03"
confidence: "primary"
---

TLS negotiates hybrid ML-KEM by default from 24.5.0, and from 22.20.0 on the 22 line.

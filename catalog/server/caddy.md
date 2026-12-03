---
schema_version: 1
id: "caddy"
name: "Caddy"
kind: "server"
ecosystem: "server"
vendor: "Caddy"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2.10.0"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/"
      title: "Cloudflare: post-quantum interoperability matrix (lists this as supporting X25519MLKEM768)"
      published: "2026-06-24"
      accessed: "2026-12-03"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Public websites cannot get a post-quantum certificate yet, so server authentication stays classical."
  sources:
    - url: "https://letsencrypt.org/2026/06/03/pq-certs"
      title: "Let's Encrypt: a post-quantum future for Let's Encrypt"
      published: "2026-06-03"
      accessed: "2026-12-03"
      quote: "We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment."
summary: "Hybrid ML-KEM key exchange by default from 2.10.0."
last_verified: "2026-12-03"
confidence: "primary"
---

Hybrid ML-KEM key exchange by default from 2.10.0.

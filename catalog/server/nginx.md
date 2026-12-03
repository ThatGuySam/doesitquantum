---
schema_version: 1
id: "nginx"
name: "nginx"
kind: "server"
ecosystem: "server"
vendor: "F5"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "On by default when nginx is built against OpenSSL 3.5 or later. Inherits from: openssl >= 3.5."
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
summary: "Post-quantum key exchange depends on the OpenSSL it is built with: 3.5 or later gives it by default."
last_verified: "2026-12-03"
confidence: "primary"
---

Post-quantum key exchange depends on the OpenSSL it is built with: 3.5 or later gives it by default.

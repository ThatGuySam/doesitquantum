---
schema_version: 1
id: "chrome"
name: "Google Chrome"
kind: "software"
ecosystem: "tool"
vendor: "Google"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "131"
  algorithm: "X25519MLKEM768"
  note: "Edge, Brave and Opera follow the same Chromium version."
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
summary: "Post-quantum key exchange by default from version 131. Certificates are still classical."
last_verified: "2026-12-03"
confidence: "primary"
---

Post-quantum key exchange by default from version 131. Certificates are still classical.

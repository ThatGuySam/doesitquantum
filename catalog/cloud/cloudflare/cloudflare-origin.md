---
schema_version: 1
id: "cloudflare-origin"
name: "Cloudflare to HTTPS origin"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "Automatic key exchange (2026-09-08 announcement)"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/"
      title: "Post-quantum between Cloudflare and origin servers · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "Cloudflare prefers post-quantum key agreement."
signatures:
  status: "pq-opt-in"
  since_version: "2026-06-17"
  algorithm: "ML-DSA"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/"
      title: "Post-quantum between Cloudflare and origin servers · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "post-quantum signatures (ML-DSA via Authenticated Origin Pulls and Custom Origin Trust Store)"
    - url: "https://developers.cloudflare.com/ssl/changelog/"
      title: "Changelog · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "2026-06-17 Post-quantum ML-DSA certificates for Authenticated Origin Pulls and Custom Origin Trust Store"
summary: "Keep Automatic key exchange, enable hybrid TLS at the origin and configure private ML-DSA trust for authentication."
last_verified: "2026-12-03"
confidence: "primary"
---

Keep Automatic key exchange, enable hybrid TLS at the origin and configure private ML-DSA trust for authentication.

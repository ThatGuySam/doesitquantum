---
schema_version: 1
id: "cloudflare"
name: "Cloudflare"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Internal migration is incomplete."
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "A long tail of services is still in the process of being upgraded."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The date is a target."
  sources:
    - url: "https://blog.cloudflare.com/post-quantum-roadmap/"
      title: "Cloudflare targets 2029 for full post-quantum security | Cloudflare Blog"
      published: "2026-04-07"
      accessed: "2026-12-03"
      quote: "including authentication for our entire product suite by 2029"
summary: "Cloudflare is not fully post-quantum because public edge authentication and part of its internal key exchange migration remain unfinished."
last_verified: "2026-12-03"
confidence: "primary"
---

Cloudflare is not fully post-quantum because public edge authentication and part of its internal key exchange migration remain unfinished.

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
responsibility: "shared"
responsibility_note: "Cloudflare supplies Automatic key exchange. The customer configures the origin and its trust policy."
applies_to: "new-and-existing"
effective: "Automatic key exchange"
how_to_check: "Check the origin’s negotiated key exchange separately from the visitor’s connection to Cloudflare."
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/"
docs_title: "Post-quantum between Cloudflare and origin servers · Cloudflare SSL/TLS docs"
statement_hosts:
  - "blog.cloudflare.com"
statements:
  - url: "https://blog.cloudflare.com/post-quantum-authentication-to-origins/"
    title: "Post-quantum authentication to origins is now supported"
    publisher: "Cloudflare"
    published: "2026-07-29"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Cloudflare's Authenticated Origin Pulls and Custom Origin Trust Store now support post-quantum authentication."
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/"
    title: "Post-quantum between Cloudflare and origin servers · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "When an origin supports both classical and post-quantum options, Cloudflare prefers post-quantum key agreement."
---

Keep Automatic key exchange, enable hybrid TLS at the origin and configure private ML-DSA trust for authentication.

## Official statements

- [Post-quantum authentication to origins is now supported](<https://blog.cloudflare.com/post-quantum-authentication-to-origins/>) · 2026-07-29
- [Post-quantum between Cloudflare and origin servers · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/>) · read 2026-12-03

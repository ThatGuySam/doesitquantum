---
schema_version: 1
id: "cloudflare-keyless"
name: "Keyless SSL customer-held keys"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified key agreement for this scope."
  sources: []
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The documented TLS 1.3 change covers ECDSA."
  sources:
    - url: "https://developers.cloudflare.com/changelog/post/2026-10-30-keyless-ssl-tls13-ecdsa/"
      title: "Keyless SSL supports TLS 1.3 with ECDSA certificates · Changelog"
      published: null
      accessed: "2026-12-03"
      quote: "your private keys stay on your own key server"
summary: "Treat Keyless SSL as delegated TLS signing and verify supported keys on both sides."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "shared"
responsibility_note: "Cloudflare operates the TLS edge. A separate key server performs signing."
docs_url: "https://developers.cloudflare.com/changelog/post/2026-10-30-keyless-ssl-tls13-ecdsa/"
docs_title: "Keyless SSL supports TLS 1.3 with ECDSA certificates · Changelog"
how_to_check: "Treat Keyless SSL as delegated TLS signing and verify supported keys on both sides."
statements:
  - url: "https://developers.cloudflare.com/changelog/post/2026-10-30-keyless-ssl-tls13-ecdsa/"
    title: "Keyless SSL supports TLS 1.3 with ECDSA certificates · Changelog"
    publisher: "Cloudflare"
    published: "2026-10-30"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Keyless SSL supports TLS 1.3 for ECDSA certificates."
---

Treat Keyless SSL as delegated TLS signing and verify supported keys on both sides.

## Official statements

- [Keyless SSL supports TLS 1.3 with ECDSA certificates · Changelog](<https://developers.cloudflare.com/changelog/post/2026-10-30-keyless-ssl-tls13-ecdsa/>) · 2026-10-30

---
schema_version: 1
id: "cloudflare-cert"
name: "Public edge certificates"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/"
      title: "Free Universal SSL/TLS certificates · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "Universal SSL"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "Signatures \U0001F4DD Planned via Merkle Tree Certificates"
summary: "Continue using the public edge certificate and track the Merkle Tree Certificate rollout."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
console_url: "https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls/edge-certificates"
docs_url: "https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/enable-universal-ssl/"
how_to_check: "Continue using the public edge certificate and track the Merkle Tree Certificate rollout."
statement_hosts:
  - "blog.cloudflare.com"
statements:
  - url: "https://blog.cloudflare.com/cloudflare-certificate-authority/"
    title: "Building a certificate authority for the whole Internet"
    publisher: "Cloudflare"
    published: "2026-09-29"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "These processes happen in the open, and we’ll share more updates as they proceed, through to the first Merkle Tree Certificates in early 2027."
    target_date: "2027"
---

Continue using the public edge certificate and track the Merkle Tree Certificate rollout.

## Official statements

- [Building a certificate authority for the whole Internet](<https://blog.cloudflare.com/cloudflare-certificate-authority/>) · 2026-09-29 · Target 2027

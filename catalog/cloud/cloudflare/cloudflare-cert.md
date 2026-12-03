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
---

Continue using the public edge certificate and track the Merkle Tree Certificate rollout.

---
schema_version: 1
id: "cloudflare-db"
name: "Hyperdrive to customer database"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The database leg documents TLS modes without naming ML-KEM."
  sources:
    - url: "https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/"
      title: "SSL/TLS certificates · Cloudflare Hyperdrive docs"
      published: null
      accessed: "2026-12-03"
      quote: "all Hyperdrive configurations are encrypted with SSL/TLS"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Verify Hyperdrive-to-database TLS independently of the Worker binding."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "shared"
responsibility_note: "Cloudflare operates Hyperdrive. The customer controls the database endpoint and TLS settings."
docs_url: "https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/"
docs_title: "SSL/TLS certificates · Cloudflare Hyperdrive docs"
how_to_check: "Verify Hyperdrive-to-database TLS independently of the Worker binding."
---

Verify Hyperdrive-to-database TLS independently of the Worker binding.

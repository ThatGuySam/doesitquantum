---
schema_version: 1
id: "cloudflare-d1"
name: "Worker to D1 binding"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Cloudflare gives a partial internal rollout with no D1-specific handshake."
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "that connection is governed by the Cloudflare internal network section"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Cloudflare groups Worker-to-D1 binding traffic under its internal network, where the migration matrix lists post-quantum signatures as unavailable."
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#cloudflare-internal-network"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "Not yet"
summary: "Use the binding and ask for D1-specific evidence before making a database transport claim."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "provider-managed"
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
how_to_check: "Use the binding and ask for D1-specific evidence before making a database transport claim."
statements:
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
    title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "status"
    quote: "Most internal connections have been migrated to X25519MLKEM768."
---

Use the binding and ask for D1-specific evidence before making a database transport claim.

## Official statements

- [PQC in Cloudflare products · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/>) · read 2026-12-03

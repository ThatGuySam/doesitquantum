---
schema_version: 3
description: Hyperdrive connects Cloudflare Workers to databases and manages connection pools.
description_source: https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Cloudflare operates Hyperdrive. The customer controls the database endpoint and TLS settings."
docs_url: "https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/"
docs_title: "SSL/TLS certificates · Cloudflare Hyperdrive docs"
how_to_check: "Verify Hyperdrive-to-database TLS independently of the Worker binding."
headline_scope: tls
scope_sources:
  - url: https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/
    title: SSL/TLS certificates · Cloudflare Hyperdrive docs
    published: null
    accessed: '2026-12-03'
    quote: all Hyperdrive configurations are encrypted with SSL/TLS
    id: key-exchange-1
scopes:
  - id: tls
    label: Hyperdrive to customer database TLS
    operation: tls
    plane: data
    applies_when: Verify Hyperdrive-to-database TLS independently of the Worker binding.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Hyperdrive documents connecting over TLS to the database, without identifying its hybrid groups.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Verify Hyperdrive-to-database TLS independently of the Worker binding.

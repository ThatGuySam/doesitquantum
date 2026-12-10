---
schema_version: 3
description: Cloudflare Universal SSL provisions certificates for proxied domains.
description_source: https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/enable-universal-ssl/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
  status: not-pq
  since_version: null
  algorithm: ECDSA, RSA
  note: Universal SSL can issue classical certificates. The applicable certificate and its key type depend on the Cloudflare certificate offering and configuration.
  sources:
    - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
      title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
      published: null
      accessed: 2026-12-03
      quote: Signatures 📝 Planned via Merkle Tree Certificates
    - url: https://developers.cloudflare.com/ssl/reference/browser-compatibility/
      title: Cloudflare Universal SSL
      published: null
      accessed: 2026-12-10
      quote: ECDSA
summary: "Continue using the public edge certificate and track the Merkle Tree Certificate rollout."
last_verified: "2026-12-09"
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
headline_scope: certificate-signing
scope_sources:
  - url: https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/
    title: Free Universal SSL/TLS certificates · Cloudflare SSL/TLS docs
    published: null
    accessed: '2026-12-03'
    quote: Universal SSL
    id: key-exchange-1
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    published: null
    accessed: '2026-12-03'
    quote: Signatures 📝 Planned via Merkle Tree Certificates
    id: signatures-1
scopes:
  - id: certificate-signing
    label: Public edge certificate authentication
    operation: certificate-signing
    plane: data
    applies_when: Continue using the public edge certificate and track the Merkle Tree Certificate rollout.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: not-applicable
        note: This entry covers only the named cryptographic operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: Continue using the public edge certificate and track the Merkle Tree Certificate rollout.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Continue using the public edge certificate and track the Merkle Tree Certificate rollout.

## Official statements

- [Building a certificate authority for the whole Internet](<https://blog.cloudflare.com/cloudflare-certificate-authority/>) · 2026-09-29 · Target 2027

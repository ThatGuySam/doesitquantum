---
schema_version: 3
description: Keyless SSL lets Cloudflare use a certificate whose private key stays on an external server.
description_source: https://developers.cloudflare.com/changelog/post/2026-10-30-keyless-ssl-tls13-ecdsa/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "cloudflare-keyless"
name: "Keyless SSL customer-held keys"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The scoped operation delegates private-key signing. Ephemeral key agreement belongs to visitor-to-edge TLS and the key-server tunnel has its own TLS. Legacy RSA key-exchange decryption is a separate key-server operation.
  sources:
    - url: https://blog.cloudflare.com/keyless-ssl-the-nitty-gritty-technical-details/
      title: "Keyless SSL: The Nitty Gritty Technical Details | Cloudflare Blog"
      published: null
      accessed: 2026-12-11
      quote: most of the handshake happening at CloudFlare’s edge while moving the private key operations to a remote key server
    - url: https://developers.cloudflare.com/ssl/keyless-ssl/reference/metrics/
      title: Key server metrics · Cloudflare SSL/TLS docs
      published: null
      accessed: 2026-12-11
      quote: RSA raw decryption — used in TLS RSA key exchange (deprecated in TLS 1.3)
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA or RSA"
  note: "Cloudflare documents ECDSA for TLS 1.3 with Keyless certificates and RSA with up to TLS 1.2."
  sources:
    - url: "https://developers.cloudflare.com/ssl/keyless-ssl/"
      title: "Cloudflare Keyless SSL limitations"
      published: null
      accessed: "2026-12-03"
      quote: "TLS 1.3 is supported for Keyless SSL with ECDSA certificates."
    - url: "https://developers.cloudflare.com/ssl/keyless-ssl/"
      title: "Cloudflare Keyless SSL limitations"
      published: null
      accessed: "2026-12-03"
      quote: "Keyless SSL connections that use RSA certificates negotiate up to TLS 1.2."
summary: Cloudflare Keyless SSL delegates classical RSA or ECDSA signing. The visitor’s TLS key exchange is a separate operation.
last_verified: 2026-12-11
confidence: "primary"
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
headline_scope: signing
scope_sources:
  - url: https://developers.cloudflare.com/ssl/keyless-ssl/
    title: Cloudflare Keyless SSL limitations
    published: null
    accessed: 2026-12-03
    quote: TLS 1.3 is supported for Keyless SSL with ECDSA certificates.
    id: signatures-1
  - url: https://developers.cloudflare.com/ssl/keyless-ssl/
    title: Cloudflare Keyless SSL limitations
    published: null
    accessed: 2026-12-03
    quote: Keyless SSL connections that use RSA certificates negotiate up to TLS 1.2.
    id: signatures-2
  - url: https://blog.cloudflare.com/keyless-ssl-the-nitty-gritty-technical-details/
    title: "Keyless SSL: The Nitty Gritty Technical Details | Cloudflare Blog"
    published: null
    accessed: 2026-12-11
    quote: most of the handshake happening at CloudFlare’s edge while moving the private key operations to a remote key server
    id: search-gap-key-exchange-1
  - url: https://developers.cloudflare.com/ssl/keyless-ssl/reference/metrics/
    title: Key server metrics · Cloudflare SSL/TLS docs
    published: null
    accessed: 2026-12-11
    quote: RSA raw decryption — used in TLS RSA key exchange (deprecated in TLS 1.3)
    id: search-gap-key-exchange-2
scopes:
  - id: signing
    label: Delegated Keyless SSL signing
    operation: signing
    plane: data
    applies_when: The Keyless SSL key service signs for the edge. The TLS key exchange occurs on another leg.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
    claims:
      - role: server
        capability: signatures
        status: not-pq
        note: Cloudflare documents ECDSA for TLS 1.3 with Keyless certificates and RSA with up to TLS 1.2.
        basis: primary
        since_version: null
        algorithm: ECDSA or RSA
        source_refs:
          - signatures-1
          - signatures-2
      - role: server
        capability: key_exchange
        status: not-applicable
        note: The scoped operation delegates private-key signing. Ephemeral key agreement belongs to visitor-to-edge TLS and the key-server tunnel has its own TLS. Legacy RSA key-exchange decryption is a separate key-server operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-key-exchange-1
          - search-gap-key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Cloudflare Keyless SSL delegates classical RSA or ECDSA signing. The visitor’s TLS key exchange is a separate operation.

## Official statements

- [Keyless SSL supports TLS 1.3 with ECDSA certificates · Changelog](<https://developers.cloudflare.com/changelog/post/2026-10-30-keyless-ssl-tls13-ecdsa/>) · 2026-10-30

## Official statements

- [Keyless SSL supports TLS 1.3 with ECDSA certificates · Changelog](<https://developers.cloudflare.com/changelog/post/2026-10-30-keyless-ssl-tls13-ecdsa/>) · 2026-10-30

---
schema_version: 3
description: Fly Proxy routes incoming traffic to applications running on Fly.io.
description_source: https://docs.fly.io/networking/tls
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "fly"
name: "Fly.io Fly Proxy TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Fly.io"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The published cipher suites do not identify hybrid groups."
  sources:
    - url: "https://docs.fly.io/networking/tls"
      title: "TLS Support - Fly.io"
      published: null
      accessed: "2026-12-03"
      quote: "TLS 1.3: TLS_AES_128_GCM_SHA256"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: "The managed Let’s Encrypt production chain uses classical signatures."
  sources:
    - url: "https://letsencrypt.org/2026/06/03/pq-certs"
      title: "A Post-Quantum Future for Let's Encrypt - Let's Encrypt"
      published: "2026-06-03"
      accessed: "2026-12-03"
      quote: "We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment."
    - url: "https://fly.io/blog/how-to-custom-domains-with-fly/"
      title: "How to do Custom Domains with Fly · The Fly BlogFlyBlogFlyFly"
      published: null
      accessed: "2026-12-03"
      quote: "auto-renewing Let’s Encrypt TLS certificates"
    - url: "https://letsencrypt.org/certificates/"
      title: "Chains of Trust - Let's Encrypt"
      published: null
      accessed: "2026-12-03"
      quote: "Key type: ECDSA P-384"
summary: "Verify the negotiated group on the specific Fly Proxy endpoint."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://docs.fly.io/networking/tls"
docs_title: "TLS Support - Fly.io"
how_to_check: "Verify the negotiated group on the specific Fly Proxy endpoint."
headline_scope: tls
scope_sources:
- url: https://docs.fly.io/networking/tls
  title: TLS Support - Fly.io
  published: null
  accessed: '2026-12-03'
  quote: 'TLS 1.3: TLS_AES_128_GCM_SHA256'
  id: key-exchange-1
- url: https://letsencrypt.org/2026/06/03/pq-certs
  title: A Post-Quantum Future for Let's Encrypt - Let's Encrypt
  published: '2026-06-03'
  accessed: '2026-12-03'
  quote: We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment.
  id: signatures-1
- url: https://fly.io/blog/how-to-custom-domains-with-fly/
  title: How to do Custom Domains with Fly · The Fly BlogFlyBlogFlyFly
  published: null
  accessed: '2026-12-03'
  quote: auto-renewing Let’s Encrypt TLS certificates
  id: signatures-2
- url: https://letsencrypt.org/certificates/
  title: Chains of Trust - Let's Encrypt
  published: null
  accessed: '2026-12-03'
  quote: 'Key type: ECDSA P-384'
  id: signatures-3
scopes:
- id: tls
  label: Fly Proxy inbound HTTPS
  operation: tls
  plane: data
  applies_when: Verify the negotiated group on the specific Fly Proxy endpoint.
  roles:
  - server
  role_coverage: complete
  role_source_refs:
  - key-exchange-1
  - signatures-1
  - signatures-2
  - signatures-3
  claims:
  - role: server
    capability: key_exchange
    status: unknown
    note: The TLS cipher suite list does not identify hybrid key exchange groups.
    source_refs:
    - key-exchange-1
  - role: server
    capability: signatures
    status: not-pq
    note: The managed Let’s Encrypt production chain uses classical signatures.
    basis: primary
    since_version: null
    algorithm: RSA / ECDSA
    source_refs:
    - signatures-1
    - signatures-2
    - signatures-3
  dependency_review:
    key_exchange: unreviewed
    signatures: unreviewed
  requirements: []
---

Verify the negotiated group on the specific Fly Proxy endpoint.

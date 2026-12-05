---
schema_version: 3
description: Stripe provides APIs and services for accepting and managing payments.
description_source: https://stripe.com/payments
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "stripe"
name: "Stripe public API TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Stripe"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Stripe requires HTTPS, but the first-party pages read did not specify the offered TLS groups. The inherited claim lacks a reproducible transcript."
  sources:
    - url: "https://docs.stripe.com/api"
      title: "Stripe API reference"
      published: null
      accessed: "2026-12-03"
      quote: "Make all API requests over HTTPS."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Stripe’s API documentation gives no certificate signature policy. The inherited claim lacks a reproducible transcript."
  sources:
    - url: "https://docs.stripe.com/api"
      title: "Stripe API reference"
      published: null
      accessed: "2026-12-03"
      quote: "Make all API requests over HTTPS."
summary: "Stripe requires HTTPS for the public API. Its current TLS groups and certificate signatures remain unknown."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "api.stripe.com"
    port: 443
docs_url: "https://docs.stripe.com/api/authentication"
docs_title: "Stripe API reference"
headline_scope: tls
scope_sources:
- url: https://docs.stripe.com/api
  title: Stripe API reference
  published: null
  accessed: '2026-12-03'
  quote: Make all API requests over HTTPS.
  id: key-exchange-1
- url: https://docs.stripe.com/api
  title: Stripe API reference
  published: null
  accessed: '2026-12-03'
  quote: Make all API requests over HTTPS.
  id: signatures-1
scopes:
- id: tls
  label: Stripe public API HTTPS
  operation: tls
  plane: data
  applies_when: Stripe requires HTTPS for the public API. Its current TLS groups and certificate signatures remain unknown.
  roles:
  - server
  role_coverage: complete
  role_source_refs:
  - key-exchange-1
  - signatures-1
  claims:
  - role: server
    capability: key_exchange
    status: unknown
    note: The API requires HTTPS. Its offered key exchange groups remain unverified.
    source_refs:
    - key-exchange-1
  dependency_review:
    key_exchange: unreviewed
    signatures: unreviewed
  requirements: []
---

Stripe requires HTTPS for the public API. Its current TLS groups and certificate signatures remain unknown.

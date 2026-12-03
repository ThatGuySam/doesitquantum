---
schema_version: 1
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
---

Stripe requires HTTPS for the public API. Its current TLS groups and certificate signatures remain unknown.

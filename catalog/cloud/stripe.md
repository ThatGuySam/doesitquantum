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
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "api.stripe.com negotiated plain X25519 and refused a hybrid-only offer. One client, one day; re-test before relying on it."
  sources:
    - url: "https://api.stripe.com/"
      title: "Observed handshake from one Linux client (OpenSSL 3.6.5): default handshake negotiated X25519; a hybrid-only offer was refused"
      published: null
      accessed: "2026-12-02"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "RSA certificate."
  sources:
    - url: "https://api.stripe.com/"
      title: "Observed handshake from one Linux client (OpenSSL 3.6.5): rsa_pss_rsae_sha256 signature"
      published: null
      accessed: "2026-12-02"
summary: "When last checked, the API endpoint was classical. Nothing a customer can change."
last_verified: "2026-12-03"
confidence: "observed"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "api.stripe.com"
    port: 443
docs_url: "https://docs.stripe.com/api/authentication"
docs_title: "Stripe API reference"
---

When last checked, the API endpoint was classical. Nothing a customer can change.

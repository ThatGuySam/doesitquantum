---
schema_version: 1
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
    - url: "https://fly.io/docs/networking/tls/"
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
docs_url: "https://fly.io/docs/networking/tls/"
docs_title: "TLS Support - Fly.io"
how_to_check: "Verify the negotiated group on the specific Fly Proxy endpoint."
---

Verify the negotiated group on the specific Fly Proxy endpoint.

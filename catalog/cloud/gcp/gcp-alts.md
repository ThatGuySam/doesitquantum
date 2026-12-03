---
schema_version: 1
id: "gcp-alts"
name: "Internal service-to-service ALTS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Elliptic curve + quantum-safe KEM (ML-KEM supported)"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/docs/security/encryption-in-transit"
      title: "Encryption in transit for Google Cloud | Security | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The client initiates a combined elliptic curve and quantum-safe key exchange."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Count this for Google-managed ALTS links and check application-managed traffic separately."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
how_to_check: "Confirm the connection uses Google-managed ALTS before applying this entry to it."
docs_url: "https://docs.cloud.google.com/docs/security/encryption-in-transit"
docs_title: "Encryption in transit for Google Cloud | Security | Google Cloud Documentation"
statements:
  - url: "https://docs.cloud.google.com/docs/security/encryption-in-transit"
    title: "Encryption in transit for Google Cloud | Security | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "The client initiates a combined elliptic curve and quantum-safe key exchange."
---

Count this for Google-managed ALTS links and check application-managed traffic separately.

## Official statements

- [Encryption in transit for Google Cloud &#124; Security &#124; Google Cloud Documentation](<https://docs.cloud.google.com/docs/security/encryption-in-transit>) · read 2026-12-03

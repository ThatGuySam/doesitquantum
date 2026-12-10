---
schema_version: 3
description: ALTS authenticates and encrypts connections between Google services.
description_source: https://docs.cloud.google.com/docs/security/encryption-in-transit
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
last_verified: "2026-12-09"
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
headline_scope: alts
scope_sources:
  - url: https://docs.cloud.google.com/docs/security/encryption-in-transit
    title: Encryption in transit for Google Cloud | Security | Google Cloud Documentation
    published: null
    accessed: '2026-12-03'
    quote: The client initiates a combined elliptic curve and quantum-safe key exchange.
    id: key-exchange-1
scopes:
  - id: alts
    label: Google-managed ALTS peer exchange
    operation: alts
    plane: data
    applies_when: The Google-managed ALTS transport. Application-managed traffic requires its own assessment.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        note: The Google-managed ALTS transport. Application-managed traffic requires its own assessment.
        basis: primary
        since_version: null
        algorithm: Elliptic curve + quantum-safe KEM (ML-KEM supported)
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Count this for Google-managed ALTS links and check application-managed traffic separately.

## Official statements

- [Encryption in transit for Google Cloud &#124; Security &#124; Google Cloud Documentation](<https://docs.cloud.google.com/docs/security/encryption-in-transit>) · read 2026-12-03

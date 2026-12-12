---
schema_version: 3
description: Akamai's edge servers fetch content from a customer's origin server over HTTPS.
description_source: https://techdocs.akamai.com/property-mgr/docs/pqc-origin
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "akamai-origin"
name: "Akamai edge to origin"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Akamai"
parent: "akamai"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "Post Quantum Cryptography to Origin"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://techdocs.akamai.com/property-mgr/docs/pqc-origin"
      title: "Post Quantum Cryptography (PQC) to Origin"
      published: null
      accessed: "2026-12-03"
      quote: "Post Quantum Cryptography (PQC) to Origin is disabled by default."
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Akamai documents origin certificate verification and separately configurable edge authentication. It lists origin PQ key exchange and classical FIPS cipher support, but the reviewed documents give no complete TLS 1.3 signature-scheme policy for custom origins.
  sources:
    - url: https://techdocs.akamai.com/delivery-mgr/docs/origin-authentication-methods
      title: Origin authentication methods
      published: null
      accessed: 2026-12-11
      quote: Origin SSL certificate verification does the reverse, proving your origin to the edge server.
    - url: https://techdocs.akamai.com/delivery-mgr-rules/docs/fips-mode-origin
      title: FIPS mode - origin
      published: null
      accessed: 2026-12-11
      quote: All current cipher profiles include at least one FIPS 140-3 validated cipher suite for ECDSA certificates, and one RSA certificate.
summary: Akamai can negotiate X25519MLKEM768 with an origin that offers it. The origin behavior and SNI must be enabled. Post-quantum origin authentication remains unverified.
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Akamai supplies the origin-facing TLS option. The customer enables it and configures the origin."
docs_url: "https://techdocs.akamai.com/property-mgr/docs/pqc-origin"
docs_title: "Post Quantum Cryptography (PQC) to Origin"
how_to_check: "Enable the origin behavior and SNI TLS extension, and offer X25519MLKEM768 on the origin."
effective: "Post Quantum Cryptography to Origin"
statements:
  - url: "https://techdocs.akamai.com/property-mgr/docs/pqc-origin"
    title: "Post Quantum Cryptography (PQC) to Origin"
    publisher: "Akamai"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "This behavior aligns with industry standards and turns on ML-KEM based hybrid key exchange by default when enabled."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://techdocs.akamai.com/property-mgr/docs/pqc-origin
    title: Post Quantum Cryptography (PQC) to Origin
    quote: Post Quantum Cryptography (PQC) to Origin is disabled by default.
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Edge to origin
    operation: tls
    plane: data
    applies_when: Standard or Enhanced TLS origin connection with a compatible origin.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        basis: primary
        source_refs:
          - tls-policy-1
        note: Add and enable the PQC to Origin behavior. Akamai ships it disabled by default.
        since_version: Post Quantum Cryptography to Origin
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Akamai can negotiate X25519MLKEM768 with an origin that offers it. The origin behavior and SNI must be enabled. Post-quantum origin authentication remains unverified.

## Official statements

- [Post Quantum Cryptography &#40;PQC&#41; to Origin](<https://techdocs.akamai.com/property-mgr/docs/pqc-origin>) · read 2026-12-03

## Official statements

- [Post Quantum Cryptography &#40;PQC&#41; to Origin](<https://techdocs.akamai.com/property-mgr/docs/pqc-origin>) · read 2026-12-03

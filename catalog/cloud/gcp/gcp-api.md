---
schema_version: 3
description: Google Front Ends accept client requests to supported Google Cloud APIs.
description_source: https://docs.cloud.google.com/swift/post-quantum-cryptography
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gcp-api"
name: "Google Cloud API TLS on supported Google Front Ends"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: ""
  sources:
    - url: https://docs.cloud.google.com/swift/post-quantum-cryptography
      title: Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation
      published: null
      accessed: 2026-12-03
      quote: Because Google Cloud endpoints support this group, the handshake selects it
    - url: https://docs.cloud.google.com/docs/security/overview/whitepaper
      title: Google security overview | Security | Google Cloud Documentation
      published: null
      accessed: 2026-12-09
      quote: the Google Front End (GFE), and our Application Layer Transport Security (ALTS) protocol using the ML-KEM (FIPS 203) algorithm
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Google Cloud documents hybrid negotiation on supported endpoints. Google’s connector documentation points to Google Trust Services for the endpoints it lists. That subset and the published issuance policy do not establish a signing policy across the API fleet.
  sources:
    - url: https://docs.cloud.google.com/swift/post-quantum-cryptography
      title: Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation
      published: null
      accessed: 2026-12-11
      quote: Google Cloud endpoints support this group
    - url: https://docs.cloud.google.com/sap/docs/bq-connector/latest/authentication-jwt-project-specific-sa
      title: Authenticate with JWT by using project-specific service accounts to multiple projects | SAP on Google Cloud | Google Cloud Documentation
      published: null
      accessed: 2026-12-11
      quote: For connecting to Google services, follow the Google Trust Services advice.
    - url: https://pki.goog/faq/
      title: Google Trust Services | FAQ and contact
      published: null
      accessed: 2026-12-11
      quote: Clients must be able to handle both RSA and ECDSA certificates.
summary: Supported Google Cloud API endpoints negotiate X25519MLKEM768 with compatible TLS 1.3 clients. Post-quantum certificate authentication remains unverified.
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
how_to_check: "Check the endpoint you use with a client that offers X25519MLKEM768 over TLS 1.3."
docs_url: "https://docs.cloud.google.com/swift/post-quantum-cryptography"
docs_title: "Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation"
statements:
  - url: "https://docs.cloud.google.com/swift/post-quantum-cryptography"
    title: "Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Because Google Cloud endpoints support this group, the handshake selects it, helping secure data in transit against retrospective decryption attacks."
headline_scope: tls
scope_sources:
  - url: https://docs.cloud.google.com/swift/post-quantum-cryptography
    title: Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation
    published: null
    accessed: 2026-12-03
    quote: Because Google Cloud endpoints support this group, the handshake selects it
    id: key-exchange-1
  - url: https://docs.cloud.google.com/docs/security/overview/whitepaper
    title: Google security overview | Security | Google Cloud Documentation
    published: null
    accessed: 2026-12-09
    quote: the Google Front End (GFE), and our Application Layer Transport Security (ALTS) protocol using the ML-KEM (FIPS 203) algorithm
    id: key-exchange-2
scopes:
  - id: tls
    label: Documented Google Cloud API HTTPS
    operation: tls
    plane: data
    applies_when: Supported Google Cloud API endpoints negotiate X25519MLKEM768 with compatible TLS 1.3 clients. Post-quantum certificate authentication remains unverified.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: Offer X25519MLKEM768 over TLS 1.3 and check the endpoint used by the client.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Supported Google Cloud API endpoints negotiate X25519MLKEM768 with compatible TLS 1.3 clients. Post-quantum certificate authentication remains unverified.

## Official statements

- [Post-quantum cryptography &#40;PQC&#41; support &#124; Swift &#124; Google Cloud Documentation](<https://docs.cloud.google.com/swift/post-quantum-cryptography>) · read 2026-12-03

## Official statements

- [Post-quantum cryptography &#40;PQC&#41; support &#124; Swift &#124; Google Cloud Documentation](<https://docs.cloud.google.com/swift/post-quantum-cryptography>) · read 2026-12-03

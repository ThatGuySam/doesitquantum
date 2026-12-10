---
schema_version: 3
description: Google Cloud Certificate Authority Service creates and manages private certificate authorities.
description_source: https://docs.cloud.google.com/certificate-authority-service/docs/choosing-key-algorithm
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gcp-cas"
name: "Certificate Authority Service CA signing keys"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://docs.cloud.google.com/certificate-authority-service/docs/choosing-key-algorithm"
      title: "Configure a CA signing key | Certificate Authority Service | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "asymmetric signing operations suitable for CAs"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/certificate-authority-service/docs/choosing-key-algorithm"
      title: "Configure a CA signing key | Certificate Authority Service | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "two families of algorithms for asymmetric signing operations suitable for CAs: RSA and ECDSA."
summary: "Use the CA Service signing-key list when choosing a private CA."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "You choose the signing algorithm and key size. Google manages the lifecycle of Google-owned keys."
docs_url: "https://docs.cloud.google.com/certificate-authority-service/docs/choosing-key-algorithm"
docs_title: "Configure a CA signing key | Certificate Authority Service | Google Cloud Documentation"
how_to_check: "Use the CA Service signing-key list when choosing a private CA."
statements:
  - url: "https://docs.cloud.google.com/certificate-authority-service/docs/choosing-key-algorithm"
    title: "Configure a CA signing key | Certificate Authority Service | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Cloud KMS supports two families of algorithms for asymmetric signing operations suitable for CAs: RSA and ECDSA."
headline_scope: certificate-signing
scope_sources:
  - url: https://docs.cloud.google.com/certificate-authority-service/docs/choosing-key-algorithm
    title: Configure a CA signing key | Certificate Authority Service | Google Cloud Documentation
    published: null
    accessed: '2026-12-03'
    quote: asymmetric signing operations suitable for CAs
    id: key-exchange-1
  - url: https://docs.cloud.google.com/certificate-authority-service/docs/choosing-key-algorithm
    title: Configure a CA signing key | Certificate Authority Service | Google Cloud Documentation
    published: null
    accessed: '2026-12-03'
    quote: 'two families of algorithms for asymmetric signing operations suitable for CAs: RSA and ECDSA.'
    id: signatures-1
scopes:
  - id: certificate-signing
    label: CA Service certificate signing
    operation: certificate-signing
    plane: data
    applies_when: Use the CA Service signing-key list when choosing a private CA.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: not-applicable
        note: This entry covers only the named cryptographic operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: Use the CA Service signing-key list when choosing a private CA.
        basis: primary
        since_version: null
        algorithm: RSA / ECDSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Use the CA Service signing-key list when choosing a private CA.

## Official statements

- [Configure a CA signing key &#124; Certificate Authority Service &#124; Google Cloud Documentation](<https://docs.cloud.google.com/certificate-authority-service/docs/choosing-key-algorithm>) · read 2026-12-03

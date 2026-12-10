---
schema_version: 3
description: AWS Private CA issues and manages private certificates for organizations.
description_source: https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-private-ca"
name: "AWS Private CA certificate issuance"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/"
      title: "AWS Private CA now supports post-quantum digital certificates - AWS"
      published: "2025-11-10"
      accessed: "2026-12-03"
      quote: "create certificate authorities (CAs) and issue certificates"
signatures:
  status: "pq-opt-in"
  since_version: "2025-11-10"
  algorithm: "ML-DSA"
  note: ""
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/"
      title: "AWS Private CA now supports post-quantum digital certificates - AWS"
      published: "2025-11-10"
      accessed: "2026-12-03"
      quote: "issue certificates that use Module Lattice-based Digital Signature Algorithm (ML-DSA)"
summary: "Create an ML-DSA private CA and provision trust in every relying party."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/"
docs_title: "AWS Private CA now supports post-quantum digital certificates - AWS"
how_to_check: "Create an ML-DSA private CA and provision trust in every relying party."
statements:
  - url: "https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/"
    title: "AWS Private CA now supports post-quantum digital certificates - AWS"
    publisher: "Amazon Web Services"
    published: "2025-11-10"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "With this feature, you can now test ML-DSA in your environment for certificate issuance, identity verification, and code signing."
headline_scope: certificate-signing
scope_sources:
  - url: https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/
    title: AWS Private CA now supports post-quantum digital certificates - AWS
    published: '2025-11-10'
    accessed: '2026-12-03'
    quote: create certificate authorities (CAs) and issue certificates
    id: key-exchange-1
  - url: https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/
    title: AWS Private CA now supports post-quantum digital certificates - AWS
    published: '2025-11-10'
    accessed: '2026-12-03'
    quote: issue certificates that use Module Lattice-based Digital Signature Algorithm (ML-DSA)
    id: signatures-1
scopes:
  - id: certificate-signing
    label: Private CA certificate issuance
    operation: certificate-signing
    plane: data
    applies_when: Create an ML-DSA private CA and provision trust in every relying party.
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
        status: pq-opt-in
        note: Create an ML-DSA private CA and provision trust in every relying party.
        basis: primary
        since_version: '2025-11-10'
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Create an ML-DSA private CA and provision trust in every relying party.

## Official statements

- [AWS Private CA now supports post-quantum digital certificates - AWS](<https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/>) · 2025-11-10

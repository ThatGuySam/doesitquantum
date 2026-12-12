---
schema_version: 3
description: AWS service APIs let clients manage resources and make service requests.
description_source: https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-api"
name: "Service API TLS (KMS, ACM and Secrets Manager)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Hybrid ECDH + ML-KEM"
  note: "Earlier catalog scope and release details include 2025-04-07."
  sources:
    - url: "https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/"
      title: "ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager | AWS Security Blog"
      published: "2025-04-07"
      accessed: "2026-12-03"
      quote: "AWS service HTTPS endpoints will be responsible for selecting ML-KEM when offered by clients."
    - url: "https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html"
      title: "Using hybrid post-quantum TLS with AWS KMS"
      published: null
      accessed: "2026-12-03"
      quote: "this field shows a hybrid algorithm such as X25519MLKEM768."
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: AWS distinguishes KMS, ACM and Secrets Manager hybrid key exchange from the future session authentication migration. The reviewed sources give no signature list for those three API TLS endpoints. Customer signing keys are a separate operation.
  sources:
    - url: https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html
      title: Using hybrid post-quantum TLS with AWS KMS - AWS Key Management ServiceUsing hybrid post-quantum TLS with AWS KMS - AWS Key Management Service
      published: null
      accessed: 2026-12-11
    - url: https://aws.amazon.com/security/post-quantum-cryptography/
      title: Post-Quantum Cryptography - Amazon Web Services
      published: null
      accessed: 2026-12-11
      quote: we will upgrade session authentication to use PQC
summary: Supported AWS API endpoints negotiate hybrid ML-KEM with compatible clients. Coverage varies by service, region and FIPS endpoint. Session authentication is a separate question.
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
effective: "2025-04-07"
check:
  - kind: "tls"
    host: "kms.us-east-1.amazonaws.com"
    port: 443
how_to_check: "Check the AWS readiness table for your service, region and FIPS endpoint. Use an ML-KEM-capable client."
docs_url: "https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/"
docs_title: "ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager | AWS Security Blog"
statements:
  - url: "https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/"
    title: "Accelerating the adoption of post-quantum cryptography | Amazon Web Services"
    publisher: "Amazon Web Services"
    published: "2026-12-02"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "We’ve already migrated a significant majority of our API endpoints to support post-quantum cryptography and are accelerating our plans to complete this migration."
  - url: "https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/"
    title: "ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager | Amazon Web Services"
    publisher: "Amazon Web Services"
    published: "2025-04-07"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Amazon Web Services (AWS) is excited to announce that the latest hybrid post-quantum key agreement standards for TLS have been deployed to three AWS services."
headline_scope: tls
scope_sources:
  - url: https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/
    title: ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager | AWS Security Blog
    published: '2025-04-07'
    accessed: '2026-12-03'
    quote: AWS service HTTPS endpoints will be responsible for selecting ML-KEM when offered by clients.
    id: key-exchange-1
scopes:
  - id: tls
    label: Documented service HTTPS endpoints
    operation: tls
    plane: data
    applies_when: AWS HTTPS endpoints identified in the readiness table, with a client offering ML-KEM. Check region and FIPS scope.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: AWS HTTPS endpoints identified in the readiness table, with a client offering ML-KEM. Check region and FIPS scope.
        basis: primary
        since_version: '2025-04-07'
        algorithm: Hybrid ECDH + ML-KEM
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Supported AWS API endpoints negotiate hybrid ML-KEM with compatible clients. Coverage varies by service, region and FIPS endpoint. Session authentication is a separate question.

## Official statements

- [Accelerating the adoption of post-quantum cryptography &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/>) · 2026-12-02
- [ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/>) · 2025-04-07

## Official statements

- [Accelerating the adoption of post-quantum cryptography &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/>) · 2026-12-02
- [ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/>) · 2025-04-07

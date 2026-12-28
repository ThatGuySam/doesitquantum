---
schema_version: 3
description: AWS Key Management Service holds keys used to establish shared secrets.
description_source: https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-kms-kem"
name: "KMS key encapsulation"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [setting]
  since_version: "2026-10-26"
  algorithm: "ML-KEM-512/768/1024"
  note: "The launch excludes the UAE, Bahrain and China Regions."
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum/"
      title: "AWS Key Management Service now supports ML-KEM for post-quantum key encapsulation - AWS"
      published: "2026-10-26"
      accessed: "2026-12-03"
      quote: "KMS supports all three ML-KEM key specs defined in NIST FIPS 203"
    - url: "https://raw.githubusercontent.com/boto/botocore/a1a37e61ef9a4226b844441df81215ffb07c59ff/botocore/data/kms/2014-11-01/service-2.json"
      title: "AWS KMS CreateKey key usage for ML-KEM"
      published: null
      accessed: "2026-12-28"
      quote: "For asymmetric KMS keys with ML-KEM key pairs, specify <code>ENCAPSULATE_DECAPSULATE</code>."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum/"
      title: "AWS Key Management Service now supports ML-KEM for post-quantum key encapsulation - AWS"
      published: "2026-10-26"
      accessed: "2026-12-03"
      quote: "The Encapsulate API uses the public key to produce a random 32-byte shared secret"
summary: "Create an ML-KEM key and use Encapsulate and Decapsulate in a supported region."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum/"
docs_title: "AWS Key Management Service now supports ML-KEM for post-quantum key encapsulation - AWS"
how_to_check: "Create an ML-KEM key and use Encapsulate and Decapsulate in a supported region."
effective: "2026-10-26"
statements:
  - url: "https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum/"
    title: "AWS Key Management Service now supports ML-KEM for post-quantum key encapsulation - AWS"
    publisher: "Amazon Web Services"
    published: "2026-10-26"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "KMS supports all three ML-KEM key specs defined in NIST FIPS 203: ML-KEM-512, ML-KEM-768, and ML-KEM-1024."
headline_scope: kem
scope_sources:
  - url: https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum/
    title: AWS Key Management Service now supports ML-KEM for post-quantum key encapsulation - AWS
    published: '2026-10-26'
    accessed: '2026-12-03'
    quote: KMS supports all three ML-KEM key specs defined in NIST FIPS 203
    id: key-exchange-1
  - url: https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum/
    title: AWS Key Management Service now supports ML-KEM for post-quantum key encapsulation - AWS
    published: '2026-10-26'
    accessed: '2026-12-03'
    quote: The Encapsulate API uses the public key to produce a random 32-byte shared secret
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/boto/botocore/a1a37e61ef9a4226b844441df81215ffb07c59ff/botocore/data/kms/2014-11-01/service-2.json"
    title: "AWS KMS CreateKey key usage for ML-KEM"
    published: null
    accessed: "2026-12-28"
    quote: "For asymmetric KMS keys with ML-KEM key pairs, specify <code>ENCAPSULATE_DECAPSULATE</code>."
scopes:
  - id: kem
    label: Managed ML-KEM operation
    operation: kem
    plane: data
    applies_when: Select an ML-KEM KMS key and call the KEM API in a supported region.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: The launch excludes the UAE, Bahrain and China Regions.
        basis: primary
        since_version: '2026-10-26'
        algorithm: ML-KEM-512/768/1024
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: server
        capability: signatures
        status: not-applicable
        note: This entry covers only the named cryptographic operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Create an ML-KEM key and use Encapsulate and Decapsulate in a supported region.

## Official statements

- [AWS Key Management Service now supports ML-KEM for post-quantum key encapsulation - AWS](<https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum/>) · 2026-10-26

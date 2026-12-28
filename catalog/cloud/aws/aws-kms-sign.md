---
schema_version: 3
description: AWS Key Management Service holds keys and can generate digital signatures.
description_source: https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-kms-sign"
name: "KMS application signing"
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
    - url: "https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html"
      title: "Key spec reference - AWS Key Management Service"
      published: null
      accessed: "2026-12-03"
      quote: "The private key is used for signing data, while the public key is used for verifying the signature."
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: "2025-06-13"
  algorithm: "ML-DSA-44/65/87"
  note: ""
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2025/06/aws-kms-post-quantum-ml-dsa-digital-signatures/"
      title: "AWS KMS adds support for post-quantum ML-DSA digital signatures - AWS"
      published: "2025-06-13"
      accessed: "2026-12-03"
      quote: "AWS KMS adds support for post-quantum ML-DSA digital signatures"
    - url: "https://raw.githubusercontent.com/boto/botocore/a1a37e61ef9a4226b844441df81215ffb07c59ff/botocore/data/kms/2014-11-01/service-2.json"
      title: "AWS KMS CreateKey key usage for ML-DSA"
      published: null
      accessed: "2026-12-28"
      quote: "For asymmetric KMS keys with ML-DSA key pairs, specify <code>SIGN_VERIFY</code>."
summary: "Create an ML-DSA signing key and update verifiers before issuing production signatures."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html"
docs_title: "Key spec reference - AWS Key Management Service"
how_to_check: "Create an ML-DSA signing key and update verifiers before issuing production signatures."
statements:
  - url: "https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html"
    title: "Key spec reference - AWS Key Management Service"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "AWS KMS supports the ML_DSA_SHAKE_256 signing algorithm for all of the ML-DSA key specs."
headline_scope: kms-sign
scope_sources:
  - id: kms-mldsa
    url: https://aws.amazon.com/about-aws/whats-new/2025/06/aws-kms-post-quantum-ml-dsa-digital-signatures/
    title: AWS · KMS ML-DSA signing
    quote: AWS KMS adds support for post-quantum ML-DSA digital signatures
    published: null
    accessed: 2026-12-03
  - id: kms-key-spec
    url: https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html
    title: AWS KMS · ML-DSA key specification
    quote: The private key is used for signing data, while the public key is used for verifying the signature.
    published: null
    accessed: 2026-12-03
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/boto/botocore/a1a37e61ef9a4226b844441df81215ffb07c59ff/botocore/data/kms/2014-11-01/service-2.json"
    title: "AWS KMS CreateKey key usage for ML-DSA"
    published: null
    accessed: "2026-12-28"
    quote: "For asymmetric KMS keys with ML-DSA key pairs, specify <code>SIGN_VERIFY</code>."
scopes:
  - id: kms-sign
    label: KMS Sign operation
    operation: signing
    plane: data
    applies_when: AWS KMS performs Sign with an ML-DSA key.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - kms-mldsa
      - kms-key-spec
    claims:
      - role: server
        capability: signatures
        status: pq-opt-in
        basis: primary
        source_refs:
          - kms-mldsa
          - kms-key-spec
          - signatures-setup
        note: Select a matching ML-DSA key to use post-quantum signing in KMS.
        since_version: 2025-06-13
        algorithm: ML-DSA-44/65/87
      - role: server
        capability: key_exchange
        status: not-applicable
        basis: primary
        source_refs:
          - kms-key-spec
        note: This operation signs data. HTTPS transport is a separate scope.
        since_version: null
        algorithm: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Create an ML-DSA signing key and update verifiers before issuing production signatures.

## Official statements

- [Key spec reference - AWS Key Management Service](<https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html>) · read 2026-12-03

---
schema_version: 1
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
  since_version: "2025-06-13"
  algorithm: "ML-DSA-44/65/87"
  note: ""
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2025/06/aws-kms-post-quantum-ml-dsa-digital-signatures/"
      title: "AWS KMS adds support for post-quantum ML-DSA digital signatures - AWS"
      published: "2025-06-13"
      accessed: "2026-12-03"
      quote: "AWS KMS adds support for post-quantum ML-DSA digital signatures"
summary: "Create an ML-DSA signing key and update verifiers before issuing production signatures."
last_verified: "2026-12-03"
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
---

Create an ML-DSA signing key and update verifiers before issuing production signatures.

## Official statements

- [Key spec reference - AWS Key Management Service](<https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html>) · read 2026-12-03

---
schema_version: 1
id: "aws-api"
name: "Service API TLS (KMS, ACM and Secrets Manager)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2025-04-07"
  algorithm: "Hybrid ECDH + ML-KEM"
  note: ""
  sources:
    - url: "https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/"
      title: "ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager | AWS Security Blog"
      published: "2025-04-07"
      accessed: "2026-12-03"
      quote: "AWS service HTTPS endpoints will be responsible for selecting ML-KEM when offered by clients."
    - url: "https://kms.us-east-1.amazonaws.com/"
      title: "observed handshake"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Negotiated TLS1.3 group: X25519MLKEM768"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The sampled peer authenticated classically. Other signing algorithms were not established."
  sources:
    - url: "https://kms.us-east-1.amazonaws.com/"
      title: "observed handshake"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Signature type: rsa_pss_rsae_sha256"
summary: "Use a hybrid-capable client and check the AWS readiness table for the service, region and FIPS endpoint."
last_verified: "2026-12-03"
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
---

Use a hybrid-capable client and check the AWS readiness table for the service, region and FIPS endpoint.

## Official statements

- [Accelerating the adoption of post-quantum cryptography &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/>) · 2026-12-02
- [ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/>) · 2025-04-07

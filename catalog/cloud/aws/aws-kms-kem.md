---
schema_version: 1
id: "aws-kms-kem"
name: "KMS key encapsulation"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "2026-10-26"
  algorithm: "ML-KEM-512/768/1024"
  note: "The launch excludes the UAE, Bahrain and China Regions."
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum/"
      title: "AWS Key Management Service now supports ML-KEM for post-quantum key encapsulation - AWS"
      published: "2026-10-26"
      accessed: "2026-12-03"
      quote: "KMS supports all three ML-KEM key specs defined in NIST FIPS 203"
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
last_verified: "2026-12-03"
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
---

Create an ML-KEM key and use Encapsulate and Decapsulate in a supported region.

## Official statements

- [AWS Key Management Service now supports ML-KEM for post-quantum key encapsulation - AWS](<https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum/>) · 2026-10-26

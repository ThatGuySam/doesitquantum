---
schema_version: 1
id: "gcp-kms-sign"
name: "Cloud KMS application signing"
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
    - url: "https://docs.cloud.google.com/kms/docs/release-notes"
      title: "Cloud KMS release notes | Cloud Key Management Service | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "PQC) signing algorithms in General Availability"
signatures:
  status: "pq-opt-in"
  since_version: "GA 2026-07-16"
  algorithm: "ML-DSA-44/65/87 or SLH-DSA-SHA2-128s"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/kms/docs/digital-signatures"
      title: "Digital signatures | Cloud Key Management Service | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA-44, ML-DSA-65, ML-DSA-87 (or their external-μ variants) and SLH-DSA-SHA2-128s"
summary: "Create a PQ signing key and update consumers to verify the chosen algorithm."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "customer-configured"
docs_url: "https://docs.cloud.google.com/kms/docs/release-notes"
docs_title: "Cloud KMS release notes | Cloud Key Management Service | Google Cloud Documentation"
how_to_check: "Create a PQ signing key and update consumers to verify the chosen algorithm."
---

Create a PQ signing key and update consumers to verify the chosen algorithm.

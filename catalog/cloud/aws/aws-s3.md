---
schema_version: 1
id: "aws-s3"
name: "S3 regional, S3 Tables and S3 Express One Zone"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2025-11-19"
  algorithm: "Hybrid ML-KEM"
  note: ""
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2025/11/s3-post-quantum-tls-key-exchange-endpoints/"
      title: "Amazon S3 now supports post-quantum TLS key exchange on S3 endpoints - AWS"
      published: "2025-11-19"
      accessed: "2026-12-03"
      quote: "available for all clients configured to use the ML-KEM key exchange algorithm"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Upgrade the client used for data uploads and downloads on these endpoints."
last_verified: "2026-12-03"
confidence: "primary"
---

Upgrade the client used for data uploads and downloads on these endpoints.

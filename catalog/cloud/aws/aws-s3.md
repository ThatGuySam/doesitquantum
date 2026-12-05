---
schema_version: 3
description: Amazon S3 stores and retrieves objects over a network.
description_source: https://aws.amazon.com/about-aws/whats-new/2025/11/s3-post-quantum-tls-key-exchange-endpoints/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-s3"
name: "S3 regional, S3 Tables and S3 Express One Zone"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Hybrid ML-KEM"
  note: "Earlier catalog scope and release details include 2025-11-19."
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2025/11/s3-post-quantum-tls-key-exchange-endpoints/"
      title: "Amazon S3 now supports post-quantum TLS key exchange on S3 endpoints - AWS"
      published: "2025-11-19"
      accessed: "2026-12-03"
      quote: "available for all clients configured to use the ML-KEM key exchange algorithm"
    - url: "https://docs.aws.amazon.com/general/latest/gr/s3.html"
      title: "Amazon S3 endpoints and quotas"
      published: null
      accessed: "2026-12-03"
      quote: "s3tables.us-east-2.amazonaws.com"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Upgrade the client used for data uploads and downloads on these endpoints."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
effective: "2025-11-19"
how_to_check: "Verify the client offers ML-KEM and uses a documented regional S3, S3 Tables or S3 Express One Zone endpoint."
docs_url: "https://aws.amazon.com/about-aws/whats-new/2025/11/s3-post-quantum-tls-key-exchange-endpoints/"
docs_title: "Amazon S3 now supports post-quantum TLS key exchange on S3 endpoints - AWS"
check:
  - kind: "tls"
    host: "s3tables.us-east-2.amazonaws.com"
    port: 443
statements:
  - url: "https://aws.amazon.com/about-aws/whats-new/2025/11/s3-post-quantum-tls-key-exchange-endpoints/"
    title: "Amazon S3 now supports post-quantum TLS key exchange on S3 endpoints - AWS"
    publisher: "Amazon Web Services"
    published: "2025-11-19"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Post-quantum TLS key exchange for Amazon S3 is available for all clients configured to use the ML-KEM key exchange algorithm, where you receive the benefits of the post-quantum TLS key exchange."
headline_scope: tls
scope_sources:
  - url: https://aws.amazon.com/about-aws/whats-new/2025/11/s3-post-quantum-tls-key-exchange-endpoints/
    title: Amazon S3 now supports post-quantum TLS key exchange on S3 endpoints - AWS
    published: '2025-11-19'
    accessed: '2026-12-03'
    quote: available for all clients configured to use the ML-KEM key exchange algorithm
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/general/latest/gr/s3.html
    title: Amazon S3 endpoints and quotas
    published: null
    accessed: '2026-12-03'
    quote: s3tables.us-east-2.amazonaws.com
    id: key-exchange-2
scopes:
  - id: tls
    label: S3 endpoint HTTPS
    operation: tls
    plane: data
    applies_when: The documented S3 public endpoint set, when a client offers the hybrid group.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: The documented S3 public endpoint set, when a client offers the hybrid group.
        basis: primary
        since_version: '2025-11-19'
        algorithm: Hybrid ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Upgrade the client used for data uploads and downloads on these endpoints.

## Official statements

- [Amazon S3 now supports post-quantum TLS key exchange on S3 endpoints - AWS](<https://aws.amazon.com/about-aws/whats-new/2025/11/s3-post-quantum-tls-key-exchange-endpoints/>) · 2025-11-19

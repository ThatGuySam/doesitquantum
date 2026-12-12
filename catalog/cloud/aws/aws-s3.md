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
name: Amazon S3
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: Hybrid ML-KEM
  note: Regional S3, S3 Tables and S3 Express One Zone endpoints added hybrid ML-KEM on 2025-11-19. On 2026-11-17 AWS extended PQ-TLS key exchange to S3 Vectors and AWS PrivateLink for S3 interface endpoints, which negotiate it automatically with ML-KEM-capable clients.
  sources:
    - url: https://aws.amazon.com/about-aws/whats-new/2025/11/s3-post-quantum-tls-key-exchange-endpoints/
      title: Amazon S3 now supports post-quantum TLS key exchange on S3 endpoints - AWS
      published: 2025-11-19
      accessed: 2026-12-03
      quote: available for all clients configured to use the ML-KEM key exchange algorithm
    - url: https://docs.aws.amazon.com/general/latest/gr/s3.html
      title: Amazon S3 endpoints and quotas
      published: null
      accessed: 2026-12-03
      quote: s3tables.us-east-2.amazonaws.com
    - url: https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-post-quantum-tls-key-exchange-support/
      title: Amazon S3 adds post-quantum TLS key exchange support to additional S3 endpoints - AWS
      published: 2026-11-17
      accessed: 2026-12-09
      quote: Amazon S3 adds post-quantum TLS (PQ-TLS) key exchange support to S3 Vectors and AWS PrivateLink for Amazon S3 interface endpoints.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The S3 guide describes hybrid protection in transit. AWS describes session authentication as a separate migration, but the reviewed sources give no certificate key or TLS signature scheme policy for the assessed S3 endpoints.
  sources:
    - url: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryptionInTransit.PQ-TLS.html
      title: Using hybrid post-quantum TLS with Amazon S3 - Amazon Simple Storage ServiceUsing hybrid post-quantum TLS with Amazon S3 - Amazon Simple Storage Service
      published: null
      accessed: 2026-12-11
    - url: https://aws.amazon.com/security/post-quantum-cryptography/
      title: Post-Quantum Cryptography - Amazon Web Services
      published: null
      accessed: 2026-12-11
      quote: we will upgrade session authentication to use PQC
summary: Amazon S3 negotiates hybrid ML-KEM with compatible clients on regional S3, S3 Tables, S3 Express One Zone, S3 Vectors, and AWS PrivateLink for Amazon S3 interface endpoints.
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
effective: "2025-11-19"
how_to_check: "Verify the client offers ML-KEM and uses a documented regional S3, S3 Tables, S3 Express One Zone, S3 Vectors or PrivateLink for S3 interface endpoint."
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
    published: 2025-11-19
    accessed: 2026-12-03
    quote: available for all clients configured to use the ML-KEM key exchange algorithm
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/general/latest/gr/s3.html
    title: Amazon S3 endpoints and quotas
    published: null
    accessed: 2026-12-03
    quote: s3tables.us-east-2.amazonaws.com
    id: key-exchange-2
  - url: https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-post-quantum-tls-key-exchange-support/
    title: Amazon S3 adds post-quantum TLS key exchange support to additional S3 endpoints - AWS
    published: 2026-11-17
    accessed: 2026-12-09
    quote: Amazon S3 adds post-quantum TLS (PQ-TLS) key exchange support to S3 Vectors and AWS PrivateLink for Amazon S3 interface endpoints.
    id: s3-vectors-privatelink
scopes:
  - id: tls
    label: S3 endpoint HTTPS
    operation: tls
    plane: data
    applies_when: HTTPS to regional S3, S3 Tables, S3 Express One Zone, S3 Vectors, or AWS PrivateLink for Amazon S3 interface endpoints when the client offers a compatible ML-KEM hybrid group.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - s3-vectors-privatelink
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: Hybrid ML-KEM is on by default on the listed endpoints for compatible clients. S3 Vectors and PrivateLink for S3 support began on 2026-11-17.
        basis: primary
        since_version: 2025-11-19
        algorithm: Hybrid ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - s3-vectors-privatelink
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Amazon S3 negotiates hybrid ML-KEM with compatible clients on regional S3, S3 Tables, S3 Express One Zone, S3 Vectors, and AWS PrivateLink for Amazon S3 interface endpoints.

## Official statements

- [Amazon S3 now supports post-quantum TLS key exchange on S3 endpoints - AWS](<https://aws.amazon.com/about-aws/whats-new/2025/11/s3-post-quantum-tls-key-exchange-endpoints/>) · 2025-11-19

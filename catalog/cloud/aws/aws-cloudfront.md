---
schema_version: 3
description: CloudFront caches and delivers content through the AWS edge network.
description_source: https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-cloudfront"
name: "CloudFront viewer TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Earlier catalog scope and release details include 2025-09-05."
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/"
      title: "Amazon CloudFront launches TLS security policy with post-quantum support - AWS"
      published: "2025-09-05"
      accessed: "2026-12-03"
      quote: "PQC support is available on all existing security policies by default, requiring no customer configuration."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html"
      title: "Requirements for using SSL/TLS certificates with CloudFront - Amazon CloudFront"
      published: null
      accessed: "2026-12-03"
      quote: "CloudFront supports HTTPS connections to both viewers and origins using RSA and ECDSA certificates."
summary: "Use TLS 1.3 and offer a supported hybrid group on the viewer connection."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
applies_to: "new-and-existing"
effective: "2025-09-05"
how_to_check: "Check the viewer connection with a TLS 1.3 client that offers a supported hybrid group."
docs_url: "https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/"
docs_title: "Amazon CloudFront launches TLS security policy with post-quantum support - AWS"
statements:
  - url: "https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/"
    title: "Amazon CloudFront launches TLS security policy with post-quantum support - AWS"
    publisher: "Amazon Web Services"
    published: "2025-09-05"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "PQC support is available on all existing security policies by default, requiring no customer configuration."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/
    title: Amazon CloudFront launches TLS security policy with post-quantum support - AWS
    quote: PQC support is available on all existing security policies by default, requiring no customer configuration.
    published: 2025-09-05
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Viewer HTTPS
    operation: tls
    plane: data
    applies_when: CloudFront terminates viewer TLS with a compatible client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - tls-policy-1
        note: CloudFront enables PQ key exchange on its viewer-facing security policies without a customer setting.
        since_version: 2025-09-05
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Use TLS 1.3 and offer a supported hybrid group on the viewer connection.

## Official statements

- [Amazon CloudFront launches TLS security policy with post-quantum support - AWS](<https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/>) · 2025-09-05

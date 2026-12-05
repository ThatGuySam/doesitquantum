---
schema_version: 3
description: CloudFront fetches content from a custom HTTPS origin server.
description_source: https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-origin"
name: "CloudFront to custom HTTPS origin"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
      title: "Support for Post-Quantum Confidentiality | AWS"
      published: null
      accessed: "2026-12-03"
      quote: "For connections to origin servers, support is coming soon."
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
summary: "Treat the origin connection as classical when assessing a CloudFront distribution."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "shared"
responsibility_note: "AWS manages the edge side of origin TLS. You operate the origin."
how_to_check: "Read the CloudFront origin row in the AWS support table separately from viewer TLS."
docs_url: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
docs_title: "Support for Post-Quantum Confidentiality | AWS"
statements:
  - url: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
    title: "Support for Post-Quantum Confidentiality | Amazon Web Services (AWS)"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "status"
    quote: "For connections to origin servers, support is coming soon."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/
    title: Support for Post-Quantum Confidentiality | AWS
    quote: For connections to origin servers, support is coming soon.
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Edge to custom origin
    operation: tls
    plane: data
    applies_when: CloudFront initiates HTTPS to a custom origin.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        basis: primary
        source_refs:
          - tls-policy-1
        note: AWS lists post-quantum key exchange on this leg as forthcoming.
        since_version: null
        algorithm: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Treat the origin connection as classical when assessing a CloudFront distribution.

## Official statements

- [Support for Post-Quantum Confidentiality &#124; Amazon Web Services &#40;AWS&#41;](<https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/>) · read 2026-12-03

---
schema_version: 3
description: The AWS CLI manages AWS services from a terminal.
description_source: https://github.com/aws/aws-cli
latest_known_version: 2.43.6
latest_known_version_source: https://raw.githubusercontent.com/aws/aws-cli/v2/CHANGELOG.rst
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "aws-cli"
name: "AWS CLI v2 on Linux"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "2.34.54"
  algorithm: "Hybrid ML-KEM"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html"
      title: "Enabling hybrid post-quantum TLS - AWS SDKs and Tools"
      published: null
      accessed: "2026-12-03"
      quote: "PQ TLS is enabled and preferred by default for that and subsequent versions on Linux."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Upgrade the Linux CLI to 2.34.54 or later and check the destination endpoint."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html"
docs_title: "Enabling hybrid post-quantum TLS - AWS SDKs and Tools"
how_to_check: "Upgrade the Linux CLI to 2.34.54 or later and check the destination endpoint."
effective: "2.34.54"
statements:
  - url: "https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html"
    title: "Enabling hybrid post-quantum TLS - AWS SDKs and Tools"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "As of v2.34.54, the AWS CLI installer for Linux bundles OpenSSL 3.5.6, so PQ TLS is enabled and preferred by default for that and subsequent versions on Linux."
headline_scope: tls
scope_sources:
  - url: https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html
    title: Enabling hybrid post-quantum TLS - AWS SDKs and Tools
    published: null
    accessed: '2026-12-03'
    quote: PQ TLS is enabled and preferred by default for that and subsequent versions on Linux.
    id: key-exchange-1
scopes:
  - id: tls
    label: Linux CLI outbound HTTPS
    operation: tls
    plane: data
    applies_when: AWS CLI 2.34.54 or later on Linux, connecting to a supported AWS endpoint.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: AWS CLI 2.34.54 or later on Linux, connecting to a supported AWS endpoint.
        basis: primary
        since_version: 2.34.54
        algorithm: Hybrid ML-KEM
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Upgrade the Linux CLI to 2.34.54 or later and check the destination endpoint.

## Official statements

- [Enabling hybrid post-quantum TLS - AWS SDKs and Tools](<https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html>) · read 2026-12-03

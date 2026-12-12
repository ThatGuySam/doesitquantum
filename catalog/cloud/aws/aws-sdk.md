---
schema_version: 3
description: The AWS SDKs let applications call AWS services from several programming languages.
description_source: https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "aws-sdk"
name: "AWS SDK for Go, Java, Node.js and Boto3"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Hybrid ML-KEM"
  note: "Earlier catalog scope and release details include Go 1.24."
  sources:
    - url: "https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html"
      title: "Enabling hybrid post-quantum TLS - AWS SDKs and Tools"
      published: null
      accessed: "2026-12-03"
      quote: "Golang supports and prefers PQ TLS as of v1.24"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: AWS documents hybrid key exchange across Go, Java, Node.js and Python runtime versions. Go 1.27 added TLS 1.3 ML-DSA capability, but the other runtime defaults and AWS endpoint signature policy need separate evidence.
  sources:
    - url: https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html
      title: Enabling hybrid post-quantum TLS - AWS SDKs and ToolsEnabling hybrid post-quantum TLS - AWS SDKs and Tools
      published: null
      accessed: 2026-12-11
    - url: https://go.dev/doc/go1.27
      title: Go 1.27 Release Notes - The Go Programming Language
      published: null
      accessed: 2026-12-11
      quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
    - url: https://aws.amazon.com/security/post-quantum-cryptography/
      title: Post-Quantum Cryptography - Amazon Web Services
      published: null
      accessed: 2026-12-11
      quote: we will upgrade session authentication to use PQC
summary: AWS SDKs can offer hybrid ML-KEM by default on supported runtimes. The language runtime and service endpoint determine the result. This does not establish post-quantum authentication.
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html"
docs_title: "Enabling hybrid post-quantum TLS - AWS SDKs and Tools"
how_to_check: "Use Go 1.24+, JDK 27+, Node 22.20 or 24.9+ on those release lines, or Python linked to PQ-capable OpenSSL."
effective: "Go 1.24"
statements:
  - url: "https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html"
    title: "Enabling hybrid post-quantum TLS - AWS SDKs and Tools"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "JDK27 supports and prefers PQ TLS, so AWS SDK for Java V1 or V2 default clients run on that version (or later) support PQ TLS out of the box."
headline_scope: tls
scope_sources:
  - url: https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html
    title: Enabling hybrid post-quantum TLS - AWS SDKs and Tools
    published: null
    accessed: '2026-12-03'
    quote: Golang supports and prefers PQ TLS as of v1.24
    id: key-exchange-1
scopes:
  - id: tls
    label: Go SDK outbound HTTPS
    operation: tls
    plane: data
    applies_when: AWS SDK for Go on Go 1.24 or later with the stock Go TLS configuration and a compatible endpoint.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: AWS SDK for Go on Go 1.24 or later with the stock Go TLS configuration and a compatible endpoint.
        basis: primary
        since_version: Go 1.24
        algorithm: Hybrid ML-KEM
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: go
        target: runtime/go
        version_constraint: Go 1.24 or later
        applies_when: AWS SDK for Go on Go 1.24 or later with the stock Go TLS configuration and a compatible endpoint.
        feature: Go TLS hybrid key exchange
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: The Go runtime supplies the named TLS group. Review the deployed runtime and configuration.
---

AWS SDKs can offer hybrid ML-KEM by default on supported runtimes. The language runtime and service endpoint determine the result. This does not establish post-quantum authentication.

## Official statements

- [Enabling hybrid post-quantum TLS - AWS SDKs and Tools](<https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html>) · read 2026-12-03

## Official statements

- [Enabling hybrid post-quantum TLS - AWS SDKs and Tools](<https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html>) · read 2026-12-03

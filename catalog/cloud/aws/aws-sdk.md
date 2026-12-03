---
schema_version: 1
id: "aws-sdk"
name: "AWS SDK for Go, Java, Node.js and Boto3"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "Go 1.24"
  algorithm: "Hybrid ML-KEM"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html"
      title: "Enabling hybrid post-quantum TLS - AWS SDKs and Tools"
      published: null
      accessed: "2026-12-03"
      quote: "Golang supports and prefers PQ TLS as of v1.24"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Use Go 1.24+, JDK 27+, Node 22.20 or 24.9+ on those release lines, or Python linked to PQ-capable OpenSSL."
last_verified: "2026-12-03"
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
---

Use Go 1.24+, JDK 27+, Node 22.20 or 24.9+ on those release lines, or Python linked to PQ-capable OpenSSL.

## Official statements

- [Enabling hybrid post-quantum TLS - AWS SDKs and Tools](<https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html>) · read 2026-12-03

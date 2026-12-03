---
schema_version: 1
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
last_verified: "2026-12-03"
confidence: "primary"
---

Upgrade the Linux CLI to 2.34.54 or later and check the destination endpoint.

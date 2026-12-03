---
schema_version: 1
id: "aws-internal"
name: "Internal service-to-service encryption"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "AWS describes phased migration without a fleet-wide internal default."
  sources:
    - url: "https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/"
      title: "AWS post-quantum cryptography migration plan | AWS Security Blog"
      published: null
      accessed: "2026-12-03"
      quote: "starting with systems that communicate over untrusted networks"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Request evidence for the specific managed service and internal connection."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "provider-managed"
docs_url: "https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/"
docs_title: "AWS post-quantum cryptography migration plan | AWS Security Blog"
how_to_check: "Request evidence for the specific managed service and internal connection."
statements:
  - url: "https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/"
    title: "AWS post-quantum cryptography migration plan | Amazon Web Services"
    publisher: "Amazon Web Services"
    published: "2024-12-05"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "This transition will happen in phases, starting with systems that communicate over untrusted networks such as the internet."
---

Request evidence for the specific managed service and internal connection.

## Official statements

- [AWS post-quantum cryptography migration plan &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/>) · 2024-12-05

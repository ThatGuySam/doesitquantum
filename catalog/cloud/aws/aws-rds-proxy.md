---
schema_version: 1
id: "aws-rds-proxy"
name: "RDS Proxy client TLS"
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
    - url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html"
      title: "RDS Proxy concepts and terminology - Amazon Relational Database Service"
      published: null
      accessed: "2026-12-03"
      quote: "RDS Proxy currently does not support hybrid post-quantum named groups."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Evaluate a direct database connection if hybrid key exchange is required."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
how_to_check: "Check whether your client connects through RDS Proxy or directly to the database."
docs_url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html"
docs_title: "RDS Proxy concepts and terminology - Amazon Relational Database Service"
statements:
  - url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html"
    title: "RDS Proxy concepts and terminology - Amazon Relational Database Service"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "RDS Proxy currently does not support hybrid post-quantum named groups."
---

Evaluate a direct database connection if hybrid key exchange is required.

## Official statements

- [RDS Proxy concepts and terminology - Amazon Relational Database Service](<https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html>) · read 2026-12-03

---
schema_version: 3
description: Amazon RDS Proxy pools application connections to managed databases.
description_source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
last_verified: "2026-12-09"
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
headline_scope: tls
scope_sources:
  - url: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html
    title: RDS Proxy concepts and terminology - Amazon Relational Database Service
    published: null
    accessed: '2026-12-03'
    quote: RDS Proxy currently does not support hybrid post-quantum named groups.
    id: key-exchange-1
scopes:
  - id: tls
    label: RDS Proxy database TLS listener
    operation: tls
    plane: data
    applies_when: The managed RDS Proxy endpoint and its published supported key exchange groups.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: not-pq
        note: The managed RDS Proxy endpoint and its published supported key exchange groups.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Evaluate a direct database connection if hybrid key exchange is required.

## Official statements

- [RDS Proxy concepts and terminology - Amazon Relational Database Service](<https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html>) · read 2026-12-03

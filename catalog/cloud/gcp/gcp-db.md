---
schema_version: 3
description: Cloud SQL hosts managed relational databases, including PostgreSQL.
description_source: https://docs.cloud.google.com/sql/docs/postgres/authorize-ssl
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gcp-db"
name: "Cloud SQL for PostgreSQL client TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The connection guide does not establish the named TLS groups."
  sources:
    - url: "https://docs.cloud.google.com/sql/docs/postgres/authorize-ssl"
      title: "Authorize with SSL/TLS certificates | Cloud SQL for PostgreSQL | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Cloud SQL supports connecting to an instance using the SSL/TLS"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: "This covers the built-in server CA hierarchies."
  sources:
    - url: "https://docs.cloud.google.com/sql/docs/postgres/authorize-ssl"
      title: "Authorize with SSL/TLS certificates | Cloud SQL for PostgreSQL | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "RSA 2048-bit key with SHA256 algorithm Elliptic Curve Digital Signature Algorithm (ECDSA) with 384-bit key"
summary: "Check the client-to-proxy and proxy-to-instance legs separately when using a connector."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Google operates the service. You configure the client and whether to connect through a proxy."
docs_url: "https://docs.cloud.google.com/sql/docs/postgres/authorize-ssl"
docs_title: "Authorize with SSL/TLS certificates | Cloud SQL for PostgreSQL | Google Cloud Documentation"
how_to_check: "Check the client-to-proxy and proxy-to-instance legs separately when using a connector."
headline_scope: tls
scope_sources:
  - url: https://docs.cloud.google.com/sql/docs/postgres/authorize-ssl
    title: Authorize with SSL/TLS certificates | Cloud SQL for PostgreSQL | Google Cloud Documentation
    published: null
    accessed: '2026-12-03'
    quote: Cloud SQL supports connecting to an instance using the SSL/TLS
    id: key-exchange-1
  - url: https://docs.cloud.google.com/sql/docs/postgres/authorize-ssl
    title: Authorize with SSL/TLS certificates | Cloud SQL for PostgreSQL | Google Cloud Documentation
    published: null
    accessed: '2026-12-03'
    quote: RSA 2048-bit key with SHA256 algorithm Elliptic Curve Digital Signature Algorithm (ECDSA) with 384-bit key
    id: signatures-1
scopes:
  - id: tls
    label: Direct Cloud SQL instance TLS
    operation: tls
    plane: data
    applies_when: Check the client-to-proxy and proxy-to-instance legs separately when using a connector.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: The instance TLS documentation does not establish group support.
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: This covers the built-in server CA hierarchies.
        basis: primary
        since_version: null
        algorithm: RSA / ECDSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the client-to-proxy and proxy-to-instance legs separately when using a connector.

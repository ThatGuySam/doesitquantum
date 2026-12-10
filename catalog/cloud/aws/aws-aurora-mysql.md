---
schema_version: 3
description: Aurora MySQL is an AWS-managed relational database compatible with MySQL.
description_source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraMySQLReleaseNotes/AuroraMySQL.Updates.848.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-aurora-mysql"
name: "Aurora MySQL client TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-opt-in
  since_version: 8.4.8
  algorithm: X25519MLKEM768 / SecP256r1MLKEM768
  note: AWS lists Aurora MySQL as opt-in. Upgrade the engine to at least 8.4.8 and use a compatible TLS client.
  sources:
    - url: https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/
      title: Post-Quantum Confidentiality Readiness on AWS
      published: null
      accessed: 2026-12-09
      quote: Opt in
    - url: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraMySQLReleaseNotes/AuroraMySQL.Updates.848.html
      title: Aurora MySQL 8.4.8 - Amazon Aurora
      published: null
      accessed: 2026-12-03
      quote: Clients that support post-quantum key exchange negotiate a quantum-resistant shared secret automatically.
  requires:
    - setting
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: "The published RDS server CA list has RSA and ECC roots."
  sources:
    - url: "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"
      title: "Using SSL/TLS to encrypt a connection to a DB cluster - Amazon Aurora"
      published: null
      accessed: "2026-12-03"
      quote: "rds-ca-ecc384-g1 Uses a certificate authority with ECC 384 private key algorithm"
summary: "Upgrade the engine and client, then read Aurora_ssl_named_group for the session."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "AWS supplies the engine. You choose its version and the database client."
effective: "8.4.8"
how_to_check: "After connecting with a compatible client, read the session’s Aurora_ssl_named_group status variable."
docs_url: "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraMySQLReleaseNotes/AuroraMySQL.Updates.848.html"
docs_title: "Aurora MySQL 8.4.8 - Amazon Aurora"
statements:
  - url: "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraMySQLReleaseNotes/AuroraMySQL.Updates.848.html"
    title: "Aurora MySQL 8.4.8 - Amazon Aurora"
    publisher: "Amazon Web Services"
    published: "2026-09-03"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Added support for post-quantum hybrid key exchange (X25519MLKEM768 and SecP256r1MLKEM768) for TLS 1.3 connections."
headline_scope: tls
scope_sources:
  - url: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraMySQLReleaseNotes/AuroraMySQL.Updates.848.html
    title: Aurora MySQL 8.4.8 - Amazon Aurora
    published: null
    accessed: 2026-12-03
    quote: Clients that support post-quantum key exchange negotiate a quantum-resistant shared secret automatically.
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html
    title: Using SSL/TLS to encrypt a connection to a DB cluster - Amazon Aurora
    published: null
    accessed: 2026-12-03
    quote: rds-ca-ecc384-g1 Uses a certificate authority with ECC 384 private key algorithm
    id: signatures-1
  - url: https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/
    title: Post-Quantum Confidentiality Readiness on AWS
    published: null
    accessed: 2026-12-09
    quote: Opt in
    id: aws-readiness
scopes:
  - id: tls
    label: Aurora MySQL database TLS
    operation: tls
    plane: data
    applies_when: The documented Aurora MySQL engine release and a compatible TLS client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - aws-readiness
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: AWS lists Aurora MySQL as opt-in. Upgrade the engine to at least 8.4.8 and use a compatible TLS client.
        basis: primary
        since_version: 8.4.8
        algorithm: X25519MLKEM768 / SecP256r1MLKEM768
        source_refs:
          - aws-readiness
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: The published RDS server CA list has RSA and ECC roots.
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

Upgrade the engine and client, then read Aurora_ssl_named_group for the session.

## Official statements

- [Aurora MySQL 8.4.8 - Amazon Aurora](<https://docs.aws.amazon.com/AmazonRDS/latest/AuroraMySQLReleaseNotes/AuroraMySQL.Updates.848.html>) · 2026-09-03

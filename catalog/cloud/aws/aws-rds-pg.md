---
schema_version: 3
description: Amazon RDS for PostgreSQL is a managed PostgreSQL database service.
description_source: https://aws.amazon.com/rds/postgresql/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-rds-pg"
name: "RDS for PostgreSQL client TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  requires:
    - setting
    - client-upgrade-config
  status: "pq-opt-in"
  since_version: "18"
  algorithm: "Hybrid ML-KEM"
  note: ""
  sources:
    - url: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
      title: "Support for Post-Quantum Confidentiality | AWS"
      published: null
      accessed: "2026-12-03"
      quote: "PostgreSQL version 18, update SSL groups, and update clients as appropriate."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: "The published RDS server CA list has RSA and ECC roots."
  sources:
    - url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html"
      title: "Using SSL/TLS to encrypt a connection to a DB instance or cluster - Amazon Relational Database Service"
      published: null
      accessed: "2026-12-03"
      quote: "rds-ca-ecc384-g1 Uses a certificate authority with ECC 384 private key algorithm"
summary: "Enable the documented SSL groups on PostgreSQL 18 or later and update the client."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
effective: "PostgreSQL 18"
docs_url: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
docs_title: "Support for Post-Quantum Confidentiality | AWS"
how_to_check: "Enable the documented SSL groups on PostgreSQL 18 or later and update the client."
statements:
  - url: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
    title: "Support for Post-Quantum Confidentiality | Amazon Web Services (AWS)"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "status"
    quote: "Customers must upgrade to at least PostgreSQL version 18, update SSL groups, and update clients as appropriate."
headline_scope: tls
scope_sources:
  - url: https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/
    title: Support for Post-Quantum Confidentiality | AWS
    published: null
    accessed: '2026-12-03'
    quote: PostgreSQL version 18, update SSL groups, and update clients as appropriate.
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html
    title: Using SSL/TLS to encrypt a connection to a DB instance or cluster - Amazon Relational Database Service
    published: null
    accessed: '2026-12-03'
    quote: rds-ca-ecc384-g1 Uses a certificate authority with ECC 384 private key algorithm
    id: signatures-1
scopes:
  - id: tls
    label: RDS PostgreSQL database TLS
    operation: tls
    plane: data
    applies_when: PostgreSQL 18 or later with its documented TLS groups and a compatible driver.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: PostgreSQL 18 or later with its documented TLS groups and a compatible driver.
        basis: primary
        since_version: '18'
        algorithm: Hybrid ML-KEM
        source_refs:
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

Enable the documented SSL groups on PostgreSQL 18 or later and update the client.

## Official statements

- [Support for Post-Quantum Confidentiality &#124; Amazon Web Services &#40;AWS&#41;](<https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/>) · read 2026-12-03

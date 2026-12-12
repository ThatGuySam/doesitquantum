---
schema_version: 3
description: Azure SQL provides managed relational databases based on SQL Server.
description_source: https://learn.microsoft.com/en-us/azure/azure-sql/database/connectivity-settings?view=azuresql
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-db"
name: "Azure SQL Database client TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Microsoft documents TLS 1.3 for Azure SQL Database when using TDS 8.0. A TLS protocol version does not establish group negotiation. A supported-group or hybrid rollout statement specific to Azure SQL Database is needed.
  sources:
    - url: https://learn.microsoft.com/en-us/sql/relational-databases/security/networking/tls-1-3
      title: TLS 1.3 support - SQL Server | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: Azure SQL Database, and Azure SQL Managed Instance support Transport Layer Security (TLS) 1.3 when Tabular Data Stream (TDS) 8.0 is used.
    - url: https://learn.microsoft.com/en-us/azure/azure-sql/database/connectivity-settings?view=azuresql
      title: Connectivity Settings - Azure SQL Database and SQL database in Fabric | Microsoft Learn
      published: null
      accessed: 2026-12-03
      quote: The minimum Transport Layer Security (TLS) version setting allows customers to choose which version of TLS their SQL database uses.
signatures:
  status: not-pq
  since_version: null
  algorithm: Classical RSA/ECC trust roots
  note: Microsoft’s TLS rotation guidance identifies the required classical trust roots for Azure SQL Database and Managed Instance. This assesses the documented certificate chain, without assigning a single leaf or CertificateVerify algorithm.
  sources:
    - url: https://learn.microsoft.com/en-us/azure/azure-sql/updates/ssl-root-certificate-expiring?view=azuresql
      title: Certificate rotation - Azure SQL Database & Azure SQL Managed Instance | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: Microsoft ECC Root Certificate Authority 2017
    - url: https://learn.microsoft.com/en-us/azure/azure-sql/updates/ssl-root-certificate-expiring?view=azuresql
      title: Certificate rotation - Azure SQL Database & Azure SQL Managed Instance | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: Microsoft RSA Root Certificate Authority 2017
summary: Azure SQL Database documents classical trust roots. TLS 1.3 with TDS 8.0 alone does not establish hybrid key exchange.
last_verified: 2026-12-11
confidence: "primary"
responsibility: "shared"
responsibility_note: "Azure operates the service. The customer configures its TLS minimum and selects a client driver."
docs_url: "https://learn.microsoft.com/en-us/azure/azure-sql/database/connectivity-settings?view=azuresql"
docs_title: "Connectivity Settings - Azure SQL Database and SQL database in Fabric | Microsoft Learn"
how_to_check: "Check the SQL driver and endpoint handshake before claiming hybrid TLS."
headline_scope: tls
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/azure-sql/database/connectivity-settings?view=azuresql
    title: Connectivity Settings - Azure SQL Database and SQL database in Fabric | Microsoft Learn
    published: null
    accessed: 2026-12-03
    quote: The minimum Transport Layer Security (TLS) version setting allows customers to choose which version of TLS their SQL database uses.
    id: key-exchange-1
  - url: https://learn.microsoft.com/en-us/sql/relational-databases/security/networking/tls-1-3
    title: TLS 1.3 support - SQL Server | Microsoft Learn
    published: null
    accessed: 2026-12-11
    quote: Azure SQL Database, and Azure SQL Managed Instance support Transport Layer Security (TLS) 1.3 when Tabular Data Stream (TDS) 8.0 is used.
    id: search-gap-key-exchange-1
  - url: https://learn.microsoft.com/en-us/azure/azure-sql/updates/ssl-root-certificate-expiring?view=azuresql
    title: Certificate rotation - Azure SQL Database & Azure SQL Managed Instance | Microsoft Learn
    published: null
    accessed: 2026-12-11
    quote: Microsoft ECC Root Certificate Authority 2017
    id: search-gap-signatures-1
  - url: https://learn.microsoft.com/en-us/azure/azure-sql/updates/ssl-root-certificate-expiring?view=azuresql
    title: Certificate rotation - Azure SQL Database & Azure SQL Managed Instance | Microsoft Learn
    published: null
    accessed: 2026-12-11
    quote: Microsoft RSA Root Certificate Authority 2017
    id: search-gap-signatures-2
scopes:
  - id: tls
    label: Azure SQL database TLS
    operation: tls
    plane: data
    applies_when: Azure SQL Database documents classical trust roots. TLS 1.3 with TDS 8.0 alone does not establish hybrid key exchange.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: Microsoft documents TLS 1.3 for Azure SQL Database when using TDS 8.0. A TLS protocol version does not establish group negotiation. A supported-group or hybrid rollout statement specific to Azure SQL Database is needed.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: Microsoft’s TLS rotation guidance identifies the required classical trust roots for Azure SQL Database and Managed Instance. This assesses the documented certificate chain, without assigning a single leaf or CertificateVerify algorithm.
        basis: primary
        since_version: null
        algorithm: Classical RSA/ECC trust roots
        source_refs:
          - search-gap-signatures-1
          - search-gap-signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Azure SQL Database documents classical trust roots. TLS 1.3 with TDS 8.0 alone does not establish hybrid key exchange.

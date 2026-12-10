---
schema_version: 3
description: Azure SQL provides managed relational databases based on SQL Server.
description_source: https://learn.microsoft.com/en-us/azure/azure-sql/database/connectivity-settings?view=azuresql
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The connectivity settings do not identify a hybrid group."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/azure-sql/database/connectivity-settings?view=azuresql"
      title: "Connectivity Settings - Azure SQL Database and SQL database in Fabric | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "The minimum Transport Layer Security (TLS) version setting allows customers to choose which version of TLS their SQL database uses."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Check the SQL driver and endpoint handshake before claiming hybrid TLS."
last_verified: "2026-12-09"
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
    accessed: '2026-12-03'
    quote: The minimum Transport Layer Security (TLS) version setting allows customers to choose which version of TLS their SQL database uses.
    id: key-exchange-1
scopes:
  - id: tls
    label: Azure SQL database TLS
    operation: tls
    plane: data
    applies_when: Check the SQL driver and endpoint handshake before claiming hybrid TLS.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: The minimum version setting identifies the TLS protocol, not its negotiated groups.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the SQL driver and endpoint handshake before claiming hybrid TLS.

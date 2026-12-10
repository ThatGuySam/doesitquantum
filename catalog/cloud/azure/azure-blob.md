---
schema_version: 3
description: Azure Blob Storage stores unstructured data as objects.
description_source: https://learn.microsoft.com/en-us/azure/storage/common/transport-layer-security-configure-minimum-version
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-blob"
name: "Blob Storage endpoint TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The storage TLS setting specifies a minimum version."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/storage/common/transport-layer-security-configure-minimum-version"
      title: "Enforce a Minimum Required Version of Transport Layer Security (TLS) - Azure Storage | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Clients using the latest TLS versions automatically negotiate to use TLS 1.3 if available"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Verify the negotiated group on the actual storage account endpoint."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Azure operates the endpoint. The customer sets the storage account’s minimum TLS version."
docs_url: "https://learn.microsoft.com/en-us/azure/storage/common/transport-layer-security-configure-minimum-version"
docs_title: "Enforce a Minimum Required Version of Transport Layer Security (TLS) - Azure Storage | Microsoft Learn"
how_to_check: "Verify the negotiated group on the actual storage account endpoint."
headline_scope: tls
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/storage/common/transport-layer-security-configure-minimum-version
    title: Enforce a Minimum Required Version of Transport Layer Security (TLS) - Azure Storage | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: Clients using the latest TLS versions automatically negotiate to use TLS 1.3 if available
    id: key-exchange-1
scopes:
  - id: tls
    label: Storage account HTTPS endpoint
    operation: tls
    plane: data
    applies_when: Verify the negotiated group on the actual storage account endpoint.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: The minimum TLS version setting does not identify the group on the storage endpoint.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: tool/schannel
    constraint: Azure Storage Windows TLS implementation for the public Blob service endpoint
    basis: inferred
    phase: runtime
    usage: possible
    source: https://learn.microsoft.com/en-us/azure/storage/common/transport-layer-security-configure-minimum-version
---

Verify the negotiated group on the actual storage account endpoint.

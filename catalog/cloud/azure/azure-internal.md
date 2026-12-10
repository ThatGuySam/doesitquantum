---
schema_version: 3
description: Azure services use internal network connections to carry traffic between components.
description_source: https://learn.microsoft.com/en-us/azure/security/fundamentals/encryption-overview
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-internal"
name: "Datacenter-to-datacenter traffic"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Microsoft documents MACsec on network links but gives no universal service-to-service hybrid group here."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/security/fundamentals/encryption-overview"
      title: "Azure encryption overview | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "The underlying network hardware encrypts packets before sending them"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Assess the internal service protocol separately from link encryption."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://learn.microsoft.com/en-us/azure/security/fundamentals/encryption-overview"
docs_title: "Azure encryption overview | Microsoft Learn"
how_to_check: "Assess the internal service protocol separately from link encryption."
headline_scope: internal-transport
scopes:
  - id: internal-transport
    label: Azure service-to-service transport
    operation: internal-transport
    plane: data
    applies_when: The named Azure internal service path. Documented MACsec link encryption covers a separate layer.
    roles: []
    role_coverage: unreviewed
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Assess the internal service protocol separately from link encryption.

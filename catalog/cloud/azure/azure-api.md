---
schema_version: 3
description: Azure Resource Manager handles requests that create, configure, and manage Azure resources.
description_source: https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/control-plane-and-data-plane
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-api"
name: "Resource Manager public API TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Microsoft documents the TLS-version floor for Resource Manager. The older connection reset yielded no negotiated group."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tls-support"
      title: "Azure Resource Manager TLS version support"
      published: null
      accessed: "2026-12-03"
      quote: "Azure Resource Manager will no longer support TLS 1.1 or earlier."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Check Resource Manager independently of Front Door when assessing Azure API traffic."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "management.azure.com"
    port: 443
docs_url: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/control-plane-and-data-plane"
docs_title: "Control plane and data plane operations - Azure Resource Manager | Microsoft Learn"
how_to_check: "Check Resource Manager independently of Front Door when assessing Azure API traffic."
headline_scope: tls
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tls-support
    title: Azure Resource Manager TLS version support
    published: null
    accessed: '2026-12-03'
    quote: Azure Resource Manager will no longer support TLS 1.1 or earlier.
    id: key-exchange-1
scopes:
  - id: tls
    label: Resource Manager HTTPS endpoint
    operation: tls
    plane: data
    applies_when: Check Resource Manager independently of Front Door when assessing Azure API traffic.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: The documented TLS version floor leaves the Resource Manager key exchange group unknown.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Resource Manager independently of Front Door when assessing Azure API traffic.

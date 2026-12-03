---
schema_version: 1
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
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "management.azure.com"
    port: 443
docs_url: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/control-plane-and-data-plane"
docs_title: "Control plane and data plane operations - Azure Resource Manager | Microsoft Learn"
how_to_check: "Check Resource Manager independently of Front Door when assessing Azure API traffic."
---

Check Resource Manager independently of Front Door when assessing Azure API traffic.

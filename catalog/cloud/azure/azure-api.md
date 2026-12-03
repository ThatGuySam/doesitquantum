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
  note: "Peer reset before negotiation. timeout 9 openssl s_client -connect management.azure.com:443 -servername management.azure.com -verify_hostname management.azure.com -verify_return_error -groups X25519MLKEM768 -tls1_3 -brief </dev/null"
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/control-plane-and-data-plane"
      title: "Control plane and data plane operations - Azure Resource Manager | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "For Azure global, the URL is https://management.azure.com"
    - url: "https://management.azure.com/"
      title: "observed handshake"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "write:errno=104"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Check Resource Manager independently of Front Door when assessing Azure API traffic."
last_verified: "2026-12-03"
confidence: "observed"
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

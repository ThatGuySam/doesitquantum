---
schema_version: 1
id: "azure-app-gateway"
name: "Application Gateway v2 TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "A protocol version does not identify the negotiated group."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-policy-overview"
      title: "TLS policy overview for Azure Application Gateway | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "The connections to backend servers prefer TLS 1.3 when available"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Check the TLS group at the gateway frontend and backend independently."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "shared"
responsibility_note: "Azure manages the gateway. The customer configures its TLS policy and backend."
docs_url: "https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-policy-overview"
docs_title: "TLS policy overview for Azure Application Gateway | Microsoft Learn"
how_to_check: "Check the TLS group at the gateway frontend and backend independently."
---

Check the TLS group at the gateway frontend and backend independently.
